# Đặc tả Use Case — Đổi/trả — Tiếp nhận và gửi yêu cầu

**Phiên bản 0.5 · SC-06 / SC-07.** [Sơ đồ nhóm](../preview/06a-doi-tra-tiep-nhan.svg) · [Nguồn PlantUML](../plantuml/06a-doi-tra-tiep-nhan.puml) · [Quy ước chung](../01-tong-quat.md)

## UC-23 — Tiếp nhận yêu cầu đổi/trả

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Nhân viên đổi trả |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-21, FR-23, FR-24, FR-12 |
| Kích hoạt | Khách mang hàng và thông tin mua đến quầy. |
| Tiền điều kiện | Có quyền xử lý đổi/trả; chưa có yêu cầu được chấp nhận đối với phần hàng đang xét. |
| Hậu điều kiện thành công / chờ | Hồ sơ nháp/đang kiểm tra có nguồn và thời điểm; chưa giữ quyền trả, chưa nhận vào B/U. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Quan hệ UML:**
- UC-25 «extend» UC-23: Điểm mở rộng: chọn phương án; điều kiện: Loại đổi; khách chọn SKU thay thế.

**Luồng chính**

1. DT tra hóa đơn hoàn tất qua UC-20, chọn dòng SKU thuộc đúng một hóa đơn, lượng và lý do.
2. Ghi thời điểm khách giao hàng kiểm tra, chứng từ hoặc bằng chứng thay thế; tạo hồ sơ đang kiểm tra.
3. DT chọn loại trả hoặc đổi. Điểm mở rộng: chọn phương án; loại đổi có thể gọi UC-25 để chọn hàng thay thế.
4. Hệ thống hiển thị điều kiện sơ bộ và việc kiểm tra hàng UC-24; lưu bản nháp.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-23-A01 | 1 | Hóa đơn nháp/hủy, SKU không thuộc nguồn: chặn; yêu cầu bổ sung/xác minh, không ghi đè. |
| UC-23-A02 | 2 | Mất giấy: ghi căn cứ thay thế để QL xét; không xác minh được nguồn thì từ chối. |
| UC-23-A03 | 3 | Khách lẻ không cần hồ sơ; trả không cần SKU thay thế. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-24 — Kiểm tra và giữ hàng khách

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Nhân viên kho |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-22, FR-23, FR-36 |
| Kích hoạt | DT chuyển hàng khách để kiểm tra. |
| Tiền điều kiện | Có nguồn hồ sơ và hàng thực tế bàn giao; KHO được giao. |
| Hậu điều kiện thành công / chờ | Q phản ánh hàng khách đang giữ; B/U không tăng trước chấp nhận. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Luồng chính**

1. KHO đối chiếu SKU, lượng, tình trạng, bao bì/phụ kiện và lý do với dòng mua.
2. KHO ghi kết quả, phân loại dự kiến và căn cứ, xác nhận lượng Q thực nhận theo ID.
3. Hệ thống lưu kết quả và lịch sử, trả hồ sơ để DT đánh giá.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-24-A01 | 1 | SKU không khớp: ghi không hợp lệ, không chấp nhận; xử lý trả lại hàng đã giữ nếu có. |
| UC-24-A02 | 2 | Hàng lỗi/thiếu phụ kiện/nhóm hạn chế: lưu kết quả để xét ngoại lệ; không tự nhập B. |
| UC-24-A03 | 2 | Ghi lặp cùng giao nhận: không tăng Q hai lần. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-25 — Chọn hàng thay thế

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Nhân viên đổi trả |
| Tác nhân phối hợp | Không |
| Loại | Hành vi mở rộng có điều kiện (extend) |
| Yêu cầu liên quan | FR-25, FR-26 |
| Kích hoạt | Khách chọn hoặc đổi phương án SKU thay thế. |
| Tiền điều kiện | UC-23/27 ở điểm mở rộng chọn phương án; loại là đổi, chưa thu/chấp nhận. |
| Hậu điều kiện thành công / chờ | Phương án replacement đã chọn ở bản nháp/phiên bản; giữ tồn chỉ xảy ra trong UC-28 khi gửi/thay phiên bản. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Quan hệ UML:**
- UC-25 «extend» UC-23: Điểm mở rộng: chọn phương án; điều kiện: Loại đổi; khách chọn SKU thay thế.
- UC-25 «extend» UC-27: Điểm mở rộng: chọn lại phương án; điều kiện: Cần chọn lại SKU hoặc chuyển sang đổi.

