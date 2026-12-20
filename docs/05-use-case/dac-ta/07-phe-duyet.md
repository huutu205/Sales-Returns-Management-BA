# Đặc tả Use Case — Phê duyệt ngoại lệ và hủy có tiền

**Phiên bản 0.5 · SC-07 / SC-08.** [Sơ đồ nhóm](../preview/07-phe-duyet.svg) · [Nguồn PlantUML](../plantuml/07-phe-duyet.puml) · [Quy ước chung](../01-tong-quat.md)

## UC-36 — Duyệt ngoại lệ đổi/trả

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Quản lý cửa hàng |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-29, FR-30, FR-03, FR-04, FR-31 |
| Kích hoạt | Có yêu cầu F>0 vượt ngưỡng lũy kế hoặc ngoại lệ chính sách. |
| Tiền điều kiện | Hồ sơ chờ duyệt đúng phiên bản; QL khác người gửi; điều kiện cứng đạt. |
| Hậu điều kiện thành công / chờ | Quyết định gắn phiên bản, người và lý do; không tự chấp nhận hàng hoặc chi tiền. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. QL xem nguồn, kiểm tra hàng, bằng chứng, lý do, F/X và phiên bản.
2. QL chọn duyệt hoặc từ chối, ghi lý do.
3. Hệ thống kiểm quyền độc lập và điều kiện cứng, lưu quyết định; nếu duyệt chuyển đủ điều kiện, nếu từ chối chuyển xử lý UC-29.
4. Khi X vượt ngưỡng hoặc phiên bản thay đổi, hệ thống đánh giá lại các hồ sơ F>0 còn mở trước thực hiện.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-36-A01 | 1 | X=2.000.000 không duyệt chỉ vì tiền; X>2.000.000 và F>0 cần duyệt; F=0 chỉ duyệt khi ngoại lệ. |
| UC-36-A02 | 3 | Tự duyệt hoặc nguồn/giá trị sai: chặn, không cho ghi đè; thiếu QL độc lập tiếp tục chờ. |
| UC-36-A03 | 4 | Duyệt cũ hết hiệu lực sau sửa; giao dịch đã chấp nhận không bị hồi tố. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-37 — Duyệt hoàn do hủy có tiền

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Quản lý cửa hàng |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-20, FR-33, FR-38, FR-03, FR-04, FR-44 |
| Kích hoạt | Có hóa đơn bán/đổi chưa thực hiện, quyết định hủy và thực thu đã xác minh. |
| Tiền điều kiện | Nguồn chưa hoàn tất/chấp nhận, xác minh thực thu; QL độc lập với người gửi; đã quyết định không tiếp tục. |
| Hậu điều kiện thành công / chờ | Nguồn chờ hoàn do hủy, không ghi doanh số/C; quyền chi thuộc KT. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. QL tra nguồn hủy, chứng từ tiền thực thu và lý do, tình trạng giải phóng giữ chỗ/bàn giao.
2. QL xác nhận duyệt hoàn toàn bộ khoản thực thu, lưu lý do.
3. Hệ thống kiểm quyền, tính hợp lệ, ghi quyết định và tạo nghĩa vụ duy nhất N=thực thu, phương thức gốc, P=H=0; chuyển chờ hoàn.
4. QL theo dõi tiến độ; hệ thống chỉ đóng hủy theo FR-44.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-37-A01 | 1 | Thu chưa rõ: quay UC-22, không tạo nghĩa vụ. |
| UC-37-A02 | 2 | Thiếu căn cứ, từ chối hoặc thiếu người duyệt độc lập: giữ chờ xử lý/đối soát, không quay bán từ giữ đã giải phóng. |
| UC-37-A03 | 3 | Duyệt lặp không tạo nghĩa vụ thứ hai; thực thu 550.000 thì N=550.000. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.
