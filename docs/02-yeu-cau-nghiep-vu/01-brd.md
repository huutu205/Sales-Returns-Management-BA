# BRD — Tài liệu yêu cầu nghiệp vụ

| Thuộc tính | Giá trị |
|---|---|
| Dự án | Hệ thống quản lý bán hàng và đổi trả (SRM) |
| Phiên bản | 0.2 |
| Ngày | 20/12/2026 |
| Trạng thái | Baseline mô phỏng, đã rà soát nội bộ; chưa được doanh nghiệp xác nhận |
| Đầu vào | [Phase 01: tổng quan](../01-khoi-tao/01-tong-quan-du-an.md), [phạm vi](../01-khoi-tao/02-pham-vi.md), [stakeholder](../01-khoi-tao/03-stakeholders.md) |
| Đầu ra sử dụng | Phase 03 (BPMN), Phase 04 (SRS), Phase 07 (UAT/RTM) |

> Case study BA độc lập. Các chính sách, số tiền và thời hạn trong tài liệu là lựa chọn mô phỏng, không phải kết quả khảo sát, cam kết vận hành hoặc tư vấn pháp lý/kế toán.

## 1. Bài toán và kết quả mong muốn

Cửa hàng cần một nguồn dữ liệu liên kết được hóa đơn, dòng hàng, tiền thu, yêu cầu đổi/trả, tiền thực hoàn và biến động kho. Trọng tâm là tránh trả quá số lượng, hoàn trùng, nhập hàng lỗi vào tồn bán được và phân quyền không phù hợp.

Phạm vi MVP: một điểm bán tại quầy, một kho, nhân viên nội bộ, khách lẻ hoặc khách có thông tin liên hệ tối thiểu. Tiền mặt/chuyển khoản được xác minh bên ngoài và ghi nhận. Không tích hợp thanh toán thật, website người mua, giao vận, mua hàng/công nợ nhà cung cấp hoặc kế toán/thuế.

Mục tiêu OBJ-01 đến OBJ-06 được kế thừa từ Phase 01; chưa có số liệu vận hành thật. Định nghĩa chỉ số nghiệm thu trong Phase 07 sẽ dựa trên tình huống và dữ liệu mô phỏng.

## 2. Thuật ngữ

| Thuật ngữ | Định nghĩa nghiệp vụ |
|---|---|
| Hóa đơn bán | Giao dịch bán có các dòng SKU, số lượng, đơn giá và giảm giá tại thời điểm bán; chỉ hóa đơn hoàn tất được đổi/trả. Đây là chứng từ nội bộ mô phỏng. |
| Hóa đơn đổi | Hóa đơn bán thay thế phát sinh khi đổi, có liên kết yêu cầu đổi và hóa đơn gốc; được tài trợ bằng giá trị hàng trả và khoản thu thêm (nếu có). |
| Giá trị trả (C) | Giá trị thực thanh toán phân bổ cho các đơn vị hàng được chấp nhận trả, không phải giá niêm yết hiện tại. |
| Giá trị thay thế (S) | Giá trị thực phải trả của hàng thay thế, tính theo chính sách giá hợp lệ khi gửi yêu cầu. S = 0 với trả hàng. |
| Khoản hoàn (F) | Tiền phải trả lại khách sau khi trừ giá trị thay thế; không đồng nhất với giá trị trả C. |
| Khoản thu thêm (T) | Tiền cần thu thêm khi giá trị thay thế lớn hơn giá trị trả. |
| Hàng đang giữ | Hàng khách giao để kiểm tra/chờ quyết định; chưa nhập tồn thuộc cửa hàng. |
| Tồn bán được | Hàng đã thuộc cửa hàng và đạt điều kiện bán lại. Tồn khả dụng = tồn bán được - số lượng giữ chỗ. |
| Hàng không bán được | Hàng đã nhận lại nhưng lỗi, thiếu điều kiện bán lại; quản lý riêng, không cấp cho giao dịch bán. |
| Hoàn tiền | Giao dịch tiền độc lập, có nghĩa vụ phải hoàn, trạng thái và bằng chứng đã trả; chỉ xác nhận khi tiền thực sự được xác minh. |
| Ngoại lệ | Tình huống có thể được quản lý xem xét theo chính sách; không được vượt giới hạn số lượng/giá trị, bỏ qua bằng chứng hay tự duyệt. |

## 3. Nhu cầu và yêu cầu nghiệp vụ

