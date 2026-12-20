# TO-BE — Quy trình đề xuất

**Phiên bản 0.3 — baseline mô phỏng**, kế thừa [BRD](../02-yeu-cau-nghiep-vu/01-brd.md), [37 Business Rules](../02-yeu-cau-nghiep-vu/02-business-rules.md), [Decision Tables](../02-yeu-cau-nghiep-vu/03-bang-quyet-dinh.md) và [công thức nghiệp vụ](../02-yeu-cau-nghiep-vu/04-tinh-toan-va-doi-soat.md). Không thay đổi ngưỡng, phạm vi, cách tính hoặc quyền của Phase 02.

## 1. Cách đọc bộ BPMN

Mỗi tệp BPMN mô hình hóa một quy trình nghiệp vụ không thực thi tự động, có một pool Cửa hàng bán lẻ và lane phân trách nhiệm. Khách hàng là bên ngoài, tương tác tại quầy qua nhân viên, không có tài khoản/giao diện khách trong MVP. Lane Hệ thống là các tác vụ kiểm tra/ghi nhận dự kiến, không phải một người hoặc thiết kế kiến trúc backend.

- Hình tròn viền mảnh: sự kiện bắt đầu; viền đậm: mốc kết thúc **phạm vi sơ đồ**.
- Hình chữ nhật bo góc: tác vụ; hình thoi có X: cổng quyết định/hợp nhất loại trừ (XOR). Cổng hợp nhất không cần chờ các nhánh chạy đồng thời.
- Mũi tên: luồng tuần tự trong pool; nhãn trên nhánh cho biết điều kiện. Màu xanh nhạt chỉ tác vụ tự động trong bản xem SVG.
- Tệp .bpmn chứa mô hình BPMN 2.0 XML và BPMN Diagram Interchange (DI), có thể mở/chỉnh bằng công cụ tương thích BPMN 2.0. Bản SVG để xem trên GitHub hoặc phóng to trong trình duyệt; xem SVG khi cần đọc toàn bộ nhãn.
- Các mốc “Chuyển TBxx”, “Mở lại TBxx”, “Chờ…” là **bàn giao hoặc điểm kiểm tra chờ** của mô hình phân rã theo nghiệp vụ, không có nghĩa hóa đơn/yêu cầu đã hoàn tất. Tiếp tục cùng ID nguồn, phiên bản, khoản giữ, nghĩa vụ và lịch sử; không khởi tạo lại giao dịch tiền/kho. Chúng không phải call activity thực thi hoặc message flow giữa các tệp.
- Có thể một người giữ nhiều vai trò, nhưng không tự duyệt ngoại lệ; khi lane ghi “Thu ngân / NV đổi trả”, người lập tương ứng với nghiệp vụ nguồn, không mở rộng quyền.

## 2. TB01 — Bán hàng tại quầy

![TB01 — Bán hàng tại quầy](preview/to-be-01-ban-hang.svg)

[Mở SVG](preview/to-be-01-ban-hang.svg) · [Tệp BPMN](bpmn/to-be-01-ban-hang.bpmn)

| Thành phần | Đặc tả quy trình |
|---|---|
| Đầu vào | SKU, số lượng, giá/giảm giá hợp lệ, phương thức tiền mặt/chuyển khoản, thông tin khách tùy chọn |
| Vai trò | Thu ngân lập và thu; hệ thống kiểm tra, giữ chỗ và ghi giao dịch; kho đối chiếu bàn giao vật lý |
| Luồng chính | Lập hóa đơn → kiểm tra và giữ chỗ, khóa giá → xác minh tiền phải thu (0 đồng không thu) → kiểm tra lại giữ chỗ/khoản thu → hoàn tất hóa đơn và xuất kho một lần → xác nhận giao hàng |
| Ngoại lệ | Không đủ tồn/giá/quyền: chưa chốt, sửa và thử lại hoặc dừng; tiền chưa thu, chưa rõ, sai số, đề nghị hủy hoặc điều kiện trước ghi không còn hợp lệ: bàn giao TB02 |
| Hậu điều kiện | Nếu hoàn tất: doanh số phát sinh, hóa đơn bất biến, tồn bán được giảm và giữ chỗ được giải phóng. Bàn giao vật lý theo dõi riêng; chưa xác minh bàn giao thì chưa coi nhiệm vụ giao hàng hoàn thành. |
| Quy tắc | BR-01, BR-03–BR-12, BR-34; DT-04, DT-05 |

