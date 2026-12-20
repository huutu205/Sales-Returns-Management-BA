# Cách tính giá trị trả, chênh lệch và đối soát

Tất cả số tiền bằng VND, nguyên đồng, không thêm phí, thuế riêng hay tỷ giá trong MVP. Ví dụ giả lập. Không phải phương pháp kế toán/thuế áp dụng cho doanh nghiệp thật.

## 1. Chốt giá trị thanh toán của hóa đơn

Với mỗi dòng i:

- q[i]: số lượng nguyên dương; u[i]: đơn giá niêm yết tại lúc chốt; L[i]: giảm giá cấp dòng theo chính sách.
- G[i] = q[i] × u[i] - L[i], với 0 ≤ L[i] ≤ q[i] × u[i].
- G = tổng G[i]; D = giảm giá cấp toàn hóa đơn, 0 ≤ D ≤ G.
- Nếu G = 0 thì D = 0, tất cả giá trị thu bằng 0.
- Nếu G > 0, phân bổ D cho các dòng theo tỷ trọng G[i]/G. Tính phần nguyên xuống của D × G[i]/G. Phần đồng còn dư phân bổ lần lượt cho dòng có phần dư phân số lớn nhất (hòa thì ID dòng tăng dần), mỗi dòng tối đa một đồng bổ sung. Không phân bổ cho dòng G[i] = 0.
- A[i] = G[i] - D[i]; A = tổng A[i] = G-D. Lưu các giá trị phân bổ tại thời điểm hoàn tất, không dùng giá hiện tại để tính đổi/trả về sau.

Để xử lý trả từng đơn vị, phân bổ A[i] cho q[i] đơn vị theo thứ tự ảo 1..q[i]: b = floor(A[i]/q[i]), r = A[i] mod q[i]. r đơn vị đầu có giá trị b+1 đồng, phần còn lại b đồng. Tổng lại đúng A[i]. Đơn vị ảo không phải số serial vật lý; dùng để giữ phần giá trị nhất quán. Yêu cầu mới giữ các vị trí chưa bị tiêu thụ hoặc giữ bởi yêu cầu khác, theo thứ tự tăng dần. Từ chối/hủy trước chấp nhận giải phóng đúng vị trí; chấp nhận tiêu thụ đúng vị trí. Không tính lại phân bổ giữa các lần trả.

### Ví dụ E-01 — Giảm giá cấp dòng và cấp hóa đơn

| Dòng | Số lượng | Đơn giá | Giảm cấp dòng | G[i] | Giảm cấp hóa đơn D[i] | A[i] |
|---|---:|---:|---:|---:|---:|---:|
| A — Sổ tay | 2 | 100.000 | 20.000 | 180.000 | 6.001 | 173.999 |
| B — Bình nước | 1 | 120.000 | 0 | 120.000 | 4.000 | 116.000 |
| Tổng | 3 | — | 20.000 | 300.000 | 10.001 | 289.999 |

D = 10.001; phần lý thuyết A = 6.000,6, B = 4.000,4; lấy phần nguyên 6.000 + 4.000 = 10.000 và cộng 1 đồng vào A. Giá trị 2 đơn vị A là 87.000 và 86.999; B là 116.000.

| Sự kiện theo thứ tự | C | Lượng A còn có thể gửi yêu cầu | Giá trị hóa đơn chưa tiêu thụ/giữ |
|---|---:|---:|---:|
| Hóa đơn hoàn tất | — | 2 | 289.999 |
| Gửi yêu cầu trả A vị trí 1 | 87.000 | 1 | 202.999 |
| Chấp nhận yêu cầu trên | 87.000 | 1 | 202.999 |
| Gửi yêu cầu trả A vị trí 2 | 86.999 | 0 | 116.000 |
| Từ chối yêu cầu vị trí 2 | — | 1 | 202.999 |
| Gửi lại vị trí 2 và được chấp nhận | 86.999 | 0 | 116.000 |
| Trả nốt B, được chấp nhận | 116.000 | 0 | 0 |

Các lần chấp nhận C cộng đúng 289.999; lần bị từ chối không làm giảm giá trị đã thanh toán còn lại. Không thể trả vị trí đã giữ/tiêu thụ lần thứ hai.

## 2. Đổi hàng: tính chênh lệch

Với những đơn vị được giữ và sau đó chấp nhận, C = tổng giá trị phân bổ của các đơn vị đó. S = giá trị ròng của hóa đơn thay thế theo giá/giảm giá được chốt ở yêu cầu (áp dụng cùng quy tắc phân bổ). Với trả hàng, S = 0.

- Tín dụng đổi K = min(C,S).
- Khoản khách trả thêm T = max(S-C,0).
- Khoản cửa hàng phải hoàn F = max(C-S,0).
- Kiểm tra bảo toàn: C = K+F; S = K+T. F×T = 0.
- Hóa đơn đổi mới ghi thanh toán bằng K (tín dụng nội bộ) và T (tiền thực thu nếu có). K không phải tiền thu mới.

