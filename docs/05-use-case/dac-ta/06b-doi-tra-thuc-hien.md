# Đặc tả Use Case — Đổi/trả — Thực hiện, hủy và bàn giao

**Phiên bản 0.5 · SC-06 / SC-08.** [Sơ đồ nhóm](../preview/06b-doi-tra-thuc-hien.svg) · [Nguồn PlantUML](../plantuml/06b-doi-tra-thuc-hien.puml) · [Quy ước chung](../01-tong-quat.md)

## UC-29 — Từ chối hoặc hủy trước chấp nhận

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Nhân viên đổi trả |
| Tác nhân phối hợp | Kế toán, Nhân viên kho |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-31, FR-33, FR-17, FR-28, FR-38, FR-44 |
| Kích hoạt | Yêu cầu bị từ chối, khách hủy hoặc không thể thực hiện đổi. |
| Tiền điều kiện | Chưa chấp nhận; nếu có quyết định từ chối của QL thì đúng phiên bản UC-36. |
| Hậu điều kiện thành công / chờ | Không ghi C hoặc hóa đơn đổi; không tạo quyền trả mới; hủy có tiền chỉ đóng khi hoàn đủ sạch và bàn giao xong. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. DT ghi quyết định không tiếp tục và lý do; hệ thống kiểm trạng thái thu T.
2. Nếu chưa rõ, KT đối soát UC-22. Khi xác minh, hệ thống giải phóng giữ quyền trả/F/SKU theo quyết định.
3. KHO xác nhận trả Q qua UC-34; DT thông báo khách. Nếu không có thực thu, hồ sơ từ chối/hủy theo điều kiện đóng.
4. Nếu có thực thu T, chuyển chờ duyệt hủy UC-37; tạo nghĩa vụ toàn bộ thực thu sau duyệt, theo dõi tới đủ tiền.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-29-A01 | 1 | Đã chấp nhận: không hủy/sửa trực tiếp; chuyển sự việc ngoài MVP. |
| UC-29-A02 | 2 | Thu chưa rõ: giữ khóa, không đóng hoặc thu lại. |
| UC-29-A03 | 3 | Bàn giao Q chưa xong: lưu việc mở không gọi là hoàn tất. |
| UC-29-A04 | 4 | C=100.000, thu thêm 20.000 rồi hủy: N=20.000, không phải C/F. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-30 — Thu thêm tiền khi đổi

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Thu ngân |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-32, FR-16, FR-17 |
| Kích hoạt | Đổi đã đủ điều kiện và T>0. |
| Tiền điều kiện | Yêu cầu đủ điều kiện và đúng phiên bản; T được chốt; khoản thu trước đó không đang chưa rõ. |
| Hậu điều kiện thành công / chờ | Thu đúng đã xác minh hoặc chờ đối soát; chưa ghi C/hóa đơn đổi. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. TN mở yêu cầu, xem T và phương thức gốc của chuỗi đổi.
2. TN ghi thực thu ròng/chứng từ, thời điểm; hệ thống kiểm tra đúng T và nguồn.
3. Hệ thống xác minh đúng một lần, khóa nội dung tiền/hàng; chuyển bước thực hiện UC-32.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-30-A01 | 1 | T=0: không thu, UC-32 kiểm không cần thu; UC này không được gọi. |
| UC-30-A02 | 2 | Sai phương thức, sai số/ảnh chưa xác minh: chuyển UC-22, không thực hiện đổi. |
| UC-30-A03 | 3 | Đã có thu đúng: dùng kết quả cũ, không thu lần hai. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-31 — Chấp nhận trả hàng

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Nhân viên đổi trả |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-34, FR-38, FR-36, FR-44, FR-30 |
| Kích hoạt | Khách đồng ý trả; hồ sơ đủ điều kiện. |
| Tiền điều kiện | Loại trả, S=0, đã kiểm hàng; giữ quyền trả/duyệt (nếu cần) còn hiệu lực. |
| Hậu điều kiện thành công / chờ | Đã chấp nhận, C ghi một lần, Q chuyển B/U; hoàn tất chỉ khi tiền và bàn giao đủ điều kiện. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Quan hệ UML:**
- UC-31 «include» UC-33: Mọi chấp nhận trả có phần ghi nhận hàng trả, cùng giao dịch.

