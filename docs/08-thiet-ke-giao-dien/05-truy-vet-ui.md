# Truy vết thiết kế giao diện

[Ma trận đầy đủ CSV (FR → UC → US → AC → TC → UAT → UI)](ui-rtm.csv) · [Danh mục màn hình](02-sitemap.md).

48/48 FR có đường dẫn tới ít nhất một màn hình. Việc truy vết không đồng nghĩa đã triển khai hoặc đạt AC. Các mã UC/US/AC/TC/UAT lấy nguyên từ RTM Phase 07. Các trạng thái kiểm thử Phase 07 giữ nguyên “Chưa chạy”.

- **Mô phỏng:** hành vi cốt lõi có thể trải nghiệm trên dữ liệu mẫu; không khẳng định đáp ứng toàn bộ AC.
- **Một phần:** mới minh họa một tập hành vi; cột Giới hạn ghi rõ phần còn thiếu.

| FR | Màn hình | Mức | Giới hạn / hành vi minh họa |
|---|---|---|---|
| FR-01 | UI-01 | Một phần | Chọn vai trò, thoát; không xác thực mật khẩu/phiên máy chủ. |
| FR-02 | UI-17 | Một phần | QL lập căn cứ, QT áp dụng; chưa CRUD tài khoản, thu hồi/khóa thực. |
| FR-03 | UI-02, UI-17, UI-18 | Một phần | Menu, route và action theo vai trò; không có kiểm soát máy chủ hoặc phạm vi nhiều cửa hàng. |
| FR-04 | UI-18 | Một phần | Nhật ký thao tác cục bộ, không bất biến hoặc lưu giữ dài hạn. |
| FR-05 | UI-12 | Một phần | SKU và nhóm mẫu; không quản trị nhóm đầy đủ. |
| FR-06 | UI-12, UI-03, UI-07 | Một phần | Giá, ưu đãi mẫu và hạn ngày; chưa hiệu lực/chính sách lịch sử đầy đủ. |
| FR-07 | UI-12, UI-03, UI-13 | Mô phỏng | Tìm SKU và xem khả dụng. |
| FR-08 | UI-13 | Mô phỏng | B/R/U/Q và sổ kho theo vai trò. |
| FR-09 | UI-13 | Mô phỏng | Nhập đơn SKU, ghi biến động cục bộ. |
| FR-10 | UI-13, UI-09 | Mô phỏng | Kho đề nghị, quản lý quyết định. |
| FR-11 | UI-13 | Mô phỏng | Kho áp dụng phiếu đã duyệt, kiểm tra tồn. |
| FR-12 | UI-14, UI-03, UI-07 | Một phần | Hồ sơ tùy chọn và ẩn liên hệ mẫu; chưa đủ chính sách bảo mật. |
| FR-13 | UI-03 | Mô phỏng | Giỏ nhiều SKU, khách lẻ tùy chọn. |
| FR-14 | UI-03, UI-05 | Mô phỏng | Phân bổ giảm giá và vị trí ròng theo E-01. |
| FR-15 | UI-03, UI-05, UI-13 | Một phần | Giữ tồn và chống lặp trong một trình duyệt; không giao dịch đồng thời. |
| FR-16 | UI-05 | Mô phỏng | Tiền mặt/CK và xác minh thủ công; không kết nối thanh toán. |
| FR-17 | UI-05, UI-08, UI-16 | Mô phỏng | KT đối soát khoản thu chưa rõ; khóa thu lại. |
| FR-18 | UI-05 | Mô phỏng | Hoàn tất bán và bàn giao tách riêng. |
| FR-19 | UI-04, UI-05 | Một phần | Tìm và trạng thái, chưa lọc ngày trên danh sách. |
| FR-20 | UI-05, UI-09, UI-11 | Mô phỏng | Hủy trước hoàn tất và nghĩa vụ nếu đã thu. |
| FR-21 | UI-07, UI-05 | Mô phỏng | Chọn hóa đơn hoàn tất đã giao. |
| FR-22 | UI-08, UI-13 | Một phần | Kiểm toàn bộ dòng đạt/hỏng, chưa nhận từng đợt. |
| FR-23 | UI-07, UI-08 | Một phần | Điều kiện ngày/nhóm, lý do, chứng từ; chưa giờ và chính sách theo phiên bản. |
| FR-24 | UI-07, UI-08, UI-05 | Mô phỏng | Quyền trả theo vị trí tự do; giữ và tiêu thụ. |
| FR-25 | UI-07, UI-08 | Mô phỏng | Chọn nhiều SKU thay thế. |
| FR-26 | UI-07, UI-08 | Mô phỏng | Tính C/S/K/T/F; xem lại khi thay đổi. |
| FR-27 | UI-08, UI-13 | Một phần | Gửi và giữ đồng bộ trong bản sao dữ liệu cục bộ, không DB. |
| FR-28 | UI-08 | Một phần | Đổi hàng thay thế để tăng phiên bản; chưa sửa mọi trường. |
| FR-29 | UI-08, UI-09 | Mô phỏng | Ngưỡng duyệt/lũy kế dự kiến. |
| FR-30 | UI-08, UI-09 | Mô phỏng | Duyệt/từ chối có căn cứ và phiên bản; một QL mẫu. |
| FR-31 | UI-08, UI-13 | Một phần | Hủy/từ chối, trả lại hàng một lần; chưa từng đợt. |
| FR-32 | UI-08 | Một phần | Thu thêm/xác minh thủ công; không nhập khách đưa/tiền thối riêng ở luồng đổi. |
| FR-33 | UI-08, UI-09, UI-11 | Mô phỏng | Hủy đổi trước chấp nhận, duyệt hoàn khoản đã thu. |
| FR-34 | UI-08, UI-13 | Mô phỏng | Chấp nhận trả, tiêu thụ vị trí và cập nhật tồn. |
| FR-35 | UI-08, UI-05 | Mô phỏng | Chấp nhận đổi tạo hóa đơn thay thế. |
| FR-36 | UI-05, UI-08, UI-13 | Một phần | Xác nhận bàn giao toàn bộ, không từng đợt hoặc thông báo thật. |
| FR-37 | UI-06, UI-08, UI-02 | Một phần | Tìm theo mã/trạng thái, chưa lọc tuổi hồ sơ. |
| FR-38 | UI-10, UI-11, UI-05, UI-08 | Mô phỏng | Tạo nghĩa vụ từ giao dịch hợp lệ. |
| FR-39 | UI-10, UI-11 | Mô phỏng | N/P/H và số dư, kiểm tra mở/khóa chi. |
| FR-40 | UI-11 | Mô phỏng | Chuẩn bị lần chi khi đủ điều kiện; không chuyển tiền. |
| FR-41 | UI-11 | Mô phỏng | Thành công/thất bại/chưa rõ/sai lệch. |
| FR-42 | UI-11 | Mô phỏng | Đối soát chưa rõ, không chi lặp khi H mở. |
| FR-43 | UI-11, UI-15 | Mô phỏng | Phân biệt tiền thực và P hợp lệ, căn cứ đối soát mẫu. |
| FR-44 | UI-11, UI-08, UI-05 | Mô phỏng | Điều kiện hoàn tất nghĩa vụ và bàn giao. |
| FR-45 | UI-15, UI-02 | Mô phỏng | Doanh số, giá trị trả và doanh thu thuần theo kỳ mẫu. |
| FR-46 | UI-15, UI-11 | Một phần | Dòng tiền và nghĩa vụ; ngày cố định, chưa kiểm chứng chốt sổ lịch sử. |
| FR-47 | UI-13, UI-15, UI-16 | Một phần | Tồn/sự việc mở; chưa báo cáo tuổi hồ sơ chuyên biệt. |
| FR-48 | UI-16 | Một phần | Ghi sự việc và người theo dõi, chưa vòng đóng/mở đầy đủ. |
