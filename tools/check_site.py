"""Check generated HTML's local assets, links, anchors, and page count."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
root=Path('site').resolve()
class Page(HTMLParser):
    def __init__(self, f):
        super().__init__(); self.ids=set(); self.links=[]
        self.feed(f.read_text(encoding='utf-8'))
    def handle_starttag(self,t,attrs):
        a=dict(attrs)
        if 'id' in a:self.ids.add(a['id'])
        for key in ('href','src'):
            if key in a and a[key]: self.links.append(a[key])
pages={f:Page(f) for f in root.rglob('*.html')}
problems=[]
for f,page in pages.items():
    for link in page.links:
        u=urlsplit(link)
        if u.scheme or u.netloc or link.startswith('//'): continue
        target=(f.parent/unquote(u.path)).resolve() if u.path else f
        if target.is_dir(): target=target/'index.html'
        if not target.is_file():
            # MkDocs generic 404 has root-relative links; it is tested by the Pages host.
            if f.name != '404.html': problems.append(f'{f.relative_to(root)}: missing {link}')
        elif u.fragment and target in pages and unquote(u.fragment) not in pages[target].ids:
            problems.append(f'{f.relative_to(root)}: missing anchor {link}')
if problems: raise SystemExit('\n'.join(problems))
assert len(pages)>=20, len(pages)
assert (root/'search/search_index.json').stat().st_size>1000
print(f'PASS: {len(pages)} HTML files; local links/anchors and search index verified.')
