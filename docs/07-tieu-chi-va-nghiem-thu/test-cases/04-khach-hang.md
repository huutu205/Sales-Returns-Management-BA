# Hồ sơ khách hàng tùy chọn — Functional Test Case

**Chưa chạy.** Điều kiện/dữ liệu dưới đây là fixture độc lập; reset trước mỗi case (trừ các bước nối tiếp trong chính case). Ghi thực tế vào [mẫu thực thi](../templates/test-execution.csv). Không sử dụng tiền thật.

[Danh mục test](../03-test-case.md) · [Story/AC](../stories/04-khach-hang.md)

## TC-14.01 — Khách lẻ

**Nguồn:** US-14 · AC-14.01 · UC-14 · FR-12 · Chính · ưu tiên S · Chưa chạy.

**Điều kiện và dữ liệu thử:** Khách không đồng ý lưu hồ sơ, SKU hợp lệ.

**Bước thực hiện:**

1. Chọn khách lẻ và lập hóa đơn.
2. tra lại hóa đơn theo mã.

**Kết quả kỳ vọng:** Không bắt nhập thông tin khách; lập/tra được, liên kết khách để trống.

**Bằng chứng cần thu:** ID khách/hóa đơn, trạng thái đồng ý/ẩn; ảnh đúng quyền không lưu liên hệ thật.

## TC-14.02 — Liên hệ tùy chọn

**Nguồn:** US-14 · AC-14.02 · UC-14 · FR-12, FR-03, FR-04 · Quyền · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** KH-GIA01 đồng ý lưu tên/liên hệ giả lập; DT-A có quyền, KHO-A không.

**Bước thực hiện:**

1. DT-A cập nhật tên.
2. tra hóa đơn cũ.
3. KHO-A mở liên hệ trực tiếp.

**Kết quả kỳ vọng:** Liên kết hóa đơn giữ ID KH-GIA01; audit thay đổi phù hợp; KHO-A không thấy liên hệ.

**Bằng chứng cần thu:** ID khách/hóa đơn, trạng thái đồng ý/ẩn; ảnh đúng quyền không lưu liên hệ thật.

## TC-15.01 — Ẩn liên hệ theo rà soát

**Nguồn:** US-15 · AC-15.01 · UC-15 · FR-12, FR-04 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Ngày rà soát 20/12/2026; KH-GIA01 giao dịch cuối 19/12/2025, có hóa đơn lịch sử.

**Bước thực hiện:**

1. QL-A lọc không giao dịch 12 tháng.
2. quyết định ẩn/ẩn danh liên hệ.

**Kết quả kỳ vọng:** KH-GIA01 xuất hiện; liên hệ không hiển thị, khóa và hóa đơn lịch sử giữ nguyên; lưu quyết định.

**Bằng chứng cần thu:** ID khách/hóa đơn, trạng thái đồng ý/ẩn; ảnh đúng quyền không lưu liên hệ thật.

## TC-15.02 — Hồ sơ gần đây

**Nguồn:** US-15 · AC-15.02 · UC-15 · FR-12 · Biên · ưu tiên S · Chưa chạy.

**Điều kiện và dữ liệu thử:** KH-GIA02 giao dịch cuối 01/12/2026; chưa quyết định ẩn.

**Bước thực hiện:**

1. Chạy danh sách.
2. tra KH-GIA02.

**Kết quả kỳ vọng:** Không được đưa vào nhóm 12 tháng; không tự xóa/ẩn hồ sơ.

**Bằng chứng cần thu:** ID khách/hóa đơn, trạng thái đồng ý/ẩn; ảnh đúng quyền không lưu liên hệ thật.
