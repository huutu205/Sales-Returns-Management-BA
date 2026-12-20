# Báo cáo và đối soát cuối ca — User Story & Acceptance Criteria

[Danh mục story](../02-user-story.md) · [Test Case nhóm](../test-cases/09-bao-cao.md) · [RTM](../05-rtm.md)

## US-43 — Xem báo cáo doanh số và giá trị trả

**Nguồn:** UC-43 · FR-45 · ưu tiên M.

**Tác nhân UC:** Quản lý cửa hàng, Kế toán.

**Là** Quản lý hoặc kế toán, **tôi muốn** xem doanh số và giá trị trả theo kỳ, **để** đánh giá doanh thu nghiệp vụ đúng thời điểm.

**Mô hình Phase 06:** [AD-08](../../06-mo-hinh-he-thong/preview/ad-08.svg), [SD-08](../../06-mo-hinh-he-thong/preview/sd-08.svg)

### AC-43.01 — Báo cáo khác ngày E-06

**Loại:** Chính · **FR:** FR-45 · **Test:** TC-43.01.

- **Given — Cho trước:** Ngày 01/12 bán 300.000; 03/12 chấp nhận C=100.000; 05/12 chi F=100.000; không giao dịch khác.
- **When — Khi:** Lọc từng ngày và 01–05/12/2026.
- **Then — Thì:** Ngày 01 thuần 300.000; 03 thuần -100.000; 05 thuần 0; toàn kỳ doanh số 300.000,C=100.000,thuần 200.000.

### AC-43.02 — Hóa đơn đổi và hủy

**Loại:** Biên · **FR:** FR-45 · **Test:** TC-43.02.

- **Given — Cho trước:** Trong cùng kỳ: bán 100.000, đổi rẻ S=80.000,C=100.000, hủy chưa hoàn tất có thực thu 550.000.
- **When — Khi:** Xem báo cáo doanh số và mở nguồn.
- **Then — Thì:** Doanh số 180.000,C=100.000,thuần 80.000; hủy không cộng; hoàn F không trừ lần hai.

## US-44 — Xem dòng tiền và nghĩa vụ

**Nguồn:** UC-44 · FR-46, FR-43, FR-44 · ưu tiên M.

**Tác nhân UC:** Quản lý cửa hàng, Kế toán.

**Là** Kế toán hoặc quản lý, **tôi muốn** xem dòng tiền và nghĩa vụ theo mốc, **để** đối chiếu tiền thật và số còn phải trả.

**Mô hình Phase 06:** [AD-08](../../06-mo-hinh-he-thong/preview/ad-08.svg), [SD-08](../../06-mo-hinh-he-thong/preview/sd-08.svg), [ST-05](../../06-mo-hinh-he-thong/preview/st-05.svg)

### AC-44.01 — Hủy có tiền E-05

**Loại:** Chính · **FR:** FR-46, FR-44 · **Test:** TC-44.01.

- **Given — Cho trước:** Thu thực 550.000 ngày 01, duyệt N=550.000 ngày 01, chi và đối chiếu P=550.000 ngày 03.
- **When — Khi:** Xem kỳ 01 và 01–03/12, nghĩa vụ tại cuối từng mốc.
- **Then — Thì:** Ngày 01 dòng +550.000,N−P=550.000; đến 03 toàn kỳ dòng 0, nghĩa vụ 0; không cộng các số dư cuối ngày.

### AC-44.02 — Chứng từ đến muộn

**Loại:** Biên · **FR:** FR-46 · **Test:** TC-44.02.

- **Given — Cho trước:** Chi thực 100.000 ngày 05/12, xác minh ngày 07/12; trước ngày 07 chưa có mốc đáng tin.
- **When — Khi:** Lập báo cáo ngày 05 trước/sau xác minh; xem lịch sử.
- **Then — Thì:** Trước xác minh hiển thị đối soát riêng; sau xác minh chi 100.000 thuộc ngày 05, lưu giờ lập và giờ xác minh, không dời sang 07.

### AC-44.03 — K và chi lệch

**Loại:** Ngoại lệ · **FR:** FR-46, FR-43 · **Test:** TC-44.03.

- **Given — Cho trước:** Đổi S=120.000,K=100.000,T thực 20.000; nghĩa vụ khác chi lệch thực 210.000, P chưa tăng.
- **When — Khi:** Xem dòng tiền và nghĩa vụ theo kỳ.
- **Then — Thì:** Thu mới 20.000 (không K), chi thật 210.000 riêng và lệch mở; không trừ 210.000 vào P tự động.

