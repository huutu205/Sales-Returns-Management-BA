# Bảng quyết định nghiệp vụ

Mỗi bảng đọc từ trên xuống: áp dụng hàng đầu tiên thỏa điều kiện. Dấu “—” nghĩa là không ảnh hưởng quyết định ở hàng đó. Không biến bảng chính sách thành quyền bỏ qua quy tắc cứng. Hóa đơn, tiền và kho phải được kiểm tra lại ngay trước bước ghi nhận thực hiện.

## DT-01 — Sàng lọc yêu cầu đổi/trả

**Đầu vào:** hóa đơn/dòng gốc, hàng khách mang, chứng từ, thời điểm tiếp nhận, lý do, kết quả kiểm tra, lượng và giá trị còn lại. Áp dụng BR-13–BR-20, BR-25–BR-27.

| Ưu tiên | Điều kiện | Kết quả | Xử lý tiếp |
|---|---|---|---|
| 1 | Không có hóa đơn hoàn tất có thể xác minh, hoặc SKU/dòng hàng không khớp | Không hợp lệ | Không tạo giao dịch trả; nếu thiếu thông tin, hướng dẫn bổ sung để tra cứu lại |
| 2 | Lượng ≤ 0, vượt lượng còn lại, hoặc giá trị vượt hạn mức | Không hợp lệ | Sửa yêu cầu hoặc từ chối; quản lý không được ghi đè |
| 3 | Chưa có hàng để kiểm tra, chưa đánh giá đầy đủ hoặc quyền không hợp lệ | Chưa đủ điều kiện | Chờ bổ sung/kiểm tra; không gửi thực hiện |
| 4 | Có hóa đơn gốc nhưng mất chứng từ giấy, bằng chứng thay thế xác minh được | Ngoại lệ | Ghi bằng chứng; quản lý duyệt độc lập |
| 5 | Quá D+7 hoặc hàng không đạt điều kiện thông thường, kể cả nghi lỗi sản phẩm | Ngoại lệ | Ghi lý do, kết quả kiểm tra; quản lý xem xét |
| 6 | Hóa đơn và chứng từ hợp lệ, đủ hạn mức, đúng hạn, nhóm và tình trạng thông thường đạt | Đủ điều kiện chính sách | Tính C, S, T, F, kiểm tra DT-02 |

Nếu đồng thời nhiều ngoại lệ, lưu toàn bộ lý do. Khi chứng từ chưa xác minh được, không dùng duyệt ngoại lệ để tạo trả không có nguồn. Nếu khách yêu cầu nhiều dòng mà một dòng không hợp lệ, chặn gửi cả yêu cầu cho đến khi khách đồng ý loại/sửa dòng đó; không tự ý chấp nhận một phần của yêu cầu. Lượng đã trả một phần trước đây không cản trở trả tiếp lượng còn đủ điều kiện.

## DT-02 — Chọn cấp phê duyệt

F là số tiền hoàn dự kiến của yêu cầu hiện tại. X = tổng F đã chấp nhận trên cùng hóa đơn (đã hoàn hoặc còn phải hoàn) + F được giữ trong các yêu cầu gửi khác + F hiện tại. Không cộng hai lần giá trị của một yêu cầu.

| Ưu tiên | Kiểm soát cứng đạt? | Có ngoại lệ chính sách? | Điều kiện tiền | Kết luận |
|---|---|---|---|---|
| 1 | Không | — | — | Chặn; bổ sung hoặc từ chối theo DT-01 |
| 2 | Có | Có | — | Chờ quản lý duyệt độc lập |
| 3 | Có | Không | F > 0 và X > 2.000.000 đ | Chờ quản lý duyệt độc lập |
| 4 | Có | Không | F > 0 và X ≤ 2.000.000 đ | Nhân viên đổi trả xác nhận xử lý thông thường |
| 5 | Có | Không | F = 0 | Nhân viên đổi trả xác nhận xử lý thông thường |

