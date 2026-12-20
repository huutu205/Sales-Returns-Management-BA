# Nhật ký quyết định và truy vết

Phiên bản 0.2. Các quyết định dưới đây là baseline dùng để xây dựng case study, không phải biên bản phỏng vấn hoặc sự chấp thuận của khách hàng/doanh nghiệp thực tế. Khi thay đổi, ghi lý do, phiên bản hiệu lực và phân tích ảnh hưởng tới BRD, BPMN, SRS, Use Case, dữ liệu, prototype và UAT.

## 1. Xử lý câu hỏi mở từ Phase 01

| Mã câu hỏi | Quyết định baseline mô phỏng | Quy tắc / tài liệu |
|---|---|---|
| Q-01 | Ngày hoàn tất là ngày 0, hạn thông thường đến hết D+7 theo Asia/Ho_Chi_Minh; tiếp nhận hàng tại quầy và ghi thời điểm; xử lý sau hạn không làm mất quyền yêu cầu đã đúng hạn. | BR-14, DT-01 |
| Q-02 | Chuyển quản lý nếu hàng mở/dùng, thiếu phụ kiện, nhóm hạn chế, nghi lỗi hoặc mất chứng từ giấy nhưng xác minh được hóa đơn. Không tìm được hóa đơn/SKU thì chặn. Hàng lỗi đã nhận không tăng tồn bán được. | BR-13, BR-15, BR-20, DT-01 |
| Q-03 | Phân bổ giảm giá cấp hóa đơn theo trị giá dòng đã giảm, làm tròn bằng phần dư lớn nhất; phân bổ từng đơn vị và giữ cố định. | BR-07, BR-17, E-01 |
| Q-04 | Cần duyệt nếu F > 0 và tổng mức hoàn đã chấp nhận/đang giữ trên cùng hóa đơn kể cả yêu cầu hiện tại lớn hơn 2 triệu; bằng ngưỡng không kích hoạt do tiền. Ngoại lệ vẫn cần duyệt độc lập. | BR-02, BR-26, DT-02 |
| Q-05 | Chốt giá thay thế khi gửi; giữ chỗ. Nếu thiếu hàng, không thực hiện đổi, khách chọn SKU khác hoặc chuyển trả trước khi chấp nhận. Hóa đơn đổi được trả tiếp theo chính sách và hạn mới. | BR-21–BR-24, DT-03 |
| Q-06 | Kế toán ghi nghĩa vụ cố định, ID từng lần chi; giữ khoản chưa rõ, không thử lại đến khi có bằng chứng chắc chắn chưa chi; sai lệch chuyển đối soát. | BR-29–BR-33, DT-06, E-04 |
| Q-07 | Hoàn theo phương thức gốc; chuỗi đổi kế thừa phương thức, khoản thu thêm cùng phương thức gốc. Cần xác nhận chi tiền mặt hoặc chứng từ chuyển khoản được đối chiếu; không đổi phương thức tự động. | BR-30 |
| Q-08 | Hàng đang giữ trước chấp nhận không tăng tồn. Khi chấp nhận, phân loại và cập nhật tồn một lần; khi từ chối trước chấp nhận trả vật lý cho khách. Lỗi hoàn không đảo kho. | BR-04, BR-19–BR-20, DT-04, E-07 |
| Q-09 | Hủy trước hoàn tất; nếu chưa rõ thu thì đối soát, có tiền thu thì quản lý duyệt khoản hoàn toàn bộ tiền thực thu, đóng hủy sau đối soát đủ; không ghi doanh số/trả hàng. | BR-11–BR-12, BR-28, DT-05, E-05 |
| Q-10 | Doanh thu thuần nghiệp vụ = doanh số hoàn tất trừ giá trị trả C của kỳ; dòng tiền thuần = thu thực tế trừ chi thực tế; dư nghĩa vụ hoàn tính tại thời điểm chốt. | BR-35–BR-37, E-06 |
| Q-11 | Hồ sơ khách là tùy chọn, tối thiểu tên hiển thị và liên hệ cần thiết; phân quyền xem, đề xuất rà soát thông tin liên hệ sau 12 tháng không giao dịch. Không có dữ liệu thật; thời hạn lưu trữ thực tế chưa xác nhận. | BR-01, BR-06, BR-34 |
| Q-12 | Giữ hạn mức số lượng/vị trí giá trị ở lúc gửi, kiểm tra nhất quán ngay trước thực hiện; giải phóng khi hủy/từ chối trước chấp nhận; tiêu thụ một lần nếu chấp nhận. | BR-16–BR-20, BR-26, BR-31 |

## 2. Quyết định bổ sung và phạm vi ngoại lệ

