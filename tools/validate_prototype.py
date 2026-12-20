"""Check Phase 08 trace integrity and static artifact references (not UAT)."""
from pathlib import Path
import csv, json, re
from xml.etree import ElementTree
ROOT=Path(__file__).resolve().parents[1]
D=ROOT/'docs/08-thiet-ke-giao-dien'
P=ROOT/'docs/prototype'
screens=json.loads((D/'screens.json').read_text())
routes={r['route'] for r in screens}
ids={r['id'] for r in screens}
assert len(screens)==len(routes)==len(ids)==18
assert ids=={f'UI-{i:02}' for i in range(1,19)}
app=(P/'app.js').read_text()
for r in screens:
    assert set(r['roles'])<=set('TN DT KHO QL KT QT'.split())
    assert not r['parent'] or r['parent'] in routes
    assert r['route']=='login' or re.search(r"['\"]?"+re.escape(r['route'])+r"['\"]?\s*:",app.split('const views=')[1].split(';')[0])
with (D/'ui-rtm.csv').open(encoding='utf-8-sig') as f: trace=list(csv.DictReader(f))
with (ROOT/'docs/07-tieu-chi-va-nghiem-thu/rtm.csv').open(encoding='utf-8-sig') as f: base={r['requirement_id']:r for r in csv.DictReader(f) if r['requirement_id'].startswith('FR-')}
assert len(trace)==len(base)==48 and {r['FR'] for r in trace}==set(base)
for r in trace:
    assert set(r['Màn hình'].split(', '))<=ids and r['Màn hình']
    assert r['Mức minh họa'] in ('Một phần','Mô phỏng') and r['Giới hạn / cách thể hiện']
    for k,b in [('UC','baseline_uc'),('US','stories'),('AC','acceptance_criteria'),('TC','test_cases'),('UAT tham chiếu','uat_related')]:
        assert r[k]==base[r['FR']][b], (r['FR'],k)
    assert base[r['FR']]['verification_status']=='Chưa chạy'
assert len(list((D/'preview').glob('wf-*.svg')))==10
for f in (D/'preview').glob('*.svg'):
    ElementTree.parse(f)
    assert f.stat().st_size>500
for f in [P/'index.html', P/'wireframes.html', P/'huong-dan.html', ROOT/'docs/index.html']:
    for url in re.findall(r'(?:href|src)="([^"]+)"',f.read_text()):
        if not url.startswith(('https://','#')):
            assert (f.parent/url).is_file(),(f,url)
print(f'PASS: {len(screens)} UI, {len(trace)} FR with unchanged UC/US/AC/TC/UAT refs, 10 wireframes, 1 sitemap, static links.')
