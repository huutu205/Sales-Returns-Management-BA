# Hệ thống quản lý bán hàng và đổi trả

**Sales & Returns Management System (SRM)**

**Nguyễn Hữu Tú · BA Portfolio cá nhân · v1.0**

> Case study mô phỏng nghiệp vụ cửa hàng bán lẻ. Mục tiêu: chứng minh năng lực phân tích yêu cầu, mô hình hóa, thiết kế giải pháp, tiêu chí nghiệm thu và truy vết. Không phải phần mềm production hoặc dự án khảo sát doanh nghiệp thực tế.

[**Hướng dẫn trải nghiệm prototype**](docs/08-thiet-ke-giao-dien/06-huong-dan-demo.md) · [**Tài liệu đầy đủ 9 phase**](docs/README.md) · [**Báo cáo rà soát cuối**](docs/09-hoan-thien-portfolio/01-bao-cao-ra-soat.md)

## Bài toán và giải pháp

Cửa hàng giả định đang dùng các bảng tính rời rạc để theo dõi hóa đơn, tồn kho và đổi/trả. Nguy cơ lớn nhất không chỉ là tra cứu chậm, mà còn là trả quá số lượng đã mua, hoàn tiền trùng, đưa hàng lỗi vào tồn bán được và không rõ trách nhiệm phê duyệt.

Giải pháp đề xuất liên kết hóa đơn nguồn, quyền trả theo từng đơn vị, kết quả kiểm hàng, phê duyệt, nghĩa vụ hoàn và sổ biến động. Nhân viên chỉ thao tác đúng nhiệm vụ, theo trạng thái nguồn; không sửa giá lịch sử để xử lý sai lệch.

**Phạm vi:** một cửa hàng, một kho, kênh tại quầy; tiền mặt/chuyển khoản xác minh thủ công. Khách là stakeholder, không có tài khoản. Ngoài phạm vi: website mua hàng, đa chi nhánh, tích hợp ngân hàng/hóa đơn điện tử/kế toán và vận chuyển.

## Trải nghiệm prototype tiếng Việt

1. Tải repository: **Code → Download ZIP**.
2. Giải nén toàn bộ, mở `docs/prototype/index.html` bằng Chrome hoặc Edge.
3. Chuyển **Vai trò demo** ở đầu trang để xử lý cùng một hồ sơ theo từng bộ phận. Chọn **Khôi phục dữ liệu mẫu** để reset.

Không cần cài đặt, mật khẩu hoặc database. Chỉ dùng dữ liệu mẫu trong trình duyệt. Nếu localStorage bị chặn khi mở tệp, có thể chạy `python -m http.server 8000 --directory docs` rồi mở `http://localhost:8000/`.

[Danh mục mã prototype](docs/prototype/) · [Wireframe](docs/08-thiet-ke-giao-dien/03-wireframe.md) · [Sitemap](docs/08-thiet-ke-giao-dien/02-sitemap.md) · [8 hành trình demo](docs/08-thiet-ke-giao-dien/06-huong-dan-demo.md)

![Wireframe — Tiếp nhận yêu cầu đổi trả (khung bố cục, không phải ảnh chụp app)](docs/08-thiet-ke-giao-dien/preview/wf-ui-07.svg)

**Một ví dụ đáng demo:** hóa đơn E-01 giá trị 289.999 ₫, hai đơn vị sổ tay sau phân bổ giá trị lần lượt 87.000 và 86.999 ₫. Khi trả một, hệ thống tính đúng giá trị được phân bổ, không dùng giá niêm yết 100.000 ₫. Giữ vị trí để không trả trùng; kho xác nhận hàng, đổi trả chấp nhận, kế toán theo dõi khoản phải hoàn. Chi chưa rõ khóa lần chi mới.

[Quy tắc tính E-01](docs/02-yeu-cau-nghiep-vu/04-tinh-toan-va-doi-soat.md) → [BPMN TB03](docs/03-mo-hinh-quy-trinh/preview/to-be-03-tiep-nhan-phe-duyet.svg) → [UC-26/27/28](docs/05-use-case/dac-ta/06a-doi-tra-tiep-nhan.md) → [AC/TC](docs/07-tieu-chi-va-nghiem-thu/stories/06a-doi-tra-tiep-nhan.md).

## Vai trò và luồng nghiệp vụ

| Vai trò | Trách nhiệm |
|---|---|
| Thu ngân | Lập hóa đơn, giữ tồn, xác minh thu và thu thêm khi đổi |
| Nhân viên đổi trả | Tiếp nhận, kiểm tra điều kiện, gửi và chấp nhận yêu cầu |
| Nhân viên kho | Kiểm hàng khách, nhập/điều chỉnh tồn và giao nhận |
| Quản lý | Duyệt ngoại lệ độc lập, cấu hình, báo cáo |
| Kế toán | Xác minh thu/chi chưa rõ, hoàn từng phần và đối soát sai lệch |
| Quản trị hệ thống | Áp dụng quyền có căn cứ, tra cứu nhật ký |

Kho giữ hàng khách ở Q, không nhập B/U trước chấp nhận. Quyền trả và tồn thay thế được giữ nhất quán khi gửi. Ngoại lệ chính sách hoặc ngưỡng hoàn có duyệt độc lập; lỗi cứng không được bỏ qua. Tiền, hàng và trạng thái hoàn tất được quản lý riêng.

