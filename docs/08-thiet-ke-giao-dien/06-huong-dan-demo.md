# Hướng dẫn trải nghiệm prototype

## Mở ứng dụng

1. Trên [GitHub repository](https://github.com/nguyenhuutu19082020/Sales-Returns-Management-BA), bấm **Code → Download ZIP** và giải nén toàn bộ.
2. Mở **docs/prototype/index.html** bằng Chrome, Edge hoặc Firefox hiện đại. Không cần npm, database hay tài khoản.
3. Bắt đầu ở vai trò Quản lý. Dùng dropdown **Vai trò demo** ở đầu trang để bàn giao công việc giữa các vai trò mà không mất hồ sơ đã lưu.
4. Bấm **Khôi phục dữ liệu mẫu** để bắt đầu lại. Nếu trình duyệt chặn localStorage khi mở file, dữ liệu trong phiên vẫn dùng được; có thể chạy máy chủ tĩnh bằng `python -m http.server 8000 --directory docs` từ thư mục repo rồi vào `http://localhost:8000/`.

Có thể phục vụ thư mục docs bằng GitHub Pages để có đường dẫn web công khai. Bản repo đã chuẩn bị index.html ở docs; chưa xác nhận việc xuất bản Pages. Không nhầm trang mã nguồn GitHub với link ứng dụng đang chạy.

## Demo nhanh 8–12 phút

| Kịch bản | Thao tác | Kết quả mong đợi |
|---|---|---|
| 1. Bán hàng chuẩn | TN → Bán hàng tại quầy → thêm ST-A × 2 (ưu đãi dòng), BN-B × 1 → giảm 10.001 ₫ → chốt giữ tồn → ghi nhận thu đúng A → hoàn tất; KHO xác nhận giao | G=300.000, A=289.999; phân bổ vị trí ST-A 87.000/86.999; B và R thay đổi đúng bước; hóa đơn hoàn tất |
| 2. Trả một phần | DT → Đổi trả → tiếp nhận HD-E01, ST-A × 1, lý do → KHO kiểm 1 đạt → DT gửi và chấp nhận (trả thuần đã nhận đủ, không giao hàng thay thế) | C=87.000; Q tăng ở kiểm; quyền trả giữ khi gửi và giảm khi chấp nhận; tạo nghĩa vụ hoàn; không lấy giá niêm yết 100.000 |
| 3. Đổi đắt hơn | DT → HD-DOI, trả ST-A × 1, chọn BN-120 × 1 → KHO kiểm → DT gửi → TN ghi nhận thu thêm 20.000 → DT chấp nhận → KHO bàn giao | C=100.000, S=120.000, T=20.000, F=0; hóa đơn đổi liên kết nguồn |
| 4. Ngoại lệ | QL → Phê duyệt, chọn hồ sơ HD-DUYET (dữ liệu có sẵn) → xem lý do, F, X → duyệt hoặc từ chối kèm căn cứ | Không tự duyệt ở DT; khi từ chối, trả hàng khách và giải phóng giữ theo trạng thái |
| 5. Hoàn tiền từng phần | KT → Hoàn tiền & đối soát → chọn nghĩa vụ từ HD-HOAN (N=300.000; mẫu đã chấp nhận) → nếu chưa đủ bàn giao, KHO xác nhận trên hồ sơ nguồn → chuẩn bị 100.000 → ghi kết quả chưa rõ → đối soát đã chi hợp lệ → tiếp tục 200.000 | N cố định; H giữ trong lần chưa rõ; P tăng khi xác minh; chỉ đóng khi P=N, H=0 và điều kiện bàn giao thỏa mãn |
| 6. Thu chưa rõ | KT → Hóa đơn → chọn hóa đơn mẫu trạng thái cần đối soát (SKU TUI-A) → đối soát xác nhận chưa thu → TN hủy hoặc tiếp tục | Không thu lần nữa trong lúc chưa rõ; không ghi doanh số khi hủy trước hoàn tất |
| 7. Kho | QL → duyệt phiếu điều chỉnh mẫu BN-B → KHO → Kho hàng → áp dụng phiếu đã duyệt, xem sổ | Không trực tiếp sửa B/R/U; ghi phiếu, quyết định, biến động có nguồn |
| 8. Báo cáo | QL → Tổng quan / Báo cáo → xem doanh số, giá trị trả, doanh thu thuần và dòng tiền; đối chiếu nhật ký | Doanh thu nghiệp vụ không đồng nhất với tiền thực thu trừ thực chi |

Các hành trình trên là hướng dẫn tự review dựa trên fixture và logic; không phải UAT đã được người dùng doanh nghiệp ký duyệt. Reset giữa các kịch bản nếu muốn giữ số liệu gốc. Chỉ nhập dữ liệu giả, không nhập số điện thoại, tên khách hoặc chứng từ thật.

## Cách trình bày khi phỏng vấn

Giải thích trước vấn đề nghiệp vụ, demo một luồng chuẩn và một ngoại lệ (thu chưa rõ hoặc hoàn chưa rõ), rồi mở RTM để chứng minh yêu cầu → màn hình → tiêu chí nghiệm thu. Trình bày đúng vai trò: thiết kế BA và prototype frontend minh họa, không nhận là đã triển khai POS thật.
