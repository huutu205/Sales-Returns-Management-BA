"""Validate Phase 07 trace and document structure, not a running application."""
import csv
import re
from datetime import datetime, timedelta
from pathlib import Path

from generate_acceptance import BASE, ROOT, load, group_slug, testcase_id, label

def csv_rows(path):
    with path.open(encoding='utf-8-sig',newline='') as f:
        return list(csv.DictReader(f))

def unique(values):
    assert len(values)==len(set(values)),values
    return set(values)

def ids(prefix,count):
    return {f'{prefix}-{n:02d}' for n in range(1,count+1)}

def split_ids(text):
    return [] if text=='—' or not text else text.split(', ')

def verify_fixture_math(acs):
    # Review independent arithmetic expectations from E-01/E-02/E-04/E-06/E-07;
    # these checks do not exercise an app, database, or UAT.
    g=[180000,120000]; d=10001; total=sum(g)
    dm=[d*v//total for v in g]
    remainders=[d*v%total for v in g]
    for i in sorted(range(len(g)),key=lambda k:(-remainders[k],k))[:d-sum(dm)]:
        dm[i]+=1
    aa=[v-x for v,x in zip(g,dm)]
    q,r=divmod(aa[0],2)
    assert dm==[6001,4000] and aa==[173999,116000] and sum(aa)==289999 and [q+1,q]==[87000,86999]
    for token in ['289.999','173.999','116.000','87.000','86.999','6.001/4.000']:
        assert token in acs['AC-17.01']['then'],token
    for s,(k,t,f) in [(0,(0,0,100000)),(80000,(80000,0,20000)),(100000,(100000,0,0)),(120000,(100000,20000,0))]:
        c=100000
        assert (min(c,s),max(s-c,0),max(c-s,0))==(k,t,f)
        assert c==k+f and s==k+t and t*f==0
    assert 300000-200000==100000
    assert 5-2==3 and 3+1==4
    assert 300000-100000==200000 and 0-100000==-100000
    d0=datetime(2026,12,13)
    assert datetime(2026,12,20,23,59)<d0+timedelta(days=8)==datetime(2026,12,21)
    assert not (500000>0 and 2000000>2000000)
    assert 600000>0 and 1500000+600000>2000000
    assert not (0>0 and 2100000>2000000)

def main():
    stories,nt,uat,uc,model_trace,fr,nfr,sources=load()
    assert set(fr)==ids('FR',48) and set(nfr)==ids('NFR',15)
    req={**fr,**nfr}
    assert set(req)==set(sources)
    # Baseline UC mapping exactly once and phase 06 traces.
    ucs={x['id']:x for x in uc['cases']}
    assert unique([s['uc'] for s in stories])==set(ucs)==ids('UC',46)
    assert unique([s['id'] for s in stories])==ids('US',46)
    assert {t['uc'] for t in model_trace}==set(ucs)
    groups={g['id']:g for g in uc['groups']}
    acs={}
    by_ac={}
    for s in stories:
        u=ucs[s['uc']]
        assert s['id'].replace('US','UC',1)==s['uc'] and s['group']==u['group'] and s['title']==u['title']
        assert all(s[k].strip() for k in ['persona','want','value'])
        assert len(s['criteria'])>=2
        slug=group_slug(groups[s['group']])
        content=(BASE/'stories'/f'{slug}.md').read_text(encoding='utf-8')
        assert f"## {s['id']} — {s['title']}" in content
        assert f"**Nguồn:** {s['uc']} · {label(u['fr'])}" in content
        for i,a in enumerate(s['criteria'],1):
            aid=f"AC-{s['id'][3:]}.{i:02d}"
            assert a['id']==aid and aid not in acs
            assert unique(a['fr']) <= set(u['fr']) and a['fr']
            assert a['kind'] in ('Chính','Ngoại lệ','Biên','Quyền','Đồng thời')
            assert all(a[k].strip() for k in ['title','given','when','then'])
            assert f'### {aid} — {a["title"]}' in content
            assert f"**Test:** {testcase_id(aid)}." in content
            assert all(f in content for f in [a['given'],a['when'],a['then']])
            acs[aid]=a
            by_ac[aid]=s
    assert len(acs)==130
    assert {(s["uc"],f) for s in stories for a in s["criteria"] for f in a["fr"]}=={(u["id"],f) for u in ucs.values() for f in u["fr"]}
    assert {a['kind'] for a in acs.values()}=={'Chính','Ngoại lệ','Biên','Quyền','Đồng thời'}
    cover={f for a in acs.values() for f in a['fr']}
    assert cover==set(fr)
    assert unique([t['id'] for t in nt])==ids('NT',15)
    assert unique([t['requirement'] for t in nt])==set(nfr)
    for t in nt:
        assert t['id'].replace('NT','NFR',1)==t['requirement']
        assert all(t[k].strip() for k in ['title','level','setup','expected','environment','evidence'])
        assert len(t['steps'])>=2 and all(t['steps'])
    cases=csv_rows(BASE/'test-cases/test-cases.csv')
    case_ids=unique([t['test_id'] for t in cases])
    tcids={testcase_id(aid) for aid in acs}
    ntids={t['id'] for t in nt}
    assert case_ids==tcids|ntids and len(cases)==145
    ntmap={t['id']:t for t in nt}
    for t in cases:
        assert t['status']=='Chưa chạy'
        assert all(t[f].strip() for f in ['title','requirement_ids','preconditions','steps','expected','evidence','environment'])
        if t['test_id'] in tcids:
            a=acs[t['ac_id']]
            s=by_ac[t['ac_id']]
            assert t['test_id']==testcase_id(a['id'])
            assert t['uc_id']==s['uc'] and t['story_id']==s['id']
            assert split_ids(t['requirement_ids'])==a['fr']
            assert t['type']=='Chức năng' and t['expected']==a['then'] and t['preconditions']==a['given']
            slug=group_slug(groups[s['group']])
            md=(BASE/'test-cases'/f'{slug}.md').read_text(encoding='utf-8')
        else:
            n=ntmap[t['test_id']]
            assert t['requirement_ids']==n['requirement'] and t['expected']==n['expected'] and t['preconditions']==n['setup']
            assert t['type']=='Phi chức năng' and not any(t[k] for k in ['uc_id','story_id','ac_id'])
            md=(BASE/'test-cases/nfr.md').read_text(encoding='utf-8')
        assert f"## {t['test_id']} — {t['title']}" in md and t['expected'] in md
        assert t['priority']==('M' if any(req[r]['priority']=='M' for r in split_ids(t['requirement_ids'])) else 'S')
    uids=unique([u['id'] for u in uat])
    assert uids==ids('UAT',15)
    ufr=set()
    for u in uat:
        assert all(u[k].strip() for k in ['title','owner','roles','setup'])
        assert len(u['steps'])==3
        for step in u['steps']:
            assert step['action'].strip() and step['expected'].strip()
            assert unique(step['ac']) <= set(acs)
            assert step['ac'] or u['quality_tests']
            for a in step['ac']:
                ufr.update(acs[a]['fr'])
        assert set(u['quality_tests'])<=ntids
    assert ufr==set(fr)
    rtm=csv_rows(BASE/'rtm.csv')
    assert len(rtm)==63 and unique([r['requirement_id'] for r in rtm])==set(req)
    for r in rtm:
        rid=r['requirement_id']
        assert r['priority']==req[rid]['priority'] and r['requirement_name']==req[rid]['title']
        assert [r['source_need_or_objective'],r['source_rules'],r['source_process_or_related_fr']]==sources[rid]
        assert r['verification_status']=='Chưa chạy'
        a={a['id'] for a in acs.values() if rid in a['fr']}
        n={t['id'] for t in nt if t['requirement']==rid}
        required_tests={testcase_id(i) for i in a}|n
        assert required_tests and set(split_ids(r['test_cases']))==required_tests
        assert set(split_ids(r['acceptance_criteria']))==a
        assert set(split_ids(r['stories']))=={by_ac[i]['id'] for i in a}
        assert set(split_ids(r['baseline_uc']))=={u['id'] for u in ucs.values() if rid in u['fr']}
        assert set(split_ids(r['uat_related']))=={u['id'] for u in uat if any(a.intersection(step['ac']) for step in u['steps']) or n.intersection(u['quality_tests'])}
    # M/S numbers, trace source IDs and no phantom verification.
    assert len({i for r in rtm[:48] for i in re.findall(r'BRQ-\d{2}',r['source_need_or_objective'])})==19
    assert len({i for r in rtm[:48] for i in re.findall(r'BR-\d{2}',r['source_rules'])})==37
    assert len({i for r in rtm[:48] for i in re.findall(r'TB\d{2}',r['source_process_or_related_fr'])})==7
    assert len({i for r in rtm[48:] for i in re.findall(r'OBJ-\d{2}',r['source_need_or_objective'])})==6
    execs=csv_rows(BASE/'templates/test-execution.csv')
    assert unique([r['test_id'] for r in execs])==case_ids
    for e in execs:
        assert e['status']=='Chưa chạy' and all(not v for k,v in e.items() if k not in ['test_id','status'])
    ux=csv_rows(BASE/'templates/uat-results.csv')
    assert unique([r['uat_id'] for r in ux])==uids
    assert all(x['status']=='Chưa chạy' and not x['reviewer'] and not x['actual_result'] and not x['run_at'] and not x['evidence_ref'] for x in ux)
    assert csv_rows(BASE/'templates/defect-log.csv')==[]
    rev=(BASE/'08-kiem-tra-phase-07.md').read_text(encoding='utf-8')
    assert unique(re.findall(r'^\| (RV-06\d\d) \|',rev,re.M))=={f'RV-06{i:02d}' for i in range(1,21)}
    assert set(re.findall(r'TC-\d{2}\.\d{2}|NT-\d{2}|UAT-\d{2}',rev))<=case_ids|uids
    md=(BASE/'05-rtm.md').read_text(encoding='utf-8')
    assert unique(re.findall(r'^\| (N?FR-\d{2}) [MS] \|',md,re.M))==set(req)
    # Links and simple Markdown table shape check across output documents.
    for p in BASE.rglob('*.md'):
        text=p.read_text(encoding='utf-8')
        for link in re.findall(r'\]\(([^)]+)\)',text):
            if '://' in link or link.startswith('#'):
                continue
            assert (p.parent/link.split('#')[0]).exists(), (p,link)
        n=None
        for line in text.splitlines():
            if line.startswith('|') and line.endswith('|'):
                cols=len(re.split(r'(?<!\\)\|',line))-2
                if n is None:n=cols
                assert cols==n,(p,line,cols,n)
            else:n=None
    verify_fixture_math(acs)
    print(f'PASS Phase 07: {len(stories)} US / {len(acs)} AC; {len(tcids)} TC + {len(ntids)} NT = {len(cases)} cases; {len(uat)} UAT / {sum(len(u["steps"]) for u in uat)} steps.')
    print(f'PASS RTM: {len(fr)}/48 FR, {len(nfr)}/15 NFR; 19 BRQ, 37 BR, 7 TB, 6 OBJ baseline; {len(ufr)}/48 FR with related UAT; 20/20 Phase 06 risks linked.')
    print('PASS document/CSV links, fixture arithmetic, clean blank results and prior IDs; all test/UAT statuses Chưa chạy.')
    print('NOTE: this validates design artifacts and sample arithmetic only, not executing a software test or acceptance run.')

if __name__=='__main__':
    main()
