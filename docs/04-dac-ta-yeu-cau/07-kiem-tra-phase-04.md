# Rà soát Phase 04 — Baseline yêu cầu

**Phiên bản 0.4 · 20/12/2026.** Review tài liệu của case study độc lập, không phải UAT, không phải kết quả thực hiện các chức năng. Bảng dưới là điều kiện soát xét và dữ liệu minh họa dùng làm đầu vào thiết kế/kiểm thử sau.

## 1. Tình huống soát xét nghiệp vụ

| ID | Tình huống và dữ liệu | Mong đợi theo đặc tả | FR liên quan |
|---|---|---|---|
| SR-01 | QT cấp quyền, TN đang có phiên bị thu hồi quyền | Thao tác kế tiếp không còn quyền; danh tính lịch sử không mất; QT không duyệt nghiệp vụ mặc định. | FR-01, FR-02, FR-03, FR-04 |
| SR-02 | DT kiêm QL gửi yêu cầu cần ngoại lệ | Không thể tự duyệt, phải chờ người khác, có lịch sử quyết định. | FR-03, FR-29, FR-30 |
| SR-03 | SKU trùng mã/ngừng bán; giá mới sau hóa đơn đã hoàn tất | Chặn trùng/bán mới; tra nguồn cũ giữ đúng SKU, giá, phân bổ gốc. | FR-05, FR-06, FR-07, FR-19 |
| SR-04 | B=5, R=2; KHO đề xuất giảm 4 đơn vị bán được | Khả dụng chỉ 3; không thực hiện điều chỉnh làm âm, cần căn cứ duyệt và ghi lịch sử; nhập đúng tăng B riêng. | FR-08, FR-09, FR-10, FR-11 |
| SR-05 | Bán khách lẻ; hồ sơ tùy chọn không giao dịch 12 tháng | Không bắt đăng ký; nếu ẩn liên hệ sau review, không làm mất liên kết hóa đơn. | FR-12, FR-13, FR-19 |
| SR-06 | E-01: hai dòng 180.000, 120.000; giảm hóa đơn 10.001; dòng đầu 2 đơn vị | Phân bổ giảm 6.001 / 4.000; dòng đầu ròng 173.999; vị trí trả 87.000 / 86.999, tổng đúng. | FR-14, FR-24 |
| SR-07 | B=5, R=0; hai TN đều chốt 3 đơn vị | Chỉ một lần giữ 3 thành công; lần kia thiếu tồn; sửa giữ phải đồng bộ. | FR-15, FR-18 |
| SR-08 | Hóa đơn 300.000; nhận tiền mặt 500.000, thối 200.000; hóa đơn 0 đồng | Ghi ròng 300.000; hóa đơn 0 đồng không thu vẫn hoàn tất nếu điều kiện khác đạt. Lặp hoàn tất không xuất lần hai. | FR-16, FR-18 |
| SR-09 | Chuyển khoản chưa rõ; hoặc phải thu 500.000, xác minh thực thu 550.000 | Không thu lại/hoàn tất. Chờ xác minh; sai số xử lý hủy, duyệt độc lập N=550.000, không ghi doanh số. | FR-17, FR-20, FR-38 |
| SR-10 | Nguồn hóa đơn chưa hoàn tất hoặc SKU không khớp; mất chứng từ giấy | Nguồn/SKU sai không được ghi đè; mất giấy chỉ xét ngoại lệ sau xác minh nguồn và bằng chứng thay thế. | FR-21, FR-22, FR-23, FR-30 |
| SR-11 | Bán 13/12, giao kiểm tra 20/12 23:59 hoặc 21/12 00:00 | Lần đầu đúng hạn; lần sau ngoại lệ. Chờ xử lý nội bộ không đổi ngày tiếp nhận hợp lệ. | FR-23, FR-29 |
| SR-12 | Hóa đơn mua 2, đã tiêu thụ 1; hai hồ sơ cùng gửi vị trí còn lại | Tổng tiêu thụ + giữ không quá 2; giá trị vị trí cố định, chỉ một hồ sơ giữ thành công. | FR-24, FR-27 |
| SR-13 | C=100.000; S=80.000 / 100.000 / 120.000; đổi SKU giá 0 | Tương ứng F=20.000 / 0 / 0; T=0 / 0 / 20.000. Nếu S=0 có SKU thay thế hợp lệ vẫn là đổi. Thiếu tồn chặn. | FR-25, FR-26, FR-32, FR-35 |
| SR-14 | X=2 triệu (F>0); X=2,1 triệu (F>0); F=0; có ngoại lệ | Bằng ngưỡng không duyệt vì tiền; vượt phải duyệt; F=0 không kích hoạt do tiền; ngoại lệ vẫn cần duyệt. | FR-29, FR-30 |
| SR-15 | A giữ F=1,5 triệu; B gửi F=600.000 cùng hóa đơn; A sửa SKU đã được duyệt | Hai yêu cầu chưa chấp nhận đều đánh giá lại khi vượt ngưỡng; phiên bản đã duyệt bị thay mất hiệu lực. | FR-27, FR-28, FR-30 |
| SR-16 | Từ chối yêu cầu chưa thu thêm, hàng khách vẫn đang giữ Q | Giải phóng hạn mức/thay thế, Q chỉ giảm khi trả hàng vật lý; B/U không tăng, còn việc bàn giao và lý do. | FR-31, FR-36, FR-37 |
| SR-17 | Đổi T=20.000 đã thu đúng hoặc đang chưa rõ; người dùng sửa nội dung/hủy | Chặn sửa; đối soát trước. Hủy có thực thu sau duyệt tạo N=20.000, không phải C; không ghi C/doanh số; trả hàng và theo dõi hoàn. | FR-17, FR-28, FR-32, FR-33, FR-38 |
| SR-18 | Q=2, B=3, U=0; chấp nhận 1 đạt và 1 lỗi | Q=0, B=4, U=1; chỉ một lần ghi C, quyền trả bị tiêu thụ; lỗi hoàn không đảo kho. | FR-22, FR-34, FR-36 |
| SR-19 | Đổi C=100.000, S=120.000, T=20.000; thử chấp nhận lặp rồi trả tiếp hóa đơn đổi | Hóa đơn mới 120.000, thực thu mới 20.000, K=100.000 không thu tiền; nguồn cũ hết quyền đã dùng; hóa đơn đổi có quyền trả riêng. Ghi nguyên tử nếu lỗi giữa chừng. | FR-32, FR-34, FR-35 |
| SR-20 | N=300.000, P=200.000; thử chi 150.000, rồi giữ H=100.000 | Lần vượt chặn; đang có H thì chặn lần mới. Hiển thị còn phải hoàn 100.000, chưa coi H là đã hoàn. | FR-39, FR-40 |
| SR-21 | Lần chi H=100.000 chưa rõ, thêm chứng từ, hoặc chắc chắn chưa chi | Chưa rõ không thử lại; xác minh đúng cộng P một lần, chắc chắn chưa chi giải phóng H và lần thử mới có ID khác. | FR-41, FR-42 |
| SR-22 | N=100.000, lần chi dự kiến 100.000 nhưng thực chi lệch | Ghi thực chi riêng vào dòng tiền; không tự cộng P, không tạo chi mới khi sai lệch mở, không giả định thu hồi được. | FR-43, FR-46 |
| SR-23 | P=N nhưng sai lệch mở; hoặc nghĩa vụ đủ sạch còn bàn giao chưa xong | Trường hợp đầu không đóng nghĩa vụ; trường hợp sau nguồn chưa hoàn tất. Chỉ đóng khi tất cả điều kiện kết thúc đủ. | FR-36, FR-37, FR-44 |
| SR-24 | E-06: ngày 01 bán 300.000, ngày 03 chấp nhận C=100.000, ngày 05 chi 100.000 | Ngày 03 thuần −100.000, nghĩa vụ 100.000; ngày 05 chỉ chi; toàn kỳ doanh thu thuần nghiệp vụ 200.000. | FR-45, FR-46 |
| SR-25 | Bằng chứng thu/chi đến muộn, ca còn giữ hoặc việc chưa rõ | Không tự xóa khoản giữ; báo cáo theo kỳ thực chuyển có căn cứ, hiển thị sự việc và người theo dõi; N/P chính xác. | FR-46, FR-47, FR-48 |
| SR-26 | KHO mở chi tiết hóa đơn; KT tra hồ sơ khách; TN truy cập chi tiền theo URL | KHO chỉ thấy phần hàng cần, KT không thấy liên hệ không cần, TN bị từ chối thao tác chi; nhật ký không lưu dữ liệu thật. | FR-03, FR-04, FR-08, FR-12, FR-19, FR-39, FR-40 |

