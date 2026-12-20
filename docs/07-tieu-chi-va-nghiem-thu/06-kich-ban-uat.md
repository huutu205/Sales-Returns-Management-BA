# UAT Scenario — Kịch bản nghiệm thu nghiệp vụ

15 kịch bản giả lập xuyên vai trò. Mỗi kịch bản có nhiều bước xác nhận; vai trò phụ trách là đề xuất, chưa có stakeholder ký. AC liên quan là ánh xạ nghiệp vụ (dữ liệu có thể khác fixture TC), không thay cho chạy TC riêng. Không suy ra tất cả test đã chạy từ một UAT.

[Kế hoạch UAT](04-uat.md) · [Mẫu kết quả](templates/uat-results.csv)

## UAT-01 — Tài khoản và quyền nội bộ

**Người nghiệm thu dự kiến:** QL + QT · **Vai trò:** QL-A, QT-A, TN-A/TN-B, KT-A · **Trạng thái:** Chưa chạy.

**Chuẩn bị / dữ liệu:** Ca C01 có TN-A hoạt động; TN-B cần quyền TN có căn cứ YC-Q01; LC-001 chỉ KT. Không tài khoản khách.

| Bước | Thao tác | Kết quả kỳ vọng | AC liên quan |
|---:|---|---|---|
| 1 | QL xác nhận YC-Q01; QT gán đúng vai trò TN cho TN-B; thử gán KT không có căn cứ. | Quyền đúng phạm vi, căn cứ và audit đầy đủ; QT không tự cấp KT. | AC-03.01, AC-04.01, AC-04.02 |
| 2 | TN-B đăng nhập hợp lệ; thử xem/xác minh LC-001, rồi đăng xuất và dùng phiên cũ. | Menu theo quyền, truy cập chi bị chặn; phiên cũ vô hiệu. | AC-01.01, AC-01.03, AC-02.01 |
| 3 | QT theo quyết định ngừng TN-B đang có phiên; QL đọc log thay đổi, thử sửa log theo quyền vận hành. | Yêu cầu kế tiếp bị chặn; chứng từ cũ giữ danh tính, log không sửa được. | AC-04.03, AC-05.02 |

**Bằng chứng cần thu:** ID chứng từ hoặc ảnh màn hình, số dư trước–sau/kết quả thực tế cho từng bước; ghi vai trò, phiên bản, thời điểm, lỗi và người review. Không có bằng chứng thực thi ở phiên bản tài liệu này.

## UAT-02 — Danh mục, giá và khách tùy chọn

**Người nghiệm thu dự kiến:** QL · **Vai trò:** QL-A, TN-A, DT-A, KHO-A · **Trạng thái:** Chưa chạy.

**Chuẩn bị / dữ liệu:** ST-A giá 100.000, có hóa đơn hoàn tất HD-01; ST-X ngừng bán; KH-GIA01 giao dịch cuối 19/12/2025; ngày rà 20/12/2026.

| Bước | Thao tác | Kết quả kỳ vọng | AC liên quan |
|---:|---|---|---|
| 1 | QL tạo ST-NEW, thử tạo mã trùng; thiết lập giá mới ST-A 110.000 hiệu lực 21/12; chốt thử trước/sau hiệu lực; sau đó ngừng ST-A. | Không trùng, giá đúng hiệu lực, hóa đơn cũ không đổi; sau khi ngừng ST-A không bán mới nhưng lịch sử tồn tại. | AC-06.01, AC-06.02, AC-07.01 |
| 2 | Tra SKU đang bán theo mã/tên; thử chọn hàng ngừng bán. | Giá và khả dụng đúng quyền; SKU ngừng bán không chọn. | AC-08.01, AC-08.02 |
| 3 | TN lập hóa đơn khách lẻ; DT cập nhật hồ sơ đã có đồng ý; QL rà 12 tháng và ẩn liên hệ KH-GIA01; KHO thử xem liên hệ. | Không bắt buộc hồ sơ; ID liên kết giữ nguyên, liên hệ ẩn đúng và không lộ ngoài quyền. | AC-14.01, AC-14.02, AC-15.01 |

