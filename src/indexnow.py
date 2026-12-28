"""Notify IndexNow only about published canonical pages changed since a Git revision."""
from pathlib import Path
import concurrent.futures, json, re, subprocess, sys, time, urllib.request as http
from urllib.parse import urlsplit

root = Path(__file__).resolve().parents[1]
host = 'plant-care-guide.xyz'
base = 'https://' + host + '/'
keyfile, = [f for f in root.glob('*.txt') if re.fullmatch('[a-f0-9]{32}', f.stem)]
key = keyfile.stem
assert keyfile.read_text('ascii') == key
before = sys.argv[1]
if not re.fullmatch('[a-f0-9]{7,40}', before):
    raise ValueError('Expected a Git commit hash')
def routes(text):
    return {urlsplit(u).path[1:] or 'index.html': u for u in text.splitlines()
            if u.startswith(base) and re.fullmatch(r'[a-z0-9-]+\.html|', u[len(base):])}
old = routes(subprocess.check_output(['git','show',before+':sitemap.txt'],text=True))
new = routes((root/'sitemap.txt').read_text('utf8'))
changed = set(subprocess.check_output(['git','diff','--name-only',before,'HEAD'],text=True).splitlines())
# Only notify pages that embed a changed interactive tool.
tools = changed & {'js/'+name+'.js' for name in
                   ('pot-fit','pothos-check','kit','dose','water-log','tools','garden','garden-store','garden-quick','list-filter','care-check','edition-search','calculators','pet-safety','window-light','grow-light','humidity','propagate','repot-check','feed-calc','vacation','pests','rooms','acclimate','tools-embed','share-card','diagnose','calendar-guide','soil-mix','watering-calc','compare','quiz','finder','recovery','garden-3d','garden-sim')}
affected, assets = set(), set()
if tools:
    for path in new:
        page = (root/path).read_text('utf8')
        scripts = set(re.findall(r'<script\b[^>]*\bsrc="(js/[\w-]+\.js)"', page))
        if scripts & tools:
            affected.add(path)
            assets.update(scripts & tools)
paths = sorted(affected | (changed & (new.keys() | old.keys())) | (new.keys() ^ old.keys()))
urls = [new.get(p) or old[p] for p in paths]
print(len(urls), 'changed URLs', urls[:3], flush=True)
if not urls or '--send' not in sys.argv:
    sys.exit()
def ready(path):
    static = path == keyfile.name or path in assets
    url = base+path if static else new.get(path) or old[path]
    try:
        with http.urlopen(url+'?release='+release, timeout=15) as response:
            return (static or path in new) and response.read().splitlines() == (root/path).read_bytes().splitlines()
    except http.HTTPError as error:
        return error.code in (404,410) and path in old and path not in new
    except OSError:
        return False

pending = [keyfile.name] + sorted(assets) + paths
# Leave room in the 12-minute job for checkout, final checks and the POST.
deadline = time.monotonic() + 9 * 60
revision = subprocess.check_output(['git','rev-parse','--short','HEAD'],text=True).strip()
with concurrent.futures.ThreadPoolExecutor(6) as pool:
    retry = 0
    while time.monotonic() < deadline:
        release = revision + '-' + str(retry)
        retry += 1
        if ready(pending[0]):
            pending = [p for p, ok in zip(pending,pool.map(ready,pending)) if not ok]
        if not pending:
            break
        print('Waiting for Pages',len(pending),flush=True)
        time.sleep(max(0, min(10, deadline - time.monotonic())))
if pending:
    sys.exit('Deployment mismatch. No URLs sent.')
data = json.dumps(dict(host=host,key=key,urlList=urls)).encode()
request = http.Request('https://www.bing.com/indexnow', data, {'Content-Type':'application/json; charset=utf-8'})
try:
    response = http.urlopen(request,timeout=30)
except http.HTTPError as error:
    print(error.code,error.read(300))
    raise
with response as r:
    print('IndexNow HTTP',r.status,len(urls),'URLs')
    if r.status not in (200,202):
        sys.exit(1)
