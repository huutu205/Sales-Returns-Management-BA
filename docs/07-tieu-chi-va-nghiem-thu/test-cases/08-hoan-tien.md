# Hoàn tiền và đối soát — Functional Test Case

**Chưa chạy.** Điều kiện/dữ liệu dưới đây là fixture độc lập; reset trước mỗi case (trừ các bước nối tiếp trong chính case). Ghi thực tế vào [mẫu thực thi](../templates/test-execution.csv). Không sử dụng tiền thật.

[Danh mục test](../03-test-case.md) · [Story/AC](../stories/08-hoan-tien.md)

## TC-38.01 — Số dư N/P/H

**Nguồn:** US-38 · AC-38.01 · UC-38 · FR-39, FR-38 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** NVH-01 N=300.000,P=200.000,H=0; có chi đã xác minh.

**Bước thực hiện:**

1. KT-A lọc hoàn một phần.
2. mở NVH-01.

**Kết quả kỳ vọng:** Còn phải hoàn 100.000, lịch sử/người/nguồn/tham chiếu/phương thức; N cố định.

**Bằng chứng cần thu:** ID nghĩa vụ/lần chi/tham chiếu, N/P/H, thực chi/đối chiếu, sự việc và trạng thái trước–sau.

## TC-38.02 — Chưa rõ và người ngoài quyền

**Nguồn:** US-38 · AC-38.02 · UC-38 · FR-39, FR-44 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** NVH-01 N=300.000,P=0,H=200.000 chưa rõ; TN-A liên quan quầy.

**Bước thực hiện:**

1. KT-A xem số dư.
2. TN-A xem hồ sơ quầy và truy cập chứng từ chi.

**Kết quả kỳ vọng:** Còn phải hoàn 300.000, H=200.000 đang giữ, chi mới bị chặn; TN chỉ thấy trạng thái được phép.

**Bằng chứng cần thu:** ID nghĩa vụ/lần chi/tham chiếu, N/P/H, thực chi/đối chiếu, sự việc và trạng thái trước–sau.

## TC-39.01 — Giữ H trước chi

**Nguồn:** US-39 · AC-39.01 · UC-39 · FR-40, FR-39 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** NVH-01 N=300.000,P=200.000,H=0; đủ bàn giao, nguồn/phương thức gốc hợp lệ.

**Bước thực hiện:**

1. Chuẩn bị 100.000 với tham chiếu LC-02.

**Kết quả kỳ vọng:** Tạo lần chi duy nhất H=100.000,P=200.000; chưa có thực chi, không tự chuyển tiền.

**Bằng chứng cần thu:** ID nghĩa vụ/lần chi/tham chiếu, N/P/H, thực chi/đối chiếu, sự việc và trạng thái trước–sau.

## TC-39.02 — Vượt số dư hoặc chi 0

**Nguồn:** US-39 · AC-39.02 · UC-39 · FR-40 · Biên · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** N=300.000,P=200.000,H=0; còn 100.000.

**Bước thực hiện:**

1. Thử chuẩn bị 150.000, 0, -1.

**Kết quả kỳ vọng:** Chặn tất cả; H=0, không tạo lần chi.

**Bằng chứng cần thu:** ID nghĩa vụ/lần chi/tham chiếu, N/P/H, thực chi/đối chiếu, sự việc và trạng thái trước–sau.

## TC-39.03 — Một lần chưa rõ

**Nguồn:** US-39 · AC-39.03 · UC-39 · FR-40 · Đồng thời · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** N=300.000,P=0,H=0, đủ điều kiện; 2 KT chuẩn bị 100.000 cùng lúc.

**Bước thực hiện:**

1. Gửi hai tham chiếu khác nhau đồng thời.
2. thử chi mới khi lần đầu chưa rõ.

**Kết quả kỳ vọng:** Chỉ một lần chưa giải quyết được tạo, H=100.000; cả lần khác bị chặn dù còn số chưa giữ.

**Bằng chứng cần thu:** ID nghĩa vụ/lần chi/tham chiếu, N/P/H, thực chi/đối chiếu, sự việc và trạng thái trước–sau.

## TC-39.04 — Chưa đủ bàn giao hoặc sai phương thức

**Nguồn:** US-39 · AC-39.04 · UC-39 · FR-40 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** NVH-01 có giao nhận bắt buộc chưa xác nhận hoặc chứng từ phương thức khác nguồn.

**Bước thực hiện:**

1. Thử chuẩn bị 100.000 từng fixture.

**Kết quả kỳ vọng:** Không tạo lần chi/H; yêu cầu hoàn thiện điều kiện theo TB02/TB04.

