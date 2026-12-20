# Soát xét Phase 03 — Process Modeling Review

**Phiên bản 0.3.** Mô hình nghiệp vụ không thực thi, chưa có phần mềm vận hành, chưa chạy UAT hoặc đánh giá bởi doanh nghiệp thật.

## 1. Soát xét kịch bản xuyên quy trình

| Mã | Tình huống | Tuyến BPMN / kết quả cần đảm bảo | Quy tắc Phase 02 |
|---|---|---|---|
| PR-01 | Bán đủ tồn, xác minh thu đúng | TB01 → hoàn tất và kho bàn giao; xuất/giữ chỗ đúng một lần | BR-08–BR-10 |
| PR-02 | Không đủ tồn hoặc giá không hợp lệ | TB01 → chưa chốt, sửa hoặc dừng; không ghi bán | BR-03, BR-07–BR-08 |
| PR-03 | Thu chuyển khoản chưa biết kết quả | TB01 → TB02 chờ chứng từ; không thu lại; chỉ quay TB01 khi đúng/chắc chắn chưa thu | BR-09, BR-11 |
| PR-04 | Thu 550.000 thay vì 500.000, quyết định hủy | TB01 → TB02 → quản lý duyệt nghĩa vụ 550.000 → TB05; không xuất kho, hủy chỉ sau đủ | BR-12, BR-29, BR-33 |
| PR-05 | Không xác minh được hóa đơn hoặc vượt lượng | TB03 → bổ sung/từ chối; không có đường duyệt ghi đè kiểm soát cứng | BR-13, BR-16, BR-25 |
| PR-06 | Đúng ngày D+7, đủ điều kiện | TB03 → đủ điều kiện thường nếu không có ngưỡng; sang TB04 | BR-14, BR-26 |
| PR-07 | Mất chứng từ nhưng xác minh được hóa đơn / quá hạn | TB03 → quản lý độc lập, lưu lý do; chưa nhận hàng vào tồn | BR-13–BR-15, BR-25 |
| PR-08 | X vượt 2 triệu do yêu cầu đồng thời | TB03 → quản lý; TB04 đánh giá lại ngay trước chấp nhận; không được tự duyệt | BR-02, BR-26–BR-27 |
| PR-09 | Quản lý từ chối hoặc khách hủy trước chấp nhận/chưa thu | TB03/TB02 → giải phóng hạn mức giữ và trả hàng vật lý khách | BR-19, BR-28 |
| PR-10 | Đổi hàng rẻ hơn, C=100.000, S=80.000 | TB04 chấp nhận, kho nhận và xuất, nghĩa vụ 20.000 → TB05; không tính K là tiền thu | BR-22–BR-24 |
| PR-11 | Đổi cùng giá | TB04 với T=F=0 → hoàn tất sau thực hiện; không mở TB05 | BR-22–BR-23, BR-29 |
| PR-12 | Đổi đắt hơn, T=20.000 chưa thu | TB04 chờ xác minh hoặc TB02; chỉ ghi đổi khi đúng T và kiểm soát còn hợp lệ | BR-23 |
| PR-13 | Đổi bị hủy sau thu thêm, chưa chấp nhận | TB04 → TB02 → duyệt hoàn khoản đã thực thu thêm → TB05; không ghi giá trị trả C hoặc hóa đơn đổi | BR-28–BR-29 |
| PR-14 | Hàng trả hỏng được duyệt, hoàn thất bại | TB04 ghi tăng tồn không bán được và tiêu thụ hạn mức; TB05 ghi thất bại, không đảo kho | BR-20, BR-32 |
| PR-15 | N=300.000, lần chi 200.000 chưa rõ | TB05 → TB06; không khởi tạo lần chi mới; H giữ, P chưa tăng | BR-31–BR-32 |
| PR-16 | Chứng từ xác minh chi 200.000 đúng, gửi lặp | TB06 → cập nhật P đúng một lần → TB05; nếu còn 100.000 chỉ chi tối đa số còn lại | BR-31–BR-33 |
| PR-17 | Phát hiện thực chi sai số/nguồn | TB06 → quản lý và hồ sơ sai lệch còn mở; chặn chi thêm, không tự cấn trừ P | BR-32, BR-36 |
| PR-18 | Kỳ chốt có nghĩa vụ chưa hoàn và tồn giữ chỗ | TB07 → báo cáo, giữ trạng thái việc mở, không tự giải phóng/đóng; tách doanh thu và dòng tiền | BR-08, BR-35–BR-37 |

