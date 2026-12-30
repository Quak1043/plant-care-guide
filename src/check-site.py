from pathlib import Path
from urllib.parse import urljoin,urlsplit,unquote,parse_qs
from xml.etree import ElementTree as ET
import re,json,html
root=Path(__file__).resolve().parents[1]
urls=(root/'sitemap.txt').read_text('utf8').splitlines()
ns='{http://www.sitemaps.org/schemas/sitemap/0.9}'
maps=ET.parse(root/'sitemap.xml').getroot()
assert maps.tag==ns+'urlset'
assert [x.text for x in maps.iter(ns+'loc')]==urls
parts=[urljoin(urls[0],'sitemap-'+lang+'.xml') for lang in ('zh','en','it')]
image_ns='{http://www.google.com/schemas/sitemap-image/1.1}'
illustrated=0
for entry in maps:
    loc=entry.findtext(ns+'loc')
    images=[x.text for x in entry.iter(image_ns+'loc')]
    page=(root/(urlsplit(loc).path[1:] or 'index.html')).read_text('utf8')
    assert len(set(images))==len(images)
    for image in images:
        path=urlsplit(image).path[1:]
        assert image==urljoin(urls[0],path) and (root/path).is_file() and 'src="'+path+'"' in page,image
    if 'class="read-options"' in page:
        assert len(images)>=3,loc
        illustrated+=1
print(illustrated,'illustrated pages in primary sitemap')
combined=[]
for part in parts:
    lang=part.split('-')[-1][:2]
    items=[x.text for x in ET.parse(root/urlsplit(part).path[1:]).iter(ns+'loc')]
    assert items
    for item in items:
        source=(root/(urlsplit(item).path[1:] or 'index.html')).read_text('utf8')
        assert re.search('<html[^>]+lang="'+lang,source),item
    combined.extend(items)
