# Đổi/trả — Thực hiện, hủy và bàn giao — Functional Test Case

**Chưa chạy.** Điều kiện/dữ liệu dưới đây là fixture độc lập; reset trước mỗi case (trừ các bước nối tiếp trong chính case). Ghi thực tế vào [mẫu thực thi](../templates/test-execution.csv). Không sử dụng tiền thật.

[Danh mục test](../03-test-case.md) · [Story/AC](../stories/06b-doi-tra-thuc-hien.md)

## TC-29.01 — Trả lại hàng khi từ chối

**Nguồn:** US-29 · AC-29.01 · UC-29 · FR-31 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-D03 chờ duyệt giữ 1 quyền trả, 1 BN-80; Q=1, xác minh chưa thu.

**Bước thực hiện:**

1. QL-A từ chối có lý do.
2. DT-A xử lý.
3. KHO-A xác nhận trả hàng khách.

**Kết quả kỳ vọng:** Giải phóng vị trí và giữ BN-80; B/U không đổi, Q giảm chỉ khi giao thực tế; thông báo từ chối.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-29.02 — Đã chấp nhận hoặc tiền chưa rõ

**Nguồn:** US-29 · AC-29.02 · UC-29 · FR-31, FR-17 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-R01 đã chấp nhận; YC-D01 T chưa rõ.

**Bước thực hiện:**

1. Thử hủy như hồ sơ chưa thu.

**Kết quả kỳ vọng:** YC-R01 không hủy; YC-D01 chuyển đối soát, chưa đóng; không tự giải phóng/hoàn tùy ý.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-29.03 — Hủy đổi đã thu T

**Nguồn:** US-29 · AC-29.03 · UC-29 · FR-33, FR-38, FR-44 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-D02 C=100.000,T thực thu 20.000, chưa chấp nhận; QL độc lập duyệt, bàn giao đủ.

**Bước thực hiện:**

1. DT-A hủy.
2. QL-A duyệt hoàn.
3. xem nghĩa vụ.
4. xác minh P đủ.

**Kết quả kỳ vọng:** Tạo N=20.000 không phải C/F; giải phóng giữ, không hóa đơn đổi/C; chưa đủ hoàn chờ xử lý hủy, đủ sạch đóng.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-29.04 — Hủy thay vì sửa sau thu chưa rõ

**Nguồn:** US-29 · AC-29.04 · UC-29 · FR-28 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Yêu cầu đổi đã gửi, T chưa rõ; tồn thay thế và vị trí trả còn giữ, phiên bản cũ không còn đủ căn cứ để tiếp tục.

**Bước thực hiện:**

1. DT không tiếp tục phương án.
2. thử đổi giá/SKU trực tiếp.
3. KT xác minh chắc chắn chưa thu rồi DT hủy, KHO trả hàng khách nếu đã nhận.

**Kết quả kỳ vọng:** Chặn sửa khi chưa rõ, không tự thay giữ hay quyết định. Sau xác minh và quyết định hủy hợp lệ, quyền/giữ được giải phóng, Q giảm đúng khi trả; không tái sử dụng revision đã hủy. Nếu khách muốn đổi tiếp phải lập hồ sơ mới theo quyền trả còn lại.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-30.01 — Thu đúng T

**Nguồn:** US-30 · AC-30.01 · UC-30 · FR-32, FR-16 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-D01 đã gửi, đủ điều kiện T=20.000; nguồn chuyển khoản.

**Bước thực hiện:**

1. Ghi chứng từ chuyển khoản 20.000 và xác minh.
2. mở lại hồ sơ.

**Kết quả kỳ vọng:** T đúng đã xác minh; dùng lại chứng từ, không tạo lần thu thứ hai; chưa tự chấp nhận.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-30.02 — Sai phương thức và chưa rõ

**Nguồn:** US-30 · AC-30.02 · UC-30 · FR-32, FR-17 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-D01 nguồn chuyển khoản, T=20.000; bằng chứng chưa rõ.

**Bước thực hiện:**

1. Thử ghi tiền mặt.
2. thử tiếp tục đổi hoặc thu lại khi chứng từ chưa rõ.

**Kết quả kỳ vọng:** Chặn phương thức sai; chờ đối soát, không đổi/thu trùng.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-30.03 — T bằng 0

