# Phân quyền, trách nhiệm và vòng đời hồ sơ

**Phiên bản 0.4.** Ma trận là yêu cầu của hệ thống đích, không phải chứng minh đã có cơ chế phân quyền. Vai trò theo [Stakeholder](../01-khoi-tao/03-stakeholders.md); quy tắc theo [Business Rules](../02-yeu-cau-nghiep-vu/02-business-rules.md).

## 1. Ma trận quyền nghiệp vụ

Ký hiệu: **T** = thực hiện trong phạm vi; **X** = xem/tra cứu; **D** = quyết định/phê duyệt; **—** = không cấp mặc định. HT thực thi tự động sau thao tác hợp lệ. Một vai trò xem không đồng nghĩa được sửa hoặc xuất dữ liệu nhạy cảm.

| Hành động (FR) | QT | QL | TN | DT | KHO | KT |
|---|---|---|---|---|---|---|
| Đăng nhập, đăng xuất (FR-01) | T | T | T | T | T | T |
| Yêu cầu cấp/thu hồi quyền (FR-02) | X | D | — | — | — | — |
| Quản lý tài khoản và quyền có căn cứ (FR-02) | T | X | — | — | — | — |
| Tra nhật ký (FR-04) | X | X | — | — | — | X |
| Quản lý SKU, giá, chương trình, chính sách (FR-05, FR-06) | — | T | — | — | — | — |
| Tra sản phẩm/tồn khả dụng (FR-07, FR-08) | — | X | X | X | X | — |
| Nhập hàng (FR-09) | — | X | — | — | T | — |
| Đề nghị điều chỉnh tồn (FR-10) | — | X | — | — | T | — |
| Duyệt điều chỉnh tồn (FR-10) | — | D | — | — | X | — |
| Thực hiện điều chỉnh đã duyệt (FR-11) | — | X | — | — | T | — |
| Hồ sơ khách tùy chọn (FR-12) | — | T | T | T | — | — |
| Lập/chốt bán, ghi nhận thu (FR-13–FR-16, FR-18) | — | X | T | — | — | — |
| Đối soát thu chưa rõ (FR-17) | — | X | T* | T* | — | T |
| Tra hóa đơn theo phạm vi (FR-19) | — | X | X | X | X | X |
| Đề nghị hủy hóa đơn trước hoàn tất (FR-20) | — | X | T | — | — | X |
| Tiếp nhận/giữ quyền trả và SKU (FR-21, FR-23–FR-28) | — | X | — | T | X | — |
| Kiểm tra và giữ hàng vật lý (FR-22) | — | X | — | X | T | — |
| Xem phân loại/duyệt ngoại lệ (FR-29, FR-30) | — | D | X | X | — | X |
| Từ chối/hủy đổi trả trước chấp nhận (FR-31, FR-33) | — | D* | — | T | T* | T* |
| Thu thêm T đã chốt (FR-32) | — | X | T | X | — | X |
| Chấp nhận trả/đổi, xác nhận nghiệp vụ (FR-34, FR-35) | — | X | X | T | T* | — |
| Xác nhận bàn giao phần việc của mình (FR-36) | — | X | T | T | T | — |
| Tra tiến độ (FR-37) | — | X | X | X | X | X |
| Tra nghĩa vụ và chi tiết đối soát (FR-38, FR-39) | — | X | X | X | — | X |
| Chuẩn bị chi (FR-40) | — | X | — | — | — | T |
| Xác minh chi, đối soát chi, ghi sai lệch (FR-41–FR-43) | — | X | — | — | — | T |
| Theo dõi đóng nghĩa vụ/nguồn (FR-44) | — | X | X | X | — | X |
| Xem doanh số, tiền, nghĩa vụ (FR-45, FR-46) | — | X | — | — | — | X |
| Xem tồn và yêu cầu mở (FR-47) | — | X | — | X | X | — |
| Đối soát cuối ca/ghi sự việc (FR-48) | — | T | T | T | T | T |

*QL quyết định ngoại lệ/hủy có thu; KHO xác minh phân loại và xử lý hàng; KT đối soát chứng từ hủy. TN chỉ xử lý phần thu/chứng từ hoặc hủy thuộc hồ sơ bán của mình; DT xử lý yêu cầu đổi/trả, phối hợp TN khi thu T tại quầy. KT xác minh, đối soát chứng từ; không đồng thời thay DT chấp nhận hàng. HT tự tạo nghĩa vụ, ghi biến động và đóng theo điều kiện (không cấp quyền tạo thủ công). QL duyệt độc lập khi bắt buộc, không thay đổi số tiền hoặc lượng đã khóa trong phiên bản gửi duyệt.

