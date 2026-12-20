#!/usr/bin/env python3
"""Tạo nguồn PlantUML, SVG (Graphviz) và Markdown từ một mô hình Use Case."""
from collections import defaultdict
from pathlib import Path
import argparse
import json
import subprocess
import textwrap

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / "docs/05-use-case"
MODEL = BASE / "model/use-cases.json"
BOUNDARY = "HỆ THỐNG QUẢN LÝ BÁN HÀNG VÀ ĐỔI TRẢ"
P = "plantuml"
V = "preview"
D = "dac-ta"

def literal(s):
    return json.dumps(s, ensure_ascii=False)

def alias(uid):
    return uid.replace("-", "")

def pathstem(g):
    return f'{g["id"]}-{g["slug"]}'

def wrap(s, width=26):
    return "\n".join(textwrap.wrap(s,width=width,break_long_words=False,break_on_hyphens=False))

def write(path, content):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")

def build_diagrams(m):
    case = {c["id"]: c for c in m["cases"]}
    groups = m["groups"]
    all_actors = m["actors"]
    sets = [("00-tong-quat", "Sơ đồ Use Case tổng quát", [case[u] for u in m["overview"]], False, True)]
    sets += [(pathstem(g), g["title"], [c for c in m["cases"] if c["group"] == g["id"]], g["id"] == "01", False) for g in groups]
    for stem,title,ucs,generalize,overview in sets:
        active = {a for c in ucs for a in c["primary"]+c["support"]}
        if generalize:
            active.update(all_actors)
        ucids = {c["id"] for c in ucs}
        rels = [r for r in m["relations"] if r["from"] in ucids and r["to"] in ucids]
        # Các association không có hướng; trái/phải chỉ là lựa chọn bố cục.
        left_default = ["NV","TN","DT","KHO"]
        right_default = ["QL","KT","QT"]
        left = [a for a in left_default if a in active]
        right = [a for a in right_default if a in active]
        if generalize:
            left,right = [a for a in all_actors if a in active],[]
        elif not left:
            left,right = right,[]
        # Dàn các đường association theo hai phía, không gán thêm quyền.
        puml = ["@startuml", "left to right direction", "skinparam shadowing false",
                "skinparam defaultFontName DejaVu Sans", "skinparam defaultFontSize 14",
                "skinparam backgroundColor #FFFFFF", "skinparam ArrowColor #64748B",
                "skinparam usecase {", "  BackgroundColor #EAF1F7", "  BorderColor #36566E",
                "  FontColor #203547", "}", "skinparam actor {", "  BorderColor #36566E",
                "  FontColor #203547", "}", "skinparam rectangle {", "  BorderColor #A7B9C8",
                "  BackgroundColor #FFFFFF", "}", "skinparam nodesep 38", "skinparam ranksep 55",
                "title", BOUNDARY, title.upper(), "end title"]
        for a in left+right:
            display=all_actors[a]["name"] + (" (chung)" if a=="NV" else "")
            puml += [f'actor "{display}" as {a}' + (" <<abstract>>" if a=="NV" else "")]
        puml += [f'rectangle "{BOUNDARY}" {{']
        for c in ucs:
            label = c["id"] + "\\n" + wrap(c["title"]).replace("\n","\\n")
            puml.append(f'  usecase "{label}" as {alias(c["id"])}')
        puml += ["}"]
        if generalize:
            puml += [f'{a} --|> NV' for a in all_actors if a!="NV"]
        for c in ucs:
            for a in c["primary"]+c["support"]:
                if a in left:
                    puml += [f'{a} -right- {alias(c["id"])}']
                else:
                    puml += [f'{alias(c["id"])} -right- {a}']
        for r in rels:
            guard = "\\n[" + r["guard"] + "]" if r["type"]=="extend" else ""
            puml += [f'{alias(r["from"])} ..> {alias(r["to"])} : <<{r["type"]}>>{guard}']
        if overview:
            puml += ['legend bottom','  Góc nhìn mục tiêu cốt lõi; xem sơ đồ phân nhóm để biết toàn bộ chức năng.',
                     '  Sáu vai trò chuyên biệt kế thừa Nhân viên (chung) — xem sơ đồ 01.','endlegend']
        elif rels:
            puml += ["legend bottom","  <<include>>: hành vi bắt buộc dùng chung.",
                     "  <<extend>>: bổ sung tại điểm mở rộng có điều kiện; xem đặc tả.","endlegend"]
        puml += ["@enduml",""]
        write(BASE/P/(stem+".puml"),"\n".join(puml))
        # SVG từ cùng mô hình, không giả định PlantUML đã được cài.
        # Actor có biểu diễn classifier «actor» hợp lệ. Không dùng nét có hướng cho association.
        graph = ["digraph UC {",
                 'graph [rankdir=LR, bgcolor="#FFFFFF", pad=0.25, nodesep=0.40, ranksep=1.0, splines=polyline, fontname="DejaVu Sans", fontsize=18, fontcolor="#203547", labelloc=t, label='+literal(BOUNDARY+"\n"+title.upper())+'];',
                 'node [fontname="DejaVu Sans", fontsize=12, fontcolor="#203547", color="#36566E", penwidth=1.15];',
                 'edge [fontname="DejaVu Sans", fontsize=10, color="#64748B", fontcolor="#36566E", penwidth=1.0, arrowsize=0.75];']
        for a in left+right:
            label="«actor»\n"+all_actors[a]["name"] + ("\n(chung, trừu tượng)" if a=="NV" else "")
            graph += [f'{a} [shape=box, style="filled", fillcolor="#F8FAFC", margin="0.14,0.11", label={literal(label)}];']
        graph += [f'subgraph cluster_system {{ label={literal("Ranh giới hệ thống")}; labelloc=t; style="rounded"; color="#A7B9C8"; fontcolor="#36566E"; penwidth=1.3; margin=24; fontsize=13;']
        for c in ucs:
            fill="#F6F8FA" if c["level"]=="included" else "#EAF1F7"
            label=c["id"]+"\n"+wrap(c["title"],24)
            graph += [f'{alias(c["id"])} [shape=ellipse, style=filled, fillcolor="{fill}", margin="0.18,0.12", width=2.35, label={literal(label)}];']
        # No rank alignment of related use cases to allow graphviz to route arrows.
        if not rels and len(ucs)<=8:
            graph += ["{rank=same; "+";".join(alias(c["id"]) for c in ucs)+";}"]
        graph += ["}"]
        if left: graph += ["{rank=source; "+";".join(a for a in left if not generalize or a!="NV")+";}"]
        if right: graph += ["{rank=sink; "+";".join(right)+";}"]
        # Generalization: relative rank places the abstract parent near its use cases.
        if generalize:
            graph += [f'{a} -> NV [arrowhead=empty, color="#8594A3"];' for a in all_actors if a!="NV"]
        for c in ucs:
            for a in c["primary"]+c["support"]:
                u=alias(c["id"])
                f,t=(a,u) if a in left else (u,a)
                graph += [f'{f} -> {t} [dir=none];']
        for r in rels:
            guard = "\n[" + r["guard"] + "]" if r["type"]=="extend" else ""
            graph += [f'{alias(r["from"])} -> {alias(r["to"])} [style=dashed, arrowhead=open, label={literal("«"+r["type"]+"»"+guard)}];']
        graph += ["}"]
        dot="\n".join(graph)+"\n"
        out=subprocess.run(["dot","-Tsvg"],input=dot,text=True,capture_output=True,check=True).stdout
        # XML parsed by validator; add meaningful <title> and <desc> for preview.
        out=out.replace("<title>UC</title>",f"<title>{title}</title><desc>Biểu đồ UML Use Case. Actor dạng classifier, chức năng dạng ellipse; đường liền là association.</desc>",1)
        write(BASE/V/(stem+".svg"),out)

