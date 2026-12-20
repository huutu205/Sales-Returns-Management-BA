# Dữ liệu nghiệp vụ và yêu cầu giao diện

**Phiên bản 0.4.** Mô hình thông tin logic dùng để đặc tả và kiểm tra nghiệp vụ. Không phải ERD vật lý, kiểu SQL hay mẫu giao diện đã triển khai; Phase 06 sẽ chuẩn hóa mô hình dữ liệu và Phase 08 thiết kế UI.

## 1. Đối tượng và trường thông tin tối thiểu

Các đối tượng có ID ổn định; người dùng không tự sửa ID nguồn. Các trường số tiền tính theo VND nguyên, số lượng theo đơn vị SKU là số nguyên; ghi thời điểm sự kiện và thời điểm ghi nhận/xác minh riêng nếu khác nhau.

| Đối tượng | Thông tin nghiệp vụ cần lưu | Liên kết và ràng buộc |
|---|---|---|
| Nhân viên và quyền | ID, tên hiển thị, trạng thái, vai trò, hiệu lực, căn cứ cấp quyền | Liên kết người thực hiện trong mọi hồ sơ; vô hiệu không xóa lịch sử. FR-01–FR-04 |
| Nhóm hàng, SKU | Mã duy nhất, tên, đơn vị, trạng thái, nhóm, chính sách | SKU ngừng bán không chọn cho giao dịch mới nhưng tồn/chứng từ vẫn truy được. FR-05–FR-07 |
| Cấu hình giá/giảm/chính sách | ID/phiên bản hiệu lực, mức/điều kiện giảm, giá, điều kiện nhóm, tác nhân cập nhật | Hóa đơn/yêu cầu lưu phiên bản áp dụng và giá chốt, không tính lại theo cấu hình hiện tại. FR-06, FR-14, FR-23 |
| Khách tùy chọn | ID, tên hiển thị, liên hệ tối thiểu theo đồng ý, cờ rà soát/ẩn thông tin | Hóa đơn có thể không liên kết khách; lưu tham chiếu và lịch sử khi ẩn liên hệ. FR-12 |
| Hóa đơn | ID, loại bán/đổi, thời điểm chốt/hoàn tất, người tạo, khách tùy chọn, phương thức, tổng tiền, giảm giá, trạng thái; nguồn đổi nếu có | Hóa đơn gồm ít nhất một dòng; hóa đơn đổi liên kết yêu cầu và hóa đơn nguồn, có K, T, S; hoàn tất bất biến. FR-13–FR-20, FR-35 |
| Dòng hóa đơn và phân bổ | ID dòng, SKU, lượng, giá lúc chốt, giảm dòng/giảm hóa đơn phân bổ, giá trị ròng; thứ tự/giá trị đơn vị logic | Tổng giá trị các đơn vị bằng giá trị dòng; tổng các dòng bằng giá trị hóa đơn; phân bổ xác định theo Phase 02; không ép mọi đơn vị có giá giống nhau. FR-14, FR-24 |
| Quyền trả và giữ vị trí | ID dòng gốc, các vị trí đơn vị được yêu cầu, giá trị tương ứng, yêu cầu/phiên bản giữ, trạng thái giữ/đã tiêu thụ/đã giải phóng | Không một vị trí được giữ hoặc tiêu thụ cho hai yêu cầu đang hiệu lực; tổng lượng và giá trị giữ + đã dùng không vượt mua. FR-24, FR-27, FR-28, FR-34 |
| Sổ tồn và giữ chỗ | SKU, biến động B/R/U, lượng, trước/sau, nguồn giữ, tham chiếu nghiệp vụ, người, thời điểm, lý do | B = tồn bán được; R = đã giữ, U = không bán được; 0 ≤ R ≤ B, U ≥ 0. Q theo hồ sơ khách, không cộng vào tồn cửa hàng. Biến động chỉ ghi theo sự kiện hợp lệ. FR-08–FR-11, FR-15, FR-34, FR-35 |
| Phiếu điều chỉnh | ID, SKU, số mục tiêu/thay đổi, nhóm tồn, lý do, người đề nghị, bằng chứng, duyệt và thực hiện | Không chỉnh trực tiếp lượng B/R/U; phiếu duyệt còn hiệu lực, kiểm số dư khi thực hiện, giữ lịch sử. FR-10, FR-11 |
| Yêu cầu đổi/trả và dòng | ID, loại, hóa đơn nguồn duy nhất, thời điểm tiếp nhận/gửi/chấp nhận, lý do, phiên bản, các dòng và vị trí trả, hàng thay thế, C/S/K/T/F, X khi phân loại, trạng thái | Lượng và giá trị từ nguồn; không nhập F tùy ý. Thay thế lưu SKU, giá chốt, lượng và giữ chỗ. Phiên bản đã thu/xác minh không sửa trọng yếu. FR-21–FR-35 |
| Kiểm tra và bàn giao vật lý | ID, SKU, lượng, tình trạng, Q, người giao/nhận/kiểm, thời điểm, bằng chứng, kết quả, việc mở | Hàng khách giữ là Q, không thuộc B/U trước chấp nhận; khi chấp nhận phải có phân loại và ghi nhận riêng phần giao thực tế. FR-22, FR-36 |
| Quyết định phê duyệt | ID, nguồn/phiên bản, loại, căn cứ/ngưỡng, người gửi, người duyệt, lý do, thời điểm, kết quả/hiệu lực | Người duyệt khác người gửi; quyết định cũ không dùng cho phiên bản bị thay hoặc căn cứ không còn đúng. FR-10, FR-29, FR-30 |
| Ghi nhận thu | ID, nguồn, khoản dự kiến, khoản thực tế (ròng), phương thức, thời điểm, chứng từ, kết quả xác minh | Không ghi nhận hai lần cùng chứng từ/sự kiện; khoản chưa rõ khóa thu lại và xử lý nguồn; sai lệch không hoàn tất hóa đơn. FR-16, FR-17, FR-32 |
| Nghĩa vụ hoàn | ID, loại nguồn + ID nguồn duy nhất, N cố định, phương thức gốc, P, H, số còn phải hoàn, trạng thái và thời điểm | N > 0; một nguồn chỉ tạo một nghĩa vụ; P + H ≤ N. F = 0 không tạo. Số còn phải hoàn = N − P, H chưa phải tiền đã hoàn. FR-38–FR-44 |
| Lần chi hoàn | ID/tham chiếu duy nhất, nghĩa vụ, số dự kiến, H, số thực chi, kết quả, chứng từ, thời gian chi/xác minh | Một nghĩa vụ tối đa một lần chưa rõ tại thời điểm; chỉ ghi P khi xác minh đúng và chưa ghi; không chi lại khi chưa rõ. FR-40–FR-42 |
| Sự việc đối soát | ID, loại thu/chi/tồn/bàn giao, nguồn, sai lệch dự kiến và thực tế, người xử lý, bằng chứng, quyết định/trạng thái | Không tự cấn trừ P hay sửa sổ. Dòng tiền thực tế có căn cứ ghi riêng; sự việc kết thúc có lý do. FR-17, FR-43, FR-48 |
| Nhật ký | ID sự kiện, tác nhân, nguồn, hành động, giá trị hoặc trạng thái trước/sau, lý do, thời điểm, tham chiếu | Bảo vệ khỏi sửa/xóa bởi người nghiệp vụ; không ghi bí mật/thông tin liên hệ không cần thiết. FR-04 |

