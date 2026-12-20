# 01 — Tổng quan và bối cảnh dự án

| Thuộc tính | Giá trị |
|---|---|
| Mã dự án | SRM |
| Phiên bản | 0.1 |
| Ngày tài liệu | 20/12/2026 |
| Trạng thái | Dự thảo đã soát xét nội bộ, chờ xác nhận |
| Loại dự án | Personal BA Portfolio / case study giả lập |
| Đối tượng sử dụng | Cửa hàng bán lẻ, nhân viên nội bộ |

## 1. Bối cảnh doanh nghiệp giả định

Một cửa hàng bán lẻ quy mô vừa tại Việt Nam kinh doanh phụ kiện học tập, văn phòng và đồ dùng cá nhân. Cửa hàng có một điểm bán trực tiếp và một khu vực lưu hàng nội bộ. Khách hàng mua sản phẩm tại quầy, thanh toán bằng tiền mặt hoặc chuyển khoản; có thể quay lại cửa hàng đề nghị đổi hoặc trả sản phẩm.

Nhân viên hiện theo dõi bán hàng và tồn kho bằng nhiều bảng tính. Khi khách yêu cầu đổi/trả, nhân viên tra hóa đơn, kiểm tra chính sách, kiểm tra tình trạng hàng và xin ý kiến quản lý nếu phát sinh ngoại lệ. Kế toán hoặc người có trách nhiệm đối soát ghi nhận khoản tiền thực tế đã hoàn. Các mô tả này là **giả thiết phục vụ mô hình hóa AS-IS**, không phải kết quả phỏng vấn thực tế.

## 2. Vấn đề và tác động

| Mã | Vấn đề giả định | Tác động | Người chịu ảnh hưởng |
|---|---|---|---|
| P-01 | Thông tin sản phẩm, hóa đơn và tồn kho phân tán | Tra cứu chậm; khó phát hiện chênh lệch số lượng | Nhân viên bán hàng, kho |
| P-02 | Điều kiện đổi/trả được kiểm tra thủ công | Dễ chấp nhận sai điều kiện, thiếu nhất quán | Khách hàng, nhân viên đổi trả |
| P-03 | Không liên kết số lượng đã trả và khoản tiền hoàn với từng dòng hóa đơn | Có nguy cơ trả quá số lượng hoặc hoàn vượt số tiền được phép | Quản lý, kế toán |
| P-04 | Không có nhật ký phê duyệt ngoại lệ và tình trạng xử lý | Khó xác định trách nhiệm và trả lời khách | Khách hàng, quản lý |
| P-05 | Hàng trả được cập nhật tồn kho thiếu phân loại | Có nguy cơ đưa hàng lỗi trở lại tồn khả dụng | Nhân viên kho |
| P-06 | Báo cáo bán hàng chưa phản ánh đầy đủ giao dịch hoàn tất/hoàn tiền | Khó đối soát dòng tiền và doanh thu thuần | Quản lý, kế toán |

## 3. Mục tiêu và cách đo

Đây là mục tiêu đề xuất để làm cơ sở xây dựng tiêu chí nghiệm thu, **không phải số liệu đã đạt**. Trước khi triển khai thật cần đo đường cơ sở, thống nhất ngưỡng và xác nhận cách thu thập dữ liệu.

| Mã | Mục tiêu | Cách kiểm chứng trong dự án | Liên hệ |
|---|---|---|---|
| OBJ-01 | Người dùng tra cứu được hóa đơn, sản phẩm, thanh toán và lượng tồn liên quan | UAT với bộ dữ liệu mẫu, 100% ca tra cứu hợp lệ tìm đúng bản ghi | P-01 |
| OBJ-02 | Ra quyết định đổi/trả nhất quán theo chính sách đã cấu hình | Kiểm tra ca đúng hạn, quá hạn, thiếu chứng từ, số lượng không hợp lệ và ngoại lệ | P-02 |
| OBJ-03 | Kiểm soát số lượng trả và tiền hoàn, tránh ghi nhận trùng | Không ca UAT nào cho phép vượt hạn mức còn lại hoặc ghi nhận trùng | P-03 |
| OBJ-04 | Truy vết quyết định và tiến độ yêu cầu | 100% ca phê duyệt/từ chối mẫu có người xử lý, thời điểm, kết quả và lý do khi cần | P-04 |
| OBJ-05 | Phân biệt tồn kho có thể bán và hàng đang kiểm tra/không thể bán | Kiểm tra biến động kho từng tình huống trả, đổi và từ chối | P-05 |
| OBJ-06 | Đối soát được giao dịch bán, hoàn và giá trị thuần trong kỳ | So sánh báo cáo với tổng chi tiết giao dịch mẫu theo định nghĩa thống nhất | P-06 |

Mục tiêu vận hành tham khảo: giảm thời gian kiểm tra điều kiện đổi/trả. Chưa đặt tỷ lệ giảm vì chưa có dữ liệu AS-IS. Khi đo thực tế, cần lấy cùng loại yêu cầu, cùng điểm bắt đầu/kết thúc và loại trừ thời gian chờ nhận hàng.

## 4. Ví dụ nghiệp vụ xuyên suốt

Khách mua 2 bình nước, giá sau giảm là 150.000 đồng/sản phẩm, thanh toán đủ 300.000 đồng. Sau 3 ngày khách mang 1 sản phẩm và chứng từ mua hàng tới cửa hàng đề nghị trả.

- Nhân viên tra hóa đơn, đối chiếu số lượng còn được trả và điều kiện theo chính sách.
- Nhân viên kho kiểm tra sản phẩm. Nếu đủ điều kiện bán lại và yêu cầu được chấp nhận, ghi nhận nhập lại 1 sản phẩm khả dụng.
- Nhân viên có quyền ghi nhận hoàn tiền thực tế sau khi thực hiện hoặc xác minh hoàn tiền bên ngoài.
- Nếu chấp nhận và hoàn đủ giá trị của 1 sản phẩm, số tiền hoàn là 150.000 đồng theo giá thực trả phân bổ; còn tối đa 1 sản phẩm trên dòng hóa đơn đủ điều kiện xem xét tiếp.
- Báo cáo phản ánh khoản bán gốc và hoàn tiền riêng, không xóa hóa đơn gốc.

Ví dụ chỉ minh họa trả một phần không có chênh lệch giá, phí hoặc làm tròn. Các trường hợp đổi hàng, hàng lỗi, giảm giá cấp hóa đơn và thanh toán lỗi cần đặc tả trong Phase 02.

## 5. Nguyên tắc trình bày và dữ liệu

- Tài liệu, sơ đồ nghiệp vụ và giao diện sử dụng tiếng Việt; thuật ngữ tiếng Anh đặt trong ngoặc khi cần.
- Dùng màu trung tính, nền sáng, nhãn trạng thái rõ; màu không phải dấu hiệu duy nhất để phân biệt trạng thái.
- Dataset dùng dữ liệu giả lập, không chứa hóa đơn, tài khoản hoặc thông tin khách hàng thật.
- Tách yêu cầu, quy tắc, giả định, thiết kế và tiêu chí nghiệm thu; giữ mã định danh ổn định để truy vết qua các phase.
