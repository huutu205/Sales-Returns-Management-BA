# Đổi/trả — Tiếp nhận và gửi yêu cầu — User Story & Acceptance Criteria

[Danh mục story](../02-user-story.md) · [Test Case nhóm](../test-cases/06a-doi-tra-tiep-nhan.md) · [RTM](../05-rtm.md)

## US-23 — Tiếp nhận yêu cầu đổi/trả

**Nguồn:** UC-23 · FR-21, FR-23, FR-24, FR-12 · ưu tiên M.

**Tác nhân UC:** Nhân viên đổi trả.

**Là** Nhân viên đổi trả, **tôi muốn** tra hóa đơn và tiếp nhận hàng tại quầy, **để** xác định đúng nguồn và lý do trả/đổi.

**Mô hình Phase 06:** [AD-03](../../06-mo-hinh-he-thong/preview/ad-03.svg), [SD-03](../../06-mo-hinh-he-thong/preview/sd-03.svg), [ST-02](../../06-mo-hinh-he-thong/preview/st-02.svg)

### AC-23.01 — Khởi tạo từ hóa đơn

**Loại:** Chính · **FR:** FR-21, FR-24, FR-12 · **Test:** TC-23.01.

- **Given — Cho trước:** HD-E01 hoàn tất, khách lẻ, dòng ST-A còn tự do; tiếp nhận 20/12/2026.
- **When — Khi:** DT-A tra mã; chọn 1 ST-A loại trả, lý do và chứng từ; lưu.
- **Then — Thì:** Tạo hồ sơ đang kiểm tra đúng một hóa đơn và dòng; không yêu cầu tài khoản khách; chưa tiêu thụ quyền.

### AC-23.02 — Sai nguồn hoặc mất giấy

**Loại:** Ngoại lệ · **FR:** FR-21, FR-23 · **Test:** TC-23.02.

- **Given — Cho trước:** HD-C01 đã hủy; SKU không thuộc HD-E01; HD-01 hoàn tất nhưng mất giấy.
- **When — Khi:** Thử tạo từ nguồn hủy/sai SKU; với HD-01 lưu căn cứ thay thế.
- **Then — Thì:** Sai nguồn/dòng bị chặn, không ghi đè; mất giấy có thể xem xét ngoại lệ có căn cứ, không mặc định chấp nhận.

## US-24 — Kiểm tra và giữ hàng khách

**Nguồn:** UC-24 · FR-22, FR-23, FR-36 · ưu tiên M.

**Tác nhân UC:** Nhân viên kho.

**Là** Nhân viên kho, **tôi muốn** kiểm tra và ghi hàng khách đang giữ, **để** không nhầm hàng kiểm tra với tồn cửa hàng.

**Mô hình Phase 06:** [AD-03](../../06-mo-hinh-he-thong/preview/ad-03.svg), [SD-03](../../06-mo-hinh-he-thong/preview/sd-03.svg), [ST-02](../../06-mo-hinh-he-thong/preview/st-02.svg), [ST-07](../../06-mo-hinh-he-thong/preview/st-07.svg)

### AC-24.01 — Nhận Q đúng SKU

**Loại:** Chính · **FR:** FR-22, FR-36 · **Test:** TC-24.01.

- **Given — Cho trước:** YC-R01 có 2 ST-A thực tế giao, B=3,U=0,Q=0; kiểm 1 đạt, 1 lỗi.
- **When — Khi:** KHO-A ghi nhận từng phân loại, lý do và giao nhận; gửi lại cùng tham chiếu.
- **Then — Thì:** Q=2, B=3,U=0; lưu người, thời điểm, tình trạng; lặp không tăng Q.

### AC-24.02 — Hàng không khớp

**Loại:** Ngoại lệ · **FR:** FR-22, FR-23 · **Test:** TC-24.02.

- **Given — Cho trước:** YC-R01 dòng ST-A, khách đưa BN-B hoặc thiếu phụ kiện.
- **When — Khi:** Thử xác nhận BN-B; ghi thiếu phụ kiện với đúng ST-A.
- **Then — Thì:** BN-B không hợp lệ cho nguồn; đúng SKU thiếu phụ kiện ghi tình trạng để đánh giá chính sách, chưa tăng B/U.

## US-25 — Chọn hàng thay thế

**Nguồn:** UC-25 · FR-25, FR-26 · ưu tiên M.

**Tác nhân UC:** Nhân viên đổi trả.

**Là** Nhân viên đổi trả, **tôi muốn** chọn hàng thay thế trước gửi, **để** tính chênh lệch theo lựa chọn thực tế.

**Mô hình Phase 06:** [AD-03](../../06-mo-hinh-he-thong/preview/ad-03.svg), [SD-03](../../06-mo-hinh-he-thong/preview/sd-03.svg), [ST-02](../../06-mo-hinh-he-thong/preview/st-02.svg)

