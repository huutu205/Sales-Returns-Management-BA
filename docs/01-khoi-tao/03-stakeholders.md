# 03 — Phân tích các bên liên quan (Stakeholder Analysis)

**Phiên bản 0.1 — dự thảo.** Các vai trò đại diện cho chức năng nghiệp vụ; một người có thể đảm nhận nhiều vai trò trong cửa hàng, nhưng không được mặc nhiên bỏ qua phân tách quyền khi phê duyệt.

## 1. Danh sách stakeholder

| Mã | Stakeholder | Nhu cầu chính | Ảnh hưởng | Quan tâm |
|---|---|---|---|---|
| ST-01 | Quản lý cửa hàng / chủ cửa hàng | Nắm hiệu quả bán hàng, kiểm soát ngoại lệ, hạn chế gian lận | Cao | Cao |
| ST-02 | Nhân viên bán hàng / thu ngân | Lập hóa đơn nhanh, xem tồn, ghi nhận thanh toán, tra cứu đơn | Trung bình | Cao |
| ST-03 | Nhân viên xử lý đổi trả | Có thông tin hóa đơn, chính sách, lý do, trạng thái, kết quả | Trung bình | Cao |
| ST-04 | Nhân viên kho | Biết sản phẩm xuất/nhập, phân loại hàng trả và tồn khả dụng | Trung bình | Cao |
| ST-05 | Kế toán / nhân viên đối soát | Biết số đã thu, đã hoàn, khoản chờ, chứng từ và chênh lệch | Cao | Cao |
| ST-06 | Quản trị viên | Quản lý tài khoản, phân quyền, cấu hình truy cập | Trung bình | Trung bình |
| ST-07 | Khách hàng | Biết điều kiện đổi/trả, được giải thích lý do và nhận đúng giá trị | Thấp (quyết định hệ thống) | Cao |

## 2. Quyền nghiệp vụ dự kiến

Ký hiệu: **T** thực hiện; **D** phê duyệt/ra quyết định; **X** xem hoặc đối chiếu trong phạm vi; **—** không thuộc quyền mặc định. Đây chưa phải ma trận phân quyền SRS.

| Nghiệp vụ | Quản lý | Bán hàng | Đổi trả | Kho | Kế toán | Quản trị |
|---|---|---|---|---|---|---|
| Lập và hoàn tất hóa đơn | X | T | X | X | X | — |
| Tạo yêu cầu đổi/trả | X | — | T | X | X | — |
| Kiểm tra chất lượng hàng trả | X | — | X | T | — | — |
| Xử lý yêu cầu thông thường đủ điều kiện | X | — | T | T (nhận hàng) | X | — |
| Phê duyệt/từ chối ngoại lệ | D | — | — | — | X | — |
| Ghi nhận giao dịch hoàn thực tế | X | — | X | — | T | — |
| Điều chỉnh kho có lý do | D | — | — | T | X | — |
| Xem báo cáo nghiệp vụ theo phạm vi | X | X (bán hàng của mình) | X (đổi trả) | X (kho) | X (đối soát) | — |
| Quản lý tài khoản và quyền | X (đề nghị thay đổi) | — | — | — | — | T |

Đề xuất không tự phê duyệt ngoại lệ do chính mình khởi tạo. Vai trò quản trị kỹ thuật không mặc định có quyền duyệt/hoàn tiền. Khách hàng không đăng nhập vào hệ thống nội bộ; giao tiếp qua nhân viên.

## 3. Trách nhiệm và tham gia xác nhận yêu cầu

| Nhóm quyết định | Người quyết định giả định | Người cần tham vấn | Bằng chứng xác nhận mong muốn |
|---|---|---|---|
| Mục tiêu, phạm vi, chi phí và ưu tiên | ST-01 | ST-02, ST-03, ST-04, ST-05 | Biên bản thống nhất phạm vi |
| Chính sách đổi/trả và ngoại lệ | ST-01 | ST-03, ST-04, ST-05, ST-07 | Danh mục quy tắc và ví dụ biên |
| Quy trình thanh toán, hoàn và đối soát | ST-05, ST-01 (chốt chính sách) | ST-02, ST-03 | Mẫu giao dịch và cách tính được thống nhất |
| Quy trình kho và phân loại hàng | ST-04, ST-01 (chốt chính sách) | ST-03 | Điều kiện nhập lại, lý do loại trừ |
| Quyền truy cập và lưu vết | ST-01 | ST-06, ST-05 | Ma trận quyền và nhật ký yêu cầu |
| Nghiệm thu luồng trọng tâm | ST-01 | ST-02–ST-05, ST-07 (phản hồi quy trình giao tiếp) | Kịch bản UAT và kết quả |

## 4. Kế hoạch khai thác yêu cầu mô phỏng

- Quản lý: xác định vấn đề ưu tiên, mục tiêu, hạn mức phê duyệt và trường hợp ngoại lệ.
- Bán hàng: quan sát/mô phỏng lập hóa đơn, hủy đơn, thanh toán lỗi và tra cứu.
- Đổi trả + kho: tổ chức mô phỏng tình huống trả một phần, quá hạn, thiếu hàng đổi, hàng hỏng.
- Kế toán: đối chiếu ví dụ giảm giá, hoàn một phần, hoàn chênh lệch, sai lệch hoặc hoàn thất bại.
- Khách hàng: thu thập kỳ vọng về điều kiện, chứng từ, thông báo kết quả; không giả định khách hàng có tài khoản.
- Quản trị: xác định vai trò, yêu cầu bảo mật và truy vết.

Chưa có cuộc phỏng vấn hay biên bản thật. Phase 02 sẽ dùng câu trả lời mô phỏng do người thực hiện case study xác nhận, ghi rõ nguồn giả định.
