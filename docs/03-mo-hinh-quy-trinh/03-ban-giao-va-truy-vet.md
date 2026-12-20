# Ma trận bàn giao, vai trò và truy vết quy trình

Phiên bản 0.3. Các quy trình trong [AS-IS](01-as-is.md) và [TO-BE](02-to-be.md) là mô hình giả lập. Phạm vi vai trò theo [Stakeholder Analysis](../01-khoi-tao/03-stakeholders.md), quy tắc theo [Phase 02](../02-yeu-cau-nghiep-vu/02-business-rules.md).

## 1. Bản đồ quy trình và mốc bàn giao

| Mã | Quy trình | Tiếp nhận từ / kích hoạt | Kết quả và quy trình kế tiếp |
|---|---|---|---|
| TB01 | Bán tại quầy | Khách mua; tiếp tục từ TB02 | Hóa đơn hoàn tất hoặc chưa chốt; TB02 nếu thu chưa rõ, sai lệch, cần hủy hoặc điều kiện không còn hợp lệ |
| TB02 | Đối soát thu/hủy trước hoàn tất | TB01/TB04 | Quay quy trình nguồn nếu tiếp tục được; đóng hủy nếu chưa thu; TB05 nếu có nghĩa vụ hoàn thực thu |
| TB03 | Sàng lọc và phê duyệt đổi/trả | Khách mang hàng; đánh giá lại từ TB04 (chưa thu thêm) | Từ chối/hủy hoặc hồ sơ đủ điều kiện và khoản giữ hợp lệ → TB04 |
| TB04 | Thực hiện đổi/trả | TB03/TB02 | TB03/TB02 nếu không thể thực hiện; nếu chấp nhận, F = 0 hoàn tất, F > 0 → TB05 |
| TB05 | Hoàn theo nghĩa vụ | TB02/TB04/TB06 hoặc còn số phải hoàn | Đóng khi đủ, chờ bổ sung/thử lại hợp lệ, TB06 nếu chưa rõ/sai lệch |
| TB06 | Đối soát khoản hoàn | TB05, chứng từ mới | Quay TB05 khi kết quả đã đối chiếu hợp lệ; chờ chứng từ hoặc xử lý sai lệch ngoài luồng MVP |
| TB07 | Đối soát ca/báo cáo | Kỳ chốt | Báo cáo và danh sách việc mở; bàn giao nghiệp vụ nguồn, TB02/TB06 hoặc kho điều chỉnh theo quyền |

**Nguyên tắc nối giữa các sơ đồ:** hồ sơ tiếp tục bằng ID hóa đơn, yêu cầu, nghĩa vụ hoặc tham chiếu chi đã có. Khi bàn giao ra khỏi một BPMN, trạng thái nghiệp vụ vẫn có thể là “Chờ duyệt”, “Chờ đối soát”, “Đã chấp nhận – chờ hoàn” hoặc “Chờ xử lý hủy”. Không nhân đôi khoản giữ, thu/chi, quyền trả hay dữ liệu kho khi quy trình được mở lại.

## 2. Các điểm bàn giao quan trọng

