"""Post-deployment check of public sitemap routes. No Search Console credentials required."""
from pathlib import Path
from urllib.request import urlopen
from xml.etree import ElementTree as ET
import gzip

root = Path(__file__).resolve().parents[1]
site = 'https://plant-care-guide.xyz/'
ns = '{http://www.sitemaps.org/schemas/sitemap/0.9}'

def fetch(url):
    assert url.startswith(site), url
    with urlopen(url, timeout=20) as response:
        assert response.status == 200 and response.geturl() == url, url
        if '.xml' in url:
            assert response.headers.get_content_type() in ('text/xml','application/xml'), url
        data = response.read()
        if response.headers.get('Content-Encoding') == 'gzip':
            data = gzip.decompress(data)
        return data

robots = fetch(site+'robots.txt').decode().splitlines()
assert robots == (root/'robots.txt').read_text('utf8').splitlines(), 'robots.txt differs'
routes = [line.split()[1] for line in robots if line.startswith('Sitemap:')]
plain = fetch(site+'sitemap.xml')
assert plain.splitlines() == (root/'sitemap.xml').read_bytes().splitlines(), 'production sitemap differs'
expected = (root/'sitemap.txt').read_text('utf8').splitlines()
languages = []
for route in routes:
    body = fetch(route)
    if route == routes[0]:
        assert body == plain, 'submitted and plain URLs returned different bytes'
    tree = ET.fromstring(body)
    assert tree.tag == ns+'urlset', route
    links = [node.text for node in tree.iter(ns+'loc')]
    if '/sitemap-' in route:
        languages.extend(links)
    else:
        assert links == expected, route
    print(route, len(links))
assert sorted(languages) == sorted(expected)
print('All public maps match. Check Google processing separately in Search Console.')
