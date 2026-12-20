# Tài khoản, quyền và nhật ký — Functional Test Case

**Chưa chạy.** Điều kiện/dữ liệu dưới đây là fixture độc lập; reset trước mỗi case (trừ các bước nối tiếp trong chính case). Ghi thực tế vào [mẫu thực thi](../templates/test-execution.csv). Không sử dụng tiền thật.

[Danh mục test](../03-test-case.md) · [Story/AC](../stories/01-tai-khoan.md)

## TC-01.01 — Đăng nhập hợp lệ

**Nguồn:** US-01 · AC-01.01 · UC-01 · FR-01, FR-03 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Tài khoản TN-A hoạt động, có quyền bán trong ca C01; thông tin xác thực demo hợp lệ.

**Bước thực hiện:**

1. Mở trang đăng nhập.
2. nhập TN-A và mật khẩu demo hợp lệ.
3. xác nhận.

**Kết quả kỳ vọng:** Cấp phiên TN-A; menu bán/tra cứu trong phạm vi; không có quyền xác minh chi.

**Bằng chứng cần thu:** ID nhân viên/phiên, quyết định hoặc nhật ký đã che dữ liệu nhạy cảm; ảnh thông báo hoặc log quyền; trạng thái trước–sau.

## TC-01.02 — Sai hoặc khóa

**Nguồn:** US-01 · AC-01.02 · UC-01 · FR-01 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** TN-A hoạt động, TN-B đã ngừng; không có phiên.

**Bước thực hiện:**

1. Thử TN-A với mật khẩu sai.
2. thử TN-B với mật khẩu đúng.

**Kết quả kỳ vọng:** Cả hai không có phiên; thông báo tiếng Việt không lộ bí mật; không truy cập chức năng bảo vệ.

**Bằng chứng cần thu:** ID nhân viên/phiên, quyết định hoặc nhật ký đã che dữ liệu nhạy cảm; ảnh thông báo hoặc log quyền; trạng thái trước–sau.

## TC-01.03 — Truy cập trực tiếp

**Nguồn:** US-01 · AC-01.03 · UC-01 · FR-03 · Quyền · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** TN-A đã đăng nhập, lần chi LC-001 thuộc KT.

**Bước thực hiện:**

1. Mở trực tiếp ID LC-001 và thử xác minh chi.

**Kết quả kỳ vọng:** Từ chối truy cập/thao tác ngoài quyền; dữ liệu chi và P/H không đổi.

**Bằng chứng cần thu:** ID nhân viên/phiên, quyết định hoặc nhật ký đã che dữ liệu nhạy cảm; ảnh thông báo hoặc log quyền; trạng thái trước–sau.

## TC-02.01 — Thu hồi phiên

**Nguồn:** US-02 · AC-02.01 · UC-02 · FR-01 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** TN-A có phiên hợp lệ đang xem hóa đơn.

**Bước thực hiện:**

1. Đăng xuất.
2. dùng lại phiên cũ để tải hóa đơn.

**Kết quả kỳ vọng:** Phiên bị thu hồi; yêu cầu bảo vệ bị chặn và yêu cầu đăng nhập lại.

**Bằng chứng cần thu:** ID nhân viên/phiên, quyết định hoặc nhật ký đã che dữ liệu nhạy cảm; ảnh thông báo hoặc log quyền; trạng thái trước–sau.

## TC-02.02 — Quay lại màn hình cũ

**Nguồn:** US-02 · AC-02.02 · UC-02 · FR-01, FR-03 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Đã đăng xuất khỏi ca, trình duyệt còn màn hình trước đó.

**Bước thực hiện:**

1. Quay lại trang và thử lưu hóa đơn nháp.
2. tải lại.

**Kết quả kỳ vọng:** Không ghi nháp, không đọc thêm dữ liệu bảo vệ bằng phiên cũ.

**Bằng chứng cần thu:** ID nhân viên/phiên, quyết định hoặc nhật ký đã che dữ liệu nhạy cảm; ảnh thông báo hoặc log quyền; trạng thái trước–sau.

## TC-03.01 — Xác nhận cấp quyền

**Nguồn:** US-03 · AC-03.01 · UC-03 · FR-02, FR-04 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Hồ sơ nhân viên TN-B hoạt động; đề nghị quyền TN cho ca C01, căn cứ YC-Q01.

**Bước thực hiện:**

1. QL-A kiểm tra căn cứ.
2. xác nhận quyền TN cho TN-B.

**Kết quả kỳ vọng:** Lưu quyết định đúng nhân viên/vai trò/phạm vi, QL-A, giờ và căn cứ; chưa tự gán quyền kỹ thuật.

**Bằng chứng cần thu:** ID nhân viên/phiên, quyết định hoặc nhật ký đã che dữ liệu nhạy cảm; ảnh thông báo hoặc log quyền; trạng thái trước–sau.

## TC-03.02 — Thiếu căn cứ hoặc sai thẩm quyền

**Nguồn:** US-03 · AC-03.02 · UC-03 · FR-02, FR-03 · Quyền · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-Q02 đề nghị cấp KT cho TN-B nhưng thiếu căn cứ nghiệp vụ; QT-A không có quyền xác nhận QL.

