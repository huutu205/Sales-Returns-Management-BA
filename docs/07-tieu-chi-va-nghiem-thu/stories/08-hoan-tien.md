# Hoàn tiền và đối soát — User Story & Acceptance Criteria

[Danh mục story](../02-user-story.md) · [Test Case nhóm](../test-cases/08-hoan-tien.md) · [RTM](../05-rtm.md)

## US-38 — Tra cứu nghĩa vụ hoàn

**Nguồn:** UC-38 · FR-39, FR-38, FR-44 · ưu tiên M.

**Tác nhân UC:** Kế toán, Quản lý cửa hàng, Thu ngân, Nhân viên đổi trả.

**Là** Kế toán, **tôi muốn** tra nghĩa vụ, số còn và lịch sử chi, **để** biết chính xác khoản có thể xử lý.

**Mô hình Phase 06:** [AD-06](../../06-mo-hinh-he-thong/preview/ad-06.svg), [SD-06](../../06-mo-hinh-he-thong/preview/sd-06.svg), [ST-05](../../06-mo-hinh-he-thong/preview/st-05.svg)

### AC-38.01 — Số dư N/P/H

**Loại:** Chính · **FR:** FR-39, FR-38 · **Test:** TC-38.01.

- **Given — Cho trước:** NVH-01 N=300.000,P=200.000,H=0; có chi đã xác minh.
- **When — Khi:** KT-A lọc hoàn một phần; mở NVH-01.
- **Then — Thì:** Còn phải hoàn 100.000, lịch sử/người/nguồn/tham chiếu/phương thức; N cố định.

### AC-38.02 — Chưa rõ và người ngoài quyền

**Loại:** Ngoại lệ · **FR:** FR-39, FR-44 · **Test:** TC-38.02.

- **Given — Cho trước:** NVH-01 N=300.000,P=0,H=200.000 chưa rõ; TN-A liên quan quầy.
- **When — Khi:** KT-A xem số dư; TN-A xem hồ sơ quầy và truy cập chứng từ chi.
- **Then — Thì:** Còn phải hoàn 300.000, H=200.000 đang giữ, chi mới bị chặn; TN chỉ thấy trạng thái được phép.

## US-39 — Chuẩn bị lần chi hoàn

**Nguồn:** UC-39 · FR-40, FR-38, FR-39 · ưu tiên M.

**Tác nhân UC:** Kế toán.

**Là** Kế toán, **tôi muốn** chuẩn bị lần chi có giữ tiền, **để** không chi vượt nghĩa vụ hoặc chi trùng.

**Mô hình Phase 06:** [AD-06](../../06-mo-hinh-he-thong/preview/ad-06.svg), [SD-06](../../06-mo-hinh-he-thong/preview/sd-06.svg), [ST-05](../../06-mo-hinh-he-thong/preview/st-05.svg), [ST-06](../../06-mo-hinh-he-thong/preview/st-06.svg)

### AC-39.01 — Giữ H trước chi

**Loại:** Chính · **FR:** FR-40, FR-39 · **Test:** TC-39.01.

- **Given — Cho trước:** NVH-01 N=300.000,P=200.000,H=0; đủ bàn giao, nguồn/phương thức gốc hợp lệ.
- **When — Khi:** Chuẩn bị 100.000 với tham chiếu LC-02.
- **Then — Thì:** Tạo lần chi duy nhất H=100.000,P=200.000; chưa có thực chi, không tự chuyển tiền.

### AC-39.02 — Vượt số dư hoặc chi 0

**Loại:** Biên · **FR:** FR-40 · **Test:** TC-39.02.

- **Given — Cho trước:** N=300.000,P=200.000,H=0; còn 100.000.
- **When — Khi:** Thử chuẩn bị 150.000, 0, -1.
- **Then — Thì:** Chặn tất cả; H=0, không tạo lần chi.

### AC-39.03 — Một lần chưa rõ

**Loại:** Đồng thời · **FR:** FR-40 · **Test:** TC-39.03.

- **Given — Cho trước:** N=300.000,P=0,H=0, đủ điều kiện; 2 KT chuẩn bị 100.000 cùng lúc.
- **When — Khi:** Gửi hai tham chiếu khác nhau đồng thời; thử chi mới khi lần đầu chưa rõ.
- **Then — Thì:** Chỉ một lần chưa giải quyết được tạo, H=100.000; cả lần khác bị chặn dù còn số chưa giữ.

### AC-39.04 — Chưa đủ bàn giao hoặc sai phương thức

**Loại:** Ngoại lệ · **FR:** FR-40 · **Test:** TC-39.04.

