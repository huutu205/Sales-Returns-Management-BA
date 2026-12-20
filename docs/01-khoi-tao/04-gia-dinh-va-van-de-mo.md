# 04 — Giả định, câu hỏi mở và rủi ro

**Phiên bản 0.1 — chờ xác nhận.** Đây là sổ theo dõi quyết định sơ bộ. Không có chính sách nào được gán cho doanh nghiệp thật.

## 1. Giả định làm việc

| Mã | Giả định đề xuất | Nguồn | Trạng thái |
|---|---|---|---|
| A-01 | Một điểm bán, một khu vực kho; bán trực tiếp tại quầy | Giới hạn MVP do BA đề xuất | Chờ xác nhận |
| A-02 | Tiền mặt hoặc chuyển khoản; hệ thống chỉ ghi nhận giao dịch sau khi xác minh | Giới hạn tích hợp do BA đề xuất | Chờ xác nhận |
| A-03 | Thời hạn đổi/trả thông thường là 7 ngày tính từ giao dịch bán hoàn tất; chi tiết biên thời hạn cần xác định | Chính sách minh họa | Chờ xác nhận |
| A-04 | Có thể trả một phần hoặc toàn bộ trên hóa đơn đã hoàn tất; tính theo số lượng và giá trị thực trả còn lại | Giả định nghiệp vụ | Chờ xác nhận |
| A-05 | Ngoại lệ chính sách hoặc khoản hoàn trên 2.000.000 đồng cần cấp quản lý xem xét; không cho vượt lượng mua/giá trị còn được hoàn | Hạn mức minh họa | Chờ xác nhận |
| A-06 | Hàng đủ điều kiện bán lại mới tăng tồn khả dụng; hàng lỗi/chờ kiểm tra được theo dõi riêng | Giả định nghiệp vụ | Chờ xác nhận |
| A-07 | Đổi sản phẩm được ghi nhận liên kết hàng trả với hàng thay thế, tính chênh lệch giá và kiểm soát tồn | Giả định nghiệp vụ | Chờ xác nhận |
| A-08 | Giao diện chỉ cho nhân viên; mọi dữ liệu mẫu là giả lập | Yêu cầu tiếng Việt, phạm vi đề xuất | Chờ xác nhận |

Các kiểm soát số lượng và giá trị còn lại không phải ngoại lệ có thể bỏ qua chỉ vì quản lý phê duyệt. Điều chỉnh chứng từ hoặc tranh chấp không được xử lý bằng cách vượt hạn mức trên giao dịch cũ.

## 2. Danh sách câu hỏi cần giải quyết trước/sau BRD