**Bằng chứng cần thu:** ID nghĩa vụ/lần chi/tham chiếu, N/P/H, thực chi/đối chiếu, sự việc và trạng thái trước–sau.

## TC-39.05 — Chuẩn bị chi không tự tạo nghĩa vụ

**Nguồn:** US-39 · AC-39.05 · UC-39 · FR-38 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Ba fixture độc lập: (A) đổi cùng giá F=0 đã bàn giao; (B) hủy có thực thu chưa được QL duyệt; (C) trả đã chấp nhận F=300.000, có đúng một nghĩa vụ liên kết nguồn N=300.000, giao nhận đủ.

**Bước thực hiện:**

1. KT thử chuẩn bị chi ở A, B.
2. ở C chuẩn bị lần chi 100.000 và kiểm tra số nghĩa vụ theo nguồn.

**Kết quả kỳ vọng:** A/B không có nghĩa vụ đủ điều kiện, không tạo N hay H. C giữ H=100.000 trên đúng nghĩa vụ có sẵn, N vẫn 300.000 và số nghĩa vụ nguồn vẫn là 1. UC-39 không tự phát sinh nghĩa vụ.

**Bằng chứng cần thu:** ID nghĩa vụ/lần chi/tham chiếu, N/P/H, thực chi/đối chiếu, sự việc và trạng thái trước–sau.

## TC-40.01 — Chi đúng và lặp

**Nguồn:** US-40 · AC-40.01 · UC-40 · FR-41, FR-04 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** NVH-01 N=300.000,P=0,H=200.000, LC-01 prepared; bằng chứng đúng 200.000.

**Bước thực hiện:**

1. Xác minh LC-01.
2. gửi lại chứng từ cùng tham chiếu.

**Kết quả kỳ vọng:** P=200.000,H=0; một sự kiện thực chi/hợp lệ, audit; không cộng lần hai.

**Bằng chứng cần thu:** ID nghĩa vụ/lần chi/tham chiếu, N/P/H, thực chi/đối chiếu, sự việc và trạng thái trước–sau.

## TC-40.02 — Chắc chắn chưa chi

**Nguồn:** US-40 · AC-40.02 · UC-40 · FR-41 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** N=300.000,P=200.000,H=100.000 LC-02; có căn cứ chưa chi.

**Bước thực hiện:**

1. Ghi thất bại chắc chắn.
2. mở lại cùng tham chiếu, rồi chuẩn bị ID mới.

**Kết quả kỳ vọng:** LC-02 thất bại,H=0,P giữ 200.000; không tái dùng ID; cho lần mới hợp lệ.

**Bằng chứng cần thu:** ID nghĩa vụ/lần chi/tham chiếu, N/P/H, thực chi/đối chiếu, sự việc và trạng thái trước–sau.

## TC-40.03 — Kết quả chưa rõ

**Nguồn:** US-40 · AC-40.03 · UC-40 · FR-41, FR-44 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** N=300.000,P=0,H=200.000, chứng từ chưa rõ.

**Bước thực hiện:**

1. Ghi chưa rõ.
2. thử chi khác và đóng nghĩa vụ.

**Kết quả kỳ vọng:** P=0,H=200.000, chờ đối soát; không tạo chi mới/đóng dù còn số chưa giữ.

**Bằng chứng cần thu:** ID nghĩa vụ/lần chi/tham chiếu, N/P/H, thực chi/đối chiếu, sự việc và trạng thái trước–sau.

## TC-40.04 — P thiếu một đồng hoặc còn sai lệch

**Nguồn:** US-40 · AC-40.04 · UC-40 · FR-44 · Biên · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Ba fixture N=300.000: A P=299.999,H=0; B P=300.000,H=0 có sai lệch mở; C P=300.000,H=0 sạch, bàn giao đủ.

**Bước thực hiện:**

1. Kiểm tra đóng nghĩa vụ và nguồn từng fixture.

**Kết quả kỳ vọng:** A/B không đóng; C hoàn tất nghĩa vụ và nguồn đúng một lần; không tạo lần chi bổ sung khi đủ.

**Bằng chứng cần thu:** ID nghĩa vụ/lần chi/tham chiếu, N/P/H, thực chi/đối chiếu, sự việc và trạng thái trước–sau.

## TC-41.01 — Bổ sung chứng từ đúng

**Nguồn:** US-41 · AC-41.01 · UC-41 · FR-42, FR-41, FR-04 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** LC-01 chưa rõ H=200.000,P=0, N=300.000.

**Bước thực hiện:**

1. KT-A bổ sung chứng từ đã chi đúng 200.000.
2. nộp lại cùng tham chiếu.

