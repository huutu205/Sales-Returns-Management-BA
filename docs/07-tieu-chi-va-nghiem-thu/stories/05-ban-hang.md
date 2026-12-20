# Bán hàng, thu và hủy hóa đơn — User Story & Acceptance Criteria

[Danh mục story](../02-user-story.md) · [Test Case nhóm](../test-cases/05-ban-hang.md) · [RTM](../05-rtm.md)

## US-16 — Lập hóa đơn nháp

**Nguồn:** UC-16 · FR-13, FR-14, FR-12 · ưu tiên M.

**Tác nhân UC:** Thu ngân.

**Là** Thu ngân, **tôi muốn** lập hóa đơn nháp và xem tổng, **để** xác nhận hàng/giá với khách trước thu.

**Mô hình Phase 06:** [AD-02](../../06-mo-hinh-he-thong/preview/ad-02.svg), [SD-02](../../06-mo-hinh-he-thong/preview/sd-02.svg), [ST-01](../../06-mo-hinh-he-thong/preview/st-01.svg)

### AC-16.01 — Nháp khách lẻ 2 dòng

**Loại:** Chính · **FR:** FR-13, FR-14, FR-12 · **Test:** TC-16.01.

- **Given — Cho trước:** Ca C01, ST-A 100.000, BN-B 120.000 đang bán; khách lẻ.
- **When — Khi:** Thêm 2 ST-A và 1 BN-B; chọn tiền mặt; xem tổng không giảm.
- **Then — Thì:** G=A=320.000, phải thu 320.000; nháp, B/R và doanh số không thay đổi.

### AC-16.02 — Dòng và phương thức không hợp lệ

**Loại:** Ngoại lệ · **FR:** FR-13 · **Test:** TC-16.02.

- **Given — Cho trước:** Nháp HD-N01; ST-X ngừng bán.
- **When — Khi:** Thử lượng 0, -1, 1,5; thêm ST-X; chọn đồng thời tiền mặt/chuyển khoản.
- **Then — Thì:** Không lưu dòng sai hoặc hai phương thức; nháp hợp lệ trước đó không đổi.

### AC-16.03 — Sửa và bỏ dòng nháp

**Loại:** Chính · **FR:** FR-13, FR-14 · **Test:** TC-16.03.

- **Given — Cho trước:** Nháp có 2 ST-A giá 100.000 và 1 BN-B giá 120.000, không giảm.
- **When — Khi:** Sửa ST-A còn 1; bỏ BN-B; xem nháp.
- **Then — Thì:** Còn một dòng ST-A, A=100.000; lưu nháp hợp lệ; B/R/doanh số không thay đổi.

## US-17 — Chốt hóa đơn và giữ tồn

**Nguồn:** UC-17 · FR-14, FR-15 · ưu tiên M.

**Tác nhân UC:** Thu ngân.

**Là** Thu ngân, **tôi muốn** chốt giá và giữ tồn đủ, **để** tránh xác nhận bán vượt hàng thực tế.

**Mô hình Phase 06:** [AD-02](../../06-mo-hinh-he-thong/preview/ad-02.svg), [SD-02](../../06-mo-hinh-he-thong/preview/sd-02.svg), [ST-01](../../06-mo-hinh-he-thong/preview/st-01.svg)

### AC-17.01 — Phân bổ đồng lẻ E-01

**Loại:** Biên · **FR:** FR-14 · **Test:** TC-17.01.

- **Given — Cho trước:** ST-A 2×100.000 giảm dòng 20.000; BN-B 1×120.000; giảm hóa đơn 10.001 hợp lệ.
- **When — Khi:** Chốt và xem chi tiết phân bổ.
- **Then — Thì:** G=300.000, D=10.001, D dòng=6.001/4.000, A dòng=173.999/116.000, A=289.999, đơn vị ST-A=87.000/86.999.

### AC-17.02 — Tổng 0 và giảm vượt

**Loại:** Biên · **FR:** FR-14 · **Test:** TC-17.02.

- **Given — Cho trước:** Một dòng giá 0, D=0; tình huống khác G=100.000, nhập D=100.001.
- **When — Khi:** Chốt từng dữ liệu độc lập.
- **Then — Thì:** Giá 0 không chia cho 0, A=0; giảm vượt G bị chặn, không giữ/ghi một phần.

