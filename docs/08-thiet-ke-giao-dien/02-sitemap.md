# Sitemap và điều hướng

![Sitemap theo phân hệ](preview/sitemap.svg)

Sitemap là cấu trúc điều hướng, không phải BPMN hoặc quan hệ include/extend. Màn hình chi tiết truy cập từ danh sách hoặc liên kết nguồn. Chức năng tự động (tính tiền, giữ tồn, lập nghĩa vụ) nằm trong ngữ cảnh giao dịch thay vì tạo mục menu riêng.

**Vai trò:** TN — Thu ngân; DT — Nhân viên đổi trả; KHO — Nhân viên kho; QL — Quản lý; KT — Kế toán; QT — Quản trị hệ thống. Khách hàng không đăng nhập; gửi yêu cầu tại quầy. Chuyển vai trò trên thanh đầu trang để quan sát cùng một hồ sơ giữa các bên.

| Mã | Màn hình | Vai trò được xem | Mục đích |
|---|---|---|---|
| UI-01 | Chọn vai trò | TN, DT, KHO, QL, KT, QT | Đăng nhập demo, đăng xuất |
| UI-02 | Tổng quan | TN, DT, KHO, QL, KT, QT | Công việc cần xử lý theo vai trò |
| UI-03 | Bán hàng tại quầy | TN | Giỏ hàng, ưu đãi, tổng tiền, giữ tồn |
| UI-04 | Danh sách hóa đơn | TN, DT, KHO, QL, KT | Tìm hóa đơn và trạng thái |
| UI-05 | Chi tiết hóa đơn | TN, DT, KHO, QL, KT | Thu, đối soát, hoàn tất, hủy, giao hàng |
| UI-06 | Danh sách đổi trả | TN, DT, KHO, QL, KT | Tìm yêu cầu, trạng thái thực hiện |
| UI-07 | Tiếp nhận yêu cầu | DT | Chọn nguồn, vị trí, lý do và hàng thay thế |
| UI-08 | Chi tiết đổi trả | TN, DT, KHO, QL, KT | Kiểm hàng, gửi, duyệt, thu thêm, chấp nhận và bàn giao |
| UI-09 | Phê duyệt | QL | Duyệt ngoại lệ, hủy có thu, điều chỉnh tồn |
| UI-10 | Hoàn tiền & đối soát | QL, KT | Danh sách nghĩa vụ và số dư |
| UI-11 | Chi tiết nghĩa vụ | QL, KT | Chuẩn bị chi, kết quả, đối soát N/P/H |
| UI-12 | Sản phẩm & giá | TN, DT, KHO, QL | Tra cứu SKU, cấu hình mẫu của quản lý |
| UI-13 | Kho hàng | TN, DT, KHO, QL | B/R/U/Q, nhập và điều chỉnh đã duyệt |
| UI-14 | Khách hàng | TN, DT, QL | Hồ sơ tùy chọn, ẩn liên hệ |
| UI-15 | Báo cáo | QL, KT | Doanh số, giá trị trả, dòng tiền, nghĩa vụ |
| UI-16 | Đối soát cuối ca | TN, DT, KHO, QL, KT | Sự việc mở và bàn giao |
| UI-17 | Tài khoản & quyền | QL, QT | Căn cứ cấp quyền, áp dụng demo |
| UI-18 | Nhật ký thao tác | QL, KT, QT | Tra cứu nhật ký theo vai trò |

## Luồng chuyển giao

- TN: UI-03 → UI-05 → KHO bàn giao trên UI-05.
- DT: UI-07 → UI-08; KHO kiểm hàng → DT gửi → QL duyệt (khi cần, UI-09) → TN thu thêm (nếu T > 0) → DT chấp nhận → KHO bàn giao.
- KT: UI-05/UI-08 đối soát thu chưa rõ → UI-11 đối soát hoàn. QL/KT xem UI-15, các bên ghi sự việc tại UI-16.
- QT: UI-17 áp dụng căn cứ được QL xác nhận → UI-18 xem vết quản trị.

Menu bị ẩn theo vai trò; nhập trực tiếp route ngoài vai trò cũng bị chặn ở bản demo. Không dùng việc ẩn menu thay cho phân quyền máy chủ khi triển khai thật.
