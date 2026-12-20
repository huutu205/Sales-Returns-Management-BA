# SRS — Đặc tả yêu cầu hệ thống

| Thuộc tính | Nội dung |
|---|---|
| Dự án | SRM — Hệ thống quản lý bán hàng và đổi trả |
| Phiên bản | 0.4 |
| Ngày | 20/12/2026 |
| Trạng thái | Baseline yêu cầu mô phỏng, đã rà soát nội bộ; chưa được stakeholder thực tế xác nhận |
| Đầu vào | [Phạm vi](../01-khoi-tao/02-pham-vi.md), [BRD](../02-yeu-cau-nghiep-vu/01-brd.md), [Business Rules](../02-yeu-cau-nghiep-vu/02-business-rules.md), [BPMN TO-BE](../03-mo-hinh-quy-trinh/02-to-be.md) |
| Đầu ra tiếp theo | Phase 05 (Use Case), Phase 06 (mô hình hệ thống/dữ liệu), Phase 07 (US, AC, UAT, RTM), Phase 08 (wireframe/prototype) |

> Đây là tài liệu đặc tả cho một hệ thống nội bộ giả định. Phase 04 chưa phải phần mềm; các quy định, dữ liệu, ngưỡng chất lượng và giải pháp ghi nhận đều dùng cho case study. Không khẳng định khảo sát thực tế, tích hợp tài chính hoặc đã nghiệm thu hệ thống.

## 1. Mục đích và phạm vi

Hệ thống hỗ trợ nhân viên một cửa hàng bán lẻ tại quầy quản lý sản phẩm, tồn kho, hóa đơn, khách lẻ/hồ sơ khách tùy chọn, điều kiện đổi/trả, chuyển phê duyệt, thanh toán chênh lệch, nghĩa vụ hoàn tiền và đối soát. Hệ thống phải cung cấp dữ liệu có thể truy vết và chặn thao tác vượt quyền, vượt tồn, vượt hạn mức trả hoặc ghi nhận trùng.

| Mã phạm vi | Phân hệ | Năng lực được đặc tả trong SRS |
|---|---|---|
| SC-01 | Tài khoản và phân quyền | Đăng nhập nội bộ, tài khoản/role, kiểm tra quyền và nhật ký |
| SC-02 | Sản phẩm | Danh mục, SKU, giá, giảm giá và chính sách nhóm |
| SC-03 | Tồn kho | Nhập tồn, giữ chỗ, điều chỉnh có duyệt, phân loại/handover, sổ biến động |
| SC-04 | Khách hàng | Khách lẻ, hồ sơ tùy chọn, tra cứu theo quyền, rà soát liên hệ |
| SC-05 | Bán hàng và hóa đơn | Nháp, chốt/giữ tồn, thu đã xác minh, hoàn tất, hủy/đối soát thu, tra cứu |
| SC-06 | Đổi/trả | Nguồn hóa đơn, kiểm tra hàng, điều kiện, hạn mức, thay thế/chênh lệch, chấp nhận, bàn giao |
| SC-07 | Phê duyệt | Xác định ngoại lệ/ngưỡng, duyệt độc lập, đánh giá lại, lưu lý do |
| SC-08 | Hoàn tiền và đối soát | Nghĩa vụ, lần chi, kết quả, sai lệch và đóng hồ sơ |
| SC-09 | Báo cáo | Doanh số, giá trị trả, doanh thu thuần nghiệp vụ, dòng tiền, nghĩa vụ, tồn và việc mở |

**Ngoài phạm vi:** đăng ký/đặt hàng trực tuyến cho khách, nhiều chi nhánh, vận chuyển, nhà cung cấp/công nợ, thuế/hóa đơn điện tử pháp lý, thanh toán nhiều phương thức, tích hợp ngân hàng hoặc chuyển tiền tự động, tự thu hồi khoản chi sai, điều chỉnh trực tiếp hóa đơn/yêu cầu đã chấp nhận. Chỉ quản lý sự việc sai lệch và chuyển người có trách nhiệm; không giả định chức năng ngoài MVP đã được triển khai.

## 2. Tác nhân và trách nhiệm

