# Rà soát Phase 05 — Use Case Model

**Phiên bản 0.5 · 20/12/2026.** Review nội bộ tài liệu, kế thừa giả định Phase 01–04. Chưa có stakeholder thực tế duyệt và chưa UAT/kiểm thử hệ thống.

## 1. Tình huống kiểm tra nội dung

Các dòng dưới là đối chiếu logic, kết quả mong đợi của tài liệu; không phải kết quả chạy phần mềm.

| Mã | Tình huống | UC tham chiếu | Tiêu chí đối chiếu |
|---|---|---|---|
| UR-01 | Tác nhân đăng nhập và quyền kiêm nhiệm | UC-01, UC-02, UC-03, UC-04, UC-36 | NV là cha chung chỉ cho xác thực; 6 vai trò cụ thể kế thừa; không nối mọi UC đến đăng nhập; QT không tự cấp quyền nghiệp vụ; DT kiêm QL không tự duyệt. |
| UR-02 | SKU ngừng bán, đổi giá sau giao dịch | UC-06, UC-07, UC-08, UC-20 | Không bán/đổi SKU ngừng kinh doanh; đọc lịch sử, không đổi phân bổ gốc. |
| UR-03 | Điều chỉnh kho có phê duyệt | UC-09, UC-10, UC-11, UC-12, UC-13 | KHO tạo và thực hiện, QL duyệt độc lập; kiểm B−R tại lúc ghi, không xóa lịch sử; duyệt không tự tăng/giảm tồn. |
| UR-04 | Khách lẻ, thông tin không cần thiết | UC-14, UC-15, UC-16, UC-23 | Hồ sơ khách tùy chọn, không có tài khoản khách; ẩn liên hệ có căn cứ và giữ khóa chứng từ. |
| UR-05 | Hai TN chốt đồng thời; giá phân bổ lẻ | UC-16, UC-17, UC-19 | B=5 mỗi TN muốn giữ 3: không vượt 5. Phân bổ E-01 chính xác, chốt/hoàn tất một lần. |
| UR-06 | Thu đúng/0, thu chưa rõ, hủy có tiền | UC-18, UC-19, UC-21, UC-22, UC-37 | Chốt khác hoàn tất; khoản chưa rõ không thu lại; thu sai 550.000 hủy tạo N=550.000 sau duyệt, không ghi doanh số. |
| UR-07 | Tiếp nhận đúng hạn và kiểm hàng | UC-23, UC-24, UC-26, UC-28 | Hóa đơn hoàn tất đúng SKU, D+7; mất giấy có bằng chứng thay thế; Q riêng, không tăng B/U trước chấp nhận. |
| UR-08 | Trả một phần và yêu cầu đồng thời | UC-26, UC-27, UC-28 | Giữ vị trí và giá trị cố định, không vượt còn lại; thay giữ nguyên tử; không tự nhập tiền hoàn. |
| UR-09 | Thay SKU và điều kiện extend | UC-23, UC-25, UC-27 | Mũi tên từ UC-25 tới UC cơ sở; không bắt buộc chọn SKU cho mọi trả; đổi phải có SKU hợp lệ khi gửi; thu chưa rõ/đã thu khóa sửa. |
| UR-10 | Duyệt ngưỡng và ngoại lệ | UC-26, UC-27, UC-28, UC-36 | X=2 triệu không kích hoạt do tiền; vượt và F>0 cần duyệt; A đang giữ 1,5 triệu, B gửi 600 nghìn đánh giá lại cả hồ sơ F>0 còn mở; thiếu điều kiện cứng không cho duyệt. |
| UR-11 | Từ chối/hủy trước chấp nhận | UC-29, UC-34, UC-37 | Không tăng B/U; Q giảm khi trả vật lý; hủy đã thu T=20.000 tạo N=20.000 thay C; chưa đủ tiền/bàn giao chưa đóng. |
| UR-12 | Đổi thêm/hoàn/ngang giá | UC-30, UC-31, UC-32, UC-33 | C=100.000, S=80.000/100.000/120.000; F=20.000/0/0, T=0/0/20.000; T đúng/0 trước đổi; include ghi nhận hàng bắt buộc cùng giao dịch; K không là thu mới. |
| UR-13 | Ghi sổ và bàn giao độc lập | UC-19, UC-24, UC-31, UC-32, UC-34, UC-35 | Hàng chính thức nhận mới chuyển B/U; giao nhận thực tế xác nhận riêng; lỗi hoàn không đảo kho; trạng thái chờ hiển thị. |
| UR-14 | Nghĩa vụ và lần chi | UC-38, UC-39, UC-40, UC-41 | N=300.000, P=200.000: chặn 150.000, H=100.000 tối đa; xác minh lặp không cộng; chưa rõ chặn thử lại; thất bại chắc chắn mới mở lần mới. |
| UR-15 | Sai lệch, đóng nguồn | UC-40, UC-41, UC-42, UC-44 | Chi lệch ghi thực chi riêng, không cộng P tùy ý; P=N mà còn sai lệch không đóng; đủ sạch nhưng chưa giao vẫn chờ nguồn. |
| UR-16 | Báo cáo kỳ và đối soát ca | UC-43, UC-44, UC-45, UC-46 | Doanh số − C; dòng tiền tách K và chi lệch; chứng từ muộn đúng kỳ thực chuyển; Q riêng; việc mở giữ nguyên tham chiếu, không tự giải phóng. |
| UR-17 | Giới hạn dữ liệu theo vai trò | UC-05, UC-09, UC-20, UC-35, UC-38, UC-42 | QT chỉ nhật ký kỹ thuật, KHO dữ liệu hàng, TN/DT xem trạng thái quầy; KT không sửa giá/kho; QL phối hợp nhưng không được chuẩn bị/xác minh chi thay KT. |

