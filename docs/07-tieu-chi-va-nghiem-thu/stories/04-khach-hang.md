# Hồ sơ khách hàng tùy chọn — User Story & Acceptance Criteria

[Danh mục story](../02-user-story.md) · [Test Case nhóm](../test-cases/04-khach-hang.md) · [RTM](../05-rtm.md)

## US-14 — Quản lý hồ sơ khách tùy chọn

**Nguồn:** UC-14 · FR-12, FR-03, FR-04 · ưu tiên M.

**Tác nhân UC:** Thu ngân, Nhân viên đổi trả, Quản lý cửa hàng.

**Là** Thu ngân hoặc nhân viên đổi trả, **tôi muốn** chọn khách lẻ hoặc lưu hồ sơ khi đồng ý, **để** phục vụ mà không bắt buộc thu thập thông tin.

**Mô hình Phase 06:** Đặc tả UC và dữ liệu logic (không có sơ đồ hành vi riêng).

### AC-14.01 — Khách lẻ

**Loại:** Chính · **FR:** FR-12 · **Test:** TC-14.01.

- **Given — Cho trước:** Khách không đồng ý lưu hồ sơ, SKU hợp lệ.
- **When — Khi:** Chọn khách lẻ và lập hóa đơn; tra lại hóa đơn theo mã.
- **Then — Thì:** Không bắt nhập thông tin khách; lập/tra được, liên kết khách để trống.

### AC-14.02 — Liên hệ tùy chọn

**Loại:** Quyền · **FR:** FR-12, FR-03, FR-04 · **Test:** TC-14.02.

- **Given — Cho trước:** KH-GIA01 đồng ý lưu tên/liên hệ giả lập; DT-A có quyền, KHO-A không.
- **When — Khi:** DT-A cập nhật tên; tra hóa đơn cũ; KHO-A mở liên hệ trực tiếp.
- **Then — Thì:** Liên kết hóa đơn giữ ID KH-GIA01; audit thay đổi phù hợp; KHO-A không thấy liên hệ.

## US-15 — Rà soát thông tin khách

**Nguồn:** UC-15 · FR-12, FR-04 · ưu tiên M.

**Tác nhân UC:** Quản lý cửa hàng.

**Là** Quản lý cửa hàng, **tôi muốn** rà soát hồ sơ lâu không giao dịch, **để** giảm lưu giữ liên hệ không cần thiết.

**Mô hình Phase 06:** Đặc tả UC và dữ liệu logic (không có sơ đồ hành vi riêng).

### AC-15.01 — Ẩn liên hệ theo rà soát

**Loại:** Chính · **FR:** FR-12, FR-04 · **Test:** TC-15.01.

- **Given — Cho trước:** Ngày rà soát 20/12/2026; KH-GIA01 giao dịch cuối 19/12/2025, có hóa đơn lịch sử.
- **When — Khi:** QL-A lọc không giao dịch 12 tháng; quyết định ẩn/ẩn danh liên hệ.
- **Then — Thì:** KH-GIA01 xuất hiện; liên hệ không hiển thị, khóa và hóa đơn lịch sử giữ nguyên; lưu quyết định.

### AC-15.02 — Hồ sơ gần đây

**Loại:** Biên · **FR:** FR-12 · **Test:** TC-15.02.

- **Given — Cho trước:** KH-GIA02 giao dịch cuối 01/12/2026; chưa quyết định ẩn.
- **When — Khi:** Chạy danh sách; tra KH-GIA02.
- **Then — Thì:** Không được đưa vào nhóm 12 tháng; không tự xóa/ẩn hồ sơ.