| Tác nhân | Vai trò trong hệ thống | Mục tiêu sử dụng |
|---|---|---|
| Quản lý cửa hàng (QL) | ST-01 | Xem báo cáo, cấu hình nghiệp vụ, duyệt ngoại lệ và điều chỉnh; không tự duyệt |
| Thu ngân (TN) | ST-02 | Lập/chốt hóa đơn, ghi nhận thu và thu thêm, bàn giao sự việc thu/hủy |
| Nhân viên đổi trả (DT) | ST-03 | Tra hóa đơn, lập/gửi yêu cầu, xác nhận lựa chọn, xử lý thông thường, thông báo khách |
| Nhân viên kho (KHO) | ST-04 | Kiểm tra hàng, xác nhận bàn giao, nhập/điều chỉnh tồn theo quyền |
| Kế toán (KT) | ST-05 | Đối soát thu, xác minh chi hoàn, xử lý sai lệch và báo cáo đối soát |
| Quản trị viên (QT) | ST-06 | Quản lý danh tính và quyền kỹ thuật theo ủy quyền; không mặc định có quyền tài chính |
| Khách hàng | ST-07; bên ngoài | Đưa hàng/thông tin mua hàng, chọn phương án, nhận thông báo/hàng/tiền ngoài hệ thống |

Khách không có tài khoản. “Hệ thống” trong BPMN là các tác vụ tự động, không phải actor tương tác Use Case. Quyền của người dùng có nhiều vai trò là tập quyền được cấp cộng dồn nhưng các kiểm soát cứng (nhất là không tự duyệt) luôn được ưu tiên. Xem [ma trận quyền và trạng thái](04-phan-quyen-va-trang-thai.md).

## 3. Bối cảnh và giao diện bên ngoài

| Bên / kênh | Dữ liệu trao đổi | Ranh giới |
|---|---|---|
| Nhân viên nội bộ | Đăng nhập; biểu mẫu, tra cứu, danh sách, báo cáo và xác nhận | Qua giao diện web tiếng Việt; quyền kiểm tra ở hệ thống, không chỉ ẩn nút |
| Khách tại quầy | Mã hóa đơn, hàng, lựa chọn trả/đổi, chứng từ, thông tin liên hệ tự nguyện | Nhân viên nhập và thông báo; không tạo cổng khách hoặc tự gửi SMS/email |
| Kho vật lý | SKU, số lượng, phân loại, chứng từ nhận/giao | Nhân viên kho xác minh sự kiện vật lý; dữ liệu ghi nhận không thay thế giao nhận thật |
| Phương thức tiền mặt/chuyển khoản | Số thực thu/chi, trạng thái đối chiếu, thời điểm, tham chiếu chứng từ giả lập | Giao dịch thực hiện/xác minh bên ngoài; MVP chỉ ghi nhận, không gọi API ngân hàng, không dùng thông tin tài khoản thật trong prototype |

Giả định môi trường đích là ứng dụng web nội bộ một cửa hàng, hiển thị tốt trên màn hình máy tính tại quầy. Không khóa công nghệ, database hay framework tại Phase 04. Phase 08 sẽ mô phỏng giao diện, không lưu thông tin người dùng thật và không chuyển tiền; có thể trình diễn bằng dữ liệu cục bộ và vai trò giả lập.

## 4. Bộ đặc tả và quy ước

| Tài liệu | Phạm vi |
|---|---|
| [Functional Requirements](02-yeu-cau-chuc-nang.md) | FR-01–FR-48, hành vi, vai trò và tiêu chí kiểm chứng tối thiểu |
| [Non-functional Requirements](03-yeu-cau-phi-chuc-nang.md) | NFR-01–NFR-15, tiêu chí định lượng hoặc kiểm chứng, phân biệt mục tiêu MVP và demo |
| [Phân quyền và trạng thái](04-phan-quyen-va-trang-thai.md) | Phạm vi hành động, điều kiện chuyển trạng thái, trạng thái tiền và hàng độc lập |
| [Dữ liệu và giao diện](05-du-lieu-va-giao-dien.md) | Dữ liệu nghiệp vụ, ràng buộc, hướng thiết kế tiếng Việt, thông báo và xử lý nhập liệu |
| [Truy vết FR và BRQ](06-ma-tran-truy-vet.md) | FR → BRQ/BR/BPMN, phủ nguồn yêu cầu; NFR → mục tiêu/chất lượng |
| [Rà soát Phase 04](07-kiem-tra-phase-04.md) | Tình huống review, quyết định đặc tả, kiểm tra chất lượng và vấn đề cần rõ ở phase sau |

**Quy ước:**