**Luồng chính**

1. DT xác nhận chấp nhận hồ sơ đúng phiên bản.
2. Hệ thống kiểm tra lại điều kiện cứng, X/duyệt độc lập, Q và khoản giữ.
3. Hệ thống thực hiện UC-33 trong cùng giao dịch, ghi C; nếu F=C>0 tạo nghĩa vụ N duy nhất, phương thức gốc, P=H=0; F=0 không tạo.
4. DT xem kết quả và việc bàn giao/hoàn tiếp theo; hệ thống chỉ đóng nguồn theo FR-44 và bàn giao.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-31-A01 | 2 | Duyệt thiếu/hết hiệu lực, X thay đổi hoặc quyền trả chưa hợp lệ: chờ đánh giá lại, không ghi. |
| UC-31-A02 | 3 | Lỗi ghi sổ/nghĩa vụ: không ghi nửa giao dịch; lặp ID không tăng C/kho/nghĩa vụ. |
| UC-31-A03 | 4 | Hoàn chưa rõ/thất bại: không đảo nhận hàng hay hoàn trả quyền đã tiêu thụ. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-32 — Chấp nhận đổi hàng

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Nhân viên đổi trả |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-35, FR-34, FR-32, FR-38, FR-36, FR-44, FR-30 |
| Kích hoạt | Khách chốt đổi, đã đủ điều kiện thực hiện. |
| Tiền điều kiện | Loại đổi có SKU thay thế, giữ quyền trả và tồn thay thế hợp lệ; T=0 hoặc thu đúng đã xác minh. |
| Hậu điều kiện thành công / chờ | Hóa đơn đổi và C, kho, nghĩa vụ (nếu có) cùng được ghi; không đảo kho nếu hoàn lỗi, bàn giao/hoàn theo dõi riêng. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Quan hệ UML:**
- UC-32 «include» UC-33: Mọi chấp nhận đổi có phần ghi nhận hàng trả, cùng giao dịch.

**Luồng chính**

1. DT xác nhận đúng phiên bản.
2. Hệ thống kiểm điều kiện cứng, X/duyệt, Q, tồn thay thế và T đúng/0 tại lúc ghi.
3. Trong cùng một giao dịch, hệ thống thực hiện UC-33, xuất B thay thế và bỏ R, tạo hóa đơn đổi liên kết S=K+T, giá/phân bổ và ngày hoàn tất riêng; tạo nghĩa vụ duy nhất nếu F>0.
4. DT xem kết quả và chuyển UC-34 giao hàng; nếu cần hoàn, theo dõi nghĩa vụ.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-32-A01 | 2 | Thiếu tồn, duyệt hết hiệu lực hoặc T chưa xác minh: chặn, không ghi; UC-22/36 khi thích hợp. |
| UC-32-A02 | 3 | C=100.000, S=120.000: K=100.000, T=20.000, F=0; K không tính thu mới. C=100.000, S=80.000: F=20.000, T=0. |
| UC-32-A03 | 3 | Lỗi giữa bước hoặc gửi lặp: không có nhận hàng/hóa đơn/chi giả một phần hoặc trùng. |
| UC-32-A04 | 4 | Hóa đơn đổi hoàn tất được trả tiếp theo BR-24; quyền đã dùng của nguồn cũ không phục hồi. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-33 — Ghi nhận phần hàng trả

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Không có — hành vi dùng chung được gọi |
| Tác nhân phối hợp | Không |
| Loại | Hành vi dùng chung (include), không thao tác riêng |
| Yêu cầu liên quan | FR-34, FR-24, FR-22 |
| Kích hoạt | Bắt buộc được gọi bên trong UC-31 hoặc UC-32. |
| Tiền điều kiện | UC gọi đã kiểm quyền/điều kiện, Q, phân loại và giữ vị trí còn hiệu lực; không chạy độc lập. |
| Hậu điều kiện thành công / chờ | Chỉ cam kết cùng UC gọi; không tự tạo hóa đơn đổi, nghĩa vụ hay kết thúc yêu cầu. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Quan hệ UML:**
- UC-31 «include» UC-33: Mọi chấp nhận trả có phần ghi nhận hàng trả, cùng giao dịch.
- UC-32 «include» UC-33: Mọi chấp nhận đổi có phần ghi nhận hàng trả, cùng giao dịch.