## 2. Nhật ký quyết định đặc tả

| ID | Điểm làm rõ trong Phase 04 | Căn cứ / ảnh hưởng |
|---|---|---|
| SD-01 | Tách SRS, FR, NFR, quyền/trạng thái, dữ liệu và truy vết; ưu tiên kế thừa M/S của BRQ. Phân rã BRQ-04: khách lẻ bắt buộc được hỗ trợ trong FR-13/21; hồ sơ tùy chọn FR-12 là S, báo cáo riêng FR-47 là S. | Giữ MVP gọn và không mất điều kiện khách lẻ, pháp lý/ERP ngoài phạm vi. |
| SD-02 | QT chỉ cấp quyền có căn cứ QL; phạm vi đối tượng theo người/ca/phần việc. Đề nghị điều chỉnh và duyệt độc lập; không cho vai trò kiêm nhiệm ghi đè. | BR-01/02/05/34; chi tiết kiểm soát đề xuất cần xác nhận khi triển khai. |
| SD-03 | Trạng thái nguồn khác với tiền, duyệt, giữ chỗ và bàn giao. ID, phiên bản và các sự kiện chống ghi lặp; ghi nhận nguyên tử thay vì chỉ kiểm tra UI. | BR-08/10/16/20/23/29/31/33/34; thiết kế kỹ thuật cụ thể chưa khóa. |
| SD-04 | Hồ sơ hủy có thực thu chờ duyệt/hoàn; thu chưa rõ giữ tài nguyên. Không quay bán bằng khoản giữ cũ đã giải phóng; nếu cần bán khác, lập hóa đơn mới. | TB02; BR-11/12/28/29. |
| SD-05 | Mục tiêu tải, p95, phiên, sao lưu, dễ dùng, khả năng tiếp cận và desktop là chỉ tiêu đề xuất, chưa có số liệu hiện trường. | NFR-01–NFR-15; xác nhận với stakeholder/đội kỹ thuật và thử nghiệm trước khi cam kết. |
| SD-06 | Giữ UI tiếng Việt sáng, trung tính, cảnh báo có chữ; dữ liệu mẫu giả lập, chứng từ/tiền thực hiện ngoài hệ thống. | NFR-07/11/12/13/15; BR-30/34. Chưa tạo UI tại phase này. |