## 2. Kiểm soát, thời điểm và dữ liệu tính toán

- **Tiền:** giá trị không âm trên dòng, tổng giảm không vượt tiền hàng, tổng hóa đơn bằng tổng phân bổ. Tách tiền thực trả/thu với tín dụng đổi K. Không dùng số thập phân tiền khi chia: dùng quy tắc phân bổ số nguyên từ [Phase 02](../02-yeu-cau-nghiep-vu/04-tinh-toan-va-doi-soat.md).
- **Kho:** giữ chỗ bán và hàng đổi chiếm cùng tồn khả dụng; giữ vị trí trả là tài nguyên khác, không phải giữ tồn. Chốt giá, giữ/giải phóng, tiêu thụ và ghi sổ phải chống ghi lặp.
- **Tiền hoàn:** số thực chi có thể lệch nên lưu riêng sự kiện thực tế; không cưỡng ép số thực chi vào N hoặc P. P chỉ là phần đối chiếu hợp lệ. Sự kiện bên ngoài đã xảy ra không được xóa để làm đẹp báo cáo.
- **Thời điểm:** lưu thời điểm thực tế của tiếp nhận hàng, giao dịch, chấp nhận, thu/chi và thời điểm xác minh/ghi sổ. Ngày nghiệp vụ quy đổi Asia/Ho_Chi_Minh. Báo cáo doanh số theo hoàn tất, C theo chấp nhận; thu/chi theo sự kiện tiền thực tế có xác minh. Bằng chứng đến muộn phải cập nhật theo kỳ sự kiện đúng và ghi lịch sử điều chỉnh, không tự biến thành doanh số kỳ xác minh. Báo cáo nghĩa vụ tại thời điểm chốt tính từ sự kiện đã phát sinh và đối chiếu có căn cứ; hiển thị thời điểm lập báo cáo và giới hạn dữ liệu.
- **Bảo mật:** dùng mã chứng từ giả lập, không cần số tài khoản/ảnh thật trong repo; kiểm tra phù hợp nguồn bằng chứng theo nghiệp vụ; chỉ hiển thị dữ liệu cần thiết theo quyền.