### Ví dụ E-02 — Ba tình huống đổi và một tình huống trả

Giả định mỗi tình huống độc lập, hóa đơn gốc đã thực thu 300.000 đồng, khách đổi/trả một dòng có C = 100.000 đồng, hàng và chứng từ đủ điều kiện.

| Loại | C | S | K | T | F | Doanh thu thuần nếu cùng kỳ |
|---|---:|---:|---:|---:|---:|---:|
| Trả hàng | 100.000 | 0 | 0 | 0 | 100.000 | 200.000 |
| Đổi hàng đắt hơn | 100.000 | 120.000 | 100.000 | 20.000 | 0 | 320.000 |
| Đổi hàng cùng giá | 100.000 | 100.000 | 100.000 | 0 | 0 | 300.000 |
| Đổi hàng rẻ hơn | 100.000 | 80.000 | 80.000 | 0 | 20.000 | 280.000 |

Khi đổi, doanh số của hóa đơn thay thế là S; hàng trả làm giảm C. Kho và giá trị đổi được ghi lúc chấp nhận, không đợi tiền hoàn F được xác minh. Chênh lệch thu T phải được xác minh trước thực hiện.

### Ví dụ E-03 — Đổi tiếp rồi trả hàng thay thế

1. Bán sản phẩm A với giá 100.000 đồng, thực thu 100.000.
2. Đổi toàn bộ A sang B giá 80.000, C = 100.000, K = 80.000, F = 20.000. Xác minh đã hoàn 20.000. Hóa đơn A không còn giá trị trả.
3. Sau đó B đủ điều kiện trả trên hóa đơn đổi; C = 80.000, S = 0, F = 80.000. Xác minh đã hoàn 80.000.
4. Tổng thực thu 100.000, tổng thực hoàn 100.000; doanh số 180.000, giá trị trả 180.000, doanh thu thuần 0. Không hoàn lần hai trên hóa đơn A.

Trường hợp thay bằng B giá 150.000 và thu thêm 50.000: nếu B về sau trả hợp lệ toàn bộ, hoàn tối đa 150.000; không được hoàn lại A thêm một lần. Dòng tiền của chuỗi được bảo toàn nhờ tiêu thụ hạn mức trên mỗi hóa đơn và ghi K là tín dụng nội bộ, không tính K là thu tiền.

## 3. Hoàn từng phần, tránh hoàn trùng

### Ví dụ E-04 — Nghĩa vụ 300.000 đồng

| Sự kiện | N (phải hoàn) | P (đã đối chiếu) | H (đang giữ) | Tối đa khởi tạo chi mới | Kết quả |
|---|---:|---:|---:|---:|---|
| Chấp nhận yêu cầu trả | 300.000 | 0 | 0 | 300.000 | Chờ hoàn |
| Khởi tạo chi 200.000, chưa rõ kết quả | 300.000 | 0 | 200.000 | 0 (bị chặn đến đối soát) | Chờ đối soát |
| Xác minh chi 200.000 thành công | 300.000 | 200.000 | 0 | 100.000 | Hoàn một phần |
| Xác nhận lại cùng tham chiếu 200.000 | 300.000 | 200.000 | 0 | 100.000 | Không cộng trùng |
| Thử chi 150.000 | 300.000 | 200.000 | 0 | 100.000 | Chặn |
| Chi 100.000, xác minh chắc chắn chưa chi (thất bại) | 300.000 | 200.000 | 0 | 100.000 | Cho phép thử lại bằng ID mới |
| Chi lại 100.000, xác minh thành công | 300.000 | 300.000 | 0 | 0 | Đã hoàn đủ |

Trong khi kết quả chưa rõ, số chưa giữ theo công thức N-P-H là 100.000, nhưng **không được khởi tạo chi mới** vì quy tắc một lần chi chưa rõ tại một thời điểm (BR-31). H chỉ giải phóng hoặc chuyển sang P khi đối soát có bằng chứng. Nếu chi sai số/nguồn đã thực sự xảy ra, ghi thực chi riêng, mở sai lệch và chặn lần mới; không tự động đặt P bằng N.

### Ví dụ E-05 — Hủy hóa đơn đã thu

Hóa đơn dự kiến 500.000, khách chuyển nhầm 550.000; thu thực tế được xác minh 550.000. Không hoàn tất hóa đơn và không xuất kho. Khi quyết định hủy, giải phóng giữ chỗ; quản lý độc lập duyệt hoàn toàn bộ 550.000 theo phương thức đã thu. Chờ đối soát đủ thì đóng hủy.

- Doanh số: 0; giá trị hàng trả: 0; doanh thu thuần: 0.
- Thu thực tế: 550.000. Chi đã xác minh hoàn 550.000 thì dòng tiền thuần = 0; nếu chưa hoàn, dòng tiền thuần = 550.000 và nghĩa vụ còn 550.000.
- Không tạo yêu cầu trả trên hóa đơn chưa hoàn tất; không thay đổi giá trị phải thu để hợp thức hóa sai lệch.

