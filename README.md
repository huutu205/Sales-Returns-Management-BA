# Hệ thống quản lý bán hàng và đổi trả

**Sales and Returns Management System** · Dự án BA cá nhân · Phiên bản nghiên cứu 0.3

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
| [Tổng quan và bối cảnh](docs/01-khoi-tao/01-tong-quan-du-an.md) | Vấn đề, mục tiêu, chỉ số và tình huống minh họa |
| [Phạm vi nghiệp vụ](docs/01-khoi-tao/02-pham-vi.md) | Phạm vi MVP, ngoài phạm vi, quy trình tổng quan |
| [Phân tích các bên liên quan](docs/01-khoi-tao/03-stakeholders.md) | Vai trò, nhu cầu, trách nhiệm và quyền hạn dự kiến |
| [Giả định và vấn đề mở](docs/01-khoi-tao/04-gia-dinh-va-van-de-mo.md) | Quyết định sơ bộ, rủi ro, câu hỏi khai thác yêu cầu |
| [Kế hoạch và kiểm tra Phase 01](docs/01-khoi-tao/05-ke-hoach-va-kiem-tra.md) | Lộ trình, tiêu chí hoàn thành, kiểm tra nhất quán |

## Tài liệu Phase 02 — Phân tích yêu cầu nghiệp vụ

| Tài liệu | Nội dung |
|---|---|
| [BRD — Yêu cầu nghiệp vụ](docs/02-yeu-cau-nghiep-vu/01-brd.md) | 19 yêu cầu có ưu tiên, stakeholder và truy vết |
| [Business Rules](docs/02-yeu-cau-nghiep-vu/02-business-rules.md) | 37 quy tắc bán, đổi/trả, kho, duyệt, hoàn và báo cáo |
| [Bảng quyết định](docs/02-yeu-cau-nghiep-vu/03-bang-quyet-dinh.md) | 7 nhóm bảng điều kiện, ngoại lệ và trạng thái |
| [Cách tính và đối soát](docs/02-yeu-cau-nghiep-vu/04-tinh-toan-va-doi-soat.md) | 7 ví dụ tính giá trị trả, chênh lệch, hoàn tiền, doanh thu và tồn kho |
| [Quyết định và truy vết](docs/02-yeu-cau-nghiep-vu/05-quyet-dinh-va-truy-vet.md) | Giải đáp 12 câu hỏi mở Phase 01; ma trận BRQ–BR |
| [Kiểm tra Phase 02](docs/02-yeu-cau-nghiep-vu/06-kiem-tra-phase-02.md) | 24 tình huống review và checklist tài liệu |

## Tài liệu Phase 03 — AS-IS, TO-BE và BPMN

| Tài liệu | Nội dung |
|---|---|
| [AS-IS](docs/03-mo-hinh-quy-trinh/01-as-is.md) | Hai quy trình hiện trạng giả lập và điểm đau |
| [TO-BE](docs/03-mo-hinh-quy-trinh/02-to-be.md) | Bảy quy trình đề xuất, có bản xem SVG và tệp BPMN 2.0 chỉnh sửa |
| [Bàn giao và truy vết](docs/03-mo-hinh-quy-trinh/03-ban-giao-va-truy-vet.md) | 15 điểm bàn giao, RACI, so sánh AS-IS → TO-BE, liên kết 19 BRQ |
| [Kiểm tra Phase 03](docs/03-mo-hinh-quy-trinh/04-kiem-tra-phase-03.md) | 18 tình huống soát xét, kiểm tra mô hình và giới hạn |

Các sơ đồ nguồn đặt trong [bpmn/](docs/03-mo-hinh-quy-trinh/bpmn/), ảnh xem trước trong [preview/](docs/03-mo-hinh-quy-trinh/preview/). Mở bản SVG hoặc tệp BPMN để phóng to và đọc toàn bộ nhãn.

## Lộ trình BA Portfolio

| Phase | Đầu ra | Trạng thái nội dung |
|---|---|---|
| 01 | Project Overview, Scope, Stakeholder Analysis, Assumptions | Đã soát xét; giả định được phát triển trong Phase 02 |
| 02 | BRD, Business Rules, Decision Tables | Hoàn thành tài liệu baseline mô phỏng, đã soát xét |
| 03 | AS-IS, TO-BE, BPMN | Hoàn thành 9 mô hình, đã soát xét tài liệu |
| 04 | SRS, FR, NFR | Chưa thực hiện |
| 05 | Use Case Diagram, Use Case Specification | Chưa thực hiện |
| 06 | Activity, Sequence, State, ERD, Data Dictionary | Chưa thực hiện |
| 07 | User Story, Acceptance Criteria, UAT, RTM | Chưa thực hiện |
| 08 | Wireframe, Prototype tiếng Việt | Chưa thực hiện |
| 09 | Rà soát và hoàn thiện Portfolio | Chưa thực hiện |

## Cách đọc dự án

Đọc tài liệu theo thứ tự Phase 01, sau đó đối chiếu các mã vấn đề (P), mục tiêu (OBJ), phạm vi (SC), yêu cầu nghiệp vụ (BRQ) và quy tắc (BR) ở Phase 02. Không xem quy tắc giả định là chính sách thực tế. Mọi thay đổi phạm vi được ghi nhận và đánh giá ảnh hưởng trước khi cập nhật tài liệu.

## Phương pháp và công cụ dự kiến

Phân tích yêu cầu, mô hình hóa quy trình BPMN / UML, đặc tả yêu cầu, prototype, kiểm thử nghiệm thu và truy vết yêu cầu. Công cụ dự kiến: Markdown, PlantUML, Draw.io, Figma hoặc prototype web, Git/GitHub.