def build_specs(m):
    cases=m["cases"]; act=m["actors"]
    for g in m["groups"]:
        title=g["title"]; lines=[f'# Đặc tả Use Case — {title}', "", f'**Phiên bản 0.5 · {g["scope"]}.** [Sơ đồ nhóm](../preview/{pathstem(g)}.svg) · [Nguồn PlantUML](../plantuml/{pathstem(g)}.puml) · [Quy ước chung](../01-tong-quat.md)', ""]
        for c in (c for c in cases if c["group"]==g["id"]):
            uid=c["id"]
            pri=", ".join(act[a]["name"] for a in c["primary"]) or "Không có — hành vi dùng chung được gọi"
            sup=", ".join(act[a]["name"] for a in c["support"]) or "Không"
            lines += [f'## {uid} — {c["title"]}', "", "| Thuộc tính | Nội dung |", "|---|---|",
                      f'| Tác nhân chính | {pri} |', f'| Tác nhân phối hợp | {sup} |',
                      f'| Loại | {"Hành vi dùng chung (include), không thao tác riêng" if c["level"]=="included" else "Hành vi mở rộng có điều kiện (extend)" if uid=="UC-25" else "Mục tiêu người dùng"} |',
                      f'| Yêu cầu liên quan | {", ".join(c["fr"])} |', f'| Kích hoạt | {c["trigger"]} |',
                      f'| Tiền điều kiện | {c["pre"]} |', f'| Hậu điều kiện thành công / chờ | {c["post"]} |',
                      "| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |", ""]
            related=[r for r in m["relations"] if r["from"]==uid or r["to"]==uid]
            if related:
                lines += ["**Quan hệ UML:**"]
                for r in related:
                    reason=r.get("reason") or f'Điểm mở rộng: {r["point"]}; điều kiện: {r["condition"]}.'
                    lines += [f'- {r["from"]} «{r["type"]}» {r["to"]}: {reason}']
                lines += [""]
            lines += ["**Luồng chính**", ""]
            lines += [f'{i}. {s}' for i,s in enumerate(c["main"],1)]
            lines += ["","**Luồng thay thế / ngoại lệ**","","| Mã | Tại bước | Điều kiện và xử lý |","|---|---:|---|"]
            for i,x in enumerate(c["alt"],1):
                lines += [f'| {uid}-A{i:02d} | {x["at"]} | {x["action"]} |']
            lines += ["", "> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.", ""]
        write(BASE/D/(pathstem(g)+".md"),"\n".join(lines).rstrip()+"\n")