Khi quay TB01 từ TB02, dùng đúng hóa đơn và thông tin thu đã xác minh; chỉ thu nếu thực sự chưa thu, không ghi xuất kho hoặc thu thêm lần thứ hai. Nếu bản sửa có giữ chỗ từ trước, chỉ thay khoản giữ một cách nhất quán theo BR-08; nếu quyết định không tiếp tục, xử lý hủy theo TB02. Trước bước ghi thực hiện phải kiểm tra và ghi thay đổi liên quan nhất quán, không chỉ kiểm tra một lần lúc lập hóa đơn.

## 3. TB02 — Đối soát thu và hủy trước hoàn tất

![TB02 — Đối soát thu và hủy trước hoàn tất](preview/to-be-02-doi-soat-thu-va-huy.svg)

[Mở SVG](preview/to-be-02-doi-soat-thu-va-huy.svg) · [Tệp BPMN](bpmn/to-be-02-doi-soat-thu-va-huy.bpmn)

| Thành phần | Đặc tả quy trình |
|---|---|
| Đầu vào | Hóa đơn bán chưa hoàn tất hoặc yêu cầu đổi chưa chấp nhận, giao dịch thu/thu thêm, chứng từ và quyết định của khách |
| Vai trò | Thu ngân/NV đổi trả xác nhận ý định; kế toán đối soát; hệ thống giải phóng khoản giữ; kho trả hàng khách nếu là đổi; quản lý duyệt hoàn độc lập |
| Luồng tiếp tục | Xác minh thu → còn muốn tiếp tục và số thực thu đúng hoặc chắc chắn chưa thu → quay TB01/TB04; nếu chưa thu mới thu, nếu đã thu đúng thì dùng chứng từ đã xác minh |
| Luồng hủy | Xác minh thu → khách quyết định hủy hoặc thu sai số không thể hoàn tất → ghi quyết định không tiếp tục → giải phóng giữ chỗ/hạn mức → trả hàng khách nếu là đổi → xét thực thu |
| Chưa thu | Đóng hủy, không ghi doanh số/giá trị hàng trả, không tạo nghĩa vụ hoàn |
| Đã thu | Quản lý độc lập duyệt hoàn toàn bộ số thực thu; nếu thiếu người duyệt/căn cứ thì chờ. Tạo nghĩa vụ duy nhất và chuyển TB05; vẫn chờ hoàn, chỉ đóng hủy khi hoàn đủ/hết sai lệch. |
| Thu chưa rõ | Chờ chứng từ/đối soát, không thu lại mù quáng, không giải phóng giữ chỗ tùy tiện nếu chưa có quyết định không tiếp tục; không đóng hủy trước xác minh. |
| Quy tắc | BR-02, BR-11–BR-12, BR-19, BR-28–BR-34; DT-05, DT-06; E-05 |

Nếu thu thừa/thiếu đã xác minh, không sửa giá hóa đơn để hợp thức hóa; hủy/hoàn khoản đã thu và lập hóa đơn mới nếu cần. Nếu đổi chưa chấp nhận đã thu thêm, hoàn toàn bộ **tiền thu thêm thực tế**, không hoàn C vì hàng gốc chưa được chấp nhận trả. TB02 không áp dụng hóa đơn bán hoàn tất hoặc yêu cầu trả/đổi đã chấp nhận.

## 4. TB03 — Tiếp nhận, sàng lọc và phê duyệt đổi/trả

![TB03 — Tiếp nhận, sàng lọc và phê duyệt](preview/to-be-03-tiep-nhan-phe-duyet.svg)

[Mở SVG](preview/to-be-03-tiep-nhan-phe-duyet.svg) · [Tệp BPMN](bpmn/to-be-03-tiep-nhan-phe-duyet.bpmn)

