# Đặc tả Use Case — Hoàn tiền và đối soát

**Phiên bản 0.5 · SC-08.** [Sơ đồ nhóm](../preview/08-hoan-tien.svg) · [Nguồn PlantUML](../plantuml/08-hoan-tien.puml) · [Quy ước chung](../01-tong-quat.md)

## UC-38 — Tra cứu nghĩa vụ hoàn

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Kế toán, Quản lý cửa hàng, Thu ngân, Nhân viên đổi trả |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-39, FR-38, FR-44 |
| Kích hoạt | Cần xem nghĩa vụ, số còn phải hoàn hoặc tiến độ. |
| Tiền điều kiện | Có quyền tra nguồn; TN/DT xem trạng thái nguồn quầy, không toàn bộ chứng từ chi. |
| Hậu điều kiện thành công / chờ | Chỉ tra cứu; số dư và lịch sử không đổi. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. Người dùng lọc nguồn, ngày và trạng thái.
2. Hệ thống hiển thị N, P, H, N−P, phương thức gốc và việc đang giữ/đối soát theo quyền.
3. KT/QL tra từng lần chi, chứng từ, sai lệch; TN/DT xem trạng thái được phép.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-38-A01 | 2 | N=300.000, P=200.000, H=100.000: còn 100.000, đang giữ 100.000, không coi H là đã hoàn. |
| UC-38-A02 | 3 | ID ngoài phạm vi: không trả chi tiết; nghĩa vụ chưa có không tạo thủ công. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-39 — Chuẩn bị lần chi hoàn

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Kế toán |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-40, FR-38, FR-39 |
| Kích hoạt | KT cần thực hiện một phần/toàn bộ khoản hoàn hợp lệ. |
| Tiền điều kiện | Nguồn đủ điều kiện bàn giao theo TB02/TB04, nghĩa vụ N>0, phương thức và bằng chứng nguồn xác minh được. |
| Hậu điều kiện thành công / chờ | Lần chi đã chuẩn bị, H được giữ; không tự chuyển tiền và chưa tăng P. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. KT mở nghĩa vụ và chọn số chi.
2. Hệ thống kiểm lại N−P−H, số nguyên dương, quyền, phương thức gốc, nguồn nhận, không có lần chưa rõ/sai lệch mở.
3. Hệ thống tạo tham chiếu duy nhất, giữ H một lần; KT thực hiện khoản chi bên ngoài sau khi đủ căn cứ.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-39-A01 | 2 | N=300.000/P=200.000, chi 150.000: chặn; chỉ tối đa 100.000. |
| UC-39-A02 | 2 | Chưa xác minh nguồn hoặc có H/lần chi chưa rõ: chuyển UC-41, không tạo lần mới. |
| UC-39-A03 | 3 | Yêu cầu cạnh tranh hoặc lặp: không giữ vượt, không chi hai lần; kiểm tra trạng thái theo ID trước khi tiếp tục. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-40 — Ghi nhận kết quả lần chi

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Kế toán |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-41, FR-44, FR-04 |
| Kích hoạt | KT có kết quả chi bên ngoài theo tham chiếu. |
| Tiền điều kiện | Có lần chi hợp lệ đã chuẩn bị; chứng từ/ kết quả tương ứng. |
| Hậu điều kiện thành công / chờ | N/P/H và lịch sử chính xác; dòng tiền thực tế theo bằng chứng; nguồn/ nghĩa vụ đóng khi đủ điều kiện. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. KT mở đúng tham chiếu, nhập thực chi, phương thức, thời điểm, chứng từ và kết quả.
2. Hệ thống đối chiếu số/nguồn: chi đúng xác minh cộng P một lần và giảm H; chắc chắn chưa chi giải phóng H; chưa rõ/lệch giữ H và mở đối soát.
3. Hệ thống đánh giá N/P/H và sai lệch; nếu đủ sạch thì đóng nghĩa vụ, nguồn đóng chỉ khi bàn giao đủ.
4. KT xem kết quả; nếu thất bại chắc chắn mới có thể chuẩn bị lượt mới theo UC-39.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-40-A01 | 2 | Cùng tham chiếu xác minh lặp: không tăng P hai lần. |
| UC-40-A02 | 2 | Chưa rõ: UC-41; sai lệch: UC-42; không tự đánh dấu hoàn đủ hoặc thử chi lại. |
| UC-40-A03 | 3 | P=N nhưng còn sự việc sai lệch: không đóng; nguồn còn giao nhận hiển thị chờ. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-41 — Đối soát lần chi chưa rõ

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Kế toán |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-42, FR-41, FR-44, FR-04 |
| Kích hoạt | Một lần chi đang chờ xác minh. |
| Tiền điều kiện | Có lần chi chưa rõ/đang khóa H; chưa tạo lần mới. |
| Hậu điều kiện thành công / chờ | Trạng thái thu hồi thông tin rõ hoặc vẫn chờ; không cấn tiền sai/không tự chuyển tiền. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. KT mở tham chiếu, đối chiếu chứng từ mới, số tiền, thời điểm, nguồn nhận và phương thức.
2. KT xác định đúng đã chi, chắc chắn chưa chi, hoặc vẫn chưa rõ/lệch và ghi căn cứ.
3. Hệ thống ghi kết quả nhất quán: đúng cộng P một lần và giảm H; chắc chắn chưa chi giải phóng H; chưa rõ tiếp tục giữ; lệch chuyển UC-42.
4. Hệ thống kiểm điều kiện đóng; KT theo dõi hoặc chuẩn bị lần mới chỉ khi cho phép.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-41-A01 | 2 | Chứng từ không đủ: ghi chờ, không thử lại. |
| UC-41-A02 | 3 | H=200.000, chi đúng được xác minh: P tăng đúng 200.000, H giảm 200.000; trùng chứng từ không ghi thêm. |
| UC-41-A03 | 3 | Chắc chắn chưa chi: lần mới có tham chiếu khác, vẫn kiểm số còn phải hoàn. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-42 — Xử lý sai lệch hoàn

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Kế toán |
| Tác nhân phối hợp | Quản lý cửa hàng |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-43, FR-44, FR-46, FR-04 |
| Kích hoạt | Bằng chứng cho thấy chi sai số hoặc sai nguồn. |
| Tiền điều kiện | Có lần chi và sự việc lệch; thực tế ghi tách khoản dự kiến. |
| Hậu điều kiện thành công / chờ | Sự việc sai lệch truy vết được; dữ liệu thực chi không bị xóa; P chỉ cập nhật với căn cứ hợp lệ. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. KT mở sự việc, ghi ID nguồn, số/nguồn dự kiến và thực tế đã xác minh, bằng chứng, thời điểm.
2. Hệ thống phản ánh thực chi riêng trong dòng tiền; không tự tăng P, giữ khóa lần chi mới.
3. KT phối hợp QL ghi hướng xử lý ngoài MVP, người phụ trách và căn cứ giải quyết; khi có xác nhận đối soát hợp lệ mới cập nhật sự việc có lưu vết.
4. Hệ thống kiểm lại trạng thái nghĩa vụ/số dư trước bất kỳ chi tiếp hoặc đóng nguồn.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-42-A01 | 1 | Số thực chi chưa rõ: vẫn đối soát UC-41, không tự ghi đã chi. |
| UC-42-A02 | 2 | Chi sai 120.000 thay 100.000: dòng tiền phản ánh 120.000 có chứng từ; không tự cấn 100.000 vào P. |
| UC-42-A03 | 3 | Chưa có bằng chứng giải quyết: giữ mở và khóa, không mặc định thu hồi tiền/chỉnh chứng từ. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.