| Mã | Câu hỏi cần khai thác | Stakeholder giả định | Phụ thuộc | Ưu tiên |
|---|---|---|---|---|
| Q-01 | 7 ngày tính theo ngày lịch hay 168 giờ? Đồng hồ/múi giờ và thời điểm tiếp nhận/nhận hàng dùng thế nào? | ST-01, ST-03 | A-03 | Cao |
| Q-02 | Nhóm sản phẩm nào không đổi/trả theo chính sách thông thường? Hàng lỗi, thiếu bao bì, thiếu chứng từ xử lý ra sao? | ST-01, ST-03, ST-04 | A-03, A-06 | Cao |
| Q-03 | Giảm giá cấp hóa đơn được phân bổ và làm tròn ra sao khi trả từng phần hoặc liên tiếp? | ST-01, ST-05 | A-04 | Cao |
| Q-04 | Hạn mức 2 triệu dùng cho từng yêu cầu hay lũy kế? Trường hợp đúng ngưỡng và người tạo cũng có quyền duyệt xử lý thế nào? | ST-01, ST-05 | A-05 | Cao |
| Q-05 | Khi đổi, lấy giá hàng thay thế theo thời điểm nào? Nếu hết tồn, khách chọn trả hay chờ? | ST-02, ST-03, ST-04 | A-07 | Cao |
| Q-06 | Khi hoàn tiền bị lỗi, chưa xác nhận kết quả hoặc chênh lệch đối soát, ai được xử lý; làm sao tránh hoàn trùng? | ST-05, ST-01 | A-02, A-04 | Cao |
| Q-07 | Có bắt buộc hoàn theo phương thức thanh toán gốc không? Bằng chứng xác minh tiền đã hoàn là gì? | ST-05 | A-02 | Cao |
| Q-08 | Kho cập nhật ở thời điểm nào nếu yêu cầu bị từ chối, hàng đang giữ, hoặc hoàn tiền chưa xong? | ST-04, ST-03 | A-06 | Cao |
| Q-09 | Đơn hàng chưa hoàn tất bị hủy khi đã thu tiền hoặc chưa xuất hàng xử lý thế nào? | ST-02, ST-05 | A-02 | Cao |
| Q-10 | Báo cáo doanh thu thuần, dòng tiền và khoản chờ hoàn được xác định theo thời điểm nào? Phân biệt thu tiền và ghi nhận bán hàng ra sao? | ST-05, ST-01 | OBJ-06 | Cao |
| Q-11 | Thông tin khách hàng tối thiểu, thời hạn giữ dữ liệu và quyền xem cần giới hạn như thế nào? | ST-01, ST-06 | SC-04 | Trung bình |
| Q-12 | Đổi trả nhiều lần, đồng thời nhiều nhân viên tạo yêu cầu trên một dòng hóa đơn cần khóa/giữ hạn mức ra sao? | ST-03, ST-05, ST-06 | A-04 | Cao |

## 3. Rủi ro và biện pháp

| Mã | Rủi ro | Ảnh hưởng | Biện pháp đề xuất |
|---|---|---|---|
| R-01 | Phạm vi tăng sang e-commerce, ERP | Cao | Giữ ranh giới MVP; ghi nhận và đánh giá thay đổi trước khi chấp nhận |
| R-02 | Chính sách giả lập bị hiểu là chính sách thực tế | Cao | Gắn nhãn giả định, lưu quyết định và nguồn xác nhận; không tuyên bố khảo sát thật |
| R-03 | Trả quá số lượng, hoàn trùng hoặc vượt số thực trả | Cao | Đặc tả hạn mức, giao dịch đồng thời, tham chiếu giao dịch, UAT trường hợp biên |
| R-04 | Hàng lỗi được ghi vào tồn bán được | Cao | Trạng thái phân loại hàng, phân quyền cập nhật, đối chiếu sổ kho |
| R-05 | Nhân viên tự duyệt hoặc ghi nhận hoàn chưa thực hiện | Cao | Phân tách vai trò, xác minh chứng từ, lưu nhật ký, kiểm tra tình huống gian lận |
| R-06 | Chỉ tập trung số lượng sơ đồ, thiếu truy vết yêu cầu | Trung bình | Duy trì ID P/OBJ/SC/BR/FR/US/TC, đối chiếu từ vấn đề tới kiểm thử |
| R-07 | Dữ liệu mẫu chứa thông tin cá nhân thật khi đưa lên GitHub | Cao | Chỉ dùng dữ liệu giả lập, kiểm tra trước khi commit |

## 4. Nhật ký quyết định

| Mã | Quyết định sơ bộ | Lý do | Trạng thái |
|---|---|---|---|
| DEC-01 | Nội bộ một điểm bán, không xây website người mua | Thu hẹp phạm vi để phân tích sâu đổi/trả | Đề xuất |
| DEC-02 | Tách xử lý hàng trả, phê duyệt và ghi nhận hoàn tiền | Giảm rủi ro kho/tiền và tăng khả năng truy vết | Đề xuất |
| DEC-03 | Giữ hóa đơn gốc, liên kết giao dịch điều chỉnh/đổi/trả | Bảo toàn lịch sử và hỗ trợ đối soát | Đề xuất |
| DEC-04 | Sử dụng tiếng Việt, màu sắc tiết chế và Git theo phase | Yêu cầu người thực hiện dự án | Đã nhận yêu cầu |
