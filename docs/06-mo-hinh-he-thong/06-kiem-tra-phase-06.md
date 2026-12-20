# Rà soát Phase 06 — System & Data Modeling

**Phạm vi:** review tài liệu và mô hình logic theo baseline Phase 02–05, không phải chạy ứng dụng.

## 1. Tình huống kiểm tra nghiệp vụ cho mô hình

Các trường hợp dưới đây là kịch bản soát xét thiết kế để chuyển thành UAT ở Phase 07; kết quả kỳ vọng không phải kết quả kiểm thử thực tế.

| ID | Tình huống | Kết quả cần kiểm chứng | Mô hình / ràng buộc |
|---|---|---|---|
| RV-0601 | Tài khoản ngừng hoạt động hoặc mất quyền trong phiên | Không truy cập ngoài quyền; lưu dấu thao tác cần audit; QT không có quyền chi mặc định. | AD/SD-01, DC-16 |
| RV-0602 | Hai thu ngân chốt cùng SKU, chỉ còn một sản phẩm | Chỉ một giữ thành công; 0 ≤ R ≤ B, không bán vượt tồn. | AD/SD-02, ST-01, DC-06 |
| RV-0603 | Hóa đơn nháp đổi giá/SKU sau chốt nhưng chưa thu | Giải phóng giữ cũ và tính lại; revision lịch sử giữ nguyên. Không đổi hóa đơn hoàn tất. | AD-02, ST-01, DC-02,04 |
| RV-0604 | Khoản chuyển khoản chưa rõ hoặc sai số | Không hoàn tất, không thu lại; đối soát có bằng chứng. | AD/SD-05, ST-04, DC-09 |
| RV-0605 | Đã thu tiền nhưng chưa hoàn tất bán, cần hủy | Duyệt độc lập, giải phóng giữ và tạo N bằng thực thu; không ghi doanh số; chỉ đóng khi đủ hoàn/bàn giao. | AD-05, ST-01,05, DC-10,13 |
| RV-0606 | Hai yêu cầu trả chung một đơn vị đã mua | Chỉ một giữ/tiêu thụ quyền; giá trị C dựa A phân bổ; không dùng giá hiện tại. | AD/SD-03, ER-02, DC-03,05 |
| RV-0607 | Mất chứng từ giấy, xác minh nguồn hợp lệ hoặc không tìm được hóa đơn | Theo căn cứ thay thế khi đủ điều kiện; không duyệt thay cho hóa đơn hoặc SKU không hợp lệ. | AD-03, ST-03, DC-03,08 |
| RV-0608 | Yêu cầu F>0, X bằng 2.000.000 rồi tăng vượt ngưỡng | Không duyệt chỉ vì X bằng ngưỡng; đánh giá lại tất cả yêu cầu F>0 chưa chấp nhận khi vượt. | AD-03/04, ST-03, DC-08 |
| RV-0609 | Sửa yêu cầu đã duyệt, thay SKU hoặc lượng | Tạo revision; giải phóng/đặt lại giữ đúng; quyết định cũ hết hiệu lực; không tự duyệt. | SD-03, ST-03, DC-03,08 |
| RV-0610 | Khách đưa hàng kiểm tra, rồi yêu cầu bị từ chối | Q tách kho; trả vật lý và giải phóng giữ; ghi nhận bàn giao, không nhập bán được. | AD-03/05, ST-02/07, DC-06,07 |
| RV-0611 | Đổi có S>C, thu T chưa rõ | Không chấp nhận hoặc xuất hàng thay thế; thu/đối soát trước khi thực hiện. | AD/SD-04, ST-04, DC-09 |
| RV-0612 | Đổi S<C, hàng trả không bán được, F>0 | Chấp nhận TX: C/S/K/F, chuyển Q sang U, xuất hàng thay thế, tạo hóa đơn đổi và nghĩa vụ duy nhất. | AD/SD-04, ER-02/03/04, DC-05–10 |
| RV-0613 | Hóa đơn đổi hoàn tất được dùng làm nguồn trả tiếp | Phân bổ trên A=S, phương thức kế thừa, K không tính thực thu. | ER-02/04, DC-02,05,09,10 |
| RV-0614 | Gửi lại thao tác chấp nhận sau timeout | Cùng khóa cùng dữ liệu trả kết quả cũ; không trừ kho/tiêu thụ/ghi N hai lần. | SD-04, DC-06,10,15 |
| RV-0615 | N=300.000, đã chi hợp lệ P=100.000; chuẩn bị H=100.000 chưa rõ | Còn N−P=200.000; chưa giữ=100.000 nhưng vẫn chặn chi mới đến khi xác minh. | AD/SD-06, ST-05/06, DC-11 |
| RV-0616 | Chi xác minh sai số hoặc sai nguồn | Ghi sự kiện thực tế, mở sự việc; không tự đưa toàn bộ vào P; chỉ đối chiếu có căn cứ. | ST-05/06, ER-04, DC-11,12 |
| RV-0617 | Hoàn đủ nhưng giao nhận còn lệch | Nghĩa vụ có thể hoàn tất, hồ sơ chưa được đóng trước khi hoàn tất bàn giao. | ST-02/05/07, DC-13 |
| RV-0618 | Nhân viên kho đề nghị và tự duyệt, hay tồn thay đổi sau duyệt | Không cho tự duyệt; kiểm tra lại bất biến; cần rà soát nếu không còn hợp lệ. | AD/SD-07, ST-08, DC-06,08 |
| RV-0619 | Xác minh chi muộn, sự kiện thực xảy ra ngày trước | Báo cáo theo thời điểm thực đã xác minh; lưu thời gian xác minh/lập báo cáo; khoản chưa có mốc tách đối soát. | AD/SD-08, DC-12 |
| RV-0620 | Đóng ca còn thu/chi chưa rõ hoặc bàn giao thiếu | Tạo/chuyển giao sự việc, người phụ trách, nguồn; không xóa, tự giải phóng giữ hoặc chốt sai. | AD/SD-08, ER-04, DC-14 |

