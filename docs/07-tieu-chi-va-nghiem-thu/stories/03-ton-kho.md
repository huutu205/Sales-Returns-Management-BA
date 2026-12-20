# Tồn kho và điều chỉnh — User Story & Acceptance Criteria

[Danh mục story](../02-user-story.md) · [Test Case nhóm](../test-cases/03-ton-kho.md) · [RTM](../05-rtm.md)

## US-09 — Tra cứu tồn và sổ kho

**Nguồn:** UC-09 · FR-08, FR-07 · ưu tiên M.

**Tác nhân UC:** Nhân viên kho, Quản lý cửa hàng, Thu ngân, Nhân viên đổi trả.

**Là** Nhân viên kho, **tôi muốn** tra tồn và lịch sử theo SKU, **để** phân biệt hàng bán, giữ và hàng kiểm tra.

**Mô hình Phase 06:** [AD-07](../../06-mo-hinh-he-thong/preview/ad-07.svg)

### AC-09.01 — Tách B/R/U/Q

**Loại:** Chính · **FR:** FR-08 · **Test:** TC-09.01.

- **Given — Cho trước:** ST-A: B=5,R=2,U=1,Q=2, có sổ kho gắn HD-01.
- **When — Khi:** KHO-A tra tồn, lọc SKU ST-A và mở sổ.
- **Then — Thì:** Hiển thị B=5,R=2,U=1,Q=2, khả dụng=3; liên kết HD-01; Q không thuộc tồn cửa hàng.

### AC-09.02 — Giới hạn dữ liệu kho

**Loại:** Quyền · **FR:** FR-08, FR-07 · **Test:** TC-09.02.

- **Given — Cho trước:** TN-A và KHO-A được giao cùng SKU; TN chỉ xem khả dụng.
- **When — Khi:** TN-A tra SKU rồi truy cập trực tiếp chi tiết sổ kho.
- **Then — Thì:** Thấy khả dụng 3; không thấy bản ghi ngoài phạm vi kho.

## US-10 — Ghi nhập tồn

**Nguồn:** UC-10 · FR-09, FR-04 · ưu tiên M.

**Tác nhân UC:** Nhân viên kho.

**Là** Nhân viên kho, **tôi muốn** ghi nhập bổ sung theo phân loại, **để** tồn chính xác và có sổ chứng từ.

**Mô hình Phase 06:** [AD-07](../../06-mo-hinh-he-thong/preview/ad-07.svg)

### AC-10.01 — Nhập hai nhóm

**Loại:** Chính · **FR:** FR-09, FR-04 · **Test:** TC-10.01.

- **Given — Cho trước:** ST-A B=5,R=0,U=1; chứng từ NK-01 và NK-02 có căn cứ.
- **When — Khi:** Ghi nhập 3 bán được NK-01; ghi 2 không bán được NK-02.
- **Then — Thì:** B=8,R=0,U=3, hai bút toán đúng nguồn, người, thời điểm, lý do.

### AC-10.02 — Lượng sai và gửi lại

**Loại:** Ngoại lệ · **FR:** FR-09 · **Test:** TC-10.02.

- **Given — Cho trước:** NK-01 đã ghi thành công; B=8,U=3.
- **When — Khi:** Gửi lại NK-01 cùng dữ liệu; thử nhập lượng 0 hoặc -1 với mã mới.
- **Then — Thì:** Không tăng B lần hai; lượng không dương bị chặn; sổ không phát sinh bút toán sai.

## US-11 — Đề nghị điều chỉnh tồn

**Nguồn:** UC-11 · FR-10, FR-04 · ưu tiên M.

**Tác nhân UC:** Nhân viên kho.

**Là** Nhân viên kho, **tôi muốn** gửi phiếu đề nghị điều chỉnh tồn, **để** quản lý xem xét căn cứ trước khi thay số dư.

**Mô hình Phase 06:** [AD-07](../../06-mo-hinh-he-thong/preview/ad-07.svg), [SD-07](../../06-mo-hinh-he-thong/preview/sd-07.svg), [ST-03](../../06-mo-hinh-he-thong/preview/st-03.svg), [ST-08](../../06-mo-hinh-he-thong/preview/st-08.svg)

### AC-11.01 — Đề nghị giảm tồn

