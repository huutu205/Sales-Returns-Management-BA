"""Phase 09: cross-phase trace, exact role matrix, and repository-wide internal links.

Run without flags to verify committed CSV against source. With --write-trace,
regenerate only the consolidated trace from its canonical sources (no TC results).
"""
from pathlib import Path
import csv, json, re, sys, urllib.parse
from collections import Counter
from generate_acceptance import ROOT, load

DOC=ROOT/'docs'
OUT=DOC/'09-hoan-thien-portfolio'/'trace-end-to-end.csv'
def read_csv(path):
    with path.open(encoding='utf-8-sig',newline='') as f:
        return list(csv.DictReader(f))
def read_json(path):return json.loads(path.read_text(encoding='utf-8'))
def mdrows(path,prefix):
    result={}
    for line in path.read_text(encoding='utf-8').splitlines():
        if re.match(r'^\| '+prefix+r'-\d{2} \|',line):
            c=[x.strip() for x in line.strip('|').split('|')]
            assert c[0] not in result, (path,c[0])
            result[c[0]]=c
    return result
def extract(pattern,s):return set(re.findall(pattern,s))
def seq(prefix,n):return {f'{prefix}-{i:02d}' for i in range(1,n+1)}
def ids(text):return set(text.split(', ')) if text not in ('','—') else set()
def join(values):return ', '.join(sorted(values)) or '—'
def union(groups):return set().union(*groups) if groups else set()

def trace_rows():
    stories,nts,uat,uc,modelfr,fr,nfr,source=load()
    ucmap={x['id']:x for x in uc['cases']}
    models={x['uc']:x for x in modelfr}
    baselines=read_csv(DOC/'07-tieu-chi-va-nghiem-thu'/'rtm.csv')
    ui={x['FR']:x for x in read_csv(DOC/'08-thiet-ke-giao-dien'/'ui-rtm.csv')}
    needs=mdrows(DOC/'02-yeu-cau-nghiep-vu'/'01-brd.md','BRQ')
    rules=mdrows(DOC/'02-yeu-cau-nghiep-vu'/'02-business-rules.md','BR')
    overview=DOC/'01-khoi-tao'/'01-tong-quan-du-an.md'
    obj=mdrows(overview,'OBJ')
    problems=mdrows(overview,'P')
    scopes=mdrows(DOC/'01-khoi-tao'/'02-pham-vi.md','SC')
    stakeholders=mdrows(DOC/'01-khoi-tao'/'03-stakeholders.md','ST')
    assert set(needs)==seq('BRQ',19) and set(rules)==seq('BR',37)
    assert set(obj)==seq('OBJ',6) and set(problems)==seq('P',6)
    assert set(scopes)==seq('SC',9) and set(stakeholders)==seq('ST',7)
    assert set(fr)==seq('FR',48) and set(nfr)==seq('NFR',15)
    assert len(ucmap)==len(models)==46
    pairs={(x['id'],f) for x in uc['cases'] for f in x['fr']}
    ac_pairs={(x['uc'],f) for x in stories for a in x['criteria'] for f in a['fr']}
    assert pairs==ac_pairs and len(pairs)==161
    for need in needs.values():
        assert extract(r'OBJ-\d{2}',need[4])<=set(obj)
        assert extract(r'SC-\d{2}',need[4])<=set(scopes)
        assert extract(r'ST-\d{2}',need[3])<=set(stakeholders)
    rows=[]
    for r in baselines:
        rid=r['requirement_id']; functional=rid.startswith('FR-')
        assert rid in source and r['verification_status']=='Chưa chạy'
        brq=ids(r['source_need_or_objective']) if functional else set()
        assert brq<=set(needs)
        objectives=union([extract(r'OBJ-\d{2}',needs[b][4]) for b in brq]) if functional else ids(r['source_need_or_objective'])
        assert objectives and objectives<=set(obj)
        prob=union([extract(r'P-\d{2}',obj[o][3]) for o in objectives])
        sc=union([extract(r'SC-\d{2}',needs[b][4]) for b in brq])
        st=union([extract(r'ST-\d{2}',needs[b][3]) for b in brq])
        rule=ids(r['source_rules']);assert rule<=set(rules) and rule
        u=ids(r['baseline_uc']);assert u<=set(models)
        diag=union([set(models[k]['diagrams']) for k in u])
        entities=union([set(models[k]['entities']) for k in u])
        x=ui[rid] if functional else {}
        if functional:
            assert u=={k for k,v in ucmap.items() if rid in v['fr']}
            assert all(set(models[k]['fr'])==set(ucmap[k]['fr']) for k in u)
            assert x['UC']==r['baseline_uc'] and x['AC']==r['acceptance_criteria'] and x['TC']==r['test_cases']
        rows.append(dict(
            requirement_id=rid, priority=r['priority'], requirement_name=r['requirement_name'],
            problems=join(prob), objectives=join(objectives), scope=join(sc), stakeholders=join(st),
            business_requirements=join(brq), business_rules=join(rule),
            process_or_related_fr=r['source_process_or_related_fr'], use_cases=r['baseline_uc'],
            system_diagrams=join(diag), logical_entities=join(entities),
            stories=r['stories'], acceptance_criteria=r['acceptance_criteria'],
            test_cases=r['test_cases'], uat_related=r['uat_related'],
            screens=x.get('Màn hình','—'), prototype_level=x.get('Mức minh họa','Không nghiệm thu NFR'),
            prototype_limit=x.get('Giới hạn / cách thể hiện','Xem NFR và NT; không suy diễn đạt từ prototype.'),
            target_verification_status=r['verification_status']))
    assert len(rows)==63 and len({r['requirement_id'] for r in rows})==63
    assert union([ids(r['business_requirements']) for r in rows])==set(needs)
    assert union([ids(r['business_rules']) for r in rows])==set(rules)
    assert union([ids(r['objectives']) for r in rows])==set(obj)
    assert union([ids(r['problems']) for r in rows])==set(problems)
    assert union([ids(r['scope']) for r in rows])==set(scopes)
    assert union([ids(r['stakeholders']) for r in rows])==set(stakeholders)
    return rows,len(pairs)

