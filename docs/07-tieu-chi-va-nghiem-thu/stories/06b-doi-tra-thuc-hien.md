# Đổi/trả — Thực hiện, hủy và bàn giao — User Story & Acceptance Criteria

[Danh mục story](../02-user-story.md) · [Test Case nhóm](../test-cases/06b-doi-tra-thuc-hien.md) · [RTM](../05-rtm.md)

## US-29 — Từ chối hoặc hủy trước chấp nhận

**Nguồn:** UC-29 · FR-31, FR-33, FR-17, FR-28, FR-38, FR-44 · ưu tiên M.

**Tác nhân UC:** Nhân viên đổi trả.

**Là** Nhân viên đổi trả, **tôi muốn** hủy hoặc xử lý từ chối trước chấp nhận, **để** giải phóng giữ và trả hàng khách đúng thực tế.

**Mô hình Phase 06:** [AD-05](../../06-mo-hinh-he-thong/preview/ad-05.svg), [SD-05](../../06-mo-hinh-he-thong/preview/sd-05.svg), [ST-02](../../06-mo-hinh-he-thong/preview/st-02.svg), [ST-04](../../06-mo-hinh-he-thong/preview/st-04.svg), [ST-07](../../06-mo-hinh-he-thong/preview/st-07.svg)

### AC-29.01 — Trả lại hàng khi từ chối

**Loại:** Chính · **FR:** FR-31 · **Test:** TC-29.01.

- **Given — Cho trước:** YC-D03 chờ duyệt giữ 1 quyền trả, 1 BN-80; Q=1, xác minh chưa thu.
- **When — Khi:** QL-A từ chối có lý do; DT-A xử lý; KHO-A xác nhận trả hàng khách.
- **Then — Thì:** Giải phóng vị trí và giữ BN-80; B/U không đổi, Q giảm chỉ khi giao thực tế; thông báo từ chối.

### AC-29.02 — Đã chấp nhận hoặc tiền chưa rõ

**Loại:** Ngoại lệ · **FR:** FR-31, FR-17 · **Test:** TC-29.02.

- **Given — Cho trước:** YC-R01 đã chấp nhận; YC-D01 T chưa rõ.
- **When — Khi:** Thử hủy như hồ sơ chưa thu.
- **Then — Thì:** YC-R01 không hủy; YC-D01 chuyển đối soát, chưa đóng; không tự giải phóng/hoàn tùy ý.

### AC-29.03 — Hủy đổi đã thu T

**Loại:** Chính · **FR:** FR-33, FR-38, FR-44 · **Test:** TC-29.03.

- **Given — Cho trước:** YC-D02 C=100.000,T thực thu 20.000, chưa chấp nhận; QL độc lập duyệt, bàn giao đủ.
- **When — Khi:** DT-A hủy; QL-A duyệt hoàn; xem nghĩa vụ; xác minh P đủ.
- **Then — Thì:** Tạo N=20.000 không phải C/F; giải phóng giữ, không hóa đơn đổi/C; chưa đủ hoàn chờ xử lý hủy, đủ sạch đóng.

### AC-29.04 — Hủy thay vì sửa sau thu chưa rõ

**Loại:** Ngoại lệ · **FR:** FR-28 · **Test:** TC-29.04.

- **Given — Cho trước:** Yêu cầu đổi đã gửi, T chưa rõ; tồn thay thế và vị trí trả còn giữ, phiên bản cũ không còn đủ căn cứ để tiếp tục.
- **When — Khi:** DT không tiếp tục phương án; thử đổi giá/SKU trực tiếp; KT xác minh chắc chắn chưa thu rồi DT hủy, KHO trả hàng khách nếu đã nhận.
- **Then — Thì:** Chặn sửa khi chưa rõ, không tự thay giữ hay quyết định. Sau xác minh và quyết định hủy hợp lệ, quyền/giữ được giải phóng, Q giảm đúng khi trả; không tái sử dụng revision đã hủy. Nếu khách muốn đổi tiếp phải lập hồ sơ mới theo quyền trả còn lại.

## US-30 — Thu thêm tiền khi đổi

**Nguồn:** UC-30 · FR-32, FR-16, FR-17 · ưu tiên M.

**Tác nhân UC:** Thu ngân.

**Là** Thu ngân, **tôi muốn** thu chênh lệch T theo phương thức gốc, **để** không chấp nhận đổi thiếu tiền.

**Mô hình Phase 06:** [AD-04](../../06-mo-hinh-he-thong/preview/ad-04.svg), [SD-04](../../06-mo-hinh-he-thong/preview/sd-04.svg), [ST-02](../../06-mo-hinh-he-thong/preview/st-02.svg), [ST-04](../../06-mo-hinh-he-thong/preview/st-04.svg)

### AC-30.01 — Thu đúng T