**Bằng chứng cần thu:** ID chứng từ hoặc ảnh màn hình, số dư trước–sau/kết quả thực tế cho từng bước; ghi vai trò, phiên bản, thời điểm, lỗi và người review. Không có bằng chứng thực thi ở phiên bản tài liệu này.

## UAT-03 — Nhập và điều chỉnh tồn có phê duyệt

**Người nghiệm thu dự kiến:** KHO + QL · **Vai trò:** KHO-A, QL-A, TN-A · **Trạng thái:** Chưa chạy.

**Chuẩn bị / dữ liệu:** ST-A B=5,R=0,U=1, Q=0; căn cứ NK-01/02, kiểm kê DC-01.

| Bước | Thao tác | Kết quả kỳ vọng | AC liên quan |
|---:|---|---|---|
| 1 | Kho ghi nhập 3 bán được, 2 lỗi; gửi lặp NK-01; tra tồn và sổ. | B=8,U=3,R=0,Q=0; chỉ hai bút toán, khả dụng 8; TN chỉ xem khả dụng. | AC-10.01, AC-10.02, AC-09.01, AC-09.02 |
| 2 | Kho đề nghị giảm B=2 với chứng từ, QL độc lập duyệt revision 1. | B vẫn 8; phiếu đã duyệt, lý do và người/phiên bản đúng. | AC-11.01, AC-12.01 |
| 3 | Kho thực hiện giảm 2 và gửi lặp. Sau đó dùng fixture riêng B=5,R=4, giảm 2 đã duyệt. | Luồng chính B=6,U=3, một bút toán điều chỉnh; fixture bị chặn vì B mới<R. | AC-13.01, AC-13.02 |

**Bằng chứng cần thu:** ID chứng từ hoặc ảnh màn hình, số dư trước–sau/kết quả thực tế cho từng bước; ghi vai trò, phiên bản, thời điểm, lỗi và người review. Không có bằng chứng thực thi ở phiên bản tài liệu này.

## UAT-04 — Bán hàng tại quầy và bàn giao

**Người nghiệm thu dự kiến:** TN · **Vai trò:** TN-A, KHO-A · **Trạng thái:** Chưa chạy.

**Chuẩn bị / dữ liệu:** ST-A 100.000 B=5,R=0; khách lẻ, tiền mặt, ca C01; không giảm.

| Bước | Thao tác | Kết quả kỳ vọng | AC liên quan |
|---:|---|---|---|
| 1 | TN lập nháp 2 ST-A (200.000), chốt giá và giữ 2; khách đưa 300.000 thối 100.000. | Nháp không ghi doanh số; chốt B=5,R=2; thu ròng 200.000 xác minh đúng. | AC-16.01, AC-17.05, AC-18.01 |
| 2 | TN hoàn tất; gửi lặp cùng khóa; tra hóa đơn. | B=3,R=0, A=200.000, phân bổ 100.000 mỗi đơn vị, một doanh số và một hiệu lực; hóa đơn bất biến. | AC-19.01, AC-20.02 |
| 3 | Kho ghi xác nhận giao 2 ST-A, TN xem trạng thái. | Giao nhận độc lập đúng lượng, không xuất kho lần hai. | AC-34.01 |

**Bằng chứng cần thu:** ID chứng từ hoặc ảnh màn hình, số dư trước–sau/kết quả thực tế cho từng bước; ghi vai trò, phiên bản, thời điểm, lỗi và người review. Không có bằng chứng thực thi ở phiên bản tài liệu này.

## UAT-05 — Phân bổ giảm giá và trả từng đơn vị

**Người nghiệm thu dự kiến:** DT + TN · **Vai trò:** TN-A, DT-A, KHO-A, KT-A · **Trạng thái:** Chưa chạy.