Mã BRQ dùng để truy vết từ OBJ/SC của Phase 01. Mức ưu tiên MoSCoW: **M** bắt buộc trong MVP; **S** nên có, có thể đơn giản hóa trong prototype. Mỗi yêu cầu mô tả kết quả nghiệp vụ, không áp đặt endpoint, database hoặc thiết kế giao diện.

| Mã | Yêu cầu nghiệp vụ | Ưu tiên | Stakeholder | Truy vết |
|---|---|---|---|---|
| BRQ-01 | Người dùng được thao tác theo vai trò; phê duyệt và giao dịch tiền có trách nhiệm rõ ràng. | M | ST-01, ST-06 | OBJ-03, OBJ-04 / SC-01 |
| BRQ-02 | Nhân viên tra cứu SKU, nhóm, giá, chính sách đổi/trả và trạng thái kinh doanh hợp lệ. | M | ST-01, ST-02 | OBJ-01, OBJ-02 / SC-02 |
| BRQ-03 | Nhân viên kho biết tồn khả dụng, tồn giữ chỗ, hàng không bán được và lịch sử biến động theo SKU. | M | ST-04 | OBJ-01, OBJ-05 / SC-03 |
| BRQ-04 | Nhân viên ghi nhận khách lẻ hoặc khách có thông tin tối thiểu; tra cứu theo quyền không yêu cầu tài khoản khách. | S | ST-02, ST-07 | OBJ-01, OBJ-04 / SC-04 |
| BRQ-05 | Thu ngân lập hóa đơn với số lượng, giá và giảm giá hợp lệ; không bán vượt tồn khả dụng. | M | ST-02, ST-04 | OBJ-01, OBJ-03 / SC-05 |
| BRQ-06 | Hóa đơn chỉ hoàn tất sau khi xác minh đúng tiền phải thu và ghi nhận xuất kho một lần; giữ nguyên dữ liệu giá/giảm giá gốc. | M | ST-02, ST-05 | OBJ-03, OBJ-06 / SC-05 |
| BRQ-07 | Hóa đơn chưa hoàn tất được hủy có kiểm soát; khoản đã thu phải được xử lý trước khi đóng hủy. | M | ST-02, ST-05 | OBJ-03, OBJ-06 / SC-05, SC-08 |
| BRQ-08 | Nhân viên tra hóa đơn hoàn tất và đối chiếu sản phẩm, chứng từ, lý do, thời hạn và tình trạng hàng. | M | ST-03, ST-04, ST-07 | OBJ-01, OBJ-02 / SC-06 |
| BRQ-09 | Trả từng phần/toàn bộ, nhiều lần nhưng không vượt số lượng và giá trị còn được trả, kể cả yêu cầu đồng thời. | M | ST-03, ST-05 | OBJ-02, OBJ-03 / SC-06 |
| BRQ-10 | Giá trị trả được tính từ giá thực thanh toán phân bổ, nhất quán khi trả một phần, có giảm giá, làm tròn hoặc đổi nhiều lần. | M | ST-03, ST-05 | OBJ-03, OBJ-06 / SC-06, SC-08 |
| BRQ-11 | Nhân viên kho kiểm tra và phân loại hàng trả; chỉ hàng được chấp nhận, đạt điều kiện bán lại mới tăng tồn bán được. | M | ST-04 | OBJ-05 / SC-03, SC-06 |
| BRQ-12 | Khách có thể đổi sang sản phẩm thay thế còn tồn, được xác định giá trị trả, giá thay thế và chênh lệch trước khi quyết định. | M | ST-02, ST-03, ST-07 | OBJ-02, OBJ-03, OBJ-05 / SC-06 |
| BRQ-13 | Ngoại lệ chính sách và tổng mức hoàn lũy kế vượt hạn mức phải được cấp quản lý độc lập xem xét, ghi lý do và kết quả. | M | ST-01, ST-03 | OBJ-02, OBJ-03, OBJ-04 / SC-07 |
| BRQ-14 | Người xử lý biết tiến độ, kết quả và lý do; khách được thông báo tại quầy qua nhân viên. | M | ST-03, ST-07 | OBJ-04 / SC-06, SC-07 |
| BRQ-15 | Trả/đổi được chấp nhận hình thành nghĩa vụ hoàn đúng số tiền, đúng nguồn hóa đơn; không hoàn trùng hoặc ghi nhận hoàn trước thực tế. | M | ST-05, ST-07 | OBJ-03, OBJ-04, OBJ-06 / SC-08 |
| BRQ-16 | Kế toán đối soát giao dịch chưa rõ, thất bại, lệch số tiền; chỉ thử lại khi chứng minh chưa chi và có đủ số dư nghĩa vụ. | M | ST-05, ST-01 | OBJ-03, OBJ-04, OBJ-06 / SC-08 |
| BRQ-17 | Quản lý đối chiếu doanh số, giá trị hàng trả, doanh thu thuần nghiệp vụ, dòng tiền và khoản còn phải hoàn theo kỳ; không xóa hóa đơn gốc. | M | ST-01, ST-05 | OBJ-06 / SC-09 |
| BRQ-18 | Quản lý xem danh sách yêu cầu, số lượng theo trạng thái, lý do, tuổi xử lý; phát hiện yêu cầu/chênh lệch tồn cần xử lý. | S | ST-01, ST-03, ST-04 | OBJ-04, OBJ-05 / SC-09 |
| BRQ-19 | Quản lý kiểm soát danh mục, giá/giảm giá và điều chỉnh kho; quản trị viên cấu hình quyền, không mặc định có quyền tài chính. | M | ST-01, ST-04, ST-06 | OBJ-01, OBJ-04, OBJ-05 / SC-01, SC-02, SC-03 |

