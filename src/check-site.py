from pathlib import Path
from urllib.parse import urljoin,urlsplit,unquote
from xml.etree import ElementTree as ET
import re,json,html
root=Path(__file__).resolve().parents[1]
urls=(root/'sitemap.txt').read_text('utf8').splitlines()
assert urls==[x.text for x in ET.parse(root/'sitemap.xml').iter('{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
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
    for data in re.findall('<script type="application/ld\\+json">(.*?)</script>',s,re.S):
        json.loads(data)
    for href in re.findall('(?:href|src)="(.*?)"',s):
        v=urlsplit(urljoin(u,html.unescape(href)))
        if v.netloc!=urlsplit(u).netloc: continue
        path='/' if v.path=='/index.html' else v.path
        if path not in pages:
            if not (root/path.lstrip('/')).is_file(): bad.add(href)
        elif v.fragment and 'id="'+unquote(v.fragment)+'"' not in pages[path]:
            bad.add(href)
print(len(pages), 'pages',len(bad),'unresolved',sorted(bad)[:15])
assert not bad
