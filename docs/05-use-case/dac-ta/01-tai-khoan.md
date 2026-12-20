# Đặc tả Use Case — Tài khoản, quyền và nhật ký

**Phiên bản 0.5 · SC-01.** [Sơ đồ nhóm](../preview/01-tai-khoan.svg) · [Nguồn PlantUML](../plantuml/01-tai-khoan.puml) · [Quy ước chung](../01-tong-quat.md)

## UC-01 — Đăng nhập

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Nhân viên |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-01, FR-03 |
| Kích hoạt | Nhân viên cần truy cập hệ thống. |
| Tiền điều kiện | Có tài khoản nội bộ. |
| Hậu điều kiện thành công / chờ | Phiên hợp lệ; không phát sinh giao dịch bán/kho/tiền. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. Nhân viên nhập thông tin xác thực.
2. Hệ thống kiểm tra tài khoản đang hoạt động và thông tin xác thực, áp dụng giới hạn thử sai.
3. Hệ thống cấp phiên theo danh tính và quyền, hiển thị trang công việc phù hợp.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-01-A01 | 2 | Sai thông tin hoặc tài khoản bị khóa: thông báo không hợp lệ, không cấp phiên. |
| UC-01-A02 | 2 | Vượt giới hạn thử sai: tạm hạn chế theo NFR-06; không tiết lộ bí mật. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-02 — Đăng xuất

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Nhân viên |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-01, FR-03 |
| Kích hoạt | Nhân viên muốn kết thúc phiên. |
| Tiền điều kiện | Có phiên hiện tại. |
| Hậu điều kiện thành công / chờ | Phiên không còn dùng được; hồ sơ nghiệp vụ đã lưu giữ nguyên. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. Nhân viên yêu cầu đăng xuất.
2. Hệ thống thu hồi phiên và chuyển về màn hình đăng nhập.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-02-A01 | 2 | Phiên đã hết hạn hoặc bị thu hồi: vẫn đưa về đăng nhập; truy cập nghiệp vụ tiếp theo bị chặn. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-03 — Xác nhận yêu cầu cấp quyền

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Quản lý cửa hàng |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-02, FR-03, FR-04 |
| Kích hoạt | Cần cấp, đổi hoặc thu hồi quyền nhân viên. |
| Tiền điều kiện | QL có quyền xác nhận; có căn cứ và người được cấp quyền. |
| Hậu điều kiện thành công / chờ | Yêu cầu quyền được ghi; chưa làm thay đổi quyền tài khoản tới khi UC-04 thực hiện. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. QL xác định tài khoản, quyền cần cấp/thu hồi và phạm vi.
2. Hệ thống kiểm tra quyền và lưu yêu cầu có căn cứ, người xác nhận, thời điểm; chuyển QT xử lý.
3. QL theo dõi kết quả.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-03-A01 | 2 | Thiếu căn cứ/phạm vi: không chuyển yêu cầu; bổ sung. |
| UC-03-A02 | 2 | QL không có quyền tương ứng: từ chối và ghi nhận. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-04 — Quản lý tài khoản và quyền

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Quản trị viên |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-02, FR-03, FR-04 |
| Kích hoạt | QT nhận yêu cầu quyền có căn cứ hoặc cần quản lý tài khoản. |
| Tiền điều kiện | QT được cấp quyền kỹ thuật; yêu cầu QL hợp lệ khi cấp/thu hồi quyền. |
| Hậu điều kiện thành công / chờ | Tài khoản/quyền hợp lệ, lịch sử còn nguyên; QT không mặc định có quyền duyệt hoặc chi. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. QT tìm hoặc tạo tài khoản nội bộ, nhập trạng thái và gán/thu hồi vai trò đúng căn cứ.
2. Hệ thống kiểm tra dữ liệu, quyền được yêu cầu và tính hợp lệ của căn cứ.
3. Hệ thống ghi thay đổi, lưu quyền trước/sau và người thực hiện; áp quyền mới ở yêu cầu kế tiếp, thu hồi phiên khi ngừng tài khoản.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-04-A01 | 2 | Thiếu căn cứ hoặc QT tự cấp quyền nghiệp vụ: chặn. |
| UC-04-A02 | 2 | Tài khoản đã gắn chứng từ: không xóa danh tính, chỉ ngừng hoạt động. |
| UC-04-A03 | 3 | Thao tác lặp hoặc xung đột phiên bản: không ghi đúp; tải trạng thái. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-05 — Tra cứu nhật ký

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Quản lý cửa hàng, Kế toán, Quản trị viên |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-04, FR-03 |
| Kích hoạt | Cần kiểm tra thao tác nhạy cảm. |
| Tiền điều kiện | Người tra có quyền đọc loại nhật ký tương ứng. |
| Hậu điều kiện thành công / chờ | Chỉ đọc; QT chỉ xem nhật ký kỹ thuật/quyền phù hợp, KT xem tài chính liên quan. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. Chọn nguồn hoặc khoảng ngày, tác nhân, loại hành động.
2. Hệ thống lọc theo phạm vi và trả lịch sử người, thời điểm, trước/sau, lý do, tham chiếu khi có.
3. Người dùng mở chi tiết được phép để đối chiếu.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-05-A01 | 2 | Không có kết quả: hiển thị trạng thái rỗng. |
| UC-05-A02 | 2 | ID ngoài phạm vi: từ chối, không lộ chi tiết tài chính hoặc bí mật. |
| UC-05-A03 | 3 | Yêu cầu sửa/xóa: chặn. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.