## 4. Báo cáo theo kỳ

Sự kiện được gán vào kỳ theo thời gian nghiệp vụ tương ứng (múi giờ Asia/Ho_Chi_Minh), không dời ngày hóa đơn gốc khi phát sinh trả. Giá trị hàng trả và nghĩa vụ hoàn gắn thời điểm chấp nhận; với hủy đã thu, nghĩa vụ gắn thời điểm quyết định hoàn được duyệt. Thu/chi tiền ghi theo thời điểm tiền thực sự di chuyển đã được xác minh (lưu thêm thời điểm xác minh). Nếu chưa xác định thời điểm tiền thực chuyển, tạm hiển thị là chưa đối soát, không tự chọn ngày. Khi có bằng chứng muộn, cập nhật báo cáo kỳ chứa thời điểm thực chuyển và lưu lịch sử xác minh; báo cáo lịch sử có thể thay đổi, cần hiển thị thời điểm lập báo cáo.

| Chỉ số | Nguồn và thời điểm | Công thức |
|---|---|---|
| Doanh số nghiệp vụ | Hóa đơn bán/đổi hoàn tất trong kỳ | Tổng giá trị thanh toán A/S, bao gồm tín dụng đổi |
| Giá trị hàng trả | Yêu cầu chính thức chấp nhận trong kỳ | Tổng C, kể cả đang chờ hoàn |
| Doanh thu thuần nghiệp vụ | Hai chỉ số trên | Doanh số - giá trị hàng trả |
| Tổng tiền thu | Thu thực tế đã xác minh trong kỳ | Tiền mặt ròng + chuyển khoản + thu thêm; không cộng tín dụng K |
| Tổng tiền chi hoàn | Chi thực tế đã xác minh trong kỳ | Tiền đã chi, kể cả đảo khoản đã thu do hủy; khoản sai lệch được chỉ rõ |
| Dòng tiền thuần | Thu và chi trong kỳ | Tổng thu - tổng chi |
| Nghĩa vụ còn mở | Tại thời điểm chốt | Σ N phát sinh đến thời điểm đó trừ Σ P đã đối chiếu hợp lệ tương ứng |
| Khoản đang chờ đối soát | Tại thời điểm chốt | Số tiền/nghĩa vụ có kết quả chưa rõ hoặc sai lệch (theo dõi, không cộng thành lần chi nữa) |

### Ví dụ E-06 — Trả hàng khác ngày, tiền hoàn khác ngày

Ngày 01: bán hoàn tất 300.000, thu 300.000. Ngày 03: chấp nhận trả một phần C = 100.000, chưa hoàn. Ngày 05: xác minh và chi hoàn đủ 100.000.

| Ngày | Doanh số | Giá trị hàng trả | Doanh thu thuần | Thu tiền | Chi hoàn | Dòng tiền thuần | Nghĩa vụ còn mở cuối ngày |
|---|---:|---:|---:|---:|---:|---:|---:|
| 01 | 300.000 | 0 | 300.000 | 300.000 | 0 | 300.000 | 0 |
| 03 | 0 | 100.000 | -100.000 | 0 | 0 | 0 | 100.000 |
| 05 | 0 | 0 | 0 | 0 | 100.000 | -100.000 | 0 |
| Toàn kỳ | 300.000 | 100.000 | 200.000 | 300.000 | 100.000 | 200.000 | 0 (tại cuối kỳ) |

Kỳ ngày 03 có doanh thu thuần âm là đúng theo định nghĩa nghiệp vụ. Không trừ C thêm một lần ở ngày 05. Không cộng các nghĩa vụ cuối ngày để tính tồn nghĩa vụ toàn kỳ. Báo cáo được xem là chỉ số vận hành mô phỏng, không phải báo cáo tài chính theo chuẩn kế toán.

## 5. Ví dụ kho E-07

Tồn bán được SKU A ban đầu = 5; giữ chỗ = 0; không bán được = 0.

| Sự kiện | Bán được | Giữ chỗ | Khả dụng | Không bán được | Hàng đang giữ từ khách |
|---|---:|---:|---:|---:|---:|
| Ban đầu | 5 | 0 | 5 | 0 | 0 |
| Chốt bán 2 | 5 | 2 | 3 | 0 | 0 |
| Bán hoàn tất 2 | 3 | 0 | 3 | 0 | 0 |
| Khách mang trả 2 kiểm tra | 3 | 0 | 3 | 0 | 2 |
| Chấp nhận: 1 đạt, 1 lỗi | 4 | 0 | 4 | 1 | 0 |
| Hoàn tiền thất bại, chờ thử lại | 4 | 0 | 4 | 1 | 0 |

Hai hàng trả đã được chấp nhận nhưng chỉ một hàng tăng tồn khả dụng. Hoàn tiền thất bại không đảo kho. Nếu yêu cầu bị từ chối trước chấp nhận, trả lại cả hai cho khách, tồn vẫn là 3 và hàng đang giữ về 0 khi bàn giao.
