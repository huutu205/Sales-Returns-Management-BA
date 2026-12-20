# Đặc tả Use Case — Tồn kho và điều chỉnh

**Phiên bản 0.5 · SC-03.** [Sơ đồ nhóm](../preview/03-ton-kho.svg) · [Nguồn PlantUML](../plantuml/03-ton-kho.puml) · [Quy ước chung](../01-tong-quat.md)

## UC-09 — Tra cứu tồn và sổ kho

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Nhân viên kho, Quản lý cửa hàng, Thu ngân, Nhân viên đổi trả |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-08, FR-07 |
| Kích hoạt | Cần biết số lượng khả dụng hoặc đối chiếu tồn. |
| Tiền điều kiện | Có quyền xem kho; TN/DT giới hạn khả dụng. |
| Hậu điều kiện thành công / chờ | Thông tin tồn chỉ đọc; B/R/U/Q không thay đổi. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. Chọn SKU hoặc thời gian nguồn.
2. Hệ thống tính khả dụng B−R; hiển thị B/R/U/Q và lịch sử với KHO/QL, khả dụng với TN/DT.
3. Người có quyền xem chi tiết biến động và nguồn.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-09-A01 | 2 | Không có SKU/kết quả: hiện rỗng. |
| UC-09-A02 | 3 | Người dùng ngoài quyền sổ kho không thấy biến động chi tiết; không cộng Q hoặc U vào khả dụng. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-10 — Ghi nhập tồn

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Nhân viên kho |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-09, FR-04 |
| Kích hoạt | Kho nhận tồn đầu kỳ hoặc bổ sung hàng. |
| Tiền điều kiện | SKU hợp lệ; có căn cứ nội bộ và kết quả phân loại. |
| Hậu điều kiện thành công / chờ | B hoặc U tăng đúng lượng; không tạo công nợ/mua hàng. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. KHO chọn SKU, số lượng, nhóm B hoặc U, lý do và chứng từ.
2. Hệ thống kiểm tra lượng nguyên dương, nhóm tồn và ID phiếu.
3. KHO xác nhận; hệ thống ghi bút toán, số dư và nhật ký đúng một lần.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-10-A01 | 2 | Số lượng sai/thiếu chứng từ: không ghi. |
| UC-10-A02 | 3 | Gửi lại cùng ID: trả kết quả đã ghi, không tăng tồn lần hai. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-11 — Đề nghị điều chỉnh tồn

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Nhân viên kho |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-10, FR-04 |
| Kích hoạt | Phát hiện chênh lệch hoặc cần điều chỉnh phân loại. |
| Tiền điều kiện | Có SKU, hiện trạng và lý do/căn cứ. |
| Hậu điều kiện thành công / chờ | Phiếu chờ duyệt; chưa đổi số dư. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. KHO nhập số thay đổi hoặc số đích, nhóm tồn và bằng chứng.
2. Hệ thống kiểm tra phiếu, ghi phiên bản và người đề nghị.
3. KHO gửi yêu cầu; hệ thống chuyển chờ duyệt.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-11-A01 | 2 | Thiếu lý do hoặc lượng không hợp lệ: yêu cầu bổ sung. |
| UC-11-A02 | 3 | Sửa sau duyệt: tạo phiên bản cần duyệt lại; không dùng quyết định cũ. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-12 — Duyệt điều chỉnh tồn

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Quản lý cửa hàng |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-10, FR-03, FR-04 |
| Kích hoạt | Có phiếu kho chờ quyết định. |
| Tiền điều kiện | QL độc lập với người đề nghị; phiên bản phiếu còn hiệu lực. |
| Hậu điều kiện thành công / chờ | Quyết định được lưu; số dư chưa thay đổi; duyệt không vượt kiểm tra lúc ghi. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. QL xem phiếu, lý do, số dư liên quan và bằng chứng.
2. QL chọn duyệt/từ chối kèm lý do.
3. Hệ thống kiểm soát độc lập, lưu quyết định và chuyển trạng thái đúng phiên bản.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-12-A01 | 3 | Tự duyệt, thiếu người có thẩm quyền hoặc phiếu thay đổi: giữ chờ/đánh giá lại. |
| UC-12-A02 | 3 | Từ chối có lý do: không chuyển thực hiện. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-13 — Thực hiện điều chỉnh đã duyệt

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Nhân viên kho |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-11, FR-04 |
| Kích hoạt | KHO nhận phiếu đã duyệt. |
| Tiền điều kiện | Phiếu hợp lệ, đúng phiên bản, chưa thực hiện. |
| Hậu điều kiện thành công / chờ | 0≤R≤B, U≥0; phiếu ghi một lần, có thể truy vết. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. KHO mở phiếu và đối chiếu hiện trạng.
2. Hệ thống kiểm tra số dư và giữ chỗ tại thời điểm ghi.
3. KHO xác nhận; hệ thống ghi bút toán đúng nội dung, nhật ký và trạng thái đã thực hiện nguyên tử.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-13-A01 | 2 | Ví dụ B=5/R=4, giảm B=2 làm khả dụng âm: chặn; rà soát/duyệt lại nếu đổi căn cứ. |
| UC-13-A02 | 3 | Phiếu đã ghi: trả kết quả cũ, không sửa sổ lịch sử. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.
