# Phê duyệt ngoại lệ và hủy có tiền — User Story & Acceptance Criteria

[Danh mục story](../02-user-story.md) · [Test Case nhóm](../test-cases/07-phe-duyet.md) · [RTM](../05-rtm.md)

## US-36 — Duyệt ngoại lệ đổi/trả

**Nguồn:** UC-36 · FR-29, FR-30, FR-03, FR-04, FR-31 · ưu tiên M.

**Tác nhân UC:** Quản lý cửa hàng.

**Là** Quản lý cửa hàng, **tôi muốn** duyệt ngoại lệ và ngưỡng hoàn theo căn cứ, **để** không tự duyệt hay vượt kiểm soát cứng.

**Mô hình Phase 06:** [AD-03](../../06-mo-hinh-he-thong/preview/ad-03.svg), [SD-03](../../06-mo-hinh-he-thong/preview/sd-03.svg), [ST-02](../../06-mo-hinh-he-thong/preview/st-02.svg), [ST-03](../../06-mo-hinh-he-thong/preview/st-03.svg)

### AC-36.01 — Lũy kế vượt ngưỡng

**Loại:** Biên · **FR:** FR-29, FR-30 · **Test:** TC-36.01.

- **Given — Cho trước:** Cùng hóa đơn, A giữ F=1.500.000 chưa chấp nhận; B gửi F=600.000, không ngoại lệ.
- **When — Khi:** Gửi B; kiểm tra A và B trước chấp nhận.
- **Then — Thì:** X=2.100.000; cả hai F>0 đang mở phải đánh giá lại và chờ duyệt nếu chưa có quyết định hợp lệ.

### AC-36.02 — Tự duyệt/lỗi cứng

**Loại:** Quyền · **FR:** FR-30, FR-03 · **Test:** TC-36.02.

- **Given — Cho trước:** DT-A kiêm QL gửi YC-R02; fixture khác chọn SKU sai hóa đơn.
- **When — Khi:** DT-A tự duyệt; QL-A thử ghi đè SKU sai.
- **Then — Thì:** Không tự duyệt, không bỏ qua lỗi cứng; không có chấp nhận.

### AC-36.03 — Quyết định đúng phiên bản

**Loại:** Chính · **FR:** FR-30, FR-04, FR-31 · **Test:** TC-36.03.

- **Given — Cho trước:** YC-R02 ngoài hạn nhưng cứng đạt, revision 1, DT-A gửi, QL-A độc lập.
- **When — Khi:** QL-A xem F/X và chứng từ, quyết định có lý do; thử dùng quyết định khi nội dung đã sửa revision 2.
- **Then — Thì:** Lưu quyết định và audit đúng revision; revision 2 không dùng duyệt cũ; nếu từ chối chuyển xử lý trả hàng.

### AC-36.04 — Không hồi tố đã chấp nhận

**Loại:** Biên · **FR:** FR-29, FR-30 · **Test:** TC-36.04.

- **Given — Cho trước:** A F=1.500.000 đã chấp nhận, B mới F=600.000 cùng hóa đơn, C từng gửi nhưng đã hủy F=400.000.
- **When — Khi:** Đánh giá B và tra trạng thái A/C.
- **Then — Thì:** X=2.100.000 kể cả A chưa hoàn, không cộng C đã hủy; B cần duyệt, không hồi tố A.

## US-37 — Duyệt hoàn do hủy có tiền

**Nguồn:** UC-37 · FR-20, FR-33, FR-38, FR-03, FR-04, FR-44 · ưu tiên M.

**Tác nhân UC:** Quản lý cửa hàng.

**Là** Quản lý cửa hàng, **tôi muốn** duyệt hoàn khoản thực thu khi hủy, **để** không trả sai giá trị hoặc bỏ qua phân tách quyền.

**Mô hình Phase 06:** [AD-05](../../06-mo-hinh-he-thong/preview/ad-05.svg), [SD-05](../../06-mo-hinh-he-thong/preview/sd-05.svg), [ST-01](../../06-mo-hinh-he-thong/preview/st-01.svg), [ST-02](../../06-mo-hinh-he-thong/preview/st-02.svg), [ST-03](../../06-mo-hinh-he-thong/preview/st-03.svg), [ST-05](../../06-mo-hinh-he-thong/preview/st-05.svg)

### AC-37.01 — Duyệt hai nguồn hủy

**Loại:** Chính · **FR:** FR-20, FR-33, FR-38, FR-04 · **Test:** TC-37.01.

- **Given — Cho trước:** HD-C03 thực thu 550.000 dự kiến 500.000; YC-D02 thu T 20.000 chưa chấp nhận; hai nguồn đã xác nhận không tiếp tục.
- **When — Khi:** QL-A độc lập duyệt từng nguồn có căn cứ.
- **Then — Thì:** N riêng 550.000 và 20.000, đúng phương thức/nguồn, P=H=0; audit; không ghi doanh số/C.

### AC-37.02 — Tự duyệt/chưa xác minh

**Loại:** Ngoại lệ · **FR:** FR-03, FR-38, FR-44 · **Test:** TC-37.02.

- **Given — Cho trước:** Nguồn tiền chưa rõ hoặc QL là người gửi; nguồn khác đã có N chưa đủ P.
- **When — Khi:** Thử duyệt hai fixture đầu; thử đóng nguồn thứ ba.
- **Then — Thì:** Không tạo N khi thiếu căn cứ hoặc tự duyệt; nguồn thứ ba vẫn chờ hoàn, không tạo N lần hai.
