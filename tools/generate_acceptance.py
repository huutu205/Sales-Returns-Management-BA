"""Generate Phase 07 portfolio documents and filterable UTF-8 CSVs from reviewed scenarios."""
import csv
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / 'docs/07-tieu-chi-va-nghiem-thu'
SRS = ROOT / 'docs/04-dac-ta-yeu-cau'
BASELINE = ROOT / 'docs/05-use-case/model/use-cases.json'

def read_json(path):
    return json.loads(path.read_text(encoding='utf-8'))

def write(path, lines):
    path.parent.mkdir(parents=True, exist_ok=True)
    text = '\n'.join(lines) if isinstance(lines, list) else lines
    path.write_text(text.rstrip()+'\n', encoding='utf-8')

def write_csv(path, columns, rows):
    path.parent.mkdir(parents=True, exist_ok=True)
    # BOM permits Vietnamese Excel import without guessing character encoding.
    with path.open('w', encoding='utf-8-sig', newline='') as f:
        w=csv.DictWriter(f, fieldnames=columns, lineterminator='\n')
        w.writeheader()
        w.writerows(rows)

def reqs(path, prefix):
    rows={}
    for m in re.finditer(r'^\| ('+prefix+r'-\d{2}) — ([MS]) \| ([^|]+) \|', path.read_text(encoding='utf-8'), re.M):
        rows[m.group(1)]={'priority':m.group(2),'title':m.group(3).strip()}
    return rows

def source_trace():
    rows = {}
    for line in (SRS/'06-ma-tran-truy-vet.md').read_text(encoding='utf-8').splitlines():
        if re.match(r'^\| (?:N?FR)-\d{2} \|',line):
            cell=[s.strip() for s in line.strip('|').split('|')]
            rows[cell[0]]=cell[1:]
    return rows

def load():
    return (
        read_json(BASE/'model/stories.json'),
        read_json(BASE/'model/nfr-tests.json'),
        read_json(BASE/'model/uat-scenarios.json'),
        read_json(BASELINE),
        read_json(ROOT/'docs/06-mo-hinh-he-thong/model/trace.json'),
        reqs(SRS/'02-yeu-cau-chuc-nang.md','FR'),
        reqs(SRS/'03-yeu-cau-phi-chuc-nang.md','NFR'),
        source_trace()
    )

def testcase_id(ac):
    return ac.replace('AC-', 'TC-', 1)

def label(ids):
    return ', '.join(ids) if ids else '—'

def pipe(v):
    return str(v).replace('|','\\|').replace('\n',' ')

def mdrow(items):
    return '| '+' | '.join(pipe(x) for x in items)+' |'

def group_slug(group):
    return group['id']+'-'+group['slug']

