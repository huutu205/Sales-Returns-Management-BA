# Đặc tả Use Case — Hồ sơ khách hàng tùy chọn

**Phiên bản 0.5 · SC-04.** [Sơ đồ nhóm](../preview/04-khach-hang.svg) · [Nguồn PlantUML](../plantuml/04-khach-hang.puml) · [Quy ước chung](../01-tong-quat.md)

## UC-14 — Quản lý hồ sơ khách tùy chọn

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Thu ngân, Nhân viên đổi trả, Quản lý cửa hàng |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-12, FR-03, FR-04 |
| Kích hoạt | Khách đồng ý cung cấp thông tin hoặc cần tìm hồ sơ. |
| Tiền điều kiện | Quyền theo ca/phần việc, khách có thể không có hồ sơ. |
| Hậu điều kiện thành công / chờ | Hồ sơ tùy chọn hợp lệ hoặc tiếp tục khách lẻ; không có tài khoản khách. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. Nhân viên tra cứu tên hiển thị hoặc thông tin tối thiểu trong phạm vi.
2. Nếu có đồng ý, chọn hồ sơ hoặc tạo/cập nhật tên và liên hệ cần thiết.
3. Hệ thống kiểm tra quyền, lưu và giữ ID liên kết lịch sử; nhân viên có thể gắn vào hồ sơ giao dịch.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-14-A01 | 1 | Khách không cung cấp: bỏ qua, dùng khách lẻ ở UC-16/23; không ép đăng ký. |
| UC-14-A02 | 2 | Thiếu đồng ý hoặc không quyền: không lưu liên hệ. |
| UC-14-A03 | 2 | Hồ sơ đã ẩn liên hệ: không phục hồi bằng cách bỏ qua kiểm soát. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-15 — Rà soát thông tin khách

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Quản lý cửa hàng |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-12, FR-04 |
| Kích hoạt | Cần rà soát hồ sơ không giao dịch 12 tháng. |
| Tiền điều kiện | QL có quyền; chính sách mô phỏng, chưa xác nhận thời hạn pháp lý. |
| Hậu điều kiện thành công / chờ | Liên hệ được ẩn/giữ có căn cứ; chứng từ lịch sử vẫn truy theo quyền. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. QL lọc hồ sơ không có giao dịch trong 12 tháng.
2. QL xem nhu cầu lưu giữ và chọn ẩn/ẩn danh liên hệ không cần thiết kèm lý do.
3. Hệ thống kiểm tra quyền, lưu quyết định, giữ ID và liên kết chứng từ.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-15-A01 | 1 | Chưa đủ điều kiện rà soát: giữ nguyên. |
| UC-15-A02 | 2 | Cần giữ thông tin theo mục đích hợp lệ: ghi quyết định giữ; không tự xóa. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.