**Luồng chính**

1. DT tra SKU đang bán, lựa chọn lượng và hàng thay thế.
2. Hệ thống kiểm tra lượng khả dụng và tính S theo giá/giảm hợp lệ; tính C/S/K/T/F dự kiến.
3. DT thông báo phương án cho khách và ghi lựa chọn vào bản nháp/phiên bản đang sửa.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-25-A01 | 1 | SKU ngừng kinh doanh/hết tồn: chọn lại hoặc chuyển loại trả trước khi thu, xác nhận lại. |
| UC-25-A02 | 2 | S=0 nhưng có SKU hợp lệ: loại vẫn là đổi. |
| UC-25-A03 | 3 | Khách không đồng ý: chưa gửi/chưa thay phiên bản. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-26 — Gửi yêu cầu đổi/trả

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Nhân viên đổi trả |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-23, FR-24, FR-25, FR-26, FR-27, FR-29 |
| Kích hoạt | DT xác nhận nháp và lựa chọn với khách. |
| Tiền điều kiện | Nguồn hợp lệ, có kết quả kho, dữ liệu và loại/phương án đầy đủ. |
| Hậu điều kiện thành công / chờ | Phiên bản gửi có giữ chỗ đồng bộ hoặc không gửi nếu lỗi; chưa ghi C/doanh số/chi. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Quan hệ UML:**
- UC-26 «include» UC-28: Mọi lần gửi phải tính/giữ hạn mức nguyên tử.

**Luồng chính**

1. DT kiểm tra thời điểm tiếp nhận, lý do, dòng hàng và phương án với khách.
2. Hệ thống thực hiện UC-28 bắt buộc: tính và giữ quyền trả, F và SKU thay thế cùng phiên bản.
3. Hệ thống lưu gửi, phân loại theo X và ngoại lệ chính sách; đủ điều kiện thực hiện hoặc chờ duyệt UC-36.
4. DT xem kết quả và thông báo bước kế tiếp.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-26-A01 | 1 | Kiểm soát cứng thiếu: yêu cầu bổ sung/từ chối; không dùng duyệt để bỏ qua. |
| UC-26-A02 | 2 | Hai hồ sơ tranh vị trí hoặc hàng thay thế: hồ sơ thua không giữ một phần. |
| UC-26-A03 | 3 | F>0 và X>2 triệu hoặc ngoại lệ: chờ QL độc lập; F=0 không duyệt vì tiền. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-27 — Sửa yêu cầu đã gửi

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Nhân viên đổi trả |
| Tác nhân phối hợp | Không |
| Loại | Mục tiêu người dùng |
| Yêu cầu liên quan | FR-28, FR-23, FR-24, FR-25, FR-26, FR-27, FR-29, FR-30 |
| Kích hoạt | Khách đổi lựa chọn hoặc cần bổ sung nội dung trọng yếu. |
| Tiền điều kiện | Yêu cầu đã gửi, chưa chấp nhận, chưa thu T và không có thu chưa rõ. |
| Hậu điều kiện thành công / chờ | Phiên bản mới có giữ chỗ nhất quán, duyệt/điều kiện mới; hoặc phiên bản trước không đổi. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Quan hệ UML:**
- UC-25 «extend» UC-27: Điểm mở rộng: chọn lại phương án; điều kiện: Cần chọn lại SKU hoặc chuyển sang đổi.
- UC-27 «include» UC-28: Mọi sửa phiên bản đã gửi phải tính và thay giữ đồng bộ.

**Luồng chính**