## 2. Kết quả kiểm tra cấu trúc

- [x] 8 Activity, 8 Sequence, 8 State, 5 ERD; mỗi sơ đồ có nguồn và SVG cùng mô hình.
- [x] Kiểm tra nhánh Activity có điểm kết thúc, participant/message hợp lệ, trạng thái reachable, khởi tạo duy nhất và không có cạnh rời terminal.
- [x] 38 thực thể, 322 trường và mọi FK đích PK/UK đúng kiểu; từ điển đủ trường. Ràng buộc tổng hợp/điều kiện mô tả bằng DC riêng.
- [x] 46/46 UC liên kết tài liệu và dữ liệu; 48/48 FR xuất hiện đúng baseline.
- [x] Đã mở kiểm tra bố cục bản xem trước 29 SVG (render bằng Inkscape để xem); bảng chuyển trạng thái và ERD theo nhóm giúp đọc sơ đồ rộng.
- [x] Chạy lại bộ kiểm tra cấu trúc SRS, Use Case và BPMN; không thay đổi baseline Phase 01–05.

Lệnh kiểm tra:

```bash
python tools/generate_system_models.py
python tools/validate_system_models.py
python tools/validate_use_cases.py
python tools/validate_srs.py
python tools/validate_bpmn.py
```

## 3. Quyết định thiết kế và giới hạn

| Quyết định | Lý do / việc cần xác nhận |
|---|---|
| Mô hình 8 kịch bản trọng tâm, không vẽ 46 Activity và 46 Sequence | Tập trung nghiệp vụ liên vai trò và kiểm soát rủi ro; UC đơn giản còn đặc tả gốc và truy vết dữ liệu. |
| Tách hồ sơ, phiên bản yêu cầu, giữ kho, quyền trả từng đơn vị | Bảo vệ lịch sử và ngăn cùng đơn vị bị trả hai lần; cơ chế khóa/hiệu năng cần kỹ thuật chọn. |
| Tách nghĩa vụ, lần chi, thực tế và đối chiếu hợp lệ | Không đồng nhất tiền thật với số P; mô hình hỗ trợ hoàn phần và sai lệch. |
| Mô hình logic và vai trò xử lý trừu tượng | Không cam kết framework, SQL hay tích hợp ngân hàng; cần tiếp tục xác định schema kỹ thuật. |
| SVG từ Graphviz / dựng Sequence vector trực tiếp | Có preview trên GitHub; nguồn UML PlantUML chưa được chạy qua trình render PlantUML tại môi trường hiện tại. Sơ đồ rộng cần phóng to. |
| Dữ liệu và chính sách giả định | Chưa có xác nhận của doanh nghiệp thật; mục tiêu NFR và UAT chưa được nghiệm thu. |

**Kết luận:** hoàn thành bộ tài liệu thiết kế Phase 06 và truy vết baseline; mở Phase 07 để lập User Story, Acceptance Criteria, Test Case/UAT và RTM dựa trên RV-0601–0620, 48 FR, 15 NFR cùng 46 UC.
