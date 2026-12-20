# Bán hàng, thu và hủy hóa đơn — Functional Test Case

**Chưa chạy.** Điều kiện/dữ liệu dưới đây là fixture độc lập; reset trước mỗi case (trừ các bước nối tiếp trong chính case). Ghi thực tế vào [mẫu thực thi](../templates/test-execution.csv). Không sử dụng tiền thật.

[Danh mục test](../03-test-case.md) · [Story/AC](../stories/05-ban-hang.md)

## TC-16.01 — Nháp khách lẻ 2 dòng

**Nguồn:** US-16 · AC-16.01 · UC-16 · FR-13, FR-14, FR-12 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Ca C01, ST-A 100.000, BN-B 120.000 đang bán; khách lẻ.

**Bước thực hiện:**

1. Thêm 2 ST-A và 1 BN-B.
2. chọn tiền mặt.
3. xem tổng không giảm.

**Kết quả kỳ vọng:** G=A=320.000, phải thu 320.000; nháp, B/R và doanh số không thay đổi.

**Bằng chứng cần thu:** ID hóa đơn, phân bổ, trạng thái thu và chứng từ thử; B/R và doanh số trước–sau.

## TC-16.02 — Dòng và phương thức không hợp lệ

**Nguồn:** US-16 · AC-16.02 · UC-16 · FR-13 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Nháp HD-N01; ST-X ngừng bán.

**Bước thực hiện:**

1. Thử lượng 0, -1, 1,5.
2. thêm ST-X.
3. chọn đồng thời tiền mặt/chuyển khoản.

**Kết quả kỳ vọng:** Không lưu dòng sai hoặc hai phương thức; nháp hợp lệ trước đó không đổi.

**Bằng chứng cần thu:** ID hóa đơn, phân bổ, trạng thái thu và chứng từ thử; B/R và doanh số trước–sau.

## TC-16.03 — Sửa và bỏ dòng nháp

**Nguồn:** US-16 · AC-16.03 · UC-16 · FR-13, FR-14 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Nháp có 2 ST-A giá 100.000 và 1 BN-B giá 120.000, không giảm.

**Bước thực hiện:**

1. Sửa ST-A còn 1.
2. bỏ BN-B.
3. xem nháp.

**Kết quả kỳ vọng:** Còn một dòng ST-A, A=100.000; lưu nháp hợp lệ; B/R/doanh số không thay đổi.

**Bằng chứng cần thu:** ID hóa đơn, phân bổ, trạng thái thu và chứng từ thử; B/R và doanh số trước–sau.

## TC-17.01 — Phân bổ đồng lẻ E-01

**Nguồn:** US-17 · AC-17.01 · UC-17 · FR-14 · Biên · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** ST-A 2×100.000 giảm dòng 20.000; BN-B 1×120.000; giảm hóa đơn 10.001 hợp lệ.

**Bước thực hiện:**

1. Chốt và xem chi tiết phân bổ.

**Kết quả kỳ vọng:** G=300.000, D=10.001, D dòng=6.001/4.000, A dòng=173.999/116.000, A=289.999, đơn vị ST-A=87.000/86.999.

**Bằng chứng cần thu:** ID hóa đơn, phân bổ, trạng thái thu và chứng từ thử; B/R và doanh số trước–sau.

## TC-17.02 — Tổng 0 và giảm vượt

**Nguồn:** US-17 · AC-17.02 · UC-17 · FR-14 · Biên · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Một dòng giá 0, D=0; tình huống khác G=100.000, nhập D=100.001.

**Bước thực hiện:**

1. Chốt từng dữ liệu độc lập.

**Kết quả kỳ vọng:** Giá 0 không chia cho 0, A=0; giảm vượt G bị chặn, không giữ/ghi một phần.

**Bằng chứng cần thu:** ID hóa đơn, phân bổ, trạng thái thu và chứng từ thử; B/R và doanh số trước–sau.

## TC-17.03 — Hai thu ngân tranh tồn

**Nguồn:** US-17 · AC-17.03 · UC-17 · FR-15 · Đồng thời · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** B=5,R=0 ST-A; TN-A và TN-B có nháp mỗi nháp 3.

**Bước thực hiện:**

1. Gửi chốt cả hai đồng thời.

**Kết quả kỳ vọng:** Chỉ một nháp chốt, R=3, khả dụng=2; nháp thua không giữ một phần và có lý do.

**Bằng chứng cần thu:** ID hóa đơn, phân bổ, trạng thái thu và chứng từ thử; B/R và doanh số trước–sau.

## TC-17.04 — Sửa chốt trước thu

**Nguồn:** US-17 · AC-17.04 · UC-17 · FR-15, FR-14 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** HD-N01 đã chốt 2 ST-A, B=5,R=2, chưa thu; muốn đổi thành 3.

**Bước thực hiện:**

1. Sửa lượng.
2. xác nhận giá/giảm và chốt lại.