**Chuẩn bị / dữ liệu:** E-01: 2 ST-A ×100.000, giảm dòng 20.000; BN-B ×120.000; D=10.001; có tồn, khách lẻ; các lần trả hợp chính sách.

| Bước | Thao tác | Kết quả kỳ vọng | AC liên quan |
|---:|---|---|---|
| 1 | TN chốt, thu đúng 289.999, hoàn tất và giao đủ. | D dòng 6.001/4.000; A dòng 173.999/116.000; vị trí ST-A 87.000/86.999. | AC-17.01, AC-19.01 |
| 2 | DT tiếp nhận trả ST-A vị trí 1, kho kiểm đạt; gửi, chấp nhận; lập trả ST-A còn lại; thử yêu cầu thứ ba. | C lần 1=87.000, lần 2=86.999; vị trí đã tiêu thụ/giữ không thể trả thêm. | AC-23.01, AC-24.01, AC-28.01, AC-31.01 |
| 3 | Từ chối/hủy yêu cầu đang giữ vị trí 2 trước chấp nhận, chắc chắn chưa thu; kho trả khách; khách mang hàng lại, kho nhận/kiểm hợp lệ, DT gửi lại vị trí 2 và chấp nhận. | Vị trí được giải phóng đúng; Q giảm sau giao thực tế; tổng C hai lượt ST-A=173.999, không vượt A gốc. | AC-29.01, AC-34.02, AC-28.01 |

**Bằng chứng cần thu:** ID chứng từ hoặc ảnh màn hình, số dư trước–sau/kết quả thực tế cho từng bước; ghi vai trò, phiên bản, thời điểm, lỗi và người review. Không có bằng chứng thực thi ở phiên bản tài liệu này.

## UAT-06 — Đổi/trả ngoài hạn và phê duyệt lũy kế

**Người nghiệm thu dự kiến:** QL + DT · **Vai trò:** DT-A, KHO-A, QL-A, DT-A kiêm QL · **Trạng thái:** Chưa chạy.

**Chuẩn bị / dữ liệu:** HD nguồn hoàn tất 13/12/2026. Fixture biên nhận 20/12 23:59 và 21/12 00:00; fixture lũy kế cùng HD có F 1.500.000 và 600.000; hàng đúng nguồn.

| Bước | Thao tác | Kết quả kỳ vọng | AC liên quan |
|---:|---|---|---|
| 1 | Gửi hai fixture thời hạn với dữ liệu kho đủ. | 20/12 trong hạn; 21/12 cần QL ngoại lệ; SKU sai nguồn không thể duyệt. | AC-26.01, AC-23.02, AC-36.02 |
| 2 | Gửi A F=1,5 triệu, B F=600 nghìn; DT kiêm QL thử tự duyệt. | X=2,1 triệu; cả A/B còn mở phải đánh giá lại; cấm tự duyệt. | AC-36.01, AC-36.02, AC-28.03 |
| 3 | QL độc lập duyệt bản 1 và tra log; DT sửa SKU thay thế ở fixture đổi chưa thu, xác nhận lại; thử dùng duyệt cũ. | Ghi audit đúng phiên bản; giữ cũ được thay nhất quán; duyệt cũ mất hiệu lực, phải đánh giá lại. | AC-36.03, AC-27.01, AC-05.01 |

**Bằng chứng cần thu:** ID chứng từ hoặc ảnh màn hình, số dư trước–sau/kết quả thực tế cho từng bước; ghi vai trò, phiên bản, thời điểm, lỗi và người review. Không có bằng chứng thực thi ở phiên bản tài liệu này.

## UAT-07 — Trả hàng: phân loại hàng và nghĩa vụ

**Người nghiệm thu dự kiến:** DT + KHO · **Vai trò:** DT-A, KHO-A, KT-A · **Trạng thái:** Chưa chạy.