**Loại:** Chính · **FR:** FR-32, FR-16 · **Test:** TC-30.01.

- **Given — Cho trước:** YC-D01 đã gửi, đủ điều kiện T=20.000; nguồn chuyển khoản.
- **When — Khi:** Ghi chứng từ chuyển khoản 20.000 và xác minh; mở lại hồ sơ.
- **Then — Thì:** T đúng đã xác minh; dùng lại chứng từ, không tạo lần thu thứ hai; chưa tự chấp nhận.

### AC-30.02 — Sai phương thức và chưa rõ

**Loại:** Ngoại lệ · **FR:** FR-32, FR-17 · **Test:** TC-30.02.

- **Given — Cho trước:** YC-D01 nguồn chuyển khoản, T=20.000; bằng chứng chưa rõ.
- **When — Khi:** Thử ghi tiền mặt; thử tiếp tục đổi hoặc thu lại khi chứng từ chưa rõ.
- **Then — Thì:** Chặn phương thức sai; chờ đối soát, không đổi/thu trùng.

### AC-30.03 — T bằng 0

**Loại:** Biên · **FR:** FR-32 · **Test:** TC-30.03.

- **Given — Cho trước:** YC-D03 T=0, đủ điều kiện khác.
- **When — Khi:** Mở bước thu thêm.
- **Then — Thì:** Không cần thu; không tạo sự kiện tiền thực, có thể sang kiểm tra cuối.

## US-31 — Chấp nhận trả hàng

**Nguồn:** UC-31 · FR-34, FR-38, FR-36, FR-44, FR-30 · ưu tiên M.

**Tác nhân UC:** Nhân viên đổi trả.

**Là** Nhân viên đổi trả, **tôi muốn** chấp nhận trả hàng đúng điều kiện, **để** tiêu thụ quyền và ghi nghĩa vụ nhất quán.

**Mô hình Phase 06:** [AD-04](../../06-mo-hinh-he-thong/preview/ad-04.svg), [SD-04](../../06-mo-hinh-he-thong/preview/sd-04.svg), [ST-02](../../06-mo-hinh-he-thong/preview/st-02.svg), [ST-05](../../06-mo-hinh-he-thong/preview/st-05.svg), [ST-07](../../06-mo-hinh-he-thong/preview/st-07.svg)

### AC-31.01 — Hàng đạt và lỗi E-07

**Loại:** Chính · **FR:** FR-34, FR-38 · **Test:** TC-31.01.

- **Given — Cho trước:** YC-R01 loại trả, C=200.000, 2 ST-A: 1 đạt,1 lỗi đủ duyệt; B=3,U=0,Q=2, giữ 2 vị trí.
- **When — Khi:** Chấp nhận trả; gửi lại cùng khóa.
- **Then — Thì:** Q=0,B=4,U=1; tiêu thụ đúng 2 vị trí, ghi C=200.000 một lần và một N=200.000,P=H=0.

### AC-31.02 — Duyệt/hạn mức không còn hợp lệ

**Loại:** Ngoại lệ · **FR:** FR-34, FR-30 · **Test:** TC-31.02.

- **Given — Cho trước:** YC-R02 cần duyệt nhưng quyết định cũ hoặc giữ vị trí mất hiệu lực.
- **When — Khi:** Thử chấp nhận.
- **Then — Thì:** Chặn, đánh giá lại/bổ sung; không ghi C, B/U hoặc N.

### AC-31.03 — Trạng thái chờ hoàn

**Loại:** Chính · **FR:** FR-36, FR-44 · **Test:** TC-31.03.

- **Given — Cho trước:** YC-R01 đã chấp nhận, bàn giao đạt, N=200.000,P=0.
- **When — Khi:** Xem trạng thái và thử đóng; giả lập chi thất bại chắc chắn.
- **Then — Thì:** Chờ hoàn, chưa đóng; kho không đảo khi chi thất bại.

## US-32 — Chấp nhận đổi hàng

**Nguồn:** UC-32 · FR-35, FR-34, FR-32, FR-38, FR-36, FR-44, FR-30 · ưu tiên M.

**Tác nhân UC:** Nhân viên đổi trả.

**Là** Nhân viên đổi trả, **tôi muốn** chấp nhận đổi hàng và tạo hóa đơn thay thế, **để** bảo toàn giá trị, tồn và tiền.

**Mô hình Phase 06:** [AD-04](../../06-mo-hinh-he-thong/preview/ad-04.svg), [SD-04](../../06-mo-hinh-he-thong/preview/sd-04.svg), [ST-02](../../06-mo-hinh-he-thong/preview/st-02.svg), [ST-05](../../06-mo-hinh-he-thong/preview/st-05.svg), [ST-07](../../06-mo-hinh-he-thong/preview/st-07.svg)

### AC-32.01 — Đổi đắt hơn

