# Dữ liệu và điều kiện kiểm thử

Dữ liệu dưới đây là fixture logic, không phải bản sao cơ sở dữ liệu đã vận hành. Không có thông tin cá nhân/chứng từ ngân hàng thật. Dùng các ID giả để tái tạo kịch bản; khi có MVP, QA sẽ tạo script seed theo schema vật lý và lưu phiên bản. Dữ liệu cụ thể ở **Given/Điều kiện** của mỗi TC và phần chuẩn bị UAT luôn ưu tiên so với ví dụ chung. Nếu một ID lặp giữa các test, đó là fixture độc lập, không phải dùng chung bản ghi còn dở từ test trước.

## 1. Danh tính, ca và quyền (giả lập)

| ID | Vai trò | Phạm vi tiêu biểu |
|---|---|---|
| TN-A, TN-B | Thu ngân | Ca C01/phần việc được giao; TN-B có thể là ngoài ca hoặc ngừng hoạt động theo case |
| DT-A, DT-B | Đổi trả | Tiếp nhận/đổi trả; không duyệt hoặc chi |
| KHO-A | Kho | Kiểm, giao nhận, sổ và phiếu kho theo phân công |
| QL-A | Quản lý | Duyệt độc lập, không phải người gửi |
| KT-A, KT-B | Kế toán | Xác minh/đối soát tiền và chi; không sửa giá/kho |
| QT-A | Quản trị viên | Tài khoản/quyền kỹ thuật; không mặc định quyền nghiệp vụ |
| NV-A / DT-A kiêm QL | Nhiều vai trò | Chỉ fixture kiểm quyền/tự duyệt, không tăng quyền vượt kiểm soát |
| C01, C02 | Ca hiện tại / ca tiếp | Phân công rõ người, việc mở có căn cứ |

Mật khẩu demo do môi trường test cung cấp qua kênh bảo mật; repo không chứa mật khẩu thật, token hay thông tin tài khoản thật. Tất cả ID, tên và liên hệ thử là dữ liệu giả; khách lẻ không cần hồ sơ/đăng ký.

## 2. Danh mục và tiền

| SKU | Tên giả lập | Giá ròng tham chiếu (VND) | Trạng thái |
|---|---|---:|---|
| ST-A | Sổ tay | 100.000 | Đang bán, trừ fixture ngừng |
| BN-B | Bình nước | 120.000 | Đang bán |
| BN-80 | Bình mẫu 80 | 80.000 | Đang bán |
| BN-120 | Bình mẫu 120 | 120.000 | Đang bán |
| ZERO | Hàng khuyến mãi mẫu | 0 | Đang bán, giá 0 hợp lệ theo cấu hình |
| ST-X | Sản phẩm ngừng | Theo hóa đơn cũ | Ngừng bán |
| ST-NEW | SKU tạo thử | Theo case | Chưa tồn tại trước case tạo |

Tiền nguyên đồng VND. Tiền mặt ròng = nhận − thối; chứng từ chuyển khoản giả lập có tham chiếu, nguồn, phương thức và mốc thực tế/xác minh. Ghi “chưa rõ” nếu không đủ căn cứ; không áp đặt số 0. K là tín dụng đổi nội bộ, không phải thực tiền.

## 3. Fixture nghiệp vụ tham chiếu

| ID tham chiếu | Dữ liệu cơ sở | Lưu ý |
|---|---|---|
| HD-N01 | Nháp/chốt 2 ST-A, giá 100.000, chưa thu | Thay đổi lượng trước thu theo case |
| HD-01 | Bán hoàn tất 2 ST-A, giá trị 200.000, 100.000/vị trí | Nếu case bắt đầu trước hoàn tất, B=5,R=2, sau B=3,R=0 |
| HD-E01 | E-01: 2 ST-A giảm dòng 20.000; 1 BN-B; D=10.001; A=289.999 | Vị trí ST-A 87.000/86.999, BN-B 116.000; kiểm chính xác đồng |
| HD-300 | Hóa đơn phải thu 300.000 | Ví dụ thu mặt 500.000 thối 200.000 |
| HD-C01/C02/C03 | Hủy chưa thu / thu chưa rõ / dự kiến 500.000 thực thu 550.000 | Mỗi nguồn độc lập; không ghi doanh số trước hoàn tất |
| YC-R01/R02 | Trả 2 ST-A, hoặc trả cần duyệt/hạn mức theo case | Q riêng B/U; phân loại hàng theo dữ liệu cụ thể |
| YC-D01 | C=100.000, S=120.000, K=100.000, T=20.000, F=0 | Phương thức gốc chuyển khoản, không đổi trước thu đúng |
| YC-D03 | Đổi rẻ hơn C=100.000, S=80.000, F=20.000; có thể sửa trước thu | Revision mới, giữ chỗ và duyệt cũ phải xử lý |
| YC-D02 | Đổi trước chấp nhận đã thu thêm, hủy theo bằng chứng thực thu | N bằng thực thu T, không phải C/F |
| NVH-01 / LC-01/02 | N=300.000, P/H thay đổi theo E-04 | Lần chi vô hiệu/đã xử lý giữ lịch sử; tham chiếu mới khi thử lại hợp lệ |
| KH-GIA01/KH-GIA02 | Khách giả có/không đủ 12 tháng không giao dịch | Liên hệ giả lập, không lấy SĐT/email người thật |
| DC-01 / NK-01/02 | Phiếu điều chỉnh hoặc nhập từ căn cứ giả | Điều chỉnh duyệt độc lập; nhập bút toán duy nhất |