**Luồng chính**

1. Hệ thống kiểm tra và tiêu thụ vị trí/giá trị/F đã giữ đúng phiên bản.
2. Chuyển lượng Q chính thức chấp nhận thành B nếu đạt hoặc U nếu không đạt; ghi sổ biến động một lần.
3. Ghi giá trị hàng trả C và liên kết nguồn; trả kết quả cho giao dịch UC gọi.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-33-A01 | 1 | Vị trí không hợp lệ/xung đột: giao dịch gọi không thành công. |
| UC-33-A02 | 2 | Q=2, 1 đạt/1 lỗi: Q giảm 2, B tăng 1, U tăng 1; kiểm số lượng. |
| UC-33-A03 | 3 | Lỗi hoặc lặp ID: không ghi một phần hoặc ghi hai lần. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-34 — Xác nhận bàn giao và thông báo

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Nhân viên kho, Thu ngân, Nhân viên đổi trả |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-36, FR-22, FR-31, FR-33, FR-44 |
| Kích hoạt | Có hàng bán/đổi giao, hàng khách nhận/trả hoặc cần thông báo tiến độ. |
| Tiền điều kiện | Nguồn và từng lượng bàn giao xác định; vai trò đúng phần việc. |
| Hậu điều kiện thành công / chờ | Bàn giao được ghi riêng với sổ kho; không gửi thông báo tự động ngoài hệ thống. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. KHO tra danh sách giao/nhận, đối chiếu SKU, lượng, hướng giao, ID nguồn; ghi người và thời điểm thực tế.
2. TN/DT xem/xác nhận phần được giao, thông báo tại quầy tình trạng và việc còn mở cho khách.
3. Hệ thống ghi trạng thái bàn giao không trùng; nếu nguồn đủ điều kiện tiền và hàng, thực hiện đóng theo FR-44; nếu chưa đủ, giữ việc mở.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-34-A01 | 1 | Không khớp lượng hoặc chưa giao thực tế: mở sự việc, không đánh dấu đã giao. |
| UC-34-A02 | 1 | Trả hàng khách trước chấp nhận: Q chỉ giảm khi thực giao; B/U giữ nguyên. |
| UC-34-A03 | 3 | Xác nhận giao lặp: không ghi kho/tiền lần hai; không báo đã hoàn khi P chưa đủ/sai lệch mở. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-35 — Theo dõi hồ sơ đổi/trả

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Nhân viên đổi trả, Quản lý cửa hàng, Nhân viên kho, Kế toán, Thu ngân |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-37, FR-36, FR-39 |
| Kích hoạt | Cần xem trạng thái và bước xử lý hồ sơ. |
| Tiền điều kiện | Được xem hồ sơ theo ca/phần việc; KHO chỉ dữ liệu hàng, TN chỉ liên quan. |
| Hậu điều kiện thành công / chờ | Chỉ đọc; người dùng biết phần việc còn cần xử lý. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. Chọn mã yêu cầu/hóa đơn, ngày, trạng thái hoặc loại.
2. Hệ thống hiển thị tiến độ nguồn, duyệt, hàng, thu/hoàn độc lập, lý do, C/S/K/T/F và tuổi theo BR-37 trong phạm vi quyền.
3. Người dùng xem lịch sử và việc tiếp theo; TN/DT biết nội dung thông báo tại quầy.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-35-A01 | 2 | Từ chối nhưng Q chưa bàn giao: vẫn hiện việc mở. |
| UC-35-A02 | 2 | Đã chấp nhận chờ chi: không hiển thị hoàn tất; KT/KHO không thấy dữ liệu ngoài phạm vi. |
| UC-35-A03 | 2 | Tuổi mở từ gửi tới thời điểm xem, đóng tính tới lúc đóng; hồ sơ chưa gửi không tính như đã gửi. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.