def main():
    stories,nfr,uat,uc,trace,fr,qr,sources=load()
    cases={c['id']:c for c in uc['cases']}
    groups={g['id']:g for g in uc['groups']}
    tr={t['uc']:t for t in trace}
    acs={a['id']:(s,a) for s in stories for a in s['criteria']}
    req={**fr,**qr}
    tc_rows=[]
    story_index=['# User Story & Acceptance Criteria','','**Phiên bản 0.7.1 (rà soát Phase 09) · 46 User Story, '+str(len(acs))+' Acceptance Criteria.** Các story là yêu cầu đích, kể cả phần xử lý nội bộ của UC-28/33 được viết từ góc nhìn DT thông qua UC gọi; không thêm actor hệ thống hay thao tác độc lập.','','Mỗi AC có Given/When/Then, nhóm tình huống và FR trực tiếp liên quan. FR của UC được giữ nguyên ở đầu story; không ép mọi AC ánh xạ tất cả FR. M/S kế thừa từ Phase 04; script lấy M nếu có ít nhất một FR M trong UC/AC.','',
                 '| Nhóm | Tài liệu | User Story | AC |','|---|---|---:|---:|']
    test_index=['# Test Case — Danh mục kiểm thử thiết kế','','TC chức năng xuất phát từ một AC, có dữ liệu/điều kiện cụ thể, bước chạy, kết quả kỳ vọng và gợi ý bằng chứng. NT kiểm thử NFR riêng. Mọi case **Chưa chạy**; không có kết quả thực tế.','',
                '| Nhóm | Tài liệu | TC |','|---|---|---:|']
    evidence={
        '01':'ID nhân viên/phiên, quyết định hoặc nhật ký đã che dữ liệu nhạy cảm; ảnh thông báo hoặc log quyền; trạng thái trước–sau.',
        '02':'SKU/phiên bản giá/chính sách; kết quả tra cứu và audit, hóa đơn cũ khi liên quan.',
        '03':'Snapshot B/R/U/Q, phiếu nguồn, bút toán và quyết định/audit trước–sau.',
        '04':'ID khách/hóa đơn, trạng thái đồng ý/ẩn; ảnh đúng quyền không lưu liên hệ thật.',
        '05':'ID hóa đơn, phân bổ, trạng thái thu và chứng từ thử; B/R và doanh số trước–sau.',
        '06':'ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.',
        '07':'ID quyết định và revision, người gửi/duyệt, F/X hoặc thực thu, nguồn trước–sau và audit.',
        '08':'ID nghĩa vụ/lần chi/tham chiếu, N/P/H, thực chi/đối chiếu, sự việc và trạng thái trước–sau.',
        '09':'Báo cáo kỳ/mốc, số tổng và nguồn đối chiếu, ca/người phụ trách và trạng thái việc mở.'
    }
    for gid,g in groups.items():
        seq=[s for s in stories if s['group']==gid]
        slug=group_slug(g)
        count=sum(len(s['criteria']) for s in seq)
        story_index.append(mdrow([g['title'],f'[US nhóm {gid}](stories/{slug}.md)',len(seq),count]))
        test_index.append(mdrow([g['title'],f'[TC nhóm {gid}](test-cases/{slug}.md)',count]))
        story_lines=['# '+g['title']+' — User Story & Acceptance Criteria','',
                     '[Danh mục story](../02-user-story.md) · [Test Case nhóm](../test-cases/'+slug+'.md) · [RTM](../05-rtm.md)','']
        test_lines=['# '+g['title']+' — Functional Test Case','',
                    '**Chưa chạy.** Điều kiện/dữ liệu dưới đây là fixture độc lập; reset trước mỗi case (trừ các bước nối tiếp trong chính case). Ghi thực tế vào [mẫu thực thi](../templates/test-execution.csv). Không sử dụng tiền thật.','',
                    '[Danh mục test](../03-test-case.md) · [Story/AC](../stories/'+slug+'.md)','']
        for s in seq:
            u=cases[s['uc']]
            role_list=[uc['actors'][k]['name'] for k in u['primary']]
            priority='M' if any(fr[f]['priority']=='M' for f in u['fr']) else 'S'
            story_lines += ['## '+s['id']+' — '+s['title'],'',
                            f"**Nguồn:** {s['uc']} · {label(u['fr'])} · ưu tiên {priority}.",
                            '',
                            '**Tác nhân UC:** '+(label(role_list) if role_list else 'Không có actor trực tiếp; UC nội bộ, thừa hưởng quyền UC gọi.')+'.',
                            '',
                            f"**Là** {s['persona']}, **tôi muốn** {s['want']}, **để** {s['value']}.",
                            '',
                            '**Mô hình Phase 06:** '+(', '.join(f'[{i}](../../06-mo-hinh-he-thong/preview/{i.lower()}.svg)' for i in tr[s['uc']]['diagrams']) or 'Đặc tả UC và dữ liệu logic (không có sơ đồ hành vi riêng).'),'']
            for a in s['criteria']:
                tid=testcase_id(a['id'])
                pr='M' if any(fr[f]['priority']=='M' for f in a['fr']) else 'S'
                story_lines += [f"### {a['id']} — {a['title']}",'',
                                f"**Loại:** {a['kind']} · **FR:** {label(a['fr'])} · **Test:** {tid}.",'',
                                '- **Given — Cho trước:** '+a['given'],
                                '- **When — Khi:** '+a['when'],
                                '- **Then — Thì:** '+a['then'],'']
                steps=[v.strip(' .') for v in a['when'].split(';')]
                test_lines += [f"## {tid} — {a['title']}",'',
                                f"**Nguồn:** {s['id']} · {a['id']} · {s['uc']} · {label(a['fr'])} · {a['kind']} · ưu tiên {pr} · Chưa chạy.",
                                '',
                                '**Điều kiện và dữ liệu thử:** '+a['given'],'',
                                '**Bước thực hiện:**','']
                test_lines += [f'{i}. {st}.' for i,st in enumerate(steps,1)]
                test_lines += ['', '**Kết quả kỳ vọng:** '+a['then'],'', '**Bằng chứng cần thu:** '+evidence[gid[:2]], '']
                tc_rows.append(dict(test_id=tid,title=a['title'],type='Chức năng',priority=pr,requirement_ids=label(a['fr']),uc_id=s['uc'],story_id=s['id'],ac_id=a['id'],category=a['kind'],preconditions=a['given'],steps='; '.join(f'{i}. {st}' for i,st in enumerate(steps,1)),expected=a['then'],evidence=evidence[gid[:2]],environment='MVP đích; prototype chỉ mô phỏng',status='Chưa chạy'))
        write(BASE/'stories'/f'{slug}.md',story_lines)
        write(BASE/'test-cases'/f'{slug}.md',test_lines)
    story_index += ['', '**Tổng:** '+str(len(stories))+' US; '+str(len(acs))+' AC.','',
                    'Nguồn: [46 Use Case](../05-use-case/02-danh-muc-va-truy-vet.md), [48 FR](../04-dac-ta-yeu-cau/02-yeu-cau-chuc-nang.md), [Business Rules](../02-yeu-cau-nghiep-vu/02-business-rules.md). Xem [quy ước fixture](07-du-lieu-kiem-thu.md).']
    test_index += [mdrow(['Phi chức năng','[NT-01–15](test-cases/nfr.md)',len(nfr)]),'',
                   f"**Tổng:** {len(acs)} TC chức năng + {len(nfr)} NT = {len(acs)+len(nfr)} case thiết kế, chưa chạy.",'',
                   'Dữ liệu lọc Excel: [test-cases.csv](test-cases/test-cases.csv). Chạy theo [kế hoạch nghiệm thu](04-uat.md), ghi kết quả thực chất vào [test-execution.csv](templates/test-execution.csv), lỗi vào [defect-log.csv](templates/defect-log.csv).']
    write(BASE/'02-user-story.md',story_index)
    write(BASE/'03-test-case.md',test_index)
    nfr_lines=['# Non-functional Test Case','','**15 bài kiểm tra mục tiêu chất lượng.** Chưa thực hiện. Phạm vi và cấu hình phải được ghi thực tế. Không suy ra NFR đạt từ ảnh/demonstration.','','[Danh mục test](../03-test-case.md) · [NFR baseline](../../04-dac-ta-yeu-cau/03-yeu-cau-phi-chuc-nang.md)','']
    for t in nfr:
        rid=t['requirement'];p=qr[rid]['priority']
        nfr_lines += [f"## {t['id']} — {t['title']}",'',f"**Nguồn:** {rid} · {t['level']} · ưu tiên {p} · Chưa chạy.",'','**Môi trường:** '+t['environment'],'','**Điều kiện/dữ liệu:** '+t['setup'],'','**Bước thực hiện:**','']
        nfr_lines += [f'{i}. {st}' for i,st in enumerate(t['steps'],1)]
        nfr_lines += ['', '**Tiêu chí đạt:** '+t['expected'],'','**Bằng chứng cần thu:** '+t['evidence'],'']
        tc_rows.append(dict(test_id=t['id'],title=t['title'],type='Phi chức năng',priority=p,requirement_ids=rid,uc_id='',story_id='',ac_id='',category=t['level'],preconditions=t['setup'],steps='; '.join(f'{i}. {st}' for i,st in enumerate(t['steps'],1)),expected=t['expected'],evidence=t['evidence'],environment=t['environment'],status='Chưa chạy'))
    write(BASE/'test-cases/nfr.md',nfr_lines)
    cols=list(tc_rows[0])
    write_csv(BASE/'test-cases/test-cases.csv',cols,tc_rows)
    write_csv(BASE/'templates/test-execution.csv',['test_id','build_or_commit','environment','tester','run_at','actual_result','status','evidence_ref','defect_id','notes'],[dict(test_id=t['test_id'],status='Chưa chạy') for t in tc_rows])
    urows=[]
    u_lines=['# UAT Scenario — Kịch bản nghiệm thu nghiệp vụ','','15 kịch bản giả lập xuyên vai trò. Mỗi kịch bản có nhiều bước xác nhận; vai trò phụ trách là đề xuất, chưa có stakeholder ký. AC liên quan là ánh xạ nghiệp vụ (dữ liệu có thể khác fixture TC), không thay cho chạy TC riêng. Không suy ra tất cả test đã chạy từ một UAT.','',
             '[Kế hoạch UAT](04-uat.md) · [Mẫu kết quả](templates/uat-results.csv)','']
    for u in uat:
        u_lines += [f"## {u['id']} — {u['title']}",'',f"**Người nghiệm thu dự kiến:** {u['owner']} · **Vai trò:** {u['roles']} · **Trạng thái:** Chưa chạy.",
                    '', '**Chuẩn bị / dữ liệu:** '+u['setup'],'',
                    '| Bước | Thao tác | Kết quả kỳ vọng | AC liên quan |','|---:|---|---|---|']
        for i,s in enumerate(u['steps'],1):
            u_lines.append(mdrow([i,s['action'],s['expected'],label(s['ac'])]))
        if u['quality_tests']:
            u_lines+=['','**Bài kiểm tra NFR liên quan:** '+label(u['quality_tests'])+'; đo theo phương pháp NT tương ứng.']
        u_lines += ['', '**Bằng chứng cần thu:** ID chứng từ hoặc ảnh màn hình, số dư trước–sau/kết quả thực tế cho từng bước; ghi vai trò, phiên bản, thời điểm, lỗi và người review. Không có bằng chứng thực thi ở phiên bản tài liệu này.','']
        refs=sorted({a for step in u['steps'] for a in step['ac']})
        urows.append(dict(uat_id=u['id'],title=u['title'],owner=u['owner'],related_ac=label(refs),quality_tests=label(u['quality_tests']),status='Chưa chạy'))
    write(BASE/'06-kich-ban-uat.md',u_lines)
    write_csv(BASE/'templates/uat-results.csv',['uat_id','title','owner','related_ac','quality_tests','status','build_or_commit','reviewer','run_at','actual_result','evidence_ref','defect_id','decision_or_notes'],urows)
    write_csv(BASE/'templates/defect-log.csv',['defect_id','title','source_test_or_uat','requirement_ids','severity','priority','environment','build_or_commit','steps_to_reproduce','expected','actual','evidence_ref','assignee','status','retest_ref','waiver_ref'],[])
    # Direct verification trace. UC membership uses baseline; AC and TC use precise scenario tags.
    rtm=[]
    for rid,v in req.items():
        is_nfr=rid.startswith('NFR')
        related=[u for u in uc['cases'] if rid in u['fr']] if not is_nfr else []
        criteria=[(s,a) for s,a in acs.values() if rid in a['fr']]
        nts=[t['id'] for t in nfr if t['requirement']==rid]
        direct_ac={a['id'] for s,a in criteria}
        uats=[u['id'] for u in uat if any(direct_ac.intersection(st['ac']) for st in u['steps']) or set(nts).intersection(u['quality_tests'])]
        row=dict(requirement_id=rid,priority=v['priority'],requirement_name=v['title'],source_need_or_objective=sources[rid][0],source_rules=sources[rid][1],source_process_or_related_fr=sources[rid][2],
                 baseline_uc=label([u['id'] for u in related]),stories=label(sorted({s['id'] for s,a in criteria})),acceptance_criteria=label(sorted(direct_ac)),test_cases=label([testcase_id(a['id']) for s,a in criteria]+nts),uat_related=label(uats),verification_status='Chưa chạy')
        rtm.append(row)
    write_csv(BASE/'rtm.csv',list(rtm[0]),rtm)
    lines=['# Requirements Traceability Matrix (RTM)','','**Baseline:** 48 FR + 15 NFR; 19 BRQ, 37 BR, 7 TO-BE, 6 OBJ kế thừa Phase 04. Truy vết theo hai chiều: nguồn → FR/NFR → UC → US/AC → TC/NT → UAT liên quan; và ngược từ test về FR.','','- Cột UC là liên kết đầy đủ từ Phase 05; cột US/AC chỉ tiêu chí trực tiếp gắn FR. Không bắt buộc từng cặp UC–FR có một AC riêng vì FR có thể được kiểm tra ở nhiều UC.','- UAT liên quan được suy từ AC ở bước nghiệp vụ; không phải bằng chứng đã chạy hoặc đủ mọi nhánh. NFR có NT riêng, UAT-15 chỉ liên quan NFR-11–14.','- FR “M” bắt buộc và “S” nên có giữ nguyên. Tất cả kết quả “Chưa chạy”. CSV mở bằng Excel để lọc: [rtm.csv](rtm.csv).','',
           '## 1. FR → Use Case / User Story / Acceptance Criteria / Test / UAT','',
           '| FR | Nguồn BRQ / BR | UC baseline | AC trực tiếp (US cùng số) | TC | UAT liên quan | Trạng thái |','|---|---|---|---|---|---|---|']
    for r in rtm[:len(fr)]:
        lines.append(mdrow([r['requirement_id']+' '+r['priority'],r['source_need_or_objective']+' / '+r['source_rules'],r['baseline_uc'],r['acceptance_criteria'],r['test_cases'],r['uat_related'],r['verification_status']]))
    lines += ['','## 2. NFR → mục tiêu / Test / UAT','',
              '| NFR | Mục tiêu / BR | FR liên quan theo SRS | NT | UAT liên quan | Trạng thái |','|---|---|---|---|---|---|']
    for r in rtm[len(fr):]:
        lines.append(mdrow([r['requirement_id']+' '+r['priority'],r['source_need_or_objective']+' / '+r['source_rules'],r['source_process_or_related_fr'],r['test_cases'],r['uat_related'],r['verification_status']]))
    lines += ['', '## 3. Ví dụ đọc ngược','','TC-36.01 → AC-36.01 → US-36 / UC-36 → FR-29, FR-30 → BRQ-13/14, BR-26/27 → DT-02 (lũy kế F/X). UAT-06 liên quan. Nếu đổi ngưỡng, đánh giá ảnh hưởng cả tiêu chí biên AC-28.03, AC-36.01/04, báo cáo và prototype. Không sửa baseline ngầm.','',
              'Xem [nguồn FR → BRQ/BR/BPMN](../04-dac-ta-yeu-cau/06-ma-tran-truy-vet.md), [UC → mô hình → dữ liệu](../06-mo-hinh-he-thong/05-truy-vet.md), [danh mục test](03-test-case.md), [UAT](06-kich-ban-uat.md).']
    write(BASE/'05-rtm.md',lines)
    print(f'Generated {len(stories)} stories, {len(acs)} AC/TC, {len(nfr)} NT, {len(uat)} UAT, {len(rtm)} RTM rows.')

if __name__=='__main__':
    main()
