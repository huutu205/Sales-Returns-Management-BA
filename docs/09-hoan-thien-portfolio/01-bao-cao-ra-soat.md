# Phase 09 — Báo cáo rà soát và hoàn thiện Portfolio

**Dự án:** Sales & Returns Management (SRM) · Nguyễn Hữu Tú · **Portfolio v1.0** · 21/12/2026

**Kết luận:** hoàn thành bộ tài liệu phân tích, thiết kế và prototype mô phỏng phục vụ ứng tuyển BA Intern. Không kết luận phần mềm MVP đã sẵn sàng vận hành. Đây là kết quả rà soát kỹ thuật/nội dung của case study, chưa có xác nhận của doanh nghiệp.

## 1. Đối chiếu đầu ra từ Phase 01 đến Phase 08

| Nguồn | Kiểm tra | Kết quả / bằng chứng |
|---|---|---|
| [01 — Bối cảnh và phạm vi](../01-khoi-tao/) | 6 vấn đề, 6 mục tiêu, 9 phạm vi, 7 stakeholder; hiểu khách là stakeholder, không phải tài khoản | Truy vết đủ tới baseline; phạm vi một điểm bán, một kho |
| [02 — BRD / BR](../02-yeu-cau-nghiep-vu/) | 19 BRQ, 37 BR, chính sách và ngoại lệ | Tất cả BRQ/BR có yêu cầu hệ thống liên quan |
| [03 — BPMN](../03-mo-hinh-quy-trinh/) | 2 AS-IS, 7 TO-BE; cấu trúc XML/điểm bàn giao | 9 mô hình có bản nguồn và SVG; validator BPMN đạt |
| [04 — SRS](../04-dac-ta-yeu-cau/) | 48 FR và 15 NFR, phân quyền, nguồn quy tắc | Không có mã yêu cầu bị bỏ khỏi RTM |
| [05 — Use Case](../05-use-case/) | 46 UC, 6 vai trò trực tiếp, 1 actor chung trừu tượng; 11 sơ đồ | Kiểm tra đủ ID, quan hệ và 161 cặp UC–FR; không nối include đăng nhập hàng loạt |
| [06 — Hệ thống / dữ liệu](../06-mo-hinh-he-thong/) | 8 Activity, 8 Sequence, 8 State, 5 ERD; 38 thực thể logic, 322 trường | 46 UC có truy vết dữ liệu, FR giữ nguyên; nguồn mô hình và bản xem SVG |
| [07 — Yêu cầu và nghiệm thu](../07-tieu-chi-va-nghiem-thu/) | 46 US, 130 AC, 130 TC chức năng + 15 NT, 15 UAT / 45 bước | Thêm 6 AC/TC; 161/161 cặp UC–FR có AC trực tiếp. Mọi TC/NT/UAT vẫn Chưa chạy |
| [08 — UI/UX](../08-thiet-ke-giao-dien/) | 18 màn hình, 10 Wireframe, 6 vai trò; UI RTM | 48/48 FR được ánh xạ; 28 mức “Mô phỏng”, 20 mức “Một phần”; không đồng nghĩa 48 FR đã đạt |

[Danh mục toàn bộ tài liệu](../README.md) · [Chi tiết thay đổi](02-nhat-ky-ra-soat.md).

## 2. Truy vết xuyên phase

[Trace end-to-end (CSV)](trace-end-to-end.csv) chứa 63 dòng yêu cầu; được tạo lại từ mã nguồn dữ liệu Phase 01–08, không tự nhập lại ID. Các cột đọc từ trái sang phải:

- **FR:** P → OBJ → SC/ST (qua BRQ) → BRQ → BR → TB → UC → mô hình và dữ liệu logic liên hệ qua UC → US/AC → TC → UAT liên quan → UI và mức minh họa.
- **NFR:** P/OBJ → BR → FR trọng yếu → NT và UAT liên quan (nếu có). Không ép NFR thành Use Case hoặc màn hình riêng.
- Cột mô hình/dữ liệu là hợp các mô hình và thực thể gắn với UC liên quan, không khẳng định mọi bảng đều được dùng trực tiếp của từng FR. Không có sơ đồ riêng vẫn có đặc tả UC; “—” là không áp dụng, không phải mã thiếu.
- RTM ghi trạng thái nghiệm thu đích; mức “Mô phỏng” không đồng nghĩa hoàn tất tất cả AC. Không lấy kết quả test model để tô xanh TC/NT/UAT.

### Một đường truy vết có thể trình bày khi phỏng vấn

