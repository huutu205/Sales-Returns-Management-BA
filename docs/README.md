# Danh mục tài liệu — Sales & Returns Management

**Sales and Returns Management System** · Dự án BA cá nhân · Portfolio v1.0

Dự án mô phỏng bài toán quản lý bán hàng tại cửa hàng bán lẻ, từ lập hóa đơn, ghi nhận thanh toán và xuất kho đến tiếp nhận đổi/trả hàng, phê duyệt ngoại lệ, hoàn tiền và đối soát doanh thu.

> Đây là case study độc lập phục vụ BA Portfolio. Bối cảnh, chính sách và dữ liệu minh họa là giả định, chưa được khảo sát tại doanh nghiệp thực tế. Dự án chưa phải hệ thống vận hành thật.

## Bài toán

Dữ liệu hóa đơn, tồn kho và đổi trả phân tán khiến nhân viên mất thời gian kiểm tra, dễ tính sai số tiền hoàn hoặc cập nhật kho sai. Quản lý thiếu thông tin để theo dõi tiến độ, phân quyền phê duyệt và đối soát.

## Định hướng giải pháp

- Số hóa và liên kết hóa đơn, giao dịch thanh toán, sản phẩm và tồn kho.
- Kiểm tra điều kiện đổi/trả theo chính sách; quản lý cả trả một phần và đổi sản phẩm.
- Tách bước kiểm tra hàng, phê duyệt ngoại lệ và ghi nhận hoàn tiền; lưu vết thao tác.
- Đối chiếu số lượng, giá trị bán hàng, giá trị hoàn và biến động tồn kho trên báo cáo.
- Xây dựng prototype bằng tiếng Việt, ưu tiên giao diện sáng, ít màu, dễ thao tác.

## Tài liệu Phase 01

| Tài liệu | Nội dung |
|---|---|
| [Tổng quan và bối cảnh](01-khoi-tao/01-tong-quan-du-an.md) | Vấn đề, mục tiêu, chỉ số và tình huống minh họa |
| [Phạm vi nghiệp vụ](01-khoi-tao/02-pham-vi.md) | Phạm vi MVP, ngoài phạm vi, quy trình tổng quan |
| [Phân tích các bên liên quan](01-khoi-tao/03-stakeholders.md) | Vai trò, nhu cầu, trách nhiệm và quyền hạn dự kiến |
| [Giả định và vấn đề mở](01-khoi-tao/04-gia-dinh-va-van-de-mo.md) | Quyết định sơ bộ, rủi ro, câu hỏi khai thác yêu cầu |
| [Kế hoạch và kiểm tra Phase 01](01-khoi-tao/05-ke-hoach-va-kiem-tra.md) | Lộ trình, tiêu chí hoàn thành, kiểm tra nhất quán |

## Tài liệu Phase 02 — Phân tích yêu cầu nghiệp vụ

| Tài liệu | Nội dung |
|---|---|
| [BRD — Yêu cầu nghiệp vụ](02-yeu-cau-nghiep-vu/01-brd.md) | 19 yêu cầu có ưu tiên, stakeholder và truy vết |
| [Business Rules](02-yeu-cau-nghiep-vu/02-business-rules.md) | 37 quy tắc bán, đổi/trả, kho, duyệt, hoàn và báo cáo |
| [Bảng quyết định](02-yeu-cau-nghiep-vu/03-bang-quyet-dinh.md) | 7 nhóm bảng điều kiện, ngoại lệ và trạng thái |
| [Cách tính và đối soát](02-yeu-cau-nghiep-vu/04-tinh-toan-va-doi-soat.md) | 7 ví dụ tính giá trị trả, chênh lệch, hoàn tiền, doanh thu và tồn kho |
| [Quyết định và truy vết](02-yeu-cau-nghiep-vu/05-quyet-dinh-va-truy-vet.md) | Giải đáp 12 câu hỏi mở Phase 01; ma trận BRQ–BR |
| [Kiểm tra Phase 02](02-yeu-cau-nghiep-vu/06-kiem-tra-phase-02.md) | 24 tình huống review và checklist tài liệu |

## Tài liệu Phase 03 — AS-IS, TO-BE và BPMN

