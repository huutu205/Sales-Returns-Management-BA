# Kịch bản trình bày dự án khi phỏng vấn BA Intern

## Giới thiệu 30 giây

“Em xây dựng một case study cá nhân về hệ thống nội bộ quản lý bán hàng và đổi trả tại cửa hàng bán lẻ. Em tập trung vào bài toán kiểm soát quyền trả theo hóa đơn gốc, phân biệt hàng đang kiểm tra với tồn bán được và tránh hoàn tiền trùng. Bộ tài liệu đi từ BRD, BPMN, SRS, Use Case đến ERD, Acceptance Criteria, RTM và prototype tiếng Việt. Đây là mô hình giả lập, chưa phải sản phẩm vận hành; mục tiêu là thể hiện cách em phân tích và kiểm chứng yêu cầu.”

## Trình bày 3–5 phút (có demo)

| Thời lượng | Mở tài liệu / giao diện | Nội dung nói |
|---|---|---|
| 0:00–0:40 | README | “Phạm vi là một điểm bán và kho, 6 vai trò nội bộ. Giả định dữ liệu hiện trạng rời rạc dễ trả quá số lượng hoặc hoàn trùng. Không tích hợp ngân hàng thật.” |
| 0:40–1:20 | [TO-BE TB03](../03-mo-hinh-quy-trinh/preview/to-be-03-tiep-nhan-phe-duyet.svg) | “Đổi trả tiếp nhận, kho kiểm đúng hàng, hệ thống giữ hạn mức, quản lý chỉ duyệt ngoại lệ. Thu ngân xử lý thu thêm, kế toán xử lý hoàn; không gộp tất cả quyền vào một người.” |
| 1:20–2:45 | Prototype UI-07/08 | “Hóa đơn E-01 thanh toán 289.999 đồng gồm sổ tay và bình nước. Giá trị hai đơn vị sổ tay sau phân bổ lần lượt 87.000/86.999. Em chọn trả một đơn vị, hệ thống dùng giá trị 87.000 chứ không lấy giá niêm yết 100.000.” Chuyển DT → KHO kiểm → DT gửi và chấp nhận. |
| 2:45–3:35 | UI-11 – nghĩa vụ | “P là đã đối chiếu hợp lệ, H là khoản đang giữ chi. Nếu lần chi chưa rõ, không được chi lần nữa dù vẫn còn nghĩa vụ. Giá trị trả C và tiền thực chi là hai đại lượng khác nhau.” Có thể mở nghĩa vụ mẫu HD-HOAN, chuẩn bị một khoản chi nhỏ và ghi Chưa rõ; không cần chi thật. |
| 3:35–4:20 | [AC-28.01 / AC-27.04](../07-tieu-chi-va-nghiem-thu/stories/06a-doi-tra-tiep-nhan.md) và [RTM](trace-end-to-end.csv) | “Em truy vết từ vấn đề đến FR, UC và Given–When–Then. Khi sửa hàng thay thế, em phát hiện vị trí trả có thể bị đổi từ 86.999 thành 87.000, nên giữ đúng vị trí đã khóa và thêm criterion/regression.” |
| 4:20–5:00 | [Báo cáo rà soát](01-bao-cao-ra-soat.md) | “Phase 09 làm rõ các liên kết thiếu: thêm 6 AC/TC, kiểm tra 161 cặp UC–FR. Prototype đã có kiểm tra logic, nhưng chưa phải UAT doanh nghiệp. Nếu triển khai tiếp, em cần xác nhận chính sách, transaction, RBAC và test trên MVP.” |

### Chuẩn bị demo

1. Tải repo, mở `docs/prototype/index.html`; test trên máy của mình, bấm Khôi phục dữ liệu mẫu trước khi phỏng vấn.
2. Mở sẵn README, BPMN TB03, User Story nhóm 06A và RTM, giảm số tab để không mất thời gian.
3. DT → Đổi trả → Tiếp nhận → HD-E01 → ST-A số lượng 1 → Trả hàng → lý do mẫu → Lưu.
4. KHO → mở cùng hồ sơ → Nhận & kiểm hàng, đạt=1/lỗi=0. DT → Gửi → Chấp nhận trả. Hàng đạt vào B, Q không còn giữ; nghĩa vụ hoàn F=87.000 xuất hiện. Với trả thuần đã nhận đủ, không có giao hàng thay thế thêm.
5. KT → Hoàn tiền & đối soát → mở nghĩa vụ nguồn → chuẩn bị số hợp lệ → ghi kết quả chưa rõ. Giải thích vì sao không thể khởi tạo lần chi mới khi H đang giữ.
6. Nếu không có đủ thời gian, dùng hóa đơn HD-HOAN và nghĩa vụ đã tạo sẵn; không cố hoàn thành mọi luồng. Hướng dẫn đầy đủ tại [demo Phase 08](../08-thiet-ke-giao-dien/06-huong-dan-demo.md).

## Câu hỏi thường gặp và điểm trả lời

