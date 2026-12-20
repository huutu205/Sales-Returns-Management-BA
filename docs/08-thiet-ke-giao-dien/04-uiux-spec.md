# UI/UX Specification — Hệ thống bán hàng và đổi trả

## 1. Nguyên tắc thiết kế

- Ngôn ngữ tiếng Việt, nhãn hành động cụ thể (“Chốt hóa đơn & giữ tồn”, không dùng “Tiếp tục” thiếu ngữ cảnh); thuật ngữ C/S/K/T/F, B/R/U/Q, N/P/H có diễn giải cạnh giá trị.
- Điều hướng nhất quán: sidebar phân nhóm giao dịch, vận hành, quản trị; topbar hiển thị vai trò, cửa hàng và ca mẫu; danh sách dẫn đến chi tiết với mã truy vết.
- Dashboard ưu tiên việc cần xử lý của người đang thao tác. Không dùng chỉ số doanh thu làm trọng tâm màn kho.
- Hành động chính có màu nhấn; trạng thái có chữ kết hợp sắc độ; lỗi gắn với lý do, không chỉ màu.
- Ưu đãi dòng, giảm hóa đơn, giá trị trả và dòng tiền phân biệt để hạn chế hiểu sai khi thu tiền/hoàn tiền.

## 2. Design system

| Thành phần | Quy ước |
|---|---|
| Nền ứng dụng | #F3F5F7 |
| Bề mặt thẻ | #FFFFFF |
| Sidebar | #172E3B |
| Màu nhấn chính | #244D5D |
| Chữ chính / phụ | #202D38 / #536574 |
| Đường phân cách | #DCE3E8 |
| Thành công | Chữ #245C48 trên #EAF4EE |
| Chờ xử lý | Chữ #76511B trên #FFF4DF |
| Lỗi / sai lệch | Chữ #9F3535 trên #FBEEEE |
| Font | Segoe UI, Arial, sans-serif; 14px thân bài, tiêu đề trang 27px |
| Layout | Thẻ, khoảng cách nhất quán, bảng dữ liệu, form hai vùng, tóm tắt giao dịch |
| Tiền, số | VND nguyên, căn phải, phân nhóm hàng nghìn theo locale vi-VN |
| Responsive | Sidebar và lưới thay đổi theo breakpoint CSS; bảng có cuộn ngang |

Dùng chữ tương phản trên màu nền, viền focus, nhãn trường, aria-label cho điều khiển số lượng và vùng thông báo aria-live. Đây là chủ đích thiết kế; chưa chứng nhận WCAG hoặc kiểm thử thiết bị thật.

## 3. Quy tắc màn hình

| Màn hình | Dữ liệu bắt buộc / trọng tâm | Điểm chặn và feedback |
|---|---|---|
| UI-01, UI-02 | Vai trò demo, danh sách công việc | Không yêu cầu mật khẩu; vai trò khác có menu khác |
| UI-03 | SKU, SL, ưu đãi, giảm hóa đơn, phương thức, tổng A | SL nguyên; tồn khả dụng; giá hợp lệ; nháp không xuất kho |
| UI-04, UI-05 | Mã, nguồn, trạng thái thu, bàn giao, vị trí ròng | Chỉ hoàn tất khi thu xác minh; chưa rõ khóa thu lại, KT đối soát |
| UI-06, UI-07 | Hóa đơn hoàn tất đã giao; SL mua/còn trả; lý do, chứng từ, phương án | Chặn vượt quyền trả; hiển thị giá trị dự kiến; chưa giữ khi tiếp nhận |
| UI-08 | Hàng nhận, đạt/hỏng, phiên bản, C/S/K/T/F, trạng thái | KHO kiểm; DT gửi; QL duyệt ngoại lệ; TN thu thêm; KHO bàn giao. Không cho bỏ qua bước |
| UI-09 | Phiên bản, lũy kế X, lý do và căn cứ | Quyết định độc lập; kiểm tra version/trạng thái |
| UI-10, UI-11 | N, P, H, số dư, lần chi, nguồn và bàn giao | Chỉ chi đủ điều kiện; chưa rõ/sai lệch giữ H; không vượt số còn lại |
| UI-12, UI-13 | SKU, giá hiện tại, B/R/U/Q, B − R, biến động | Giá hóa đơn lịch sử giữ snapshot; đề nghị/duyệt/thực thi kho tách vai trò |
| UI-14 | Hồ sơ khách tùy chọn | Không yêu cầu liên hệ thật; ẩn dữ liệu liên hệ theo rà soát mẫu |
| UI-15, UI-16 | Doanh số, giá trị trả, dòng tiền; tồn và sự việc | Kỳ ngày hợp lệ; doanh thu thuần khác dòng tiền; ghi người tiếp quản |
| UI-17, UI-18 | Căn cứ cấp quyền và nhật ký | QL xác nhận, QT áp dụng; log chỉ là dữ liệu cục bộ |

## 4. Mẫu tương tác và trạng thái

- Trống: giải thích vì sao không có dòng dữ liệu, thao tác tiếp theo khi thích hợp.
- Thành công: thông báo ngắn và cập nhật hồ sơ, số dư, trạng thái.
- Lỗi dữ liệu: hiển thị nguyên nhân trong hộp thoại hoặc thông báo; không áp dụng giao dịch lỗi vào dữ liệu nguồn.
- Xác nhận: nêu mã hồ sơ và hậu quả trước thao tác thu/chi, duyệt, hủy, bàn giao.
- Chờ và ngoại lệ: thấy tình trạng “chờ duyệt”, “chưa rõ”, “sai lệch”, “chờ bàn giao”; ưu tiên chuyển việc cho đúng bên.
- Hạn chế: trình duyệt giữ dataset mẫu, không có cơ chế truy cập cứng; hành vi cục bộ không thay thế NFR hiệu năng, bảo mật hoặc toàn vẹn phân tán.

## 5. Tiêu chí review màn hình

Reviewer có thể xác định vai trò đang dùng, nhìn ra bước tiếp theo, tự tìm mã nguồn liên kết và giải thích vì sao một nút bị chặn. Thử các tình huống tại [hướng dẫn demo](06-huong-dan-demo.md) và dùng [AC/TC gốc](../07-tieu-chi-va-nghiem-thu/) làm tiêu chuẩn nghiệm thu khi có hệ thống thật.