| Mã | Bên giao → Bên nhận | Dữ liệu phải chuyển | Điều kiện tiếp nhận / trách nhiệm | Đầu ra hoặc trạng thái |
|---|---|---|---|---|
| H-01 | Thu ngân → hệ thống (TB01) | SKU, lượng, giá, giảm giá, phương thức, ID hóa đơn | Kiểm tra quyền, giá/tồn; đủ thì giữ chỗ và khóa giá | Chờ thanh toán hoặc chưa chốt |
| H-02 | Thu ngân → hệ thống/kho (TB01) | ID hóa đơn, chứng từ thu đúng, khoản giữ | Hệ thống hoàn tất một lần; kho đối chiếu phiếu và bàn giao vật lý | Hóa đơn hoàn tất; lưu bàn giao |
| H-03 | Thu ngân/NV đổi trả → kế toán (TB01/TB04 → TB02) | ID nguồn, khoản phải thu, thực thu chưa rõ/sai số, chứng từ, ý định khách | Xác minh không trùng khoản thu; phân luồng tiếp tục/hủy | Quay TB01/TB04 hoặc chờ xử lý hủy |
| H-04 | Người lập/kế toán → quản lý (TB02) | ID nguồn, tiền thực thu, lý do không tiếp tục, chứng từ | Độc lập với người lập; duyệt hoàn đúng số thực thu | Nghĩa vụ hoàn; chuyển TB05 |
| H-05 | NV đổi trả → kho (TB03) | Hóa đơn/dòng, hàng khách giao, lượng và lý do | Đối chiếu đúng SKU/đơn vị, tình trạng, phụ kiện; theo dõi hàng đang giữ | Kết quả kiểm tra; chưa nhập tồn |
| H-06 | Kho → NV đổi trả/hệ thống (TB03) | Lượng thực nhận, SKU, tình trạng, kết quả kiểm tra | Kiểm soát cứng đạt, tính C/S/T/F, giữ hạn mức và giữ chỗ thay thế | Yêu cầu gửi hợp lệ hoặc bổ sung/từ chối |
| H-07 | NV đổi trả/hệ thống → quản lý (TB03) | ID yêu cầu, phiên bản, lý do ngoại lệ, chứng cứ, F/X và khoản giữ | Duyệt độc lập; không bỏ qua kiểm soát cứng; thiếu người duyệt giữ chờ | Duyệt/từ chối có lý do; nếu có thay đổi phải đánh giá lại |
| H-08 | NV đổi trả/hệ thống → kho (TB03/TB02) | Quyết định từ chối/hủy, ID hàng đang giữ | Kiểm tra bàn giao trả khách; giải phóng khoản giữ, không tăng tồn cửa hàng | Hàng vật lý trả khách; hồ sơ từ chối/hủy hoặc chờ hoàn |
| H-09 | NV đổi trả/hệ thống → kho và thu ngân (TB03 → TB04) | ID yêu cầu đã duyệt/đủ điều kiện, vị trí lượng giữ, danh sách hàng, C/S/T/F | Kiểm tra lại mọi điều kiện và giữ chỗ; chỉ thu T nếu T > 0, chưa thu, có căn cứ | Đủ điều kiện thực hiện hoặc quay TB03/TB02 |
| H-10 | Thu ngân/kho → hệ thống (TB04) | Chứng từ T nếu có, kiểm tra hàng, kết quả duyệt và khoản giữ | Kiểm tra tại lúc ghi; tiêu thụ hạn mức, ghi kho/hóa đơn đổi/ nghĩa vụ một lần | Đã chấp nhận; F > 0 chờ hoàn, F = 0 hoàn tất sau bàn giao |
| H-11 | Hệ thống/NV đổi trả → kế toán (TB04/TB02 → TB05) | ID nghĩa vụ duy nhất, nguồn, N, phương thức gốc, chứng từ và quyền duyệt | Đủ điều kiện trước chi; kiểm tra P/H/ID lần chi, không chi trùng | Hoàn một phần/đủ, chưa rõ hoặc sai lệch |
| H-12 | Kế toán → hệ thống (TB05/TB06) | ID lần chi và chứng từ đã xác minh, số thực chi, nguồn | Chỉ cập nhật P nếu đúng và chưa ghi; giữ hoặc giải phóng H theo kết quả | Thực hoàn đối chiếu hoặc hồ sơ chờ đối soát |
| H-13 | Kế toán → quản lý (TB06) | Sai lệch xác minh, nguồn, thực chi, khoản chưa đối chiếu | Chặn chi mới; không tự cấn trừ P; ghi hướng xử lý ngoài MVP | Sự việc còn mở, báo cáo TB07 |
| H-14 | Hệ thống/kế toán → người lập (TB05) | ID nghĩa vụ, P=N, kết quả đối soát sạch, trạng thái nguồn | Chỉ thông báo đã hoàn đủ sau xác minh; không dùng thông báo thay chứng từ | Hoàn tất/chốt hủy và thông báo khách |
| H-15 | Thu ngân/NV đổi trả/kho/kế toán → quản lý (TB07) | Danh sách hồ sơ/giữ chỗ, kiểm đếm kho, thu/chi, nghĩa vụ, báo cáo kỳ | Đối chiếu các nguồn, xác định người chịu trách nhiệm; điều chỉnh kho theo BR-05 nếu cần | Báo cáo kỳ; việc mở có người theo dõi |