def check_roles():
    app=(DOC/'prototype'/'app.js').read_text(encoding='utf-8')
    screens=read_json(DOC/'08-thiet-ke-giao-dien'/'screens.json')
    # Parse actual menu routes and role arrays; detail routes inherit their parent.
    menu=app.split('const nav=[')[1].split('];')[0]
    roles={}
    for row in menu.splitlines():
        m=re.search(r"\['([^']+)',[^\n]*,\[((?:'[^']+'(?:,\s*)?)+)\]\]",row)
        if m:roles[m[1]]=set(re.findall(r"'([^']+)'",m[2]))
    assert len(roles)==13
    roles.update(login={'QL','TN','DT','KHO','KT','QT'},invoice=roles['invoices'],
                 **{'return':roles['returns'],'refund':roles['refunds'],'new-return':{'DT'}})
    assert "split[0]==='new-return'&&role!=='DT'" in app
    assert {x['route']:set(x['roles']) for x in screens}==roles
    return len(roles)

def check_links():
    count=0
    for p in [ROOT/'README.md',*DOC.rglob('*.md')]:
        raw=p.read_text(encoding='utf-8')
        for link in re.findall(r'\]\(([^)\s]+)\)',raw):
            if re.match(r'^(?:[a-zA-Z][a-zA-Z0-9+.-]*:|#)',link):continue
            target=(p.parent/urllib.parse.unquote(link.split('#')[0])).resolve()
            assert target.is_relative_to(ROOT) and target.exists(),(p,link)
            count+=1
    return count

if __name__=='__main__':
    rows,pairs=trace_rows()
    if '--write-trace' in sys.argv:
        OUT.parent.mkdir(exist_ok=True)
        with OUT.open('w',encoding='utf-8-sig',newline='') as f:
            w=csv.DictWriter(f,fieldnames=list(rows[0]),lineterminator='\n');w.writeheader();w.writerows(rows)
    assert rows==read_csv(OUT),'Trace CSV has diverged; regenerate from source.'
    r=check_roles()
    n=check_links()
    levels=Counter(x['prototype_level'] for x in rows[:48])
    print(f'PASS: 6 problems / 6 objectives / 9 scope / 7 stakeholders / 19 BRQ / 37 BR → 48 FR + 15 NFR → {pairs} UC–FR pairs with direct AC → 63 consolidated rows.')
    print(f'PASS: {r} screen-role mappings match app; {levels["Mô phỏng"]} simulation, {levels["Một phần"]} partial FR; {n} local Markdown links resolved.')
    print('NOTE: verifies document/trace structure, not business UAT or runtime security.')
