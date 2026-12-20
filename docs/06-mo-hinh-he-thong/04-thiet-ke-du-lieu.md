# Thiết kế dữ liệu logic (ERD & Data Dictionary)

**Phase 06 · v0.6 · 38 thực thể, 322 trường · Baseline mô phỏng**

Mô hình mô tả dữ liệu hệ thống cần quản lý để đáp ứng SRS và Use Case ở mức logic; không phải thiết kế vật lý, DDL hoặc cơ sở dữ liệu đã triển khai. Các bảng, tên khóa, kiểu và cách ghi lịch sử là đề xuất thiết kế của BA, cần được thống nhất với đội kỹ thuật.

## 1. Sơ đồ thực thể – quan hệ

| Sơ đồ | Hình xem trước | Nguồn DOT | Từ điển đầy đủ |
|---|---|---|---|
| ER-00 — Tổng quan nghiệp vụ trọng tâm | [SVG](preview/er-00.svg) | [DOT](erd/er-00.dot) | Bốn nhóm bên dưới |
| ER-01 — Tài khoản, quyền và danh mục | [SVG](preview/er-01.svg) | [DOT](erd/er-01.dot) | [DD-01](dictionary/dd-01.md) |
| ER-02 — Hóa đơn và đổi/trả | [SVG](preview/er-02.svg) | [DOT](erd/er-02.dot) | [DD-02](dictionary/dd-02.md) |
| ER-03 — Kho và bàn giao | [SVG](preview/er-03.svg) | [DOT](erd/er-03.dot) | [DD-03](dictionary/dd-03.md) |
| ER-04 — Duyệt, thu/chi, đối soát và kiểm soát | [SVG](preview/er-04.svg) | [DOT](erd/er-04.dot) | [DD-04](dictionary/dd-04.md) |

Ký hiệu: PK = khóa chính; FK = khóa ngoại; UK = duy nhất; dấu ? = có thể rỗng; 1, 0..1, 0..* = bội số ở đầu liên kết. Mỗi cạnh đi từ bảng đích được tham chiếu tới bảng chứa FK. Nhãn cạnh là tên FK. ER-00 chỉ hiện các thực thể cốt lõi; các nhóm hiện mọi khóa và một số thuộc tính đại diện, tham chiếu ngoài nhóm được ghi bên cạnh FK. Từ điển mới là danh mục toàn bộ trường. Bội số biểu diễn khả năng tồn tại theo từng FK, không thay thế các ràng buộc liên bảng ở mục 3.

## 2. Quy ước kiểu dữ liệu

| Kiểu logic | Ý nghĩa / ràng buộc |
|---|---|
| ID | Định danh bền vững, không suy ra thông tin cá nhân hay quyền; kỹ thuật chọn UUID hoặc tương đương. |
| CODE | Mã ổn định theo tập giá trị nghiệp vụ; giao diện hiển thị nhãn tiếng Việt từ SRS, không dùng chuỗi nhãn tự do làm khóa. |
| TEXT | Chuỗi Unicode, giới hạn độ dài theo mục đích; không lưu thông tin nhạy cảm không cần thiết. |
| HASH | Giá trị băm an toàn; không lưu mật khẩu/token rõ. |
| VND | Số nguyên VND không âm; đề xuất miền 64 bit đủ lớn, không dùng số thực tính tiền. |
| QTY | Số lượng nguyên không âm; số lượng dòng phải dương. |
| INT | Số nguyên có dấu; delta kho có thể âm, revision và vị trí phải không âm/dương theo trường. |
| TIME | Mốc thời gian xác định được múi giờ; báo cáo theo Asia/Ho_Chi_Minh. |
| BOOL | Đúng/Sai. |
| JSON | Dữ liệu có cấu trúc giới hạn, kiểm tra schema; không thay cho FK, không ghi bí mật hoặc toàn bộ hồ sơ khách. |

“Bắt buộc” mô tả trường không được rỗng khi bản ghi ở giai đoạn tương ứng. Trường tùy chọn có thể trở thành bắt buộc theo trạng thái, loại hồ sơ hoặc kết quả. Ví dụ lý do khi từ chối, người duyệt khi có quyết định, chứng từ khi xác minh thu/chi, mốc hoàn tất khi kết thúc. Giá trị 0 khác với chưa biết; không mặc định 0 cho khoản tiền chưa rõ.

## 3. Ràng buộc toàn vẹn nghiệp vụ

Các điều kiện sau cần được thực thi bằng giao dịch, khóa, kiểm tra miền dữ liệu, chỉ mục duy nhất có điều kiện và kiểm tra quyền tùy thiết kế kỹ thuật; không thể chỉ dựa vào FK thông thường.

