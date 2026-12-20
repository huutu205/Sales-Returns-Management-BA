# Tài khoản, quyền và nhật ký — User Story & Acceptance Criteria

[Danh mục story](../02-user-story.md) · [Test Case nhóm](../test-cases/01-tai-khoan.md) · [RTM](../05-rtm.md)

## US-01 — Đăng nhập

**Nguồn:** UC-01 · FR-01, FR-03 · ưu tiên M.

**Tác nhân UC:** Nhân viên.

**Là** Nhân viên, **tôi muốn** đăng nhập bằng tài khoản nội bộ, **để** truy cập công việc đúng vai trò.

**Mô hình Phase 06:** [AD-01](../../06-mo-hinh-he-thong/preview/ad-01.svg), [SD-01](../../06-mo-hinh-he-thong/preview/sd-01.svg)

### AC-01.01 — Đăng nhập hợp lệ

**Loại:** Chính · **FR:** FR-01, FR-03 · **Test:** TC-01.01.

- **Given — Cho trước:** Tài khoản TN-A hoạt động, có quyền bán trong ca C01; thông tin xác thực demo hợp lệ.
- **When — Khi:** Mở trang đăng nhập; nhập TN-A và mật khẩu demo hợp lệ; xác nhận.
- **Then — Thì:** Cấp phiên TN-A; menu bán/tra cứu trong phạm vi; không có quyền xác minh chi.

### AC-01.02 — Sai hoặc khóa

**Loại:** Ngoại lệ · **FR:** FR-01 · **Test:** TC-01.02.

- **Given — Cho trước:** TN-A hoạt động, TN-B đã ngừng; không có phiên.
- **When — Khi:** Thử TN-A với mật khẩu sai; thử TN-B với mật khẩu đúng.
- **Then — Thì:** Cả hai không có phiên; thông báo tiếng Việt không lộ bí mật; không truy cập chức năng bảo vệ.

### AC-01.03 — Truy cập trực tiếp

**Loại:** Quyền · **FR:** FR-03 · **Test:** TC-01.03.

- **Given — Cho trước:** TN-A đã đăng nhập, lần chi LC-001 thuộc KT.
- **When — Khi:** Mở trực tiếp ID LC-001 và thử xác minh chi.
- **Then — Thì:** Từ chối truy cập/thao tác ngoài quyền; dữ liệu chi và P/H không đổi.

## US-02 — Đăng xuất

**Nguồn:** UC-02 · FR-01, FR-03 · ưu tiên M.

**Tác nhân UC:** Nhân viên.

**Là** Nhân viên, **tôi muốn** đăng xuất an toàn, **để** người dùng máy sau không dùng phiên của tôi.

**Mô hình Phase 06:** [AD-01](../../06-mo-hinh-he-thong/preview/ad-01.svg), [SD-01](../../06-mo-hinh-he-thong/preview/sd-01.svg)

### AC-02.01 — Thu hồi phiên

**Loại:** Chính · **FR:** FR-01 · **Test:** TC-02.01.

- **Given — Cho trước:** TN-A có phiên hợp lệ đang xem hóa đơn.
- **When — Khi:** Đăng xuất; dùng lại phiên cũ để tải hóa đơn.
- **Then — Thì:** Phiên bị thu hồi; yêu cầu bảo vệ bị chặn và yêu cầu đăng nhập lại.

### AC-02.02 — Quay lại màn hình cũ

**Loại:** Ngoại lệ · **FR:** FR-01, FR-03 · **Test:** TC-02.02.

- **Given — Cho trước:** Đã đăng xuất khỏi ca, trình duyệt còn màn hình trước đó.
- **When — Khi:** Quay lại trang và thử lưu hóa đơn nháp; tải lại.
- **Then — Thì:** Không ghi nháp, không đọc thêm dữ liệu bảo vệ bằng phiên cũ.

## US-03 — Xác nhận yêu cầu cấp quyền

**Nguồn:** UC-03 · FR-02, FR-03, FR-04 · ưu tiên M.

**Tác nhân UC:** Quản lý cửa hàng.

**Là** Quản lý cửa hàng, **tôi muốn** xác nhận căn cứ cấp/thu hồi vai trò, **để** không trao quyền nghiệp vụ tùy tiện.

**Mô hình Phase 06:** [ST-03](../../06-mo-hinh-he-thong/preview/st-03.svg)

### AC-03.01 — Xác nhận cấp quyền

**Loại:** Chính · **FR:** FR-02, FR-04 · **Test:** TC-03.01.

- **Given — Cho trước:** Hồ sơ nhân viên TN-B hoạt động; đề nghị quyền TN cho ca C01, căn cứ YC-Q01.
- **When — Khi:** QL-A kiểm tra căn cứ; xác nhận quyền TN cho TN-B.
- **Then — Thì:** Lưu quyết định đúng nhân viên/vai trò/phạm vi, QL-A, giờ và căn cứ; chưa tự gán quyền kỹ thuật.

