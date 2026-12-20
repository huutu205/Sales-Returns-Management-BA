# Danh mục quy tắc nghiệp vụ (Business Rules)

Phiên bản 0.2 · Baseline giả lập phục vụ các phase sau. **Cứng**: không được bỏ qua, kể cả quản lý. **Chính sách**: ngoại lệ chỉ được phép theo bảng quyết định, có phê duyệt độc lập.

## 1. Tài khoản, sản phẩm và kho

| Mã | Quy tắc | Loại |
|---|---|---|
| BR-01 | Chỉ tài khoản nhân viên hoạt động và có quyền tương ứng được thao tác; khách không có tài khoản. Quản trị kỹ thuật không mặc định được duyệt hoặc xác nhận tiền. | Cứng |
| BR-02 | Người gửi yêu cầu không được tự duyệt ngoại lệ, kể cả có nhiều vai trò. Nếu không có người duyệt độc lập, giữ chờ duyệt; không chuyển đến thực hiện. | Cứng |
| BR-03 | Mỗi SKU có mã duy nhất, giá không âm, chính sách đổi/trả và trạng thái. Không bán SKU ngừng kinh doanh; vẫn tra cứu và xử lý hóa đơn cũ. | Cứng |
| BR-04 | Tồn khả dụng = tồn vật lý bán được trừ giữ chỗ; không âm. Hàng đang giữ để kiểm tra không thuộc tồn cửa hàng; hàng không bán được không cấp để bán. | Cứng |
| BR-05 | Nhập tồn và điều chỉnh kho lưu SKU, lượng, lý do, người, thời gian; điều chỉnh do kho thực hiện sau quản lý duyệt và không được làm tồn khả dụng âm. Không xóa lịch sử biến động. | Cứng |
| BR-06 | Khách lẻ được phép không có hồ sơ; nếu khách đồng ý cung cấp thông tin thì chỉ ghi tên hiển thị và thông tin liên hệ cần thiết. Tra cứu theo quyền; khi hồ sơ không còn giao dịch trong 12 tháng thì đề xuất rà soát và ẩn/ẩn danh thông tin liên hệ không cần thiết, giữ khóa tham chiếu và lịch sử chứng từ. Đây là đề xuất mô phỏng, thời hạn lưu trữ thật cần xác nhận riêng. Dữ liệu prototype hoàn toàn giả lập. | Chính sách |

## 2. Bán hàng và hủy trước hoàn tất

| Mã | Quy tắc | Loại |
|---|---|---|
| BR-07 | Hóa đơn có ít nhất một dòng, số lượng nguyên dương, SKU đang bán, giá tại lúc chốt và giảm giá đã được quản lý cấu hình/cho phép. Không nhập giảm giá làm giá trị âm; không giảm quá tiền hàng. | Cứng |
| BR-08 | Khi chốt hóa đơn chờ thanh toán, giữ đủ tồn khả dụng và khóa giá/giảm giá; nếu sửa dòng/giá phải tính và xác nhận lại trước khi thu, thay giữ chỗ một cách nhất quán. Nếu thiếu tồn, không chốt. Giữ chỗ còn mở được rà soát cuối ca; chỉ giải phóng theo quyết định hủy hoặc điều chỉnh đã xác nhận, không tự động hết hạn khi tiền thu chưa rõ. | Cứng |
| BR-09 | Hóa đơn thông thường chỉ dùng một phương thức: tiền mặt hoặc chuyển khoản. Ghi nhận tiền thu ròng (tiền mặt nhận trừ tiền thối lại), đúng tổng phải thu; giao dịch 0 đồng không cần thu, vẫn hoàn tất nếu đủ điều kiện; ghi phương thức đã chọn để dùng khi có chênh lệch trong chuỗi đổi sau này. Không chấp nhận chuyển khoản chỉ dựa trên ảnh chưa xác minh. | Cứng |
| BR-10 | Chỉ hoàn tất khi xác minh đúng khoản phải thu (hoặc bằng 0) và giữ chỗ còn hiệu lực; xuất kho, giải phóng giữ chỗ, ghi doanh số đúng một lần. Hóa đơn hoàn tất bất biến; sửa sai qua nghiệp vụ được liên kết, không xóa. | Cứng |
| BR-11 | Hủy chỉ áp dụng hóa đơn chưa hoàn tất; nếu xác minh chưa thu, giải phóng giữ chỗ và hủy. Nếu khoản thu chưa rõ, chuyển đối soát; không đóng hủy trước khi xác minh. | Cứng |
| BR-12 | Nếu hủy hóa đơn có tiền đã thu, giải phóng giữ chỗ, tạo nghĩa vụ trả lại toàn bộ tiền thực thu sau quản lý duyệt độc lập, đóng hủy chỉ sau hoàn đủ; không phát sinh doanh số hoặc giá trị hàng trả. Sai số thu thiếu/thừa không hoàn tất bán; xử lý bằng đối soát rồi hủy/hoàn khoản đã thu và tạo hóa đơn mới nếu cần. | Cứng |

