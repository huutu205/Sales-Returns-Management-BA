# Nhật ký rà soát và kiểm soát thay đổi — Phase 09

Các vấn đề dưới đây được phát hiện khi đối chiếu mã nguồn tài liệu và prototype. Kết quả “đã sửa” chỉ áp dụng cho thiết kế hoặc model minh họa tương ứng. Không sửa FR/UC/BR để hợp thức hóa phần chưa làm.

| ID | Phát hiện | Tác động | Xử lý và kiểm tra lại |
|---|---|---|---|
| R09-01 | RTM Phase 07 phủ 48/48 FR, nhưng 10 trong 161 cặp UC–FR không có AC trực tiếp trong story tương ứng | Có thể bỏ sót điều kiện nghiệm thu khi sửa, hủy, tạo/đóng nghĩa vụ | Thêm 6 AC/TC; đồng bộ story JSON, file Markdown, test CSV, RTM, mẫu chưa chạy, UI RTM; validator yêu cầu đúng 161 cặp |
| R09-02 | Sửa chỉ SKU thay thế có thể đổi vị trí đã giữ, vì code chọn lại vị trí tự do nhỏ nhất. Fixture E-01: trước sửa vị trí 2 = 86.999; vị trí 1 vừa được giải phóng; sau sửa cũ chuyển C=87.000 | Sai 1 đồng, thay đổi cam kết giá trị trả dù khách không đổi dòng/lượng | Bảo toàn vị trí đã giữ khi chỉ sửa phương án thay thế, kiểm tra bất biến vị trí/C/K/T/F, đánh giá lại version. P18 PASS (FR-24/28, BR-17/18) |
| R09-03 | Giao dịch mới hoàn tất không cập nhật ngày giao dịch gần nhất của khách mẫu | Khách vừa mua/trả vẫn có thể bị đưa vào nhóm không giao dịch 12 tháng | Cập nhật ngày ở hoàn tất bán và chấp nhận đổi/trả, không cập nhật khi chỉ giữ/chưa hoàn tất; P19 PASS (FR-12/BR-06) |
| R09-04 | Lý do hủy do người dùng nhập không đi vào chi tiết nhật ký quyết định hủy / đối soát thu lệch | Mất căn cứ thao tác nhạy cảm | Lưu lý do vào audit, giữ nguồn và vai trò. P20 PASS với bán, đổi/trả và thu lệch (FR-04/17/20/31/33). Nhật ký vẫn là local demo, chưa đủ trước/sau cho mọi thao tác |
| R09-05 | Đổi hàng chưa chọn SKU thay thế hoặc giảm giá không hợp lệ có thể vẫn hiển thị S=0 và F=C trong tóm tắt dự kiến | Dễ đọc nhầm thành trả hàng được hoàn toàn bộ | Hiển thị dấu “—” cho các giá trị phụ thuộc S, giải thích lỗi, khóa Lưu; xác nhận template báo giảm giá vượt giá trị và nút disabled. Chưa thử click browser |
| R09-06 | Cần bằng chứng boundary rõ khi sửa khiến X từ đúng 2 triệu sang lớn hơn | Rủi ro bỏ qua duyệt khi revision mới vượt ngưỡng | Thêm AC-27.05 và P21; F=X=2.000.000 không cần duyệt do tiền, sửa thành 2.100.000 chuyển chờ duyệt; chặn chấp nhận |
| R09-07 | README trước đây dài như mục lục tài liệu, khó chọn điểm bắt đầu | Nhà tuyển dụng không thấy giá trị trong vài giây đầu | README mới dẫn vào demo, ví dụ nghiệp vụ, tài liệu trọng tâm, giới hạn; bảo toàn mục lục chi tiết tại docs/README.md |

## Bổ sung AC/TC: từ 124 lên 130

| Bổ sung | Cặp UC–FR được làm rõ | Kiểm chứng thiết kế |
|---|---|---|
| AC-27.04 / TC-27.04 | UC-27 × FR-23,24,25,26 | Giữ vị trí đã khóa khi sửa hàng thay thế, tính C/K/T/F và đánh giá lại |
| AC-27.05 / TC-27.05 | UC-27 × FR-29 | Biên X=2.000.000 → 2.100.000 khi sửa |
| AC-28.04 / TC-28.04 | UC-28 × FR-23,25,28 | Xử lý include: chặn SKU mới ngừng bán, không ghi sửa dở dang; duyệt lại ngoài hạn |
| AC-29.04 / TC-29.04 | UC-29 × FR-28 | Không sửa khi thu T chưa rõ, hủy đúng và không tái sử dụng revision |
| AC-39.05 / TC-39.05 | UC-39 × FR-38 | Chỉ chuẩn bị chi trên nghĩa vụ hợp lệ đã có; không tự sinh N mới |
| AC-41.03 / TC-41.03 | UC-41 × FR-44 | Xác minh lần chi cuối đóng đúng nguồn, không cộng trùng |

Tất cả 6 AC/TC là tiêu chí bổ sung, trạng thái “Chưa chạy”. 15 kịch bản UAT và 45 bước gốc không đổi; test bổ sung không mặc định có bước UAT riêng. 48 FR, 15 NFR, 46 UC và 46 US không đổi. Cặp UC–FR là liên kết nhiều-nhiều, không phải 161 yêu cầu chức năng.

### Quyết định làm rõ

Sửa **chỉ hàng thay thế** không đồng nghĩa hủy và gửi lại quyền trả: vị trí và C đã giữ phải giữ nguyên, giá trị S và chênh lệch được tính lại; revision và quyết định duyệt được đánh giá mới. Sửa dòng/lượng hàng trả trong MVP vẫn là nghiệp vụ FR-28 cần thực hiện theo thiết kế nhất quán. Prototype hiện chưa bao phủ mọi trường sửa. Quy tắc bổ sung làm rõ cách biểu diễn BR-16/17/18, không thay đổi chính sách.

## Các điểm mở có chủ đích (không đánh dấu đã sửa)

| Mức ưu tiên đề xuất | Khoảng trống | Công việc tiếp theo nếu xây MVP |
|---|---|---|
| Cao | Xác thực, phân quyền người/đối tượng/ca thực; độc lập người duyệt; ngăn truy cập dữ liệu ngoài phạm vi | Backend RBAC, danh tính thực, test lạm dụng quyền và dữ liệu |
| Cao | Giao dịch DB, idempotency thật, race-condition nhiều phiên; đối soát tiền theo bằng chứng và timestamp thật | Database constraints/transaction; thực thi NT-02/03/04 và toàn bộ ca tiền |
| Cao | Chính sách lịch sử, thời hạn chính xác tới giờ, nhận/giao từng phần, xử lý sai nguồn/chênh lệch ngoài MVP | Khảo sát và làm rõ stakeholder, hoàn thiện luồng theo trạng thái, bổ sung TC/UAT |
| Trung bình | Báo cáo kỳ/tuổi xử lý, sự việc mở–đóng đầy đủ, quản trị danh mục/tài khoản | Hoàn thiện UI và rule, kiểm tra thực tế bằng dữ liệu đa ca |
| Trung bình | Bố cục desktop/mobile/keyboard, khả năng truy cập, browser thực và link Pages | Chạy checklist thủ công; xuất bản và mở thử link không đăng nhập |
| Cao trước triển khai | 145 TC/NT và 15 UAT chưa chạy | Có MVP, bộ dữ liệu, reviewer và biên bản có evidence; không ký giả |

Các điểm này không ngăn việc chia sẻ *case study*; chúng ngăn kết luận hệ thống đã nghiệm thu hoặc sẵn sàng vận hành.
