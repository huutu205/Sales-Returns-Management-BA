# Use Case Model — Hệ thống quản lý bán hàng và đổi trả

**Phiên bản 0.5 · 20/12/2026.** Kế thừa [SRS Phase 04](../04-dac-ta-yeu-cau/01-srs.md), [48 FR](../04-dac-ta-yeu-cau/02-yeu-cau-chuc-nang.md), [37 quy tắc nghiệp vụ](../02-yeu-cau-nghiep-vu/02-business-rules.md) và [7 quy trình TO-BE](../03-mo-hinh-quy-trinh/02-to-be.md). Mô hình yêu cầu của case study chưa triển khai, không phải tài liệu nghiệm thu phần mềm.

## 1. Sơ đồ Use Case tổng quát

![Sơ đồ Use Case tổng quát](preview/00-tong-quat.svg)

[Mở ảnh SVG để phóng to](preview/00-tong-quat.svg) · [Mã PlantUML tổng quát](plantuml/00-tong-quat.puml)

Sơ đồ tổng quát chọn 13 mục tiêu tiêu biểu của 9 phân hệ để giữ tính dễ đọc, không phải sơ đồ liệt kê toàn bộ 46 Use Case. Các association của UC được hiển thị là tương tác của vai trò, không có nghĩa tất cả vai trò có cùng quyền hoặc đều được ghi dữ liệu. Sáu vai trò cụ thể chuyên biệt hóa tác nhân chung Nhân viên; quan hệ kế thừa và đăng xuất xem nhóm 01. Các Use Case khác và quan hệ chi tiết ở mục 3.

## 2. Tác nhân và ranh giới

| Mã | Tác nhân | Phạm vi trực tiếp sử dụng hệ thống |
|---|---|---|
| NV | Nhân viên (trừu tượng) | Hành vi đăng nhập/đăng xuất dùng chung; không đại diện một quyền nghiệp vụ thứ bảy |
| TN | Thu ngân | Lập/chốt/hoàn tất bán, thu tiền và thu thêm, hủy bán, xem hồ sơ quầy, thông báo |
| DT | Nhân viên đổi trả | Tiếp nhận, gửi/sửa, chấp nhận trả/đổi, xử lý trước chấp nhận, theo dõi và thông báo |
| KHO | Nhân viên kho | Kiểm tra hàng khách, giao nhận thực tế, nhập tồn, đề nghị/thực hiện điều chỉnh và xem sổ kho |
| QL | Quản lý cửa hàng | Danh mục/giá/chính sách, xác nhận cấp quyền, duyệt độc lập, rà soát khách, báo cáo và phối hợp sai lệch |
| KT | Kế toán | Đối soát thu, chuẩn bị lần chi, ghi kết quả, đối soát chi/sai lệch, báo cáo tiền và nghĩa vụ |
| QT | Quản trị viên | Tài khoản/vai trò theo căn cứ QL, nhật ký kỹ thuật; không tự cấp quyền kinh doanh |

**Ranh giới:** chỉ có ứng dụng nội bộ một cửa hàng. Khách hàng là stakeholder ST-07, cung cấp hàng/chứng từ và nhận kết quả qua nhân viên tại quầy, **không là tác nhân tương tác trực tiếp** trong mô hình này. Không có actor Ngân hàng/API thanh toán, do thu/chi ngoài hệ thống và chứng từ mô phỏng được nhân viên nhập/xác minh. Hệ thống tự kiểm tra, tính toán, ghi sổ trong luồng, không phải actor của chính nó.

Một người có thể được cấp nhiều vai trò. Association không tự cấp thêm quyền; quy tắc phạm vi đối tượng, ca, chứng từ, dữ liệu tối thiểu và cấm tự duyệt của [SRS](../04-dac-ta-yeu-cau/04-phan-quyen-va-trang-thai.md) luôn áp dụng.

## 3. Bộ sơ đồ phân nhóm nghiệp vụ

Tách sơ đồ theo phạm vi (SC) là cách trình bày nhiều góc nhìn của **cùng một mô hình Use Case**; không tạo quan hệ include giữa “Quản lý ...” và mọi chức năng con chỉ vì cùng menu. Mã UC thống nhất giữa sơ đồ và đặc tả.

