# Phê duyệt ngoại lệ và hủy có tiền — Functional Test Case

**Chưa chạy.** Điều kiện/dữ liệu dưới đây là fixture độc lập; reset trước mỗi case (trừ các bước nối tiếp trong chính case). Ghi thực tế vào [mẫu thực thi](../templates/test-execution.csv). Không sử dụng tiền thật.

[Danh mục test](../03-test-case.md) · [Story/AC](../stories/07-phe-duyet.md)

## TC-36.01 — Lũy kế vượt ngưỡng

**Nguồn:** US-36 · AC-36.01 · UC-36 · FR-29, FR-30 · Biên · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Cùng hóa đơn, A giữ F=1.500.000 chưa chấp nhận; B gửi F=600.000, không ngoại lệ.

**Bước thực hiện:**

1. Gửi B.
2. kiểm tra A và B trước chấp nhận.

**Kết quả kỳ vọng:** X=2.100.000; cả hai F>0 đang mở phải đánh giá lại và chờ duyệt nếu chưa có quyết định hợp lệ.

**Bằng chứng cần thu:** ID quyết định và revision, người gửi/duyệt, F/X hoặc thực thu, nguồn trước–sau và audit.

## TC-36.02 — Tự duyệt/lỗi cứng

**Nguồn:** US-36 · AC-36.02 · UC-36 · FR-30, FR-03 · Quyền · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** DT-A kiêm QL gửi YC-R02; fixture khác chọn SKU sai hóa đơn.

**Bước thực hiện:**

1. DT-A tự duyệt.
2. QL-A thử ghi đè SKU sai.

**Kết quả kỳ vọng:** Không tự duyệt, không bỏ qua lỗi cứng; không có chấp nhận.

**Bằng chứng cần thu:** ID quyết định và revision, người gửi/duyệt, F/X hoặc thực thu, nguồn trước–sau và audit.

## TC-36.03 — Quyết định đúng phiên bản

**Nguồn:** US-36 · AC-36.03 · UC-36 · FR-30, FR-04, FR-31 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-R02 ngoài hạn nhưng cứng đạt, revision 1, DT-A gửi, QL-A độc lập.

**Bước thực hiện:**

1. QL-A xem F/X và chứng từ, quyết định có lý do.
2. thử dùng quyết định khi nội dung đã sửa revision 2.

**Kết quả kỳ vọng:** Lưu quyết định và audit đúng revision; revision 2 không dùng duyệt cũ; nếu từ chối chuyển xử lý trả hàng.

**Bằng chứng cần thu:** ID quyết định và revision, người gửi/duyệt, F/X hoặc thực thu, nguồn trước–sau và audit.

## TC-36.04 — Không hồi tố đã chấp nhận

**Nguồn:** US-36 · AC-36.04 · UC-36 · FR-29, FR-30 · Biên · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** A F=1.500.000 đã chấp nhận, B mới F=600.000 cùng hóa đơn, C từng gửi nhưng đã hủy F=400.000.

**Bước thực hiện:**

1. Đánh giá B và tra trạng thái A/C.

**Kết quả kỳ vọng:** X=2.100.000 kể cả A chưa hoàn, không cộng C đã hủy; B cần duyệt, không hồi tố A.

**Bằng chứng cần thu:** ID quyết định và revision, người gửi/duyệt, F/X hoặc thực thu, nguồn trước–sau và audit.

## TC-37.01 — Duyệt hai nguồn hủy

**Nguồn:** US-37 · AC-37.01 · UC-37 · FR-20, FR-33, FR-38, FR-04 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** HD-C03 thực thu 550.000 dự kiến 500.000; YC-D02 thu T 20.000 chưa chấp nhận; hai nguồn đã xác nhận không tiếp tục.

**Bước thực hiện:**

1. QL-A độc lập duyệt từng nguồn có căn cứ.

**Kết quả kỳ vọng:** N riêng 550.000 và 20.000, đúng phương thức/nguồn, P=H=0; audit; không ghi doanh số/C.

**Bằng chứng cần thu:** ID quyết định và revision, người gửi/duyệt, F/X hoặc thực thu, nguồn trước–sau và audit.

## TC-37.02 — Tự duyệt/chưa xác minh

**Nguồn:** US-37 · AC-37.02 · UC-37 · FR-03, FR-38, FR-44 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Nguồn tiền chưa rõ hoặc QL là người gửi; nguồn khác đã có N chưa đủ P.

**Bước thực hiện:**

1. Thử duyệt hai fixture đầu.
2. thử đóng nguồn thứ ba.

**Kết quả kỳ vọng:** Không tạo N khi thiếu căn cứ hoặc tự duyệt; nguồn thứ ba vẫn chờ hoàn, không tạo N lần hai.

**Bằng chứng cần thu:** ID quyết định và revision, người gửi/duyệt, F/X hoặc thực thu, nguồn trước–sau và audit.