| Thành phần | Đặc tả quy trình |
|---|---|
| Đầu vào | Hóa đơn hoàn tất, chứng từ hoặc bằng chứng thay thế, dòng mua, hàng khách giao, lý do, thời điểm tiếp nhận và loại yêu cầu |
| Vai trò | NV đổi trả tra cứu/xác nhận; kho kiểm tra và quản lý hàng khách; hệ thống tính toán/giữ hạn mức và kiểm tra điều kiện; quản lý duyệt độc lập |
| Sàng lọc | Kiểm tra cứng: nguồn, SKU, lượng/giá trị còn lại, quyền; kho đối chiếu đúng hàng và tình trạng. Nếu không đủ điều kiện, hướng dẫn bổ sung/sửa hoặc từ chối, không cho quản lý ghi đè. |
| Gửi yêu cầu | Nếu đổi, chọn SKU đang bán/còn tồn và xác nhận giá thay thế; hệ thống tính C/S/T/F, đối chiếu kết quả kho, giữ hạn mức lượng/vị trí giá trị và hàng thay thế nhất quán. Nếu giữ không được hoặc dữ liệu không hợp lệ: chọn khác/sửa/hủy trước thực hiện. |
| Quyết định | DT-01 và DT-02: ngoại lệ về quá hạn, chính sách tình trạng/nhóm, chứng từ thay thế, hoặc F > 0 và X > 2.000.000 đ → quản lý độc lập; đủ điều kiện thông thường → NV đổi trả xử lý theo quyền. |
| Từ chối/hủy | Lưu lý do, giải phóng khoản giữ đã có, kho xác minh trả lại hàng đang giữ cho khách, NV đổi trả thông báo lý do; không tăng tồn cửa hàng. |
| Duyệt | Lưu nội dung, người, thời điểm, lý do quyết định theo yêu cầu; giữ khoản giữ và chuyển TB04. Chưa chấp nhận hàng hoặc thực chi ở TB03. |
| Quy tắc | BR-01–BR-04, BR-13–BR-19, BR-21–BR-22, BR-25–BR-27, BR-34; DT-01, DT-02 |

D+7 được tính theo múi giờ Asia/Ho_Chi_Minh, ngày mua là D (ngày 0). Mất chứng từ giấy nhưng xác minh được nguồn là ngoại lệ; không có nguồn hợp lệ thì không tạo trả. X bao gồm F đã chấp nhận và đang giữ trên cùng hóa đơn; đúng 2 triệu không cần duyệt chỉ vì số tiền. Yêu cầu F = 0 không kích hoạt ngưỡng tiền, vẫn phải duyệt nếu ngoại lệ chính sách.

Sửa yêu cầu trước chấp nhận phải đánh giá lại nội dung trọng yếu, thu hồi quyết định cũ khi cần, cập nhật khoản giữ và xác nhận khách; không nhập trùng hàng đang giữ. Thiếu người duyệt độc lập thì chờ, không tự phê duyệt.

## 5. TB04 — Thực hiện trả hàng hoặc đổi hàng

![TB04 — Thực hiện trả hoặc đổi hàng](preview/to-be-04-thuc-hien-doi-tra.svg)

[Mở SVG](preview/to-be-04-thuc-hien-doi-tra.svg) · [Tệp BPMN](bpmn/to-be-04-thuc-hien-doi-tra.bpmn)

| Thành phần | Đặc tả quy trình |
|---|---|
| Đầu vào | Yêu cầu đủ điều kiện từ TB03 hoặc hồ sơ còn tiếp tục từ TB02, kiểm tra kho, khoản giữ và quyết định duyệt hợp lệ |
| Vai trò | Hệ thống kiểm soát và ghi nhận; kho đối chiếu hàng/bàn giao; thu ngân xác minh tiền thu thêm; NV đổi trả trao đổi kết quả |
| Kiểm tra | Kiểm tra lại điều kiện cứng, phiên bản chính sách, giữ chỗ, lượng/giá trị và duyệt (kể cả xem lại X nếu có yêu cầu đồng thời). Kho xác nhận hàng đang giữ và hàng thay thế có thể bàn giao. Điều kiện không đạt: đánh giá lại TB03 nếu chưa thu; TB02 nếu đã thu thêm và không thể tiếp tục. |
| Chênh lệch | T = max(S-C,0); F = max(C-S,0); K = min(C,S). Nếu T > 0, xác minh thu đúng T trước thực hiện. Không rõ/sai số/hủy → TB02. Nếu T = 0, không thu thêm. |
| Chấp nhận | Kiểm tra lại ngay lúc ghi; tiêu thụ lượng/giá trị giữ, chuyển hàng đã chấp nhận sang nhóm kho tương ứng, xuất hàng thay thế và tạo hóa đơn đổi (nếu đổi), ghi nghĩa vụ F nếu F > 0. Các ghi nhận liên quan nhất quán và đúng một lần, liên kết ID nguồn. |
| Bàn giao | Kho xác nhận hàng nhận/giao vật lý. NV đổi trả thông báo kết quả và trạng thái tiền. Nếu F > 0, chuyển TB05; nếu F = 0, hoàn tất sau thực hiện hàng, không tạo nghĩa vụ. |
| Ngoại lệ | Không nhập hàng đang giữ vào kho trước chấp nhận; không hoàn hoặc đổi loại trực tiếp khi đã chấp nhận. Nếu tiền hoàn lỗi sau chấp nhận, không đảo kho, không phục hồi hạn mức. |
| Quy tắc | BR-04, BR-16–BR-24, BR-26–BR-29, BR-33–BR-34; DT-03, DT-04, DT-05, DT-07 |