### Phạm vi dữ liệu và phân tách nhiệm vụ

- TN chỉ thao tác hóa đơn/ca được giao, xem tiến độ nghĩa vụ gắn hồ sơ quầy; DT xem hóa đơn hoàn tất cần cho đổi/trả và hồ sơ trong phạm vi được giao. Không mặc định truy cập mọi hồ sơ khách.
- KHO xem SKU, giữ chỗ, lượng/loại hàng và bàn giao liên quan; không xem chi tiết liên hệ hoặc chứng từ chuyển khoản.
- KT xem hóa đơn/chứng từ/ nghĩa vụ liên quan và báo cáo tiền; không sửa sản phẩm, quyền trả, loại kho hoặc chính sách. QL có tầm nhìn hoạt động toàn cửa hàng. QT quản trị kỹ thuật, nhật ký quyền/hệ thống; không mặc nhiên xem chi tiết tiền hoặc duyệt nghiệp vụ.
- Quyền kiêm nhiệm không vượt kiểm soát tự duyệt. Khi người gửi kiêm QL, phải chuyển QL khác; thiếu người có thẩm quyền thì hồ sơ tiếp tục chờ, không dùng tài khoản chung.
- Mọi quyết định lưu phiên bản, người thực hiện, thời điểm và lý do; không ghi trực tiếp vào số dư, tồn hoặc sự kiện lịch sử.

## 2. Vòng đời hóa đơn bán

| Trạng thái hiện tại | Sự kiện/điều kiện | Trạng thái tiếp theo |
|---|---|---|
| Nháp | Chốt giá, giảm, giữ đủ tồn | Chờ thanh toán |
| Chờ thanh toán | Xác minh đúng số tiền và phương thức | Đã xác minh thu |
| Chờ thanh toán | Chứng từ không rõ hoặc lệch | Chờ đối soát thu |
| Chờ đối soát thu | Xác minh chưa thu / xác minh thu đúng | Chờ thanh toán / Đã xác minh thu |
| Đã xác minh thu | Hoàn tất nguyên tử, xuất đúng lượng đã giữ, ghi hóa đơn | Hoàn tất |
| Nháp / Chờ thanh toán / Chờ đối soát thu | Yêu cầu hủy và xác minh không có khoản thu; hoàn tất bàn giao nếu có | Đã hủy (giải phóng giữ chỗ) |
| Chưa hoàn tất, có tiền đã thu | Xác minh thực thu, quyết định không tiếp tục và giải phóng giữ chỗ | Chờ duyệt hủy |
| Chờ duyệt hủy | Duyệt độc lập với khoản thu thực tế làm nguồn | Chờ hoàn do hủy (tạo nghĩa vụ một lần) |
| Chờ duyệt hủy | Thiếu căn cứ hoặc người duyệt độc lập | Tiếp tục chờ duyệt/đối soát; không bán tiếp từ khoản giữ đã giải phóng, không tạo nghĩa vụ chưa được duyệt |
| Chờ hoàn do hủy | Nghĩa vụ đã đối soát xong, bàn giao nếu có đã xong | Đã hủy |

“Hủy” khi thu chưa rõ không đồng nghĩa đã hủy; giữ hồ sơ và tài nguyên cho tới khi xác minh. Hóa đơn hoàn tất không bị sửa/hủy trực tiếp, phải qua yêu cầu đổi/trả. Sau hủy không ghi doanh số hoặc giá trị trả như bán hoàn tất. Bằng chứng thu sai có thể vẫn ghi dòng tiền thực tế mà không làm hóa đơn hoàn tất.

## 3. Vòng đời đổi/trả