## 4. Quy trình nghiệp vụ cấp cao

| Quy trình | Khởi đầu | Kết quả thành công | Chủ trách nhiệm |
|---|---|---|---|
| Bán hàng | Khách chọn sản phẩm tại quầy | Hóa đơn hoàn tất, tiền thu đã xác minh, hàng xuất đúng | ST-02 |
| Hủy trước hoàn tất | Khách bỏ giao dịch hoặc thanh toán không khớp | Không ghi doanh số; giải phóng giữ chỗ; tiền đã thu được hoàn nếu có | ST-02, ST-05 |
| Trả hàng | Khách mang hàng và thông tin mua đến quầy | Hàng trả chấp nhận, phân loại kho, nghĩa vụ hoàn được ghi nhận và theo dõi | ST-03, ST-04 |
| Đổi hàng | Khách chọn hàng trả và hàng thay thế | Hóa đơn đổi liên kết, chênh lệch được xử lý, hai chiều kho đúng | ST-03, ST-04 |
| Duyệt ngoại lệ | Quy tắc yêu cầu cấp quản lý | Quyết định có lý do; không bỏ qua kiểm soát cứng | ST-01 |
| Hoàn và đối soát | Có nghĩa vụ hoàn từ trả/đổi/hủy | Xác minh tiền thực hoàn, đối chiếu và đóng nghĩa vụ | ST-05 |

Phase 03 sẽ mô hình hóa AS-IS/TO-BE và bàn giao giữa các vai trò. Phase 02 không khẳng định quy trình đã chạy trên hệ thống thật.

## 5. Điều kiện nghiệm thu cấp nghiệp vụ

- OBJ-01: tra cứu hóa đơn hoàn tất, thông tin tiền thu và tồn liên quan trong các tình huống hợp lệ.
- OBJ-02: bảng quyết định đưa ra một kết quả xác định cho các trường hợp chính sách, ngoại lệ và không hợp lệ.
- OBJ-03: mọi kịch bản lặp/đồng thời giữ tổng lượng trả và giá trị trả không vượt hạn mức; tổng tiền đã hoàn không vượt nghĩa vụ.
- OBJ-04: phân biệt người lập, kiểm tra kho, duyệt, xác nhận hoàn; mọi quyết định có lịch sử và trạng thái.
- OBJ-05: so sánh tồn trước/sau bán, trả, đổi, từ chối và hủy; không cấp hàng không bán được.
- OBJ-06: khớp báo cáo doanh thu thuần nghiệp vụ, dòng tiền và số còn phải hoàn với sổ giao dịch mẫu.

UAT, tiêu chí chức năng chi tiết và yêu cầu phi chức năng định lượng được lập ở các phase sau. Không đánh dấu UAT đã chạy tại Phase 02.

## 6. Tài liệu liên quan

- [Danh mục quy tắc nghiệp vụ](02-business-rules.md)
- [Bảng quyết định nghiệp vụ](03-bang-quyet-dinh.md)
- [Cách tính và ví dụ đối soát](04-tinh-toan-va-doi-soat.md)
- [Nhật ký quyết định và truy vết](05-quyet-dinh-va-truy-vet.md)
- [Kiểm tra Phase 02](06-kiem-tra-phase-02.md)