| ID | Ràng buộc | Căn cứ BR |
|---|---|---|
| DC-01 | Mỗi HO_SO có đúng một bản ghi nghiệp vụ đúng loại (BAN/DOI → HOA_DON; YEU_CAU → YEU_CAU; NHAP_KHO, DIEU_CHINH → phiếu tương ứng). PK/FK dùng chung; mọi tham chiếu nguồn phải khớp loại và phạm vi. | BR-01,34 |
| DC-02 | SKU duy nhất; giá/chính sách theo SKU hoặc nhóm và thời điểm, không chồng lấn phiên bản áp dụng cùng phạm vi/điều kiện; giá giảm hợp lệ theo chính sách. Bản chốt lưu giá và phiên bản, không lấy giá hiện tại để tính lại hóa đơn đã hoàn tất. | BR-03,07,08,17 |
| DC-03 | YEU_CAU gắn một hóa đơn hoàn tất; pb_hien_tai_id phải thuộc chính yêu cầu. Duy nhất (yeu_cau_id, so_phien_ban). DONG_TRA thuộc hóa đơn gốc; DONG_THAY_THE thuộc phiên bản đổi. Khởi tạo FK vòng theo trình tự trong cùng giao dịch, không để bản ghi mồ côi. | BR-13,18,21,24 |
| DC-04 | Dòng hóa đơn lưu revision_nguon và hieu_luc; chỉ tập dòng hiệu lực của revision được chốt dùng để hoàn tất. Khi sửa giữ lịch sử dòng và đơn vị, giải phóng giữ cũ đúng một lần. Không sửa/xóa giá trị của hóa đơn hoàn tất. | BR-07,08,10,17 |
| DC-05 | DON_VI_PHAN_BO duy nhất theo (dong_hoa_don_id, vi_tri); có đúng q đơn vị, tổng bằng A dòng. Mỗi đơn vị chỉ có tối đa một GIU_QUYEN_TRA ở trạng thái GIU hoặc TIEU_THU; GIAI_PHONG giữ lịch sử. Lượng/giá trị trả đang giữ + đã tiêu thụ không vượt mua. | BR-16,17,20 |
| DC-06 | Tồn bán được B, giữ R, không bán được U; 0 ≤ R ≤ B, U ≥ 0. R bằng tổng giữ tồn đang hiệu lực mỗi SKU. GIU_TON phải có đúng một trong hai FK dòng hóa đơn/dòng thay thế, đúng SKU và nguồn. Kiểm tra và ghi sổ kho/cập nhật tồn/giữ cùng giao dịch; mã sự kiện kho duy nhất. | BR-04,05,08,10,20,21,23 |
| DC-07 | Q là lượng đang giữ kiểm tra, độc lập B/R/U. Theo từng kiểm tra: lượng nhận Q đã xác nhận trừ lượng trả khách đã xác nhận và lượng đã chuyển Q vào B/U khi chấp nhận không âm. Giao nhận loại liên quan Q phải đúng kiểm tra, SKU, yêu cầu; không coi dự kiến là thực tế. | BR-15,19,20,23 |
| DC-08 | Quyết định phê duyệt đúng loại, phiên bản yêu cầu/revision nguồn hiện hành; người gửi khác người duyệt, đúng quyền. Phê duyệt cũ hết hiệu lực nếu sửa. X = F hiện tại + F đang giữ ở yêu cầu gửi khác + F đã chấp nhận cùng hóa đơn nguồn; điều kiện hạn mức F > 0 và X > 2.000.000 VND. Duyệt không vượt kiểm soát cứng. Khóa/kiểm tra lại X khi gửi và chấp nhận. | BR-02,25,26,27 |
| DC-09 | Thu theo đúng phương thức của hóa đơn gốc, đúng khoản dự kiến. THU_TIEN là một lần ghi nhận/xác minh; cùng nguồn không thử lại khi chưa rõ. Khoản 0 không tạo sự kiện tiền thực. Tiền mặt thực thu = nhận − thối; chỉ hoàn tất bán/đổi nếu thu đúng hoặc 0. | BR-09,10,11,23,28,30 |
| DC-10 | Mỗi nguồn có tối đa một NGHIA_VU_HOAN: giao dịch đã chấp nhận với F > 0 hoặc hủy có thực thu đã xác minh sau duyệt. Hai loại loại trừ nhau. N cố định; hủy hoàn toàn bộ khoản thực thu của nguồn, không hoàn tín dụng K. F = 0 không phát sinh nghĩa vụ từ chấp nhận. | BR-12,22,28,29 |
| DC-11 | LAN_CHI tham chiếu duy nhất, tối đa một lần chi chưa giải quyết trên mỗi nghĩa vụ. H = giữ chưa giải quyết; P = tổng DOI_CHIEU_HOAN hợp lệ; 0 ≤ P + H ≤ N. Không chi lại khi chưa rõ/sai lệch; chỉ giải phóng H khi có kết quả chắc chắn hoặc xử lý sai lệch có căn cứ. | BR-29,31,32,33 |
| DC-12 | SU_KIEN_TIEN ghi thực tế đã xác minh, có đúng một FK lần thu hoặc lần chi; loại và phương thức nhất quán với bằng chứng thực tế, nếu sai phương thức/nguồn phải mở sự việc. Tham chiếu chứng từ chuẩn hóa duy nhất; sự kiện thực tế khác với số hợp lệ đối chiếu nghĩa vụ. DOI_CHIEU_HOAN phải liên kết lần chi thuộc cùng nghĩa vụ, số hợp lệ ≤ thực chi và không vượt N còn lại. Không tự cộng khoản sai lệch vào P. | BR-09,30,31,32,33,36 |
| DC-13 | Hoàn tất yêu cầu/hủy chỉ khi không còn điều kiện chặn: hoàn đủ nếu có nghĩa vụ, không còn sự việc tiền hoặc bàn giao mở. Giao dịch đã chấp nhận không hủy lại để sửa; xử lý sai lệch/hậu kiểm có căn cứ. | BR-12,19,20,23,28,33 |
| DC-14 | SU_VIEC có nguồn hoặc ca + đối tượng xác định được (lần thu/chi, giao nhận, SKU); các FK đã có phải cùng nguồn/ca phù hợp. Ghi ai phụ trách và căn cứ xử lý; không dùng đóng ca để xóa sự việc hoặc giải phóng tự động tiền/kho. | BR-34,37; FR-48 |
| DC-15 | THAO_TAC.request_key duy nhất; cùng khóa + cùng payload băm trả lại kết quả cũ, khác payload bị từ chối. Ghi kết quả và cập nhật miền dữ liệu trong giao dịch nguyên tử nếu sự kiện ngoài hệ thống đã được xác minh. NHAT_KY bổ sung, không sửa/xóa lịch sử nhạy cảm; che thông tin khách ngoài quyền. | BR-01,06,10,20,23,31,34; NFR |
| DC-16 | Duy nhất (vai_tro_id, ma_hanh_dong, pham_vi) cho quyền; mỗi cặp nhân viên/vai trò chỉ có một quyết định cấp đang hiệu lực; xác nhận nghiệp vụ và thực hiện kỹ thuật đúng quyền. Thu hồi quyền/tài khoản thì chặn phiên liên quan theo SRS. | BR-01,02,34; FR-01–04 |

