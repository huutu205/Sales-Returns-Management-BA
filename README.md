# Hệ thống quản lý bán hàng và đổi trả

**Sales and Returns Management System** · Dự án BA cá nhân · Phiên bản nghiên cứu 0.1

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

## Lộ trình BA Portfolio

| Phase | Đầu ra | Trạng thái nội dung |
|---|---|---|
| 01 | Project Overview, Scope, Stakeholder Analysis, Assumptions | Bản nháp đã soát xét; chờ xác nhận |
| 02 | BRD, Business Rules | Chưa thực hiện |
| 03 | AS-IS, TO-BE, BPMN | Chưa thực hiện |
| 04 | SRS, FR, NFR | Chưa thực hiện |
| 05 | Use Case Diagram, Use Case Specification | Chưa thực hiện |
| 06 | Activity, Sequence, State, ERD, Data Dictionary | Chưa thực hiện |
| 07 | User Story, Acceptance Criteria, UAT, RTM | Chưa thực hiện |
| 08 | Wireframe, Prototype tiếng Việt | Chưa thực hiện |
| 09 | Rà soát và hoàn thiện Portfolio | Chưa thực hiện |

## Cách đọc dự án

Đọc tài liệu theo thứ tự Phase 01, sau đó đối chiếu các mã vấn đề (P), mục tiêu (OBJ), phạm vi (SC) trong các phase tiếp theo. Không xem quy tắc giả định là chính sách thực tế. Mọi thay đổi phạm vi được ghi nhận và đánh giá ảnh hưởng trước khi cập nhật tài liệu.

## Phương pháp và công cụ dự kiến

Phân tích yêu cầu, mô hình hóa quy trình BPMN / UML, đặc tả yêu cầu, prototype, kiểm thử nghiệm thu và truy vết yêu cầu. Công cụ dự kiến: Markdown, PlantUML, Draw.io, Figma hoặc prototype web, Git/GitHub.