| Mã | Quyết định | Lý do / ảnh hưởng | Trạng thái |
|---|---|---|---|
| DEC-05 | Giữ MVP một điểm bán, khách giao dịch tại quầy; không kết nối ngân hàng thật. | Thu hẹp tác nhân, dữ liệu và ranh giới quy trình. | Baseline mô phỏng |
| DEC-06 | Hạn ngày lịch D+7 và quản lý duyệt ngoại lệ; tách kiểm soát cứng khỏi chính sách. | Tránh mơ hồ thời gian và quyền bỏ qua hạn mức. | Baseline mô phỏng |
| DEC-07 | Dùng giá trị phân bổ từng đơn vị; giữ chỗ và tiêu thụ hạn mức theo từng yêu cầu. | Chặn trả vượt lượng, chênh lệch làm tròn và yêu cầu đồng thời. | Baseline mô phỏng |
| DEC-08 | Tách giá trị hàng trả, tín dụng đổi, tiền thu/hoàn; tạo hóa đơn đổi mới. | Bảo toàn giá trị khi đổi đắt/rẻ hơn và đổi lần tiếp theo. | Baseline mô phỏng |
| DEC-09 | Kiểm soát lũy kế F trên từng hóa đơn, có tính yêu cầu đang giữ; tự duyệt bị cấm. | Giảm chia nhỏ yêu cầu để né ngưỡng. | Baseline mô phỏng |
| DEC-10 | Tách hàng đang giữ, hàng bán được, hàng không bán được, giữ chỗ. | Không ghi nhận hàng chưa chấp nhận hoặc hàng lỗi là tồn khả dụng. | Baseline mô phỏng |
| DEC-11 | Tách chấp nhận hàng khỏi xác minh thực hoàn; mỗi lần chi có tham chiếu duy nhất. | Cho phép đối soát bất định mà không đảo kho hoặc hoàn trùng. | Baseline mô phỏng |
| DEC-12 | Hủy trước hoàn tất có tiền thu luôn cần quản lý duyệt; thu/chi hủy không là doanh số/trả hàng. | Bảo vệ tiền đã thu và không nhầm báo cáo. | Baseline mô phỏng |
| DEC-13 | Báo cáo chỉ số vận hành, không đồng nhất doanh thu với dòng tiền. | Tách thời điểm ghi nhận và nghĩa vụ. | Baseline mô phỏng |
| DEC-14 | Mọi thông tin mô phỏng, tiếng Việt, màu trung tính; quản trị kỹ thuật không duyệt tiền. | Portfolio an toàn, nhất quán với Phase 01. | Yêu cầu dự án + baseline mô phỏng |

Ngoài MVP: (1) tranh chấp không xác minh được nguồn hóa đơn, (2) thu hồi khoản chi sai hoặc chỉnh giao dịch đã chấp nhận, (3) hoàn khác phương thức, thanh toán nhiều phương thức và kết nối ngân hàng thật, (4) quy định pháp luật/thuế và lưu trữ chứng từ thực tế. Các trường hợp này phải có đường chuyển đối soát hoặc từ chối rõ, không được xây “nút ghi đè” để bỏ kiểm soát. Có thể quản lý danh sách sự việc mở, chưa khẳng định đã giải quyết nghiệp vụ ngoài MVP.

## 3. Ma trận truy vết cấp nghiệp vụ

P → OBJ/SC → BRQ → BR → bảng quyết định/ví dụ. Đây là ma trận nghiệp vụ trước RTM chi tiết; FR, UC, US, TC bổ sung ở Phase 04–07, không tạo mã giả cho tài liệu chưa có.

| BRQ | Quy tắc liên quan | Tình huống kiểm tra (bảng/ví dụ) |
|---|---|---|
| BRQ-01 | BR-01, BR-02, BR-27, BR-34 | DT-02, DT-06 |
| BRQ-02 | BR-03, BR-07, BR-15, BR-21 | DT-01, DT-03 |
| BRQ-03 | BR-04, BR-05, BR-08, BR-10, BR-20, BR-37 | DT-04, E-07 |
| BRQ-04 | BR-06, BR-34 | DT-01 (tra cứu không cần hồ sơ khách), CK-22 |
| BRQ-05 | BR-03, BR-04, BR-07, BR-08 | DT-04, E-01, CK-21 |
| BRQ-06 | BR-09, BR-10, BR-34 | DT-05, E-01 |
| BRQ-07 | BR-11, BR-12, BR-29, BR-33 | DT-05, E-05 |
| BRQ-08 | BR-13, BR-14, BR-15, BR-18, BR-25 | DT-01 |
| BRQ-09 | BR-16, BR-17, BR-18, BR-19, BR-20 | DT-01, E-01 |
| BRQ-10 | BR-07, BR-17, BR-22, BR-24 | E-01, E-02, E-03 |
| BRQ-11 | BR-04, BR-15, BR-19, BR-20 | DT-04, E-07 |
| BRQ-12 | BR-21, BR-22, BR-23, BR-24, BR-28 | DT-03, E-02, E-03 |
| BRQ-13 | BR-02, BR-25, BR-26, BR-27, BR-34 | DT-02 |
| BRQ-14 | BR-18, BR-19, BR-27, BR-33, BR-34 | DT-07 |
| BRQ-15 | BR-22, BR-23, BR-29, BR-30, BR-31, BR-33 | DT-06, E-04 |
| BRQ-16 | BR-30, BR-31, BR-32, BR-34 | DT-06, E-04 |
| BRQ-17 | BR-10, BR-12, BR-23, BR-35, BR-36, BR-37 | E-02, E-05, E-06 |
| BRQ-18 | BR-04, BR-19, BR-33, BR-37 | DT-04, DT-07, CK-23 |
| BRQ-19 | BR-01, BR-03, BR-05, BR-07, BR-34 | DT-02, CK-22, CK-24 |

Đường dẫn: [BRD](01-brd.md), [Business Rules](02-business-rules.md), [DT-01–07](03-bang-quyet-dinh.md), [E-01–07](04-tinh-toan-va-doi-soat.md), [CK-01–24](06-kiem-tra-phase-02.md).