### AC-25.01 — Đổi rẻ hơn

**Loại:** Chính · **FR:** FR-25, FR-26 · **Test:** TC-25.01.

- **Given — Cho trước:** C=100.000; SKU BN-80 giá ròng 80.000 đang bán, khả dụng 1.
- **When — Khi:** Chọn loại đổi và 1 BN-80; tính chênh lệch.
- **Then — Thì:** S=80.000,K=80.000,T=0,F=20.000; lựa chọn tồn hợp lệ, chưa xuất hàng.

### AC-25.02 — SKU giá 0

**Loại:** Biên · **FR:** FR-25, FR-26 · **Test:** TC-25.02.

- **Given — Cho trước:** C=100.000; SKU ZERO đang bán giá 0, còn 1.
- **When — Khi:** Chọn loại đổi, thêm ZERO.
- **Then — Thì:** S=0,K=0,T=0,F=100.000 nhưng vẫn loại đổi vì có dòng thay thế.

### AC-25.03 — Hết hàng

**Loại:** Ngoại lệ · **FR:** FR-25 · **Test:** TC-25.03.

- **Given — Cho trước:** BN-80 khả dụng 0 hoặc đã ngừng bán.
- **When — Khi:** Chọn BN-80; thử gửi loại đổi không có dòng thay thế.
- **Then — Thì:** Chặn gửi; cho chọn lại hoặc đổi loại trước chấp nhận, cần xác nhận lại.

## US-26 — Gửi yêu cầu đổi/trả

**Nguồn:** UC-26 · FR-23, FR-24, FR-25, FR-26, FR-27, FR-29 · ưu tiên M.

**Tác nhân UC:** Nhân viên đổi trả.

**Là** Nhân viên đổi trả, **tôi muốn** gửi yêu cầu với dữ liệu và giữ hợp lệ, **để** đưa hồ sơ vào đúng luồng nghiệp vụ.

**Mô hình Phase 06:** [AD-03](../../06-mo-hinh-he-thong/preview/ad-03.svg), [SD-03](../../06-mo-hinh-he-thong/preview/sd-03.svg), [ST-02](../../06-mo-hinh-he-thong/preview/st-02.svg), [ST-03](../../06-mo-hinh-he-thong/preview/st-03.svg)

### AC-26.01 — Ranh giới hạn ngày

**Loại:** Biên · **FR:** FR-23 · **Test:** TC-26.01.

- **Given — Cho trước:** HD hoàn tất 13/12/2026; hai fixture hàng hợp lệ nhận 20/12 23:59 và 21/12 00:00 giờ VN.
- **When — Khi:** DT-A gửi từng yêu cầu; đánh giá thời hạn.
- **Then — Thì:** 20/12 23:59 trong hạn; 21/12 00:00 ngoài hạn, cần QL duyệt nếu cứng đạt; không dùng ngày xử lý nội bộ.

### AC-26.02 — Hai hồ sơ tranh vị trí

**Loại:** Đồng thời · **FR:** FR-24, FR-27 · **Test:** TC-26.02.

- **Given — Cho trước:** HD mua 1 ST-A, vị trí giá trị 100.000 chưa giữ; hai yêu cầu có kiểm tra hợp lệ cùng đơn vị.
- **When — Khi:** Gửi đồng thời cả hai yêu cầu.
- **Then — Thì:** Một yêu cầu giữ vị trí, yêu cầu kia không gửi vượt quyền; không có giữ dở dang hoặc tiêu thụ trước chấp nhận.

### AC-26.03 — Gửi đổi đắt hơn

**Loại:** Chính · **FR:** FR-25, FR-26, FR-27, FR-29 · **Test:** TC-26.03.

- **Given — Cho trước:** C=100.000, BN-120 S=120.000, khả dụng 1, trong hạn, kiểm kho đủ.
- **When — Khi:** DT-A xác nhận phương án; gửi; tải lại và gửi lặp.
- **Then — Thì:** K=100.000,T=20.000,F=0, giữ quyền trả và 1 BN-120 đúng một lần; đủ điều kiện thông thường, chưa ghi tiền/kho xuất.

### AC-26.04 — Thiếu kiểm tra kho

**Loại:** Ngoại lệ · **FR:** FR-27 · **Test:** TC-26.04.

- **Given — Cho trước:** Hồ sơ có nguồn hợp lệ nhưng chưa xác nhận Q/kết quả kiểm.
- **When — Khi:** Thử gửi.
- **Then — Thì:** Chặn, nêu dữ liệu cần bổ sung; không giữ vị trí hoặc thay thế một phần.

### AC-26.05 — Nhiều dòng, một dòng không hợp lệ