**Loại:** Chính · **FR:** FR-10, FR-04 · **Test:** TC-11.01.

- **Given — Cho trước:** ST-A B=5,R=0,U=1; kiểm kê lệch 2 bán được, có chứng từ DC-01.
- **When — Khi:** KHO-A gửi phiếu delta B=-2, lý do và chứng từ.
- **Then — Thì:** Phiếu chờ duyệt đúng phiên bản; B vẫn 5; ghi nguồn/người gửi.

### AC-11.02 — Thiếu lý do

**Loại:** Ngoại lệ · **FR:** FR-10 · **Test:** TC-11.02.

- **Given — Cho trước:** Có SKU ST-A nhưng không có căn cứ điều chỉnh.
- **When — Khi:** Thử gửi delta B=-2 bỏ trống lý do/chứng từ.
- **Then — Thì:** Không gửi phiếu hợp lệ; B/R/U không đổi.

## US-12 — Duyệt điều chỉnh tồn

**Nguồn:** UC-12 · FR-10, FR-03, FR-04 · ưu tiên M.

**Tác nhân UC:** Quản lý cửa hàng.

**Là** Quản lý cửa hàng, **tôi muốn** duyệt phiếu điều chỉnh độc lập, **để** chỉ cho phép ghi số dư có căn cứ.

**Mô hình Phase 06:** [AD-07](../../06-mo-hinh-he-thong/preview/ad-07.svg), [SD-07](../../06-mo-hinh-he-thong/preview/sd-07.svg), [ST-03](../../06-mo-hinh-he-thong/preview/st-03.svg), [ST-08](../../06-mo-hinh-he-thong/preview/st-08.svg)

### AC-12.01 — Duyệt đúng phiên bản

**Loại:** Chính · **FR:** FR-10, FR-04 · **Test:** TC-12.01.

- **Given — Cho trước:** DC-01 chờ duyệt, KHO-A gửi giảm B=2; QL-A độc lập.
- **When — Khi:** QL-A xem căn cứ; duyệt đúng revision 1.
- **Then — Thì:** Lưu quyết định, lý do, người/thời điểm; B chưa đổi; đúng phiên bản được phép thực hiện.

### AC-12.02 — Tự duyệt và sửa

**Loại:** Quyền · **FR:** FR-10, FR-03 · **Test:** TC-12.02.

- **Given — Cho trước:** KHO-A kiêm QL đã gửi DC-01; hoặc revision 2 sửa delta từ -2 thành -3.
- **When — Khi:** Thử tự duyệt; thử thực hiện bằng quyết định revision 1 sau khi sửa.
- **Then — Thì:** Tự duyệt bị chặn; quyết định cũ không còn hiệu lực, cần duyệt lại.

## US-13 — Thực hiện điều chỉnh đã duyệt

**Nguồn:** UC-13 · FR-11, FR-04 · ưu tiên M.

**Tác nhân UC:** Nhân viên kho.

**Là** Nhân viên kho, **tôi muốn** thực hiện đúng phiếu đã duyệt, **để** sổ kho và tồn không sai lệch.

**Mô hình Phase 06:** [AD-07](../../06-mo-hinh-he-thong/preview/ad-07.svg), [SD-07](../../06-mo-hinh-he-thong/preview/sd-07.svg), [ST-08](../../06-mo-hinh-he-thong/preview/st-08.svg)

### AC-13.01 — Thực hiện hợp lệ

**Loại:** Chính · **FR:** FR-11, FR-04 · **Test:** TC-13.01.

- **Given — Cho trước:** DC-01 duyệt giảm B=2, ST-A B=5,R=1,U=1, chưa thực hiện.
- **When — Khi:** KHO-A thực hiện; gửi lại cùng khóa.
- **Then — Thì:** B=3,R=1,U=1, khả dụng 2; một bút toán và một hiệu lực, audit đầy đủ.

### AC-13.02 — Tồn thay đổi sau duyệt

**Loại:** Biên · **FR:** FR-11 · **Test:** TC-13.02.

- **Given — Cho trước:** DC-01 duyệt giảm B=2, B=5 nhưng R tăng 4.
- **When — Khi:** Thực hiện DC-01.
- **Then — Thì:** Chặn vì B mới 3 nhỏ hơn R=4; cần rà soát, B/R/U và sổ không đổi.