Các tuyến trên được soát xét trên sơ đồ và tài liệu, không phải kết quả thực thi. Các tình huống PR sẽ được liên kết với Use Case, User Story và UAT ở các phase sau.

## 2. Checklist cấu trúc/hiển thị

| Kiểm tra | Kết quả |
|---|---|
| Hai AS-IS và bảy TO-BE; lane, start/end, XOR và luồng tuần tự | Có 9 mô hình, kèm BPMN XML có DI và SVG |
| Không có luồng tuần tự giữa các pool khác nhau | Mỗi mô hình có một pool nội bộ; khách hàng được biểu diễn ở điểm tiếp nhận |
| Mỗi branch XOR phân kỳ có nhãn; cổng hợp nhất không có nghĩa chờ nhánh song song | Đạt kiểm tra cấu trúc mô hình |
| Mọi flow node có lane; kết nối/tham chiếu/DI hợp lệ ở mức kiểm tra cục bộ; từ start đi được tới mọi node và mỗi node có đường tới một mốc kết thúc | Đạt bộ kiểm tra tĩnh cục bộ |
| Ảnh xem trước đọc được khi mở/phóng to; không cắt phần tử hoặc chồng chữ giữa các node | Đã render, rà soát bố cục, tách mô hình hoàn tiền và đối soát để giảm đường vòng |
| Quy tắc, kịch bản và trách nhiệm bàn giao được đối chiếu | Có bảng PR, H và BRQ → BPMN; quy tắc chi tiết ở Phase 02 |
| BPMN thực thi / nhập thử bằng một modeler BPMN cụ thể / xác nhận stakeholder | Chưa. Tệp không thực thi; chỉ kiểm tra cấu trúc XML/DI và bản xem SVG trong môi trường hiện tại |

Các mốc bàn giao giữa các mô hình là kết thúc **phạm vi sơ đồ**, không phải kết thúc nghĩa vụ kinh doanh; việc mở lại dùng cùng ID và hồ sơ. Một số sơ đồ dài theo nhiều lane; mở trực tiếp SVG để zoom hoặc dùng tệp .bpmn trong modeler, không đọc nhãn nhỏ ở hình thu gọn GitHub.

## 3. Kiểm tra có thể tái lập

Từ thư mục gốc repository, chạy:

```bash
python tools/validate_bpmn.py
```

Kết quả lần chạy trước khi commit: 9 BPMN, 145 flow node, 150 sequence flow, 9 SVG. Script kiểm tra ID, tham chiếu incoming/outgoing, lane, khả năng đi từ start và tới end, waypoint vuông góc, DI/preview, link nội bộ, cấu trúc bảng và số mã bàn giao/truy vết. Script chỉ dùng thư viện chuẩn Python; [mã kiểm tra](../../tools/validate_bpmn.py). Đây không phải kiểm định XML Schema tiêu chuẩn đầy đủ hay chạy engine BPMN.

## 4. Điều kiện chuyển Phase 04

- Mã quy trình TB01–TB07 và yêu cầu BRQ-01–BRQ-19 được sử dụng khi viết SRS và FR.
- Cụ thể hóa các dữ liệu bàn giao H-01–H-15, tiền lệ/kết quả, hành vi và quyền; giữ nguyên quy tắc cứng Phase 02.
- Đặc tả thêm các phân hệ hỗ trợ chưa vẽ BPMN riêng như sản phẩm, khách hàng, tài khoản, nhập/điều chỉnh kho.
- Chưa khẳng định tính nguyên tử, chống cạnh tranh đồng thời hoặc chống hoàn trùng đã được cài đặt; cần SRS, dữ liệu và kiểm thử.