| Nhóm | Use Case | Sơ đồ xem (SVG) | Mã nguồn | Đặc tả |
|---|---|---|---|---|
| 01 — Tài khoản, quyền, nhật ký | UC-01–05 | [Xem](preview/01-tai-khoan.svg) | [PlantUML](plantuml/01-tai-khoan.puml) | [Chi tiết](dac-ta/01-tai-khoan.md) |
| 02 — Sản phẩm, chính sách giá | UC-06–08 | [Xem](preview/02-san-pham.svg) | [PlantUML](plantuml/02-san-pham.puml) | [Chi tiết](dac-ta/02-san-pham.md) |
| 03 — Tồn kho, điều chỉnh | UC-09–13 | [Xem](preview/03-ton-kho.svg) | [PlantUML](plantuml/03-ton-kho.puml) | [Chi tiết](dac-ta/03-ton-kho.md) |
| 04 — Hồ sơ khách hàng | UC-14–15 | [Xem](preview/04-khach-hang.svg) | [PlantUML](plantuml/04-khach-hang.puml) | [Chi tiết](dac-ta/04-khach-hang.md) |
| 05 — Bán hàng, thu, hủy | UC-16–22 | [Xem](preview/05-ban-hang.svg) | [PlantUML](plantuml/05-ban-hang.puml) | [Chi tiết](dac-ta/05-ban-hang.md) |
| 06A — Đổi/trả: tiếp nhận | UC-23–28 | [Xem](preview/06a-doi-tra-tiep-nhan.svg) | [PlantUML](plantuml/06a-doi-tra-tiep-nhan.puml) | [Chi tiết](dac-ta/06a-doi-tra-tiep-nhan.md) |
| 06B — Đổi/trả: thực hiện | UC-29–35 | [Xem](preview/06b-doi-tra-thuc-hien.svg) | [PlantUML](plantuml/06b-doi-tra-thuc-hien.puml) | [Chi tiết](dac-ta/06b-doi-tra-thuc-hien.md) |
| 07 — Phê duyệt | UC-36–37 | [Xem](preview/07-phe-duyet.svg) | [PlantUML](plantuml/07-phe-duyet.puml) | [Chi tiết](dac-ta/07-phe-duyet.md) |
| 08 — Hoàn tiền, đối soát | UC-38–42 | [Xem](preview/08-hoan-tien.svg) | [PlantUML](plantuml/08-hoan-tien.puml) | [Chi tiết](dac-ta/08-hoan-tien.md) |
| 09 — Báo cáo, cuối ca | UC-43–46 | [Xem](preview/09-bao-cao.svg) | [PlantUML](plantuml/09-bao-cao.puml) | [Chi tiết](dac-ta/09-bao-cao.md) |

Nhóm 06 tách thành 06A và 06B vì nghiệp vụ đổi/trả có nhiều trạng thái, tương tác điều kiện, giữ chỗ, ghi nhận và bàn giao. Duyệt điều chỉnh tồn UC-12 ở nhóm 03; hoạt động đối soát thu UC-22 dùng chung bán/đổi; bàn giao UC-34 dùng chung bán, trả/đổi; không tạo mã UC trùng.

## 4. Quy ước UML và lý do lựa chọn

| Quan hệ | Ký pháp | Cách dùng |
|---|---|---|
| Association | Nét liền, không mũi tên | Tác nhân trực tiếp nhập, xem, xác nhận hoặc cung cấp chứng từ qua hệ thống; không mô tả trình tự |
| Generalization tác nhân | Nét liền, tam giác rỗng hướng vai trò chung | 6 vai trò cụ thể kế thừa UC-01/02 qua NV; không kế thừa quyền của vai trò khác |
| Include | Nét đứt, mũi tên từ UC gọi tới UC được bao gồm, «include» | UC-26/27 bắt buộc tính và giữ/thay hạn mức qua UC-28; UC-31/32 bắt buộc ghi phần hàng trả qua UC-33. Hai UC dùng chung không có actor riêng và chạy trong giao dịch gọi |
| Extend | Nét đứt, mũi tên từ UC mở rộng tới UC cơ sở, «extend» | UC-25 mở rộng UC-23 khi chọn loại đổi, và UC-27 khi cần chọn lại SKU/chuyển sang đổi. Trường hợp trả không cần UC-25; phiên bản đổi bắt buộc hoàn thiện SKU trước UC-26 |