## 4. Dữ liệu phục vụ tính toán và báo cáo

- D/G/A ở hóa đơn và các dòng giữ đúng phương án phân bổ của Phase 02; các đơn vị ảo lưu phần giá trị VND đã phân bổ. C là giá trị trả từ đơn vị gốc, S là tổng A của hàng thay thế; K = min(C,S), T = max(S−C,0), F = max(C−S,0). Hóa đơn đổi dùng A=S, K là tín dụng nghiệp vụ, không phải tiền.
- Doanh số nghiệp vụ theo thời điểm hóa đơn hoàn tất; giá trị trả C theo thời điểm chấp nhận. Doanh số thuần = doanh số nghiệp vụ − giá trị trả. Không dùng thời điểm chi hoàn để tính lại C.
- Dòng tiền thuần theo SU_KIEN_TIEN thực tế có bằng chứng xác minh, không lấy N, P, K hoặc dự kiến làm tiền; cả thu thêm, chi do hủy và sai lệch đã xác minh phải phản ánh đúng thực tế. Thời điểm chuyển thực tế và xác minh là hai trường riêng; nếu chưa có mốc phân kỳ đáng tin, đưa vào danh sách cần đối soát.
- Nghĩa vụ còn phải hoàn tại mốc = tổng N phát sinh đến mốc − tổng P hợp lệ có hiệu lực đến mốc. H là phần đang giữ, không phải đã hoàn. Thời điểm hiệu lực và ghi nhận đối chiếu riêng giúp giải thích bằng chứng muộn; báo cáo lịch sử phải nêu mốc dữ liệu sử dụng. Trạng thái hiện tại không thay thế lịch sử.
- Tồn tại mốc tính theo BIEN_DONG_KHO; đối chiếu projection TON_KHO. Q lấy từ giao nhận/nhập lại khi chấp nhận, không cộng vào bán được.

## 5. Kiểm soát và phần chưa thiết kế

- Mô hình không kết nối ngân hàng, cổng thanh toán, vận chuyển hay phần mềm kế toán; nhân viên ghi và xác minh bằng chứng theo SRS. Không lưu PAN, CVV, thông tin ngân hàng không cần thiết.
- Tên trường và kiểu là logic; enum vật lý, chỉ mục, chiến lược khóa đồng thời, lưu trữ file chứng từ, bảo mật, phân vùng và chính sách lưu giữ cần thiết kế kỹ thuật. Kiểm thử NFR chưa được thực hiện.
- Các khóa duy nhất tổng hợp/điều kiện ở DC không thể hiện đầy đủ bằng PK/UK đơn trường trong ERD; cần kiểm thử ở Phase 07.

Nguồn: [Business Rules](../02-yeu-cau-nghiep-vu/02-business-rules.md), [Tính toán đối soát](../02-yeu-cau-nghiep-vu/04-tinh-toan-va-doi-soat.md), [SRS](../04-dac-ta-yeu-cau/01-srs.md), [46 Use Case](../05-use-case/02-danh-muc-va-truy-vet.md).
