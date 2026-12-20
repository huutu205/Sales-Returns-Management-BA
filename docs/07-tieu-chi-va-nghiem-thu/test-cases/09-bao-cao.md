# Báo cáo và đối soát cuối ca — Functional Test Case

**Chưa chạy.** Điều kiện/dữ liệu dưới đây là fixture độc lập; reset trước mỗi case (trừ các bước nối tiếp trong chính case). Ghi thực tế vào [mẫu thực thi](../templates/test-execution.csv). Không sử dụng tiền thật.

[Danh mục test](../03-test-case.md) · [Story/AC](../stories/09-bao-cao.md)

## TC-43.01 — Báo cáo khác ngày E-06

**Nguồn:** US-43 · AC-43.01 · UC-43 · FR-45 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Ngày 01/12 bán 300.000; 03/12 chấp nhận C=100.000; 05/12 chi F=100.000; không giao dịch khác.

**Bước thực hiện:**

1. Lọc từng ngày và 01–05/12/2026.

**Kết quả kỳ vọng:** Ngày 01 thuần 300.000; 03 thuần -100.000; 05 thuần 0; toàn kỳ doanh số 300.000,C=100.000,thuần 200.000.

**Bằng chứng cần thu:** Báo cáo kỳ/mốc, số tổng và nguồn đối chiếu, ca/người phụ trách và trạng thái việc mở.

## TC-43.02 — Hóa đơn đổi và hủy

**Nguồn:** US-43 · AC-43.02 · UC-43 · FR-45 · Biên · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Trong cùng kỳ: bán 100.000, đổi rẻ S=80.000,C=100.000, hủy chưa hoàn tất có thực thu 550.000.

**Bước thực hiện:**

1. Xem báo cáo doanh số và mở nguồn.

**Kết quả kỳ vọng:** Doanh số 180.000,C=100.000,thuần 80.000; hủy không cộng; hoàn F không trừ lần hai.

**Bằng chứng cần thu:** Báo cáo kỳ/mốc, số tổng và nguồn đối chiếu, ca/người phụ trách và trạng thái việc mở.

## TC-44.01 — Hủy có tiền E-05

**Nguồn:** US-44 · AC-44.01 · UC-44 · FR-46, FR-44 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Thu thực 550.000 ngày 01, duyệt N=550.000 ngày 01, chi và đối chiếu P=550.000 ngày 03.

**Bước thực hiện:**

1. Xem kỳ 01 và 01–03/12, nghĩa vụ tại cuối từng mốc.

**Kết quả kỳ vọng:** Ngày 01 dòng +550.000,N−P=550.000; đến 03 toàn kỳ dòng 0, nghĩa vụ 0; không cộng các số dư cuối ngày.

**Bằng chứng cần thu:** Báo cáo kỳ/mốc, số tổng và nguồn đối chiếu, ca/người phụ trách và trạng thái việc mở.

## TC-44.02 — Chứng từ đến muộn

**Nguồn:** US-44 · AC-44.02 · UC-44 · FR-46 · Biên · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Chi thực 100.000 ngày 05/12, xác minh ngày 07/12; trước ngày 07 chưa có mốc đáng tin.

**Bước thực hiện:**

1. Lập báo cáo ngày 05 trước/sau xác minh.
2. xem lịch sử.

**Kết quả kỳ vọng:** Trước xác minh hiển thị đối soát riêng; sau xác minh chi 100.000 thuộc ngày 05, lưu giờ lập và giờ xác minh, không dời sang 07.

**Bằng chứng cần thu:** Báo cáo kỳ/mốc, số tổng và nguồn đối chiếu, ca/người phụ trách và trạng thái việc mở.

## TC-44.03 — K và chi lệch

**Nguồn:** US-44 · AC-44.03 · UC-44 · FR-46, FR-43 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Đổi S=120.000,K=100.000,T thực 20.000; nghĩa vụ khác chi lệch thực 210.000, P chưa tăng.

**Bước thực hiện:**

1. Xem dòng tiền và nghĩa vụ theo kỳ.