## US-45 — Xem báo cáo tồn và yêu cầu mở

**Nguồn:** UC-45 · FR-47, FR-08, FR-37 · ưu tiên M.

**Tác nhân UC:** Quản lý cửa hàng, Nhân viên kho, Nhân viên đổi trả.

**Là** Quản lý và nhân viên theo phạm vi, **tôi muốn** xem tồn và hồ sơ mở, **để** ưu tiên công việc còn tồn đọng.

**Mô hình Phase 06:** [AD-08](../../06-mo-hinh-he-thong/preview/ad-08.svg), [SD-08](../../06-mo-hinh-he-thong/preview/sd-08.svg)

### AC-45.01 — Nhóm tồn và tuổi

**Loại:** Chính · **FR:** FR-47, FR-08, FR-37 · **Test:** TC-45.01.

- **Given — Cho trước:** B=5,R=2,U=1,Q=2; YC-R01 gửi 08:00, 11:30 còn mở chờ bàn giao.
- **When — Khi:** QL-A lọc ca/ngày, tồn và việc mở; mở nguồn.
- **Then — Thì:** Khả dụng 3, Q riêng; tuổi 3,5 giờ, trạng thái bàn giao/duyệt/đối soát đúng; truy nguồn được.

### AC-45.02 — Báo cáo theo phần việc

**Loại:** Quyền · **FR:** FR-47 · **Test:** TC-45.02.

- **Given — Cho trước:** KHO-A phụ trách SKU, DT-A phụ trách yêu cầu; có chứng từ chi không thuộc họ.
- **When — Khi:** Mỗi người mở báo cáo; thử lọc chi tiết tiền ngoài quyền.
- **Then — Thì:** Chỉ phần báo cáo được giao, không lộ dữ liệu chi; không tự đóng hồ sơ từ báo cáo.

## US-46 — Đối soát cuối ca và bàn giao sự việc

**Nguồn:** UC-46 · FR-48, FR-17, FR-42, FR-43, FR-10, FR-11, FR-04 · ưu tiên M.

**Tác nhân UC:** Thu ngân, Nhân viên đổi trả, Nhân viên kho, Kế toán, Quản lý cửa hàng.

**Là** Nhân viên cuối ca theo vai trò, **tôi muốn** đối soát và bàn giao sự việc còn mở, **để** giữ trách nhiệm xử lý sang ca sau.

**Mô hình Phase 06:** [AD-08](../../06-mo-hinh-he-thong/preview/ad-08.svg), [SD-08](../../06-mo-hinh-he-thong/preview/sd-08.svg), [ST-08](../../06-mo-hinh-he-thong/preview/st-08.svg)

### AC-46.01 — Thu chưa rõ còn giữ kho

**Loại:** Chính · **FR:** FR-48, FR-17, FR-04 · **Test:** TC-46.01.

- **Given — Cho trước:** Ca C01 có HD-C02 chưa rõ thu R=2, người tiếp nhận C02 xác định.
- **When — Khi:** Rà cuối ca; ghi sự việc ID nguồn, căn cứ, người phụ trách và hướng đối soát.
- **Then — Thì:** R=2 vẫn giữ; sự việc mở giao đúng người, ghi audit; không tự chốt/hủy.

### AC-46.02 — Chi chưa rõ và sai lệch

**Loại:** Ngoại lệ · **FR:** FR-48, FR-42, FR-43 · **Test:** TC-46.02.

- **Given — Cho trước:** Ca C01 có LC-01 H=200.000 chưa rõ; LC khác sai nguồn có thực chi.
- **When — Khi:** Lập danh sách việc mở giao KT ca sau; kiểm tra báo cáo.
- **Then — Thì:** H giữ, tách sự việc chưa rõ/sai lệch, nguồn và căn cứ; không chi mới hay tự đóng.

### AC-46.03 — Sai lệch tồn cuối ca

**Loại:** Ngoại lệ · **FR:** FR-48, FR-10, FR-11 · **Test:** TC-46.03.

- **Given — Cho trước:** ST-A B=5,R=4, kiểm kê đề nghị giảm B=2; không có duyệt.
- **When — Khi:** KHO-A ghi sự việc; thử điều chỉnh trực tiếp khi đóng ca; tạo phiếu đề nghị.
- **Then — Thì:** Không thay B/R; phiếu đi luồng duyệt và kiểm tra số dư; báo cáo việc mở có phụ trách.