- FR: yêu cầu chức năng “Hệ thống phải…”, có kết quả quan sát được. M = bắt buộc; S = nên có, có thể đơn giản hóa trong prototype nhưng không bỏ kiểm soát cứng.
- NFR: tiêu chuẩn chất lượng/ràng buộc có cách kiểm chứng. “MVP đích” là yêu cầu nếu xây hệ thống chạy thật; “demo” là phần có thể kiểm chứng khi chỉ có prototype. Không tuyên bố đạt khi chưa có bằng chứng.
- BRQ/BR/DT/TB/H/CK/PR là mã nguồn từ Phase 02–03. UC, US, AC và TC sẽ được bổ sung tại phase tương ứng; không tạo mã cho tài liệu chưa có.
- C = giá trị trả; S = giá trị thay thế (0 nếu chỉ trả); K = min(C,S); T = max(S-C,0); F = max(C-S,0); X = mức hoàn tích lũy trên cùng hóa đơn theo BR-26. N = nghĩa vụ phải hoàn; P = tiền đã đối chiếu đúng; H = khoản đang giữ để xác minh chi. Phân biệt H này với mã bàn giao H-01–H-15 của Phase 03.

## 5. Ràng buộc và kiểm soát chung

1. Giữ nguyên chính sách baseline: ngày hoàn tất D là ngày 0, hạn thông thường đến hết D+7 theo Asia/Ho_Chi_Minh; ngoại lệ có thể được quản lý độc lập duyệt nếu kiểm soát cứng vẫn đạt. F > 0 và X > 2.000.000 đồng kích hoạt duyệt vì tiền; bằng ngưỡng không kích hoạt chỉ vì tiền.
2. Mọi tiền tính số nguyên VND; giá/giảm giá được khóa và phân bổ theo Phase 02; không dùng giá hiện tại để trả hóa đơn cũ. Không có phí, thuế riêng hoặc tỷ giá trong mô phỏng.
3. Kiểm tra quyền, trạng thái, dữ liệu và khoản giữ tại thời điểm ghi; thay đổi liên quan khi chốt, nhận hàng, đổi hoặc ghi chi xác minh phải cùng thành công hoặc không để lại ghi nhận dở dang. Các thao tác lặp và cạnh tranh phải không nhân đôi kết quả nghiệp vụ.
4. Không xóa chứng từ đã hoàn tất, nghĩa vụ, giao dịch xác minh, phê duyệt hay sổ kho. Dữ liệu sửa trên bản nháp không được làm mất lịch sử thao tác nhạy cảm; các sự việc ngoại lệ phải truy vết được lý do.
5. Hàng khách đang giữ không phải tồn bán được. Hàng trả được chấp nhận mới nhập nhóm kho phù hợp; hoàn tiền thất bại không đảo kho. Việc thực hiện/ghi sổ và bàn giao vật lý theo dõi riêng.
6. Không tạo lần thu/chi mới khi kết quả lần trước chưa rõ; khoản thực chi sai lệch ghi riêng, không cấn trừ tự động vào nghĩa vụ.
7. Sau khi chấp nhận trả/đổi hoặc hoàn tất hóa đơn, không hủy trực tiếp; chuyển sự việc điều chỉnh ngoài MVP. Không tạo chức năng quản lý ghi đè kiểm soát cứng.
8. Dữ liệu và bản demo công khai phải giả lập; không chứa mật khẩu thật, số tài khoản ngân hàng, chứng từ cá nhân thật hoặc dữ liệu khách hàng thật.

## 6. Điều kiện nghiệm thu cấp SRS

- 19 BRQ và 37 BR được truy vết đến FR hoặc kiểm soát chung; yêu cầu chức năng phải có cách kiểm chứng và không mâu thuẫn BPMN.
- Các nghiệp vụ hỗ trợ (tài khoản, danh mục, khách hàng, kho) được đặc tả vừa đủ cho MVP thay vì mở rộng ERP.
- Điều kiện trước/sau, quyền, trạng thái, lỗi, trường hợp hủy, cạnh tranh, hoàn trùng và đối soát được định nghĩa để Phase 05–07 tiếp tục.
- Điều kiện phi chức năng được đo theo hồ sơ dữ liệu/tải giả lập đã nêu; kết quả nghiệm thu phần mềm sẽ được ghi sau khi triển khai. Nếu chỉ có prototype, ghi rõ phần chưa thể kiểm chứng.
- Giao diện phải bằng tiếng Việt, màu sắc tiết chế, thao tác nghiệp vụ rõ, thể hiện lý do bị chặn và trạng thái chờ/hoàn tất khác nhau. Không coi mockup là kiểm thử tích hợp.

## 7. Quản lý thay đổi

Phase 04 làm rõ hành vi từ baseline, không sửa ngầm BR Phase 02. Mọi giả định triển khai và mục tiêu NFR mới ghi trong [nhật ký rà soát](07-kiem-tra-phase-04.md). Nếu chính sách, phạm vi hoặc điều kiện thay đổi, ghi ID nguồn, phiên bản, lý do và các FR/UC/US/TC/sơ đồ bị ảnh hưởng trước khi cập nhật.