## 3. Điều kiện đổi/trả

| Mã | Quy tắc | Loại |
|---|---|---|
| BR-13 | Yêu cầu phải liên kết đúng hóa đơn hoàn tất và dòng SKU mua thực tế. Nếu mất chứng từ giấy, nhân viên tra cứu và quản lý xác nhận bằng chứng thay thế; không xác minh được hóa đơn/dòng hàng thì từ chối, không tạo giao dịch trả không nguồn. | Cứng + chính sách chứng từ |
| BR-14 | Hạn thông thường: ngày bán hoàn tất D là ngày 0; tiếp nhận tại quầy và giao hàng kiểm tra từ thời điểm hoàn tất đến trước 00:00 ngày D+8, múi giờ Asia/Ho_Chi_Minh (bao gồm hết ngày D+7). Quá hạn cần duyệt ngoại lệ; thời gian xử lý nội bộ không làm mất quyền đối với yêu cầu đã gửi đúng hạn. Hóa đơn đổi dùng ngày hoàn tất của hóa đơn đổi. | Chính sách |
| BR-15 | Kho xác minh đúng SKU, số lượng, tình trạng, lý do; hàng nguyên trạng, đầy đủ phụ kiện/bao bì theo nhóm được xử lý thông thường. Đồ dùng vệ sinh cá nhân đã mở, hàng sử dụng, thiếu phụ kiện/bao bì hoặc SKU không thuộc nhóm cho đổi trả thông thường cần quản lý xem xét; hàng hỏng nghi do lỗi sản phẩm cũng cần xem xét, không mặc định từ chối hay nhập lại bán được. Hàng không khớp SKU/dòng mua không được chấp nhận. | Cứng + chính sách |
| BR-16 | Lượng còn được gửi yêu cầu = lượng mua - lượng đã chấp nhận trả - lượng đang giữ hạn mức trong các yêu cầu gửi chưa kết thúc. Số lượng yêu cầu nguyên dương, không vượt phần còn lại; giữ/giải phóng hạn mức nhất quán để chặn hai yêu cầu đồng thời vượt lượng. | Cứng |
| BR-17 | Giá trị trả C được tính theo phần giá trị thực thanh toán đã phân bổ và cố định ở hóa đơn gốc; tổng giá trị đã trả + đang giữ không vượt giá trị dòng/hóa đơn còn được trả. Giảm giá và làm tròn theo [quy tắc tính](04-tinh-toan-va-doi-soat.md); không nhập tùy ý số tiền trả. | Cứng |
| BR-18 | Một yêu cầu chỉ liên kết một hóa đơn nguồn, có thể chọn nhiều dòng; loại yêu cầu là trả hoặc đổi. Khi gửi, lưu lượng, phần giá trị giữ, lý do, thời điểm và phiên bản chính sách; sửa nội dung trọng yếu trước khi chấp nhận phải đánh giá lại, thu hồi quyết định cũ nếu có và cập nhật giữ chỗ. Không sửa nội dung tiền/hàng khi đã xác minh thu thêm mà chưa thực hiện đổi; xử lý theo BR-28 trước khi lập yêu cầu khác. | Cứng |
| BR-19 | Hàng khách giao được ghi nhận đang giữ; yêu cầu bị từ chối/hủy trước chấp nhận phải trả hàng khách, giải phóng hạn mức và giữ chỗ hàng thay thế. Hàng chưa chính thức chấp nhận không tăng tồn cửa hàng. | Cứng |
| BR-20 | Khi chính thức chấp nhận giao dịch trả/đổi, tiêu thụ hạn mức trả và chuyển hàng đang giữ vào tồn bán được nếu kiểm tra đạt hoặc tồn không bán được nếu không đạt. Ghi nhận kho một lần, không phụ thuộc vào tiền hoàn đã xác minh. | Cứng |

## 4. Đổi sản phẩm và phê duyệt

