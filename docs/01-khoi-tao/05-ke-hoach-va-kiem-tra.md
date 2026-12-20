# 05 — Kế hoạch triển khai và kiểm tra Phase 01

## 1. Kế hoạch đầu ra

| Phase | Đầu ra dự kiến | Điều kiện qua phase tiếp theo | Commit dự kiến |
|---|---|---|---|
| 01 | Tổng quan, phạm vi, stakeholder, giả định và kế hoạch | Tài liệu nhất quán; ghi rõ quyết định chưa xác nhận | docs(phase-01): initialize project overview |
| 02 | BRD, quy tắc nghiệp vụ, bảng quyết định | Chốt chính sách giả lập; mỗi yêu cầu gắn vấn đề/mục tiêu | docs(phase-02): define business requirements |
| 03 | AS-IS, TO-BE, BPMN | Luồng chính, ngoại lệ, bàn giao trách nhiệm khớp BRD | docs(phase-03): model business processes |
| 04 | SRS, FR, NFR | Yêu cầu rõ, khả thi trong prototype, kiểm thử được | docs(phase-04): specify system requirements |
| 05 | Use Case tổng quát/phân rã và đặc tả | Actor, luồng, điều kiện trước/sau và ngoại lệ khớp yêu cầu | docs(phase-05): complete use case analysis |
| 06 | Activity, Sequence, State, ERD, từ điển dữ liệu | Trạng thái, quan hệ dữ liệu và các biến động kho/tiền nhất quán | docs(phase-06): add system diagrams |
| 07 | User Story, AC, UAT, RTM | Yêu cầu trọng tâm và trường hợp biên có ca kiểm thử | test(phase-07): add acceptance and UAT cases |
| 08 | Wireframe, prototype tiếng Việt | Luồng bán hàng, đổi/trả, duyệt và ghi nhận hoàn được mô phỏng có trạng thái; dữ liệu giả lập | design(phase-08): add Vietnamese UI prototype |
| 09 | Rà soát, README cuối, demo và hướng dẫn | Tài liệu, prototype, test và README đã kiểm tra; điểm chưa xong ghi rõ | docs(phase-09): finalize BA portfolio |

Không cần tạo nhiều sơ đồ chỉ để tăng số lượng. Chọn mô hình giúp giải thích hoặc kiểm chứng nghiệp vụ.

## 2. Kiểm tra tính nhất quán Phase 01

| Kiểm tra | Kết quả soát xét bản nháp |
|---|---|
| Vấn đề P-01 đến P-06 được liên kết tới ít nhất một mục tiêu | Đạt trên tài liệu |
| Mục tiêu OBJ-01 đến OBJ-06 có ít nhất một phạm vi SC liên quan | Đạt trên tài liệu |
| Khách hàng là stakeholder, không mặc định là actor sử dụng hệ thống nội bộ | Đạt |
| Đổi hàng phân biệt với trả hàng và hoàn tiền | Đạt ở mức phạm vi |
| Số lượng còn được trả, số đã hoàn, trạng thái hàng và ngoại lệ được nhận diện | Đạt ở mức vấn đề/giả định |
| Không khẳng định số liệu khảo sát hoặc kết quả vận hành thật | Đạt |
| Tiếng Việt và định hướng thiết kế tối giản | Đạt |
| Chính sách được stakeholder xác nhận | Chưa — giả lập, cần chốt quyết định ở Phase 02 |
| Đặc tả yêu cầu, sơ đồ UML, giao diện và kiểm thử | Chưa — ngoài đầu ra Phase 01 |

**Kết luận:** bản nháp Phase 01 đủ nội dung để lưu mốc tài liệu, chưa phải baseline nghiệp vụ được phê duyệt. Cần xác nhận phạm vi và giả định quan trọng trước khi chốt chính sách Phase 02.

## 3. Quy tắc làm việc với Git

- Một commit chính cho mỗi phase đã soát xét, ghi rõ phần nào còn chờ xác nhận trong tài liệu.
- Không đưa dữ liệu cá nhân, bí mật hay chứng từ thật vào GitHub.
- Khi thay đổi nội dung phase trước, cập nhật quyết định và truy vết ảnh hưởng; không sửa lịch sử để tạo cảm giác dự án đã thực hiện từ trước.
- Chỉ báo đã đưa lên GitHub khi xác minh được commit trên đúng repository. Bản lưu cục bộ không đồng nghĩa với đã push.

## 4. Mốc xác nhận trước Phase 02

Người thực hiện case study cần lựa chọn/xác nhận:

1. Phạm vi một cửa hàng, bán hàng trực tiếp tại quầy, giao diện nội bộ.
2. Chính sách giả định 7 ngày và ngưỡng phê duyệt trên 2.000.000 đồng.
3. Hỗ trợ cả trả một phần/toàn bộ và đổi sang sản phẩm thay thế, có chênh lệch giá.
4. Tiền mặt/chuyển khoản, chỉ mô phỏng việc ghi nhận thanh toán và hoàn tiền, không kết nối ngân hàng thật.

Sau đó lập BRD và bảng quyết định, ưu tiên xử lý Q-01 đến Q-12. Không coi chính sách đã được doanh nghiệp thật xác nhận.