| Tài liệu | Nội dung |
|---|---|
| [AS-IS](03-mo-hinh-quy-trinh/01-as-is.md) | Hai quy trình hiện trạng giả lập và điểm đau |
| [TO-BE](03-mo-hinh-quy-trinh/02-to-be.md) | Bảy quy trình đề xuất, có bản xem SVG và tệp BPMN 2.0 chỉnh sửa |
| [Bàn giao và truy vết](03-mo-hinh-quy-trinh/03-ban-giao-va-truy-vet.md) | 15 điểm bàn giao, RACI, so sánh AS-IS → TO-BE, liên kết 19 BRQ |
| [Kiểm tra Phase 03](03-mo-hinh-quy-trinh/04-kiem-tra-phase-03.md) | 18 tình huống soát xét, kiểm tra mô hình và giới hạn |

Các sơ đồ nguồn đặt trong [bpmn/](03-mo-hinh-quy-trinh/bpmn/), ảnh xem trước trong [preview/](03-mo-hinh-quy-trinh/preview/). Mở bản SVG hoặc tệp BPMN để phóng to và đọc toàn bộ nhãn.

## Tài liệu Phase 04 — SRS, Functional Requirements và Non-functional Requirements

| Tài liệu | Nội dung |
|---|---|
| [SRS — Đặc tả yêu cầu hệ thống](04-dac-ta-yeu-cau/01-srs.md) | Mục đích, 9 phân hệ, tác nhân, ranh giới, ràng buộc và tiêu chí nghiệm thu |
| [Functional Requirements](04-dac-ta-yeu-cau/02-yeu-cau-chuc-nang.md) | 48 FR có quyền, ưu tiên và kiểm chứng tối thiểu |
| [Non-functional Requirements](04-dac-ta-yeu-cau/03-yeu-cau-phi-chuc-nang.md) | 15 NFR có mục tiêu và phương pháp kiểm tra |
| [Phân quyền và trạng thái](04-dac-ta-yeu-cau/04-phan-quyen-va-trang-thai.md) | Phạm vi 6 vai trò, vòng đời hóa đơn, đổi/trả, phê duyệt, thu/chi và bàn giao |
| [Dữ liệu và giao diện](04-dac-ta-yeu-cau/05-du-lieu-va-giao-dien.md) | Thông tin nghiệp vụ logic, kiểm soát nhập liệu, yêu cầu màn hình tiếng Việt |
| [Ma trận truy vết](04-dac-ta-yeu-cau/06-ma-tran-truy-vet.md) | 48 FR → 19 BRQ, 37 BR, 7 TO-BE; 15 NFR → mục tiêu |
| [Rà soát Phase 04](04-dac-ta-yeu-cau/07-kiem-tra-phase-04.md) | 26 tình huống review, 6 quyết định đặc tả và checklist |

Kiểm tra cấu trúc tài liệu: `python tools/validate_srs.py`. Các yêu cầu và mục tiêu NFR là baseline mô phỏng, chưa phải kết quả kiểm thử phần mềm.

## Tài liệu Phase 05 — Use Case Diagram và Use Case Specification

| Tài liệu | Nội dung |
|---|---|
| [Use Case tổng quát và phân nhóm](05-use-case/01-tong-quat.md) | 6 vai trò trực tiếp, 1 actor chung trừu tượng, 1 sơ đồ tổng quát và 10 sơ đồ nhóm |
| [Danh mục và ma trận truy vết UC–FR](05-use-case/02-danh-muc-va-truy-vet.md) | 46 UC, đủ 48 FR, giải thích 4 include và 2 extend |
| [Đặc tả Use Case](05-use-case/dac-ta/) | 10 tài liệu có tác nhân, kích hoạt, điều kiện, luồng chính và ngoại lệ |
| [Nguồn PlantUML](05-use-case/plantuml/) · [SVG xem trước](05-use-case/preview/) | 11 sơ đồ ở hai định dạng, cùng một mô hình |
| [Rà soát Phase 05](05-use-case/03-kiem-tra-phase-05.md) | 17 tình huống review, quyết định UML và tiêu chí cấu trúc |

Kiểm tra cấu trúc: `python tools/validate_use_cases.py`. SVG được dựng bằng Graphviz từ mô hình chung; nguồn PlantUML chỉnh sửa được, chưa render bằng PlantUML tại môi trường hiện có.

## Tài liệu Phase 06 — Mô hình hóa hệ thống và dữ liệu