Một fixture có thể mô tả điểm giữa luồng (ví dụ đã thu, đã nhận Q hoặc đã có duyệt). Seed các bản ghi, phiên bản, lịch sử và giữ tương ứng; không chỉ sửa số dư màn hình. Kiểm tra bất biến từ [Phase 06](../06-mo-hinh-he-thong/04-thiet-ke-du-lieu.md). Với TC dùng nhiều đầu vào độc lập, reset giữa các đầu vào; đối với UAT giữ trình tự và dữ liệu trong cùng kịch bản.

## 4. Ranh giới, giá trị kỳ vọng và công thức

| Hạng mục | Dữ liệu / kết quả |
|---|---|
| Hạn đổi/trả | D=13/12/2026, tiếp nhận và giao hàng kiểm tra 20/12 23:59 trong hạn; 21/12 00:00 ngoại lệ nếu cứng đạt; Asia/Ho_Chi_Minh. |
| Ngưỡng phê duyệt | F>0 và X>2.000.000 hoặc ngoại lệ: duyệt độc lập. X đúng 2.000.000 chưa kích hoạt theo tiền; F=0 không kích hoạt chỉ vì X. |
| Phân bổ | E-01, tổng A=289.999; ST-A 87.000/86.999; BN-B 116.000. |
| Giá trị đổi | C=100.000, S=80.000 → K=80.000,T=0,F=20.000; S=120.000 → K=100.000,T=20.000,F=0; S=100.000 → K=100.000,T=F=0. |
| Tồn | B=5,R=2,U=1,Q=2 → khả dụng B−R=3. B−R/U không âm, Q không thuộc tồn cửa hàng. |
| Hoàn | N=300.000,P=200.000,H=0 → còn 100.000; nếu H=100.000 chưa rõ không được chi mới. P=N chỉ đủ khi không lệch/chưa rõ. |
| Báo cáo | E-06: 01/12 bán 300.000, 03/12 C=100.000, 05/12 chi 100.000 → thuần toàn kỳ 200.000; ngày 03 thuần -100.000, 05 thuần 0. |

Các mốc ngày chỉ là ngày thử được cố định, không phụ thuộc ngày chạy thực. Đối với dữ liệu NFR cần tạo bộ tổng hợp 5.000 SKU / 20.000 hóa đơn / 3.000 yêu cầu, 10 nhân viên đồng thời và lưu cấu hình. Phase 07 chưa tạo seed vật lý 28.000+ bản ghi vì chưa có backend/schema chính thức.

## 5. Reset và bằng chứng

1. Ghi build/commit, môi trường, ca, tài khoản vai trò giả và fixture ID mới.
2. Reset về snapshot trước case; thiết lập đầy đủ liên kết, lượng/giá trị giữ, nhật ký và bằng chứng giả theo điều kiện.
3. Ghi giá trị trước/sau cùng ID nguồn; chụp màn hình/log đã che thông tin nhạy cảm, xác minh sổ độc lập nếu có backend.
4. Khi kiểm cạnh tranh dùng barrier hoặc công cụ đồng thời; không mô phỏng bằng nhấn lần lượt rồi gọi là test đồng thời.
5. Sau case khôi phục fixture, không tự tạo nghiệp vụ ngoài scope, ghi lỗi chứ không sửa trực tiếp dữ liệu để đạt kỳ vọng.

Nguồn [ví dụ E-01–07](../02-yeu-cau-nghiep-vu/04-tinh-toan-va-doi-soat.md), [Decision Tables](../02-yeu-cau-nghiep-vu/03-bang-quyet-dinh.md), [NFR](../04-dac-ta-yeu-cau/03-yeu-cau-phi-chuc-nang.md).
