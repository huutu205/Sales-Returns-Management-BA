# Test Case — Danh mục kiểm thử thiết kế

TC chức năng xuất phát từ một AC, có dữ liệu/điều kiện cụ thể, bước chạy, kết quả kỳ vọng và gợi ý bằng chứng. NT kiểm thử NFR riêng. Mọi case **Chưa chạy**; không có kết quả thực tế.

| Nhóm | Tài liệu | TC |
|---|---|---:|
| Tài khoản, quyền và nhật ký | [TC nhóm 01](test-cases/01-tai-khoan.md) | 13 |
| Sản phẩm và chính sách giá | [TC nhóm 02](test-cases/02-san-pham.md) | 6 |
| Tồn kho và điều chỉnh | [TC nhóm 03](test-cases/03-ton-kho.md) | 10 |
| Hồ sơ khách hàng tùy chọn | [TC nhóm 04](test-cases/04-khach-hang.md) | 4 |
| Bán hàng, thu và hủy hóa đơn | [TC nhóm 05](test-cases/05-ban-hang.md) | 21 |
| Đổi/trả — Tiếp nhận và gửi yêu cầu | [TC nhóm 06a](test-cases/06a-doi-tra-tiep-nhan.md) | 22 |
| Đổi/trả — Thực hiện, hủy và bàn giao | [TC nhóm 06b](test-cases/06b-doi-tra-thuc-hien.md) | 21 |
| Phê duyệt ngoại lệ và hủy có tiền | [TC nhóm 07](test-cases/07-phe-duyet.md) | 6 |
| Hoàn tiền và đối soát | [TC nhóm 08](test-cases/08-hoan-tien.md) | 17 |
| Báo cáo và đối soát cuối ca | [TC nhóm 09](test-cases/09-bao-cao.md) | 10 |
| Phi chức năng | [NT-01–15](test-cases/nfr.md) | 15 |

**Tổng:** 130 TC chức năng + 15 NT = 145 case thiết kế, chưa chạy.

Dữ liệu lọc Excel: [test-cases.csv](test-cases/test-cases.csv). Chạy theo [kế hoạch nghiệm thu](04-uat.md), ghi kết quả thực chất vào [test-execution.csv](templates/test-execution.csv), lỗi vào [defect-log.csv](templates/defect-log.csv).