## 3. Màn hình và hành động chính

Danh mục dưới đây là yêu cầu giao diện chức năng, chưa phải wireframe. Menu thay đổi theo vai trò, nhưng API/xử lý đích vẫn kiểm quyền độc lập.

| Màn hình | Nội dung chính | Vai trò sử dụng | FR |
|---|---|---|---|
| Đăng nhập / tài khoản | Đăng nhập, thoát, trạng thái tài khoản; quản trị quyền tại mục riêng | Nhân viên; QT quản trị | FR-01, FR-02, FR-03 |
| Tổng quan công việc | Việc cần xử lý theo quyền: hóa đơn, yêu cầu, kho, đối soát, chờ duyệt | TN, DT, KHO, QL, KT | FR-37, FR-39, FR-48 |
| Sản phẩm và giá | Bảng SKU, nhóm, giá, điều kiện, trạng thái, lịch sử hiệu lực | QL, TN/DT/KHO xem | FR-05, FR-06, FR-07 |
| Tồn kho và biến động | B, R, U, khả dụng, Q riêng; phiếu nhập/điều chỉnh, nhật ký | KHO, QL | FR-08, FR-09, FR-10, FR-11 |
| Khách hàng | Khách lẻ mặc định, tra cứu hồ sơ tùy chọn, ẩn thông tin không cần | TN, DT, QL | FR-12 |
| Bán hàng tại quầy | Chọn hàng, giá/giảm, tổng, giữ tồn, phương thức, xác minh thu, hoàn tất/hủy | TN; KT đối soát | FR-13–FR-20 |
| Tra hóa đơn | Lọc ngày/mã, trạng thái, chi tiết dòng, lượng/giá trị còn trả, chuỗi đổi | TN, DT, QL, KT, KHO theo quyền | FR-19, FR-21, FR-24 |
| Đổi trả | Tìm nguồn, chọn lý do/dòng, kiểm hàng, chính sách, phương án và giá trị C/S/K/T/F, gửi, bàn giao | DT, KHO, TN theo bước | FR-21–FR-28, FR-31–FR-37 |
| Phê duyệt | Hàng đợi, căn cứ, X, phiên bản, lý do, duyệt/từ chối | QL độc lập | FR-10, FR-20, FR-29, FR-30, FR-33 |
| Hoàn tiền và đối soát | Nghĩa vụ N/P/H, còn phải hoàn, lần chi, chứng từ, kết quả/sai lệch, việc mở | KT, QL xem và xử lý liên quan | FR-38–FR-44 |
| Báo cáo và cuối ca | Lọc ngày, các chỉ số nghiệp vụ và dòng tiền riêng, tồn, sự việc, đối chiếu nguồn | QL, KT, các vai trò theo phần việc | FR-45–FR-48 |
| Nhật ký | Lịch sử theo ID và phạm vi dữ liệu | QT, QL, KT | FR-04 |

