# 02 — Phạm vi nghiệp vụ (Scope)

**Phiên bản 0.1 — dự thảo.** MVP là công cụ nội bộ cho một cửa hàng, không phải sàn thương mại điện tử hay ERP hoàn chỉnh.

## 1. Phạm vi trong MVP

| Mã | Phân hệ | Nghiệp vụ chính | Mục tiêu |
|---|---|---|---|
| SC-01 | Tài khoản và phân quyền | Đăng nhập nội bộ; tài khoản nhân viên; quyền theo vai trò | OBJ-03, OBJ-04 |
| SC-02 | Sản phẩm | Tra cứu, mã SKU, tên, giá bán, nhóm sản phẩm, trạng thái kinh doanh | OBJ-01 |
| SC-03 | Tồn kho | Nhập tồn đầu kỳ/nhập hàng đơn giản, tra cứu tồn khả dụng, điều chỉnh có lý do, ghi nhận biến động bán và hàng trả | OBJ-01, OBJ-05 |
| SC-04 | Khách hàng | Ghi nhận khách lẻ hoặc thông tin tối thiểu của khách; tra cứu lịch sử theo quyền | OBJ-01, OBJ-04 |
| SC-05 | Bán hàng và hóa đơn | Chọn sản phẩm, số lượng, giảm giá theo quyền; ghi nhận thanh toán, hoàn tất bán hàng, hủy giao dịch chưa hoàn tất, tra cứu hóa đơn | OBJ-01, OBJ-03, OBJ-06 |
| SC-06 | Đổi/trả hàng | Tra cứu hóa đơn gốc, chọn dòng và số lượng, lý do, kiểm tra điều kiện, kiểm tra chất lượng hàng, trả một phần hoặc toàn bộ, đổi sản phẩm | OBJ-02, OBJ-03, OBJ-05 |
| SC-07 | Phê duyệt | Chuyển ngoại lệ cho quản lý, phê duyệt/từ chối, lưu lý do và lịch sử | OBJ-02, OBJ-03, OBJ-04 |
| SC-08 | Hoàn tiền và đối soát | Tính số tiền dự kiến, ghi nhận số tiền thực hoàn theo giao dịch, tham chiếu chứng từ và trạng thái, đối soát lỗi/chênh lệch | OBJ-03, OBJ-04, OBJ-06 |
| SC-09 | Báo cáo | Doanh số, số tiền hoàn, doanh thu thuần theo định nghĩa nghiệp vụ, số lượng yêu cầu đổi/trả, tồn kho | OBJ-04, OBJ-05, OBJ-06 |

**Ưu tiên phân tích sâu:** SC-05 đến SC-08. Các phân hệ còn lại là năng lực hỗ trợ.

## 2. Phạm vi ngoài MVP

| Ngoài phạm vi | Lý do |
|---|---|
| Website mua hàng, đăng ký tài khoản khách, vận chuyển, đổi trả qua bưu điện | Chưa cần mở rộng kênh bán; khách giao dịch tại quầy |
| Nhiều chi nhánh, điều chuyển liên chi nhánh | Phức tạp hóa tồn kho và chính sách đổi trả |
| Quản lý mua hàng từ nhà cung cấp, công nợ nhà cung cấp | Không phải vấn đề trọng tâm; chỉ ghi nhận nhập tồn đơn giản |
| Tích hợp cổng thanh toán, ngân hàng, dịch vụ hóa đơn điện tử, hệ thống kế toán | Prototype mô phỏng ghi nhận giao dịch và đối soát, không chuyển tiền thật hoặc phát hành chứng từ pháp lý |
| Marketing, tích điểm, voucher phức tạp, quản lý nhân sự | Không trực tiếp phục vụ mục tiêu trọng tâm |
| Đổi/trả không có chứng từ gốc theo cơ chế tự động | Xử lý như vấn đề mở; không giả định quyền bỏ qua kiểm soát |
| Báo cáo thuế, lợi nhuận kế toán và giá vốn phức tạp | Cần yêu cầu kế toán riêng |

## 3. Ranh giới hệ thống

- **Bên trong:** giao diện nội bộ, dữ liệu SKU, tồn kho, hóa đơn, dòng hàng, thanh toán, yêu cầu đổi/trả, phê duyệt, ghi nhận hoàn tiền, nhật ký và báo cáo nghiệp vụ.
- **Bên ngoài:** khách hàng, việc giao nhận hàng vật lý, ngân hàng/chuyển khoản, việc trao hoặc nhận tiền mặt; các hành động ngoài hệ thống được xác minh và ghi nhận, không coi nút bấm trên prototype là xác nhận tiền đã di chuyển.
- **Khách hàng** là stakeholder và người khởi tạo nhu cầu tại quầy, không có tài khoản hay giao diện khách hàng trong phạm vi MVP. Nhân viên nhập yêu cầu thay khách.

## 4. Luồng nghiệp vụ cấp cao (dự kiến)

1. Bán hàng: nhân viên chọn SKU → kiểm tra tồn/giá → tạo hóa đơn → xác minh và ghi nhận khoản thanh toán → hoàn tất giao dịch và ghi nhận biến động kho.
2. Trả hàng: tiếp nhận → kiểm tra hóa đơn, thời hạn, số lượng → kiểm tra chất lượng → phê duyệt nếu thuộc ngoại lệ → nhận hàng hợp lệ → ghi nhận hoàn tiền hoặc xử lý lỗi → thông báo kết quả, cập nhật báo cáo.
3. Đổi hàng: kiểm tra như trả hàng → xác định sản phẩm thay thế và khả năng cung ứng → tính chênh lệch giữa giá trị được ghi nhận trả và sản phẩm thay thế → thu thêm/hoàn chênh lệch nếu cần → hoàn tất, ghi nhận đúng hai chiều biến động kho.
4. Đối soát: đối chiếu thanh toán, khoản hoàn thực tế, giao dịch đổi và lịch sử kho → ghi nhận chênh lệch cần xử lý theo quyền.

Các bước trên là mô tả cấp cao, chưa thay BPMN và đặc tả chi tiết. Phase 02–03 sẽ xác định trình tự cập nhật dữ liệu, giao dịch chưa hoàn tất, phân loại hàng, lỗi thanh toán và phương án xử lý ngoại lệ.

## 5. Quy ước giao diện prototype

| Thành phần | Định hướng |
|---|---|
| Menu | Tổng quan, Bán hàng, Hóa đơn, Sản phẩm, Tồn kho, Khách hàng, Đổi trả, Hoàn tiền, Báo cáo, Tài khoản |
| Bố cục | Thanh điều hướng cố định, nội dung bảng và biểu mẫu rõ, luồng tác vụ có trạng thái |
| Màu | Xanh navy #213C59, xanh chính #4776A6, nền #F3F6FA, chữ #273444, trắng #FFFFFF |
| Ngôn ngữ | Tiếng Việt; tiền tệ VND; ngày giờ và trạng thái nhất quán |
| Nguyên tắc | Ưu tiên thao tác thực sự cần thiết; xác nhận thao tác ảnh hưởng tiền/kho, thông báo lỗi rõ; dữ liệu mẫu gắn nhãn minh họa |

Chưa có màn hình hay ứng dụng đã được xây dựng tại Phase 01.