**Kết quả kỳ vọng:** Giữ cũ thay nguyên vẹn thành R=3, tổng tính lại, revision cũ không dùng; không thu trên bản cũ.

**Bằng chứng cần thu:** ID hóa đơn, phân bổ, trạng thái thu và chứng từ thử; B/R và doanh số trước–sau.

## TC-17.05 — Chốt một hóa đơn đủ tồn

**Nguồn:** US-17 · AC-17.05 · UC-17 · FR-15, FR-14 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Nháp 2 ST-A giá 100.000, B=5,R=0, chưa thu, không giảm.

**Bước thực hiện:**

1. TN-A xác nhận giá, phương thức và chốt.

**Kết quả kỳ vọng:** Chờ thanh toán, A=200.000 và giá khóa; B=5,R=2, khả dụng 3, chưa ghi doanh số.

**Bằng chứng cần thu:** ID hóa đơn, phân bổ, trạng thái thu và chứng từ thử; B/R và doanh số trước–sau.

## TC-18.01 — Tiền mặt ròng

**Nguồn:** US-18 · AC-18.01 · UC-18 · FR-16 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** HD-300 đã chốt phải thu 300.000, tiền mặt.

**Bước thực hiện:**

1. Ghi khách đưa 500.000, thối 200.000.
2. xác minh.

**Kết quả kỳ vọng:** Thực thu ròng 300.000, ghi chứng từ/thời điểm, trạng thái thu đúng; chưa tự xuất kho.

**Bằng chứng cần thu:** ID hóa đơn, phân bổ, trạng thái thu và chứng từ thử; B/R và doanh số trước–sau.

## TC-18.02 — Hóa đơn 0 đồng

**Nguồn:** US-18 · AC-18.02 · UC-18 · FR-16 · Biên · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** HD-ZERO đã chốt A=0, phương thức chuyển khoản.

**Bước thực hiện:**

1. Xác nhận không cần thu.

**Kết quả kỳ vọng:** Thu=0, không phát sinh sự kiện tiền thực; phương thức chọn giữ, đủ điều kiện tiền.

**Bằng chứng cần thu:** ID hóa đơn, phân bổ, trạng thái thu và chứng từ thử; B/R và doanh số trước–sau.

## TC-18.03 — Sai số/chưa rõ

**Nguồn:** US-18 · AC-18.03 · UC-18 · FR-16, FR-17 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Phải thu 300.000; dữ liệu độc lập: mặt ròng 299.000 hoặc chuyển khoản ảnh chưa kiểm chứng.

**Bước thực hiện:**

1. Ghi bằng chứng từng trường hợp.
2. thử đánh dấu thu đúng và thu tiếp.

**Kết quả kỳ vọng:** Không coi là thu đúng; chuyển đối soát, chặn hoàn tất/thu mới đến khi xác minh.

**Bằng chứng cần thu:** ID hóa đơn, phân bổ, trạng thái thu và chứng từ thử; B/R và doanh số trước–sau.

## TC-19.01 — Hoàn tất đúng thu

**Nguồn:** US-19 · AC-19.01 · UC-19 · FR-18, FR-14, FR-15, FR-16 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** HD-01 chốt 2 ST-A, B=5,R=2, A=200.000, thu đúng.

**Bước thực hiện:**

1. Hoàn tất HD-01.
2. gửi lại cùng khóa.

**Kết quả kỳ vọng:** Hóa đơn hoàn tất bất biến, phân bổ 100.000/đơn vị; B=3,R=0; doanh số 200.000 đúng một lần; bàn giao theo dõi riêng.

**Bằng chứng cần thu:** ID hóa đơn, phân bổ, trạng thái thu và chứng từ thử; B/R và doanh số trước–sau.

## TC-19.02 — Điều kiện bị mất

**Nguồn:** US-19 · AC-19.02 · UC-19 · FR-18 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** HD-02 có thu sai hoặc giữ hết hiệu lực trong hai fixture độc lập.

**Bước thực hiện:**

1. Thử hoàn tất từng HD-02.

**Kết quả kỳ vọng:** Chặn; không ghi doanh số, xuất kho, thay trạng thái thành hoàn tất.

**Bằng chứng cần thu:** ID hóa đơn, phân bổ, trạng thái thu và chứng từ thử; B/R và doanh số trước–sau.

## TC-20.01 — Tra hóa đơn có SKU ngừng

**Nguồn:** US-20 · AC-20.01 · UC-20 · FR-19, FR-24 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** HD-E01 hoàn tất khách lẻ, ST-A đã ngừng; vị trí 1 đã trả.

**Bước thực hiện:**

1. DT-A tìm mã HD-E01 và mở chi tiết dòng.

**Kết quả kỳ vọng:** Hiện phân bổ gốc và liên kết trả; vị trí còn giá trị 86.999; vẫn tra SKU ngừng bán.

**Bằng chứng cần thu:** ID hóa đơn, phân bổ, trạng thái thu và chứng từ thử; B/R và doanh số trước–sau.

## TC-20.02 — Bất biến và phạm vi