assert sorted(combined)==sorted(urls)
assert urls == [x.text for x in ET.parse(root/'pages.xml').iter('{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
assert len(set(urls))==len(urls)
titles=set()
bad=set()
pages={urlsplit(u).path:(root/(urlsplit(u).path.strip('/') or 'index.html')).read_text('utf8') for u in urls}

for u in urls:
    s=pages[urlsplit(u).path]
    assert 'rel="canonical" href="'+u+'"' in s,u
    title=re.search('<title>(.*?)</title>',s).group(1)
    assert title not in titles,title
    titles.add(title)
    assert len(re.findall(r'"@type"\s*:\s*"FAQPage"',s))<=1,u
    for data in re.findall('<script type="application/ld\\+json">(.*?)</script>',s,re.S):
        json.loads(data)
    for href in re.findall('(?:href|src)="(.*?)"',s):
        v=urlsplit(urljoin(u,html.unescape(href)))
        if v.netloc!=urlsplit(u).netloc: continue
        path='/' if v.path=='/index.html' else v.path
        if path in pages and v.query and re.fullmatch(r'/(?:en-|it-)?(?:garden|soil-mix|watering-calc|diagnose|propagate|compare|rooms|acclimate|pet-safety|grow-light)\.html',path):
            raise AssertionError('Use client-side prefill for tool links: '+href)
        if path not in pages:
            if not (root/path.lstrip('/')).is_file(): bad.add(href)
        elif v.fragment.startswith('prefill?'):
            opts=parse_qs(v.fragment.split('?',1)[1],strict_parsing=True)
            tool=re.sub(r'^/(en-|it-)?','',path).removesuffix('.html')
            allowed={'garden':'plant other section','compare':'a b','diagnose':'group symptom','soil-mix':'preset',
                     'rooms':'room','acclimate':'group','pet-safety':'plant status','watering-calc':'plant',
                     'grow-light':'plant','propagate':'plant'}
            assert opts and tool in allowed and set(opts)<=set(allowed[tool].split()),href
            assert not v.query and all(len(values)==1 and re.fullmatch('[a-z0-9-]+',values[0]) for values in opts.values()),href
            for key, [value] in opts.items():
                if key=='section': assert value in ('plan','compare') and 'id="'+value+'"' in pages[path],href
                if key in ('plant','other','a','b') and tool!='grow-light': assert '/'+value+'.html' in pages,href
        elif v.fragment and 'id="'+unquote(v.fragment)+'"' not in pages[path]:
            bad.add(href)
print(len(pages), 'pages',len(bad),'unresolved',sorted(bad)[:15])
assert not bad

# Each language must link to the same set of canonical translations.
def alternates(source):
    return dict(re.findall(r'<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"',source))
descriptions=set()
for url in urls:
    path=urlsplit(url).path
    source=pages[path]
    group=alternates(source)
    assert set(group)=={'zh-CN','en','it','x-default'},url
    assert group['x-default']==group['zh-CN'] and url in group.values(),url
    for target in group.values():
        assert target in urls and alternates(pages[urlsplit(target).path])==group,url
    if path.startswith(('/en-category-','/it-category-')):
        desc=re.search('<meta name="description" content="([^"]+)"',source).group(1)
        assert len(desc)>55 and desc not in descriptions,url
        descriptions.add(desc)
        body=source.split('<main>')[1].split('</main>')[0]
        assert desc in body and '<li><a ' in body,url
        for plant in set(re.findall(r'href="((?:en|it)-plant-[^"]+\.html)"',body)):
            paragraphs=re.findall('<p>(.*?)</p>',pages['/'+plant])
            assert all(p not in body for p in paragraphs if len(p)>90),url
print(len(descriptions),'distinct localised category introductions checked')

# Inspect the rendered article text separately from navigation and profile links.
guides=json.loads((root/'src/data/locales/guide-sections.json').read_text('utf8'))
seen=set()
lengths=[]
for slug,blocks in guides.items():
    for i,lang in enumerate(('en','it')):
        page=pages[f'/{lang}-{slug}.html']
        article=page.split('<article class="guide">')[1].split('</article>')[0]
        assert article.count('<section>')==len(blocks)==2,slug
        for row in blocks:
            heading,body=row[i],row[i+2]
            match=re.search(r'<h2 id="([^"]+)">'+re.escape(heading+'</h2><p>'+body+'</p>'),article)
            assert match and f'href="#{match[1]}"' in article,slug
            assert body not in seen and len(body.split())>=30,slug
            seen.add(body)
        lengths.append(sum(len(x.split()) for x in re.findall('<p>([^<]+)</p>',article)))
        if slug=='watering-guide': assert 'id="waterLog"' in article
        if slug=='fertilizer-guide':
            assert 'id="dose"' in article and 'src="js/dose.js"' in article
            for field in ('concentrate','baseWater','water','unit'):
                assert 'name="'+field+'"' in article
print(len(lengths),'guides',len(seen),'unique sections',min(lengths),max(lengths),'words')

for path,source in pages.items():
    assert source.count('class="mast"')==1 and source.count('class="endmark"')==1,path
    assert len(re.findall(r'<h1(?: |>)',source))==1,path
    for value in re.findall(r' srcset="([^"]+)"',source):
        for candidate in value.split(','):
            assert (root/candidate.strip().split()[0]).is_file(),(path,candidate)
    if 'class="front"' in source:
        assert 'id="visual-check"' in source and 'id="collections"' in source
print('Shared headers, titles and responsive images verified')

for lang in ('en','it'):
    home=pages[f'/{lang}-index.html']
    cards=re.findall(r'<a href="([^"]+)"><picture>.*?</picture><span>[^<]+</span><strong>([^<]+)</strong>',home)
    assert len(cards)==7,(lang,cards)
    for target,label in cards:
        assert '<h1>'+label+'</h1>' in pages['/'+target],(target,label)
print('All 14 translated home cards match their destinations')

profiles=json.loads((root/'src/data/profile-images.json').read_text('utf8'))
plants=json.loads((root/'src/data/plants.json').read_text('utf8'))
assert set(profiles)=={p['id'] for p in plants}
for slug,rows in profiles.items():
    assert len(rows)==2 and all(len(row)==3 for row in rows),slug
    for i,prefix in enumerate(('', 'en-', 'it-')):
        page=pages[f'/{prefix}{slug}.html']
        figures=re.findall(r'<figure class="field botanical">(.*?)</figure>',page,re.S)
        assert len(figures)==2,(prefix,slug)
        for n,(figure,row) in enumerate(zip(figures,rows),1):
            src=f'assets/field/{slug}-view-{n}.webp'
            assert (root/src).is_file() and f'src="{src}"' in figure,src
            assert row[i] and row[i] in html.unescape(figure.split('<figcaption>')[1]),(prefix,src)
print(len(profiles)*3,'plant profiles checked for matching illustrations and captions')

# Check routes from the canonical homepage using ordinary HTML links only.
graph={}
for path,source in pages.items():
    assert not re.search(r'<meta[^>]+name="(?:robots|googlebot)"[^>]+noindex',source,re.I),path
    targets = {target.path for link in re.findall(r'<a\b[^>]* href="([^"]+)"', source)
               if (target := urlsplit(urljoin(urljoin(urls[0], path), link))).netloc == urlsplit(urls[0]).netloc}
    graph[path]={('/' if target=='/index.html' else target) for target in targets} & pages.keys()
distance={'/':0}
for depth in range(len(pages)):
    layer={target for path in distance if distance[path]==depth for target in graph[path]}-distance.keys()
    if not layer: break
    distance.update(dict.fromkeys(layer,depth+1))
assert not pages.keys()-distance.keys(),pages.keys()-distance.keys()
print('All pages reachable, maximum link depth',max(distance.values()), 'counts by depth', [list(distance.values()).count(n) for n in range(max(distance.values())+1)])
for prefix in ('','en-','it-'):
    hub=pages['/'+prefix+'articles.html']
    assert hub.count('class="topic-card"')==6
    assert 'id="pot-fit"' in pages['/'+prefix+'repotting-guide.html']
    for slug in guides:
        source=pages['/'+prefix+slug+'.html']
        assert 'class="topic-next"' in source and prefix+'articles.html#topic-' in source,slug

# Localised interactive tools reference the same set of real plant profiles.
for prefix in ('','en-','it-'):
    garden=pages['/'+prefix+'garden.html']
    kit=json.loads(re.search(r'<script type="application/json" id="kit-data">(.*?)</script>',garden,re.S)[1])
    assert len(kit['months'])==12 and set(kit['tips'])==set(profiles)
    assert len(kit['cases'])==18 and len(set(row[3] for row in kit['cases']))==18
    for _,target,clue,advice in kit['cases']:
        assert target.startswith(prefix) and '/'+target in pages and clue and advice
    for anchor in ('diagnose','season-plan','window-test','pest-atlas','habit','care-plant'):
        assert garden.count('id="'+anchor+'"')==1,anchor
print('Garden tools and diagnostic routes checked in three languages')

# Species references and practical observations across all three editions.
practice=json.loads((root/'src/data/profile-practice.json').read_text('utf8'))
assert set(practice)==set(profiles)
depth=json.loads((root/'src/data/plant-depth.json').read_text('utf8'))
spot_notes=json.loads((root/'src/data/leaf-observations.json').read_text('utf8'))
assert set(depth)==set(practice)
assert len({r['season'][1] for r in depth.values()})==len(depth)
for key,entry in depth.items():
    markup=pages['/en-'+key+'.html']
    assert html.escape(entry['season'][1],quote=False) in markup and entry['seasonTitleEn'] in markup,key
for slug,notes in spot_notes.items():
    path='en-plant-'+slug+'.html'
    assert all(v in pages['/'+path] for v in notes),slug
    profile=pages['/'+path]
    assert profile.index('href="#leaf-check"') < profile.index('class="vc-list"') < profile.index('id="leaf-check"'),slug
    assert any('href="'+path+'#leaf-check"' in pages['/'+start+'.html'] for start in ('en-articles','care-en','en-leaf-specks')),slug
for slug,key in [('jade','jade-leaf'),('prayer-plant','crispy-leaves'),('pilea','pilea-light')]:
    profile=pages['/en-plant-'+slug+'.html']
    assert profile.index('href="#'+key+'"') < profile.index('class="vc-list"') < profile.index('id="'+key+'"') < profile.index('id="care-case"'),slug
    pair=profile.split('id="'+key+'"')[1].split('</section>')[0]
    assert pair.count('<svg ')==2 and '<a href="https://' in pair,slug
    if slug=='prayer-plant':
        assert pair.index('Flexible edge') < pair.index('#a76535') < pair.index('Brittle margin')
print(len(depth),'English seasonal notes and',len(spot_notes),'linked leaf comparisons checked')
original=set()
for plant,record in practice.items():
    for i,prefix in enumerate(('en-','it-','')):
        source=pages['/'+prefix+plant+'.html']
        refs=re.search(r'<section class="plant-sources">(.*?)</section>',source,re.S)
        assert refs and record['url'] in refs[1],plant
        if not prefix: continue
        assert record['setting'][i] in source,plant
        for row in record['sections'][1:]:
            assert row[i] in source and row[i] not in original and len(row[i].split())>=20,plant
            original.add(row[i])
print(len(original),'distinct case study paragraphs and all plant references verified')

readers=0
for page in root.glob('*.html'):
    markup=page.read_text('utf8')
    if 'class="read-options"' in markup:
        assert markup.count('js/reader.js')==1 and markup.count('class="read-options"')==1,page
        readers+=1
    if page.name in ('index.html','en-index.html','it-index.html'):
        assert 'assets/mobile/hero-768.webp 768w' in markup and 'href="assets/field/hero.webp"' not in markup,page
    if re.search(r'id="(?:plant-query|filter)"',markup):
        assert markup.count('js/list-filter.js')==1,page
    if re.search(r'id="(?:plan|exposure)"',markup) and page.name.startswith(('en-','it-','care-')):
        assert 'js/editions.js' in markup,page
assert readers==243,readers
print(readers,'reader controls and three responsive homepages verified')

for prefix in ('','en-','it-'):
    home=(root/(prefix+'index.html')).read_text('utf8')
    assert re.search(r'imagesrcset="([^"]+)"',home)[1]==re.search(r'<source type="image/avif" srcset="([^"]+)"',home)[1]
    rendered_guides=[s for s in pages.values() if 'data-reading="true"' in s and ('href="'+prefix+'articles.html#topic-') in s]
    assert len(rendered_guides)==31,(prefix,len(rendered_guides))
    for guide in rendered_guides:
        nav=re.search(r'<nav class="topic-next".*?</nav>',guide)[0]
        paths=re.findall(r'href="([^"]+)"><span>',nav)
        assert len(set(paths))==2 and all(re.match(r'^(en-|it-)?',p)[0]==prefix for p in paths),paths
print('Three preloads and 186 contextual recommendations verified')

for path,source in pages.items():
    assert 'href="index.html' not in source and 'class="directory-link"' in source,path
for prefix in ('','en-','it-'):
    start='/'+prefix+'index.html' if prefix else '/'
    directory=re.search(r'<section id="directory".*?</section>',pages[start],re.S)[0]
    links=re.findall(r'<a href="([^"]+)"',directory)
    sublinks=[x for x in links if x.startswith(prefix+'category-')]
    assert len(sublinks)==len(set(sublinks))==21,start
    catalogue=pages['/'+(('care-'+prefix[:2]+'.html' if prefix else 'encyclopedia.html'))]
    tree=catalogue.split('id="plant-groups"')[1].split('</details>')[0]
    assert set(re.findall(r'href="([^"]+)"',tree))=={path[1:] for path in pages if path.startswith('/'+prefix+'category-')}
    for target in sublinks:
        assert '/'+target in pages
    links=[x for x in links if x not in sublinks]
    assert len(links)==len(set(links))==81,start
    for target in links:
        assert re.match(r'^(en-|it-)?',target)[0]==prefix,target
        assert 'class="read-options"' in pages['/'+target],target
print('243 plant and article links plus 63 subcategory links and language sitemap partitions verified')

direct_maps=re.findall(r'^Sitemap: (.+)$',(root/'robots.txt').read_text('utf8'),re.M)
assert direct_maps[0]==urljoin(urls[0],'sitemap.xml?v=72d6546')
assert set(parts+[urljoin(urls[0],'pages.xml')])<=set(direct_maps)
assert all((root/urlsplit(u).path[1:]).is_file() for u in direct_maps)
for prefix in ('','en-','it-'):
    targets=set()
    for slug in guides:
        source=pages['/'+prefix+slug+'.html']
        panel=re.search(r'<section class="case-links">(.*?)</section>',source)[1]
        links=re.findall(r'href="([^"]+)#care-case"',panel)
        assert links and len(set(links))==len(links),slug
        for link in links:
            assert pages['/'+link].count('id="care-case"')==1,link
        targets.update(links)
    assert targets=={prefix+p['id']+'.html' for p in plants},prefix
print('All 141 plant cases reachable from same-language care guides')

for prefix,hub in [('', '/encyclopedia.html'),('en-','/care-en.html'),('it-','/care-it.html')]:
    source=pages[hub]
    assert source.count('class="plant-question"')==len(plants)
    assert '50' in re.search('<title>(.*?)</title>',source)[1]
    snippets=set()
    for plant in plants:
        path='/'+prefix+plant['id']+'.html'
        detail=pages[path]
        question=re.search(r'class="plant-jump" href="#care-case">(.+?) ↓</a>',detail)[1]
        assert question in source and question in re.search('<title>(.*?)</title>',detail)[1],path
        desc=re.search('<meta name="description" content="([^"]+)"',detail)[1]
        assert len(desc)>35 and desc not in snippets,path
        snippets.add(desc)
        if prefix:
            trail=json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>',detail)[1])
            assert trail['@type']=='BreadcrumbList'
            assert [urlsplit(item['item']).path for item in trail['itemListElement']]==['/'+prefix+'index.html',hub,path]
print('141 plant questions, snippets and 94 localized breadcrumb trails verified')

rows=[line.split('|') for line in (root/'src/data/locales/checkpoints.txt').read_text('utf-8-sig').splitlines()]
expected=set(guides)|set(profiles)|{p[1:-5] for p in pages if p.startswith('/category-')}
assert len(rows)==len(expected) and {r[0] for r in rows}==expected
for column in range(2,5):
    assert len({r[column] for r in rows})==len(rows)
for slug,target,*labels in rows:
    assert target in guides and target!=slug and len(labels)==3
    for prefix,label in zip(('', 'en-', 'it-'),labels):
        page=pages['/'+prefix+slug+'.html']
        assert page.count('id="next-check"')==1,slug
        block=page.split('id="next-check">')[1].split('</section>')[0]
        assert label in block and 'href="'+prefix+target+'.html"' in block,slug
        if slug.startswith('category-'):
            assert '<h2>'+label+'</h2><p>' in block,slug
            assert 'href="'+prefix+slug+'.html#next-check">'+label+'</a>' in pages['/'+prefix+target+'.html'],slug
            assert label in re.search('<title>(.*?)</title>',page)[1]
            related={prefix+p['id']+'.html#care-case' for p in plants if slug[9:] in p['categories']}
            assert related and related==set(re.findall('href="([^"]+#care-case)"',block)),slug
print(len(rows),'topics verified in three languages')
dates=json.loads((root/'src/data/content-dates.json').read_text('utf8'))
for file in ['sitemap.xml','pages.xml','sitemap-zh.xml','sitemap-en.xml','sitemap-it.xml']:
    for entry in ET.parse(root/file).getroot():
        path=urlsplit(entry.findtext(ns+'loc')).path[1:] or 'index.html'
        assert entry.findtext(ns+'lastmod')==dates.get(path),path
for prefix in ('','en-','it-'):
    home=pages['/'+prefix+'index.html' if prefix else '/']
    choices=re.search(r'<nav class="guide-choices".*?</nav>',home,re.S)[0]
    starts=set(re.findall(r'href="([^"]+\.html)"',choices))
    assert len(starts)==8
    targets={prefix+slug+'.html' for slug in guides}
    reached=starts.copy()
    for file in targets:
        nav=re.search(r'<nav class="topic-next".*?</nav>',pages['/'+file],re.S)[0]
        links=re.findall(r'href="([^"]+\.html)"',nav)
        assert 'class="guide-question"' in nav and file not in links and len(set(links))==len(links),file
        if file in starts: reached.update(targets.intersection(links))
    assert reached==targets,targets-reached
print('Verified localized reading paths and sitemap dates')
for link in re.findall(r'\]\((https://plant-care-guide\.xyz/[^)]*)\)',(root/'README.md').read_text('utf8')):
    ref=urlsplit(link)
    assert ref.path in pages,link
    if ref.fragment:
        assert pages[ref.path].count('id="'+ref.fragment+'"')==1,link
for prefix in ('','en-','it-'):
    for slug in ('pest-article','repotting-guide'):
        assert 'id="compare"' in pages['/'+prefix+slug+'.html']
leaf=pages['/en-leaf-specks.html']
pots=pages['/en-repotting-guide.html']
assert leaf.index('id="yellow-spots"') < leaf.index('<article class="guide">') < leaf.index('id="track-spots"')
assert pots.index('href="#compare"') < pots.index('id="visual-check"') < pots.index('id="compare"') < pots.index('<article class="guide">')
for page,targets in [(leaf,['track-spots','specks-check']),(pots,['pot-fit','soil-volume','aftercare'])]:
    assert 'class="guide-tldr"' not in page
    for target in targets:
        assert page.count('id="'+target+'"')==1 and 'href="#'+target+'"' in page,target
print('README destinations, six comparisons and English reading shortcuts verified')
previews=0
for path,source in pages.items():
    for tag in re.findall(r'<img\b[^>]+>',source):
        if 'assets/sprig.svg' not in tag:
            assert re.search(r' alt="[^"]+"',tag),path
    if 'class="read-options"' in source or path in ('/','/en-index.html','/it-index.html'):
        previews+=1
        images=re.findall(r'property="og:image" content="https://plant-care-guide.xyz/([^"]+)"',source)
        assert len(images)==1 and (root/images[0]).is_file() and 'src="'+images[0]+'"' in source,path
        assert 'property="og:image:alt" content="' in source,path
assert previews==246 and 'msvalidate.01' in pages['/']
print('Verified',previews,'social images and all content alt attributes')
for path,source in pages.items():
    chinese=bool(re.search(r'<html[^>]+lang="zh',source))
    for script in ('adsbygoogle.js','fundingchoicesmessages.google.com'):
        assert script in source,(path,script)
    assert ('googletagmanager.com/gtag/js' in source)==chinese,(path,'gtag')
    assert 'id="privacySettings"' in source,(path,'privacySettings')
for prefix in ('','en-','it-'):
    notice=pages['/'+prefix+'privacy.html']
    assert prefix+'watering-guide.html#waterLog' in notice
    assert 'policies.google.com/technologies/ads' in notice,(prefix,'ads-policy')
    assert 'id="waterLog"' in pages['/'+prefix+'watering-guide.html']
print('Verified AdSense/CMP site-wide scope, GA4 scope, and privacy disclosures across all languages')