**Không nối đăng nhập với mọi chức năng bằng include:** nếu phiên đã hợp lệ, người dùng không phải đăng nhập lại khi thực hiện nghiệp vụ; xác thực và quyền là tiền điều kiện/kiểm soát xuyên suốt FR-01/03. **Không nối duyệt hoặc hoàn tiền bằng include/extend** chỉ để biểu thị quy trình: người gửi có thể kết thúc việc gửi trong trạng thái chờ, QL quyết định ở phiên khác, KT chi/xác minh khi đủ điều kiện. Dùng BPMN và luồng đặc tả để diễn tả điều đó. Không thêm use case “Tạo nghĩa vụ” hay “Đóng nguồn” thủ công; FR-38/44 chạy trong UC hợp lệ theo điều kiện.

## 5. Quy ước đặc tả

- Mỗi đặc tả có ID, mục tiêu, tác nhân chính/phối hợp, FR, kích hoạt, tiền và hậu điều kiện (kể cả trạng thái chờ), luồng chính có bước số, luồng ngoại lệ gắn bước; duyệt/hủy/hoàn không mặc định hoàn tất.
- Các nghiệp vụ bảo vệ cần phiên hợp lệ và quyền đúng đối tượng; kiểm tra trạng thái/phiên bản tại thời điểm ghi, nhật ký FR-04, chống lặp và nhất quán NFR-03/04. Thông báo tiếng Việt; không dùng dữ liệu thật.
- D là ngày bán hoàn tất, hạn thường D+7 bao gồm hết ngày D+7 ở múi giờ Việt Nam. C giá trị trả, S giá trị thay thế, K tín dụng đổi, T thu thêm, F hoàn, X mức hoàn tích lũy cùng hóa đơn; N/P/H là nghĩa vụ, đã đối chiếu đúng và khoản đang giữ chi. B/R/U/Q là tồn bán được/giữ, không bán được/hàng khách đang giữ; Q không thuộc kho trước chấp nhận. Định nghĩa chi tiết tại SRS và Phase 02.
- Các mục tiêu NFR tiếp tục là yêu cầu đề xuất; đây chưa phải kết quả kiểm thử. Đặc tả không khóa kiến trúc, API, màn hình, schema hoặc mã triển khai.

## 6. Chỉnh sửa và kiểm tra

- [Danh mục và ma trận truy vết UC–FR](02-danh-muc-va-truy-vet.md) · [Rà soát Phase 05](03-kiem-tra-phase-05.md).
- Dữ liệu gốc [use-cases.json](model/use-cases.json) chứa danh mục, tác nhân, quan hệ, luồng và ngoại lệ. Khi chỉnh sửa đồng bộ, sửa mô hình rồi chạy công cụ tạo tài liệu ở thư mục gốc: `python tools/generate_use_cases.py` (Python 3, Graphviz dot).
- Tệp .puml có thể mở bằng PlantUML để chỉnh sửa/xuất lại dạng actor hình người. Bản SVG tại đây được tạo độc lập bằng Graphviz từ cùng mô hình, biểu diễn actor bằng classifier «actor» và hình ellipse cho UC; không phải SVG do PlantUML render. Không có PlantUML runtime trong môi trường tạo tài liệu; cú pháp/quan hệ nguồn được kiểm tra cấu trúc, chưa chạy PlantUML.
- Chạy `python tools/validate_use_cases.py` để kiểm tra ID, truy vết, association, quan hệ, SVG, Markdown và đối chiếu với SRS. Phóng to SVG để đọc các sơ đồ dài; màu xanh xám và nền trắng được giữ thống nhất, không mang ý nghĩa ưu tiên nghiệp vụ.