## 3. Ma trận trách nhiệm (RACI dạng nghiệp vụ)

R = thực hiện, A = chịu trách nhiệm quyết định/kết quả, C = tham vấn hoặc phối hợp, I = nhận thông tin, — = không có vai trò mặc định. Mỗi việc có một A; A không có nghĩa được vượt quyền hoặc tự duyệt ngoại lệ. Kết quả hệ thống là công cụ hỗ trợ, không thay thế trách nhiệm con người.

| Hoạt động | Thu ngân | NV đổi trả | Kho | Quản lý | Kế toán |
|---|---|---|---|---|---|
| Lập/chốt bán, xác minh thu thông thường | A/R | — | C | I | C |
| Kiểm tra và giao hàng bán | C | — | A/R | I | — |
| Tra hóa đơn, sàng lọc và gửi yêu cầu đổi/trả | C | A/R | C | I | — |
| Kiểm tra, phân loại và bàn giao hàng trả/đổi | I | C | A/R | C | — |
| Phê duyệt ngoại lệ, hủy có tiền thu, quyết định độc lập | C | C | C | A/R | C |
| Xác minh thu thêm trong đổi | A/R | C | I | — | C |
| Xác minh, ghi nhận hoàn theo nghĩa vụ | I | I | — | C | A/R |
| Đối soát tiền chưa rõ / sai lệch | C | C | — | A | R |
| Nhập tồn/điều chỉnh kho có phê duyệt | — | — | R | A | C |
| Thông báo kết quả đổi/trả khách | I | A/R | C | I | C |
| Tổng hợp ca và xem báo cáo | C | C | C | A | R |

Hồ sơ quản trị tài khoản, cấu hình vai trò, danh mục/giảm giá, thông tin khách và nhập/điều chỉnh kho hỗ trợ quy trình cốt lõi; không vẽ thành các BPMN riêng ở Phase 03. Quyền kỹ thuật không mặc định có quyền phê duyệt tài chính (BR-01/BR-02). Đặc tả chi tiết các nghiệp vụ hỗ trợ ở Phase 04–05.

## 4. So sánh AS-IS và TO-BE

| Vấn đề Phase 01 | Điểm đau trong AS-IS | Kiểm soát trong TO-BE | Cách kiểm chứng đề xuất (không phải số liệu đã đạt) |
|---|---|---|---|
| P-01 | AS01: giá, hóa đơn, tồn nằm ở sổ riêng | TB01/TB07: SKU, hóa đơn, giữ chỗ, tồn và chứng từ cùng nguồn truy vết | Tra cứu và 100% tình huống hợp lệ tìm đúng bản ghi mẫu (OBJ-01) |
| P-02 | AS02: kiểm tra điều kiện thủ công | TB03/TB04: kiểm tra cứng, chính sách, hạn và đánh giá lại | Các ca biên ngày, nguồn, tình trạng, ngoại lệ (OBJ-02) |
| P-03 | AS02: tính tiền/đổi/hoàn rời rạc | TB03–TB06: giữ hạn mức, giá trị phân bổ, K/T/F, chống hoàn trùng | Tổng lượng/giá trị trả và P/H không vượt giới hạn (OBJ-03) |
| P-04 | AS02: trao đổi duyệt và tình trạng thiếu vết | TB02/TB03/TB05/TB06: duyệt độc lập, ID, trạng thái, lý do, chứng từ | Đối chiếu người duyệt/lý do, lịch sử và trạng thái (OBJ-04) |
| P-05 | AS01/AS02: cập nhật kho thủ công; khó phân loại | TB01/TB03/TB04/TB07: giữ chỗ, hàng đang giữ, bán được/không bán được | Kiểm tra tồn trước/sau và không cấp hàng lỗi (OBJ-05) |
| P-06 | AS01/AS02: tổng hợp thu/hoàn từ chứng từ riêng | TB02/TB04–TB07: tách doanh số, C, tiền thu/chi và nghĩa vụ còn mở | Đối chiếu báo cáo mẫu E-05–E-07 đúng kỳ (OBJ-06) |