## 3. Kiểm tra cấu trúc và giới hạn

- [x] Bộ tài liệu SRS, FR, NFR, quyền/trạng thái, dữ liệu/UI, truy vết, rà soát có nội dung và liên kết qua README.
- [x] Các FR có ID, mức ưu tiên, vai trò/Hệ thống, yêu cầu và kiểm chứng tối thiểu; NFR có mục tiêu và phương pháp kiểm tra.
- [x] Review logic theo các quy tắc Phase 02 và các điểm bàn giao Phase 03; các kịch bản mục 1 là mong đợi, không đánh dấu chạy đạt.
- [x] Truy vết cấu trúc 19 BRQ, 37 BR, 7 TB, 6 OBJ; các ID không tự sinh thay cho Use Case/Test Case chưa có.
- [ ] Stakeholder xác nhận nhu cầu, dữ liệu/tải đại diện, chỉ tiêu NFR và chính sách mô phỏng.
- [ ] Thiết kế Use Case, sequence/ERD, UI, User Story, test case/RTM và triển khai/kiểm thử thực tế.

Kiểm tra cấu trúc có thể tái thực hiện từ thư mục gốc:

```bash
python tools/validate_srs.py
python tools/validate_bpmn.py
```

Công cụ SRS kiểm số lượng, trùng/mất ID, độ phủ và liên kết; không chứng minh nghiệp vụ phần mềm đã hoạt động. Công cụ BPMN giữ kiểm tra cấu trúc của Phase 03.

## 4. Điều cần tiếp tục ở Phase 05–08

- Phase 05: nhóm Use Case theo mục tiêu tác nhân, không tạo mỗi FR thành một Use Case; phân biệt kiểm tra tự động và bước người dùng; đặc tả tiền điều kiện, luồng chính/ngoại lệ/hậu điều kiện.
- Phase 06: xác nhận cách triển khai số nguyên, vị trí ảo, khóa/idempotence, trạng thái song song, sổ sự kiện và dữ liệu lịch sử qua mô hình.
- Phase 07: từ SR-01–SR-26 tạo bộ Test Case, dữ liệu đầu vào, kết quả kỳ vọng và truy vết; thử cảnh cạnh tranh/lỗi, giữ các kết quả thực tế tách biệt.
- Phase 08: prototype từng vai trò và màn hình theo FR; dùng chứng từ giả, không tự gọi dịch vụ ngân hàng. Review thiết kế theo NFR-11–NFR-14.

**Kết luận:** Phase 04 đủ nội dung baseline tài liệu cho Phase 05; không đồng nghĩa yêu cầu đã được khách hàng thực tế duyệt hoặc phần mềm đã qua nghiệm thu.
