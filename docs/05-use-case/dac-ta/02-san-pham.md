# Đặc tả Use Case — Sản phẩm và chính sách giá

**Phiên bản 0.5 · SC-02.** [Sơ đồ nhóm](../preview/02-san-pham.svg) · [Nguồn PlantUML](../plantuml/02-san-pham.puml) · [Quy ước chung](../01-tong-quat.md)

## UC-06 — Quản lý nhóm và SKU

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Quản lý cửa hàng |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-05, FR-04 |
| Kích hoạt | Cần thêm, sửa hoặc ngừng kinh doanh sản phẩm. |
| Tiền điều kiện | QL có quyền danh mục. |
| Hậu điều kiện thành công / chờ | SKU được lưu/cập nhật; không thay đổi chứng từ đã hoàn tất. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. QL nhập hoặc chọn nhóm/SKU, mã, tên, đơn vị, trạng thái, chính sách nhóm.
2. Hệ thống kiểm tra mã duy nhất, trường bắt buộc, giá không âm.
3. QL xác nhận lưu; hệ thống ghi phiên bản/lịch sử và cập nhật danh mục.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-06-A01 | 2 | Mã trùng hoặc dữ liệu sai: không ghi; sửa trường lỗi. |
| UC-06-A02 | 3 | SKU đã có lịch sử: chỉ ngừng kinh doanh thay xóa; hóa đơn cũ vẫn tra được. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-07 — Cấu hình giá và chính sách nhóm

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Quản lý cửa hàng |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-06, FR-04 |
| Kích hoạt | Cần thay đổi giá, giảm giá hoặc điều kiện nhóm. |
| Tiền điều kiện | QL có quyền; SKU/nhóm hợp lệ. |
| Hậu điều kiện thành công / chờ | Phiên bản mới có hiệu lực theo cấu hình; giá và phân bổ lịch sử bất biến. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. QL chọn SKU/chương trình, nhập giá hoặc mức giảm, điều kiện nhóm, thời gian hiệu lực.
2. Hệ thống kiểm tra số tiền, điều kiện và phạm vi hiệu lực.
3. QL xác nhận; hệ thống lưu phiên bản và nhật ký.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-07-A01 | 2 | Giá âm/giảm vượt tiền hàng hoặc dữ liệu thiếu: chặn. |
| UC-07-A02 | 2 | Yêu cầu thay D+7 hoặc ngưỡng 2 triệu trên từng giao dịch: không hỗ trợ; quản lý thay đổi baseline riêng. |
| UC-07-A03 | 3 | Hóa đơn đã chốt giữ chính sách/giá gốc; không cập nhật hồi tố. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-08 — Tra cứu sản phẩm

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Thu ngân, Nhân viên đổi trả, Nhân viên kho, Quản lý cửa hàng |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-07, FR-08 |
| Kích hoạt | Nhân viên cần tìm SKU hoặc thông tin bán/đổi. |
| Tiền điều kiện | Có quyền danh mục trong phạm vi. |
| Hậu điều kiện thành công / chờ | Không thay đổi danh mục hoặc tồn. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. Nhập mã/tên hoặc lọc nhóm, trạng thái.
2. Hệ thống hiển thị SKU, giá hiệu lực, chính sách nhóm và tồn khả dụng theo quyền.
3. Người dùng chọn xem chi tiết hoặc dùng SKU hợp lệ trong hồ sơ.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-08-A01 | 2 | Không tìm thấy SKU: thông báo, đổi bộ lọc. |
| UC-08-A02 | 3 | SKU ngừng kinh doanh: vẫn xem lịch sử nhưng không chọn bán/đổi mới. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.