| Tài liệu | Nội dung |
|---|---|
| [Tổng quan Phase 06](06-mo-hinh-he-thong/01-tong-quan.md) | Phạm vi, cách đọc, hướng dẫn tái tạo |
| [Activity & Sequence](06-mo-hinh-he-thong/02-luong-he-thong.md) | 8 Activity, 8 Sequence; bàn giao và kiểm soát ngoại lệ |
| [State Diagram](06-mo-hinh-he-thong/03-mo-hinh-trang-thai.md) | 8 vòng đời độc lập và bảng chuyển trạng thái |
| [ERD & thiết kế dữ liệu](06-mo-hinh-he-thong/04-thiet-ke-du-lieu.md) | 5 ERD, 16 ràng buộc toàn vẹn, quy ước kiểu dữ liệu |
| [Data Dictionary](06-mo-hinh-he-thong/dictionary/) | 4 nhóm, 38 thực thể, 322 trường |
| [Ma trận UC → mô hình → dữ liệu](06-mo-hinh-he-thong/05-truy-vet.md) | Truy vết 46 UC và 48 FR |
| [Soát xét Phase 06](06-mo-hinh-he-thong/06-kiem-tra-phase-06.md) | 20 kịch bản review, checklist và giới hạn |

[SVG xem trước](06-mo-hinh-he-thong/preview/) · [Nguồn Activity](06-mo-hinh-he-thong/activity/) · [Sequence](06-mo-hinh-he-thong/sequence/) · [State](06-mo-hinh-he-thong/state/) · [ERD](06-mo-hinh-he-thong/erd/).

Kiểm tra: `python tools/validate_system_models.py`. Đây là mô hình thiết kế logic, chưa phải ứng dụng/DDL đã triển khai hoặc kết quả UAT.

## Tài liệu Phase 07 — User Story, Acceptance Criteria, Test Case, UAT và RTM

| Tài liệu | Nội dung |
|---|---|
| [Tổng quan Phase 07](07-tieu-chi-va-nghiem-thu/01-tong-quan.md) | Phạm vi, quy ước ID, cách tái tạo |
| [User Story & Acceptance Criteria](07-tieu-chi-va-nghiem-thu/02-user-story.md) | 46 US, 130 AC Given–When–Then theo 10 nhóm |
| [Test Case](07-tieu-chi-va-nghiem-thu/03-test-case.md) | 130 TC chức năng và 15 NT, dữ liệu/bước/expected/bằng chứng |
| [Kế hoạch UAT](07-tieu-chi-va-nghiem-thu/04-uat.md) · [Kịch bản](07-tieu-chi-va-nghiem-thu/06-kich-ban-uat.md) | Phạm vi, 15 hành trình và 45 bước, điều kiện vào/ra, phân loại lỗi |
| [RTM](07-tieu-chi-va-nghiem-thu/05-rtm.md) · [CSV](07-tieu-chi-va-nghiem-thu/rtm.csv) | 63 yêu cầu; truy vết nguồn → UC/US/AC → TC/NT/UAT |
| [Dữ liệu thử](07-tieu-chi-va-nghiem-thu/07-du-lieu-kiem-thu.md) · [Biểu mẫu](07-tieu-chi-va-nghiem-thu/templates/) | Fixture, quy ước reset, kết quả thực thi, lỗi và ký nghiệm thu |
| [Soát xét](07-tieu-chi-va-nghiem-thu/08-kiem-tra-phase-07.md) | Truy vết 20 rủi ro Phase 06 và checklist |

Kiểm tra: `python tools/validate_acceptance.py`. **Tất cả 145 case và 15 UAT chưa chạy**; đây là bộ thiết kế nghiệm thu, không phải bằng chứng đã triển khai hoặc nghiệm thu MVP.

## Tài liệu Phase 08 — Sitemap, Wireframe, UI/UX và Prototype tương tác

**Trải nghiệm:** tải toàn bộ repository (Code → Download ZIP), giải nén rồi mở `docs/prototype/index.html` trên trình duyệt. Không cần cài đặt hoặc đăng nhập. Chọn vai trò demo để thực hiện và bàn giao các hồ sơ. Thư mục `docs` đã sẵn sàng phục vụ tĩnh; chưa xác nhận GitHub Pages đã xuất bản.

| Tài liệu | Nội dung |
|---|---|
| [Tổng quan Phase 08](08-thiet-ke-giao-dien/01-tong-quan.md) | Phạm vi, quyết định và giới hạn |
| [Sitemap](08-thiet-ke-giao-dien/02-sitemap.md) | 18 màn hình, 6 vai trò, cây điều hướng |
| [Wireframe](08-thiet-ke-giao-dien/03-wireframe.md) | 10 khung low-fidelity (SVG) |
| [UI/UX Specification](08-thiet-ke-giao-dien/04-uiux-spec.md) | Design system, dữ liệu và hành vi màn hình |
| [Truy vết UI](08-thiet-ke-giao-dien/05-truy-vet-ui.md) · [CSV](08-thiet-ke-giao-dien/ui-rtm.csv) | 48 FR → UC, US, AC, TC, UAT → UI; ghi rõ giới hạn |
| [Hướng dẫn demo](08-thiet-ke-giao-dien/06-huong-dan-demo.md) | 8 kịch bản nghiệp vụ qua nhiều vai trò |
| [Prototype](prototype/) · [Kiểm tra](08-thiet-ke-giao-dien/07-kiem-tra-phase-08.md) | HTML/CSS/JS; 21 test model sau rà soát (17 ở Phase 08), 56 tổ hợp render DOM harness |