**Kết quả kỳ vọng:** P=200.000,H=0; lần chi thành công và có audit; không cộng trùng.

**Bằng chứng cần thu:** ID nghĩa vụ/lần chi/tham chiếu, N/P/H, thực chi/đối chiếu, sự việc và trạng thái trước–sau.

## TC-41.02 — Chưa đủ hoặc xác minh chưa chi

**Nguồn:** US-41 · AC-41.02 · UC-41 · FR-42 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** LC-01 chưa rõ; lần đầu chỉ có ảnh chưa xác minh, lần sau căn cứ chắc chắn chưa chi.

**Bước thực hiện:**

1. Đối soát lần đầu.
2. thử tạo chi mới.
3. bổ sung căn cứ chắc chắn chưa chi.

**Kết quả kỳ vọng:** Lần đầu giữ H, chặn chi; sau căn cứ chắc chắn H=0,P=0, có thể khởi tạo ID mới.

**Bằng chứng cần thu:** ID nghĩa vụ/lần chi/tham chiếu, N/P/H, thực chi/đối chiếu, sự việc và trạng thái trước–sau.

## TC-41.03 — Bổ sung chứng từ đóng đúng nguồn khi đủ

**Nguồn:** US-41 · AC-41.03 · UC-41 · FR-44 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** NVH mẫu N=300.000, P=200.000, H=100.000; lần chi cuối chưa rõ, hồ sơ đổi/trả đã chấp nhận và bàn giao đủ.

**Bước thực hiện:**

1. KT xác minh chứng từ thực chi đúng 100.000, tham chiếu duy nhất.
2. thử ghi lại cùng chứng từ.

**Kết quả kỳ vọng:** P=300.000, H=0, không sai lệch/chưa rõ; nghĩa vụ đã hoàn đủ và nguồn chuyển hoàn tất đúng một lần. Ghi lại chứng từ bị chặn, không cộng trùng hoặc ghi lại kho.

**Bằng chứng cần thu:** ID nghĩa vụ/lần chi/tham chiếu, N/P/H, thực chi/đối chiếu, sự việc và trạng thái trước–sau.

## TC-42.01 — Chi sai số thực tế

**Nguồn:** US-42 · AC-42.01 · UC-42 · FR-43, FR-46, FR-04 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** NVH-01 N=300.000,P=0,H=200.000; chứng từ thực chi 210.000 sai số.

**Bước thực hiện:**

1. KT-A xác minh và mở sự việc.
2. QL-A xem dòng tiền kỳ.

**Kết quả kỳ vọng:** Ghi thực chi 210.000 với bằng chứng, P=0 chưa đối chiếu hợp lệ,H giữ; sự việc có nguồn/người; báo cáo chi 210.000 riêng.

**Bằng chứng cần thu:** ID nghĩa vụ/lần chi/tham chiếu, N/P/H, thực chi/đối chiếu, sự việc và trạng thái trước–sau.

## TC-42.02 — Chặn chi/đóng khi sai lệch

**Nguồn:** US-42 · AC-42.02 · UC-42 · FR-43, FR-44 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** NVH-01 có sai lệch mở, hoặc fixture P=N nhưng vẫn có lệch.

**Bước thực hiện:**

1. Thử tạo chi mới, thử đóng.
2. ghi hướng xử lý ngoài MVP không có bằng chứng hợp lệ.

**Kết quả kỳ vọng:** Chặn chi và đóng; không tự tăng P hoặc thu hồi tiền; chỉ mở lại khi có căn cứ giải quyết và đối soát hợp lệ.

**Bằng chứng cần thu:** ID nghĩa vụ/lần chi/tham chiếu, N/P/H, thực chi/đối chiếu, sự việc và trạng thái trước–sau.

## TC-42.03 — Giải quyết có căn cứ

**Nguồn:** US-42 · AC-42.03 · UC-42 · FR-43, FR-44, FR-46 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** NVH-01 N=300.000,H=200.000; sự việc sai số đã được xử lý ngoài MVP có bằng chứng xác nhận 200.000 là khoản đối chiếu hợp lệ của NVH-01 và phần sai lệch còn lại đã được giải quyết có căn cứ.

**Bước thực hiện:**

1. KT-A ghi đối chiếu hợp lệ 200.000.
2. QL-A rà sự việc.
3. xem nghĩa vụ.

**Kết quả kỳ vọng:** P=200.000,H=0, còn 100.000 nếu không còn chặn; thực chi lịch sử không bị chỉnh sửa; lưu căn cứ, trạng thái và người.

**Bằng chứng cần thu:** ID nghĩa vụ/lần chi/tham chiếu, N/P/H, thực chi/đối chiếu, sự việc và trạng thái trước–sau.