### AC-17.03 — Hai thu ngân tranh tồn

**Loại:** Đồng thời · **FR:** FR-15 · **Test:** TC-17.03.

- **Given — Cho trước:** B=5,R=0 ST-A; TN-A và TN-B có nháp mỗi nháp 3.
- **When — Khi:** Gửi chốt cả hai đồng thời.
- **Then — Thì:** Chỉ một nháp chốt, R=3, khả dụng=2; nháp thua không giữ một phần và có lý do.

### AC-17.04 — Sửa chốt trước thu

**Loại:** Ngoại lệ · **FR:** FR-15, FR-14 · **Test:** TC-17.04.

- **Given — Cho trước:** HD-N01 đã chốt 2 ST-A, B=5,R=2, chưa thu; muốn đổi thành 3.
- **When — Khi:** Sửa lượng; xác nhận giá/giảm và chốt lại.
- **Then — Thì:** Giữ cũ thay nguyên vẹn thành R=3, tổng tính lại, revision cũ không dùng; không thu trên bản cũ.

### AC-17.05 — Chốt một hóa đơn đủ tồn

**Loại:** Chính · **FR:** FR-15, FR-14 · **Test:** TC-17.05.

- **Given — Cho trước:** Nháp 2 ST-A giá 100.000, B=5,R=0, chưa thu, không giảm.
- **When — Khi:** TN-A xác nhận giá, phương thức và chốt.
- **Then — Thì:** Chờ thanh toán, A=200.000 và giá khóa; B=5,R=2, khả dụng 3, chưa ghi doanh số.

## US-18 — Ghi nhận và xác minh thu

**Nguồn:** UC-18 · FR-16, FR-17 · ưu tiên M.

**Tác nhân UC:** Thu ngân.

**Là** Thu ngân, **tôi muốn** ghi nhận và xác minh khoản thu theo hóa đơn, **để** chỉ bán khi tiền đúng hoặc không cần thu.

**Mô hình Phase 06:** [AD-02](../../06-mo-hinh-he-thong/preview/ad-02.svg), [SD-02](../../06-mo-hinh-he-thong/preview/sd-02.svg), [ST-01](../../06-mo-hinh-he-thong/preview/st-01.svg), [ST-04](../../06-mo-hinh-he-thong/preview/st-04.svg)

### AC-18.01 — Tiền mặt ròng

**Loại:** Chính · **FR:** FR-16 · **Test:** TC-18.01.

- **Given — Cho trước:** HD-300 đã chốt phải thu 300.000, tiền mặt.
- **When — Khi:** Ghi khách đưa 500.000, thối 200.000; xác minh.
- **Then — Thì:** Thực thu ròng 300.000, ghi chứng từ/thời điểm, trạng thái thu đúng; chưa tự xuất kho.

### AC-18.02 — Hóa đơn 0 đồng

**Loại:** Biên · **FR:** FR-16 · **Test:** TC-18.02.

- **Given — Cho trước:** HD-ZERO đã chốt A=0, phương thức chuyển khoản.
- **When — Khi:** Xác nhận không cần thu.
- **Then — Thì:** Thu=0, không phát sinh sự kiện tiền thực; phương thức chọn giữ, đủ điều kiện tiền.

### AC-18.03 — Sai số/chưa rõ

**Loại:** Ngoại lệ · **FR:** FR-16, FR-17 · **Test:** TC-18.03.

- **Given — Cho trước:** Phải thu 300.000; dữ liệu độc lập: mặt ròng 299.000 hoặc chuyển khoản ảnh chưa kiểm chứng.
- **When — Khi:** Ghi bằng chứng từng trường hợp; thử đánh dấu thu đúng và thu tiếp.
- **Then — Thì:** Không coi là thu đúng; chuyển đối soát, chặn hoàn tất/thu mới đến khi xác minh.

## US-19 — Hoàn tất bán

**Nguồn:** UC-19 · FR-18, FR-14, FR-15, FR-16 · ưu tiên M.

**Tác nhân UC:** Thu ngân.