| Mã | Quy tắc | Loại |
|---|---|---|
| BR-21 | Đổi được chọn một hoặc nhiều SKU thay thế đang bán, còn tồn. Giá thay thế S được chốt khi gửi yêu cầu theo giá/giảm giá hợp lệ; giữ chỗ và xác nhận với khách. Nếu hết hàng, chưa gửi/không thực hiện đổi; khách chọn SKU khác hoặc chuyển sang trả (cần tính, đánh giá lại và xác nhận trước khi chấp nhận). | Cứng + chính sách |
| BR-22 | Giá trị áp dụng cho hàng thay thế = min(C,S); thu thêm T = max(S-C,0), hoàn F = max(C-S,0). Trả hàng dùng S = 0; loại yêu cầu do lựa chọn nghiệp vụ, không suy ra chỉ từ giá S (SKU thay thế có thể giá 0). Không đồng thời thu thêm và hoàn trong một yêu cầu. | Cứng |
| BR-23 | Nếu T > 0, xác minh khoản thu thêm đúng T trước khi thực hiện đổi. Khi thực hiện, nhận hàng trả, tiêu thụ hạn mức, xuất hàng thay thế và tạo hóa đơn đổi liên kết đúng một lần. Hóa đơn đổi ghi S, tín dụng đổi min(C,S) và T; không ghi tín dụng đổi là tiền thu mới. Nếu F > 0, tạo nghĩa vụ hoàn; có thể giao hàng thay thế sau khi đổi được thực hiện, dù tiền hoàn chưa xác minh. | Cứng |
| BR-24 | Hóa đơn đổi đã hoàn tất là nguồn hợp lệ cho yêu cầu tiếp theo, áp dụng thời hạn/chính sách tương tự, giá trị trả tính từ giá trị được tài trợ trên hóa đơn đó. Tín dụng đổi đã dùng ở hóa đơn nguồn bị tiêu thụ; liên kết chuỗi không được tạo thêm hạn mức trên hóa đơn nguồn. | Cứng |
| BR-25 | Nếu chính sách thông thường không đạt nhưng hóa đơn, SKU, lượng, giá trị, quyền, chứng từ thay thế và các kiểm soát cứng vẫn hợp lệ, chuyển quản lý duyệt. Quản lý ghi lý do; không được bỏ qua kiểm soát cứng. Nếu không đủ kiểm soát cứng, từ chối hoặc chờ bổ sung/đối soát tùy trường hợp. | Chính sách |
| BR-26 | Hạn mức quản lý: F của yêu cầu hiện tại cộng toàn bộ F đang giữ ở yêu cầu gửi khác và F của giao dịch đã chấp nhận (kể cả chưa hoàn) trên cùng hóa đơn nguồn. Nếu F > 0 và tổng > 2.000.000 đ, hoặc có ngoại lệ chính sách, phải duyệt; bằng đúng ngưỡng không kích hoạt do số tiền. Cập nhật kiểm tra/giữ số tiền cùng hạn mức lượng; hủy/từ chối trước chấp nhận giải phóng. Nếu tổng của tất cả yêu cầu đang mở thay đổi và vượt ngưỡng, mọi yêu cầu hoàn tiền F > 0 còn chưa chấp nhận phải được đánh giá lại trước khi thực hiện. | Chính sách |
| BR-27 | Người kiểm tra xử lý thông thường nếu không cần quản lý; ngoại lệ phải có quyết định của người duyệt độc lập. Từ chối ghi lý do, trả hàng; khi duyệt chỉ cho phép nội dung đã đánh giá. Không thực hiện khi thiếu phê duyệt, điều kiện cứng thay đổi hoặc hàng thay thế không đủ. | Cứng |
| BR-28 | Hủy yêu cầu chỉ trước chấp nhận. Nếu đã thu thêm tiền khi đổi nhưng chưa thực hiện, nếu hủy phải tạo nghĩa vụ hoàn toàn bộ khoản thực thu thêm sau quản lý duyệt độc lập, giữ hồ sơ đến đối soát xong; giải phóng phần giữ chỗ/hạn mức khi quyết định không thực hiện đổi, trả hàng khách. Sau khi chấp nhận không hủy trực tiếp hoặc đổi loại: xử lý yêu cầu đối soát/điều chỉnh ngoài luồng MVP có kiểm soát. | Cứng |

## 5. Hoàn tiền và đối soát

