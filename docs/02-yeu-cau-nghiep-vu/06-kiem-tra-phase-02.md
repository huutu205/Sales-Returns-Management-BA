# Kiểm tra Phase 02 — Business Requirement Review

Đây là soát xét tài liệu và ví dụ tính toán, chưa phải kiểm thử hệ thống hay UAT. Không có phần mềm vận hành ở Phase 02.

## 1. Kịch bản soát xét trên giấy

CK là tình huống review dùng trước giai đoạn viết UAT, không phải mã test đã chạy trên sản phẩm. Mỗi dòng nêu đầu vào và kết quả dự kiến cần giữ nhất quán ở các phase sau.

| Mã | Tình huống | Kết quả dự kiến | Liên quan |
|---|---|---|---|
| CK-01 | Bán hoàn tất ngày 13/12, tiếp nhận tại 23:59 ngày 20/12, mọi điều kiện khác đạt. | Còn đúng hạn thông thường. | BR-14, DT-01 |
| CK-02 | Cùng ví dụ, tiếp nhận 00:00 ngày 21/12. | Quá hạn; yêu cầu quản lý duyệt nếu kiểm soát cứng đạt. | BR-14, BR-25 |
| CK-03 | Không tra được hóa đơn, dù quản lý muốn xử lý. | Không tạo giao dịch trả; hướng dẫn bổ sung thông tin. | BR-13 |
| CK-04 | Mất hóa đơn giấy nhưng tra được hóa đơn và bằng chứng thay thế. | Chờ quản lý duyệt; không tự động chấp nhận. | BR-13, BR-25 |
| CK-05 | Mua 2, đã trả 1, yêu cầu A giữ 1; yêu cầu B thêm 1. | B bị chặn vì còn 0; nếu A bị từ chối, có thể gửi lại 1. | BR-16 |
| CK-06 | A đã phân bổ 173.999 cho 2 đơn vị; trả từng lần theo E-01. | 87.000 và 86.999; tổng 173.999, không vượt. | BR-17, E-01 |
| CK-07 | F = 2.000.000, X = 2.000.000, không ngoại lệ. | Không cần quản lý vì tiền; vẫn kiểm tra các điều kiện khác. | BR-26 |
| CK-08 | A giữ 1.500.000, B gửi 600.000, cùng hóa đơn; cả hai chưa chấp nhận. | X = 2.100.000; cả hai đánh giá lại, cần người duyệt độc lập. | BR-26, DT-02 |
| CK-09 | F = 0, giao dịch khác đã hoàn trên 2 triệu, không ngoại lệ. | Không kích hoạt duyệt theo tiền cho yêu cầu không hoàn. | BR-26 |
| CK-10 | Người tạo yêu cầu ngoại lệ có cả quyền quản lý. | Không tự duyệt; giữ chờ người duyệt độc lập. | BR-02, BR-27 |
| CK-11 | C = 100.000, thay thế S = 120.000; chưa thu thêm. | T = 20.000; chưa thực hiện đổi; sau khi xác minh thì xuất hàng và tạo hóa đơn đổi. | BR-22, BR-23 |
| CK-12 | C = 100.000, S = 100.000. | K = 100.000, không thu thêm/hoàn; xuất hàng và hoàn tất nếu đủ điều kiện. | BR-22, E-02 |
| CK-13 | C = 100.000, S = 80.000; không có ngoại lệ. | K = 80.000, F = 20.000; thực hiện đổi, chờ xác minh hoàn 20.000. | BR-23, E-02 |
| CK-14 | Hàng thay thế không còn tồn trước khi gửi. | Không thực hiện đổi; xác nhận SKU khác hoặc chuyển trả và đánh giá lại. | BR-21 |
| CK-15 | Hàng trả lỗi được quản lý chấp nhận; hoàn thất bại. | Chỉ tăng tồn không bán được, không đảo biến động kho; nghĩa vụ hoàn còn mở. | BR-20, BR-32 |
| CK-16 | N = 300.000; lần chi 200.000 đang chưa rõ kết quả. | P = 0, H = 200.000; không được khởi tạo lần chi khác. | BR-31, E-04 |
| CK-17 | Cùng tham chiếu chi 200.000 đã được xác minh hai lần. | Chỉ cộng 200.000; còn 100.000, yêu cầu chi 150.000 bị chặn. | BR-31–BR-33 |
| CK-18 | Hóa đơn 500.000 nhưng chuyển khoản 550.000, quyết định hủy. | Không xuất kho/doanh số; cần duyệt hoàn thực thu 550.000, đóng hủy sau đủ. | BR-12, E-05 |
| CK-19 | Đổi A 100.000 sang B 80.000 rồi trả B, hoàn đủ cả hai lần. | Tổng hoàn 100.000, doanh thu thuần chuỗi = 0; không trả lại A lần nữa. | BR-24, E-03 |
| CK-20 | Bán 300.000 ngày 01, chấp nhận trả 100.000 ngày 03, chi 100.000 ngày 05. | Ngày 03 giảm doanh thu nhưng chưa giảm dòng tiền; ngày 05 giảm tiền, không trừ doanh thu lần nữa. | BR-35–BR-37, E-06 |
| CK-21 | Tồn bán được 5, giữ chỗ 2, yêu cầu chốt bán 4. | Khả dụng 3; chặn bán 4, chưa làm âm tồn. | BR-04, BR-08 |
| CK-22 | Khách lẻ không cung cấp liên hệ; quản trị kỹ thuật muốn duyệt hoàn. | Vẫn bán/tra cứu theo hóa đơn; quản trị kỹ thuật không có quyền tài chính mặc định. | BR-01, BR-06 |
| CK-23 | Yêu cầu gửi 08:00, còn mở lúc 11:30; hàng đang giữ 2. | Tuổi yêu cầu 3,5 giờ; 2 hàng chờ kiểm tra không cộng tồn cửa hàng. | BR-37, DT-04 |
| CK-24 | Kho đề nghị giảm tồn bán được khiến khả dụng âm, dù đã có quản lý. | Chặn điều chỉnh; cần đối soát lượng/giữ chỗ, ghi lý do; không xóa lịch sử. | BR-04, BR-05 |