Không khẳng định cải thiện thời gian, chi phí hoặc tỷ lệ lỗi thực tế. Cần đo AS-IS tại doanh nghiệp và chạy UAT trước khi đánh giá hiệu quả thật.

## 5. Truy vết BRQ → BPMN

| Yêu cầu | Mô hình liên quan | Phạm vi bao phủ ở Phase 03 |
|---|---|---|
| BRQ-01 | TB02, TB03, TB05, TB06 | Kiểm soát quyền và duyệt độc lập; cấu hình tài khoản đặc tả sau |
| BRQ-02 | TB01, TB03, TB04 | Tra cứu SKU, giá, điều kiện và trạng thái; quản lý danh mục đặc tả sau |
| BRQ-03 | TB01, TB03, TB04, TB07 | Giữ chỗ và phân loại/đối chiếu tồn; nhập tồn chi tiết đặc tả sau |
| BRQ-04 | TB01, TB03 | Hóa đơn khách lẻ/tra cứu nguồn; hồ sơ khách và quyền xem đặc tả sau |
| BRQ-05 | TB01 | Lập/chốt và giữ tồn |
| BRQ-06 | TB01, TB02 | Thu đúng và xuất kho một lần, hủy khi sai lệch |
| BRQ-07 | TB02, TB05 | Hủy chưa hoàn tất, hoàn khoản đã thu |
| BRQ-08 | TB03 | Tra nguồn, chứng từ, thời gian, tình trạng |
| BRQ-09 | TB03, TB04 | Giữ hạn mức và kiểm tra lại lúc thực hiện |
| BRQ-10 | TB03, TB04 | Tính C/S/T/F, không tính lại giá gốc |
| BRQ-11 | TB03, TB04, TB07 | Hàng đang giữ, phân loại khi chấp nhận, đối chiếu tồn |
| BRQ-12 | TB03, TB04, TB02 | Chọn hàng thay thế, xử lý cả ba trường hợp chênh lệch và hủy |
| BRQ-13 | TB02, TB03, TB04 | Duyệt độc lập, ngoại lệ và ngưỡng, đánh giá lại |
| BRQ-14 | TB03, TB04, TB05 | Tiến độ, lý do và thông báo khách |
| BRQ-15 | TB04, TB05, TB06 | Nghĩa vụ duy nhất, chặn trùng, xác minh trước ghi nhận hoàn |
| BRQ-16 | TB02, TB05, TB06, TB07 | Đối soát thu/hoàn chưa rõ, thất bại, sai lệch |
| BRQ-17 | TB01, TB02, TB04, TB05, TB07 | Sự kiện làm phát sinh doanh số, giá trị trả, tiền, nghĩa vụ |
| BRQ-18 | TB03, TB05, TB06, TB07 | Trạng thái, việc mở, thời điểm và danh sách theo dõi |
| BRQ-19 | TB01, TB02, TB03, TB07 | Quyền/phê duyệt/điều chỉnh ở mức kiểm soát; cấu hình danh mục, quyền và kho đặc tả sau |

Ma trận không khẳng định đã triển khai các yêu cầu; quy trình hỗ trợ từng CRUD và yêu cầu chức năng sẽ được đặc tả ở Phase 04. Mã BRQ–BR gốc không đổi; các liên kết BR/DT cụ thể được ghi tại từng quy trình trong [TO-BE](02-to-be.md).