| Lớp | Bằng chứng |
|---|---|
| Vấn đề và mục tiêu | [P-03 / OBJ-03](../01-khoi-tao/01-tong-quan-du-an.md): nguy cơ trả vượt/hoàn trùng |
| Nhu cầu/quy tắc | [BRQ-09/10](../02-yeu-cau-nghiep-vu/01-brd.md) · [BR-16/17](../02-yeu-cau-nghiep-vu/02-business-rules.md): quyền trả còn lại, giá phân bổ |
| Quy trình | [TB03 tiếp nhận và duyệt](../03-mo-hinh-quy-trinh/preview/to-be-03-tiep-nhan-phe-duyet.svg) |
| Yêu cầu chức năng | [FR-24, FR-27, FR-28](../04-dac-ta-yeu-cau/02-yeu-cau-chuc-nang.md): tính/giữ/thay nhất quán |
| Use Case | [UC-26/27/28](../05-use-case/dac-ta/06a-doi-tra-tiep-nhan.md) |
| Mô hình | [AD-03](../06-mo-hinh-he-thong/preview/ad-03.svg), [SD-03](../06-mo-hinh-he-thong/preview/sd-03.svg), DON_VI_PHAN_BO, GIU_QUYEN_TRA |
| Nghiệm thu | [AC-28.01, AC-27.04](../07-tieu-chi-va-nghiem-thu/stories/06a-doi-tra-tiep-nhan.md) → [TC tương ứng](../07-tieu-chi-va-nghiem-thu/test-cases/06a-doi-tra-tiep-nhan.md); thiết kế chưa chạy |
| UI | UI-07 / UI-08: [Sitemap](../08-thiet-ke-giao-dien/02-sitemap.md); kiểm thử model P18 kiểm tra một phần tình huống sửa |

## 3. Kiểm tra đã thực hiện

| Hạng mục | Kết quả | Phạm vi |
|---|---|---|
| Các validator BPMN, SRS, UC, system model | PASS | Cấu trúc tài liệu, ID, liên kết, quan hệ cơ bản |
| Acceptance / RTM | PASS | Số lượng, cặp UC–FR, AC/TC và dữ liệu kỳ vọng, mọi trạng thái chưa chạy |
| Prototype trace + cross-phase portfolio | PASS | 18 UI, 48 FR, 63 dòng RTM hợp nhất; quyền menu/route khớp danh mục |
| Model JavaScript | 21/21 PASS | P01–P21; rollback state khi action sai, phép tính và chặn thao tác |
| Template render | 56 tổ hợp vai trò/màn hình + một kiểm tra lỗi dự kiến | DOM harness tối giản, không phải Chrome/Edge |
| Kiểm thử trên browser thật, thiết bị, accessibility | Chưa thực hiện | Chromium wrapper báo thiếu executable; không có bằng chứng tương tác pixel/chuột thật |
| 145 TC/NT, 15 UAT | Chưa chạy | Thiết kế nghiệm thu cho MVP, không ký đạt |

[Nhật ký lệnh và kết quả thực tế](validation-results.txt).

Chạy lại: `python tools/validate_portfolio.py`, `node tools/test_prototype.js` và từng validator Phase 03–08 (xem [checklist](05-checklist-ban-giao.md)). Kiểm tra đường dẫn Markdown nội bộ, không kiểm chứng mọi liên kết URL bên ngoài hay neo tiêu đề. Bản .puml là mã nguồn; các SVG ở Phase 05–06 được tạo độc lập bằng Graphviz từ mô hình. Chưa chạy PlantUML runtime.

## 4. Những điều có thể và không thể khẳng định

**Có bằng chứng:** phân tích yêu cầu, mô hình hóa, logic tiền/kho, thiết kế ngoại lệ, criterion/test design, truy vết và prototype tương tác. Không tuyên bố phỏng vấn stakeholder doanh nghiệp, sản phẩm chạy production, tích hợp thanh toán ngân hàng, cơ sở dữ liệu vật lý, phân quyền thật, kiểm thử tải/đồng thời/bảo mật hay tỷ lệ cải thiện kinh doanh.

**Quyết định giả lập:** D+7 và ngưỡng F>0, X>2 triệu; không coi là chính sách thực tế. Giao diện chọn vai trò thay đăng nhập thật; một cửa hàng/ca mẫu, thời gian fixture cố định. Phase 01 là bản dự thảo (bảng màu dự kiến khác nhẹ so với thiết kế Phase 08); design token Phase 08 là quyết định UI hiện hành, không thay đổi nghiệp vụ. Phase 02–06 giữ nguyên baseline trong lần rà soát này.

**Mức sẵn sàng:** sẵn sàng chia sẻ bộ tài liệu Portfolio và tự demo cục bộ; chỉ đưa link web công khai vào CV sau khi tự kiểm tra GitHub Pages thực sự mở được.