### AC-03.02 — Thiếu căn cứ hoặc sai thẩm quyền

**Loại:** Quyền · **FR:** FR-02, FR-03 · **Test:** TC-03.02.

- **Given — Cho trước:** YC-Q02 đề nghị cấp KT cho TN-B nhưng thiếu căn cứ nghiệp vụ; QT-A không có quyền xác nhận QL.
- **When — Khi:** QL-A thử xác nhận yêu cầu thiếu căn cứ; QT-A thử xác nhận thay QL.
- **Then — Thì:** Từ chối hoặc giữ chờ bổ sung căn cứ đúng thẩm quyền; không phát sinh quyền.

## US-04 — Quản lý tài khoản và quyền

**Nguồn:** UC-04 · FR-02, FR-03, FR-04 · ưu tiên M.

**Tác nhân UC:** Quản trị viên.

**Là** Quản trị viên, **tôi muốn** quản lý tài khoản theo quyết định hợp lệ, **để** duy trì danh tính và quyền có kiểm soát.

**Mô hình Phase 06:** Đặc tả UC và dữ liệu logic (không có sơ đồ hành vi riêng).

### AC-04.01 — Cấp quyền có căn cứ

**Loại:** Chính · **FR:** FR-02, FR-04 · **Test:** TC-04.01.

- **Given — Cho trước:** YC-Q01 đã được QL độc lập xác nhận cho TN-B; QT-A không có quyền tài chính mặc định.
- **When — Khi:** QT-A gán vai trò TN đúng YC-Q01; đọc lịch sử quyền.
- **Then — Thì:** Quyền TN có hiệu lực đúng phạm vi; lưu căn cứ, QT-A, quyền trước/sau.

### AC-04.02 — Cấp quyền không căn cứ

**Loại:** Quyền · **FR:** FR-02, FR-03 · **Test:** TC-04.02.

- **Given — Cho trước:** QT-A có quyền quản trị nhưng không có xác nhận cấp KT cho TN-B.
- **When — Khi:** Thử gán KT; thử trực tiếp xác minh chi bằng QT-A.
- **Then — Thì:** Từ chối cả hai; không tạo quyền tài chính hoặc sự kiện chi.

### AC-04.03 — Thu hồi giữa phiên

**Loại:** Ngoại lệ · **FR:** FR-02, FR-04 · **Test:** TC-04.03.

- **Given — Cho trước:** TN-B đang có phiên và có hóa đơn lịch sử; có căn cứ ngừng hoạt động.
- **When — Khi:** QT-A ngừng TN-B theo căn cứ; TN-B gửi thao tác tiếp theo.
- **Then — Thì:** Chặn thao tác; lịch sử hóa đơn vẫn liên kết TN-B; ghi lần thay đổi.

### AC-04.04 — Thu hồi một vai trò

**Loại:** Quyền · **FR:** FR-02, FR-03, FR-04 · **Test:** TC-04.04.

- **Given — Cho trước:** NV-A có TN và DT trong các phạm vi hợp lệ, đang đăng nhập; có quyết định thu hồi DT.
- **When — Khi:** QT-A thu hồi DT theo căn cứ; NV-A gửi truy vấn DT rồi thao tác TN còn quyền.
- **Then — Thì:** DT bị chặn từ lần yêu cầu kế tiếp; TN còn hợp lệ theo phạm vi; lưu căn cứ và quyền trước/sau.

## US-05 — Tra cứu nhật ký

**Nguồn:** UC-05 · FR-04, FR-03 · ưu tiên M.

**Tác nhân UC:** Quản lý cửa hàng, Kế toán, Quản trị viên.

**Là** Người có quyền tra nhật ký, **tôi muốn** lọc lịch sử thao tác theo chứng từ, **để** giải trình và đối soát quyết định.

**Mô hình Phase 06:** [AD-08](../../06-mo-hinh-he-thong/preview/ad-08.svg), [SD-08](../../06-mo-hinh-he-thong/preview/sd-08.svg)

### AC-05.01 — Tra quyết định

**Loại:** Chính · **FR:** FR-04 · **Test:** TC-05.01.

- **Given — Cho trước:** YC-R01 đã duyệt bởi QL-A, gửi bởi DT-A; có lịch sử trước/sau.
- **When — Khi:** QL-A lọc ID YC-R01 và hành động duyệt.
- **Then — Thì:** Hiện người, thời điểm, nguồn, hành động, lý do, phiên bản và trạng thái trước/sau.

### AC-05.02 — Không sửa và không lộ

**Loại:** Quyền · **FR:** FR-03, FR-04 · **Test:** TC-05.02.

- **Given — Cho trước:** KT-A được xem nhật ký tài chính; KHO-A không có quyền đó.
- **When — Khi:** KT-A thử sửa/xóa log; KHO-A mở ID log chi.
- **Then — Thì:** Không thao tác nào thành công; nội dung log không đổi, không lộ chi tiết tài chính.