**Chuẩn bị / dữ liệu:** HD-01 hoàn tất 2 ST-A, tổng C=200.000; B=3,R=0,U=0; Q=0, 1 hàng đạt và 1 lỗi; đủ duyệt nếu cần.

| Bước | Thao tác | Kết quả kỳ vọng | AC liên quan |
|---:|---|---|---|
| 1 | DT lập yêu cầu trả từ HD-01; kho nhận 2, phân loại, gửi lặp nhận. | Q=2,B=3,U=0; 2 đơn vị đúng nguồn, không lặp. | AC-23.01, AC-24.01 |
| 2 | DT gửi giữ vị trí và chấp nhận trả; gửi lặp cùng khóa. | Q=0,B=4,U=1, quyền tiêu thụ; C=200.000; một nghĩa vụ N=200.000; P=H=0. | AC-31.01, AC-33.01, AC-26.03 |
| 3 | DT lọc hồ sơ chờ hoàn; KT tra nghĩa vụ, thử đóng khi P=0. | Trạng thái hàng và tiền độc lập, không đóng; thất bại chi không đảo kho. | AC-31.03, AC-35.01, AC-38.01 |

**Bằng chứng cần thu:** ID chứng từ hoặc ảnh màn hình, số dư trước–sau/kết quả thực tế cho từng bước; ghi vai trò, phiên bản, thời điểm, lỗi và người review. Không có bằng chứng thực thi ở phiên bản tài liệu này.

## UAT-08 — Đổi hàng đắt hơn và bàn giao

**Người nghiệm thu dự kiến:** DT + TN · **Vai trò:** DT-A, TN-A, KHO-A · **Trạng thái:** Chưa chạy.

**Chuẩn bị / dữ liệu:** HD hoàn tất 1 ST-A C=100.000, phương thức chuyển khoản; BN-120 có B=1,R=0, giá 120.000; hàng đúng chính sách.

| Bước | Thao tác | Kết quả kỳ vọng | AC liên quan |
|---:|---|---|---|
| 1 | DT tiếp nhận, kho kiểm, chọn BN-120, gửi yêu cầu. | K=100.000,T=20.000,F=0; giữ quyền và thay thế 1 lần. | AC-26.03, AC-28.02 |
| 2 | Thử chấp nhận khi T chưa xác minh; TN thu T=20.000 theo chuyển khoản, xác minh chứng từ. | Trước thu đúng không đổi; sau xác minh không thu lặp, sẵn sàng kiểm tra cuối. | AC-32.03, AC-30.01, AC-30.02 |
| 3 | DT chấp nhận, xem hóa đơn đổi, KHO giao BN-120; DT thông báo. | Hóa đơn đổi 120.000, thực thu mới 20.000, K không là tiền, C=100.000, BN B=0,R=0, không N; giao độc lập. | AC-32.01, AC-34.01 |

**Bằng chứng cần thu:** ID chứng từ hoặc ảnh màn hình, số dư trước–sau/kết quả thực tế cho từng bước; ghi vai trò, phiên bản, thời điểm, lỗi và người review. Không có bằng chứng thực thi ở phiên bản tài liệu này.

## UAT-09 — Đổi rẻ hơn rồi trả hàng thay thế

**Người nghiệm thu dự kiến:** DT + KT · **Vai trò:** DT-A, KHO-A, KT-A · **Trạng thái:** Chưa chạy.

**Chuẩn bị / dữ liệu:** E-03: HD nguồn A=100.000 đã thu đúng; B thay thế giá 80.000 đủ tồn; nguồn và hàng hợp lệ.

