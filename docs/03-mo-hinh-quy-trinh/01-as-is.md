# AS-IS — Mô hình hiện trạng giả lập

| Thuộc tính | Nội dung |
|---|---|
| Dự án | SRM — Hệ thống quản lý bán hàng và đổi trả |
| Phiên bản | 0.3 |
| Ngày | 20/12/2026 |
| Đầu vào | [Tổng quan Phase 01](../01-khoi-tao/01-tong-quan-du-an.md), [BRD Phase 02](../02-yeu-cau-nghiep-vu/01-brd.md) |
| Trạng thái | Hiện trạng giả định dùng cho case study; chưa quan sát/phỏng vấn doanh nghiệp thật |

Mô hình AS-IS mô tả cách một cửa hàng bán lẻ có thể vận hành khi dữ liệu bán hàng, tồn kho, đổi/trả và tiền được ghi riêng. Không giả định doanh nghiệp thật đã thực sự thực hiện các bước này. Hai sơ đồ tập trung các điểm đau P-01–P-06; không đưa toàn bộ kiểm soát TO-BE vào AS-IS.

## AS01 — Bán hàng và ghi sổ thủ công

![AS01 — Bán hàng và ghi sổ thủ công](preview/as-is-01-ban-hang.svg)

[Mở bản vẽ SVG](preview/as-is-01-ban-hang.svg) · [Tệp BPMN 2.0 nguồn](bpmn/as-is-01-ban-hang.bpmn)

**Khởi đầu:** Khách yêu cầu mua sản phẩm. **Kết thúc:** Giao dịch được ghi sổ hoặc không bán do không đủ hàng.

| Bước | Người thực hiện | Dữ liệu / đầu ra |
|---|---|---|
| 1 | Thu ngân | Tra giá, ghi sản phẩm và số lượng trên sổ/bảng tính |
| 2 | Kho | Kiểm tra tồn trong bảng tính hoặc hàng thực tế; báo lại đủ/thiếu |
| 3 | Thu ngân | Nếu đủ, tính tiền, thu và ghi hóa đơn; nếu thiếu, thông báo khách |
| 4 | Kho | Trừ lượng hàng trên sổ kho riêng |
| 5 | Kế toán | Tổng hợp thu tiền từ chứng từ và đối chiếu thủ công |

**Điểm đau:** dữ liệu SKU, hóa đơn và kho không liên kết (P-01); kiểm tra tồn không có cơ chế giữ chỗ tập trung; tổng hợp tiền và doanh số từ dữ liệu rời (P-06). Chưa xác định mức độ sai lệch hoặc thời gian thao tác thực tế.

## AS02 — Đổi/trả và ghi nhận hoàn tiền thủ công

![AS02 — Đổi/trả và hoàn tiền thủ công](preview/as-is-02-doi-tra-hoan.svg)

[Mở bản vẽ SVG](preview/as-is-02-doi-tra-hoan.svg) · [Tệp BPMN 2.0 nguồn](bpmn/as-is-02-doi-tra-hoan.bpmn)

**Khởi đầu:** Khách mang hàng yêu cầu đổi hoặc trả tại quầy. **Kết thúc:** Nhân viên thông báo kết quả xử lý hoặc từ chối.

| Bước | Người thực hiện | Dữ liệu / đầu ra |
|---|---|---|
| 1 | Nhân viên đổi trả | Tra chứng từ, đối chiếu chính sách thủ công |
| 2 | Kho | Kiểm tra tình trạng hàng; báo kết quả |
| 3 | Nhân viên đổi trả / quản lý | Xem xét yêu cầu; xin ý kiến quản lý nếu có ngoại lệ. Nếu không được đồng ý, trả hàng và thông báo |
| 4 | Nhân viên đổi trả | Tính giá đổi/hoàn và ghi yêu cầu thủ công |
| 5 | Kho | Nhận hàng, cập nhật kho riêng |
| 6 | Kế toán | Thu thêm hoặc chi hoàn theo tình huống, ghi sổ riêng |
| 7 | Nhân viên đổi trả | Thông báo kết quả cho khách |

**Điểm đau:** phụ thuộc đánh giá thủ công (P-02), khó kiểm soát lượng/tiền còn được trả trên cùng hóa đơn (P-03), quyết định ngoại lệ thiếu lịch sử thống nhất (P-04), nguy cơ phân loại hàng trả/kho sai (P-05), khó đối chiếu tiền hoàn với doanh thu (P-06).

## Thông tin cần khảo sát nếu áp dụng cho doanh nghiệp thật

- Tài liệu bán hàng, chứng từ thanh toán, sổ kho, chính sách đổi/trả và hồ sơ ngoại lệ.
- Thời gian tra hóa đơn, số lần chuyển giao, số yêu cầu cần duyệt, tỷ lệ tình trạng sai lệch và thời gian xử lý lỗi.
- Mức độ phân tách quyền hiện tại, cách giữ hàng khách trước khi quyết định, cách xác minh tiền thực sự đã thu/hoàn.
- Cách chốt ca, nguồn số liệu chỉ số và tình huống có chứng từ đến muộn.

Không tạo số liệu AS-IS hoặc tuyên bố đã cải thiện tỷ lệ/thời gian khi chưa có dữ liệu.
