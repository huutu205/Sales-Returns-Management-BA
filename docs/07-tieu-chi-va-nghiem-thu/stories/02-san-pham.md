# Sản phẩm và chính sách giá — User Story & Acceptance Criteria

[Danh mục story](../02-user-story.md) · [Test Case nhóm](../test-cases/02-san-pham.md) · [RTM](../05-rtm.md)

## US-06 — Quản lý nhóm và SKU

**Nguồn:** UC-06 · FR-05, FR-04 · ưu tiên M.

**Tác nhân UC:** Quản lý cửa hàng.

**Là** Quản lý cửa hàng, **tôi muốn** quản lý nhóm và SKU, **để** bảo đảm danh mục bán hợp lệ và lịch sử không mất.

**Mô hình Phase 06:** Đặc tả UC và dữ liệu logic (không có sơ đồ hành vi riêng).

### AC-06.01 — Tạo và ngừng SKU

**Loại:** Chính · **FR:** FR-05, FR-04 · **Test:** TC-06.01.

- **Given — Cho trước:** Chưa có SKU ST-NEW; có SKU ST-A đã bán trên HD-01.
- **When — Khi:** Tạo ST-NEW với tên, nhóm, đơn vị hợp lệ; ngừng kinh doanh ST-A.
- **Then — Thì:** Mã duy nhất, có trạng thái; ST-A không chọn bán mới nhưng hóa đơn cũ còn; ghi audit.

### AC-06.02 — Trùng mã và giá âm

**Loại:** Ngoại lệ · **FR:** FR-05 · **Test:** TC-06.02.

- **Given — Cho trước:** ST-A đã tồn tại; QL-A mở danh mục.
- **When — Khi:** Thử tạo mã ST-A; thử khai báo giá -1.
- **Then — Thì:** Cả hai bị chặn; không tạo SKU trùng hay giá âm, danh mục cũ giữ nguyên.

## US-07 — Cấu hình giá và chính sách nhóm

**Nguồn:** UC-07 · FR-06, FR-04 · ưu tiên M.

**Tác nhân UC:** Quản lý cửa hàng.

**Là** Quản lý cửa hàng, **tôi muốn** cấu hình giá/giảm và phiên bản chính sách, **để** chốt theo hiệu lực mà không thay đổi giao dịch cũ.

**Mô hình Phase 06:** Đặc tả UC và dữ liệu logic (không có sơ đồ hành vi riêng).

### AC-07.01 — Giá theo phiên bản

**Loại:** Chính · **FR:** FR-06, FR-04 · **Test:** TC-07.01.

- **Given — Cho trước:** ST-A giá 100.000 tại HD-01 hoàn tất; phiên bản mới 110.000 từ 21/12/2026.
- **When — Khi:** QL-A lưu phiên bản mới và điều kiện nhóm; TN-A chốt bán ngày 21/12; tra HD-01.
- **Then — Thì:** Hóa đơn mới dùng 110.000; HD-01 vẫn 100.000 và giá trị phân bổ cũ; nhật ký ghi phiên bản.

### AC-07.02 — Giảm sai điều kiện

**Loại:** Ngoại lệ · **FR:** FR-06 · **Test:** TC-07.02.

- **Given — Cho trước:** Giá trị hàng 100.000; giảm cấp hóa đơn được đề nghị 100.001; nhóm có chính sách baseline.
- **When — Khi:** Thử cấu hình/áp dụng giảm vượt giá trị; thử đổi ngày hạn riêng cho giao dịch.
- **Then — Thì:** Không cho giảm vượt tiền hàng; không có quyền chỉnh tùy ý hạn D+7/ngưỡng duyệt cho một giao dịch.

## US-08 — Tra cứu sản phẩm

**Nguồn:** UC-08 · FR-07, FR-08 · ưu tiên M.

**Tác nhân UC:** Thu ngân, Nhân viên đổi trả, Nhân viên kho, Quản lý cửa hàng.

**Là** Thu ngân hoặc nhân viên đổi trả, **tôi muốn** tìm SKU và thông tin hiệu lực, **để** chọn được hàng hợp lệ nhanh.

**Mô hình Phase 06:** Đặc tả UC và dữ liệu logic (không có sơ đồ hành vi riêng).

### AC-08.01 — Tìm theo mã/tên

**Loại:** Chính · **FR:** FR-07, FR-08 · **Test:** TC-08.01.

- **Given — Cho trước:** ST-A đang bán, tên Sổ tay, giá 100.000, B=5,R=2; ST-X ngừng bán.
- **When — Khi:** Tìm ST-A rồi tìm Sổ tay; lọc nhóm và trạng thái đang bán.
- **Then — Thì:** Đúng SKU, giá, điều kiện nhóm, khả dụng 3 theo quyền; ST-X không nằm trong lựa chọn bán/đổi.

### AC-08.02 — Không có kết quả

**Loại:** Ngoại lệ · **FR:** FR-07 · **Test:** TC-08.02.

- **Given — Cho trước:** Nhân viên có quyền tra cứu; mã KHONG-CO không tồn tại.
- **When — Khi:** Tìm mã KHONG-CO; thử chọn ST-X làm hàng thay thế.
- **Then — Thì:** Danh sách rỗng có thông báo; không chọn SKU ngừng bán.