| Bước | Thao tác | Kết quả kỳ vọng | AC liên quan |
|---:|---|---|---|
| 1 | DT chọn đổi B, gửi, chấp nhận và kho giao B. | C=100.000,S=80.000,K=80.000,T=0,F=20.000; hóa đơn mới 80.000; N=20.000. | AC-25.01, AC-30.03, AC-32.02 |
| 2 | Sau khi bàn giao B đủ điều kiện, KT chuẩn bị và xác minh chi 20.000 theo gốc; khách sau đó trả B hợp lệ trên hóa đơn đổi, kho nhận/kiểm, DT gửi và chấp nhận trả. | Hoàn đủ 20.000; C mới=80.000, tạo N mới 80.000 theo nguồn mới; không hồi sinh quyền A. | AC-39.01, AC-40.01, AC-32.02, AC-31.01 |
| 3 | Kho xác nhận giao nhận đủ theo nguồn trả B; KT chuẩn bị, xác minh hoàn 80.000; kiểm tra nguồn A và báo cáo kỳ. | Tổng thực thu/chi đều 100.000, doanh số/C đều 180.000, thuần 0; A không trả lại lần hai. | AC-43.02, AC-44.03, AC-34.03 |

**Bằng chứng cần thu:** ID chứng từ hoặc ảnh màn hình, số dư trước–sau/kết quả thực tế cho từng bước; ghi vai trò, phiên bản, thời điểm, lỗi và người review. Không có bằng chứng thực thi ở phiên bản tài liệu này.

## UAT-10 — Hủy trước hoàn tất có hoặc không có thu

**Người nghiệm thu dự kiến:** TN + QL + KT · **Vai trò:** TN-A, DT-A, KT-A, QL-A, KHO-A · **Trạng thái:** Chưa chạy.

**Chuẩn bị / dữ liệu:** Fixture A HD chưa thu giữ 2; B HD dự kiến 500.000 thực thu 550.000; C đổi chưa chấp nhận đã thu T=20.000, C=100.000; bàn giao phù hợp.

| Bước | Thao tác | Kết quả kỳ vọng | AC liên quan |
|---:|---|---|---|
| 1 | Hủy A đã xác minh chưa thu; B đang chưa rõ thử hủy rồi KT xác minh thực thu lệch 550.000. | A giải phóng giữ, không N; B chưa rõ không đóng/thu lại, sau xác minh không sửa giá. | AC-21.01, AC-21.02, AC-22.03 |
| 2 | TN/DT xác nhận không tiếp tục B/C; QL độc lập duyệt hoàn từng nguồn; kho xác nhận trả/không giao theo nguồn. | N B=550.000, N C=20.000, đúng phương thức; không phát sinh doanh số/C, giữ giải phóng; chưa đủ hoàn chưa đóng. | AC-21.03, AC-29.03, AC-37.01 |
| 3 | KT xác minh đủ hai nghĩa vụ; kiểm tra bàn giao; DT/TN xem trạng thái. | P=N, sạch và đủ bàn giao thì mỗi nguồn đã hủy; không tạo trùng N, không hoàn C/K. | AC-40.04, AC-34.03, AC-44.01 |

**Bằng chứng cần thu:** ID chứng từ hoặc ảnh màn hình, số dư trước–sau/kết quả thực tế cho từng bước; ghi vai trò, phiên bản, thời điểm, lỗi và người review. Không có bằng chứng thực thi ở phiên bản tài liệu này.

## UAT-11 — Hoàn từng phần, chặn chi chưa rõ

**Người nghiệm thu dự kiến:** KT · **Vai trò:** KT-A, KT-B, QL-A · **Trạng thái:** Chưa chạy.

**Chuẩn bị / dữ liệu:** E-04: N=300.000, P=H=0, nguồn bàn giao đủ, phương thức hợp lệ; có chứng từ giả.

