#!/usr/bin/env python3
"""Kiểm tra cấu trúc baseline SRS; không phải kiểm thử hệ thống."""
from pathlib import Path
import re
from collections import Counter

ROOT = Path(__file__).resolve().parents[1]
PHASE = ROOT / "docs/04-dac-ta-yeu-cau"


def check(condition, message):
    if not condition:
        raise SystemExit("FAIL: " + message)


def read(path):
    return path.read_text(encoding="utf-8")


def ids(text, kind):
    return set(re.findall(rf"\b{kind}\d{{2}}\b", text))


def rows(text, kind):
    return re.findall(rf"^\| ({kind}\d{{2}})(?: — [MS])? \| (.+) \|$", text, re.M)


def check_rows(text, kind, expected, cols):
    records = rows(text, kind)
    counts = Counter(r[0] for r in records)
    check(set(counts) == expected, f"{kind}: ID thiếu/thừa: {set(counts) ^ expected}")
    check(all(n == 1 for n in counts.values()), f"{kind}: ID trùng")
    for key, rest in records:
        cells = rest.split(" | ")
        check(len(cells) == cols - 1 and all(c.strip() for c in cells),
              f"{key}: số cột hoặc nội dung không đúng")
    return records


def expect(kind, count):
    return {f"{kind}{i:02d}" for i in range(1, count + 1)}


def main():
    files = sorted(PHASE.glob("*.md"))
    check(len(files) == 7, "Cần đủ 7 tài liệu Phase 04")
    fr, nfr, sr = expect("FR-", 48), expect("NFR-", 15), expect("SR-", 26)
    brq = ids(read(ROOT / "docs/02-yeu-cau-nghiep-vu/01-brd.md"), "BRQ-")
    br = {r[0] for r in rows(read(ROOT / "docs/02-yeu-cau-nghiep-vu/02-business-rules.md"), "BR-")}
    tb = set(re.findall(r"^## \d+\. (TB\d{2}) —", read(ROOT / "docs/03-mo-hinh-quy-trinh/02-to-be.md"), re.M))
    obj = {r[0] for r in rows(read(ROOT / "docs/01-khoi-tao/01-tong-quan-du-an.md"), "OBJ-")}
    for actual, expected in ((brq, expect("BRQ-", 19)), (br, expect("BR-", 37)),
                             (tb, expect("TB", 7)), (obj, expect("OBJ-", 6))):
        check(actual == expected, f"ID nguồn khác baseline: {actual ^ expected}")
    check_rows(read(files[1]), "FR-", fr, 4)
    check_rows(read(files[2]), "NFR-", nfr, 4)
    trace = read(files[5])
    for kind, expected, sources in (
        ("FR-", fr, (("BRQ-", brq), ("BR-", br), ("TB", tb))),
        ("NFR-", nfr, (("OBJ-", obj), ("BR-", br), ("FR-", fr))),
    ):
        seen = {k: set() for k, _ in sources}
        for key, content in check_rows(trace, kind, expected, 4):
            for cell, (prefix, baseline) in zip(content.split(" | "), sources):
                mapped = ids(cell, prefix)
                check(bool(mapped) or (prefix == "TB" and "Hỗ trợ" in cell), f"{key}: thiếu {prefix}")
                check(mapped <= baseline, f"{key}: mã nguồn không tồn tại {mapped - baseline}")
                seen[prefix].update(mapped)
        for prefix, baseline in sources:
            if kind == "FR-" or prefix == "OBJ-":
                check(seen[prefix] == baseline, f"{prefix} chưa phủ: {baseline - seen[prefix]}")
    review = check_rows(read(files[6]), "SR-", sr, 4)
    covered = set()
    for key, rest in review:
        actual = ids(rest.split(" | ")[-1], "FR-")
        check(actual and actual <= fr, f"{key}: tham chiếu FR sai")
        covered.update(actual)
    check(covered == fr, f"FR chưa có tình huống review: {fr - covered}")
    for path in [ROOT / "README.md", *files]:
        content = read(path)
        for link in re.findall(r"\]\(([^)]+)\)", content):
            if "://" not in link and not link.startswith("#"):
                target = link.split("#")[0]
                check((path.parent / target).exists(), f"{path.name}: link lỗi {link}")
        # Phát hiện lệch số cột trong từng bảng Markdown liên tiếp.
        width = None
        for line in content.splitlines():
            if line.startswith("|") and line.endswith("|"):
                count = len(re.split(r"(?<!\\)\|", line))
                if width is None:
                    width = count
                check(count == width, f"{path.name}: bảng lệch cột: {line[:80]}")
            else:
                width = None
    print("PASS: 7 tài liệu; 48 FR, 15 NFR, 26 tình huống; liên kết và cột bảng hợp lệ.")
    print("PASS: truy vết 19/19 BRQ, 37/37 BR, 7/7 TB, 6/6 OBJ; 48/48 FR có tình huống review.")
    print("Lưu ý: chỉ kiểm tra cấu trúc và độ phủ tài liệu, không phải UAT.")


if __name__ == "__main__":
    main()