Hóa đơn đổi có S được tài trợ bằng K và T; K không phải tiền thu mới. Hóa đơn đổi hoàn tất có thể là nguồn đổi/trả sau này theo chính sách và thời hạn riêng; hóa đơn cũ không được phục hồi hạn mức. Nếu S = 0, loại nghiệp vụ vẫn dựa trên lựa chọn trả/đổi, không suy từ giá trị (SKU thay thế có thể giá 0).

## 6. TB05 — Hoàn tiền theo nghĩa vụ

![TB05 — Hoàn tiền theo nghĩa vụ](preview/to-be-05-hoan-tien.svg)

[Mở SVG](preview/to-be-05-hoan-tien.svg) · [Tệp BPMN](bpmn/to-be-05-hoan-tien.bpmn)

| Thành phần | Đặc tả quy trình |
|---|---|
| Đầu vào | Nghĩa vụ duy nhất từ TB02 hoặc TB04 với N > 0, ID nguồn, phương thức gốc, P đã đối chiếu và H đang giữ; hoặc hồ sơ quay về từ TB06 |
| Vai trò | Kế toán thu thập chứng từ/xác minh chi; hệ thống chặn trùng, kiểm soát số tiền, ghi trạng thái; nhân viên lập thông báo |
| Kiểm tra trước chi | Đã đủ N=P, không sai lệch → đóng; chưa rõ/sai lệch → TB06; thiếu quyền/chứng từ → lưu việc chờ; còn phải hoàn, đủ điều kiện và không có lần chi chưa rõ → khởi tạo lần chi. |
| Khởi tạo | Chọn số chi dương không vượt N-P-H, tham chiếu duy nhất; giữ H. Chỉ một lần chi chưa rõ tại một thời điểm. |
| Chi đúng | Thực chi ngoài hệ thống theo phương thức gốc, thu bằng chứng; xác minh đúng → chuyển số H tương ứng sang P một lần; nếu còn việc mở quay TB05 (hoàn một phần hoặc cần đối soát); nếu đủ sạch, đóng. |
| Chắc chắn chưa chi | Ghi thất bại, giải phóng H; có thể mở lại TB05 với tham chiếu mới, kiểm tra số còn lại trước khi chi |
| Chưa rõ / sai lệch | Giữ kiểm soát khoản mở, lưu tình trạng và chuyển TB06; không chi lại |
| Hoàn tất | Chỉ khi P=N và không còn sai lệch/chưa rõ; đóng nghĩa vụ và yêu cầu đã chấp nhận hoặc hồ sơ chờ hủy tương ứng, thông báo khách |
| Quy tắc | BR-29–BR-34, BR-36; DT-06, DT-07; E-04 |

Tham chiếu đã xác minh là thao tác lặp: không cộng P lần nữa. Trạng thái “Lưu chờ”, “Mở lại” không đóng nghĩa vụ. Hệ thống chỉ ghi nhận/chứng thực nghiệp vụ, không chuyển tiền thật.

## 7. TB06 — Đối soát khoản hoàn chưa rõ hoặc sai lệch

![TB06 — Đối soát khoản hoàn chưa rõ hoặc sai lệch](preview/to-be-06-doi-soat-hoan.svg)

[Mở SVG](preview/to-be-06-doi-soat-hoan.svg) · [Tệp BPMN](bpmn/to-be-06-doi-soat-hoan.bpmn)