| Bước | Thao tác | Kết quả kỳ vọng | AC liên quan |
|---:|---|---|---|
| 1 | KT chuẩn bị 200.000, kết quả chưa rõ; KT-B thử chi 100.000. | H=200.000,P=0, còn phải hoàn 300.000; chi mới bị chặn dù còn 100.000 chưa giữ. | AC-39.03, AC-40.03, AC-38.02 |
| 2 | KT đối soát chi 200.000 đúng, gửi lại bằng chứng; thử chuẩn bị 150.000. | P=200.000,H=0; không cộng trùng; 150.000 bị chặn. | AC-41.01, AC-39.02 |
| 3 | Chuẩn bị 100.000, chắc chắn chưa chi; dùng ID mới chi 100.000 đúng; tra trạng thái. | Thất bại giải phóng H, không tăng P; ID mới thành công, P=N=300.000,H=0; đủ sạch thì hoàn tất. | AC-40.02, AC-40.01, AC-40.04 |

**Bằng chứng cần thu:** ID chứng từ hoặc ảnh màn hình, số dư trước–sau/kết quả thực tế cho từng bước; ghi vai trò, phiên bản, thời điểm, lỗi và người review. Không có bằng chứng thực thi ở phiên bản tài liệu này.

## UAT-12 — Sai lệch thực chi và đối soát

**Người nghiệm thu dự kiến:** KT + QL · **Vai trò:** KT-A, QL-A · **Trạng thái:** Chưa chạy.

**Chuẩn bị / dữ liệu:** N=300.000,P=0,H=200.000; bằng chứng thực chi 210.000 sai số, có ID nguồn và ngày thực chuyển.

| Bước | Thao tác | Kết quả kỳ vọng | AC liên quan |
|---:|---|---|---|
| 1 | KT xác minh thực chi sai số; mở sự việc, QL xem báo cáo. | Thực chi 210.000, P chưa tăng, H còn giữ, khoản lệch hiển thị riêng. | AC-42.01, AC-44.03 |
| 2 | Thử tạo lần chi khác và đóng nghĩa vụ; nhập hướng xử lý không có chứng từ giải quyết. | Bị chặn; không chỉnh chứng từ/thu hồi tự động. | AC-42.02 |
| 3 | Có căn cứ xác nhận 200.000 hợp lệ, phần lệch có xử lý được xác nhận và sự việc đã giải quyết; KT ghi đối chiếu. | P=200.000,H=0, thực chi lịch sử giữ 210.000; còn 100.000 nếu không còn chặn. | AC-42.03 |

**Bằng chứng cần thu:** ID chứng từ hoặc ảnh màn hình, số dư trước–sau/kết quả thực tế cho từng bước; ghi vai trò, phiên bản, thời điểm, lỗi và người review. Không có bằng chứng thực thi ở phiên bản tài liệu này.

## UAT-13 — Báo cáo theo kỳ và bằng chứng đến muộn

**Người nghiệm thu dự kiến:** QL + KT · **Vai trò:** QL-A, KT-A · **Trạng thái:** Chưa chạy.

**Chuẩn bị / dữ liệu:** E-06: 01/12 bán/thu 300.000, 03/12 chấp nhận C=100.000, 05/12 thực chi 100.000 nhưng xác minh 07/12.

| Bước | Thao tác | Kết quả kỳ vọng | AC liên quan |
|---:|---|---|---|
| 1 | QL xem doanh số từng ngày và 01–05/12. | D01 thuần 300.000; D03 -100.000; D05 0; toàn kỳ 200.000. | AC-43.01 |
| 2 | KT lập dòng tiền ngày 05 trước và sau khi xác minh ngày 07; xem nghĩa vụ tại mốc. | Trước khi có căn cứ ghi khoản chưa rõ; sau xác minh phân chi vào 05, giữ thời điểm lập/xác minh; không cộng số dư ngày. | AC-44.02, AC-44.01 |
| 3 | QL mở nguồn doanh số, C, dòng tiền; lọc tồn và YC mở trong fixture B=5,R=2,U=1,Q=2. | C không bị trừ hai lần, tiền không cộng K; tồn khả dụng 3, Q riêng, tuổi yêu cầu đúng. | AC-43.02, AC-44.03, AC-45.01 |

