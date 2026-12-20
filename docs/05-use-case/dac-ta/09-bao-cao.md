# Đặc tả Use Case — Báo cáo và đối soát cuối ca

**Phiên bản 0.5 · SC-09.** [Sơ đồ nhóm](../preview/09-bao-cao.svg) · [Nguồn PlantUML](../plantuml/09-bao-cao.puml) · [Quy ước chung](../01-tong-quat.md)

## UC-43 — Xem báo cáo doanh số và giá trị trả

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Quản lý cửa hàng, Kế toán |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-45 |
| Kích hoạt | Cần so sánh kết quả bán và trả trong kỳ. |
| Tiền điều kiện | Có quyền báo cáo; kỳ ngày hợp lệ. |
| Hậu điều kiện thành công / chờ | Chỉ đọc; số vận hành theo BR-35, không phải báo cáo tài chính pháp lý. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. Chọn kỳ theo Asia/Ho_Chi_Minh.
2. Hệ thống cộng hóa đơn hoàn tất gồm hóa đơn đổi S, cộng C đã chấp nhận trong kỳ; tính thuần=doanh số−C.
3. Hiển thị chỉ số, nguồn chi tiết và thời điểm lập báo cáo để đối chiếu.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-43-A01 | 2 | Hủy trước hoàn tất: loại khỏi doanh số và C. |
| UC-43-A02 | 2 | Ngày chỉ nhận trả C=100.000: thuần có thể −100.000; không trừ F một lần nữa khi chi. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-44 — Xem dòng tiền và nghĩa vụ

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Quản lý cửa hàng, Kế toán |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-46, FR-43, FR-44 |
| Kích hoạt | Cần đối chiếu tiền thực tế và số phải hoàn tại mốc. |
| Tiền điều kiện | Có quyền báo cáo; kỳ và thời điểm chốt rõ. |
| Hậu điều kiện thành công / chờ | Báo cáo tiền/nghĩa vụ tách chỉ số, có truy vết nguồn theo quyền. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. Chọn kỳ và mốc chốt.
2. Hệ thống tổng thu thực xác minh trừ chi thực xác minh theo thời điểm thực chuyển; tách sai lệch, không tính K là tiền thu.
3. Tính nghĩa vụ tại mốc từ N đã phát sinh trừ P hợp lệ; hiển thị chưa rõ/H/sai lệch, nguồn và thời điểm lập.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-44-A01 | 2 | Hủy có thực thu chưa hoàn: dòng tiền thu và nghĩa vụ cùng phản ánh, không tăng doanh số. |
| UC-44-A02 | 2 | Bằng chứng đến muộn: cập nhật đúng kỳ thực chuyển có lưu vết, không đổi thành kỳ ghi nhận tùy ý. |
| UC-44-A03 | 3 | Không cộng số dư cuối từng ngày thành nghĩa vụ cả kỳ; sai lệch thực chi không tự giảm N−P. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-45 — Xem báo cáo tồn và yêu cầu mở

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Quản lý cửa hàng, Nhân viên kho, Nhân viên đổi trả |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-47, FR-08, FR-37 |
| Kích hoạt | Cần theo dõi tồn, yêu cầu quá lâu hoặc việc bàn giao. |
| Tiền điều kiện | Có quyền phần báo cáo được giao. |
| Hậu điều kiện thành công / chờ | Chỉ đọc; phát hiện việc mở, không tự đóng hay điều chỉnh. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. Chọn SKU, khoảng ngày, loại, trạng thái/lý do hoặc lọc yêu cầu mở.
2. Hệ thống hiển thị B/R/U, khả dụng B−R, Q riêng và tuổi yêu cầu/bàn giao trong phạm vi.
3. Người dùng tra nguồn của việc mở, duyệt và đối soát phù hợp.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-45-A01 | 2 | Q không được cộng tồn cửa hàng; không tự giải phóng giữ chỗ. |
| UC-45-A02 | 2 | KHO xem phần tồn/việc kho, DT phần hồ sơ đổi/trả; không lộ tiền hoặc liên hệ ngoài quyền. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-46 — Đối soát cuối ca và bàn giao sự việc

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Thu ngân, Nhân viên đổi trả, Nhân viên kho, Kế toán, Quản lý cửa hàng |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-48, FR-17, FR-42, FR-43, FR-10, FR-11, FR-04 |
| Kích hoạt | Kết thúc ca hoặc cần chuyển việc chưa xử lý. |
| Tiền điều kiện | Có quyền ca/phần việc hiện tại. |
| Hậu điều kiện thành công / chờ | Sự việc có người phụ trách, lịch sử và bước tiếp; số dư chỉ đổi bằng nghiệp vụ hợp lệ. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. Nhân viên rà soát giữ tồn, hóa đơn, yêu cầu, tiền và nghĩa vụ thuộc phạm vi.
2. Ghi sự việc, ID nguồn, bất thường, căn cứ, trạng thái và người theo dõi; QL/KT xem theo trách nhiệm.
3. Hệ thống lưu và chuyển đúng luồng: UC-22 thu, UC-41/42 chi, UC-11/12/13 điều chỉnh tồn; bàn giao việc chưa rõ cho ca sau.
4. Nhân viên xác nhận phần việc và xem danh sách còn mở.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-46-A01 | 1 | Thu chưa rõ cuối ca: giữ trạng thái và tài nguyên, không tự giải phóng. |
| UC-46-A02 | 2 | Sai lệch tồn: phiếu điều chỉnh có duyệt, không sửa trực tiếp số dư. |
| UC-46-A03 | 3 | Chi chưa rõ: không thực hiện lần mới, bàn giao nguyên tham chiếu/H; báo cáo vẫn có việc mở. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.