## 2. Checklist chất lượng tài liệu

| Tiêu chí | Kết quả rà soát nội bộ |
|---|---|
| Phạm vi SC-01 đến SC-09 và mục tiêu OBJ-01 đến OBJ-06 của Phase 01 được kế thừa | Đạt mức tài liệu |
| BRQ-01 đến BRQ-19 truy vết đến quy tắc liên quan; quy tắc có mã duy nhất | Đạt mức tài liệu |
| Q-01 đến Q-12 có quyết định baseline hoặc giới hạn chưa xác nhận | Đạt mức tài liệu |
| Có điều kiện biên thời gian và ngưỡng phê duyệt, chặn tự duyệt | Đạt mức tài liệu |
| Tách trả hàng, đổi hàng, hủy trước hoàn tất; tách nhận hàng và hoàn tiền | Đạt mức tài liệu |
| Có quy tắc làm tròn, kiểm soát số lượng/giá trị đồng thời, đối soát tiền và kho | Đạt mức tài liệu |
| Thống kê doanh thu thuần, dòng tiền, nghĩa vụ còn mở có công thức và thời điểm | Đạt mức tài liệu |
| Chính sách đã được doanh nghiệp thực xác nhận, khảo sát dữ liệu thật | Chưa — case study không có doanh nghiệp thật |
| BPMN, SRS, thiết kế dữ liệu, UI và UAT đã thực hiện | Chưa — đầu ra Phase sau |

## 3. Kết quả kiểm tra bổ sung bằng phép tính và cấu trúc

Đã chạy kiểm tra nội bộ trước khi commit: tính toán độc lập bằng Python với dữ liệu giả lập, không phải code sản phẩm hoặc UAT.

| Phạm vi kiểm tra | Kết quả quan sát |
|---|---|
| Mã BRQ, BR, Q, CK; số hàng ma trận; phủ mã OBJ, SC, ST, BR, DT, E | Đạt kiểm tra độ bao phủ và tính duy nhất của danh mục |
| Đường dẫn Markdown nội bộ, số cột của bảng, mã hóa UTF-8 | Đạt |
| Phân bổ giảm giá E-01; 1.000 bộ giá trị ngẫu nhiên tái lập được (seed 26) và hóa đơn giá trị 0 | Tổng phân bổ đúng, giá trị không âm, tổng từng đơn vị khớp giá trị dòng |
| Tín dụng, thu thêm, hoàn tiền E-02; 1.000 cặp C/S tái lập được | C = K + F, S = K + T, không cùng phát sinh F và T |
| Phép tính mẫu E-03 đến E-07 | Khớp các kết quả số học trọng tâm |
| Biên ngày CK-01/02; biên ngưỡng CK-07/08/09 | Khớp quy tắc đã mô tả |

Các kết quả trên chứng minh tính nhất quán của mô hình tính toán và tài liệu ở phạm vi đã kiểm tra, không chứng minh hệ thống thực thi đúng, an toàn khi có nhiều người dùng đồng thời hoặc đã được stakeholder nghiệm thu.

## 4. Điều kiện chuyển sang Phase 03

- Dùng các quyết định giả lập ở Phase 02 làm baseline. Khi người thực hiện muốn thay đổi quy tắc, cập nhật nhật ký và các mã bị ảnh hưởng.
- BPMN AS-IS phải gắn nhãn giả lập; TO-BE cần bao gồm bán, hủy trước hoàn tất, trả, đổi, phê duyệt, hoàn/đối soát và bàn giao kho.
- Giữ các kiểm soát cứng và phân biệt giữ chỗ, chấp nhận hàng, hoàn tiền; không thay thế quy trình thanh toán thật bằng thao tác bấm xác nhận.
- Không tuyên bố đã đạt chỉ số vận hành thực tế hoặc UAT. Việc mô phỏng quy tắc trên giấy là kết quả của Phase 02.