## 4. Nguyên tắc trình bày tiếng Việt

- Nền nhẹ, chữ đậm dễ đọc; bảng ưu tiên cột nghiệp vụ, bộ lọc và trạng thái; tiền căn phải, mã và ngày nhất quán.
- Màu đề xuất: nền #F5F7FA, chữ #263342, hành động chính #28475F; trạng thái cảnh báo dùng màu tiết chế và luôn có nhãn tiếng Việt. Tỷ lệ tương phản kiểm tra trong Phase 08, không chỉ chọn màu theo cảm quan.
- Hành động chưa đủ điều kiện bị chặn và có lý do; xác nhận thao tác ghi sổ/duyệt/chi, chỉ rõ hậu quả và ID nguồn. Không hiển thị “Đã hoàn tất” khi tiền hoặc hàng còn việc chờ.
- Nhãn phân biệt **Giá trị hàng trả**, **Tiền cần hoàn**, **Đã xác minh hoàn**, **Đang xác minh**, **Còn phải hoàn**; không rút tất cả thành “Đã hoàn”.
- Cho phép cập nhật dữ liệu khi xảy ra xung đột; không tự thử lại thao tác không thể đảo ngược.

| Tình huống | Thông báo mẫu và cách xử lý |
|---|---|
| Thiếu tồn | “Tồn khả dụng không đủ. Vui lòng giảm số lượng hoặc chọn sản phẩm khác.” Không chốt. |
| Vị trí trả đã giữ | “Một phần hàng đã được giữ cho yêu cầu khác. Vui lòng tải lại số lượng còn được trả.” Không ghi trùng. |
| Hết hạn | “Yêu cầu ngoài hạn thông thường. Cần quản lý xem xét nếu đủ điều kiện khác.” Cho gửi duyệt khi phù hợp. |
| Tự duyệt | “Bạn là người gửi yêu cầu này. Cần quản lý khác phê duyệt.” Không chuyển trạng thái. |
| Duyệt hết hiệu lực | “Thông tin hoặc hạn mức đã thay đổi. Vui lòng đánh giá và gửi duyệt lại.” Không chấp nhận phiên bản cũ. |
| Thu chưa rõ | “Chưa xác minh được giao dịch thu. Không thu lại; chuyển đối soát.” Giữ trạng thái và tài nguyên. |
| Chi chưa rõ | “Đang đối soát lần chi trước. Vui lòng xác minh chứng từ trước khi tạo lần chi mới.” Khóa lần mới. |
| Sai lệch chi | “Số thực chi không khớp. Ghi nhận sai lệch, chuyển xử lý; nghĩa vụ chưa được đối chiếu đủ.” Không tự cấn trừ. |
| Không có quyền | “Bạn không có quyền thực hiện thao tác này.” Không lộ thông tin hồ sơ ngoài quyền. |
| Đã ghi / kết nối gián đoạn | “Kiểm tra lại trạng thái hồ sơ theo mã trước khi tiếp tục.” Tải kết quả theo ID, không thao tác ghi mù. |

Liên kết: [FR](02-yeu-cau-chuc-nang.md) · [NFR](03-yeu-cau-phi-chuc-nang.md) · [Phân quyền và trạng thái](04-phan-quyen-va-trang-thai.md).