**Nguồn:** US-20 · AC-20.02 · UC-20 · FR-19 · Quyền · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** HD-E01 hoàn tất; KHO-A chỉ có quyền giao nhận.

**Bước thực hiện:**

1. KHO-A tra HD-E01.
2. TN-A thử sửa giá hóa đơn hoàn tất.

**Kết quả kỳ vọng:** Kho chỉ thấy thông tin hàng cần thiết; sửa giá bị chặn, lịch sử không đổi.

**Bằng chứng cần thu:** ID hóa đơn, phân bổ, trạng thái thu và chứng từ thử; B/R và doanh số trước–sau.

## TC-21.01 — Hủy chưa thu

**Nguồn:** US-21 · AC-21.01 · UC-21 · FR-20 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** HD-C01 chờ thanh toán giữ 2 ST-A, B=5,R=2; chắc chắn chưa thu, bàn giao đủ.

**Bước thực hiện:**

1. TN-A xác nhận không tiếp tục và hủy.

**Kết quả kỳ vọng:** B=5,R=0; đã hủy; không tạo nghĩa vụ, doanh số và C=0.

**Bằng chứng cần thu:** ID hóa đơn, phân bổ, trạng thái thu và chứng từ thử; B/R và doanh số trước–sau.

## TC-21.02 — Tiền chưa rõ hoặc đã hoàn tất

**Nguồn:** US-21 · AC-21.02 · UC-21 · FR-20, FR-17 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** HD-C02 chuyển khoản chưa rõ, R=2; HD-01 đã hoàn tất.

**Bước thực hiện:**

1. Thử hủy trực tiếp cả hai.

**Kết quả kỳ vọng:** HD-C02 chờ đối soát, giữ R; HD-01 không hủy, hướng đổi/trả; không ghi hủy sai.

**Bằng chứng cần thu:** ID hóa đơn, phân bổ, trạng thái thu và chứng từ thử; B/R và doanh số trước–sau.

## TC-21.03 — Hủy có thực thu E-05

**Nguồn:** US-21 · AC-21.03 · UC-21 · FR-20, FR-38, FR-44 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** HD-C03 phải thu 500.000, xác minh thực thu 550.000; QL-A độc lập xác nhận hủy có tiền; đủ giao nhận.

**Bước thực hiện:**

1. TN-A chuyển hủy.
2. QL-A duyệt hoàn.
3. xem trạng thái trước và sau P=550.000 sạch.

**Kết quả kỳ vọng:** Giải phóng giữ, một N=550.000 theo phương thức gốc; chưa đủ P không đóng, đủ sạch đóng hủy; không doanh số/C.

**Bằng chứng cần thu:** ID hóa đơn, phân bổ, trạng thái thu và chứng từ thử; B/R và doanh số trước–sau.

## TC-22.01 — Xác minh đúng

**Nguồn:** US-22 · AC-22.01 · UC-22 · FR-17, FR-16, FR-04 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** HD-C02 phải thu 300.000 đang chưa rõ, có chứng từ hợp lệ 300.000.

**Bước thực hiện:**

1. KT-A đối chiếu nguồn, tiền, phương thức và chứng từ.
2. xác nhận đúng.

**Kết quả kỳ vọng:** Ghi đúng thực thu 300.000 một lần, mở luồng tiếp tục; lưu quyết định và căn cứ.

**Bằng chứng cần thu:** ID hóa đơn, phân bổ, trạng thái thu và chứng từ thử; B/R và doanh số trước–sau.

## TC-22.02 — Chưa rõ rồi chắc chắn chưa thu

**Nguồn:** US-22 · AC-22.02 · UC-22 · FR-17, FR-32 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-D01 T=20.000, lần thu chưa rõ.

**Bước thực hiện:**

1. TN-A thử thu thêm lần mới.
2. KT-A ghi căn cứ chắc chắn chưa thu.
3. TN-A mở lại thu.

**Kết quả kỳ vọng:** Lần mới trước đối soát bị chặn; chỉ sau chắc chắn chưa thu mới được thu lại với tham chiếu mới.

**Bằng chứng cần thu:** ID hóa đơn, phân bổ, trạng thái thu và chứng từ thử; B/R và doanh số trước–sau.

## TC-22.03 — Thực thu sai

**Nguồn:** US-22 · AC-22.03 · UC-22 · FR-17, FR-20, FR-33 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** HD-C03 dự kiến 500.000, thực 550.000; YC-D02 T=20.000 thực 25.000; hai fixture.

**Bước thực hiện:**

1. KT-A xác minh lệch.
2. thử đổi giá/T và hoàn tất.
3. chọn không tiếp tục.

**Kết quả kỳ vọng:** Giữ thực thu 550.000/25.000, không sửa giá; chuyển luồng hủy tương ứng cần QL duyệt hoàn toàn bộ thực thu.

**Bằng chứng cần thu:** ID hóa đơn, phân bổ, trạng thái thu và chứng từ thử; B/R và doanh số trước–sau.