Khi có yêu cầu gửi mới làm vượt ngưỡng, các yêu cầu F > 0 chưa được chấp nhận phải được đánh giá lại. Ví dụ: yêu cầu A giữ F = 1.500.000 đ, yêu cầu B mới F = 600.000 đ, X = 2.100.000 đ: A chưa thực hiện và B đều cần quản lý. Nếu A đã được chấp nhận trước đó thì A không hồi tố; B vẫn phải duyệt.

| Quyết định quản lý | Xử lý |
|---|---|
| Không có người duyệt độc lập | Giữ chờ; không thực hiện |
| Duyệt | Lưu người, lý do, thời điểm, phiên bản nội dung; kiểm tra lại trước thực hiện |
| Từ chối | Lưu lý do, trả hàng khách, giải phóng các khoản giữ |
| Nội dung trọng yếu thay đổi sau duyệt | Hủy hiệu lực quyết định cũ, xác nhận lại khách và đánh giá lại |

Hoàn tiền do hủy giao dịch chưa hoàn tất (BR-12, BR-28) không cộng vào X; luôn cần quản lý độc lập duyệt khoản phải hoàn trước khi chi, vì đây là đảo khoản đã thu chứ không phải trả hàng.

## DT-03 — Đổi hàng và chênh lệch

| Ưu tiên | Trường hợp | Xử lý hàng | Xử lý tiền/kết quả |
|---|---|---|---|
| 1 | Không chọn được SKU thay thế còn tồn | Chưa thực hiện đổi | Chọn SKU khác hoặc chuyển sang trả, xác nhận và đánh giá lại trước khi chấp nhận |
| 2 | Kiểm soát cứng không đạt hoặc chưa duyệt khi cần | Chưa chấp nhận; hàng đang giữ, giữ chỗ theo yêu cầu gửi hợp lệ | Chưa thực hiện nghĩa vụ hoàn hoặc thu thêm |
| 3 | S > C, khoản thu thêm T chưa xác minh đúng | Giữ yêu cầu và hàng thay thế, chưa nhận hàng trả vào tồn | Chờ thu/đối soát; không lập hóa đơn đổi hoàn tất |
| 4 | S > C, T đã xác minh đúng, đủ phê duyệt | Chấp nhận trả, phân loại hàng, xuất hàng thay thế, ghi hóa đơn đổi liên kết | Ghi T là tiền thu mới; C là tín dụng đổi; không hoàn |
| 5 | S = C, đủ phê duyệt | Chấp nhận, phân loại, xuất hàng thay thế, ghi hóa đơn đổi liên kết | Không thu, không hoàn; không có nghĩa vụ hoàn |
| 6 | S < C, đủ phê duyệt | Chấp nhận, phân loại, xuất hàng thay thế, ghi hóa đơn đổi liên kết | Tạo nghĩa vụ F = C-S; giao hàng thay thế được, yêu cầu chờ hoàn tới khi đối soát đủ |

Nếu khách hủy trước khi chấp nhận, áp dụng BR-28. Thực hiện lại do gián đoạn chỉ được đối chiếu cùng ID yêu cầu và các ghi nhận trước đó, không nhân đôi hóa đơn đổi hoặc xuất/nhập kho.

## DT-04 — Phân loại kho

