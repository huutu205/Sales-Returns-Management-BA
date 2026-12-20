#!/usr/bin/env python3
"""Kiểm tra cấu trúc Use Case model, đặc tả, PlantUML và SVG; không chạy PlantUML/UAT."""
from collections import Counter
from pathlib import Path
import json
import re
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / "docs/05-use-case"
NS = {"s": "http://www.w3.org/2000/svg"}


def require(test, msg):
    if not test:
        raise SystemExit("FAIL: " + msg)


def read(p):
    return p.read_text(encoding="utf-8")


def find_ids(text, prefix):
    return set(re.findall(rf"\b{prefix}-\d{{2}}\b", text))


def exact_ids(kind, n):
    return {f"{kind}-{i:02d}" for i in range(1, n + 1)}


def name(uid):
    return uid.replace("-", "")


def verify_links(path):
    txt = read(path)
    for link in re.findall(r"\]\(([^)]+)\)", txt):
        if "://" not in link and not link.startswith("#"):
            require((path.parent / link.split("#")[0]).exists(), f"{path.name}: link {link}")
    width = None
    for line in txt.splitlines():
        if line.startswith("|") and line.endswith("|"):
            n = len(re.split(r"(?<!\\)\|", line))
            width = n if width is None else width
            require(n == width, f"{path.name}: bảng lệch cột {line[:100]}")
        else:
            width = None


def check_diagram(stem, ucs, actor_ids, rels, generalize):
    path = BASE / "plantuml" / (stem + ".puml")
    txt = read(path)
    expected = {name(c["id"]) for c in ucs}
    active = {a for c in ucs for a in c["primary"] + c["support"]}
    if generalize:
        active |= actor_ids
    assoc = {frozenset((a,name(c["id"]))) for c in ucs for a in c["primary"]+c["support"]}
    gen = {(a, "NV") for a in actor_ids - {"NV"}} if generalize else set()
    dep = {(name(r["from"]), name(r["to"]),r["type"]) for r in rels}
    require(txt.startswith("@startuml\n") and txt.rstrip().endswith("@enduml"), f"{stem}: ranh giới file")
    require(bool(re.search(r"^title\n.+\n.+\nend title$",txt,re.M)), f"{stem}: khối title")
    decl = re.findall(r'^  usecase "(UC-\d{2})\\n[^"]+" as (UC\d{2})$',txt,re.M)
    require({a for _,a in decl} == expected and len(decl)==len(expected) and all(name(uid)==a for uid,a in decl),f"{stem}: khai báo UC")
    block=re.search(r'^rectangle "[^"]+" \{\n(.*?)^\}',txt,re.M|re.S)
    require(block and len(re.findall(r'^  usecase ',block[1],re.M))==len(expected),f"{stem}: UC chưa trong ranh giới")
    actors=re.findall(r'^actor "[^"]+" as (\w+)(?: <<abstract>>)?$',txt,re.M)
    require(set(actors)==active and len(actors)==len(active),f"{stem}: actor")
    arows=re.findall(r'^(\w+) -right- (\w+)$',txt,re.M)
    require({frozenset(p) for p in arows}==assoc and len(arows)==len(assoc),f"{stem}: association thiếu/thừa")
    require(set(re.findall(r'^(\w+) --\|> (\w+)$',txt,re.M))==gen,f"{stem}: generalization")
    dr=re.findall(r'^(UC\d{2}) \.\.> (UC\d{2}) : <<(include|extend)>>(?:\\n\[[^\]]+\])?$',txt,re.M)
    require(set(dr)==dep and len(dr)==len(dep),f"{stem}: include/extend")
    p=BASE/"preview"/(stem+".svg")
    svg=ET.parse(p).getroot()
    require(svg.tag.endswith("svg") and len(svg.get("viewBox","").split())==4,f"{stem}: SVG")
    nodes={g.find("s:title",NS).text:g for g in svg.findall(".//s:g[@class='node']",NS)}
    require(set(nodes)==active|expected,f"{stem}: SVG nodes")
    for c in ucs:
        node=nodes[name(c["id"])]
        labels=" ".join(t.text or "" for t in node.findall("s:text",NS))
        require(node.find("s:ellipse",NS) is not None and labels==c["id"]+" "+c["title"],f"{stem}: SVG UC label/shape {c['id']}")
    for a in active:
        labels=" ".join(t.text or "" for t in nodes[a].findall("s:text",NS))
        require("«actor»" in labels and nodes[a].find("s:ellipse",NS) is None,f"{stem}: SVG actor {a}")
    da, dg, dd = set(),set(),set()
    for edge in svg.findall(".//s:g[@class='edge']",NS):
        left,right=edge.find("s:title",NS).text.split("->")
        line=edge.find("s:path",NS)
        arrow=edge.find("s:polygon",NS)
        labels=" ".join(t.text or "" for t in edge.findall("s:text",NS))
        if "«include»" in labels or "«extend»" in labels:
            kind="include" if "«include»" in labels else "extend"
            require(arrow is not None and line.get("stroke-dasharray"),f"{stem}: SVG dependency style")
            dd.add((left,right,kind))
        elif (left,right) in gen:
            require(arrow is not None and arrow.get("fill")=="none" and not line.get("stroke-dasharray"),f"{stem}: SVG tam giác rỗng")
            dg.add((left,right))
        else:
            require(arrow is None and not line.get("stroke-dasharray"),f"{stem}: SVG association style")
            da.add(frozenset((left,right)))
    require((da,dg,dd)==(assoc,gen,dep),f"{stem}: SVG edges khác mô hình")
    print(f"PASS {stem}: {len(expected)} UC, {len(active)} actor, {len(assoc)} association, {len(gen)} generalization, {len(dep)} dependency")