**Loại:** Ngoại lệ · **FR:** FR-23, FR-27 · **Test:** TC-26.05.

- **Given — Cho trước:** Hóa đơn hoàn tất gồm ST-A và BN-B; ST-A đủ điều kiện, BN-B yêu cầu 2 nhưng chỉ mua 1.
- **When — Khi:** Thử gửi cả hai; khách đồng ý loại dòng sai, xác nhận lại rồi gửi ST-A.
- **Then — Thì:** Lần đầu chặn toàn bộ, không giữ một phần; sau khi sửa có đồng ý, chỉ giữ vị trí ST-A đúng lượng và giá trị.

### AC-26.06 — Ngoại lệ chính sách và xử lý nội bộ muộn

**Loại:** Biên · **FR:** FR-23 · **Test:** TC-26.06.

- **Given — Cho trước:** Nguồn hợp lệ D=13/12/2026; đề nghị trong hạn đã gửi 20/12; fixture khác sản phẩm vệ sinh cá nhân đã mở, hoặc nghi lỗi sản phẩm.
- **When — Khi:** Xử lý hồ sơ đã gửi ngày 22/12; đánh giá nhóm hạn chế và hàng nghi lỗi.
- **Then — Thì:** Hồ sơ đã gửi đúng hạn không mất quyền chỉ vì xử lý muộn; hai tình trạng hàng cần duyệt ngoại lệ nếu cứng đạt, ghi lý do đầy đủ.

## US-27 — Sửa yêu cầu đã gửi

**Nguồn:** UC-27 · FR-28, FR-23, FR-24, FR-25, FR-26, FR-27, FR-29, FR-30 · ưu tiên M.

**Tác nhân UC:** Nhân viên đổi trả.

**Là** Nhân viên đổi trả, **tôi muốn** sửa yêu cầu chưa chấp nhận và chưa thu, **để** cập nhật lựa chọn mà không dùng duyệt cũ.

**Mô hình Phase 06:** [AD-03](../../06-mo-hinh-he-thong/preview/ad-03.svg), [SD-03](../../06-mo-hinh-he-thong/preview/sd-03.svg), [ST-02](../../06-mo-hinh-he-thong/preview/st-02.svg), [ST-03](../../06-mo-hinh-he-thong/preview/st-03.svg)

### AC-27.01 — Đổi bản đã duyệt

**Loại:** Chính · **FR:** FR-28, FR-27, FR-30 · **Test:** TC-27.01.

- **Given — Cho trước:** YC-D03 revision 1 đã duyệt, giữ BN-80=1, chưa thu; khách chọn BN-120 còn tồn.
- **When — Khi:** Xác nhận sửa; gửi revision 2 với BN-120.
- **Then — Thì:** Giữ BN-80 giải phóng, BN-120 giữ 1 nhất quán; tính lại; duyệt revision 1 hết hiệu lực, đánh giá mới.

### AC-27.02 — Cấm sửa khi thu

**Loại:** Ngoại lệ · **FR:** FR-28 · **Test:** TC-27.02.

- **Given — Cho trước:** YC-D01 T=20.000 đã thu đúng; fixture khác đang chưa rõ.
- **When — Khi:** Thử sửa SKU, lượng và T.
- **Then — Thì:** Chặn cả hai; chuyển đối soát/hủy nếu không tiếp tục; không sửa giữ/giá/tiền.

### AC-27.03 — Giữ thay thế mới không đủ

**Loại:** Ngoại lệ · **FR:** FR-28, FR-27 · **Test:** TC-27.03.

- **Given — Cho trước:** YC-D03 revision 1 giữ hợp lệ; SKU mới khả dụng 0.
- **When — Khi:** Thử gửi sửa revision 2.
- **Then — Thì:** Không ghi bản sửa thành công dở dang; giữ/revision cũ còn nhất quán; thông báo thiếu tồn.

### AC-27.04 — Sửa hàng thay thế nhưng giữ nguyên vị trí trả

**Loại:** Biên · **FR:** FR-23, FR-24, FR-25, FR-26 · **Test:** TC-27.04.

- **Given — Cho trước:** Fixture mở rộng E-01: YC-A giữ ST-A vị trí 1=87.000; YC-B đổi ST-A vị trí 2=86.999 lấy BN-80, đã được duyệt vì mất chứng từ giấy (có căn cứ). Chưa thu T; sau đó YC-A được hủy trước chấp nhận, vị trí 1 tự do. BN-120 đang bán, khả dụng đủ.
- **When — Khi:** DT xác nhận khách chỉ đổi hàng thay thế của YC-B từ BN-80 sang BN-120 (S=120.000), không đổi dòng/lượng trả, lý do hoặc chứng từ; gửi phiên bản mới.
- **Then — Thì:** Vị trí 2 vẫn được giữ, C=86.999, K=86.999, T=33.001, F=0; vị trí 1 vẫn tự do. Giữ BN-80 được thay bằng BN-120; điều kiện chứng từ vẫn yêu cầu phê duyệt độc lập, không dùng quyết định phiên bản cũ.

