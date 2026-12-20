# Kiểm tra Phase 08

> Kết quả lịch sử tại Phase 08. Bản rà soát Phase 09 nâng test model lên 21 và tập thiết kế Phase 07 lên 145 case; xem [báo cáo cuối](../09-hoan-thien-portfolio/01-bao-cao-ra-soat.md). Không đổi kết quả Phase 08 thành UAT thực tế.

## Phạm vi kiểm tra thực tế

| Kiểm tra | Kết quả |
|---|---|
| 18 ID màn hình/route, 48 FR truy vết về baseline Phase 07, 10 Wireframe SVG | Kiểm tra cấu trúc bằng validate_prototype.py |
| Node: tính giảm giá, bán, đổi/trả, kho, hoàn và bảo vệ dữ liệu khi thao tác sai | 17 kịch bản model PASS bằng test_prototype.js |
| Node VM: sinh markup và route ở 56 tổ hợp vai trò/màn hình | PASS; DOM harness giản lược, không phải browser |
| Wireframe + sitemap | SVG đã raster hóa và xem montage; nhãn, các vùng bố cục chính đọc được |
| Browser thật / mobile / keyboard | Chưa kiểm chứng: môi trường thiếu Chromium executable |
| UAT doanh nghiệp, 124 TC chức năng và 15 NT ở Phase 07 | Chưa chạy; không đổi trạng thái RTM |
| NFR bảo mật, hiệu năng, khả dụng, đồng thời, khôi phục | Chưa nghiệm thu; prototype không có hạ tầng vận hành thật |

## Kiểm tra lại

Từ root repo:

- `python tools/validate_prototype.py`
- `node tools/test_prototype.js`

Không cần npm install. Kịch bản P01–P17 là test hồi quy cho model giả lập, không tương đương với TC/NT trong Phase 07. Mỗi lần transaction sai được kiểm tra không làm thay đổi state nguồn. Các lượt render kiểm tra không có thông báo lỗi sinh template, không kiểm tra bố cục pixel, event chuột thật hoặc accessibility toàn diện.

## Vấn đề mở trước khi công bố MVP

1. Kiểm tra Chrome/Edge desktop, điện thoại, bàn phím, focus và khả năng đọc.
2. Chuyển model local sang API/DB, transaction thực, idempotency và RBAC máy chủ.
3. Hoàn thiện khóa, thu hồi tài khoản, quản trị nhóm/phiên bản giá, điều kiện đổi trả theo thời điểm và xử lý nhiều ca.
4. Hoàn thiện nhận/trả/giao từng phần, xử lý chứng từ và sự việc theo vòng đời đầy đủ.
5. Chạy lại tất cả TC/NT/UAT trên môi trường triển khai, lưu evidence và phản hồi stakeholder.
