# Phase 08 — Thiết kế giao diện và prototype tương tác

**Dự án BA cá nhân:** Nguyễn Hữu Tú · Bản thiết kế 0.8.

> **Bản bảo trì Phase 09 (0.8.1):** hiệu chỉnh giữ vị trí khi sửa hàng thay thế, nhật ký lý do hủy, ngày giao dịch khách và lỗi tính dự kiến. Xem [nhật ký rà soát](../09-hoan-thien-portfolio/02-nhat-ky-ra-soat.md).

## Mục tiêu và phạm vi

Chuyển các baseline Phase 02–07 thành trải nghiệm tiếng Việt để stakeholder giả định có thể review nghiệp vụ. Prototype chạy bằng HTML/CSS/JavaScript, không cần cài server, không yêu cầu tài khoản hoặc thông tin thật.

| Đầu ra | Tài liệu |
|---|---|
| Kiến trúc thông tin, 18 màn hình và menu theo vai trò | [Sitemap](02-sitemap.md) |
| 10 bố cục low-fidelity có SVG | [Wireframe](03-wireframe.md) |
| Hệ thống thiết kế, hành vi và ràng buộc | [UI/UX Specification](04-uiux-spec.md) |
| FR → UC → US → AC → TC → UAT → UI | [Truy vết](05-truy-vet-ui.md) · [CSV](ui-rtm.csv) |
| Hành trình demo liên vai trò | [Hướng dẫn](06-huong-dan-demo.md) |
| Bằng chứng kiểm tra và vấn đề còn mở | [Kiểm tra](07-kiem-tra-phase-08.md) |
| Prototype tương tác | [Mã nguồn](../prototype/) (mở index.html sau khi tải repo) |

## Quyết định thiết kế

- Ưu tiên desktop ở quầy và màn hình dữ liệu rộng; có CSS thích nghi màn hình nhỏ, bảng cuộn ngang.
- Một hồ sơ xuyên suốt luồng, không tách thành nhiều hồ sơ không liên quan khi đổi vai trò.
- Hành động chính hiển thị theo trạng thái và vai trò; hành động thay đổi dữ liệu quan trọng có xác nhận/căn cứ.
- Tiền VND, ngày dd/MM/yyyy; thời điểm mô phỏng cố định 20/12/2026 tại một cửa hàng, một ca C01 để tái hiện ví dụ baseline.
- Dữ liệu mẫu lưu bằng localStorage; chuyển vai trò dùng sessionStorage. Nút khôi phục đưa về fixture ban đầu. Không giữ nháp đang nhập khi chuyển vai trò.
- Phạm vi chưa triển khai: backend, DB, xác thực thật, phân quyền máy chủ, nhiều cửa hàng/ca, thanh toán thật, tích hợp ngoài, quy trình bảo mật/vận hành. Không công bố là MVP hoàn tất.

## Nguồn đầu vào

[BRD và Business Rules](../02-yeu-cau-nghiep-vu/) · [BPMN TO-BE](../03-mo-hinh-quy-trinh/) · [SRS](../04-dac-ta-yeu-cau/) · [46 Use Case](../05-use-case/) · [ERD và State](../06-mo-hinh-he-thong/) · [RTM gốc Phase 07](../07-tieu-chi-va-nghiem-thu/rtm.csv).

Không sửa baseline FR, quy tắc, UC hay trạng thái thực thi UAT trong phase này. Những phần đơn giản hóa là giới hạn của minh họa, không phải thay đổi yêu cầu nghiệp vụ.
