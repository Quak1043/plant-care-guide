#!/usr/bin/env python3
"""Manually audit the site's cited horticultural references."""

from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from pathlib import Path
import socket
import sys
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
REFERENCE_HOSTS = {
    "plants.ces.ncsu.edu",
    "www.rhs.org.uk",
    "sites.cortland.edu",
    "extension.umn.edu",
    "site.extension.uga.edu",
    "extension.psu.edu",
    "extension.illinois.edu",
    "extension.missouri.edu",
    "www.aos.org",
}
TIMEOUT_SECONDS = 15


class ReferenceLinks(HTMLParser):
    def __init__(self):
        super().__init__()
        self.urls = set()

    def handle_starttag(self, tag, attrs):
        if tag != "a":
            return
        href = dict(attrs).get("href", "")
        parsed = urlsplit(href)
        if parsed.scheme == "https" and parsed.hostname in REFERENCE_HOSTS:
            self.urls.add(href)


def classify(status=None, error=None):
    if error is not None:
        reason = error.reason if isinstance(error, URLError) else error
        return "broken" if isinstance(reason, socket.gaierror) else "review"
    if status in (404, 410):
        return "broken"
    if status in (403, 429) or status is None or status >= 500:
        return "review"
    return "ok" if 200 <= status < 400 else "review"


def check_url(url):
    request = Request(url, method="HEAD", headers={"User-Agent": "PlantCareGuideReferenceAudit/1.0"})
    try:
        with urlopen(request, timeout=TIMEOUT_SECONDS) as response:
            status = response.status
    except HTTPError as exc:
        status = exc.code
    except (URLError, TimeoutError, socket.timeout) as exc:
        return url, classify(error=exc), str(exc)

    if status in (405, 501):
        request = Request(
            url,
            method="GET",
            headers={"Range": "bytes=0-0", "User-Agent": "PlantCareGuideReferenceAudit/1.0"},
        )
        try:
            with urlopen(request, timeout=TIMEOUT_SECONDS) as response:
                status = response.status
        except HTTPError as exc:
            status = exc.code
        except (URLError, TimeoutError, socket.timeout) as exc:
            return url, classify(error=exc), str(exc)

    return url, classify(status=status), str(status)


def cited_urls():
    urls = (ROOT / "sitemap.txt").read_text("utf8").splitlines()
    found = set()
    for item in urls:
        path = urlsplit(item).path.lstrip("/") or "index.html"
        parser = ReferenceLinks()
        parser.feed((ROOT / path).read_text("utf8"))
        found.update(parser.urls)
    return sorted(found)


def self_test():
    checks = (
        (classify(200), "ok"),
        (classify(301), "ok"),
        (classify(404), "broken"),
        (classify(410), "broken"),
        (classify(403), "review"),
        (classify(429), "review"),
        (classify(503), "review"),
        (classify(error=URLError(socket.gaierror("no DNS record"))), "broken"),
        (classify(error=TimeoutError("timed out")), "review"),
    )
    if any(actual != expected for actual, expected in checks):
        raise SystemExit(f"External-link classification test failed: {checks}")
    print("External-link classification self-test passed (404/410/DNS fail; WAF and transient errors require review).")


def main():
    if sys.argv[1:] == ["--self-test"]:
        self_test()
        return 0
    if sys.argv[1:]:
        print("Usage: python src/check-external-links.py [--self-test]", file=sys.stderr)
        return 2

    urls = cited_urls()
    if not urls:
        print("No cited horticultural reference links found.", file=sys.stderr)
        return 1
    with ThreadPoolExecutor(max_workers=8) as pool:
        results = list(pool.map(check_url, urls))

    failed = [row for row in results if row[1] == "broken"]
    review = [row for row in results if row[1] == "review"]
    print(f"Checked {len(results)} unique cited references: {len(results) - len(failed) - len(review)} reachable, {len(review)} need manual review, {len(failed)} broken.")
    for url, status, detail in results:
        if status != "ok":
            label = "BROKEN" if status == "broken" else "REVIEW"
            print(f"{label}: {url} ({detail})")
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