**Nguồn:** US-30 · AC-30.03 · UC-30 · FR-32 · Biên · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-D03 T=0, đủ điều kiện khác.

**Bước thực hiện:**

1. Mở bước thu thêm.

**Kết quả kỳ vọng:** Không cần thu; không tạo sự kiện tiền thực, có thể sang kiểm tra cuối.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-31.01 — Hàng đạt và lỗi E-07

**Nguồn:** US-31 · AC-31.01 · UC-31 · FR-34, FR-38 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-R01 loại trả, C=200.000, 2 ST-A: 1 đạt,1 lỗi đủ duyệt; B=3,U=0,Q=2, giữ 2 vị trí.

**Bước thực hiện:**

1. Chấp nhận trả.
2. gửi lại cùng khóa.

**Kết quả kỳ vọng:** Q=0,B=4,U=1; tiêu thụ đúng 2 vị trí, ghi C=200.000 một lần và một N=200.000,P=H=0.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-31.02 — Duyệt/hạn mức không còn hợp lệ

**Nguồn:** US-31 · AC-31.02 · UC-31 · FR-34, FR-30 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-R02 cần duyệt nhưng quyết định cũ hoặc giữ vị trí mất hiệu lực.

**Bước thực hiện:**

1. Thử chấp nhận.

**Kết quả kỳ vọng:** Chặn, đánh giá lại/bổ sung; không ghi C, B/U hoặc N.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-31.03 — Trạng thái chờ hoàn

**Nguồn:** US-31 · AC-31.03 · UC-31 · FR-36, FR-44 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-R01 đã chấp nhận, bàn giao đạt, N=200.000,P=0.

**Bước thực hiện:**

1. Xem trạng thái và thử đóng.
2. giả lập chi thất bại chắc chắn.

**Kết quả kỳ vọng:** Chờ hoàn, chưa đóng; kho không đảo khi chi thất bại.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-32.01 — Đổi đắt hơn

**Nguồn:** US-32 · AC-32.01 · UC-32 · FR-35, FR-34, FR-32, FR-38 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** C=100.000,S=120.000,K=100.000,T=20.000 đã xác minh; BN-120 B=1,R=1; quyền/Q hợp lệ.

**Bước thực hiện:**

1. Chấp nhận đổi.
2. tra hóa đơn mới và tiền.

**Kết quả kỳ vọng:** Ghi C=100.000, tiêu thụ quyền, chuyển Q đúng nhóm, BN B=0,R=0; hóa đơn đổi A=120.000, tiền mới 20.000, K không là thu, không N.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-32.02 — Đổi rẻ hơn và chuỗi đổi

**Nguồn:** US-32 · AC-32.02 · UC-32 · FR-35, FR-38 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** C=100.000,S=80.000,K=80.000,F=20.000, không thu T; nguồn đủ điều kiện.

**Bước thực hiện:**

1. Chấp nhận.
2. tra hóa đơn đổi.
3. lập trả hợp lệ hàng thay thế.

**Kết quả kỳ vọng:** Một N=20.000; hóa đơn đổi có A=80.000 và ngày mới, quyền trả 80.000; quyền nguồn đã tiêu thụ không phục hồi.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-32.03 — Chặn trước ghi nguyên tử

**Nguồn:** US-32 · AC-32.03 · UC-32 · FR-35, FR-32, FR-30 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Fixture A thu T chưa đúng; B giữ thay thế không còn; C duyệt hết hiệu lực.

**Bước thực hiện:**

1. Thử chấp nhận mỗi fixture.

**Kết quả kỳ vọng:** Cả ba bị chặn; không ghi dở C, xuất thay thế, hóa đơn mới hoặc N.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-32.04 — Đổi cùng giá

**Nguồn:** US-32 · AC-32.04 · UC-32 · FR-35, FR-38, FR-36, FR-44 · Biên · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** C=S=100.000, K=100.000,T=F=0, đủ giữ/kiểm tra/duyệt; giao hàng thay thế chưa xác nhận.

**Bước thực hiện:**

1. Chấp nhận đổi.
2. thử đóng.
3. kho xác nhận giao đủ.

