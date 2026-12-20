# Non-functional Requirements — Yêu cầu phi chức năng

**Phiên bản 0.4.** Các chỉ tiêu dưới đây là mục tiêu đề xuất của MVP, không phải số liệu đo hoặc cam kết SLA với doanh nghiệp. M = bắt buộc cho MVP đích; S = nên có. Prototype có thể chỉ mô phỏng hành vi; không được dùng kết quả trình diễn UI để chứng nhận bảo mật, tải, độ bền dữ liệu hay phục hồi.

## 1. Điều kiện đo

- Môi trường thử nghiệm chuẩn hóa: ghi rõ cấu hình máy chủ, cơ sở dữ liệu, trình duyệt, phiên bản ứng dụng, trạng thái cache và độ trễ mạng khi chạy kiểm thử. Mục tiêu là tại môi trường thử đã thống nhất, không suy rộng ra môi trường triển khai.
- Bộ dữ liệu tổng hợp: 5.000 SKU, 20.000 hóa đơn, 3.000 yêu cầu đổi/trả, tối đa 10 nhân viên đồng thời; gồm SKU ngừng bán, trả một phần, nhiều lần hoàn và hồ sơ chưa rõ. Không dùng thông tin khách thật.
- p95 là phân vị 95% thời gian phản hồi đo từ lúc gửi thao tác đến lúc hệ thống trả kết quả; không tính thời gian con người kiểm hàng, chờ duyệt/chờ chứng từ ngoài hệ thống. Không bỏ qua mẫu thất bại khi báo cáo lỗi.
- Các kịch bản nghiệm thu cụ thể và môi trường sẽ được chuẩn hóa ở Phase 07; các mục tiêu chưa đạt cần được báo cáo kèm bằng chứng, không tự hạ ngưỡng.

## 2. Danh sách NFR