**Lưu ý:** prototype frontend dữ liệu mẫu cục bộ, không phải hệ thống thật; chưa kiểm thử bố cục trên browser thực hoặc nghiệm thu MVP. Các TC/NT/UAT gốc vẫn chưa chạy.

## Tài liệu Phase 09 — Rà soát và hoàn thiện BA Portfolio

| Tài liệu | Nội dung |
|---|---|
| [Báo cáo cuối](09-hoan-thien-portfolio/01-bao-cao-ra-soat.md) | Rà soát 8 phase và trạng thái kiểm tra |
| [Nhật ký sửa đổi](09-hoan-thien-portfolio/02-nhat-ky-ra-soat.md) | 6 AC/TC bổ sung, lỗi mô phỏng, quyết định và khoảng trống |
| [RTM xuyên phase](09-hoan-thien-portfolio/trace-end-to-end.csv) | 63 dòng nối P/OBJ/BRQ/BR → FR/NFR → UC, mô hình, AC/TC/UAT, UI |
| [Nội dung CV](09-hoan-thien-portfolio/03-noi-dung-cv.md) | Bullet tiếng Việt và tiếng Anh |
| [Kịch bản phỏng vấn](09-hoan-thien-portfolio/04-kich-ban-phong-van.md) | Giới thiệu, demo 3–5 phút và câu hỏi |
| [Checklist bàn giao](09-hoan-thien-portfolio/05-checklist-ban-giao.md) | Lệnh kiểm tra, tự review, xuất bản Pages |

[← Về README dự án](../README.md)

## Lộ trình BA Portfolio

| Phase | Đầu ra | Trạng thái nội dung |
|---|---|---|
| 01 | Project Overview, Scope, Stakeholder Analysis, Assumptions | Đã soát xét; giả định được phát triển trong Phase 02 |
| 02 | BRD, Business Rules, Decision Tables | Hoàn thành tài liệu baseline mô phỏng, đã soát xét |
| 03 | AS-IS, TO-BE, BPMN | Hoàn thành 9 mô hình, đã soát xét tài liệu |
| 04 | SRS, FR, NFR | Hoàn thành 7 tài liệu, đã soát xét baseline |
| 05 | Use Case Diagram, Use Case Specification | Hoàn thành 46 UC, 11 sơ đồ và đặc tả; đã soát xét tài liệu |
| 06 | Activity, Sequence, State, ERD, Data Dictionary | Hoàn thành 29 sơ đồ, 38 thực thể, 322 trường và truy vết 46 UC |
| 07 | User Story, Acceptance Criteria, Test Case, UAT, RTM | Hoàn thành 46 US, 130 AC, 145 case, 15 UAT và RTM 63 yêu cầu; chưa thực thi |
| 08 | Sitemap, Wireframe, UI/UX, Prototype tiếng Việt | Hoàn thành 18 màn hình, 10 khung, truy vết 48 FR; mô phỏng frontend |
| 09 | Rà soát và hoàn thiện Portfolio | Hoàn thành bộ tài liệu, bổ sung AC/TC, sửa model minh họa, chuẩn bị CV/phỏng vấn; chưa nghiệm thu MVP |

## Cách đọc dự án

Đọc tài liệu theo thứ tự Phase 01, sau đó đối chiếu các mã vấn đề (P), mục tiêu (OBJ), phạm vi (SC), yêu cầu nghiệp vụ (BRQ) và quy tắc (BR) ở Phase 02. Không xem quy tắc giả định là chính sách thực tế. Mọi thay đổi phạm vi được ghi nhận và đánh giá ảnh hưởng trước khi cập nhật tài liệu.

## Phương pháp và công cụ sử dụng

Phân tích yêu cầu, mô hình hóa quy trình BPMN / UML, đặc tả yêu cầu, prototype, kiểm thử nghiệm thu và truy vết yêu cầu. Công cụ: Markdown, BPMN XML, PlantUML (mã nguồn), Graphviz (SVG), HTML/CSS/JavaScript, Python/Node.js và Git/GitHub.