| Trạng thái | Chuyển bước và điều kiện |
|---|---|
| Nháp / Đang kiểm tra | Gắn hóa đơn hoàn tất, kiểm hàng Q, chọn hàng trả, tính C/S/K/T/F, ghi lý do và chứng từ. |
| Chờ duyệt | Gửi phiên bản đã giữ vị trí quyền trả và SKU thay thế; có ngoại lệ được phép hoặc ngưỡng duyệt. Không tự duyệt. |
| Đủ điều kiện thực hiện | Tất cả điều kiện cứng đạt, duyệt nếu cần còn hiệu lực, tái kiểm tra giữ chỗ và X trước thực hiện. |
| Chờ đối soát thu chênh lệch | Chỉ đổi T > 0, kết quả thu chưa rõ/lệch. Chưa được chấp nhận, không thu thêm khi chưa giải quyết. |
| Từ chối | Điều kiện cứng không đạt hoặc QL từ chối. Nếu đã thu T hoặc thu chưa rõ phải xử lý hủy có tiền, không đóng miễn phí. Trả lại hàng Q nếu đã nhận giữ. |
| Chờ xử lý hủy | Hủy/chấm dứt trước chấp nhận, xác minh thu T; nếu có tiền phải duyệt độc lập và tạo nghĩa vụ do hủy. |
| Đã hủy | Không có nghĩa vụ mở/tiền chưa rõ; giữ quyền trả, SKU đã giải phóng, hoàn trả Q nếu có. |
| Đã chấp nhận — chờ hoàn/bàn giao | Ghi C và phân loại hàng nhận B/U; tiêu thụ quyền trả; xuất hàng thay thế, tạo hóa đơn mới nếu đổi; tạo nghĩa vụ F > 0. Không đảo ngược do hoàn tiền lỗi. |
| Hoàn tất | Đã chấp nhận, việc bàn giao thực tế hoàn tất; F = 0 hoặc nghĩa vụ F đã đóng sạch. |

Phiên bản thay đổi trước khi thu/chấp nhận phải giải phóng/thay giữ chỗ nhất quán và đánh giá lại, duyệt cũ hết hiệu lực. Nếu có tiền đã thu/đang xác minh, khóa sửa nội dung; chỉ có đường thực hiện đúng phiên bản đã khóa hoặc hủy có kiểm soát. Từ chối có thể giữ trạng thái bàn giao mở cho đến khi hàng Q trả lại khách. Không cập nhật lại hóa đơn gốc hoặc tạo quyền trả mới khi yêu cầu bị hủy.

## 4. Trạng thái phê duyệt, thu/chi và bàn giao

| Đối tượng | Trạng thái và quy tắc |
|---|---|
| Phê duyệt | Không cần / Chờ / Đã duyệt / Từ chối / Hết hiệu lực. Mỗi quyết định gắn phiên bản, người gửi và người duyệt độc lập; đổi dữ liệu ảnh hưởng hoặc X vượt ngưỡng mới phải đánh giá lại. |
| Điều chỉnh tồn | Đề nghị → Chờ duyệt → Duyệt hoặc Từ chối. KHO chỉ thực hiện đề nghị đã duyệt còn hợp lệ, kiểm số dư tại lúc ghi; nếu số liệu thay đổi làm căn cứ không còn đúng thì trả về rà soát/duyệt lại. Không cho phát sinh số âm hoặc xâm phạm giữ chỗ. |
| Giao dịch thu | Chưa thu / Chờ xác minh / Đúng đã xác minh / Không thu đã xác minh / Sai lệch. Bằng chứng thực tế riêng với số dự kiến; chưa rõ thì khóa việc thu lại/hủy/hoàn tất tự động. |
| Nghĩa vụ hoàn | Mở / Đã hoàn một phần / Chờ đối soát / Đã hoàn tất. N cố định; P là tiền hoàn đúng đã xác minh, H là số giữ chi chưa rõ hoặc đang xử lý; P + H ≤ N. Chỉ đóng khi P = N, H = 0 và không còn sai lệch mở. |
| Lần chi | Đã chuẩn bị (giữ H) → Thành công đúng / Thất bại chắc chắn / Chưa rõ / Sai lệch. Chưa rõ/sai lệch giữ khóa; không sinh lượt mới cho đến khi giải quyết. Thất bại chắc chắn thì giải phóng H, lần thử tiếp theo dùng ID mới. |
| Sự việc sai lệch | Mở → Đang đối soát → Đã xử lý có căn cứ. Ghi đúng dòng tiền thực tế ngay khi có bằng chứng, nhưng không tự cộng P hoặc cấn trừ một sai lệch; quyết định xử lý ngoài MVP không được giả định đã thu hồi được tiền. |
| Bàn giao vật lý | Chưa bàn giao / Đã bàn giao / Sự việc bàn giao mở. Theo từng hàng, số lượng, người giao/nhận, thời điểm và trạng thái. Độc lập với hạch toán kho và thanh toán; Q không vào tồn trước chấp nhận. |

TB-04 chuyển hoàn tiền sau khi bàn giao phần việc đã quy định, không hứa tiền tự chuyển. Nếu nguồn còn việc vật lý mở hoặc việc chi chưa giải quyết thì theo dõi riêng; không báo đã hoàn tất nguồn chỉ vì P = N. Xem thêm [TO-BE](../03-mo-hinh-quy-trinh/02-to-be.md).