| Câu hỏi | Câu trả lời trọng tâm |
|---|---|
| Tại sao chọn đề tài này? | Có giao dịch đa vai trò, dữ liệu và ngoại lệ. BA phải làm rõ quy tắc, trách nhiệm và tiêu chí kiểm chứng, không chỉ CRUD. |
| Bạn đã khảo sát doanh nghiệp chưa? | Chưa. AS-IS, chính sách, stakeholder là giả định case study; nếu triển khai sẽ phỏng vấn thu ngân/đổi trả/kho/kế toán, quan sát giao dịch, kiểm tra mẫu chứng từ và xác nhận rule. |
| BRD khác SRS thế nào? | BRD nêu nhu cầu/kết quả doanh nghiệp và rule; SRS chuyển thành hành vi hệ thống, quyền, dữ liệu, NFR/tiêu chí đo được. Một BRQ có thể liên kết nhiều FR. |
| Tại sao không include đăng nhập cho mọi UC? | Phiên hợp lệ là tiền điều kiện, không nhất thiết chạy đăng nhập mỗi lần. Include biểu thị hành vi bắt buộc được gọi trong UC; extend là hành vi bổ sung có điều kiện. UC-26/27 include UC-28. |
| Quy trình duyệt khác Use Case thế nào? | BPMN diễn tả thứ tự và bàn giao; UC nêu mục tiêu/tương tác tác nhân. Gửi yêu cầu có thể kết thúc chờ duyệt, QL thực hiện ở phiên khác; không dùng include để thay trình tự. |
| Tại sao trả hàng không dùng giá hiện tại? | Hoàn theo số đã thực thanh toán và giảm giá phân bổ cố định; tránh hoàn vượt giá trị nguồn khi nhiều lần trả hoặc đổi giá. Ví dụ 87.000 và 86.999 từ E-01. |
| Nếu đổi đắt hơn hoặc rẻ hơn? | C giá trị trả, S thay thế, K=min(C,S), T=max(S−C,0), F=max(C−S,0). C=K+F và S=K+T; K không phải tiền thu mới. |
| Tại sao tách B/R/U/Q? | B hàng thuộc kho bán được, R phần giữ trong B, U không bán được, Q hàng khách đang giữ chưa thuộc kho; khả dụng=B−R. Không cộng Q vào B/U trước chấp nhận. |
| Khi nào yêu cầu cần duyệt? | Giả định ngoại lệ thời hạn/chứng từ/tình trạng, hoặc F>0 và X>2 triệu trên cùng nguồn. Lỗi cứng (sai nguồn, quá quyền trả, thiếu hàng thay thế) không được quản lý bỏ qua. Người gửi không tự duyệt. |
| Chi chưa rõ thì có thử lại ngay không? | Không. Giữ H, đối soát bằng chứng; chỉ ghi thành công một lần hoặc xác nhận chắc chắn chưa chi rồi mới giải phóng. Sai lệch thực chi ghi riêng, không tự tăng P. |
| Doanh thu thuần và dòng tiền khác nhau? | Doanh số hóa đơn hoàn tất − C đã chấp nhận là doanh thu thuần nghiệp vụ; dòng tiền lấy thu/chi thực tế đã xác minh, không cộng K. Một yêu cầu có thể tạo C kỳ này nhưng chi tiền kỳ sau. |
| AC khác Test Case, UAT, RTM? | AC là điều kiện có thể quan sát; TC có setup/bước/expected/evidence; UAT do người nghiệp vụ xác nhận quá trình có phù hợp công việc; RTM nối nguồn tới output kiểm chứng và tìm gap. |
| Làm sao biết 100% trace không phải 100% chất lượng? | Trace chứng minh có liên kết ID; còn phải review ngữ nghĩa, kiểm thử thật, evidence, duyệt thay đổi. Phase 09 tìm 10 cặp UC–FR thiếu AC dù 48 FR trước đó đều có TC. |
| Bạn sẽ làm gì nếu quản lý muốn đổi chính sách 7 ngày thành 14? | Xác định hiệu lực và đối tượng áp dụng, đặc biệt hóa đơn cũ; đánh giá tác động BR-14, FR-23, BPMN/UC, snapshot policy, AC biên, RTM và UI. Chỉ cập nhật baseline sau xác nhận, lưu quyết định và phiên bản. |
| Prototype đã đạt yêu cầu chưa? | Mô phỏng nghiệp vụ bằng dữ liệu local, 21 test model và 56 tổ hợp template đạt; 145 TC/NT và 15 UAT chưa chạy. Chưa có backend/DB, auth thật, browser evidence hoặc production. |

**Không học thuộc chỉ số:** tự vẽ luồng trên giấy, thử demo, tính C/S/T/F bằng tay và giải thích một quyết định thiết kế. Nếu được hỏi về việc dùng AI, nói rõ phần trợ lý hỗ trợ và phần bạn đã trực tiếp đọc, kiểm tra, diễn giải, chỉnh sửa hoặc thực hành.
