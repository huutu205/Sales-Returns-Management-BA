# Đổi/trả — Tiếp nhận và gửi yêu cầu — Functional Test Case

**Chưa chạy.** Điều kiện/dữ liệu dưới đây là fixture độc lập; reset trước mỗi case (trừ các bước nối tiếp trong chính case). Ghi thực tế vào [mẫu thực thi](../templates/test-execution.csv). Không sử dụng tiền thật.

[Danh mục test](../03-test-case.md) · [Story/AC](../stories/06a-doi-tra-tiep-nhan.md)

## TC-23.01 — Khởi tạo từ hóa đơn

**Nguồn:** US-23 · AC-23.01 · UC-23 · FR-21, FR-24, FR-12 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** HD-E01 hoàn tất, khách lẻ, dòng ST-A còn tự do; tiếp nhận 20/12/2026.

**Bước thực hiện:**

1. DT-A tra mã.
2. chọn 1 ST-A loại trả, lý do và chứng từ.
3. lưu.

**Kết quả kỳ vọng:** Tạo hồ sơ đang kiểm tra đúng một hóa đơn và dòng; không yêu cầu tài khoản khách; chưa tiêu thụ quyền.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-23.02 — Sai nguồn hoặc mất giấy

**Nguồn:** US-23 · AC-23.02 · UC-23 · FR-21, FR-23 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** HD-C01 đã hủy; SKU không thuộc HD-E01; HD-01 hoàn tất nhưng mất giấy.

**Bước thực hiện:**

1. Thử tạo từ nguồn hủy/sai SKU.
2. với HD-01 lưu căn cứ thay thế.

**Kết quả kỳ vọng:** Sai nguồn/dòng bị chặn, không ghi đè; mất giấy có thể xem xét ngoại lệ có căn cứ, không mặc định chấp nhận.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-24.01 — Nhận Q đúng SKU

**Nguồn:** US-24 · AC-24.01 · UC-24 · FR-22, FR-36 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-R01 có 2 ST-A thực tế giao, B=3,U=0,Q=0; kiểm 1 đạt, 1 lỗi.

**Bước thực hiện:**

1. KHO-A ghi nhận từng phân loại, lý do và giao nhận.
2. gửi lại cùng tham chiếu.

**Kết quả kỳ vọng:** Q=2, B=3,U=0; lưu người, thời điểm, tình trạng; lặp không tăng Q.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-24.02 — Hàng không khớp

**Nguồn:** US-24 · AC-24.02 · UC-24 · FR-22, FR-23 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-R01 dòng ST-A, khách đưa BN-B hoặc thiếu phụ kiện.

**Bước thực hiện:**

1. Thử xác nhận BN-B.
2. ghi thiếu phụ kiện với đúng ST-A.

**Kết quả kỳ vọng:** BN-B không hợp lệ cho nguồn; đúng SKU thiếu phụ kiện ghi tình trạng để đánh giá chính sách, chưa tăng B/U.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-25.01 — Đổi rẻ hơn

**Nguồn:** US-25 · AC-25.01 · UC-25 · FR-25, FR-26 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** C=100.000; SKU BN-80 giá ròng 80.000 đang bán, khả dụng 1.

**Bước thực hiện:**

1. Chọn loại đổi và 1 BN-80.
2. tính chênh lệch.

**Kết quả kỳ vọng:** S=80.000,K=80.000,T=0,F=20.000; lựa chọn tồn hợp lệ, chưa xuất hàng.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-25.02 — SKU giá 0

**Nguồn:** US-25 · AC-25.02 · UC-25 · FR-25, FR-26 · Biên · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** C=100.000; SKU ZERO đang bán giá 0, còn 1.

**Bước thực hiện:**

1. Chọn loại đổi, thêm ZERO.

**Kết quả kỳ vọng:** S=0,K=0,T=0,F=100.000 nhưng vẫn loại đổi vì có dòng thay thế.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-25.03 — Hết hàng

**Nguồn:** US-25 · AC-25.03 · UC-25 · FR-25 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** BN-80 khả dụng 0 hoặc đã ngừng bán.

**Bước thực hiện:**

1. Chọn BN-80.
2. thử gửi loại đổi không có dòng thay thế.

**Kết quả kỳ vọng:** Chặn gửi; cho chọn lại hoặc đổi loại trước chấp nhận, cần xác nhận lại.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-26.01 — Ranh giới hạn ngày

**Nguồn:** US-26 · AC-26.01 · UC-26 · FR-23 · Biên · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** HD hoàn tất 13/12/2026; hai fixture hàng hợp lệ nhận 20/12 23:59 và 21/12 00:00 giờ VN.

**Bước thực hiện:**

1. DT-A gửi từng yêu cầu.
2. đánh giá thời hạn.