1. DT mở phiên bản đang gửi, sửa nội dung, xác nhận lại với khách. Điểm mở rộng: chọn lại phương án; nếu cần thay/chọn SKU đổi, UC-25.
2. Hệ thống thực hiện UC-28 bắt buộc để tính lại và thay giữ chỗ đồng bộ.
3. Hệ thống lưu phiên bản mới, vô hiệu duyệt cũ có liên quan, phân loại/đánh giá lại; DT xem trạng thái.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-27-A01 | 1 | Đã thu T hoặc thu chưa rõ: khóa sửa, đi UC-22/29. |
| UC-27-A02 | 2 | Không thể thay giữ chỗ hợp lệ: không ghi một phần; giữ phiên bản cũ hoặc xử lý hủy theo quyết định. |
| UC-27-A03 | 3 | Duyệt cũ không dùng cho nội dung mới. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.

## UC-28 — Tính và giữ hạn mức đổi/trả

| Thuộc tính | Nội dung |
|---|---|
| Tác nhân chính | Không có — hành vi dùng chung được gọi |
| Tác nhân phối hợp | Không |
| Loại | Hành vi dùng chung (include), không thao tác riêng |
| Yêu cầu liên quan | FR-23, FR-24, FR-25, FR-26, FR-27, FR-28, FR-29 |
| Kích hoạt | Được gọi bắt buộc từ UC-26/27. |
| Tiền điều kiện | Ngữ cảnh gửi mới hoặc thay phiên bản, có quyền hợp lệ từ UC gọi; không gọi trực tiếp. |
| Hậu điều kiện thành công / chờ | Trả kết quả và khoản giữ cho UC gọi; không phải thao tác riêng, không trực tiếp tạo nghĩa vụ hay ghi C. |
| Bảo đảm khi lỗi | Không ghi phần nghiệp vụ không hợp lệ; dữ liệu/số dư đã xác minh giữ nguyên; lỗi có lý do và dấu vết phù hợp. |

**Quan hệ UML:**
- UC-26 «include» UC-28: Mọi lần gửi phải tính/giữ hạn mức nguyên tử.
- UC-27 «include» UC-28: Mọi sửa phiên bản đã gửi phải tính và thay giữ đồng bộ.

**Luồng chính**

1. Hệ thống xác minh nguồn, SKU, lượng, thời điểm tiếp nhận đến hết D+7, điều kiện cứng và ngoại lệ; đọc phân bổ cố định gốc.
2. Chọn vị trí còn tự do theo thứ tự; tính C và S, K=min(C,S), T=max(S−C,0), F=max(C−S,0); trả dùng S=0.
3. Tính X=F hiện tại + F giữ của yêu cầu khác + F đã chấp nhận cùng hóa đơn, không cộng trùng; phân loại ngoại lệ/ngưỡng.
4. Giữ hoặc thay đồng bộ vị trí/giá trị/F và hàng thay thế trong cùng giao dịch gửi, kiểm tra cạnh tranh; đánh giá lại hồ sơ F>0 mở nếu X vượt ngưỡng.

**Luồng thay thế / ngoại lệ**

| Mã | Tại bước | Điều kiện và xử lý |
|---|---:|---|
| UC-28-A01 | 1 | Không xác minh nguồn, SKU sai hoặc lượng/giá trị vượt: báo lỗi, không giữ. |
| UC-28-A02 | 2 | Phân bổ 87.000/86.999: vị trí đã dùng không tái sử dụng; không lấy giá hiện tại. |
| UC-28-A03 | 4 | Thiếu tồn/xung đột/phiên bản cũ: trả lỗi; không giải phóng giữ cũ hoặc ghi giữ một phần trái quyết định. |

> Kiểm soát chung: FR-03 kiểm quyền và phạm vi ở mỗi yêu cầu; FR-04 ghi thao tác nhạy cảm. Trừ UC-01, các hành vi tương tác bảo vệ cần phiên hợp lệ (UC-02 cho phép đưa về đăng nhập nếu phiên đã hết hạn); hành vi include thừa hưởng ngữ cảnh UC gọi.