**Kết quả kỳ vọng:** Thu mới 20.000 (không K), chi thật 210.000 riêng và lệch mở; không trừ 210.000 vào P tự động.

**Bằng chứng cần thu:** Báo cáo kỳ/mốc, số tổng và nguồn đối chiếu, ca/người phụ trách và trạng thái việc mở.

## TC-45.01 — Nhóm tồn và tuổi

**Nguồn:** US-45 · AC-45.01 · UC-45 · FR-47, FR-08, FR-37 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** B=5,R=2,U=1,Q=2; YC-R01 gửi 08:00, 11:30 còn mở chờ bàn giao.

**Bước thực hiện:**

1. QL-A lọc ca/ngày, tồn và việc mở.
2. mở nguồn.

**Kết quả kỳ vọng:** Khả dụng 3, Q riêng; tuổi 3,5 giờ, trạng thái bàn giao/duyệt/đối soát đúng; truy nguồn được.

**Bằng chứng cần thu:** Báo cáo kỳ/mốc, số tổng và nguồn đối chiếu, ca/người phụ trách và trạng thái việc mở.

## TC-45.02 — Báo cáo theo phần việc

**Nguồn:** US-45 · AC-45.02 · UC-45 · FR-47 · Quyền · ưu tiên S · Chưa chạy.

**Điều kiện và dữ liệu thử:** KHO-A phụ trách SKU, DT-A phụ trách yêu cầu; có chứng từ chi không thuộc họ.

**Bước thực hiện:**

1. Mỗi người mở báo cáo.
2. thử lọc chi tiết tiền ngoài quyền.

**Kết quả kỳ vọng:** Chỉ phần báo cáo được giao, không lộ dữ liệu chi; không tự đóng hồ sơ từ báo cáo.

**Bằng chứng cần thu:** Báo cáo kỳ/mốc, số tổng và nguồn đối chiếu, ca/người phụ trách và trạng thái việc mở.

## TC-46.01 — Thu chưa rõ còn giữ kho

**Nguồn:** US-46 · AC-46.01 · UC-46 · FR-48, FR-17, FR-04 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Ca C01 có HD-C02 chưa rõ thu R=2, người tiếp nhận C02 xác định.

**Bước thực hiện:**

1. Rà cuối ca.
2. ghi sự việc ID nguồn, căn cứ, người phụ trách và hướng đối soát.

**Kết quả kỳ vọng:** R=2 vẫn giữ; sự việc mở giao đúng người, ghi audit; không tự chốt/hủy.

**Bằng chứng cần thu:** Báo cáo kỳ/mốc, số tổng và nguồn đối chiếu, ca/người phụ trách và trạng thái việc mở.

## TC-46.02 — Chi chưa rõ và sai lệch

**Nguồn:** US-46 · AC-46.02 · UC-46 · FR-48, FR-42, FR-43 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Ca C01 có LC-01 H=200.000 chưa rõ; LC khác sai nguồn có thực chi.

**Bước thực hiện:**

1. Lập danh sách việc mở giao KT ca sau.
2. kiểm tra báo cáo.

**Kết quả kỳ vọng:** H giữ, tách sự việc chưa rõ/sai lệch, nguồn và căn cứ; không chi mới hay tự đóng.

**Bằng chứng cần thu:** Báo cáo kỳ/mốc, số tổng và nguồn đối chiếu, ca/người phụ trách và trạng thái việc mở.

## TC-46.03 — Sai lệch tồn cuối ca

**Nguồn:** US-46 · AC-46.03 · UC-46 · FR-48, FR-10, FR-11 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** ST-A B=5,R=4, kiểm kê đề nghị giảm B=2; không có duyệt.

**Bước thực hiện:**

1. KHO-A ghi sự việc.
2. thử điều chỉnh trực tiếp khi đóng ca.
3. tạo phiếu đề nghị.

**Kết quả kỳ vọng:** Không thay B/R; phiếu đi luồng duyệt và kiểm tra số dư; báo cáo việc mở có phụ trách.

**Bằng chứng cần thu:** Báo cáo kỳ/mốc, số tổng và nguồn đối chiếu, ca/người phụ trách và trạng thái việc mở.