**Kết quả kỳ vọng:** 20/12 23:59 trong hạn; 21/12 00:00 ngoài hạn, cần QL duyệt nếu cứng đạt; không dùng ngày xử lý nội bộ.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-26.02 — Hai hồ sơ tranh vị trí

**Nguồn:** US-26 · AC-26.02 · UC-26 · FR-24, FR-27 · Đồng thời · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** HD mua 1 ST-A, vị trí giá trị 100.000 chưa giữ; hai yêu cầu có kiểm tra hợp lệ cùng đơn vị.

**Bước thực hiện:**

1. Gửi đồng thời cả hai yêu cầu.

**Kết quả kỳ vọng:** Một yêu cầu giữ vị trí, yêu cầu kia không gửi vượt quyền; không có giữ dở dang hoặc tiêu thụ trước chấp nhận.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-26.03 — Gửi đổi đắt hơn

**Nguồn:** US-26 · AC-26.03 · UC-26 · FR-25, FR-26, FR-27, FR-29 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** C=100.000, BN-120 S=120.000, khả dụng 1, trong hạn, kiểm kho đủ.

**Bước thực hiện:**

1. DT-A xác nhận phương án.
2. gửi.
3. tải lại và gửi lặp.

**Kết quả kỳ vọng:** K=100.000,T=20.000,F=0, giữ quyền trả và 1 BN-120 đúng một lần; đủ điều kiện thông thường, chưa ghi tiền/kho xuất.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-26.04 — Thiếu kiểm tra kho

**Nguồn:** US-26 · AC-26.04 · UC-26 · FR-27 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Hồ sơ có nguồn hợp lệ nhưng chưa xác nhận Q/kết quả kiểm.

**Bước thực hiện:**

1. Thử gửi.

**Kết quả kỳ vọng:** Chặn, nêu dữ liệu cần bổ sung; không giữ vị trí hoặc thay thế một phần.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-26.05 — Nhiều dòng, một dòng không hợp lệ

**Nguồn:** US-26 · AC-26.05 · UC-26 · FR-23, FR-27 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Hóa đơn hoàn tất gồm ST-A và BN-B; ST-A đủ điều kiện, BN-B yêu cầu 2 nhưng chỉ mua 1.

**Bước thực hiện:**

1. Thử gửi cả hai.
2. khách đồng ý loại dòng sai, xác nhận lại rồi gửi ST-A.

**Kết quả kỳ vọng:** Lần đầu chặn toàn bộ, không giữ một phần; sau khi sửa có đồng ý, chỉ giữ vị trí ST-A đúng lượng và giá trị.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-26.06 — Ngoại lệ chính sách và xử lý nội bộ muộn

**Nguồn:** US-26 · AC-26.06 · UC-26 · FR-23 · Biên · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Nguồn hợp lệ D=13/12/2026; đề nghị trong hạn đã gửi 20/12; fixture khác sản phẩm vệ sinh cá nhân đã mở, hoặc nghi lỗi sản phẩm.

**Bước thực hiện:**

1. Xử lý hồ sơ đã gửi ngày 22/12.
2. đánh giá nhóm hạn chế và hàng nghi lỗi.

**Kết quả kỳ vọng:** Hồ sơ đã gửi đúng hạn không mất quyền chỉ vì xử lý muộn; hai tình trạng hàng cần duyệt ngoại lệ nếu cứng đạt, ghi lý do đầy đủ.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-27.01 — Đổi bản đã duyệt

**Nguồn:** US-27 · AC-27.01 · UC-27 · FR-28, FR-27, FR-30 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-D03 revision 1 đã duyệt, giữ BN-80=1, chưa thu; khách chọn BN-120 còn tồn.

**Bước thực hiện:**

1. Xác nhận sửa.
2. gửi revision 2 với BN-120.

**Kết quả kỳ vọng:** Giữ BN-80 giải phóng, BN-120 giữ 1 nhất quán; tính lại; duyệt revision 1 hết hiệu lực, đánh giá mới.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-27.02 — Cấm sửa khi thu

**Nguồn:** US-27 · AC-27.02 · UC-27 · FR-28 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-D01 T=20.000 đã thu đúng; fixture khác đang chưa rõ.

**Bước thực hiện:**

1. Thử sửa SKU, lượng và T.

**Kết quả kỳ vọng:** Chặn cả hai; chuyển đối soát/hủy nếu không tiếp tục; không sửa giữ/giá/tiền.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-27.03 — Giữ thay thế mới không đủ

**Nguồn:** US-27 · AC-27.03 · UC-27 · FR-28, FR-27 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-D03 revision 1 giữ hợp lệ; SKU mới khả dụng 0.

**Bước thực hiện:**

1. Thử gửi sửa revision 2.

