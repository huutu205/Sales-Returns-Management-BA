# Danh mục Use Case và ma trận truy vết

**Phiên bản 0.5.** Đọc cùng [FR](../04-dac-ta-yeu-cau/02-yeu-cau-chuc-nang.md), [NFR](../04-dac-ta-yeu-cau/03-yeu-cau-phi-chuc-nang.md), [ma trận quyền](../04-dac-ta-yeu-cau/04-phan-quyen-va-trang-thai.md) và [TO-BE](../03-mo-hinh-quy-trinh/02-to-be.md).

## 1. Danh mục UC → FR

| ID | Mục tiêu / hành vi | Tác nhân chính (phối hợp) | FR liên quan |
|---|---|---|---|
| [UC-01](dac-ta/01-tai-khoan.md) | Đăng nhập | NV | FR-01, FR-03 |
| [UC-02](dac-ta/01-tai-khoan.md) | Đăng xuất | NV | FR-01, FR-03 |
| [UC-03](dac-ta/01-tai-khoan.md) | Xác nhận yêu cầu cấp quyền | QL | FR-02, FR-03, FR-04 |
| [UC-04](dac-ta/01-tai-khoan.md) | Quản lý tài khoản và quyền | QT | FR-02, FR-03, FR-04 |
| [UC-05](dac-ta/01-tai-khoan.md) | Tra cứu nhật ký | QL, KT, QT | FR-04, FR-03 |
| [UC-06](dac-ta/02-san-pham.md) | Quản lý nhóm và SKU | QL | FR-05, FR-04 |
| [UC-07](dac-ta/02-san-pham.md) | Cấu hình giá và chính sách nhóm | QL | FR-06, FR-04 |
| [UC-08](dac-ta/02-san-pham.md) | Tra cứu sản phẩm | TN, DT, KHO, QL | FR-07, FR-08 |
| [UC-09](dac-ta/03-ton-kho.md) | Tra cứu tồn và sổ kho | KHO, QL, TN, DT | FR-08, FR-07 |
| [UC-10](dac-ta/03-ton-kho.md) | Ghi nhập tồn | KHO | FR-09, FR-04 |
| [UC-11](dac-ta/03-ton-kho.md) | Đề nghị điều chỉnh tồn | KHO | FR-10, FR-04 |
| [UC-12](dac-ta/03-ton-kho.md) | Duyệt điều chỉnh tồn | QL | FR-10, FR-03, FR-04 |
| [UC-13](dac-ta/03-ton-kho.md) | Thực hiện điều chỉnh đã duyệt | KHO | FR-11, FR-04 |
| [UC-14](dac-ta/04-khach-hang.md) | Quản lý hồ sơ khách tùy chọn | TN, DT, QL | FR-12, FR-03, FR-04 |
| [UC-15](dac-ta/04-khach-hang.md) | Rà soát thông tin khách | QL | FR-12, FR-04 |
| [UC-16](dac-ta/05-ban-hang.md) | Lập hóa đơn nháp | TN | FR-13, FR-14, FR-12 |
| [UC-17](dac-ta/05-ban-hang.md) | Chốt hóa đơn và giữ tồn | TN | FR-14, FR-15 |
| [UC-18](dac-ta/05-ban-hang.md) | Ghi nhận và xác minh thu | TN | FR-16, FR-17 |
| [UC-19](dac-ta/05-ban-hang.md) | Hoàn tất bán | TN | FR-18, FR-14, FR-15, FR-16 |
| [UC-20](dac-ta/05-ban-hang.md) | Tra cứu hóa đơn và chứng từ | TN, DT, QL, KT, KHO | FR-19, FR-24 |
| [UC-21](dac-ta/05-ban-hang.md) | Hủy bán chưa hoàn tất | TN (KT) | FR-20, FR-17, FR-38, FR-44 |
| [UC-22](dac-ta/05-ban-hang.md) | Đối soát thu chưa rõ hoặc sai số | KT (TN, DT) | FR-17, FR-16, FR-32, FR-20, FR-33, FR-04 |
| [UC-23](dac-ta/06a-doi-tra-tiep-nhan.md) | Tiếp nhận yêu cầu đổi/trả | DT | FR-21, FR-23, FR-24, FR-12 |
| [UC-24](dac-ta/06a-doi-tra-tiep-nhan.md) | Kiểm tra và giữ hàng khách | KHO | FR-22, FR-23, FR-36 |
| [UC-25](dac-ta/06a-doi-tra-tiep-nhan.md) | Chọn hàng thay thế (extend) | DT | FR-25, FR-26 |
| [UC-26](dac-ta/06a-doi-tra-tiep-nhan.md) | Gửi yêu cầu đổi/trả | DT | FR-23, FR-24, FR-25, FR-26, FR-27, FR-29 |
| [UC-27](dac-ta/06a-doi-tra-tiep-nhan.md) | Sửa yêu cầu đã gửi | DT | FR-28, FR-23, FR-24, FR-25, FR-26, FR-27, FR-29, FR-30 |
| [UC-28](dac-ta/06a-doi-tra-tiep-nhan.md) | Tính và giữ hạn mức đổi/trả (include) | — | FR-23, FR-24, FR-25, FR-26, FR-27, FR-28, FR-29 |
| [UC-29](dac-ta/06b-doi-tra-thuc-hien.md) | Từ chối hoặc hủy trước chấp nhận | DT (KT, KHO) | FR-31, FR-33, FR-17, FR-28, FR-38, FR-44 |
| [UC-30](dac-ta/06b-doi-tra-thuc-hien.md) | Thu thêm tiền khi đổi | TN | FR-32, FR-16, FR-17 |
| [UC-31](dac-ta/06b-doi-tra-thuc-hien.md) | Chấp nhận trả hàng | DT | FR-34, FR-38, FR-36, FR-44, FR-30 |
| [UC-32](dac-ta/06b-doi-tra-thuc-hien.md) | Chấp nhận đổi hàng | DT | FR-35, FR-34, FR-32, FR-38, FR-36, FR-44, FR-30 |
| [UC-33](dac-ta/06b-doi-tra-thuc-hien.md) | Ghi nhận phần hàng trả (include) | — | FR-34, FR-24, FR-22 |
| [UC-34](dac-ta/06b-doi-tra-thuc-hien.md) | Xác nhận bàn giao và thông báo | KHO, TN, DT | FR-36, FR-22, FR-31, FR-33, FR-44 |
| [UC-35](dac-ta/06b-doi-tra-thuc-hien.md) | Theo dõi hồ sơ đổi/trả | DT, QL, KHO, KT, TN | FR-37, FR-36, FR-39 |
| [UC-36](dac-ta/07-phe-duyet.md) | Duyệt ngoại lệ đổi/trả | QL | FR-29, FR-30, FR-03, FR-04, FR-31 |
| [UC-37](dac-ta/07-phe-duyet.md) | Duyệt hoàn do hủy có tiền | QL | FR-20, FR-33, FR-38, FR-03, FR-04, FR-44 |
| [UC-38](dac-ta/08-hoan-tien.md) | Tra cứu nghĩa vụ hoàn | KT, QL, TN, DT | FR-39, FR-38, FR-44 |
| [UC-39](dac-ta/08-hoan-tien.md) | Chuẩn bị lần chi hoàn | KT | FR-40, FR-38, FR-39 |
| [UC-40](dac-ta/08-hoan-tien.md) | Ghi nhận kết quả lần chi | KT | FR-41, FR-44, FR-04 |
| [UC-41](dac-ta/08-hoan-tien.md) | Đối soát lần chi chưa rõ | KT | FR-42, FR-41, FR-44, FR-04 |
| [UC-42](dac-ta/08-hoan-tien.md) | Xử lý sai lệch hoàn | KT (QL) | FR-43, FR-44, FR-46, FR-04 |
| [UC-43](dac-ta/09-bao-cao.md) | Xem báo cáo doanh số và giá trị trả | QL, KT | FR-45 |
| [UC-44](dac-ta/09-bao-cao.md) | Xem dòng tiền và nghĩa vụ | QL, KT | FR-46, FR-43, FR-44 |
| [UC-45](dac-ta/09-bao-cao.md) | Xem báo cáo tồn và yêu cầu mở | QL, KHO, DT | FR-47, FR-08, FR-37 |
| [UC-46](dac-ta/09-bao-cao.md) | Đối soát cuối ca và bàn giao sự việc | TN, DT, KHO, KT, QL | FR-48, FR-17, FR-42, FR-43, FR-10, FR-11, FR-04 |