## Đầu ra BA — đọc theo mục tiêu

| Phase | Deliverable | Bằng chứng chính |
|---|---|---|
| 01 | Bối cảnh, Scope, Stakeholder | [Tổng quan](docs/01-khoi-tao/01-tong-quan-du-an.md) · [Phạm vi](docs/01-khoi-tao/02-pham-vi.md) |
| 02 | 19 BRQ, 37 Business Rules | [BRD](docs/02-yeu-cau-nghiep-vu/01-brd.md) · [Quy tắc](docs/02-yeu-cau-nghiep-vu/02-business-rules.md) · [Bảng quyết định](docs/02-yeu-cau-nghiep-vu/03-bang-quyet-dinh.md) |
| 03 | 2 AS-IS, 7 TO-BE BPMN | [AS-IS](docs/03-mo-hinh-quy-trinh/01-as-is.md) · [TO-BE](docs/03-mo-hinh-quy-trinh/02-to-be.md) |
| 04 | 48 FR, 15 NFR | [SRS](docs/04-dac-ta-yeu-cau/01-srs.md) · [FR](docs/04-dac-ta-yeu-cau/02-yeu-cau-chuc-nang.md) · [NFR](docs/04-dac-ta-yeu-cau/03-yeu-cau-phi-chuc-nang.md) |
| 05 | 46 Use Case, 11 sơ đồ | [Use Case](docs/05-use-case/01-tong-quat.md) · [Đặc tả](docs/05-use-case/dac-ta/) |
| 06 | 29 sơ đồ hệ thống/dữ liệu; 38 thực thể, 322 trường logic | [Activity/Sequence](docs/06-mo-hinh-he-thong/02-luong-he-thong.md) · [State](docs/06-mo-hinh-he-thong/03-mo-hinh-trang-thai.md) · [ERD](docs/06-mo-hinh-he-thong/04-thiet-ke-du-lieu.md) |
| 07 | 46 US, 130 AC, 145 TC/NT thiết kế, 15 UAT | [User Story/AC](docs/07-tieu-chi-va-nghiem-thu/02-user-story.md) · [Test Case](docs/07-tieu-chi-va-nghiem-thu/03-test-case.md) · [UAT](docs/07-tieu-chi-va-nghiem-thu/04-uat.md) · [RTM](docs/07-tieu-chi-va-nghiem-thu/05-rtm.md) |
| 08 | 18 màn hình, 10 Wireframe, UI/UX & prototype | [Sitemap](docs/08-thiet-ke-giao-dien/02-sitemap.md) · [UI/UX](docs/08-thiet-ke-giao-dien/04-uiux-spec.md) · [UI RTM](docs/08-thiet-ke-giao-dien/ui-rtm.csv) |
| 09 | Rà soát xuyên phase, CV, phỏng vấn | [Báo cáo](docs/09-hoan-thien-portfolio/01-bao-cao-ra-soat.md) · [Nhật ký sửa](docs/09-hoan-thien-portfolio/02-nhat-ky-ra-soat.md) · [CV](docs/09-hoan-thien-portfolio/03-noi-dung-cv.md) · [Phỏng vấn](docs/09-hoan-thien-portfolio/04-kich-ban-phong-van.md) |

[**RTM end-to-end (63 yêu cầu)**](docs/09-hoan-thien-portfolio/trace-end-to-end.csv) nối nguồn vấn đề/mục tiêu, BRQ/BR, FR/NFR, Use Case, mô hình, AC, Test Case, UAT và màn hình. Rà soát Phase 09 bổ sung 6 AC/TC cho 10 cặp UC–FR còn thiếu tiêu chí kiểm chứng trực tiếp.

## Kết quả kiểm tra và giới hạn

- 161/161 cặp UC–FR có AC trực tiếp; 48/48 FR có màn hình liên quan (28 minh họa cốt lõi, 20 một phần).
- 21/21 kiểm tra model prototype đạt; 56 tổ hợp màn hình/vai trò qua kiểm tra render bằng DOM harness. Không phải kết quả kiểm thử Chrome/Edge.
- 130 TC chức năng + 15 test NFR và 15 UAT **là thiết kế, chưa thực thi**. 15 NFR chưa nghiệm thu.
- Prototype chạy frontend offline, không có backend, DB, xác thực thật, giao dịch đồng thời hoặc chuyển tiền thật. Các con số chính sách/hiệu quả là giả định, không phải kết quả vận hành. GitHub Pages đã chuẩn bị thư mục tĩnh nhưng chưa xác nhận xuất bản.

[Lệnh kiểm tra và checklist](docs/09-hoan-thien-portfolio/05-checklist-ban-giao.md) · [Chi tiết phạm vi và vấn đề mở](docs/09-hoan-thien-portfolio/02-nhat-ky-ra-soat.md)

## Công cụ

Markdown · BPMN 2.0 XML · PlantUML (mã nguồn) · Graphviz (SVG) · HTML/CSS/JavaScript · Python/Node.js (kiểm tra) · Git/GitHub

**Portfolio:** [Nguyễn Hữu Tú](https://github.com/nguyenhuutu19082020)