### AC-27.05 — Phiên bản sửa vượt ngưỡng hoàn

**Loại:** Biên · **FR:** FR-29 · **Test:** TC-27.05.

- **Given — Cho trước:** Fixture độc lập: hóa đơn hoàn tất mua 1 hàng C=2.500.000; yêu cầu đổi đúng hạn, đủ chứng từ, chưa thu; S=500.000, F=X=2.000.000, không có ngoại lệ hay yêu cầu khác.
- **When — Khi:** Đổi phương án sang hàng đang bán, đủ tồn, S=400.000; gửi phiên bản mới.
- **Then — Thì:** F=X=2.100.000, T=0; phiên bản mới chuyển chờ duyệt độc lập (ngưỡng là > 2.000.000, không phải ≥); chưa chấp nhận.

## US-28 — Tính và giữ hạn mức đổi/trả

**Nguồn:** UC-28 · FR-23, FR-24, FR-25, FR-26, FR-27, FR-28, FR-29 · ưu tiên M.

**Tác nhân UC:** Không có actor trực tiếp; UC nội bộ, thừa hưởng quyền UC gọi..

**Là** Nhân viên đổi trả (qua gửi/sửa UC gọi), **tôi muốn** hệ thống tính và giữ hạn mức một cách nguyên tử, **để** giá trị trả không vượt phân bổ gốc.

**Mô hình Phase 06:** [AD-03](../../06-mo-hinh-he-thong/preview/ad-03.svg), [SD-03](../../06-mo-hinh-he-thong/preview/sd-03.svg), [ST-02](../../06-mo-hinh-he-thong/preview/st-02.svg), [ST-03](../../06-mo-hinh-he-thong/preview/st-03.svg)

### AC-28.01 — Vị trí giá trị E-01

**Loại:** Biên · **FR:** FR-24, FR-27 · **Test:** TC-28.01.

- **Given — Cho trước:** HD-E01 ST-A vị trí 1=87.000 đã tiêu thụ, vị trí 2=86.999 tự do.
- **When — Khi:** Gửi yêu cầu trả 1 ST-A qua UC-26; thử gửi yêu cầu tiếp theo cùng dòng.
- **Then — Thì:** Giữ vị trí 2 và C=86.999; yêu cầu sau bị chặn; không tính lại theo giá hiện tại.

### AC-28.02 — Bảo toàn chênh lệch

**Loại:** Chính · **FR:** FR-26 · **Test:** TC-28.02.

- **Given — Cho trước:** C=100.000; ba fixture S=0 (trả),80.000,120.000.
- **When — Khi:** Tính từ phiên bản hợp lệ trong lúc gửi/sửa.
- **Then — Thì:** K/T/F lần lượt 0/0/100.000; 80.000/0/20.000; 100.000/20.000/0. C=K+F,S=K+T,T×F=0.

### AC-28.03 — Ngưỡng F và X

**Loại:** Biên · **FR:** FR-29 · **Test:** TC-28.03.

- **Given — Cho trước:** Các fixture F=500.000,X=2.000.000; F=600.000,X=2.100.000; F=0,X=2.100.000; không ngoại lệ.
- **When — Khi:** Gửi mỗi fixture độc lập qua UC gọi.
- **Then — Thì:** Chỉ fixture 2 cần duyệt do tiền; F=0 không kích hoạt; nếu ngoại lệ chính sách vẫn cần duyệt.

### AC-28.04 — Kiểm tra lại trong giao dịch sửa

**Loại:** Ngoại lệ · **FR:** FR-23, FR-25, FR-28 · **Test:** TC-28.04.

- **Given — Cho trước:** Hai fixture độc lập của UC-27: (A) YC đổi chưa thu, bản cũ có giữ hợp lệ, SKU thay thế mới đã ngừng bán; (B) YC đổi ngoài hạn D+7 đã được duyệt, bản sửa chỉ đổi SKU thay thế sang SKU đang bán, đủ tồn.
- **When — Khi:** Gọi xử lý tính/giữ qua UC-27, gửi bản sửa mỗi fixture.
- **Then — Thì:** A: không giữ SKU đã ngừng bán; không ghi revision nửa chừng, giữ cũ và giá trị nguồn vẫn nguyên. B: kiểm tra điều kiện nguồn/thời hạn, giữ bản mới đồng bộ, vẫn là ngoại lệ quá hạn, cần quyết định mới. Không thao tác UC-28 riêng.