| Mã | Quy tắc | Loại |
|---|---|---|
| BR-29 | Mỗi nghĩa vụ hoàn có ID, nguồn duy nhất (yêu cầu trả/đổi đã chấp nhận hoặc hủy có thu tiền), số phải hoàn cố định và số đã xác minh hoàn. F = 0 không tạo nghĩa vụ hoàn. Hoàn do hủy là tiền thực thu cần trả lại, không phải giá trị hàng trả. | Cứng |
| BR-30 | Kế toán thực hiện/xác minh hoàn ngoài hệ thống theo phương thức gốc. Với hóa đơn đổi, phương thức gốc được kế thừa, khoản thu thêm dùng cùng phương thức đó. Chuyển khoản chỉ ghi nhận hoàn khi có chứng từ xác minh tài khoản nhận phù hợp nguồn; tiền mặt cần chứng từ xác nhận chi. Không tích hợp chuyển tiền thật hay tự đổi phương thức trong MVP; không thể xác minh nguồn thì đối soát, chưa chi. | Cứng + chính sách |
| BR-31 | Mỗi lần chi có tham chiếu duy nhất, số tiền và kết quả. Số xác minh hoàn thành cộng số đang chờ xác minh (giữ số tiền) không vượt nghĩa vụ. Chỉ một lần chi chưa rõ kết quả tại một thời điểm; không gửi lại nếu chưa biết tiền đã chi hay chưa. | Cứng |
| BR-32 | Lỗi xác định chưa chi: ghi thất bại và giải phóng số tiền giữ, cho phép thử lại với tham chiếu mới và số còn phải hoàn. Kết quả chưa rõ/lệch: giữ khoản, đối soát; nếu xác minh đã chi ghi thành công một lần, nếu chắc chắn chưa chi mới ghi thất bại. Khoản chi thực tế sai số phải ghi nhận sai lệch riêng và chuyển quản lý/kế toán xử lý ngoài luồng MVP, không đánh dấu nghĩa vụ đã đủ khi chưa đối soát; không xóa dấu vết. | Cứng |
| BR-33 | Nghĩa vụ hoàn thành chỉ khi tổng tiền xác minh hoàn = số phải hoàn và không còn sai lệch/chưa rõ. Có thể hoàn nhiều phần đã xác minh. Yêu cầu chấp nhận có F > 0 chỉ đóng hoàn tất sau đủ tiền; nếu F = 0 đóng sau thực hiện hàng. Hủy có thu tiền chỉ đóng hủy sau hoàn đủ. | Cứng |
| BR-34 | Thao tác nhạy cảm ghi người, thời điểm, hành động, ID nguồn, trạng thái trước/sau, lý do khi từ chối/ngoại lệ/điều chỉnh, tham chiếu chứng từ khi có; không xóa lịch sử và không sử dụng thông tin khách thật trong case study. | Cứng |

## 6. Báo cáo

| Mã | Quy tắc | Loại |
|---|---|---|
| BR-35 | Doanh số nghiệp vụ = tổng giá trị hóa đơn hoàn tất trong kỳ (gồm hóa đơn đổi); giá trị hàng trả = tổng C của yêu cầu được chính thức chấp nhận trong kỳ; doanh thu thuần nghiệp vụ = doanh số - giá trị hàng trả. Không lấy số tiền hoàn F thay cho C, không ghi hủy trước hoàn tất vào doanh số/giá trị hàng trả. Có thể âm trong kỳ nếu trả hàng từ kỳ trước. | Cứng |
| BR-36 | Dòng tiền thuần = tổng thu tiền thực tế đã xác minh trong kỳ - tổng chi hoàn thực tế đã xác minh trong kỳ; ghi nhận cả hủy/thu thêm, không tính tín dụng đổi là tiền thu. Khoản còn phải hoàn tại thời điểm chốt = tổng nghĩa vụ đã phát sinh đến thời điểm đó - tổng tiền đã xác minh và đối chiếu hợp lệ cho từng nghĩa vụ; đánh dấu khoản chưa rõ/sai lệch riêng, không trừ khoản chưa đối chiếu hợp lệ. Nếu phát hiện khoản chi thực tế sai lệch, ghi riêng dòng tiền thực tế và khoản chưa đối soát, không tự động cấn trừ nghĩa vụ. | Cứng |
| BR-37 | Tất cả báo cáo dùng múi giờ Asia/Ho_Chi_Minh, theo thời điểm sự kiện phát sinh/xác minh đã định nghĩa, lọc ngày và trạng thái rõ. Thống kê tồn tách bán được, giữ chỗ, không bán được và hàng khách đang giữ; số lượng đang giữ không cộng vào tồn cửa hàng. Tuổi yêu cầu mở tính từ lúc gửi đến thời điểm xem; yêu cầu đóng dùng thời gian từ lúc gửi đến khi đóng. | Cứng |

## 7. Ràng buộc mô phỏng

Hạn 7 ngày và ngưỡng 2 triệu là chính sách giả lập, có thể đổi qua nhật ký quyết định. Quy tắc thời gian, phê duyệt và kiểm soát tiền được cụ thể hóa ở bảng quyết định. Bất kỳ luật, quy định thuế, quyền người tiêu dùng hay chính sách doanh nghiệp thực tế nào đều cần khảo sát riêng trước khi sử dụng ngoài mục đích Portfolio.