| Trường hợp | Tồn bán được | Tồn không bán được | Hàng đang giữ | Giữ chỗ / hạn mức |
|---|---|---|---|---|
| Hóa đơn chờ thanh toán, đủ tồn | Không đổi | Không đổi | Không đổi | Giữ số lượng bán |
| Bán hoàn tất | Giảm lượng bán | Không đổi | Không đổi | Giải phóng giữ chỗ bán |
| Nhận hàng kiểm tra đổi/trả | Không đổi | Không đổi | Tăng lượng nhận từ khách | Giữ hạn mức trả khi gửi yêu cầu hợp lệ, giữ chỗ thay thế nếu đổi |
| Từ chối/hủy trước chấp nhận | Không đổi | Không đổi | Giảm khi trả lại khách | Giải phóng hạn mức, giữ chỗ thay thế |
| Chấp nhận hàng đạt | Tăng lượng đạt | Không đổi | Giảm lượng đã chấp nhận | Tiêu thụ hạn mức trả |
| Chấp nhận hàng không đạt | Không đổi | Tăng lượng không đạt | Giảm lượng đã chấp nhận | Tiêu thụ hạn mức trả |
| Đổi hoàn tất phần xuất | Giảm lượng thay thế | Không đổi | Không đổi | Giải phóng giữ chỗ thay thế |
| Tiền hoàn thất bại/chưa rõ sau chấp nhận | Không đổi | Không đổi | Không đổi | Không phục hồi hạn mức trả hoặc đảo kho |
| Hủy bán trước hoàn tất | Không đổi | Không đổi | Không đổi | Giải phóng giữ chỗ bán khi quyết định không tiếp tục |

Một yêu cầu nhiều dòng phân loại theo từng đơn vị/lô; tổng lượng chấp nhận = lượng tăng tồn bán được + lượng tăng tồn không bán được. Hàng khách đang giữ chỉ là theo dõi bàn giao, không phải tồn tài sản cửa hàng. Trả hàng vật lý chưa xong cần theo dõi bàn giao, không được đánh dấu đã trả khách chỉ vì từ chối yêu cầu.

## DT-05 — Thanh toán và hủy bán/đổi chưa thực hiện

| Ưu tiên | Tiền phải thu / tình trạng | Có quyết định hủy? | Kết quả |
|---|---|---|---|
| 1 | Kết quả thu chưa rõ | — | Chờ đối soát, không hoàn tất hoặc đóng hủy; không thu lại mù quáng |
| 2 | Xác minh chưa thu, phải thu > 0 | Không | Chờ thanh toán, giữ chỗ theo quy trình |
| 3 | Xác minh số thực thu khác tiền phải thu | Không | Chuyển sai lệch; không hoàn tất; đề nghị hủy và hoàn thực thu nếu có |
| 4 | Xác minh không có tiền thu | Có | Hủy trước hoàn tất; giải phóng giữ chỗ, không doanh số |
| 5 | Xác minh có tiền thu | Có | Giải phóng giữ chỗ khi quyết định không thực hiện; chờ quản lý duyệt hoàn tiền đã thu; đóng hủy sau hoàn đủ |
| 6 | Xác minh đúng số phải thu, hoặc phải thu = 0 và không có thu dư | Không | Cho phép hoàn tất nếu đủ điều kiện hàng/duyệt; ghi nhận đúng một lần |

DT-05 áp dụng cho tiền phải thu của bán (tổng hóa đơn), hoặc T của đổi trước khi chấp nhận. Sau khi bán hoàn tất/đổi được chấp nhận, không dùng hủy trước hoàn tất để sửa giao dịch.

## DT-06 — Hoàn tiền và thử lại

Gọi N là nghĩa vụ hoàn cố định; P là tổng chi đã xác minh và đối chiếu hợp lệ; H là số tiền đang giữ cho lần chi chưa rõ, không có quá một lần chưa rõ tại một thời điểm. Số được khởi tạo chi mới tối đa N-P-H nếu không có lần chưa rõ hoặc sai lệch. Bảng thứ nhất dùng trước khi khởi tạo; bảng thứ hai dùng khi cập nhật kết quả của lần chi đang mở.