**Loại:** Chính · **FR:** FR-35, FR-34, FR-32, FR-38 · **Test:** TC-32.01.

- **Given — Cho trước:** C=100.000,S=120.000,K=100.000,T=20.000 đã xác minh; BN-120 B=1,R=1; quyền/Q hợp lệ.
- **When — Khi:** Chấp nhận đổi; tra hóa đơn mới và tiền.
- **Then — Thì:** Ghi C=100.000, tiêu thụ quyền, chuyển Q đúng nhóm, BN B=0,R=0; hóa đơn đổi A=120.000, tiền mới 20.000, K không là thu, không N.

### AC-32.02 — Đổi rẻ hơn và chuỗi đổi

**Loại:** Chính · **FR:** FR-35, FR-38 · **Test:** TC-32.02.

- **Given — Cho trước:** C=100.000,S=80.000,K=80.000,F=20.000, không thu T; nguồn đủ điều kiện.
- **When — Khi:** Chấp nhận; tra hóa đơn đổi; lập trả hợp lệ hàng thay thế.
- **Then — Thì:** Một N=20.000; hóa đơn đổi có A=80.000 và ngày mới, quyền trả 80.000; quyền nguồn đã tiêu thụ không phục hồi.

### AC-32.03 — Chặn trước ghi nguyên tử

**Loại:** Ngoại lệ · **FR:** FR-35, FR-32, FR-30 · **Test:** TC-32.03.

- **Given — Cho trước:** Fixture A thu T chưa đúng; B giữ thay thế không còn; C duyệt hết hiệu lực.
- **When — Khi:** Thử chấp nhận mỗi fixture.
- **Then — Thì:** Cả ba bị chặn; không ghi dở C, xuất thay thế, hóa đơn mới hoặc N.

### AC-32.04 — Đổi cùng giá

**Loại:** Biên · **FR:** FR-35, FR-38, FR-36, FR-44 · **Test:** TC-32.04.

- **Given — Cho trước:** C=S=100.000, K=100.000,T=F=0, đủ giữ/kiểm tra/duyệt; giao hàng thay thế chưa xác nhận.
- **When — Khi:** Chấp nhận đổi; thử đóng; kho xác nhận giao đủ.
- **Then — Thì:** Hóa đơn đổi 100.000, không thu/hoàn, không N; chờ bàn giao trước khi đóng, sau giao đủ và không chặn thì hoàn tất.

## US-33 — Ghi nhận phần hàng trả

**Nguồn:** UC-33 · FR-34, FR-24, FR-22 · ưu tiên M.

**Tác nhân UC:** Không có actor trực tiếp; UC nội bộ, thừa hưởng quyền UC gọi..

**Là** Nhân viên đổi trả (qua UC chấp nhận), **tôi muốn** hệ thống ghi nhận phần hàng trả trong cùng giao dịch, **để** không phát sinh nửa giao dịch hoặc trả trùng.

**Mô hình Phase 06:** [AD-04](../../06-mo-hinh-he-thong/preview/ad-04.svg), [SD-04](../../06-mo-hinh-he-thong/preview/sd-04.svg)

### AC-33.01 — Tiêu thụ đúng vị trí

**Loại:** Chính · **FR:** FR-34, FR-24, FR-22 · **Test:** TC-33.01.

- **Given — Cho trước:** YC-R01 đã giữ 2 vị trí, Q=2, 1 đạt/1 lỗi; gọi từ UC-31 hợp lệ.
- **When — Khi:** Thực hiện bước ghi hàng trả trong giao dịch chấp nhận.
- **Then — Thì:** Hai vị trí tiêu thụ; Q giảm 2, B tăng 1,U tăng 1; C đúng tổng phân bổ, audit nguồn.

### AC-33.02 — Không gọi riêng phần hàng

**Loại:** Ngoại lệ · **FR:** FR-34 · **Test:** TC-33.02.

- **Given — Cho trước:** YC-D01 loại đổi chưa đủ T; thử thao tác ghi phần hàng trực tiếp.
- **When — Khi:** Gửi lệnh ghi phần hàng trả tách khỏi UC-32.
- **Then — Thì:** Từ chối; không ghi C, Q/B/U, không có nửa giao dịch.

## US-34 — Xác nhận bàn giao và thông báo

**Nguồn:** UC-34 · FR-36, FR-22, FR-31, FR-33, FR-44 · ưu tiên M.

**Tác nhân UC:** Nhân viên kho, Thu ngân, Nhân viên đổi trả.

**Là** Nhân viên kho và nhân viên quầy, **tôi muốn** xác nhận giao nhận thực tế và thông báo đúng trạng thái, **để** khách không bị thông báo hoàn tất sớm.