## 2. FR → UC (truy vết ngược)

Mỗi FR phải có hành vi cụ thể hoặc kiểm soát chung. Các FR tự động (ví dụ FR-03, FR-14, FR-38, FR-44) được cấu thành trong Use Case có ngữ cảnh, không tạo tác nhân Hệ thống hoặc màn hình thao tác giả. FR-03 áp dụng xuyên suốt, FR-04 áp dụng mọi ghi nhạy cảm; bảng chỉ liệt kê các vị trí đặc tả rõ nhất.

| FR | Tên yêu cầu | UC đặc tả |
|---|---|---|
| FR-01 | Đăng nhập/đăng xuất — nhân viên | UC-01, UC-02 |
| FR-02 | Quản lý tài khoản và role — QT | UC-03, UC-04 |
| FR-03 | Kiểm soát truy cập — HT | UC-01, UC-02, UC-03, UC-04, UC-05, UC-12, UC-14, UC-36, UC-37 |
| FR-04 | Nhật ký và lịch sử — HT, QL/KT/QT theo phạm vi | UC-03, UC-04, UC-05, UC-06, UC-07, UC-10, UC-11, UC-12, UC-13, UC-14, UC-15, UC-22, UC-36, UC-37, UC-40, UC-41, UC-42, UC-46 |
| FR-05 | Quản lý nhóm và SKU — QL | UC-06 |
| FR-06 | Cấu hình giá/giảm giá/chính sách nhóm — QL | UC-07 |
| FR-07 | Tra cứu sản phẩm — TN, DT, KHO, QL | UC-08, UC-09 |
| FR-08 | Tra cứu tồn/sổ kho — KHO, QL; TN/DT xem khả dụng | UC-08, UC-09, UC-45 |
| FR-09 | Ghi nhập tồn đơn giản — KHO | UC-10 |
| FR-10 | Yêu cầu điều chỉnh tồn — KHO, QL | UC-11, UC-12, UC-46 |
| FR-11 | Thực hiện điều chỉnh tồn — KHO | UC-13, UC-46 |
| FR-12 | Hồ sơ khách / khách lẻ — TN, DT; QL theo quyền | UC-14, UC-15, UC-16, UC-23 |
| FR-13 | Lập hóa đơn nháp — TN | UC-16 |
| FR-14 | Tính giá và phân bổ — HT | UC-16, UC-17, UC-19 |
| FR-15 | Chốt hóa đơn/giữ tồn — TN, HT | UC-17, UC-19 |
| FR-16 | Ghi nhận và xác minh thu — TN | UC-18, UC-19, UC-22, UC-30 |
| FR-17 | Đối soát thu chưa rõ/sai số — KT, TN phối hợp | UC-18, UC-21, UC-22, UC-29, UC-30, UC-46 |
| FR-18 | Hoàn tất bán — TN, HT | UC-19 |
| FR-19 | Tra cứu hóa đơn và chứng từ — TN, DT, QL, KT, KHO theo quyền | UC-20 |
| FR-20 | Hủy bán chưa hoàn tất — TN, KT, QL, HT | UC-21, UC-22, UC-37 |
| FR-21 | Tra nguồn và lập yêu cầu — DT | UC-23 |
| FR-22 | Kiểm tra và quản lý hàng đang giữ — KHO | UC-24, UC-33, UC-34 |
| FR-23 | Kiểm tra thời hạn/chính sách — HT, DT | UC-23, UC-24, UC-26, UC-27, UC-28 |
| FR-24 | Lượng/giá trị còn được trả — HT, DT | UC-20, UC-23, UC-26, UC-27, UC-28, UC-33 |
| FR-25 | Chọn hàng thay thế — DT | UC-25, UC-26, UC-27, UC-28 |
| FR-26 | Tính giá trị và chênh lệch — HT, DT | UC-25, UC-26, UC-27, UC-28 |
| FR-27 | Gửi yêu cầu và giữ hạn mức — DT, HT | UC-26, UC-27, UC-28 |
| FR-28 | Sửa và đánh giá lại trước chấp nhận — DT, HT | UC-27, UC-28, UC-29 |
| FR-29 | Xác định cấp duyệt — HT, DT | UC-26, UC-27, UC-28, UC-36 |
| FR-30 | Duyệt/từ chối và kiểm tra lại — QL, HT | UC-27, UC-31, UC-32, UC-36 |
| FR-31 | Từ chối/hủy trước chấp nhận — DT, QL, KHO, HT | UC-29, UC-34, UC-36 |
| FR-32 | Thu thêm trước đổi — TN, HT | UC-22, UC-30, UC-32 |
| FR-33 | Hủy đổi đã thu thêm nhưng chưa chấp nhận — DT, KT, QL, KHO, HT | UC-22, UC-29, UC-34, UC-37 |
| FR-34 | Chấp nhận hàng trả — DT, KHO, HT | UC-31, UC-32, UC-33 |
| FR-35 | Chấp nhận đổi và hóa đơn thay thế — DT, TN, KHO, HT | UC-32 |
| FR-36 | Xác nhận giao nhận và thông báo — KHO, TN/DT | UC-24, UC-31, UC-32, UC-34, UC-35 |
| FR-37 | Theo dõi hồ sơ đổi/trả — DT, QL, KHO, KT theo quyền | UC-35, UC-45 |
| FR-38 | Tạo nghĩa vụ hoàn — HT | UC-21, UC-29, UC-31, UC-32, UC-37, UC-38, UC-39 |
| FR-39 | Tra cứu nghĩa vụ và lần chi — KT, QL, người lập xem trạng thái theo quyền | UC-35, UC-38, UC-39 |
| FR-40 | Khởi tạo lần chi — KT, HT | UC-39 |
| FR-41 | Ghi kết quả lần chi — KT, HT | UC-40, UC-41 |
| FR-42 | Đối soát khoản hoàn chưa rõ — KT, HT | UC-41, UC-46 |
| FR-43 | Xử lý sai lệch hoàn — KT, QL | UC-42, UC-44, UC-46 |
| FR-44 | Hoàn tất nghĩa vụ và nguồn — HT, KT | UC-21, UC-29, UC-31, UC-32, UC-34, UC-37, UC-38, UC-40, UC-41, UC-42, UC-44 |
| FR-45 | Báo cáo doanh số và doanh thu thuần — QL, KT | UC-43 |
| FR-46 | Báo cáo dòng tiền và nghĩa vụ — KT, QL | UC-42, UC-44 |
| FR-47 | Báo cáo tồn và yêu cầu mở — QL, KHO, DT theo phạm vi | UC-45 |
| FR-48 | Đối soát cuối ca và bàn giao sự việc — TN/DT/KHO/KT/QL | UC-46 |

## 3. Quan hệ include / extend

| Nguồn | Quan hệ | Đích | Điều kiện hoặc căn cứ |
|---|---|---|---|
| UC-25 | «extend» | UC-23 | chọn phương án: Loại đổi; khách chọn SKU thay thế |
| UC-25 | «extend» | UC-27 | chọn lại phương án: Cần chọn lại SKU hoặc chuyển sang đổi |
| UC-26 | «include» | UC-28 | Mọi lần gửi phải tính/giữ hạn mức nguyên tử. |
| UC-27 | «include» | UC-28 | Mọi sửa phiên bản đã gửi phải tính và thay giữ đồng bộ. |
| UC-31 | «include» | UC-33 | Mọi chấp nhận trả có phần ghi nhận hàng trả, cùng giao dịch. |
| UC-32 | «include» | UC-33 | Mọi chấp nhận đổi có phần ghi nhận hàng trả, cùng giao dịch. |

Không dùng include để phân rã menu, hoặc nối duyệt/hủy/hoàn vì chỉ xảy ra ở một nhánh hay ca khác. Không dùng extend để biểu diễn chỉ dẫn chuyển bước BPMN. Mọi liên kết đó đọc trong tiền/hậu điều kiện và luồng ngoại lệ.
