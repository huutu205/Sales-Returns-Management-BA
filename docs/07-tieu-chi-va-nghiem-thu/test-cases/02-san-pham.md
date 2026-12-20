# Sản phẩm và chính sách giá — Functional Test Case

**Chưa chạy.** Điều kiện/dữ liệu dưới đây là fixture độc lập; reset trước mỗi case (trừ các bước nối tiếp trong chính case). Ghi thực tế vào [mẫu thực thi](../templates/test-execution.csv). Không sử dụng tiền thật.

[Danh mục test](../03-test-case.md) · [Story/AC](../stories/02-san-pham.md)

## TC-06.01 — Tạo và ngừng SKU

**Nguồn:** US-06 · AC-06.01 · UC-06 · FR-05, FR-04 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Chưa có SKU ST-NEW; có SKU ST-A đã bán trên HD-01.

**Bước thực hiện:**

1. Tạo ST-NEW với tên, nhóm, đơn vị hợp lệ.
2. ngừng kinh doanh ST-A.

**Kết quả kỳ vọng:** Mã duy nhất, có trạng thái; ST-A không chọn bán mới nhưng hóa đơn cũ còn; ghi audit.

**Bằng chứng cần thu:** SKU/phiên bản giá/chính sách; kết quả tra cứu và audit, hóa đơn cũ khi liên quan.

## TC-06.02 — Trùng mã và giá âm

**Nguồn:** US-06 · AC-06.02 · UC-06 · FR-05 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** ST-A đã tồn tại; QL-A mở danh mục.

**Bước thực hiện:**

1. Thử tạo mã ST-A.
2. thử khai báo giá -1.

**Kết quả kỳ vọng:** Cả hai bị chặn; không tạo SKU trùng hay giá âm, danh mục cũ giữ nguyên.

**Bằng chứng cần thu:** SKU/phiên bản giá/chính sách; kết quả tra cứu và audit, hóa đơn cũ khi liên quan.

## TC-07.01 — Giá theo phiên bản

**Nguồn:** US-07 · AC-07.01 · UC-07 · FR-06, FR-04 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** ST-A giá 100.000 tại HD-01 hoàn tất; phiên bản mới 110.000 từ 21/12/2026.

**Bước thực hiện:**

1. QL-A lưu phiên bản mới và điều kiện nhóm.
2. TN-A chốt bán ngày 21/12.
3. tra HD-01.

**Kết quả kỳ vọng:** Hóa đơn mới dùng 110.000; HD-01 vẫn 100.000 và giá trị phân bổ cũ; nhật ký ghi phiên bản.

**Bằng chứng cần thu:** SKU/phiên bản giá/chính sách; kết quả tra cứu và audit, hóa đơn cũ khi liên quan.

## TC-07.02 — Giảm sai điều kiện

**Nguồn:** US-07 · AC-07.02 · UC-07 · FR-06 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Giá trị hàng 100.000; giảm cấp hóa đơn được đề nghị 100.001; nhóm có chính sách baseline.

**Bước thực hiện:**

1. Thử cấu hình/áp dụng giảm vượt giá trị.
2. thử đổi ngày hạn riêng cho giao dịch.

**Kết quả kỳ vọng:** Không cho giảm vượt tiền hàng; không có quyền chỉnh tùy ý hạn D+7/ngưỡng duyệt cho một giao dịch.

**Bằng chứng cần thu:** SKU/phiên bản giá/chính sách; kết quả tra cứu và audit, hóa đơn cũ khi liên quan.

## TC-08.01 — Tìm theo mã/tên

**Nguồn:** US-08 · AC-08.01 · UC-08 · FR-07, FR-08 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** ST-A đang bán, tên Sổ tay, giá 100.000, B=5,R=2; ST-X ngừng bán.

**Bước thực hiện:**

1. Tìm ST-A rồi tìm Sổ tay.
2. lọc nhóm và trạng thái đang bán.

**Kết quả kỳ vọng:** Đúng SKU, giá, điều kiện nhóm, khả dụng 3 theo quyền; ST-X không nằm trong lựa chọn bán/đổi.

**Bằng chứng cần thu:** SKU/phiên bản giá/chính sách; kết quả tra cứu và audit, hóa đơn cũ khi liên quan.

## TC-08.02 — Không có kết quả

**Nguồn:** US-08 · AC-08.02 · UC-08 · FR-07 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Nhân viên có quyền tra cứu; mã KHONG-CO không tồn tại.

**Bước thực hiện:**

1. Tìm mã KHONG-CO.
2. thử chọn ST-X làm hàng thay thế.

**Kết quả kỳ vọng:** Danh sách rỗng có thông báo; không chọn SKU ngừng bán.

**Bằng chứng cần thu:** SKU/phiên bản giá/chính sách; kết quả tra cứu và audit, hóa đơn cũ khi liên quan.
