"""Kiểm tra cấu trúc BPMN/DI của Phase 03; không phải XSD validator hay engine."""
from collections import Counter, defaultdict
from pathlib import Path
import re
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
PHASE = ROOT / "docs/03-mo-hinh-quy-trinh"
NS = {
    "bpmn": "http://www.omg.org/spec/BPMN/20100524/MODEL",
    "bpmndi": "http://www.omg.org/spec/BPMN/20100524/DI",
    "dc": "http://www.omg.org/spec/DD/20100524/DC",
    "di": "http://www.omg.org/spec/DD/20100524/DI",
}
NODE_TYPES = {"startEvent", "endEvent", "task", "userTask", "manualTask", "serviceTask", "exclusiveGateway"}


def local(tag):
    return tag.rsplit("}", 1)[-1]


def reach(seeds, graph):
    seen = set(seeds)
    todo = list(seeds)
    while todo:
        for x in graph[todo.pop()]:
            if x not in seen:
                seen.add(x)
                todo.append(x)
    return seen


def bounds(shape):
    b = shape.find("dc:Bounds", NS)
    assert b is not None, shape.attrib
    x, y, w, h = (float(b.get(k)) for k in ("x", "y", "width", "height"))
    assert w > 0 and h > 0
    return x, y, x + w, y + h


def enclosed(a, b):
    return a[0] >= b[0] and a[1] >= b[1] and a[2] <= b[2] and a[3] <= b[3]


def perimeter(p, r):
    x, y = p
    return r[0] <= x <= r[2] and r[1] <= y <= r[3] and (x in (r[0], r[2]) or y in (r[1], r[3]))


def validate(path):
    root = ET.parse(path).getroot()
    all_ids = [el.get("id") for el in root.iter() if el.get("id")]
    assert len(all_ids) == len(set(all_ids)), "Duplicate IDs"
    process = root.find("bpmn:process", NS)
    assert process is not None and process.get("isExecutable") == "false"
    nodes = {el.get("id"): el for el in process if local(el.tag) in NODE_TYPES}
    seq = {el.get("id"): el for el in process.findall("bpmn:sequenceFlow", NS)}
    fwd, rev, inc, out = (defaultdict(list) for _ in range(4))
    for fid, flow in seq.items():
        a, b = flow.get("sourceRef"), flow.get("targetRef")
        assert a in nodes and b in nodes and a != b
        fwd[a].append(b)
        rev[b].append(a)
        inc[b].append(fid)
        out[a].append(fid)
    start = [i for i, el in nodes.items() if local(el.tag) == "startEvent"]
    end = [i for i, el in nodes.items() if local(el.tag) == "endEvent"]
    assert len(start) == 1 and end
    assert reach(start, fwd) == set(nodes) and reach(end, rev) == set(nodes)
    for i, el in nodes.items():
        assert set(inc[i]) == {e.text for e in el.findall("bpmn:incoming", NS)}
        assert set(out[i]) == {e.text for e in el.findall("bpmn:outgoing", NS)}
        typ = local(el.tag)
        if typ == "startEvent":
            assert not inc[i] and len(out[i]) == 1
        elif typ == "endEvent":
            assert inc[i] and not out[i]
        elif typ == "exclusiveGateway":
            assert inc[i] and out[i] and (len(inc[i]) > 1 or len(out[i]) > 1)
            if len(out[i]) > 1:
                names = [seq[j].get("name", "") for j in out[i]]
                assert all(names) and len(names) == len(set(names)), (i, names)
        else:
            assert inc[i] and out[i]
    lanes = process.findall("bpmn:laneSet/bpmn:lane", NS)
    membership = [ref.text for lane in lanes for ref in lane.findall("bpmn:flowNodeRef", NS)]
    assert Counter(membership) == Counter(nodes.keys())
    collaboration = root.find("bpmn:collaboration", NS)
    parts = collaboration.findall("bpmn:participant", NS)
    assert len(parts) == 1 and parts[0].get("processRef") == process.get("id")
    plane = root.find("bpmndi:BPMNDiagram/bpmndi:BPMNPlane", NS)
    assert plane.get("bpmnElement") == collaboration.get("id")
    shape_list = plane.findall("bpmndi:BPMNShape", NS)
    shape = {el.get("bpmnElement"): el for el in shape_list}
    assert len(shape_list) == len(shape)
    assert set(shape) == set(nodes) | {l.get("id") for l in lanes} | {parts[0].get("id")}
    pool = bounds(shape[parts[0].get("id")])
    for lane in lanes:
        lbox = bounds(shape[lane.get("id")])
        assert enclosed(lbox, pool)
        for ref in lane.findall("bpmn:flowNodeRef", NS):
            assert enclosed(bounds(shape[ref.text]), lbox)
    edge_list = plane.findall("bpmndi:BPMNEdge", NS)
    edges = {el.get("bpmnElement"): el for el in edge_list}
    assert len(edge_list) == len(edges) and set(edges) == set(seq)
    for f, edge in edges.items():
        xy = [(float(w.get("x")), float(w.get("y"))) for w in edge.findall("di:waypoint", NS)]
        assert len(xy) >= 2
        for a, b in zip(xy, xy[1:]):
            assert a != b and (a[0] == b[0] or a[1] == b[1])
        assert all(pool[0] <= x <= pool[2] and pool[1] <= y <= pool[3] for x, y in xy)
        assert perimeter(xy[0], bounds(shape[seq[f].get("sourceRef")]))
        assert perimeter(xy[-1], bounds(shape[seq[f].get("targetRef")]))
    preview = PHASE / "preview" / (path.stem + ".svg")
    svg = ET.parse(preview).getroot()
    displayed = {el.get("id") for el in svg.iter() if el.get("id")}
    assert all(i.split("_", 1)[1] in displayed for i in list(nodes) + list(seq))
    return len(nodes), len(seq)


def main():
    files = sorted((PHASE / "bpmn").glob("*.bpmn"))
    assert len(files) == 9 and len(list((PHASE / "preview").glob("*.svg"))) == 9
    total = [0, 0]
    for f in files:
        c = validate(f)
        total = [a + b for a, b in zip(total, c)]
        print(f"PASS {f.name}: {c[0]} nodes, {c[1]} flows")
    for path in [ROOT / "README.md", *PHASE.glob("*.md")]:
        text = path.read_text(encoding="utf-8")
        width = None
        for line in text.splitlines():
            if line.startswith("|"):
                count = line.count("|")
                if width is None:
                    width = count
                assert count == width, (path, line)
            else:
                width = None
        for link in re.findall(r"\]\(([^)]+)\)", text):
            if not link.startswith(("https://", "http://", "#")):
                assert (path.parent / link.split("#", 1)[0]).exists(), (path, link)
    b = (PHASE / "03-ban-giao-va-truy-vet.md").read_text(encoding="utf-8")
    c = (PHASE / "04-kiem-tra-phase-03.md").read_text(encoding="utf-8")
    for prefix, n, text in [("H", 15, b), ("BRQ", 19, b), ("P", 6, b), ("PR", 18, c)]:
        assert re.findall(rf"^\| ({prefix}-\d{{2}}) \|", text, re.M) == [f"{prefix}-{i:02}" for i in range(1, n+1)]
    print(f"PASS {len(files)} BPMN; {total[0]} flow nodes, {total[1]} sequence flows; 9 SVG; links, tables and IDs.")


if __name__ == "__main__":
    main()
