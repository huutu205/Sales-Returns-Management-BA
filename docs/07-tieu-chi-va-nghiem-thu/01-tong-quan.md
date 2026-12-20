# Phase 07 — User Story, Acceptance Criteria, Test Case, UAT & RTM

**Sales & Returns Management · v0.7.1 · Nguyễn Hữu Tú · BA Portfolio**

> **Bản rà soát Phase 09:** bổ sung 6 AC/TC (124 → 130), giữ nguyên 48 FR/15 NFR/46 UC và mọi trạng thái Chưa chạy. Xem [nhật ký thay đổi](../09-hoan-thien-portfolio/02-nhat-ky-ra-soat.md).

## 1. Mục tiêu

Chuyển đặc tả nghiệp vụ thành backlog đọc được từ góc nhìn nhân viên, tiêu chí nghiệm thu quan sát được, test case có dữ liệu và kết quả kỳ vọng, kịch bản nghiệm thu xuyên vai trò, và truy vết hai chiều. Đầu vào là 48 FR, 15 NFR (Phase 04), 46 UC (Phase 05), 29 sơ đồ, 38 thực thể và các bất biến dữ liệu (Phase 06).

**Baseline:** [Phase 06 trên GitHub](https://github.com/nguyenhuutu19082020/Sales-Returns-Management-BA/commit/e05ad2c74fad805ae71118041feb99e3691465e4). Không thay đổi nghiệp vụ/phạm vi của Phase 01–06. Dữ liệu, chính sách và stakeholder chỉ là mô phỏng cho portfolio; chưa có ứng dụng MVP thật hoặc người dùng nghiệp vụ nghiệm thu.

| Deliverable | Số lượng | Vào tài liệu |
|---|---:|---|
| User Story | 46 | [02 — User Story & AC](02-user-story.md) |
| Acceptance Criteria | 130 | [10 nhóm story](stories/) |
| Functional Test Case | 130 | [03 — Test Case](03-test-case.md) |
| Non-functional Test Case | 15 | [NT-01–15](test-cases/nfr.md) |
| UAT | 15 kịch bản, 45 bước xác nhận | [04 — Kế hoạch](04-uat.md) · [06 — Kịch bản](06-kich-ban-uat.md) |
| RTM | 63 yêu cầu (48 FR + 15 NFR) | [05 — RTM](05-rtm.md) · [CSV](rtm.csv) |
| Dữ liệu thử | Fixture giả lập, cách reset | [07 — Dữ liệu kiểm thử](07-du-lieu-kiem-thu.md) |
| Soát xét | 20 rủi ro từ Phase 06, checklist | [08 — Review Phase 07](08-kiem-tra-phase-07.md) |
| Biểu mẫu | Kết quả test, UAT, lỗi và ký xác nhận | [templates/](templates/) |

## 2. Quy ước và ma trận liên kết

| Mã | Quy ước |
|---|---|
| US-xx | Một story cho một UC cùng số; UC-28/33 là bước nội bộ, story phản ánh lợi ích của DT qua UC gọi. |
| AC-xx.yy | Tiêu chí Given/When/Then trong story xx; mỗi AC có một hoặc nhiều FR trực tiếp liên quan. |
| TC-xx.yy | Case chức năng từ AC cùng số; fixture, bước, kỳ vọng và bằng chứng thực thi. |
| NT-xx | Case NFR cùng số, điều kiện môi trường/đo riêng. |
| UAT-xx | Kịch bản xuyên vai trò; liên kết AC ở từng bước, không thay TC độc lập. |
| FR / NFR / BRQ / BR / TB / OBJ | ID nguồn không đổi từ Phase 01–04. |

M (Must) và S (Should) kế thừa SRS; testcase nhiều FR lấy M nếu ít nhất một FR là M. Loại tình huống: Chính, Ngoại lệ, Biên, Quyền, Đồng thời. Đây là phương pháp phân nhóm kiểm thử thiết kế, không phải số kết quả thực thi.

Ví dụ: FR-29 → UC-36 → US-36 → AC-36.01 → TC-36.01 → UAT-06 (lũy kế ngưỡng hoàn) → BR-26. Truy ngược TC tới căn cứ trước khi chỉnh điều kiện. FR/NFR mới cần ghi yêu cầu thay đổi và cập nhật các sản phẩm liên quan, không tự sửa baseline cho khớp test.

## 3. Cách làm việc với tài liệu

- Đọc story theo đúng nhiệm vụ của vai trò, sau đó AC và case tương ứng. Dữ liệu là độc lập giữa case, nhưng trong một case/kịch bản các bước có thể nối tiếp.
- Ghi thực tế, bằng chứng, build, ngày chạy và kết quả vào mẫu thực thi; không chỉnh kỳ vọng để che lỗi.
- CSV có BOM UTF-8, dùng dấu phẩy phân cách, mở bằng Excel hoặc công cụ đọc CSV (chọn mã UTF-8 và dấu phẩy nếu cần). Markdown là bản đọc GitHub; CSV tiện lọc FR, TC, UAT, trạng thái. Không phải workbook Excel có macro.
- Tệp JSON trong [model](model/) là nguồn dữ liệu đã soát xét: chỉnh nội dung ở đó và chạy generator; không chỉnh các tài liệu sinh tự động đơn lẻ. Các biểu mẫu trong repo là bản trống; sao chép trước khi ghi kết quả thật.

Từ thư mục gốc:

```bash
python tools/generate_acceptance.py
python tools/validate_acceptance.py
```

**Giới hạn:** validator chỉ kiểm tra cấu trúc, tính nhất quán truy vết, liên kết và trạng thái dữ liệu; Phase 07 hoàn thành bộ thiết kế nghiệm thu, không phải đã chạy hoặc đã đạt UAT.
