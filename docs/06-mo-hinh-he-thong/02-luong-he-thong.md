# Activity & Sequence Diagram

**Phạm vi:** 8 luồng hệ thống trọng tâm. Các ngoại lệ kết thúc một lượt thao tác, không mặc định kết thúc toàn bộ hồ sơ. Bước nằm trong TX phải cùng thành công hoặc cùng rollback; hành động tiền/giao nhận thực tế ngoài hệ thống không rollback được, phải lưu sự kiện và mở đối soát.

## 1. Danh mục Activity Diagram

| Mã / Luồng | Use Case | Sơ đồ | Nguồn |
|---|---|---|---|
| AD-01 — Xác thực và kiểm quyền phiên | UC-01, UC-02 | [SVG](preview/ad-01.svg) | [PlantUML](activity/ad-01.puml) |
| AD-02 — Chốt, thu và hoàn tất bán | UC-16, UC-17, UC-18, UC-19, UC-20, UC-34 | [SVG](preview/ad-02.svg) | [PlantUML](activity/ad-02.puml) |
| AD-03 — Tiếp nhận, gửi, sửa và duyệt đổi/trả | UC-23, UC-24, UC-25, UC-26, UC-27, UC-28, UC-36 | [SVG](preview/ad-03.svg) | [PlantUML](activity/ad-03.puml) |
| AD-04 — Chấp nhận trả hoặc đổi và bàn giao | UC-30, UC-31, UC-32, UC-33, UC-34, UC-35 | [SVG](preview/ad-04.svg) | [PlantUML](activity/ad-04.puml) |
| AD-05 — Đối soát thu và hủy trước thực hiện | UC-21, UC-22, UC-29, UC-34, UC-37 | [SVG](preview/ad-05.svg) | [PlantUML](activity/ad-05.puml) |
| AD-06 — Hoàn từng phần và đối soát lần chi | UC-38, UC-39, UC-40, UC-41, UC-42, UC-34, UC-35 | [SVG](preview/ad-06.svg) | [PlantUML](activity/ad-06.puml) |
| AD-07 — Nhập tồn và điều chỉnh có duyệt | UC-09, UC-10, UC-11, UC-12, UC-13 | [SVG](preview/ad-07.svg) | [PlantUML](activity/ad-07.puml) |
| AD-08 — Báo cáo và đối soát cuối ca | UC-43, UC-44, UC-45, UC-46, UC-05, UC-35 | [SVG](preview/ad-08.svg) | [PlantUML](activity/ad-08.puml) |

## 2. Danh mục Sequence Diagram

| Mã / Luồng | Use Case | Sơ đồ | Nguồn |
|---|---|---|---|
| SD-01 — Đăng nhập, kiểm quyền và đăng xuất | UC-01, UC-02 | [SVG](preview/sd-01.svg) | [PlantUML](sequence/sd-01.puml) |
| SD-02 — Chốt hóa đơn, xác minh thu và hoàn tất | UC-16, UC-17, UC-18, UC-19, UC-20, UC-34 | [SVG](preview/sd-02.svg) | [PlantUML](sequence/sd-02.puml) |
| SD-03 — Gửi hoặc sửa yêu cầu, đánh giá phê duyệt | UC-23, UC-24, UC-25, UC-26, UC-27, UC-28, UC-36 | [SVG](preview/sd-03.svg) | [PlantUML](sequence/sd-03.puml) |
| SD-04 — Chấp nhận trả/đổi nguyên tử, bàn giao | UC-30, UC-31, UC-32, UC-33, UC-34, UC-35 | [SVG](preview/sd-04.svg) | [PlantUML](sequence/sd-04.puml) |
| SD-05 — Đối soát thu và hủy có kiểm soát | UC-21, UC-22, UC-29, UC-34, UC-37 | [SVG](preview/sd-05.svg) | [PlantUML](sequence/sd-05.puml) |
| SD-06 — Chuẩn bị, xác minh và đối soát chi | UC-38, UC-39, UC-40, UC-41, UC-42, UC-34 | [SVG](preview/sd-06.svg) | [PlantUML](sequence/sd-06.puml) |
| SD-07 — Đề nghị, duyệt và thực hiện điều chỉnh tồn | UC-11, UC-12, UC-13 | [SVG](preview/sd-07.svg) | [PlantUML](sequence/sd-07.puml) |
| SD-08 — Báo cáo và bàn giao việc mở cuối ca | UC-43, UC-44, UC-45, UC-46, UC-05, UC-35 | [SVG](preview/sd-08.svg) | [PlantUML](sequence/sd-08.puml) |

## 3. Điểm phối hợp và điều kiện chuyển bước

| Cặp sơ đồ | Bàn giao chính | Không được thực hiện khi |
|---|---|---|
| AD/SD-01 | Nhân viên → giao diện → xác thực/quyền → dữ liệu | Phiên hết hiệu lực, không đúng quyền/phạm vi |
| AD/SD-02 | Thu ngân chốt và giữ tồn; kế toán xác minh khi chưa rõ; hệ thống ghi bán và xuất tồn | Thiếu tồn, thu không đúng/chưa rõ, revision hết hiệu lực |
| AD/SD-03 | Đổi trả tiếp nhận → kho kiểm và giữ Q → đổi trả gửi → quản lý duyệt độc lập nếu cần | SKU/lượng/chứng từ/hạn mức cứng sai; chưa có bằng chứng; sửa làm hết hiệu lực duyệt cũ |
| AD/SD-04 | Thu ngân thu T nếu có → đổi trả chấp nhận → hệ thống ghi C/S/K/F, tiêu thụ hạn mức và chuyển kho → kho xác nhận bàn giao → kế toán hoàn F nếu có | T chưa xác minh đúng, X thay đổi cần duyệt, giữ tồn/hạn mức hết hiệu lực; không đóng nếu bàn giao/hoàn chưa đủ |
| AD/SD-05 | Kế toán xác minh thu → thu ngân/đổi trả yêu cầu hủy → quản lý duyệt hoàn do hủy → hệ thống giải phóng giữ và tạo N nếu có | Thu chưa rõ, giao dịch đã hoàn tất/chấp nhận; không hủy để sửa lịch sử |
| AD/SD-06 | Kế toán giữ H khi chuẩn bị chi → chi ngoài hệ thống → xác minh hoặc đối soát → hệ thống ghi P hợp lệ | P+H vượt N, lần chi chưa rõ/sai lệch chưa xử lý, tham chiếu trùng |
| AD/SD-07 | Kho đề nghị → quản lý độc lập duyệt → kho thực hiện và cập nhật sổ | Revision hoặc tồn không còn đáp ứng, chưa duyệt, cùng người gửi/duyệt |
| AD/SD-08 | Quản lý xem báo cáo → thu ngân/kho/đổi trả bàn giao → kế toán đối soát → lưu sự việc | Không có quyền, chứng từ chưa rõ; không đóng sự việc chỉ vì hết ca |

## 4. Liên kết mô hình

Các lane/participant thể hiện trách nhiệm, không trao quyền mới. Nhân viên chung chỉ minh họa xác thực. Mỗi nhánh quyết định ghi điều kiện; fragment alt thể hiện lựa chọn loại trừ theo điều kiện. Mỗi bước ghi nhận quan trọng phải lưu audit/idempotency theo SRS. Xem [trạng thái](03-mo-hinh-trang-thai.md), [DC toàn vẹn](04-thiet-ke-du-lieu.md), [truy vết](05-truy-vet.md).