def build_catalog(m):
    cases=m["cases"]
    groups={g["id"]:g for g in m["groups"]}
    index={c["id"]:c for c in cases}
    fr_text=(ROOT/"docs/04-dac-ta-yeu-cau/02-yeu-cau-chuc-nang.md").read_text(encoding="utf-8")
    frs={}
    import re
    for n,t in re.findall(r'^\| (FR-\d{2}) — [MS] \| ([^|]+) \|',fr_text,re.M):
        frs[n]=t.strip()
    rows=["# Danh mục Use Case và ma trận truy vết", "",
          "**Phiên bản 0.5.** Đọc cùng [FR](../04-dac-ta-yeu-cau/02-yeu-cau-chuc-nang.md), [NFR](../04-dac-ta-yeu-cau/03-yeu-cau-phi-chuc-nang.md), [ma trận quyền](../04-dac-ta-yeu-cau/04-phan-quyen-va-trang-thai.md) và [TO-BE](../03-mo-hinh-quy-trinh/02-to-be.md).",
          "", "## 1. Danh mục UC → FR", "", "| ID | Mục tiêu / hành vi | Tác nhân chính (phối hợp) | FR liên quan |", "|---|---|---|---|"]
    for c in cases:
        pri=", ".join(c["primary"]) or "—"
        sup=" ("+", ".join(c["support"])+")" if c["support"] else ""
        label=c["title"]+(" (include)" if c["level"]=="included" else " (extend)" if c["id"]=="UC-25" else "")
        # Link group document so anchor is not dependent on GitHub normalization of punctuation.
        link=f'[{c["id"]}](dac-ta/{pathstem(groups[c["group"]])}.md)'
        rows.append(f'| {link} | {label} | {pri+sup} | {", ".join(c["fr"])} |')
    rows += ["", "## 2. FR → UC (truy vết ngược)", "",
             "Mỗi FR phải có hành vi cụ thể hoặc kiểm soát chung. Các FR tự động (ví dụ FR-03, FR-14, FR-38, FR-44) được cấu thành trong Use Case có ngữ cảnh, không tạo tác nhân Hệ thống hoặc màn hình thao tác giả. FR-03 áp dụng xuyên suốt, FR-04 áp dụng mọi ghi nhạy cảm; bảng chỉ liệt kê các vị trí đặc tả rõ nhất.",
             "", "| FR | Tên yêu cầu | UC đặc tả |", "|---|---|---|"]
    for fid,name in frs.items():
        linked=[c["id"] for c in cases if fid in c["fr"]]
        rows.append(f'| {fid} | {name} | {", ".join(linked)} |')
    rows += ["", "## 3. Quan hệ include / extend", "", "| Nguồn | Quan hệ | Đích | Điều kiện hoặc căn cứ |","|---|---|---|---|"]
    for r in m["relations"]:
        rows.append(f'| {r["from"]} | «{r["type"]}» | {r["to"]} | {r.get("reason") or r["point"]+": "+r["condition"]} |')
    rows += ["", "Không dùng include để phân rã menu, hoặc nối duyệt/hủy/hoàn vì chỉ xảy ra ở một nhánh hay ca khác. Không dùng extend để biểu diễn chỉ dẫn chuyển bước BPMN. Mọi liên kết đó đọc trong tiền/hậu điều kiện và luồng ngoại lệ.", ""]
    write(BASE/"02-danh-muc-va-truy-vet.md","\n".join(rows))

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--no-svg",action="store_true",help="Chỉ tạo Markdown; SVG cần Graphviz dot.")
    args=parser.parse_args()
    m=json.loads(MODEL.read_text(encoding="utf-8"))
    if not args.no_svg:
        build_diagrams(m)
    build_specs(m)
    build_catalog(m)
    print(f'Generated {len(m["cases"])} specs, {len(m["groups"])} groups, UML source and preview' if not args.no_svg else "Generated Markdown")
if __name__=="__main__":
    main()