- **Given — Cho trước:** NVH-01 có giao nhận bắt buộc chưa xác nhận hoặc chứng từ phương thức khác nguồn.
- **When — Khi:** Thử chuẩn bị 100.000 từng fixture.
- **Then — Thì:** Không tạo lần chi/H; yêu cầu hoàn thiện điều kiện theo TB02/TB04.

### AC-39.05 — Chuẩn bị chi không tự tạo nghĩa vụ

**Loại:** Ngoại lệ · **FR:** FR-38 · **Test:** TC-39.05.

- **Given — Cho trước:** Ba fixture độc lập: (A) đổi cùng giá F=0 đã bàn giao; (B) hủy có thực thu chưa được QL duyệt; (C) trả đã chấp nhận F=300.000, có đúng một nghĩa vụ liên kết nguồn N=300.000, giao nhận đủ.
- **When — Khi:** KT thử chuẩn bị chi ở A, B; ở C chuẩn bị lần chi 100.000 và kiểm tra số nghĩa vụ theo nguồn.
- **Then — Thì:** A/B không có nghĩa vụ đủ điều kiện, không tạo N hay H. C giữ H=100.000 trên đúng nghĩa vụ có sẵn, N vẫn 300.000 và số nghĩa vụ nguồn vẫn là 1. UC-39 không tự phát sinh nghĩa vụ.

## US-40 — Ghi nhận kết quả lần chi

**Nguồn:** UC-40 · FR-41, FR-44, FR-04 · ưu tiên M.

**Tác nhân UC:** Kế toán.

**Là** Kế toán, **tôi muốn** ghi nhận kết quả lần chi theo chứng từ, **để** cập nhật thực tiền và P/H chính xác.

**Mô hình Phase 06:** [AD-06](../../06-mo-hinh-he-thong/preview/ad-06.svg), [SD-06](../../06-mo-hinh-he-thong/preview/sd-06.svg), [ST-05](../../06-mo-hinh-he-thong/preview/st-05.svg), [ST-06](../../06-mo-hinh-he-thong/preview/st-06.svg)

### AC-40.01 — Chi đúng và lặp

**Loại:** Chính · **FR:** FR-41, FR-04 · **Test:** TC-40.01.

- **Given — Cho trước:** NVH-01 N=300.000,P=0,H=200.000, LC-01 prepared; bằng chứng đúng 200.000.
- **When — Khi:** Xác minh LC-01; gửi lại chứng từ cùng tham chiếu.
- **Then — Thì:** P=200.000,H=0; một sự kiện thực chi/hợp lệ, audit; không cộng lần hai.

### AC-40.02 — Chắc chắn chưa chi

**Loại:** Ngoại lệ · **FR:** FR-41 · **Test:** TC-40.02.

- **Given — Cho trước:** N=300.000,P=200.000,H=100.000 LC-02; có căn cứ chưa chi.
- **When — Khi:** Ghi thất bại chắc chắn; mở lại cùng tham chiếu, rồi chuẩn bị ID mới.
- **Then — Thì:** LC-02 thất bại,H=0,P giữ 200.000; không tái dùng ID; cho lần mới hợp lệ.

### AC-40.03 — Kết quả chưa rõ

**Loại:** Ngoại lệ · **FR:** FR-41, FR-44 · **Test:** TC-40.03.

- **Given — Cho trước:** N=300.000,P=0,H=200.000, chứng từ chưa rõ.
- **When — Khi:** Ghi chưa rõ; thử chi khác và đóng nghĩa vụ.
- **Then — Thì:** P=0,H=200.000, chờ đối soát; không tạo chi mới/đóng dù còn số chưa giữ.

### AC-40.04 — P thiếu một đồng hoặc còn sai lệch

**Loại:** Biên · **FR:** FR-44 · **Test:** TC-40.04.

- **Given — Cho trước:** Ba fixture N=300.000: A P=299.999,H=0; B P=300.000,H=0 có sai lệch mở; C P=300.000,H=0 sạch, bàn giao đủ.
- **When — Khi:** Kiểm tra đóng nghĩa vụ và nguồn từng fixture.
- **Then — Thì:** A/B không đóng; C hoàn tất nghĩa vụ và nguồn đúng một lần; không tạo lần chi bổ sung khi đủ.

## US-41 — Đối soát lần chi chưa rõ

**Nguồn:** UC-41 · FR-42, FR-41, FR-44, FR-04 · ưu tiên M.

**Tác nhân UC:** Kế toán.

**Là** Kế toán, **tôi muốn** đối soát lần chi chưa rõ, **để** không lặp chi khi chưa biết kết quả.

**Mô hình Phase 06:** [AD-06](../../06-mo-hinh-he-thong/preview/ad-06.svg), [SD-06](../../06-mo-hinh-he-thong/preview/sd-06.svg), [ST-05](../../06-mo-hinh-he-thong/preview/st-05.svg), [ST-06](../../06-mo-hinh-he-thong/preview/st-06.svg)

