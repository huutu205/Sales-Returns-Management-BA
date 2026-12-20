# Phase 06 — Mô hình hóa hệ thống và dữ liệu

**Sales & Returns Management · v0.6 · Nguyễn Hữu Tú · BA Portfolio**

Mục tiêu: chuyển 46 Use Case và 48 Functional Requirements đã lập ở Phase 05/04 thành mô hình hành vi, tương tác, vòng đời và dữ liệu logic có thể truy vết. Tất cả mô hình dùng chung baseline nghiệp vụ mô phỏng, không mở rộng thành tính năng ngoài MVP.

| Đầu ra | Số lượng | Tài liệu đọc trước |
|---|---:|---|
| Activity Diagram | 8 | [Luồng và tương tác](02-luong-he-thong.md) |
| Sequence Diagram | 8 | [Luồng và tương tác](02-luong-he-thong.md) |
| State Diagram | 8 | [Vòng đời trạng thái](03-mo-hinh-trang-thai.md) |
| ERD | 5 | [Thiết kế dữ liệu](04-thiet-ke-du-lieu.md) |
| Data Dictionary | 4 nhóm, 38 thực thể, 322 trường | [Từ điển dữ liệu](dictionary/) |
| Ma trận UC → mô hình → dữ liệu | 46 UC | [Truy vết](05-truy-vet.md) |
| Soát xét mô hình | Checklist, kịch bản và kiểm tra tự động | [Kiểm tra Phase 06](06-kiem-tra-phase-06.md) |

## Phương pháp đọc

1. Đọc [SRS](../04-dac-ta-yeu-cau/01-srs.md) và [Use Case](../05-use-case/02-danh-muc-va-truy-vet.md) để nắm phạm vi/quyền.
2. AD diễn tả luồng giữa các vai trò/hệ thống; SD diễn tả thứ tự tương tác giữa tác nhân, giao diện, xử lý và dữ liệu logic; ST diễn tả trạng thái từng đối tượng. Không đồng nhất trạng thái hồ sơ với trạng thái tiền, kho hoặc bàn giao.
3. ERD tổng quan và 4 ERD nhóm cho biết thực thể và bội số; Data Dictionary là nguồn chi tiết tất cả thuộc tính và ràng buộc.
4. Kiểm tra ánh xạ của mỗi Use Case trước khi lập User Story và UAT.

## Nguyên tắc phạm vi và trình bày

- Thu ngân thu; đổi trả tiếp nhận/gửi/chấp nhận theo quyền; kho kiểm hàng/quản lý tồn/bàn giao; quản lý duyệt độc lập; kế toán đối soát và chi. Quản trị viên quản lý truy cập kỹ thuật; không mặc định có quyền tài chính. Khách hàng không có tài khoản hệ thống.
- Sơ đồ tập trung 8 kịch bản xuyên phân hệ có rủi ro hoặc điểm bàn giao quan trọng; các UC tra cứu/CRUD/cấp quyền đơn giản được truy vết dữ liệu và đặc tả UC gốc, không ép vẽ một sơ đồ riêng cho mỗi UC.
- Mỗi sơ đồ có mã, nhãn tiếng Việt, phong cách xanh xám trung tính, nguồn sửa được và SVG phóng to. Nguồn PlantUML AD/SD/ST và DOT ERD được sinh từ JSON; SVG AD/ST/ERD dựng bằng Graphviz, SD dựng SVG từ cùng dữ liệu, không phải ảnh render PlantUML.
- Các thành phần giao diện/xử lý/kho dữ liệu là vai trò logic, không cam kết framework, microservice hoặc bảng SQL vật lý.

## Tái tạo

Cần Python 3 và Graphviz (`dot`). Tại thư mục gốc repo:

```bash
python tools/generate_system_models.py
python tools/validate_system_models.py
```

Mở [preview](preview/) bằng trình duyệt; nguồn ở [activity](activity/), [sequence](sequence/), [state](state/), [erd](erd/); dữ liệu chung ở [model](model/). Có thể mở tệp .puml bằng PlantUML ở môi trường hỗ trợ. Không chỉnh SVG trực tiếp; sửa mô hình JSON rồi sinh lại.

**Trạng thái:** thiết kế tài liệu mô phỏng, chưa khảo sát thực tế, chưa triển khai hoặc kiểm thử ứng dụng.
