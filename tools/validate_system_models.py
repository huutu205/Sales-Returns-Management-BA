"""Structural validation of Phase 06; does not test a software implementation."""
import json
import re
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / 'docs/06-mo-hinh-he-thong'

def read(name):
    return json.loads((BASE / 'model' / name).read_text(encoding='utf-8'))

def unique(items):
    assert len(items) == len(set(items)), items
    return set(items)

def check_activity(flow, roles):
    assert flow
    terminated = False
    for n in flow:
        assert not terminated, 'Unreachable activity node'
        if 'action' in n:
            assert n['action'] and n['role'] in roles, n
        elif 'decision' in n:
            assert n['decision'] and n['yes'] and n['no'], n
            yes, no = check_activity(n['yes'], roles), check_activity(n['no'], roles)
            terminated = yes and no
        elif 'end' in n:
            assert n['end']
            terminated = True
        else:
            raise AssertionError(n)
    return terminated

def check_sequence(items, participants):
    assert items
    for n in items:
        if n['kind'] == 'message':
            assert n['source'] in participants and n['target'] in participants and n['label'], n
            assert n['style'] in ('call', 'return')
        elif n['kind'] == 'note':
            assert n['text']
        elif n['kind'] == 'alt':
            assert len(n['branches']) >= 2
            unique([x['guard'] for x in n['branches']])
            for branch in n['branches']:
                assert branch['guard']
                check_sequence(branch['items'], participants)
        else:
            raise AssertionError(n)

def check_state(s):
    nodes = unique([x['id'] for x in s['states']])
    assert set(s['terminal']) <= nodes
    tr = s['transitions']
    starts = [t for t in tr if t['source'] == 'start']
    assert len(starts) == 1 and not starts[0]['label'], s['id']
    for t in tr:
        assert t['source'] in nodes | {'start'} and t['target'] in nodes
        assert t['source'] not in s['terminal']
        if t['source'] != 'start':
            assert t['label']
    reached = {'start'}
    while True:
        more = reached | {t['target'] for t in tr if t['source'] in reached}
        if more == reached:
            break
        reached = more
    assert reached == nodes | {'start'}, (s['id'], nodes - reached)
    for x in s['states']:
        if x.get('kind') == 'choice':
            choices = [t for t in tr if t['source'] == x['id']]
            assert len(choices) >= 2 and all(t['label'].startswith('[') for t in choices)

def main():
    p, d, trace = read('process-model.json'), read('data-model.json'), read('trace.json')
    uc_data = json.loads((ROOT / 'docs/05-use-case/model/use-cases.json').read_text(encoding='utf-8'))
    uc = {x['id']: x for x in uc_data['cases']}
    roles = {x['name'] for x in uc_data['actors'].values()} | {'Hệ thống', 'Kho', 'Quản lý', 'Đổi trả', 'Thu ngân / Đổi trả'}
    assert len(uc) == 46
    diags = {}
    for kind, prefix, folder in [('activities','AD','activity'),('sequences','SD','sequence'),('states','ST','state')]:
        assert len(p[kind]) == 8
        for i, s in enumerate(p[kind], 1):
            assert s['id'] == f'{prefix}-{i:02d}' and s['id'] not in diags and s['title']
            assert unique(s['uc']) <= set(uc) and s['uc']
            diags[s['id']] = s
            path = BASE / folder / (s['id'].lower()+'.puml')
            source = path.read_text(encoding='utf-8')
            assert source.startswith('@startuml') and source.rstrip().endswith('@enduml')
            if kind == 'activities':
                assert check_activity(s['flow'], roles), s['id']
            elif kind == 'sequences':
                participants = unique([v['id'] for v in s['participants']])
                assert all(v['kind'] in ['actor','boundary','control','database'] and v['label'] for v in s['participants'])
                assert all(v['id'] in uc_data['actors'] for v in s['participants'] if v['kind']=='actor')
                check_sequence(s['items'], participants)
            else:
                check_state(s)
    assert len(d['tables']) == 38 and len(d['groups']) == 4
    unique([t['name'] for t in d['tables']])
    groups = unique([g['id'] for g in d['groups']])
    tables = {t['name']: t for t in d['tables']}
    fields = 0
    fk_count = 0
    for t in tables.values():
        assert t['group'] in groups and t['title'] and t['purpose']
        fns = unique([f['name'] for f in t['fields']])
        fields += len(fns)
        assert len([f for f in t['fields'] if f.get('pk')]) == 1
        for f in t['fields']:
            assert f['type'] in {'ID','CODE','TEXT','HASH','VND','QTY','INT','TIME','BOOL','JSON'}, f
            assert type(f['nullable']) is bool and f['description'], f
            if f.get('pk'):
                assert not f['nullable']
            if f.get('fk'):
                fk_count += 1
                table, name = f['fk'].split('.')
                target = next(i for i in tables[table]['fields'] if i['name']==name)
                assert target.get('pk') or target.get('uk'), (t['name'], f)
                assert target['type'] == f['type'], (t['name'], f)
        md = (BASE/'dictionary'/('dd-'+t['group']+'.md')).read_text(encoding='utf-8')
        block = md.split('## '+t['name']+' — ')[1].split('\n## ')[0]
        rows = re.findall(r'^\| (\w+) \| (?:ID|CODE|TEXT|HASH|VND|QTY|INT|TIME|BOOL|JSON) \|',block,re.M)
        assert unique(rows) == fns, t['name']
    assert fields == 322
    assert len(trace) == 46 and unique([t['uc'] for t in trace]) == set(uc)
    frs = set()
    all_entities = set()
    for row in trace:
        uid = row['uc']
        assert row['fr'] == uc[uid]['fr'], uid
        frs.update(row['fr'])
        assert set(row['diagrams']) == {n for n,s in diags.items() if uid in s['uc']}
        assert row['entities'] and unique(row['entities']) <= set(tables)
        all_entities.update(row['entities'])
    assert frs == {f'FR-{i:02d}' for i in range(1,49)}
    assert all_entities == set(tables), set(tables)-all_entities
    trace_md = (BASE/'05-truy-vet.md').read_text(encoding='utf-8')
    assert unique(re.findall(r'^\| (UC-\d+) —',trace_md,re.M)) == set(uc)
    erds = {'ER-00'} | {'ER-'+g for g in groups}
    for e in erds:
        assert (BASE/'erd'/(e.lower()+'.dot')).is_file()
    svg = list((BASE/'preview').glob('*.svg'))
    assert {s.stem.upper() for s in svg} == set(diags) | erds
    for file in svg:
        node = ET.parse(file).getroot()
        assert node.tag.endswith('}svg') and len(node) > 0
        assert all(float(x.rstrip('ptpx'))>0 for x in [node.get('width'),node.get('height')])
    for md in BASE.rglob('*.md'):
        for link in re.findall(r'\]\(([^)]+)\)',md.read_text(encoding='utf-8')):
            if '://' in link or link.startswith('#'):
                continue
            assert (md.parent/link.split('#')[0]).exists(), (md.name,link)
    print(f'PASS Phase 06 structure: {len(diags)} behavioral diagrams + {len(erds)} ERDs; {len(tables)} entities / {fields} fields / {fk_count} FKs; {len(uc)} UC / {len(frs)} FR; SVG XML and internal links.')
    print('PASS is structural/document trace validation only, not executable UAT or physical database testing.')

if __name__ == '__main__':
    main()
