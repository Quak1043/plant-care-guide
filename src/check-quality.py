#!/usr/bin/env python3
"""Whole-site quality, accessibility, SEO, i18n, CSS, and data gate.

Complements src/check-site.py without duplicating its site-specific assertions:
  - Inventory: root HTML files match sitemap.txt (0 orphans, 0 missing)
  - HTML & A11y: 0 duplicate IDs, 1 <main>, skip-to-content link, labeled <nav>,
    valid heading hierarchy, img alt, labeled inputs, named buttons, non-empty hrefs,
    noopener on target=_blank, no template leftovers or double-escaped entities
  - SEO & Social: OG + Twitter Card metadata on all 318 pages with verified on-disk
    og:image, Article JSON-LD on all 93 guides, valid BreadcrumbList / FAQPage schemas,
    unique titles and meta descriptions
  - i18n: 0 CJK leaks on EN/IT pages (text, attributes, JSON-LD) and 0 cross-language
    internal link leaks
  - Assets & Data: CSS url() files exist on disk; search-index.json & garden.json valid
"""

from collections import Counter, defaultdict
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import json
import re
import sys

ROOT = Path(__file__).resolve().parents[1]


class PageInspector(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = Counter()
        self.headings = []
        self._heading_level = None
        self._heading_buf = []
        self.imgs_missing_alt = []
        self.imgs_missing_dims = []
        self.inputs = []
        self.labels_for = set()
        self._in_label = 0
        self.buttons = []
        self._button = None
        self._button_buf = []
        self.links = []
        self._link = None
        self._link_buf = []
        self.mains = 0
        self.navs_total = 0
        self.navs_unlabeled = []
        self.metas = []
        self.in_script = False
        self.in_style = False
        self.in_main = False
        self.text_chunks = []
        self.main_text_chunks = []
        self.cjk_attrs = []
        self.blank_no_noopener = []
        self.template_leftovers = []
        self.has_skip_link = False

    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if d.get("id"):
            self.ids[d["id"]] += 1
        if tag == "main":
            self.mains += 1
            self.in_main = True
        elif tag == "nav":
            self.navs_total += 1
            if not d.get("aria-label") and not d.get("aria-labelledby"):
                self.navs_unlabeled.append(d.get("class", "<no-class>"))
        elif tag == "label":
            self._in_label += 1
            if d.get("for"):
                self.labels_for.add(d["for"])
        elif tag in ("h1", "h2", "h3", "h4", "h5", "h6"):
            self._heading_level = int(tag[1])
            self._heading_buf = []
        elif tag == "img":
            if "alt" not in d:
                self.imgs_missing_alt.append(d.get("src", ""))
            w, h = d.get("width", ""), d.get("height", "")
            if not (w.isdigit() and int(w) > 0 and h.isdigit() and int(h) > 0):
                self.imgs_missing_dims.append(d.get("src", ""))
        elif tag in ("input", "select", "textarea"):
            itype = d.get("type", "text").lower()
            if itype not in ("hidden", "submit", "button", "reset"):
                self.inputs.append(
                    {
                        "tag": tag,
                        "id": d.get("id", ""),
                        "name": d.get("name", ""),
                        "aria-label": d.get("aria-label", ""),
                        "aria-labelledby": d.get("aria-labelledby", ""),
                        "title": d.get("title", ""),
                        "in_label": self._in_label > 0,
                    }
                )
        elif tag == "button":
            self._button = {
                "aria-label": d.get("aria-label", ""),
                "title": d.get("title", ""),
            }
            self._button_buf = []
        elif tag == "a":
            href = d.get("href")
            cls = d.get("class", "")
            if "skip-link" in cls.split():
                self.has_skip_link = True
            self._link = {
                "href": href,
                "hreflang": d.get("hreflang", ""),
                "lang": d.get("lang", ""),
                "target": d.get("target", ""),
                "rel": d.get("rel", ""),
            }
            self._link_buf = []
            if d.get("target") == "_blank" and "noopener" not in d.get("rel", "").lower():
                self.blank_no_noopener.append(href or "")
        elif tag == "meta":
            self.metas.append(d)
        elif tag == "main":
            self.in_main = False
        elif tag == "script":
            self.in_script = True
        elif tag == "style":
            self.in_style = True

        for k in ("alt", "title", "aria-label", "placeholder", "content"):
            v = d.get(k, "")
            if v and re.search(r"[\u4e00-\u9fff]", v):
                if not (tag == "a" and (d.get("hreflang") == "zh-CN" or d.get("lang") == "zh-CN")):
                    self.cjk_attrs.append((tag, k, v[:80]))

    def handle_endtag(self, tag):
        if tag == "label" and self._in_label > 0:
            self._in_label -= 1
        elif tag in ("h1", "h2", "h3", "h4", "h5", "h6") and self._heading_level is not None:
            self.headings.append((self._heading_level, "".join(self._heading_buf).strip()))
            self._heading_level = None
        elif tag == "button" and self._button is not None:
            self._button["text"] = "".join(self._button_buf).strip()
            self.buttons.append(self._button)
            self._button = None
        elif tag == "a" and self._link is not None:
            self._link["text"] = "".join(self._link_buf).strip()
            self.links.append(self._link)
            self._link = None
        elif tag == "main":
            self.in_main = False
        elif tag == "script":
            self.in_script = False
        elif tag == "style":
            self.in_style = False

    def handle_data(self, data):
        if self._heading_level is not None:
            self._heading_buf.append(data)
        if self._button is not None:
            self._button_buf.append(data)
        if self._link is not None:
            self._link_buf.append(data)
        if not self.in_script and not self.in_style:
            if "{{" in data and "}}" in data:
                self.template_leftovers.append(data.strip()[:80])
            self.text_chunks.append(data)
            if self.in_main:
                self.main_text_chunks.append(data)


def main() -> int:
    failures = []

    def fail(category: str, detail: str):
        failures.append((category, detail))

    sitemap_urls = (ROOT / "sitemap.txt").read_text("utf8").splitlines()
    sitemap_files = {urlsplit(u).path.lstrip("/") or "index.html" for u in sitemap_urls}
    html_files = sorted(p.name for p in ROOT.glob("*.html"))

    orphans = sorted(set(html_files) - sitemap_files - {"404.html"})
    missing = sorted(sitemap_files - set(html_files))
    if orphans:
        fail("inventory", f"Orphan HTML files not in sitemap: {orphans[:10]}")
    if missing:
        fail("inventory", f"Sitemap HTML files missing on disk: {missing[:10]}")

    pages_meta = json.loads((ROOT / "src/data/pages.json").read_text("utf8"))
    article_slugs = {p["id"] for p in pages_meta if p.get("kind") == "article"}
    content_dates = json.loads((ROOT / "src/data/content-dates.json").read_text("utf8"))

    seen_titles = {}
    seen_descs = {}
    expected_locales = {"zh": "zh_CN", "en": "en_US", "it": "it_IT"}

    for fname in html_files:
        raw = (ROOT / fname).read_text("utf8")
        p = PageInspector()
        p.feed(raw)

        lang = (
            "en"
            if (fname.startswith("en-") or fname in ("care-en.html", "404.html"))
            else ("it" if (fname.startswith("it-") or fname == "care-it.html") else "zh")
        )
        slug = re.sub(r"^(?:en|it)-", "", fname[:-5])
        is_article = slug in article_slugs

        dups = {k: v for k, v in p.ids.items() if v > 1}
        if dups:
            fail("duplicate-id", f"{fname}: {dups}")
        if p.mains != 1:
            fail("landmark-main", f"{fname}: expected 1 <main>, found {p.mains}")
        if not p.has_skip_link:
            fail("skip-link", f"{fname}: missing skip-to-content link (.skip-link)")
        if p.navs_unlabeled:
            fail("nav-label", f"{fname}: unlabeled <nav> ({p.navs_unlabeled})")

        prev = 0
        for lvl, txt in p.headings:
            if not txt:
                fail("empty-heading", f"{fname}: empty <h{lvl}>")
            if prev and lvl > prev + 1:
                fail("heading-skip", f"{fname}: h{prev}->h{lvl} ({txt[:40]})")
            prev = lvl

        if p.imgs_missing_alt:
            fail("img-alt", f"{fname}: missing alt on {p.imgs_missing_alt[:3]}")
        if p.imgs_missing_dims:
            fail("img-cls", f"{fname}: missing numeric width/height on {p.imgs_missing_dims[:3]}")

        for inp in p.inputs:
            labeled = (
                inp["in_label"]
                or (inp["id"] and inp["id"] in p.labels_for)
                or inp["aria-label"]
                or inp["aria-labelledby"]
                or inp["title"]
            )
            if not labeled:
                fail("input-label", f"{fname}: unlabeled {inp['tag']} (id={inp['id']!r}, name={inp['name']!r})")

        for btn in p.buttons:
            if not btn["text"] and not btn["aria-label"] and not btn["title"]:
                fail("button-name", f"{fname}: button without accessible name")

        for lnk in p.links:
            if lnk["href"] is None or lnk["href"].strip() in ("", "#"):
                fail("empty-href", f"{fname}: <a> with missing/empty href ({lnk['text'][:30]!r})")

        if p.blank_no_noopener:
            fail("noopener", f"{fname}: target=_blank without rel=noopener ({p.blank_no_noopener[:3]})")
        if p.template_leftovers:
            fail("template", f"{fname}: unresolved template marker ({p.template_leftovers[:3]})")
        if re.search(r"&amp;(?:amp|lt|gt|quot|#\d+);", raw):
            fail("double-escape", f"{fname}: double-escaped HTML entity")

        # Title & Meta & Open Graph / Twitter Card checks
        title_m = re.search(r"<title>(.*?)</title>", raw, re.S)
        title = title_m.group(1).strip() if title_m else ""
        if not title:
            fail("title", f"{fname}: missing <title>")
        elif title in seen_titles:
            fail("duplicate-title", f"{fname} duplicates {seen_titles[title]}: {title[:60]}")
        else:
            seen_titles[title] = fname

        meta_name = {}
        meta_prop = {}
        for m in p.metas:
            if m.get("name"):
                meta_name[m["name"].lower()] = m.get("content", "")
            if m.get("property"):
                meta_prop[m["property"].lower()] = m.get("content", "")

        desc = meta_name.get("description", "").strip()
        min_desc = 36 if lang == "zh" else 65
        if not desc:
            fail("meta-desc", f"{fname}: missing meta description")
        elif len(desc) < min_desc:
            fail("meta-desc-short", f"{fname}: meta description too short ({len(desc)} < {min_desc}): {desc}")
        elif desc in seen_descs:
            fail("duplicate-desc", f"{fname} duplicates {seen_descs[desc]}: {desc[:60]}")
        else:
            seen_descs[desc] = fname

        vp = meta_name.get("viewport", "")
        if "user-scalable=no" in vp or "maximum-scale=1" in vp:
            fail("viewport", f"{fname}: viewport disables zoom ({vp})")

        for prop in ("og:type", "og:site_name", "og:locale", "og:title", "og:description", "og:url", "og:image"):
            if not meta_prop.get(prop):
                fail("og-meta", f"{fname}: missing {prop}")
        if not meta_prop.get("og:image:alt", "").strip():
            fail("og-meta", f"{fname}: missing og:image:alt")
        if meta_prop.get("og:locale") and meta_prop["og:locale"] != expected_locales[lang]:
            fail("og-locale", f"{fname}: expected {expected_locales[lang]}, got {meta_prop['og:locale']}")
        og_img = meta_prop.get("og:image", "")
        if og_img:
            og_path = urlsplit(og_img).path.lstrip("/")
            if not (ROOT / og_path).is_file():
                fail("og-image-file", f"{fname}: og:image missing on disk ({og_img})")

        for tname in ("twitter:card", "twitter:title", "twitter:description", "twitter:image"):
            if not meta_name.get(tname):
                fail("twitter-meta", f"{fname}: missing {tname}")

        # JSON-LD validation
        featured_guides = {
            "fertilizer-guide",
            "watering-guide",
            "pothos-yellow",
            "pothos-rescue",
            "pest-article",
            "repotting-guide",
        }
        article_schema_found = False
        for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', raw, re.S):
            try:
                obj = json.loads(block)
            except Exception as exc:
                fail("json-ld", f"{fname}: invalid JSON-LD ({exc})")
                continue
            nodes = obj if isinstance(obj, list) else (obj.get("@graph", [obj]) if isinstance(obj, dict) else [])
            for node in nodes:
                if not isinstance(node, dict):
                    continue
                ntype = node.get("@type")
                if ntype == "Article":
                    article_schema_found = True
                    if not node.get("headline") or not node.get("description"):
                        fail("json-ld-article", f"{fname}: Article missing headline/description")
                    if slug in featured_guides and (node.get("headline") != title or node.get("description") != desc):
                        fail("json-ld-sync", f"{fname}: Article JSON-LD headline/description out of sync with <title>/<meta>")
                    expected_mod = content_dates.get(fname)
                    if expected_mod and node.get("dateModified") != expected_mod:
                        fail("json-ld-date", f"{fname}: Article dateModified {node.get('dateModified')!r} != {expected_mod!r}")
                elif ntype == "BreadcrumbList":
                    els = node.get("itemListElement", [])
                    if [e.get("position") for e in els] != list(range(1, len(els) + 1)):
                        fail("json-ld-breadcrumb", f"{fname}: non-sequential BreadcrumbList positions")
                elif ntype == "FAQPage":
                    for q in node.get("mainEntity", []):
                        if not q.get("name") or not q.get("acceptedAnswer", {}).get("text"):
                            fail("json-ld-faq", f"{fname}: empty FAQPage Q/A")
                if lang in ("en", "it") and ntype in ("WebSite", "Organization"):
                    continue
                if lang in ("en", "it"):
                    dumped = json.dumps(node, ensure_ascii=False)
                    if re.search(r"[\u4e00-\u9fff]", dumped):
                        fail("i18n-jsonld", f"{fname}: CJK leaked into JSON-LD ({ntype})")

        if lang in ("en", "it"):
            schema_types = {
                node.get("@type")
                for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', raw, re.S)
                for obj in [json.loads(block)]
                for node in (obj if isinstance(obj, list) else obj.get("@graph", [obj]))
                if isinstance(node, dict)
            }
            if not {"WebSite", "Organization"}.issubset(schema_types):
                fail("json-ld-site", f"{fname}: missing WebSite or Organization JSON-LD")

        if is_article and not article_schema_found:
            fail("json-ld-article", f"{fname}: guide page missing Article JSON-LD")
        if is_article:
            if 'class="guide-depth"' not in raw or '"FAQPage"' not in raw:
                fail("guide-depth", f"{fname}: guide page missing .guide-depth section or FAQPage JSON-LD")
            if raw.count('class="faq"') < 3:
                fail("guide-depth", f"{fname}: guide page expected >= 3 visible FAQs")

        if slug.startswith("category-"):
            if 'class="cat-depth"' not in raw or 'id="cat-faq"' not in raw or '"FAQPage"' not in raw:
                fail("cat-depth", f"{fname}: category page missing .cat-depth section, #cat-faq or FAQPage JSON-LD")
            if raw.count('class="faq"') < 2:
                fail("cat-depth", f"{fname}: category page expected >= 2 visible FAQs")

        # Whole-site thin-content guard (prevents AdSense low-value-content regressions)
        if lang in ("en", "it") and fname != "404.html":
            main_words = len(re.findall(r"[A-Za-z0-9\u00c0-\u024f'-]+", " ".join(p.main_text_chunks)))
            if main_words < 240:
                fail("thin-content", f"{fname}: only {main_words} words in <main> (< 240)")
        else:
            main_chars = len(re.sub(r"\s+", "", "".join(p.main_text_chunks)))
            if main_chars < 600:
                fail("thin-content", f"{fname}: only {main_chars} visible chars in <main> (< 600)")

        # i18n checks on EN / IT pages
        if lang in ("en", "it") and fname != "404.html":
            visible = re.sub(r"中文", "", " ".join(p.text_chunks))
            if re.search(r"[\u4e00-\u9fff]", visible):
                sample = re.findall(r"[\u4e00-\u9fff][^<\n]{0,20}", visible)[:3]
                fail("i18n-cjk", f"{fname}: CJK text leaked ({sample})")
            for tag, attr, val in p.cjk_attrs:
                if re.search(r"[\u4e00-\u9fff]", val.replace("中文", "")):
                    fail("i18n-attr", f"{fname}: CJK in {tag}[{attr}]={val!r}")
            for lnk in p.links:
                href = lnk["href"] or ""
                if not href or href.startswith(("#", "http://", "https://", "mailto:", "tel:")):
                    continue
                if lnk["hreflang"] or lnk["lang"] in ("zh-CN", "en", "it"):
                    continue
                target = urlsplit(href).path.lstrip("/")
                if not target.endswith(".html"):
                    continue
                valid_same = (
                    (lang == "en" and (target.startswith("en-") or target == "care-en.html"))
                    or (lang == "it" and (target.startswith("it-") or target == "care-it.html"))
                )
                if not valid_same and lnk["text"].strip() not in ("中文", "English", "Italiano"):
                    fail("i18n-link", f"{fname}: cross-language link {href!r} ({lnk['text'][:24]!r})")

    # CSS url() asset verification
    for css in sorted((ROOT / "css").glob("*.css")):
        for _, u in re.findall(r'url\((["\']?)([^)"\']+)\1\)', css.read_text("utf8")):
            if u.startswith(("data:", "http://", "https://")):
                continue
            target = (css.parent / u.split("?")[0].split("#")[0]).resolve()
            if not target.is_file():
                fail("css-asset", f"{css.name}: missing asset {u}")

    # Data JSON verification
    search_index = json.loads((ROOT / "js/search-index.json").read_text("utf8"))
    if not isinstance(search_index, list) or len(search_index) < 130:
        fail("search-index", f"js/search-index.json malformed or missing tools ({len(search_index) if isinstance(search_index, list) else type(search_index).__name__})")
    else:
        zh_urls = set()
        for entry in search_index:
            u = entry.get("url", "")
            parts = urlsplit(u)
            target = parts.path.lstrip("/")
            if not target or not (ROOT / target).is_file():
                fail("search-index", f"broken search-index url: {u!r}")
            elif parts.fragment and f'id="{parts.fragment}"' not in (ROOT / target).read_text("utf8"):
                fail("search-index", f"broken search-index anchor #{parts.fragment} in {target}")
            zh_urls.add(u)
        for req_url in (
            "tools.html",
            "pet-safety.html",
            "window-light.html",
            "grow-light.html",
            "diagnose.html",
            "calendar.html",
            "soil-mix.html",
            "watering-calc.html",
            "compare.html",
            "quiz.html",
            "repotting-guide.html#soil-volume",
            "fertilizer-guide.html#dose",
            "watering-guide.html#waterLog",
            "bulb-flower-guide.html#bulb-planner",
            "large-plant-guide.html#space-fit",
            "pothos-yellow.html#pothos-check",
            "snake-soft.html#snake-check",
        ):
            if req_url not in zh_urls:
                fail("search-index", f"js/search-index.json missing tool entry {req_url}")

    garden_data = json.loads((ROOT / "js/garden.json").read_text("utf8"))
    if not isinstance(garden_data, list) or len(garden_data) != 50:
        fail("garden-json", f"expected 50 plants in js/garden.json, found {len(garden_data) if isinstance(garden_data, list) else type(garden_data).__name__}")
    else:
        for entry in garden_data:
            pid = entry.get("id", "")
            if not (ROOT / f"{pid}.html").is_file():
                fail("garden-json", f"missing plant page for {pid}")
            tr = entry.get("traits") or {}
            if tr.get("pet") not in ("safe", "caution", "toxic") or tr.get("drought") not in ("high", "medium", "low") or tr.get("size") not in ("compact", "medium", "floor"):
                fail("garden-json-traits", f"js/garden.json missing valid traits for {pid}")

    # ASPCA pet-safety & structured plant traits verification
    plants_src = json.loads((ROOT / "src/data/plants.json").read_text("utf8"))
    known_toxic = {
        "plant-pothos", "plant-snake", "plant-monstera", "plant-fiddle",
        "plant-lucky-bamboo", "plant-dracaena", "plant-english-ivy",
        "plant-bird-of-paradise", "plant-zz", "plant-evergreen",
        "plant-rubber-plant", "plant-bear-paw", "plant-turtle-back",
        "plant-aloe", "plant-hyacinth", "plant-gardenia", "plant-yucca",
        "plant-peace-lily", "plant-jade", "plant-string-of-pearls",
        "plant-heartleaf-philodendron", "plant-anthurium",
    }
    for plant in plants_src:
        pid = plant["id"]
        tr = plant.get("traits") or {}
        if tr.get("pet") not in ("safe", "caution", "toxic") or tr.get("drought") not in ("high", "medium", "low") or tr.get("humidity") not in ("low", "medium", "high") or tr.get("size") not in ("compact", "medium", "floor"):
            fail("plant-traits", f"plants.json invalid traits for {pid}: {tr}")
        has_pet_cat = "pet-safe" in (plant.get("categories") or [])
        if has_pet_cat != (tr.get("pet") == "safe"):
            fail("pet-safe-sync", f"{pid}: categories pet-safe={has_pet_cat} out of sync with traits.pet={tr.get('pet')!r}")
        if pid in known_toxic and (tr.get("pet") != "toxic" or has_pet_cat):
            fail("pet-toxicity", f"{pid}: ASPCA-toxic species must be traits.pet='toxic' and never pet-safe")
        for prefix in ("", "en-", "it-"):
            profile_html = (ROOT / f"{prefix}{pid}.html").read_text("utf8")
            marker = "<dt>宠物安全</dt>" if not prefix else 'class="plant-traits"'
            if marker not in profile_html:
                fail("profile-traits", f"{prefix}{pid}.html missing pet-safety/traits block ({marker})")
            if 'class="plant-depth"' not in profile_html or 'class="plant-tool-strip"' not in profile_html or 'id="plant-faq"' not in profile_html or '"FAQPage"' not in profile_html:
                fail("profile-depth", f"{prefix}{pid}.html missing seasonal/propagation depth section, tool strip or FAQPage JSON-LD")
            faq_count = profile_html.count('class="faq"')
            if faq_count < 3:
                fail("profile-depth", f"{prefix}{pid}.html expected >= 3 visible FAQs, found {faq_count}")

    if 'data-filter="pet"' not in (ROOT / "encyclopedia.html").read_text("utf8"):
        fail("plant-finder", "encyclopedia.html missing pet-safety filter pills")
    for hub in ("care-en.html", "care-it.html"):
        hub_html = (ROOT / hub).read_text("utf8")
        if 'data-facet="pet"' not in hub_html or 'class="facet-bar"' not in hub_html:
            fail("plant-finder", f"{hub} missing localized multi-facet filter bar")

    # EN/IT cross-content instant search indexes & home integration
    for lang in ("en", "it"):
        idx_path = ROOT / f"js/search-index-{lang}.json"
        if not idx_path.is_file():
            fail("edition-search", f"missing {idx_path.name}")
            continue
        idx_raw = idx_path.read_text("utf8")
        if re.search(r"[\u4e00-\u9fff]|undefined", idx_raw):
            fail("edition-search", f"{idx_path.name} contains CJK or 'undefined'")
        items = json.loads(idx_raw)
        kinds = defaultdict(int)
        for item in items:
            kinds[item.get("kind")] += 1
            u = item.get("url", "")
            parts = urlsplit(u)
            target = parts.path.lstrip("/")
            expected_ok = target.startswith(f"{lang}-") or target == f"care-{lang}.html"
            if not expected_ok or not (ROOT / target).is_file():
                fail("edition-search", f"{idx_path.name}: invalid or cross-lang url {u!r}")
            elif parts.fragment and f'id="{parts.fragment}"' not in (ROOT / target).read_text("utf8"):
                fail("edition-search", f"{idx_path.name}: missing anchor #{parts.fragment} in {target}")
        if kinds["plant"] != 50 or kinds["guide"] != 31 or kinds["tool"] < 26 or kinds["category"] != 27:
            fail("edition-search", f"{idx_path.name}: unexpected kind counts {dict(kinds)}")
        home_html = (ROOT / f"{lang}-index.html").read_text("utf8")
        if 'src="js/edition-search.js"' not in home_html:
            fail("edition-search", f"{lang}-index.html missing js/edition-search.js")

    # PWA manifest, Service Worker shell, and printable sitter care cards
    manifest_path = ROOT / "manifest.webmanifest"
    if not manifest_path.is_file():
        fail("pwa", "missing manifest.webmanifest")
    else:
        mf = json.loads(manifest_path.read_text("utf8"))
        if not mf.get("name") or not mf.get("start_url") or not mf.get("icons"):
            fail("pwa", "manifest.webmanifest missing required fields")
        for ico in mf.get("icons", []):
            src_icon = ico.get("src", "")
            if not src_icon or not (ROOT / src_icon).is_file():
                fail("pwa", f"manifest.webmanifest icon missing on disk: {src_icon!r}")
        for sc in mf.get("shortcuts", []):
            sc_url = sc.get("url", "").lstrip("./")
            if not sc_url or not (ROOT / sc_url).is_file():
                fail("pwa", f"manifest.webmanifest shortcut missing on disk: {sc_url!r}")

    sw_path = ROOT / "sw.js"
    if not sw_path.is_file():
        fail("pwa", "missing sw.js")
    else:
        sw_text = sw_path.read_text("utf8")
        shell_match = re.search(r"CORE_SHELL\s*=\s*\[(.*?)\]", sw_text, re.S)
        if not shell_match:
            fail("pwa", "sw.js missing CORE_SHELL list")
        else:
            for entry in re.findall(r"['\"]([^'\"]+)['\"]", shell_match.group(1)):
                if entry == "./":
                    continue
                if not (ROOT / entry).is_file():
                    fail("pwa", f"sw.js CORE_SHELL asset missing on disk: {entry}")

    for fname in html_files:
        raw = (ROOT / fname).read_text("utf8")
        if fname != "404.html" and ('rel="manifest" href="manifest.webmanifest"' not in raw or 'src="js/pwa.js"' not in raw):
            fail("pwa", f"{fname}: missing manifest link or js/pwa.js")
        if re.match(r"^(?:en-|it-)?plant-", fname):
            if 'class="print-card"' not in raw or 'class="sitter-card-note"' not in raw:
                fail("print-card", f"{fname}: missing print care card button or sitter check-off section")
            if 'class="save-garden"' not in raw or 'src="js/garden-quick.js"' not in raw:
                fail("garden-quick", f"{fname}: missing one-click save-to-garden button or script")

    for prefix in ("", "en-", "it-"):
        bulb_html = (ROOT / f"{prefix}bulb-flower-guide.html").read_text("utf8")
        if 'id="bulb-planner"' not in bulb_html or 'src="js/calculators.js"' not in bulb_html:
            fail("calculators", f"{prefix}bulb-flower-guide.html missing #bulb-planner or js/calculators.js")
        large_html = (ROOT / f"{prefix}large-plant-guide.html").read_text("utf8")
        if 'id="space-fit"' not in large_html or 'id="space-fit-data"' not in large_html or 'src="js/calculators.js"' not in large_html:
            fail("calculators", f"{prefix}large-plant-guide.html missing #space-fit or js/calculators.js")
        tools_html = (ROOT / f"{prefix}tools.html").read_text("utf8")
        if 'id="calculators"' not in tools_html or 'id="symptom-checks"' not in tools_html or 'id="embed-widget"' not in tools_html or 'src="js/tools-embed.js"' not in tools_html:
            fail("hubs", f"{prefix}tools.html missing calculators, symptom-checks, or embed-widget section")
        gl_html = (ROOT / f"{prefix}grow-light.html").read_text("utf8")
        gl_faqs = gl_html.count('class="faq"')
        if 'id="grow-light-data"' not in gl_html or 'src="js/grow-light.js"' not in gl_html or '"FAQPage"' not in gl_html or 'class="cal-table gl-table"' not in gl_html or gl_faqs < 4:
            fail("hubs", f"{prefix}grow-light.html missing grow-light-data, script, table, FAQPage JSON-LD or 4 visible FAQs")
        hm_html = (ROOT / f"{prefix}humidity.html").read_text("utf8")
        hm_faqs = hm_html.count('class="faq"')
        if 'id="humidity-data"' not in hm_html or 'src="js/humidity.js"' not in hm_html or '"FAQPage"' not in hm_html or 'class="cal-table hm-table"' not in hm_html or hm_faqs < 4:
            fail("hubs", f"{prefix}humidity.html missing humidity-data, script, table, FAQPage JSON-LD or 4 visible FAQs")
        pr_html = (ROOT / f"{prefix}propagate.html").read_text("utf8")
        pr_faqs = pr_html.count('class="faq"')
        if 'id="propagate-data"' not in pr_html or 'src="js/propagate.js"' not in pr_html or '"FAQPage"' not in pr_html or 'class="cal-table pr-table"' not in pr_html or pr_faqs < 4:
            fail("hubs", f"{prefix}propagate.html missing propagate-data, script, table, FAQPage JSON-LD or 4 visible FAQs")
        rc_html = (ROOT / f"{prefix}repot-check.html").read_text("utf8")
        rc_faqs = rc_html.count('class="faq"')
        if 'id="repot-check-data"' not in rc_html or 'src="js/repot-check.js"' not in rc_html or '"FAQPage"' not in rc_html or 'class="cal-table rc-table"' not in rc_html or rc_faqs < 4:
            fail("hubs", f"{prefix}repot-check.html missing repot-check-data, script, table, FAQPage JSON-LD or 4 visible FAQs")
        fc_html = (ROOT / f"{prefix}feed-calc.html").read_text("utf8")
        fc_faqs = fc_html.count('class="faq"')
        if 'id="feed-calc-data"' not in fc_html or 'src="js/feed-calc.js"' not in fc_html or '"FAQPage"' not in fc_html or 'class="cal-table fc-table"' not in fc_html or fc_faqs < 4:
            fail("hubs", f"{prefix}feed-calc.html missing feed-calc-data, script, table, FAQPage JSON-LD or 4 visible FAQs")
        vc_html = (ROOT / f"{prefix}vacation.html").read_text("utf8")
        vc_faqs = vc_html.count('class="faq"')
        if 'id="vacation-data"' not in vc_html or 'src="js/vacation.js"' not in vc_html or '"FAQPage"' not in vc_html or 'class="cal-table vc-table"' not in vc_html or vc_faqs < 4:
            fail("hubs", f"{prefix}vacation.html missing vacation-data, script, table, FAQPage JSON-LD or 4 visible FAQs")
        ps_html = (ROOT / f"{prefix}pests.html").read_text("utf8")
        ps_faqs = ps_html.count('class="faq"')
        ps_cards = ps_html.count('data-pest-card="')
        if 'id="pests-data"' not in ps_html or 'src="js/pests.js"' not in ps_html or '"FAQPage"' not in ps_html or 'class="cal-table ps-table"' not in ps_html or ps_faqs < 4 or ps_cards != 7:
            fail("hubs", f"{prefix}pests.html missing pests-data, script, 7 cards, table, FAQPage JSON-LD or 4 visible FAQs")
        rm_html = (ROOT / f"{prefix}rooms.html").read_text("utf8")
        rm_faqs = rm_html.count('class="faq"')
        if 'id="rooms-data"' not in rm_html or 'src="js/rooms.js"' not in rm_html or '"FAQPage"' not in rm_html or 'class="cal-table rm-table"' not in rm_html or rm_faqs < 4:
            fail("hubs", f"{prefix}rooms.html missing rooms-data, script, table, FAQPage JSON-LD or 4 visible FAQs")
        ac_html = (ROOT / f"{prefix}acclimate.html").read_text("utf8")
        ac_faqs = ac_html.count('class="faq"')
        if 'id="acclimate-data"' not in ac_html or 'src="js/acclimate.js"' not in ac_html or '"FAQPage"' not in ac_html or 'class="cal-table ac-table"' not in ac_html or ac_faqs < 4:
            fail("hubs", f"{prefix}acclimate.html missing acclimate-data, script, table, FAQPage JSON-LD or 4 visible FAQs")
        for app_slug in ("tools", "pet-safety", "window-light", "grow-light", "humidity", "propagate", "repot-check", "feed-calc", "vacation", "pests", "rooms", "acclimate", "diagnose", "calendar", "soil-mix", "watering-calc", "compare", "quiz", "garden"):
            app_html = (ROOT / f"{prefix}{app_slug}.html").read_text("utf8")
            if '"WebApplication"' not in app_html:
                fail("webapp-schema", f"{prefix}{app_slug}.html missing WebApplication JSON-LD")
        pet_html = (ROOT / f"{prefix}pet-safety.html").read_text("utf8")
        if 'id="pet-safety-data"' not in pet_html or 'src="js/pet-safety.js"' not in pet_html or '"FAQPage"' not in pet_html or "aspca.org" not in pet_html:
            fail("hubs", f"{prefix}pet-safety.html missing pet-safety-data, script, FAQPage JSON-LD or ASPCA reference")
        pet_cards = pet_html.count('class="pet-card"')
        if pet_cards != 50:
            fail("hubs", f"{prefix}pet-safety.html expected 50 pet cards, found {pet_cards}")
        wl_html = (ROOT / f"{prefix}window-light.html").read_text("utf8")
        if 'id="window-light-data"' not in wl_html or 'src="js/window-light.js"' not in wl_html or '"FAQPage"' not in wl_html:
            fail("hubs", f"{prefix}window-light.html missing window-light-data, script or FAQPage JSON-LD")
        diag_html = (ROOT / f"{prefix}diagnose.html").read_text("utf8")
        diag_faqs = diag_html.count('class="faq"')
        if 'id="diagnose-data"' not in diag_html or 'src="js/diagnose.js"' not in diag_html or '"FAQPage"' not in diag_html or diag_faqs < 4:
            fail("hubs", f"{prefix}diagnose.html missing diagnose-data, script, FAQPage JSON-LD or 4 visible FAQs")
        cal_html = (ROOT / f"{prefix}calendar.html").read_text("utf8")
        cal_faqs = cal_html.count('class="faq"')
        if 'id="calendar-data"' not in cal_html or 'src="js/calendar-guide.js"' not in cal_html or '"FAQPage"' not in cal_html or 'class="cal-table"' not in cal_html or cal_faqs < 4:
            fail("hubs", f"{prefix}calendar.html missing calendar-data, script, table, FAQPage JSON-LD or 4 visible FAQs")
        sm_html = (ROOT / f"{prefix}soil-mix.html").read_text("utf8")
        sm_faqs = sm_html.count('class="faq"')
        if 'id="soil-mix-data"' not in sm_html or 'src="js/soil-mix.js"' not in sm_html or '"FAQPage"' not in sm_html or 'class="cal-table sm-table"' not in sm_html or sm_faqs < 4:
            fail("hubs", f"{prefix}soil-mix.html missing soil-mix-data, script, table, FAQPage JSON-LD or 4 visible FAQs")
        wc_html = (ROOT / f"{prefix}watering-calc.html").read_text("utf8")
        wc_faqs = wc_html.count('class="faq"')
        if 'id="watering-calc-data"' not in wc_html or 'src="js/watering-calc.js"' not in wc_html or '"FAQPage"' not in wc_html or 'class="cal-table wc-table"' not in wc_html or wc_faqs < 4:
            fail("hubs", f"{prefix}watering-calc.html missing watering-calc-data, script, table, FAQPage JSON-LD or 4 visible FAQs")
        cmp_html = (ROOT / f"{prefix}compare.html").read_text("utf8")
        cmp_faqs = cmp_html.count('class="faq"')
        if 'id="compare-data"' not in cmp_html or 'src="js/compare.js"' not in cmp_html or '"FAQPage"' not in cmp_html or 'class="cal-table cmp-table"' not in cmp_html or cmp_faqs < 4:
            fail("hubs", f"{prefix}compare.html missing compare-data, script, table, FAQPage JSON-LD or 4 visible FAQs")
        qz_html = (ROOT / f"{prefix}quiz.html").read_text("utf8")
        qz_faqs = qz_html.count('class="faq"')
        if 'id="quiz-data"' not in qz_html or 'src="js/quiz.js"' not in qz_html or '"FAQPage"' not in qz_html or 'class="cal-table qz-table"' not in qz_html or qz_faqs < 4:
            fail("hubs", f"{prefix}quiz.html missing quiz-data, script, table, FAQPage JSON-LD or 4 visible FAQs")

    check_labels = set()
    # Verify interactive decision tools are rendered on all three editions
    for slug, anchor in (
        ("snake-soft", "snake-check"),
        ("succulent-collapse", "succulent-check"),
        ("travel-water", "travel-check"),
        ("water-cloudy", "water-cloudy-check"),
        ("orchid-buds", "orchid-buds-check"),
        ("soil-crust", "soil-crust-check"),
        ("bathroom-light", "bathroom-check"),
        ("fiddle-leaf-fig-care", "fiddle-check"),
        ("calathea-care", "calathea-check"),
        ("monstera-support", "monstera-check"),
        ("leaf-specks", "specks-check"),
        ("phalaenopsis-care", "phalaenopsis-check"),
        ("succulent-summer", "summer-check"),
        ("fern-care-guide", "fern-check"),
        ("air-plant-guide", "airplant-check"),
        ("propagation-guide", "propagation-check"),
        ("lighting-guide", "lighting-check"),
        ("hydroponic-guide", "hydroponic-check"),
        ("cactus-guide", "cactus-check"),
        ("aquatic-plant-guide", "aquatic-check"),
        ("top10-plants", "top10-check"),
        ("article-detail", "starter-check"),
        ("araceae-guide", "araceae-check"),
        ("bulb-flower-guide", "bulb-check"),
        ("large-plant-guide", "large-check"),
    ):
        for prefix in ("", "en-", "it-"):
            fname = f"{prefix}{slug}.html"
            markup = (ROOT / fname).read_text("utf8")
            if f'id="{anchor}"' not in markup or "js/care-check.js" not in markup:
                fail("decision-tool", f"{fname}: missing #{anchor} or js/care-check.js")
            garden = (ROOT / f"{prefix}garden.html").read_text("utf8")
            href = f"{fname}#{anchor}"
            labels = re.findall(r'<a href="' + re.escape(href) + r'">([^<]+)</a>', garden)
            if len(labels) != 1 or not labels[0].strip() or (prefix, labels[0].strip()) in check_labels:
                fail("garden-link", f"Missing or duplicate link or label for {href}")
            else:
                check_labels.add((prefix, labels[0].strip()))

    for prefix in ("", "en-", "it-"):
        garden = (ROOT / f"{prefix}garden.html").read_text("utf8")
        for selector in ("detail-choice", "care-month", "care-plant"):
            if f'id="{selector}-label" hidden' not in garden:
                fail("garden-noscript", f"{prefix}garden.html: empty #{selector} is not hidden until JavaScript initializes it")
        if "<noscript>" not in garden or "pests.html" not in garden and prefix == "" or f"{prefix}pests.html" not in garden:
            fail("garden-noscript", f"{prefix}garden.html: missing static no-JavaScript resource links")
        pothos_href = f"{prefix}pothos-yellow.html#pothos-check"
        if f'href="{pothos_href}"' not in garden:
            fail("garden-link", f"{prefix}garden.html: missing #{pothos_href} in care-checks directory")
        privacy = (ROOT / f"{prefix}privacy.html").read_text("utf8")
        if not re.search(r'<a href="' + re.escape(f"{prefix}garden.html") + r'">[^<]+</a>[^<]{0,220}JSON', privacy):
            fail("privacy-backup", f"{prefix}privacy.html: garden section does not disclose JSON backup export/import")
        if not re.search(r"theme|tema|主题", privacy, re.I):
            fail("privacy-theme", f"{prefix}privacy.html: shared theme preference is not disclosed")
        repotting = (ROOT / f"{prefix}repotting-guide.html").read_text("utf8")
        if "<noscript>" not in repotting or "18" not in repotting or "12" not in repotting or "15" not in repotting:
            fail("repotting-noscript", f"{prefix}repotting-guide.html: missing visible-form no-JavaScript example")
        pest_article = (ROOT / f"{prefix}pest-article.html").read_text("utf8")
        if f'href="{prefix}pests.html"' not in pest_article:
            fail("pest-guide", f"{prefix}pest-article.html: missing link to the 7-pest identifier")

    not_found = ROOT / "404.html"
    if not_found.is_file():
        not_found_html = not_found.read_text("utf8")
        for needle in (
            "https://plant-care-guide.xyz",
            'name="viewport"',
            'class="skip-link"',
            "<main",
            'href="/index.html"',
            'href="/en-index.html"',
            'href="/it-index.html"',
            "data-theme",
        ):
            if needle not in not_found_html:
                fail("404-page", f"404.html missing {needle}")
        for href in re.findall(r'<(?:a|link)[^>]+href="([^"]+)"', not_found_html):
            if not href.startswith(("/", "https://", "#")):
                fail("404-page", f"404.html uses a non-root-relative link: {href}")
        if "plantcareguide.com" in not_found_html or (ROOT / "404.jsonld").exists():
            fail("404-page", "404 page contains the wrong domain or a redundant 404.jsonld")
    else:
        fail("404-page", "missing root 404.html")

    if not (ROOT / "src/check-external-links.py").is_file():
        fail("external-links", "missing src/check-external-links.py")
    if not (ROOT / ".github/workflows/external-links.yml").is_file():
        fail("external-links", "missing manual external link workflow")
    else:
        external_workflow = (ROOT / ".github/workflows/external-links.yml").read_text("utf8")
        if "workflow_dispatch:" not in external_workflow or "schedule:" in external_workflow:
            fail("external-links", "external link workflow must be manual-only")

    llms_path = ROOT / "llms.txt"
    if not llms_path.is_file():
        fail("llms", "missing root llms.txt")
    else:
        llms_txt = llms_path.read_text("utf8")
        for needle in ("https://plant-care-guide.xyz/en-tools.html", "https://plant-care-guide.xyz/en-grow-light.html", "https://plant-care-guide.xyz/en-humidity.html", "https://plant-care-guide.xyz/en-propagate.html", "https://plant-care-guide.xyz/en-repot-check.html", "https://plant-care-guide.xyz/en-feed-calc.html", "https://plant-care-guide.xyz/en-vacation.html", "https://plant-care-guide.xyz/en-pests.html", "https://plant-care-guide.xyz/en-rooms.html", "https://plant-care-guide.xyz/en-acclimate.html", "ASPCA"):
            if needle not in llms_txt:
                fail("llms", f"llms.txt missing expected entry: {needle}")

    indexnow_src = (ROOT / "src/indexnow.py").read_text("utf8")
    for tracked in ("'garden-store'", "'pet-safety'", "'window-light'", "'grow-light'", "'humidity'", "'propagate'", "'repot-check'", "'feed-calc'", "'vacation'", "'pests'", "'rooms'", "'acclimate'", "'tools-embed'", "'share-card'", "'diagnose'", "'calendar-guide'", "'soil-mix'", "'watering-calc'", "'compare'", "'quiz'"):
        if tracked not in indexnow_src:
            fail("indexnow-tools", f"src/indexnow.py missing {tracked} in tracked tool scripts")

    if failures:
        grouped = defaultdict(list)
        for cat, detail in failures:
            grouped[cat].append(detail)
        print(f"Quality gate FAILED with {len(failures)} issue(s) across {len(grouped)} category(ies):")
        for cat, items in sorted(grouped.items()):
            print(f"  [{cat}] ({len(items)})")
            for item in items[:5]:
                print(f"    - {item}")
            if len(items) > 5:
                print(f"    ... and {len(items) - 5} more")
        return 1

    print(
        f"Quality gate passed: {len(html_files)} pages verified "
        "(a11y landmarks/skip-links/headings/forms, OG+Twitter+Article JSON-LD, "
        "i18n isolation, CSS assets, search & garden data)"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