**Bằng chứng cần thu:** ID chứng từ hoặc ảnh màn hình, số dư trước–sau/kết quả thực tế cho từng bước; ghi vai trò, phiên bản, thời điểm, lỗi và người review. Không có bằng chứng thực thi ở phiên bản tài liệu này.

## UAT-14 — Đối soát cuối ca và việc mở

**Người nghiệm thu dự kiến:** QL + KT · **Vai trò:** TN-A, DT-A, KHO-A, KT-A, QL-A · **Trạng thái:** Chưa chạy.

**Chuẩn bị / dữ liệu:** Ca C01 có HD-C02 thu chưa rõ R=2, LC-01 chưa rõ H=200.000, LC khác lệch; kiểm kê B=5,R=4; nhận ca C02.

| Bước | Thao tác | Kết quả kỳ vọng | AC liên quan |
|---:|---|---|---|
| 1 | Nhân viên rà hóa đơn, YC, giao nhận, tiền/kho theo quyền; ghi sự việc, nguồn, căn cứ, người tiếp nhận. | R và H không tự giải phóng; sự việc tiền chưa rõ/lệch phân biệt, không chi lại. | AC-46.01, AC-46.02, AC-35.02 |
| 2 | Kho đề nghị điều chỉnh có căn cứ thay chỉnh trực tiếp, quản lý rà số dư. | Không thay B/R ở bước đề nghị; dù duyệt giảm 2 vẫn bị chặn nếu B mới < R. | AC-46.03, AC-13.02 |
| 3 | QL/KT tra danh sách ca; KHO/DT mở báo cáo thuộc phần việc; chuyển ca. | Việc mở có người chịu trách nhiệm và trạng thái, báo cáo hiển thị đúng phạm vi; không tự đóng. | AC-45.02, AC-46.01 |

**Bằng chứng cần thu:** ID chứng từ hoặc ảnh màn hình, số dư trước–sau/kết quả thực tế cho từng bước; ghi vai trò, phiên bản, thời điểm, lỗi và người review. Không có bằng chứng thực thi ở phiên bản tài liệu này.

## UAT-15 — Nghiệm thu khả dụng giao diện tiếng Việt

**Người nghiệm thu dự kiến:** BA + người review đại diện · **Vai trò:** TN, DT, QL, KT (vai trò mô phỏng) · **Trạng thái:** Chưa chạy.

**Chuẩn bị / dữ liệu:** Prototype tiếng Việt có fixture mẫu và tài khoản mô phỏng; máy Chrome/Edge desktop, ghi phiên bản và kích thước; reviewer được hướng dẫn ngắn.

| Bước | Thao tác | Kết quả kỳ vọng | AC liên quan |
|---:|---|---|---|
| 1 | Thực hiện 5 nhiệm vụ bán, tìm hóa đơn, gửi trả, tìm chờ duyệt, xem nghĩa vụ; đo từng nhiệm vụ. | Ít nhất 4/5 hoàn thành ≤2 phút/nhiệm vụ; không lỗi nghiệp vụ nghiêm trọng; bước tiếp theo rõ. | — |
| 2 | Review định dạng VND/ngày, tiếng Việt có dấu; kiểm tra tương phản, bàn phím, focus, zoom 200%. | Đạt mục tiêu NFR-11/13 ở phần có thể review; trạng thái không chỉ bằng màu, bố cục trung tính. | — |
| 3 | Chạy 3 luồng bán/đổi/hoàn trên Chrome và Edge, 1280×720 và lớn hơn. | Trình bày và thao tác chính không bị che/cắt; ghi kết quả theo môi trường, không suy ra backend đạt. | — |

**Bài kiểm tra NFR liên quan:** NT-11, NT-12, NT-13, NT-14; đo theo phương pháp NT tương ứng.

**Bằng chứng cần thu:** ID chứng từ hoặc ảnh màn hình, số dư trước–sau/kết quả thực tế cho từng bước; ghi vai trò, phiên bản, thời điểm, lỗi và người review. Không có bằng chứng thực thi ở phiên bản tài liệu này.