| Ưu tiên | Điều kiện | Hành động | Trạng thái nghiệp vụ |
|---|---|---|---|
| 1 | N = 0 | Không tạo nghĩa vụ | Không cần hoàn |
| 2 | N > 0, chưa đủ điều kiện ủy quyền/bằng chứng/phương thức | Không chi | Chờ xử lý |
| 3 | Có lần chi chưa rõ hoặc sai lệch chưa giải quyết | Không chi lại; đối soát chứng từ | Chờ đối soát |
| 4 | Không có lần chưa rõ, P = N và không sai lệch | Không chi thêm; đóng nghĩa vụ | Đã hoàn đủ |
| 5 | Số chi mới ≤ 0 hoặc > N-P-H | Chặn | Còn nghĩa vụ hoặc hoàn đủ |
| 6 | Không có lần chưa rõ, P < N, số chi mới hợp lệ và đủ quyền/chứng từ | Tạo tham chiếu duy nhất, giữ khoản chi | Chờ xác minh |

| Kết quả đối soát lần chi đã mở | Hành động | Trạng thái nghiệp vụ |
|---|---|---|
| Xác minh thành công đúng số và đúng nguồn | Chuyển phần H tương ứng sang P đúng một lần, lưu tham chiếu | Hoàn một phần hoặc đã hoàn đủ |
| Xác minh thất bại, chắc chắn chưa chi | Ghi thất bại và giải phóng H; cho phép lần mới | Chờ hoàn/thử lại |
| Chưa xác minh được kết quả | Giữ H, không tăng P, không gửi lại | Chờ đối soát |
| Xác minh có chi nhưng sai số/nguồn | Lưu khoản tiền và sai lệch riêng, chặn chi mới tới khi được giải quyết; duy trì kiểm soát khoản còn mở | Chờ đối soát |

Chứng từ trùng tham chiếu đã ghi nhận là thao tác lặp, không cộng tiền lần nữa. Nếu có khoản chi sai số đã thực sự xảy ra, sổ dòng tiền phải phản ánh số tiền xác minh; không tự đánh dấu nghĩa vụ đã hoàn đủ. Quy trình xử lý khoản chi sai đã chuyển cấp quản lý/kế toán, không mô phỏng tự động thu hồi tiền.

## DT-07 — Tính trạng thái tổng thể (định hướng Phase 03/06)

Trạng thái yêu cầu và trạng thái tiền phải tách biệt. Không dùng một nhãn “thành công” cho cả hai.

| Trạng thái yêu cầu | Trạng thái tiền | Điều kiện |
|---|---|---|
| Đang kiểm tra | Chưa phát sinh | Chưa gửi/đủ dữ liệu hoặc hàng đang kiểm tra |
| Chờ duyệt | Chưa phát sinh | Cần cấp quản lý |
| Đã duyệt / đủ điều kiện | Chưa phát sinh hoặc chờ thu thêm | Duyệt không đồng nghĩa hàng đã được chấp nhận |
| Từ chối | Chưa phát sinh | Đã từ chối trước chấp nhận, còn theo dõi trả hàng khách nếu cần |
| Chờ xử lý hủy | Chờ hoàn khoản thực thu thêm hoặc đối soát | Đã quyết định không thực hiện đổi, nhưng chưa đóng khoản thu thêm |
| Đã hủy | Không cần hoàn hoặc đã hoàn đủ | Hoàn/hạch toán hủy xong nếu có; không ghi nhận hàng trả |
| Đã chấp nhận — chờ hoàn | Chờ hoàn / hoàn một phần / chờ đối soát | Hàng đã nhận, đổi đã ghi nhận nếu có, F > 0 chưa thanh toán đủ |
| Hoàn tất | Không cần hoàn hoặc đã hoàn đủ | Đã thực hiện hàng, không còn nghĩa vụ tiền chưa xử lý |

Tên và chuyển trạng thái chi tiết sẽ đặc tả ở Phase 04/06. Trạng thái bên ngoài như bàn giao hàng vật lý chưa hoàn tất phải được theo dõi riêng; không suy diễn rằng chuyển trạng thái tự động thay thế xác minh vật lý.