**Là** Thu ngân, **tôi muốn** hoàn tất hóa đơn đã xác minh, **để** ghi doanh số và xuất kho đúng một lần.

**Mô hình Phase 06:** [AD-02](../../06-mo-hinh-he-thong/preview/ad-02.svg), [SD-02](../../06-mo-hinh-he-thong/preview/sd-02.svg), [ST-01](../../06-mo-hinh-he-thong/preview/st-01.svg), [ST-07](../../06-mo-hinh-he-thong/preview/st-07.svg)

### AC-19.01 — Hoàn tất đúng thu

**Loại:** Chính · **FR:** FR-18, FR-14, FR-15, FR-16 · **Test:** TC-19.01.

- **Given — Cho trước:** HD-01 chốt 2 ST-A, B=5,R=2, A=200.000, thu đúng.
- **When — Khi:** Hoàn tất HD-01; gửi lại cùng khóa.
- **Then — Thì:** Hóa đơn hoàn tất bất biến, phân bổ 100.000/đơn vị; B=3,R=0; doanh số 200.000 đúng một lần; bàn giao theo dõi riêng.

### AC-19.02 — Điều kiện bị mất

**Loại:** Ngoại lệ · **FR:** FR-18 · **Test:** TC-19.02.

- **Given — Cho trước:** HD-02 có thu sai hoặc giữ hết hiệu lực trong hai fixture độc lập.
- **When — Khi:** Thử hoàn tất từng HD-02.
- **Then — Thì:** Chặn; không ghi doanh số, xuất kho, thay trạng thái thành hoàn tất.

## US-20 — Tra cứu hóa đơn và chứng từ

**Nguồn:** UC-20 · FR-19, FR-24 · ưu tiên M.

**Tác nhân UC:** Thu ngân, Nhân viên đổi trả, Quản lý cửa hàng, Kế toán, Nhân viên kho.

**Là** Nhân viên được phân quyền tra hóa đơn, **tôi muốn** tìm chứng từ và nguồn trả, **để** phục vụ khách và xác minh lịch sử.

**Mô hình Phase 06:** [AD-02](../../06-mo-hinh-he-thong/preview/ad-02.svg), [SD-02](../../06-mo-hinh-he-thong/preview/sd-02.svg)

### AC-20.01 — Tra hóa đơn có SKU ngừng

**Loại:** Chính · **FR:** FR-19, FR-24 · **Test:** TC-20.01.

- **Given — Cho trước:** HD-E01 hoàn tất khách lẻ, ST-A đã ngừng; vị trí 1 đã trả.
- **When — Khi:** DT-A tìm mã HD-E01 và mở chi tiết dòng.
- **Then — Thì:** Hiện phân bổ gốc và liên kết trả; vị trí còn giá trị 86.999; vẫn tra SKU ngừng bán.

### AC-20.02 — Bất biến và phạm vi

**Loại:** Quyền · **FR:** FR-19 · **Test:** TC-20.02.

- **Given — Cho trước:** HD-E01 hoàn tất; KHO-A chỉ có quyền giao nhận.
- **When — Khi:** KHO-A tra HD-E01; TN-A thử sửa giá hóa đơn hoàn tất.
- **Then — Thì:** Kho chỉ thấy thông tin hàng cần thiết; sửa giá bị chặn, lịch sử không đổi.

## US-21 — Hủy bán chưa hoàn tất

**Nguồn:** UC-21 · FR-20, FR-17, FR-38, FR-44 · ưu tiên M.

**Tác nhân UC:** Thu ngân.

**Là** Thu ngân, **tôi muốn** hủy bán chưa hoàn tất đúng trạng thái thu, **để** không ghi doanh số hoặc bỏ sót tiền khách.

**Mô hình Phase 06:** [AD-05](../../06-mo-hinh-he-thong/preview/ad-05.svg), [SD-05](../../06-mo-hinh-he-thong/preview/sd-05.svg), [ST-01](../../06-mo-hinh-he-thong/preview/st-01.svg), [ST-04](../../06-mo-hinh-he-thong/preview/st-04.svg)

### AC-21.01 — Hủy chưa thu

**Loại:** Chính · **FR:** FR-20 · **Test:** TC-21.01.