## 2. Quyết định và vấn đề mở

| Mã | Quyết định đặc tả | Căn cứ / ảnh hưởng |
|---|---|---|
| UD-01 | 46 Use Case (43 mục tiêu trực tiếp, 1 mở rộng có điều kiện, 2 hành vi dùng chung); 9 phạm vi, 10 sơ đồ nhóm do chia đổi/trả 06A/06B. | Không biến mỗi FR hay mỗi mục menu thành UC; giữ FR-03/04 xuyên suốt, FR-38/44 tự động trong luồng. |
| UD-02 | 6 vai trò cụ thể + NV trừu tượng; không có actor Khách/Ngân hàng/Hệ thống; không cấp quyền mặc định từ một association. | BR-01/02/30, SRS quyền. Cần stakeholder xác nhận cách cấp quyền và phân công ca/thực tế. |
| UD-03 | 4 include và 2 extend có căn cứ trong luồng/điểm mở rộng; quan hệ độc lập giữa gửi, duyệt, thực hiện, chi. | FR-25/27/28/34/35; chỉ dùng khi hành vi bắt buộc/tùy điều kiện đúng UML, không dùng làm mũi tên luồng. |
| UD-04 | Tổng quát chỉ 13 UC tiêu biểu; sơ đồ nhóm và danh mục có đủ 46 UC; nguồn .puml, SVG cùng mô hình. | Giảm đồ thị quá tải; SVG Graphviz dùng classifier «actor», chưa chạy thư viện PlantUML tại môi trường hiện có. |
| UD-05 | Giữ nguyên baseline nghiệp vụ, kể cả D+7, X vượt 2 triệu, phương thức gốc, P+H≤N, chia B/R/U/Q. | Không thay BRD/SRS; thiết kế kỹ thuật và trạng thái dữ liệu chi tiết tại Phase 06. |

## 3. Kiểm tra chất lượng và tiêu chí bàn giao

- [x] Mô hình 6 tác nhân cụ thể và 1 actor chung trừu tượng; xác thực không buộc lặp trong mọi UC; không thêm actor khách.
- [x] 46 UC riêng biệt, 10 đặc tả theo nhóm, 11 nguồn PlantUML và 11 ảnh SVG; ID giống nhau trong mô hình, sơ đồ, đặc tả.
- [x] 48/48 FR có UC tương ứng; các UC đều có FR có thật; không bỏ FR tự động hoặc tạo tác nhân "Hệ thống".
- [x] Các luồng chính, thay thế, ngoại lệ có trigger, quyền, tiền/hậu điều kiện và số bước tham chiếu; có 17 ca review tài liệu, chưa chạy UAT.
- [x] Kiểm tra trực quan ảnh SVG (render từ Graphviz), không tuyên bố đã chạy PlantUML.
- [ ] Xác nhận stakeholder độc lập về giả định và nghiệp vụ.
- [ ] Phase 06: UML activity/sequence/state và ERD/Data Dictionary; Phase 07: User Story/AC, Test Case/UAT/RTM; Phase 08: giao diện/Prototype.

Kiểm tra tái lập từ thư mục gốc:

```bash
python tools/validate_use_cases.py
python tools/validate_srs.py
python tools/validate_bpmn.py
```

Công cụ chỉ xác minh cấu trúc, liên kết, mã và độ phủ; không chứng minh mọi nghiệp vụ đã đúng/khả thi trong triển khai. Phải review nội dung và dữ liệu thực tế khi có stakeholder.

## 4. Đầu vào cho Phase 06

Ưu tiên mô hình hóa UC-17/19 (chốt và hoàn tất bán), UC-26/27/28/36 (gửi/sửa/duyệt), UC-29/37 (hủy có thực thu), UC-31/32/33/34 (ghi nhận nguyên tử + bàn giao), UC-39/40/41/42 (chi/đối soát), UC-43/44 (báo cáo theo kỳ). State model cần tách trạng thái hóa đơn/yêu cầu, phê duyệt, khoản thu, lần chi, nghĩa vụ và bàn giao. ERD cần khóa nguồn, vị trí được trả, version, sổ biến động, tham chiếu chi duy nhất và nhật ký; không suy ra cấu trúc DB chỉ từ ellipse UC.