**Kết quả kỳ vọng:** Hóa đơn đổi 100.000, không thu/hoàn, không N; chờ bàn giao trước khi đóng, sau giao đủ và không chặn thì hoàn tất.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-33.01 — Tiêu thụ đúng vị trí

**Nguồn:** US-33 · AC-33.01 · UC-33 · FR-34, FR-24, FR-22 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-R01 đã giữ 2 vị trí, Q=2, 1 đạt/1 lỗi; gọi từ UC-31 hợp lệ.

**Bước thực hiện:**

1. Thực hiện bước ghi hàng trả trong giao dịch chấp nhận.

**Kết quả kỳ vọng:** Hai vị trí tiêu thụ; Q giảm 2, B tăng 1,U tăng 1; C đúng tổng phân bổ, audit nguồn.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-33.02 — Không gọi riêng phần hàng

**Nguồn:** US-33 · AC-33.02 · UC-33 · FR-34 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-D01 loại đổi chưa đủ T; thử thao tác ghi phần hàng trực tiếp.

**Bước thực hiện:**

1. Gửi lệnh ghi phần hàng trả tách khỏi UC-32.

**Kết quả kỳ vọng:** Từ chối; không ghi C, Q/B/U, không có nửa giao dịch.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-34.01 — Giao hàng đã ghi sổ

**Nguồn:** US-34 · AC-34.01 · UC-34 · FR-36 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-D01 chấp nhận đổi, BN-120 B=0,R=0; giao nhận đang chờ.

**Bước thực hiện:**

1. KHO-A xác nhận giao đủ 1, thời điểm và người.
2. lặp cùng ID.
3. DT-A xem.

**Kết quả kỳ vọng:** Giao nhận hoàn thành đúng một lần, không xuất kho lần nữa; DT-A thấy trạng thái để thông báo.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-34.02 — Trả khách chưa đủ

**Nguồn:** US-34 · AC-34.02 · UC-34 · FR-22, FR-31, FR-33, FR-36 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-D03 từ chối/hủy trước chấp nhận, Q=2; kho mới trả 1 thực tế.

**Bước thực hiện:**

1. Xác nhận giao 1/2, mở sự việc và theo dõi.

**Kết quả kỳ vọng:** Q còn 1, B/U không tăng; hiển thị bàn giao chưa đủ, không đóng khi còn chặn.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-34.03 — Hoàn đủ nhưng bàn giao thiếu

**Nguồn:** US-34 · AC-34.03 · UC-34 · FR-44, FR-36 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC đã chấp nhận và nghĩa vụ sạch P=N; còn một giao nhận bắt buộc chưa xác nhận.

**Bước thực hiện:**

1. DT-A xem/thử đóng.
2. KHO-A xác nhận giao đủ có căn cứ.

**Kết quả kỳ vọng:** Trước giao không đóng; sau giao đủ và không sự việc chặn thì hoàn tất, thông báo đúng trạng thái.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-35.01 — Trạng thái độc lập

**Nguồn:** US-35 · AC-35.01 · UC-35 · FR-37, FR-36, FR-39 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-R01 gửi 20/12 08:00, xem lúc 11:30, chấp nhận chờ hoàn, bàn giao đủ.

**Bước thực hiện:**

1. DT-A tìm mã/hóa đơn, lọc chờ hoàn.
2. mở hồ sơ.

**Kết quả kỳ vọng:** Tuổi 3,5 giờ; trạng thái yêu cầu, duyệt, hàng, tiền, C/S/K/T/F theo quyền, bước tiếp theo chờ KT.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.

## TC-35.02 — Phạm vi vai trò

**Nguồn:** US-35 · AC-35.02 · UC-35 · FR-37 · Quyền · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** KHO-A có giao nhận YC-R01, TN-B ngoài ca/phần việc.

**Bước thực hiện:**

1. KHO-A xem hồ sơ.
2. TN-B nhập ID trực tiếp.

**Kết quả kỳ vọng:** Kho chỉ thấy phần hàng cần thiết; TN-B bị chặn ngoài phạm vi; không lộ chứng từ chi.

**Bằng chứng cần thu:** ID yêu cầu/revision, kiểm tra hàng, vị trí giữ, C/S/K/T/F, B/R/U/Q; quyết định/tiền/nguồn liên quan.