def main():
    m=json.loads(read(BASE/"model/use-cases.json"))
    ucs=m["cases"]
    table={u["id"]:u for u in ucs}
    gids={g["id"] for g in m["groups"]}
    actors=set(m["actors"])
    frs=find_ids(read(ROOT/"docs/04-dac-ta-yeu-cau/02-yeu-cau-chuc-nang.md"),"FR")
    require(frs==exact_ids("FR",48),"FR baseline không đủ")
    require(len(ucs)==46 and set(table)==exact_ids("UC",46),"ID UC thiếu, trùng hoặc thừa")
    require(actors=={"NV","TN","DT","KHO","QL","KT","QT"} and m["actors"]["NV"]["kind"]=="abstract","Actor baseline")
    require(len(gids)==len(m["groups"])==10,"nhóm")
    covered=set()
    for c in ucs:
        uid=c["id"]
        require(c["group"] in gids,f"{uid}: nhóm sai")
        involved=c["primary"]+c["support"]
        require(set(involved)<=actors and len(set(involved))==len(involved),f"{uid}: actor sai/trùng")
        require(bool(involved)==(c["level"]!="included"), f"{uid}: actor trực tiếp cho included")
        require(("NV" in involved)==(uid in {"UC-01","UC-02"}),f"{uid}: NV chỉ xác thực")
        require(c["fr"] and set(c["fr"])<=frs, f"{uid}: FR sai")
        covered.update(c["fr"])
        require(all(c[k].strip() for k in ("title","trigger","pre","post")) and len(c["main"])>=2 and c["alt"],f"{uid}: thiếu đặc tả")
        for x in c["alt"]:
            require(x["at"].isdigit() and 1<=int(x["at"])<=len(c["main"]) and x["action"],f"{uid}: ngoại lệ sai bước")
        references=find_ids(" ".join([c["pre"],c["trigger"],c["post"],*c["main"],*[x["action"] for x in c["alt"]]]),"UC")
        require(references<=set(table),f"{uid}: tham chiếu UC không tồn tại")
    require(covered==frs,f"FR chưa phủ: {frs-covered}")
    require(Counter(c["level"] for c in ucs)=={"goal":43,"included":2,"extension":1},"Phân loại UC")
    expected_rel={("UC-26","UC-28","include"),("UC-27","UC-28","include"),("UC-31","UC-33","include"),("UC-32","UC-33","include"),("UC-25","UC-23","extend"),("UC-25","UC-27","extend")}
    require({(r["from"],r["to"],r["type"]) for r in m["relations"]}==expected_rel and len(m["relations"])==len(expected_rel),"Quan hệ baseline")
    for r in m["relations"]:
        f,t=table[r["from"]],table[r["to"]]
        require(f["group"]==t["group"],"Quan hệ bị mất khi phân nhóm")
        if r["type"]=="include":
            require(t["level"]=="included" and r["reason"] and any(t["id"] in s for s in f["main"]),"include không xuất hiện trong luồng chính")
        else:
            require(f["level"]=="extension" and r["point"] and r["condition"] and r["guard"] and any(r["point"] in s and f["id"] in s for s in t["main"]),"extend thiếu điểm mở rộng")
    require(len(m["overview"])==13 and set(m["overview"])<=set(table),"Tổng quát")
    require({table[i]["group"][:2] for i in m["overview"]}=={f"{i:02}" for i in range(1,10)},"Tổng quát thiếu phạm vi")
    check_diagram("00-tong-quat",[table[i] for i in m["overview"]],actors,[],False)
    spec_ids=[]
    for g in m["groups"]:
        stem=g["id"]+"-"+g["slug"]
        group=[c for c in ucs if c["group"]==g["id"]]
        group_ids={c["id"] for c in group}
        check_diagram(stem,group,actors,[r for r in m["relations"] if r["from"] in group_ids],g["id"]=="01")
        txt=read(BASE/"dac-ta"/(stem+".md"))
        heads=re.findall(r"^## (UC-\d{2}) — (.+)$",txt,re.M)
        require([(c["id"],c["title"]) for c in group]==heads,f"{stem}: ID/tiêu đề đặc tả khác model")
        spec_ids.extend(uid for uid,_ in heads)
        for c in group:
            section=txt.split("## "+c["id"]+" — ",1)[1].split("\n## UC-",1)[0]
            for item in c["main"]+[x["action"] for x in c["alt"]]:
                require(item in section,f'{c["id"]}: đặc tả thiếu bước')
            require(re.findall(r"\| Yêu cầu liên quan \| (.+) \|",section)==[", ".join(c["fr"])],f'{c["id"]}: FR đặc tả')
    require(len(spec_ids)==46 and set(spec_ids)==set(table),"Đặc tả thiếu/trùng")
    trace=read(BASE/"02-danh-muc-va-truy-vet.md")
    forward=re.findall(r"^\| \[(UC-\d{2})\]\([^)]+\) \| [^|]+ \| [^|]+ \| ([^|]+) \|$",trace,re.M)
    require(len(forward)==46 and all(find_ids(l,"FR")==set(table[u]["fr"]) for u,l in forward),"Truy vết xuôi")
    backward=re.findall(r"^\| (FR-\d{2}) \| [^|]+ \| ([^|]+) \|$",trace,re.M)
    require(len(backward)==48 and {fid for fid,_ in backward}==frs and all(find_ids(l,"UC")=={c["id"] for c in ucs if fid in c["fr"]} for fid,l in backward),"Truy vết ngược")
    review=read(BASE/"03-kiem-tra-phase-05.md")
    require(len(re.findall(r"^\| UR-\d{2} \|",review,re.M))==17,"17 tình huống review")
    require(find_ids(review,"UC")<=set(table),"Mã UC review")
    require(len(list((BASE/"plantuml").glob("*.puml")))==len(list((BASE/"preview").glob("*.svg")))==11,"11 sơ đồ")
    require(len(list((BASE/"dac-ta").glob("*.md")))==10,"10 đặc tả")
    for p in [ROOT/"README.md",*BASE.rglob("*.md")]:
        verify_links(p)
    print("PASS: 46 UC, 48/48 FR, 11 sơ đồ nguồn/11 SVG, 10 tài liệu đặc tả; 17 review; liên kết và bảng hợp lệ.")
    print("Lưu ý: chỉ kiểm tra cấu trúc, không chạy PlantUML hoặc UAT.")


if __name__=="__main__":
    main()