**Kết quả kỳ vọng:** Không ghi bản sửa thành công dở dang; giữ/revision cũ còn nhất quán; thông báo thiếu tồn.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-27.04 — Sửa hàng thay thế nhưng giữ nguyên vị trí trả

**Nguồn:** US-27 · AC-27.04 · UC-27 · FR-23, FR-24, FR-25, FR-26 · Biên · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Fixture mở rộng E-01: YC-A giữ ST-A vị trí 1=87.000; YC-B đổi ST-A vị trí 2=86.999 lấy BN-80, đã được duyệt vì mất chứng từ giấy (có căn cứ). Chưa thu T; sau đó YC-A được hủy trước chấp nhận, vị trí 1 tự do. BN-120 đang bán, khả dụng đủ.

**Bước thực hiện:**

1. DT xác nhận khách chỉ đổi hàng thay thế của YC-B từ BN-80 sang BN-120 (S=120.000), không đổi dòng/lượng trả, lý do hoặc chứng từ.
2. gửi phiên bản mới.

**Kết quả kỳ vọng:** Vị trí 2 vẫn được giữ, C=86.999, K=86.999, T=33.001, F=0; vị trí 1 vẫn tự do. Giữ BN-80 được thay bằng BN-120; điều kiện chứng từ vẫn yêu cầu phê duyệt độc lập, không dùng quyết định phiên bản cũ.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-27.05 — Phiên bản sửa vượt ngưỡng hoàn

**Nguồn:** US-27 · AC-27.05 · UC-27 · FR-29 · Biên · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Fixture độc lập: hóa đơn hoàn tất mua 1 hàng C=2.500.000; yêu cầu đổi đúng hạn, đủ chứng từ, chưa thu; S=500.000, F=X=2.000.000, không có ngoại lệ hay yêu cầu khác.

**Bước thực hiện:**

1. Đổi phương án sang hàng đang bán, đủ tồn, S=400.000.
2. gửi phiên bản mới.

**Kết quả kỳ vọng:** F=X=2.100.000, T=0; phiên bản mới chuyển chờ duyệt độc lập (ngưỡng là > 2.000.000, không phải ≥); chưa chấp nhận.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-28.01 — Vị trí giá trị E-01

**Nguồn:** US-28 · AC-28.01 · UC-28 · FR-24, FR-27 · Biên · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** HD-E01 ST-A vị trí 1=87.000 đã tiêu thụ, vị trí 2=86.999 tự do.

**Bước thực hiện:**

1. Gửi yêu cầu trả 1 ST-A qua UC-26.
2. thử gửi yêu cầu tiếp theo cùng dòng.

**Kết quả kỳ vọng:** Giữ vị trí 2 và C=86.999; yêu cầu sau bị chặn; không tính lại theo giá hiện tại.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-28.02 — Bảo toàn chênh lệch

**Nguồn:** US-28 · AC-28.02 · UC-28 · FR-26 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** C=100.000; ba fixture S=0 (trả),80.000,120.000.

**Bước thực hiện:**

1. Tính từ phiên bản hợp lệ trong lúc gửi/sửa.

**Kết quả kỳ vọng:** K/T/F lần lượt 0/0/100.000; 80.000/0/20.000; 100.000/20.000/0. C=K+F,S=K+T,T×F=0.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-28.03 — Ngưỡng F và X

**Nguồn:** US-28 · AC-28.03 · UC-28 · FR-29 · Biên · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Các fixture F=500.000,X=2.000.000; F=600.000,X=2.100.000; F=0,X=2.100.000; không ngoại lệ.

**Bước thực hiện:**

1. Gửi mỗi fixture độc lập qua UC gọi.

**Kết quả kỳ vọng:** Chỉ fixture 2 cần duyệt do tiền; F=0 không kích hoạt; nếu ngoại lệ chính sách vẫn cần duyệt.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-28.04 — Kiểm tra lại trong giao dịch sửa

**Nguồn:** US-28 · AC-28.04 · UC-28 · FR-23, FR-25, FR-28 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Hai fixture độc lập của UC-27: (A) YC đổi chưa thu, bản cũ có giữ hợp lệ, SKU thay thế mới đã ngừng bán; (B) YC đổi ngoài hạn D+7 đã được duyệt, bản sửa chỉ đổi SKU thay thế sang SKU đang bán, đủ tồn.

**Bước thực hiện:**

1. Gọi xử lý tính/giữ qua UC-27, gửi bản sửa mỗi fixture.

**Kết quả kỳ vọng:** A: không giữ SKU đã ngừng bán; không ghi revision nửa chừng, giữ cũ và giá trị nguồn vẫn nguyên. B: kiểm tra điều kiện nguồn/thời hạn, giữ bản mới đồng bộ, vẫn là ngoại lệ quá hạn, cần quyết định mới. Không thao tác UC-28 riêng.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.