| ID / ưu tiên | Thuộc tính | Yêu cầu có thể kiểm tra | Phương pháp và tiêu chí nghiệm thu dự kiến |
|---|---|---|---|
| NFR-01 — M | Hiệu năng | Tra cứu danh mục, hóa đơn, yêu cầu/ nghĩa vụ p95 ≤ 2 giây; thao tác ghi thông thường p95 ≤ 3 giây; báo cáo khoảng 31 ngày p95 ≤ 5 giây theo tải mục 1. | Chạy từng nhóm 100 thao tác trở lên sau khi chuẩn bị dữ liệu; đo p95, lỗi và độ trễ. Các ngưỡng đạt, không có lỗi làm sai số liệu; báo cáo thiết bị, mạng và cấu hình. |
| NFR-02 — M | Đồng thời và dung lượng | Tại tải mục 1, nhiều người có thể sử dụng đồng thời; xung đột cùng SKU, vị trí trả, hạn mức hoàn được giải quyết mà không vượt tồn/vượt quyền lợi. | Cho 10 phiên thao tác hỗn hợp trong 30 phút, kèm kiểm thử cạnh tranh cùng tài nguyên. Không tồn âm, không trả/chi trùng, không vượt số dư hoặc ghi nhận trùng; yêu cầu thua cạnh tranh nhận thông báo cập nhật dữ liệu. |
| NFR-03 — M | Nhất quán giao dịch | Chốt bán/chấp nhận đổi trả, biến động kho, tiêu thụ quyền trả và tạo nghĩa vụ liên quan phải nhất quán toàn bộ hoặc không ghi một phần. Sự kiện tiền bên ngoài được đối soát, không giả định rollback được tiền thật. | Giả lập lỗi tại từng điểm giữa thao tác nguyên tử; so trạng thái trước–sau và sổ biến động. Không có hóa đơn/nguồn/nghĩa vụ mồ côi; khoản tiền có bằng chứng nhưng kết quả chưa rõ phải vào đối soát. |
| NFR-04 — M | Độ tin cậy và chống lặp | Mỗi yêu cầu ghi, thu, chi hoặc chấp nhận có khóa định danh ổn định. Gửi lại cùng khóa không được tạo hiệu lực lần hai; kết quả không rõ phải được khóa và xác minh trước lần chi/thu mới. | Gửi lại 10 lần cùng yêu cầu, ngắt kết nối sau khi đã ghi, tải lại. Chỉ một hiệu lực tài chính/kho; trường hợp không rõ hiển thị chờ xác minh, không tự tái chi. |
| NFR-05 — M | Phân quyền | Hệ thống đích kiểm tra danh tính, hành động và phạm vi đối tượng ở phía xử lý tin cậy trên mọi yêu cầu; mặc định từ chối; chống tự duyệt kể cả kiêm nhiệm. | Thử truy cập ID khác phạm vi, gọi trực tiếp thao tác ghi và duyệt từ vai trò không hợp lệ, thu hồi quyền đang dùng. Không có thao tác trái quyền thành công, quyền mới có hiệu lực ở lần yêu cầu tiếp theo. Prototype chỉ thể hiện phân quyền demo. |
| NFR-06 — M | Xác thực và phiên | MVP phải bảo vệ bí mật xác thực, không lưu mật khẩu dạng rõ, thu hồi phiên khi đăng xuất/khóa tài khoản, kết thúc phiên sau 30 phút không hoạt động; giới hạn 5 lần xác thực sai trong 15 phút trên tài khoản. | Kiểm tra lưu trữ, nhật ký, hết hạn và phiên bị thu hồi; lần thử vượt giới hạn bị hạn chế và có hướng dẫn tiếng Việt. Dữ liệu xác thực demo phải độc lập; không khẳng định prototype có bảo mật sản xuất. |
| NFR-07 — M | Riêng tư dữ liệu | Chỉ lưu trường khách tối thiểu có mục đích nghiệp vụ, hạn chế xem theo vai trò, không đưa thông tin liên hệ đầy đủ hoặc bí mật vào log, báo cáo không cần thiết. Dữ liệu mẫu hoàn toàn giả lập. | So dữ liệu đầu vào, màn hình, bản xuất và log; không thấy dữ liệu thật, mật khẩu hoặc mã xác thực; KT/KHO không xem liên hệ khách không cần thiết. Chính sách lưu giữ cuối cùng cần stakeholder xác nhận. |
| NFR-08 — M | Khả năng kiểm toán | Các giao dịch nhạy cảm phải có lịch sử tác nhân, thời điểm, nguồn, hành động, lý do và giá trị/trạng thái liên quan; người dùng nghiệp vụ không được sửa/xóa lịch sử này. | Chọn tối thiểu 20 sự kiện gồm giá, tồn, duyệt, thu, chi, chỉnh quyền; truy vết đầy đủ từ chứng từ. Thử sửa/xóa lịch sử bằng quyền vận hành phải thất bại. |
| NFR-09 — M | Khôi phục phiên làm việc | Sau tải lại hoặc gián đoạn ngắn, hồ sơ đã ghi có thể tra lại bằng ID; không tự chuyển trạng thái, phát sinh chi hoặc xóa giữ chỗ khi chưa có căn cứ. | Ngắt và khởi động lại trong kịch bản lưu nháp, giữ tồn, đang xác minh thu/chi. Mọi hồ sơ đã lưu đọc được; trạng thái chưa rõ tiếp tục bị chặn. Thông báo sự cố có bước xử lý. |
| NFR-10 — S | Sao lưu và phục hồi | Mục tiêu MVP: bản sao lưu hằng ngày, RPO ≤ 24 giờ, RTO ≤ 4 giờ khi diễn tập. Sau phục hồi phải khóa giao dịch tiền chưa được đối soát lại với bằng chứng thực tế, tránh trả lặp. | Diễn tập phục hồi bộ dữ liệu thử có giao dịch dở dang; đo điểm và thời gian khôi phục, kiểm tra đối chiếu. Không mở thu/chi liên quan chưa xác minh. Chưa bao gồm hạ tầng sao lưu thật của prototype. |
| NFR-11 — M | Ngôn ngữ và định dạng | Màn hình, trạng thái, lỗi, hướng dẫn bằng tiếng Việt có dấu. Tiền nguyên đồng VND, hiển thị dạng 1.250.000 ₫; ngày dd/MM/yyyy; thời gian nghiệp vụ theo Asia/Ho_Chi_Minh. | Kiểm tra nhãn, tìm kiếm tên có dấu, nhập/hiển thị số tiền, ranh giới ngày D+7 và báo cáo kỳ. Không làm tròn sang nghìn hoặc lệch ngày khi đổi múi giờ máy. |
| NFR-12 — M | Dễ sử dụng | Hành động chính rõ; hiển thị nguồn, trạng thái, khoản cần thu/hoàn và bước tiếp theo, xác nhận trước tác vụ không thể đảo ngược. UI sáng trung tính, không dùng màu rực rỡ. | Review 5 nhiệm vụ có dữ liệu mẫu: bán, tìm hóa đơn, gửi trả, tìm việc chờ duyệt, xem hoàn. Mục tiêu ít nhất 4/5 nhiệm vụ hoàn thành trong ≤ 2 phút/nhiệm vụ bởi người review được hướng dẫn ngắn, không có lỗi nghiệp vụ nghiêm trọng. Chưa có thử nghiệm người dùng thực tế. |
| NFR-13 — M | Khả năng tiếp cận | Tương phản chữ thường mục tiêu ≥ 4,5:1; thao tác cơ bản bằng bàn phím; focus nhìn thấy; trạng thái không chỉ thể hiện qua màu; phóng 200% vẫn đọc được, bảng dài có cuộn phù hợp. | Dùng công cụ đo tương phản và review bàn phím/zoom trên màn hình trọng yếu; xác định lỗi cụ thể và sửa. Đây là tiêu chí thiết kế, không phải chứng nhận tiêu chuẩn. |
| NFR-14 — S | Tương thích | Ưu tiên trình duyệt Chrome, Edge desktop phiên bản ổn định tại thời điểm thử; màn hình từ 1280×720. Bảng chi tiết có cuộn nếu cần, không che nút thao tác chính. | Chạy luồng bán/đổi/hoàn, kiểm tra nhãn, biểu mẫu, cuộn và báo cáo trên hai trình duyệt/kích thước. Ghi phiên bản thực tế; điện thoại chưa là yêu cầu nghiệm thu chính. |
| NFR-15 — M | Khả năng bảo trì và an toàn trình diễn | ID yêu cầu, truy vết, phiên bản và dữ liệu mẫu tái tạo được; tách demo khỏi dữ liệu hiện trường, không tích hợp giao dịch tiền thật hoặc gửi thông báo thật; không lưu bí mật trong Git. | Review Git, hướng dẫn và dữ liệu mẫu; dựng lại demo từ nguồn khi có prototype. Kiểm tra không chứa token/thông tin khách thật, yêu cầu có truy vết và nút thu/chi chỉ minh họa ghi nhận. |

## 3. Phạm vi đánh giá theo giai đoạn

| Giai đoạn | Bằng chứng phù hợp |
|---|---|
| Phase 04 | Review NFR có ngưỡng, điều kiện và phương pháp; chưa thực thi kiểm thử ứng dụng. |
| Phase 08 | Review ngôn ngữ, bố cục, bàn phím, tương phản, luồng mẫu và thông báo; ghi rõ giới hạn prototype. |
| MVP triển khai tương lai | Kiểm thử phân quyền phía xử lý, tính nguyên tử, tải, phục hồi, log và bảo mật với dữ liệu thử; không suy ra từ ảnh UI hoặc tài liệu. |

[Truy vết yêu cầu chất lượng](06-ma-tran-truy-vet.md) · [Checklist Phase 04](07-kiem-tra-phase-04.md)