**Bước thực hiện:**

1. QL-A thử xác nhận yêu cầu thiếu căn cứ.
2. QT-A thử xác nhận thay QL.

**Kết quả kỳ vọng:** Từ chối hoặc giữ chờ bổ sung căn cứ đúng thẩm quyền; không phát sinh quyền.

**Bằng chứng cần thu:** ID nhân viên/phiên, quyết định hoặc nhật ký đã che dữ liệu nhạy cảm; ảnh thông báo hoặc log quyền; trạng thái trước–sau.

## TC-04.01 — Cấp quyền có căn cứ

**Nguồn:** US-04 · AC-04.01 · UC-04 · FR-02, FR-04 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-Q01 đã được QL độc lập xác nhận cho TN-B; QT-A không có quyền tài chính mặc định.

**Bước thực hiện:**

1. QT-A gán vai trò TN đúng YC-Q01.
2. đọc lịch sử quyền.

**Kết quả kỳ vọng:** Quyền TN có hiệu lực đúng phạm vi; lưu căn cứ, QT-A, quyền trước/sau.

**Bằng chứng cần thu:** ID nhân viên/phiên, quyết định hoặc nhật ký đã che dữ liệu nhạy cảm; ảnh thông báo hoặc log quyền; trạng thái trước–sau.

## TC-04.02 — Cấp quyền không căn cứ

**Nguồn:** US-04 · AC-04.02 · UC-04 · FR-02, FR-03 · Quyền · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** QT-A có quyền quản trị nhưng không có xác nhận cấp KT cho TN-B.

**Bước thực hiện:**

1. Thử gán KT.
2. thử trực tiếp xác minh chi bằng QT-A.

**Kết quả kỳ vọng:** Từ chối cả hai; không tạo quyền tài chính hoặc sự kiện chi.

**Bằng chứng cần thu:** ID nhân viên/phiên, quyết định hoặc nhật ký đã che dữ liệu nhạy cảm; ảnh thông báo hoặc log quyền; trạng thái trước–sau.

## TC-04.03 — Thu hồi giữa phiên

**Nguồn:** US-04 · AC-04.03 · UC-04 · FR-02, FR-04 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** TN-B đang có phiên và có hóa đơn lịch sử; có căn cứ ngừng hoạt động.

**Bước thực hiện:**

1. QT-A ngừng TN-B theo căn cứ.
2. TN-B gửi thao tác tiếp theo.

**Kết quả kỳ vọng:** Chặn thao tác; lịch sử hóa đơn vẫn liên kết TN-B; ghi lần thay đổi.

**Bằng chứng cần thu:** ID nhân viên/phiên, quyết định hoặc nhật ký đã che dữ liệu nhạy cảm; ảnh thông báo hoặc log quyền; trạng thái trước–sau.

## TC-04.04 — Thu hồi một vai trò

**Nguồn:** US-04 · AC-04.04 · UC-04 · FR-02, FR-03, FR-04 · Quyền · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** NV-A có TN và DT trong các phạm vi hợp lệ, đang đăng nhập; có quyết định thu hồi DT.

**Bước thực hiện:**

1. QT-A thu hồi DT theo căn cứ.
2. NV-A gửi truy vấn DT rồi thao tác TN còn quyền.

**Kết quả kỳ vọng:** DT bị chặn từ lần yêu cầu kế tiếp; TN còn hợp lệ theo phạm vi; lưu căn cứ và quyền trước/sau.

**Bằng chứng cần thu:** ID nhân viên/phiên, quyết định hoặc nhật ký đã che dữ liệu nhạy cảm; ảnh thông báo hoặc log quyền; trạng thái trước–sau.

## TC-05.01 — Tra quyết định

**Nguồn:** US-05 · AC-05.01 · UC-05 · FR-04 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** YC-R01 đã duyệt bởi QL-A, gửi bởi DT-A; có lịch sử trước/sau.

**Bước thực hiện:**

1. QL-A lọc ID YC-R01 và hành động duyệt.

**Kết quả kỳ vọng:** Hiện người, thời điểm, nguồn, hành động, lý do, phiên bản và trạng thái trước/sau.

**Bằng chứng cần thu:** ID nhân viên/phiên, quyết định hoặc nhật ký đã che dữ liệu nhạy cảm; ảnh thông báo hoặc log quyền; trạng thái trước–sau.

## TC-05.02 — Không sửa và không lộ

**Nguồn:** US-05 · AC-05.02 · UC-05 · FR-03, FR-04 · Quyền · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** KT-A được xem nhật ký tài chính; KHO-A không có quyền đó.

**Bước thực hiện:**

1. KT-A thử sửa/xóa log.
2. KHO-A mở ID log chi.

**Kết quả kỳ vọng:** Không thao tác nào thành công; nội dung log không đổi, không lộ chi tiết tài chính.

**Bằng chứng cần thu:** ID nhân viên/phiên, quyết định hoặc nhật ký đã che dữ liệu nhạy cảm; ảnh thông báo hoặc log quyền; trạng thái trước–sau.