- **Given — Cho trước:** HD-C01 chờ thanh toán giữ 2 ST-A, B=5,R=2; chắc chắn chưa thu, bàn giao đủ.
- **When — Khi:** TN-A xác nhận không tiếp tục và hủy.
- **Then — Thì:** B=5,R=0; đã hủy; không tạo nghĩa vụ, doanh số và C=0.

### AC-21.02 — Tiền chưa rõ hoặc đã hoàn tất

**Loại:** Ngoại lệ · **FR:** FR-20, FR-17 · **Test:** TC-21.02.

- **Given — Cho trước:** HD-C02 chuyển khoản chưa rõ, R=2; HD-01 đã hoàn tất.
- **When — Khi:** Thử hủy trực tiếp cả hai.
- **Then — Thì:** HD-C02 chờ đối soát, giữ R; HD-01 không hủy, hướng đổi/trả; không ghi hủy sai.

### AC-21.03 — Hủy có thực thu E-05

**Loại:** Chính · **FR:** FR-20, FR-38, FR-44 · **Test:** TC-21.03.

- **Given — Cho trước:** HD-C03 phải thu 500.000, xác minh thực thu 550.000; QL-A độc lập xác nhận hủy có tiền; đủ giao nhận.
- **When — Khi:** TN-A chuyển hủy; QL-A duyệt hoàn; xem trạng thái trước và sau P=550.000 sạch.
- **Then — Thì:** Giải phóng giữ, một N=550.000 theo phương thức gốc; chưa đủ P không đóng, đủ sạch đóng hủy; không doanh số/C.

## US-22 — Đối soát thu chưa rõ hoặc sai số

**Nguồn:** UC-22 · FR-17, FR-16, FR-32, FR-20, FR-33, FR-04 · ưu tiên M.

**Tác nhân UC:** Kế toán.

**Là** Kế toán, **tôi muốn** đối soát khoản thu chưa rõ hoặc sai số, **để** không thu lại hoặc hợp thức hóa sai lệch.

**Mô hình Phase 06:** [AD-05](../../06-mo-hinh-he-thong/preview/ad-05.svg), [SD-05](../../06-mo-hinh-he-thong/preview/sd-05.svg), [ST-01](../../06-mo-hinh-he-thong/preview/st-01.svg), [ST-04](../../06-mo-hinh-he-thong/preview/st-04.svg)

### AC-22.01 — Xác minh đúng

**Loại:** Chính · **FR:** FR-17, FR-16, FR-04 · **Test:** TC-22.01.

- **Given — Cho trước:** HD-C02 phải thu 300.000 đang chưa rõ, có chứng từ hợp lệ 300.000.
- **When — Khi:** KT-A đối chiếu nguồn, tiền, phương thức và chứng từ; xác nhận đúng.
- **Then — Thì:** Ghi đúng thực thu 300.000 một lần, mở luồng tiếp tục; lưu quyết định và căn cứ.

### AC-22.02 — Chưa rõ rồi chắc chắn chưa thu

**Loại:** Ngoại lệ · **FR:** FR-17, FR-32 · **Test:** TC-22.02.

- **Given — Cho trước:** YC-D01 T=20.000, lần thu chưa rõ.
- **When — Khi:** TN-A thử thu thêm lần mới; KT-A ghi căn cứ chắc chắn chưa thu; TN-A mở lại thu.
- **Then — Thì:** Lần mới trước đối soát bị chặn; chỉ sau chắc chắn chưa thu mới được thu lại với tham chiếu mới.

### AC-22.03 — Thực thu sai

**Loại:** Ngoại lệ · **FR:** FR-17, FR-20, FR-33 · **Test:** TC-22.03.

- **Given — Cho trước:** HD-C03 dự kiến 500.000, thực 550.000; YC-D02 T=20.000 thực 25.000; hai fixture.
- **When — Khi:** KT-A xác minh lệch; thử đổi giá/T và hoàn tất; chọn không tiếp tục.
- **Then — Thì:** Giữ thực thu 550.000/25.000, không sửa giá; chuyển luồng hủy tương ứng cần QL duyệt hoàn toàn bộ thực thu.