**Mô hình Phase 06:** [AD-02](../../06-mo-hinh-he-thong/preview/ad-02.svg), [AD-04](../../06-mo-hinh-he-thong/preview/ad-04.svg), [AD-05](../../06-mo-hinh-he-thong/preview/ad-05.svg), [AD-06](../../06-mo-hinh-he-thong/preview/ad-06.svg), [SD-02](../../06-mo-hinh-he-thong/preview/sd-02.svg), [SD-04](../../06-mo-hinh-he-thong/preview/sd-04.svg), [SD-05](../../06-mo-hinh-he-thong/preview/sd-05.svg), [SD-06](../../06-mo-hinh-he-thong/preview/sd-06.svg), [ST-01](../../06-mo-hinh-he-thong/preview/st-01.svg), [ST-02](../../06-mo-hinh-he-thong/preview/st-02.svg), [ST-05](../../06-mo-hinh-he-thong/preview/st-05.svg), [ST-07](../../06-mo-hinh-he-thong/preview/st-07.svg)

### AC-34.01 — Giao hàng đã ghi sổ

**Loại:** Chính · **FR:** FR-36 · **Test:** TC-34.01.

- **Given — Cho trước:** YC-D01 chấp nhận đổi, BN-120 B=0,R=0; giao nhận đang chờ.
- **When — Khi:** KHO-A xác nhận giao đủ 1, thời điểm và người; lặp cùng ID; DT-A xem.
- **Then — Thì:** Giao nhận hoàn thành đúng một lần, không xuất kho lần nữa; DT-A thấy trạng thái để thông báo.

### AC-34.02 — Trả khách chưa đủ

**Loại:** Ngoại lệ · **FR:** FR-22, FR-31, FR-33, FR-36 · **Test:** TC-34.02.

- **Given — Cho trước:** YC-D03 từ chối/hủy trước chấp nhận, Q=2; kho mới trả 1 thực tế.
- **When — Khi:** Xác nhận giao 1/2, mở sự việc và theo dõi.
- **Then — Thì:** Q còn 1, B/U không tăng; hiển thị bàn giao chưa đủ, không đóng khi còn chặn.

### AC-34.03 — Hoàn đủ nhưng bàn giao thiếu

**Loại:** Ngoại lệ · **FR:** FR-44, FR-36 · **Test:** TC-34.03.

- **Given — Cho trước:** YC đã chấp nhận và nghĩa vụ sạch P=N; còn một giao nhận bắt buộc chưa xác nhận.
- **When — Khi:** DT-A xem/thử đóng; KHO-A xác nhận giao đủ có căn cứ.
- **Then — Thì:** Trước giao không đóng; sau giao đủ và không sự việc chặn thì hoàn tất, thông báo đúng trạng thái.

## US-35 — Theo dõi hồ sơ đổi/trả

**Nguồn:** UC-35 · FR-37, FR-36, FR-39 · ưu tiên M.

**Tác nhân UC:** Nhân viên đổi trả, Quản lý cửa hàng, Nhân viên kho, Kế toán, Thu ngân.

**Là** Nhân viên theo phạm vi công việc, **tôi muốn** theo dõi hồ sơ đổi trả và bước tiếp theo, **để** không bỏ sót hàng/tiền/duyệt đang chờ.

**Mô hình Phase 06:** [AD-04](../../06-mo-hinh-he-thong/preview/ad-04.svg), [AD-06](../../06-mo-hinh-he-thong/preview/ad-06.svg), [AD-08](../../06-mo-hinh-he-thong/preview/ad-08.svg), [SD-04](../../06-mo-hinh-he-thong/preview/sd-04.svg), [SD-08](../../06-mo-hinh-he-thong/preview/sd-08.svg), [ST-07](../../06-mo-hinh-he-thong/preview/st-07.svg)

### AC-35.01 — Trạng thái độc lập

**Loại:** Chính · **FR:** FR-37, FR-36, FR-39 · **Test:** TC-35.01.

- **Given — Cho trước:** YC-R01 gửi 20/12 08:00, xem lúc 11:30, chấp nhận chờ hoàn, bàn giao đủ.
- **When — Khi:** DT-A tìm mã/hóa đơn, lọc chờ hoàn; mở hồ sơ.
- **Then — Thì:** Tuổi 3,5 giờ; trạng thái yêu cầu, duyệt, hàng, tiền, C/S/K/T/F theo quyền, bước tiếp theo chờ KT.

### AC-35.02 — Phạm vi vai trò

**Loại:** Quyền · **FR:** FR-37 · **Test:** TC-35.02.

- **Given — Cho trước:** KHO-A có giao nhận YC-R01, TN-B ngoài ca/phần việc.
- **When — Khi:** KHO-A xem hồ sơ; TN-B nhập ID trực tiếp.
- **Then — Thì:** Kho chỉ thấy phần hàng cần thiết; TN-B bị chặn ngoài phạm vi; không lộ chứng từ chi.
