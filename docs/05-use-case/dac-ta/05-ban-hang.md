# Đặc tả Use Case — Bán hàng, thu và hủy hóa đơn

**Phiên bản 0.5 · SC-05 / SC-08.** [Sơ đồ nhóm](../preview/05-ban-hang.svg) · [Nguồn PlantUML](../plantuml/05-ban-hang.puml) · [Quy ước chung](../01-tong-quat.md)

## UC-16 — Lập hóa đơn nháp

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Thu ngân |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-13, FR-14, FR-12 |
| Kích hoạt | Khách chọn hàng tại quầy. |
| Tiền điều kiện | TN có quyền lập bán trong ca; SKU đang bán. |
| Hậu điều kiện thành công / chờ | Hóa đơn nháp; chưa giữ tồn, chưa thu, chưa ghi doanh số. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. TN chọn SKU, lượng nguyên dương và khách lẻ hoặc hồ sơ có sẵn theo quyền; chọn một phương thức tiền mặt/chuyển khoản.
2. Hệ thống tính giá, giảm hợp lệ và tổng dự kiến theo quy tắc phân bổ.
3. TN sửa/thêm/bỏ dòng, xác nhận lưu nháp.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-16-A01 | 1 | Không có hồ sơ khách: khách lẻ; không bắt buộc UC-14. |
| UC-16-A02 | 2 | Giảm vượt tiền hàng/giá không hợp lệ: chặn. |
| UC-16-A03 | 3 | Không còn dòng hợp lệ: chưa lưu nháp hợp lệ, bổ sung. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-17 — Chốt hóa đơn và giữ tồn

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Thu ngân |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-14, FR-15 |
| Kích hoạt | TN xác nhận giá và lượng bán. |
| Tiền điều kiện | Nháp hợp lệ, chưa thu; nếu sửa bản chốt trước thu phải tái xác nhận và thay giữ chỗ. |
| Hậu điều kiện thành công / chờ | Chờ thanh toán, lượng giữ đủ; giá chốt/phân bổ cố định. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. TN xem dòng, số tiền và giá/giảm.
2. Hệ thống tính phân bổ số nguyên E-01, kiểm tra SKU/giá, lượng khả dụng và phiên bản.
3. TN chốt; hệ thống khóa giá và giữ R nguyên tử, chuyển chờ thanh toán.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-17-A01 | 2 | Hai TN tranh lượng 3 khi B−R=5: chỉ một chốt thành công, không giữ dở dang. |
| UC-17-A02 | 2 | Sửa trước thu: thay giữ chỗ và giá nhất quán; nếu xung đột giữ cũ không mất ngoài quyết định hợp lệ. |
| UC-17-A03 | 3 | Thu chưa rõ hoặc đã thu: không sửa giá/giữ tùy ý, đi UC-22/21. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-18 — Ghi nhận và xác minh thu

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Thu ngân |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-16, FR-17 |
| Kích hoạt | Khách thanh toán hóa đơn đã chốt. |
| Tiền điều kiện | Giữ chỗ còn hiệu lực, chưa có khoản thu chưa rõ; phương thức đã chọn. |
| Hậu điều kiện thành công / chờ | Thu đúng/0 hoặc chuyển đối soát; không mặc định hoàn tất bán. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. TN xem phải thu. Với 0 đồng, hệ thống ghi không cần thu và giữ phương thức đã chọn.
2. Nếu có tiền, TN ghi thực thu ròng, tham chiếu, thời điểm, bằng chứng đúng phương thức.
3. Hệ thống kiểm tra bằng chứng và so số thực thu; nếu đúng ghi xác minh một lần.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-18-A01 | 2 | Tiền mặt nhận 500.000 thối 200.000 thì thực thu 300.000. |
| UC-18-A02 | 3 | Chuyển khoản chỉ có ảnh chưa kiểm chứng, số sai hoặc chưa rõ: chờ đối soát UC-22; không thu lại. |
| UC-18-A03 | 3 | Tham chiếu đã ghi: không cộng hai lần. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-19 — Hoàn tất bán

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Thu ngân |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-18, FR-14, FR-15, FR-16 |
| Kích hoạt | TN xác nhận hoàn tất hóa đơn. |
| Tiền điều kiện | Hóa đơn đã chốt; thu đúng được xác minh hoặc 0; giữ chỗ còn hiệu lực. |
| Hậu điều kiện thành công / chờ | Hóa đơn hoàn tất bất biến; bàn giao vật lý còn theo dõi riêng. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. TN yêu cầu hoàn tất.
2. Hệ thống kiểm tra quyền, trạng thái, dữ liệu phân bổ, khoản thu và giữ chỗ tại lúc ghi.
3. Hệ thống xuất B, giải phóng R, ghi hóa đơn và doanh số trong một giao dịch.
4. TN xem kết quả và thông báo/giao việc bàn giao UC-34.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-19-A01 | 2 | Thu sai/chưa rõ: chưa hoàn tất, UC-22. |
| UC-19-A02 | 2 | Kho/phiên bản không còn hợp lệ: không ghi phần nào, chuyển xử lý. |
| UC-19-A03 | 3 | Lặp yêu cầu: trả hóa đơn đã hoàn tất; không xuất kho hai lần. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-20 — Tra cứu hóa đơn và chứng từ

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Thu ngân, Nhân viên đổi trả, Quản lý cửa hàng, Kế toán, Nhân viên kho |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-19, FR-24 |
| Kích hoạt | Nhân viên cần tra nguồn giao dịch hoặc chứng từ. |
| Tiền điều kiện | Có quyền trên đối tượng; KHO chỉ xem dữ liệu giao nhận/kho. |
| Hậu điều kiện thành công / chờ | Chỉ đọc; dữ liệu tiền chi tiết và liên hệ được giới hạn theo vai trò. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. Nhập mã, khoảng ngày, trạng thái hoặc thông tin khách trong quyền.
2. Hệ thống lọc hồ sơ, hiển thị chi tiết dòng, giá phân bổ gốc, lượng còn trả, trạng thái và chuỗi đổi theo quyền.
3. Người dùng chọn bản ghi liên quan để tra cứu, không chỉnh hóa đơn hoàn tất.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-20-A01 | 2 | Không tìm được mã: thông báo không có bản ghi; không lộ ID ngoài quyền. |
| UC-20-A02 | 2 | SKU ngừng bán hoặc khách lẻ: vẫn trả chứng từ lịch sử đúng. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-21 — Hủy bán chưa hoàn tất

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Thu ngân |
| Tác nhân phối hợp | Kế toán |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-20, FR-17, FR-38, FR-44 |
| Kích hoạt | TN xác nhận khách không tiếp tục hoặc thu sai phải hủy. |
| Tiền điều kiện | Hóa đơn chưa hoàn tất; biết trạng thái thu hoặc có sự việc đối soát. |
| Hậu điều kiện thành công / chờ | Không doanh số, không giá trị hàng trả; có thể chờ đối soát/duyệt/hoàn; chỉ đóng khi sạch. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. TN chọn nguồn, ghi lý do và quyết định không tiếp tục.
2. Nếu chưa rõ thu, KT xử lý UC-22; khi xác minh, hệ thống giải phóng giữ chỗ theo quyết định hủy.
3. Nếu chắc chắn chưa thu, hệ thống đóng hủy khi đủ điều kiện bàn giao; nếu có thực thu, ghi chờ duyệt hủy UC-37.
4. TN/KT theo dõi nguồn cho tới khi đủ điều kiện đóng theo FR-44.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-21-A01 | 1 | Đã hoàn tất: không hủy trực tiếp, chuyển nghiệp vụ đổi/trả. |
| UC-21-A02 | 2 | Thu chưa rõ: giữ tài nguyên và hồ sơ, chưa đóng; không thu lại. |
| UC-21-A03 | 3 | Thu sai 550.000: nghĩa vụ do hủy căn cứ đúng thực thu sau duyệt; không hợp thức hóa bằng sửa giá. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-22 — Đối soát thu chưa rõ hoặc sai số

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Kế toán |
| Tác nhân phối hợp | Thu ngân, Nhân viên đổi trả |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-17, FR-16, FR-32, FR-20, FR-33, FR-04 |
| Kích hoạt | Có giao dịch thu bán hoặc thu thêm đổi cần xác minh. |
| Tiền điều kiện | Nguồn và lần thu xác định; chưa được phép thu lại/hoàn tất. |
| Hậu điều kiện thành công / chờ | Sự việc được cập nhật; người xử lý biết bước tiếp, không tự chi hoặc hoàn tất. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. TN hoặc DT cung cấp ID nguồn và chứng từ; KT mở sự việc.
2. KT đối chiếu khoản phải thu, phương thức, số thực thu, thời điểm và căn cứ.
3. KT ghi xác minh đúng, chắc chắn chưa thu, hoặc sai số; hệ thống lưu kết quả một lần.
4. Nếu đúng/không thu và còn tiếp tục, quay cùng nguồn UC-18/19 hoặc UC-30/32; nếu sai số đã xác minh quyết định hủy có kiểm soát UC-21/29.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-22-A01 | 2 | Chưa đủ căn cứ: tiếp tục chờ, giữ khóa và khoản giữ. |
| UC-22-A02 | 3 | Chứng từ trùng: không cộng thực thu lần hai. |
| UC-22-A03 | 4 | Sai số: không đổi giá, không thu thêm bù mù; ghi thực thu và xử lý hủy. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.