| Thành phần | Đặc tả quy trình |
|---|---|
| Đầu vào | Hồ sơ từ TB05 có lần chi chưa rõ hoặc sai lệch, ID tham chiếu, H, N/P, chứng từ mới nếu có |
| Vai trò | Kế toán đối chiếu; hệ thống lưu kết quả chính xác một lần; quản lý xem xét sai lệch |
| Chưa rõ | Lưu việc chờ và chứng từ, **không được chi lại**; mở lại TB06 khi có bằng chứng |
| Chi đúng | Xác minh đúng số/nguồn, chuyển H tương ứng sang P một lần; quay TB05 để xét nghĩa vụ còn mở |
| Chắc chắn chưa chi | Ghi thất bại, giải phóng H; quay TB05 để kiểm tra hạn mức trước lần mới |
| Chi sai lệch | Ghi thực chi vào dòng tiền và hồ sơ sai lệch riêng; không tự cấn trừ P, chặn chi mới đến khi giải quyết; quản lý/kế toán xử lý ngoài phạm vi MVP, không giả định có chức năng thu hồi tiền tự động. |
| Quy tắc | BR-30–BR-34, BR-36; DT-06, E-04 |

Nếu kết quả sai lệch vẫn chưa xác định cách giải quyết, giữ hồ sơ mở và đưa vào TB07. Quay TB05 chỉ khi đã có căn cứ đối soát hợp lệ; không dùng việc mở lại để tạo chi mới trước khi xác định lần trước.

## 8. TB07 — Đối soát cuối ca và báo cáo

![TB07 — Đối soát cuối ca và báo cáo](preview/to-be-07-bao-cao-cuoi-ca.svg)

[Mở SVG](preview/to-be-07-bao-cao-cuoi-ca.svg) · [Tệp BPMN](bpmn/to-be-07-bao-cao-cuoi-ca.bpmn)

| Thành phần | Đặc tả quy trình |
|---|---|
| Đầu vào | Hóa đơn, yêu cầu đổi/trả, các nhóm tồn/giữ chỗ, thu/chi thực tế, nghĩa vụ còn mở, chứng từ và kỳ chốt |
| Vai trò | Thu ngân/NV đổi trả rà soát hồ sơ; kho kiểm đếm; kế toán đối soát; hệ thống tổng hợp; quản lý duyệt hướng xử lý và xem báo cáo |
| Luồng chính | Rà soát hóa đơn/yêu cầu/giữ chỗ → kiểm đếm kho → đối chiếu chứng từ tiền và nghĩa vụ → tổng hợp các chỉ số theo kỳ → quản lý xem báo cáo |
| Có sai lệch/việc mở | Lưu sự việc và căn cứ, giao đúng người: kho thực hiện điều chỉnh sau quản lý duyệt theo BR-05; kế toán xử lý TB02/TB06 nếu thu/hoàn chưa rõ. Chỉ cập nhật số đã xác minh; ghi rõ mục chưa xử lý và người theo dõi. |
| Kết quả | Doanh số, giá trị trả, doanh thu thuần nghiệp vụ, dòng tiền thực, nghĩa vụ còn mở, tồn và danh sách việc cần theo dõi. Không tự giải phóng giữ chỗ do đến giờ chốt hay giả định mọi vụ việc đã giải quyết. |
| Quy tắc | BR-04–BR-05, BR-08, BR-34–BR-37; E-05–E-07 |

Doanh thu thuần nghiệp vụ = doanh số hóa đơn hoàn tất trừ C của yêu cầu chấp nhận trong kỳ; dòng tiền thuần = thực thu trừ thực chi trong kỳ. Không trừ C lần hai khi chi F; hủy trước hoàn tất không phải doanh số/giá trị trả. Tồn nghĩa vụ là số tại thời điểm chốt, không cộng dồn số dư cuối ngày. Chứng từ đến muộn được phản ánh đúng kỳ thực chuyển, lưu thời điểm xác minh và lập báo cáo.

## 9. Tài liệu tiếp theo

[Ma trận vai trò, bàn giao, AS-IS → TO-BE và truy vết](03-ban-giao-va-truy-vet.md) · [Soát xét Phase 03](04-kiem-tra-phase-03.md)