### AC-41.01 — Bổ sung chứng từ đúng

**Loại:** Chính · **FR:** FR-42, FR-41, FR-04 · **Test:** TC-41.01.

- **Given — Cho trước:** LC-01 chưa rõ H=200.000,P=0, N=300.000.
- **When — Khi:** KT-A bổ sung chứng từ đã chi đúng 200.000; nộp lại cùng tham chiếu.
- **Then — Thì:** P=200.000,H=0; lần chi thành công và có audit; không cộng trùng.

### AC-41.02 — Chưa đủ hoặc xác minh chưa chi

**Loại:** Ngoại lệ · **FR:** FR-42 · **Test:** TC-41.02.

- **Given — Cho trước:** LC-01 chưa rõ; lần đầu chỉ có ảnh chưa xác minh, lần sau căn cứ chắc chắn chưa chi.
- **When — Khi:** Đối soát lần đầu; thử tạo chi mới; bổ sung căn cứ chắc chắn chưa chi.
- **Then — Thì:** Lần đầu giữ H, chặn chi; sau căn cứ chắc chắn H=0,P=0, có thể khởi tạo ID mới.

### AC-41.03 — Bổ sung chứng từ đóng đúng nguồn khi đủ

**Loại:** Chính · **FR:** FR-44 · **Test:** TC-41.03.

- **Given — Cho trước:** NVH mẫu N=300.000, P=200.000, H=100.000; lần chi cuối chưa rõ, hồ sơ đổi/trả đã chấp nhận và bàn giao đủ.
- **When — Khi:** KT xác minh chứng từ thực chi đúng 100.000, tham chiếu duy nhất; thử ghi lại cùng chứng từ.
- **Then — Thì:** P=300.000, H=0, không sai lệch/chưa rõ; nghĩa vụ đã hoàn đủ và nguồn chuyển hoàn tất đúng một lần. Ghi lại chứng từ bị chặn, không cộng trùng hoặc ghi lại kho.

## US-42 — Xử lý sai lệch hoàn

**Nguồn:** UC-42 · FR-43, FR-44, FR-46, FR-04 · ưu tiên M.

**Tác nhân UC:** Kế toán.

**Là** Kế toán, **tôi muốn** xử lý sai lệch với quản lý, **để** phản ánh thực chi và nghĩa vụ riêng.

**Mô hình Phase 06:** [AD-06](../../06-mo-hinh-he-thong/preview/ad-06.svg), [SD-06](../../06-mo-hinh-he-thong/preview/sd-06.svg), [ST-05](../../06-mo-hinh-he-thong/preview/st-05.svg), [ST-06](../../06-mo-hinh-he-thong/preview/st-06.svg)

### AC-42.01 — Chi sai số thực tế

**Loại:** Ngoại lệ · **FR:** FR-43, FR-46, FR-04 · **Test:** TC-42.01.

- **Given — Cho trước:** NVH-01 N=300.000,P=0,H=200.000; chứng từ thực chi 210.000 sai số.
- **When — Khi:** KT-A xác minh và mở sự việc; QL-A xem dòng tiền kỳ.
- **Then — Thì:** Ghi thực chi 210.000 với bằng chứng, P=0 chưa đối chiếu hợp lệ,H giữ; sự việc có nguồn/người; báo cáo chi 210.000 riêng.

### AC-42.02 — Chặn chi/đóng khi sai lệch

**Loại:** Ngoại lệ · **FR:** FR-43, FR-44 · **Test:** TC-42.02.

- **Given — Cho trước:** NVH-01 có sai lệch mở, hoặc fixture P=N nhưng vẫn có lệch.
- **When — Khi:** Thử tạo chi mới, thử đóng; ghi hướng xử lý ngoài MVP không có bằng chứng hợp lệ.
- **Then — Thì:** Chặn chi và đóng; không tự tăng P hoặc thu hồi tiền; chỉ mở lại khi có căn cứ giải quyết và đối soát hợp lệ.

### AC-42.03 — Giải quyết có căn cứ

**Loại:** Chính · **FR:** FR-43, FR-44, FR-46 · **Test:** TC-42.03.

- **Given — Cho trước:** NVH-01 N=300.000,H=200.000; sự việc sai số đã được xử lý ngoài MVP có bằng chứng xác nhận 200.000 là khoản đối chiếu hợp lệ của NVH-01 và phần sai lệch còn lại đã được giải quyết có căn cứ.
- **When — Khi:** KT-A ghi đối chiếu hợp lệ 200.000; QL-A rà sự việc; xem nghĩa vụ.
- **Then — Thì:** P=200.000,H=0, còn 100.000 nếu không còn chặn; thực chi lịch sử không bị chỉnh sửa; lưu căn cứ, trạng thái và người.
