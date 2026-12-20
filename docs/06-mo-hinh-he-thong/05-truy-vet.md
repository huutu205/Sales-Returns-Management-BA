# Ma trận truy vết Use Case → mô hình → dữ liệu

Mỗi UC được ánh xạ tới đúng FR từ baseline Phase 05 và các thực thể logic trọng yếu (không phải danh sách toàn bộ FK gián tiếp). Cột mô hình chỉ các sơ đồ có kịch bản liên quan; “Đặc tả gốc” nghĩa là không vẽ luồng chi tiết riêng. UC tra cứu/CRUD được giữ trong phạm vi, không thêm quan hệ UML mới.

| UC | FR | AD / SD / ST | Dữ liệu chính |
|---|---|---|---|
| UC-01 — Đăng nhập | FR-01, FR-03 | [AD-01](preview/ad-01.svg), [SD-01](preview/sd-01.svg) | NHAN_VIEN, PHIEN_DANG_NHAP, VAI_TRO, CAP_QUYEN, QUYEN_VAI_TRO, NHAT_KY |
| UC-02 — Đăng xuất | FR-01, FR-03 | [AD-01](preview/ad-01.svg), [SD-01](preview/sd-01.svg) | PHIEN_DANG_NHAP, NHAT_KY |
| UC-03 — Xác nhận yêu cầu cấp quyền | FR-02, FR-03, FR-04 | [ST-03](preview/st-03.svg) | CAP_QUYEN, NHAN_VIEN, VAI_TRO, NHAT_KY |
| UC-04 — Quản lý tài khoản và quyền | FR-02, FR-03, FR-04 | Đặc tả gốc | NHAN_VIEN, VAI_TRO, QUYEN_VAI_TRO, CAP_QUYEN, PHIEN_DANG_NHAP, NHAT_KY |
| UC-05 — Tra cứu nhật ký | FR-04, FR-03 | [AD-08](preview/ad-08.svg), [SD-08](preview/sd-08.svg) | NHAT_KY, NHAN_VIEN, HO_SO |
| UC-06 — Quản lý nhóm và SKU | FR-05, FR-04 | Đặc tả gốc | NHOM_HANG, SAN_PHAM, NHAT_KY |
| UC-07 — Cấu hình giá và chính sách nhóm | FR-06, FR-04 | Đặc tả gốc | GIA_PHIEN_BAN, CHINH_SACH_PB, GIAM_GIA_PB, NHAN_VIEN, NHAT_KY |
| UC-08 — Tra cứu sản phẩm | FR-07, FR-08 | Đặc tả gốc | NHOM_HANG, SAN_PHAM, GIA_PHIEN_BAN, CHINH_SACH_PB, TON_KHO |
| UC-09 — Tra cứu tồn và sổ kho | FR-08, FR-07 | [AD-07](preview/ad-07.svg) | TON_KHO, BIEN_DONG_KHO, GIU_TON, SAN_PHAM |
| UC-10 — Ghi nhập tồn | FR-09, FR-04 | [AD-07](preview/ad-07.svg) | HO_SO, NHAP_KHO, TON_KHO, BIEN_DONG_KHO, NHAT_KY |
| UC-11 — Đề nghị điều chỉnh tồn | FR-10, FR-04 | [AD-07](preview/ad-07.svg), [SD-07](preview/sd-07.svg), [ST-03](preview/st-03.svg), [ST-08](preview/st-08.svg) | HO_SO, DIEU_CHINH_KHO, PHE_DUYET, TON_KHO, NHAT_KY |
| UC-12 — Duyệt điều chỉnh tồn | FR-10, FR-03, FR-04 | [AD-07](preview/ad-07.svg), [SD-07](preview/sd-07.svg), [ST-03](preview/st-03.svg), [ST-08](preview/st-08.svg) | DIEU_CHINH_KHO, PHE_DUYET, NHAN_VIEN, NHAT_KY |
| UC-13 — Thực hiện điều chỉnh đã duyệt | FR-11, FR-04 | [AD-07](preview/ad-07.svg), [SD-07](preview/sd-07.svg), [ST-08](preview/st-08.svg) | DIEU_CHINH_KHO, PHE_DUYET, TON_KHO, BIEN_DONG_KHO, THAO_TAC, NHAT_KY |
| UC-14 — Quản lý hồ sơ khách tùy chọn | FR-12, FR-03, FR-04 | Đặc tả gốc | KHACH_HANG, NHAT_KY, HOA_DON |
| UC-15 — Rà soát thông tin khách | FR-12, FR-04 | Đặc tả gốc | KHACH_HANG, HOA_DON, NHAT_KY |
| UC-16 — Lập hóa đơn nháp | FR-13, FR-14, FR-12 | [AD-02](preview/ad-02.svg), [SD-02](preview/sd-02.svg), [ST-01](preview/st-01.svg) | HO_SO, HOA_DON, DONG_HOA_DON, KHACH_HANG, GIA_PHIEN_BAN, GIAM_GIA_PB |
| UC-17 — Chốt hóa đơn và giữ tồn | FR-14, FR-15 | [AD-02](preview/ad-02.svg), [SD-02](preview/sd-02.svg), [ST-01](preview/st-01.svg) | HOA_DON, DONG_HOA_DON, DON_VI_PHAN_BO, GIU_TON, TON_KHO, BIEN_DONG_KHO |
| UC-18 — Ghi nhận và xác minh thu | FR-16, FR-17 | [AD-02](preview/ad-02.svg), [SD-02](preview/sd-02.svg), [ST-01](preview/st-01.svg), [ST-04](preview/st-04.svg) | HOA_DON, THU_TIEN, SU_KIEN_TIEN, SU_VIEC, THAO_TAC |
| UC-19 — Hoàn tất bán | FR-18, FR-14, FR-15, FR-16 | [AD-02](preview/ad-02.svg), [SD-02](preview/sd-02.svg), [ST-01](preview/st-01.svg), [ST-07](preview/st-07.svg) | HOA_DON, DONG_HOA_DON, GIU_TON, BIEN_DONG_KHO, GIAO_NHAN, THU_TIEN, THAO_TAC |
| UC-20 — Tra cứu hóa đơn và chứng từ | FR-19, FR-24 | [AD-02](preview/ad-02.svg), [SD-02](preview/sd-02.svg) | HOA_DON, DONG_HOA_DON, DON_VI_PHAN_BO, THU_TIEN, SU_KIEN_TIEN |
| UC-21 — Hủy bán chưa hoàn tất | FR-20, FR-17, FR-38, FR-44 | [AD-05](preview/ad-05.svg), [SD-05](preview/sd-05.svg), [ST-01](preview/st-01.svg), [ST-04](preview/st-04.svg) | HOA_DON, GIU_TON, PHE_DUYET, NGHIA_VU_HOAN, THU_TIEN, GIAO_NHAN |
| UC-22 — Đối soát thu chưa rõ hoặc sai số | FR-17, FR-16, FR-32, FR-20, FR-33, FR-04 | [AD-05](preview/ad-05.svg), [SD-05](preview/sd-05.svg), [ST-01](preview/st-01.svg), [ST-04](preview/st-04.svg) | THU_TIEN, SU_KIEN_TIEN, SU_VIEC, NHAT_KY |
| UC-23 — Tiếp nhận yêu cầu đổi/trả | FR-21, FR-23, FR-24, FR-12 | [AD-03](preview/ad-03.svg), [SD-03](preview/sd-03.svg), [ST-02](preview/st-02.svg) | HO_SO, YEU_CAU, PHIEN_BAN_YC, HOA_DON, DONG_HOA_DON, DONG_TRA, KHACH_HANG |
| UC-24 — Kiểm tra và giữ hàng khách | FR-22, FR-23, FR-36 | [AD-03](preview/ad-03.svg), [SD-03](preview/sd-03.svg), [ST-02](preview/st-02.svg), [ST-07](preview/st-07.svg) | KIEM_TRA_HANG, GIAO_NHAN, DONG_TRA, YEU_CAU |
| UC-25 — Chọn hàng thay thế | FR-25, FR-26 | [AD-03](preview/ad-03.svg), [SD-03](preview/sd-03.svg), [ST-02](preview/st-02.svg) | DONG_THAY_THE, SAN_PHAM, TON_KHO, PHIEN_BAN_YC, GIA_PHIEN_BAN, GIAM_GIA_PB |
| UC-26 — Gửi yêu cầu đổi/trả | FR-23, FR-24, FR-25, FR-26, FR-27, FR-29 | [AD-03](preview/ad-03.svg), [SD-03](preview/sd-03.svg), [ST-02](preview/st-02.svg), [ST-03](preview/st-03.svg) | YEU_CAU, PHIEN_BAN_YC, DONG_TRA, GIU_QUYEN_TRA, DONG_THAY_THE, GIU_TON, PHE_DUYET |
| UC-27 — Sửa yêu cầu đã gửi | FR-28, FR-23, FR-24, FR-25, FR-26, FR-27, FR-29, FR-30 | [AD-03](preview/ad-03.svg), [SD-03](preview/sd-03.svg), [ST-02](preview/st-02.svg), [ST-03](preview/st-03.svg) | YEU_CAU, PHIEN_BAN_YC, DONG_TRA, GIU_QUYEN_TRA, DONG_THAY_THE, GIU_TON, PHE_DUYET, NHAT_KY |
| UC-28 — Tính và giữ hạn mức đổi/trả | FR-23, FR-24, FR-25, FR-26, FR-27, FR-28, FR-29 | [AD-03](preview/ad-03.svg), [SD-03](preview/sd-03.svg), [ST-02](preview/st-02.svg), [ST-03](preview/st-03.svg) | DONG_TRA, DON_VI_PHAN_BO, GIU_QUYEN_TRA, PHIEN_BAN_YC, DONG_THAY_THE |
| UC-29 — Từ chối hoặc hủy trước chấp nhận | FR-31, FR-33, FR-17, FR-28, FR-38, FR-44 | [AD-05](preview/ad-05.svg), [SD-05](preview/sd-05.svg), [ST-02](preview/st-02.svg), [ST-04](preview/st-04.svg), [ST-07](preview/st-07.svg) | YEU_CAU, PHIEN_BAN_YC, GIU_QUYEN_TRA, GIU_TON, THU_TIEN, PHE_DUYET, NGHIA_VU_HOAN, GIAO_NHAN |
| UC-30 — Thu thêm tiền khi đổi | FR-32, FR-16, FR-17 | [AD-04](preview/ad-04.svg), [SD-04](preview/sd-04.svg), [ST-02](preview/st-02.svg), [ST-04](preview/st-04.svg) | PHIEN_BAN_YC, THU_TIEN, SU_KIEN_TIEN, SU_VIEC |
| UC-31 — Chấp nhận trả hàng | FR-34, FR-38, FR-36, FR-44, FR-30 | [AD-04](preview/ad-04.svg), [SD-04](preview/sd-04.svg), [ST-02](preview/st-02.svg), [ST-05](preview/st-05.svg), [ST-07](preview/st-07.svg) | YEU_CAU, PHIEN_BAN_YC, GIU_QUYEN_TRA, BIEN_DONG_KHO, NGHIA_VU_HOAN, GIAO_NHAN, THAO_TAC |
| UC-32 — Chấp nhận đổi hàng | FR-35, FR-34, FR-32, FR-38, FR-36, FR-44, FR-30 | [AD-04](preview/ad-04.svg), [SD-04](preview/sd-04.svg), [ST-02](preview/st-02.svg), [ST-05](preview/st-05.svg), [ST-07](preview/st-07.svg) | YEU_CAU, PHIEN_BAN_YC, HOA_DON, DONG_HOA_DON, DON_VI_PHAN_BO, GIU_QUYEN_TRA, GIU_TON, BIEN_DONG_KHO, NGHIA_VU_HOAN, THAO_TAC |
| UC-33 — Ghi nhận phần hàng trả | FR-34, FR-24, FR-22 | [AD-04](preview/ad-04.svg), [SD-04](preview/sd-04.svg) | KIEM_TRA_HANG, GIU_QUYEN_TRA, DONG_TRA, BIEN_DONG_KHO, TON_KHO |
| UC-34 — Xác nhận bàn giao và thông báo | FR-36, FR-22, FR-31, FR-33, FR-44 | [AD-02](preview/ad-02.svg), [AD-04](preview/ad-04.svg), [AD-05](preview/ad-05.svg), [AD-06](preview/ad-06.svg), [SD-02](preview/sd-02.svg), [SD-04](preview/sd-04.svg), [SD-05](preview/sd-05.svg), [SD-06](preview/sd-06.svg), [ST-01](preview/st-01.svg), [ST-02](preview/st-02.svg), [ST-05](preview/st-05.svg), [ST-07](preview/st-07.svg) | GIAO_NHAN, SU_VIEC, NHAT_KY, HO_SO |
| UC-35 — Theo dõi hồ sơ đổi/trả | FR-37, FR-36, FR-39 | [AD-04](preview/ad-04.svg), [AD-06](preview/ad-06.svg), [AD-08](preview/ad-08.svg), [SD-04](preview/sd-04.svg), [SD-08](preview/sd-08.svg), [ST-07](preview/st-07.svg) | YEU_CAU, PHIEN_BAN_YC, GIAO_NHAN, NGHIA_VU_HOAN, SU_VIEC |
| UC-36 — Duyệt ngoại lệ đổi/trả | FR-29, FR-30, FR-03, FR-04, FR-31 | [AD-03](preview/ad-03.svg), [SD-03](preview/sd-03.svg), [ST-02](preview/st-02.svg), [ST-03](preview/st-03.svg) | PHE_DUYET, PHIEN_BAN_YC, YEU_CAU, NHAT_KY |
| UC-37 — Duyệt hoàn do hủy có tiền | FR-20, FR-33, FR-38, FR-03, FR-04, FR-44 | [AD-05](preview/ad-05.svg), [SD-05](preview/sd-05.svg), [ST-01](preview/st-01.svg), [ST-02](preview/st-02.svg), [ST-03](preview/st-03.svg), [ST-05](preview/st-05.svg) | PHE_DUYET, HOA_DON, YEU_CAU, THU_TIEN, NGHIA_VU_HOAN, NHAT_KY |
| UC-38 — Tra cứu nghĩa vụ hoàn | FR-39, FR-38, FR-44 | [AD-06](preview/ad-06.svg), [SD-06](preview/sd-06.svg), [ST-05](preview/st-05.svg) | NGHIA_VU_HOAN, LAN_CHI, DOI_CHIEU_HOAN, SU_VIEC |
| UC-39 — Chuẩn bị lần chi hoàn | FR-40, FR-38, FR-39 | [AD-06](preview/ad-06.svg), [SD-06](preview/sd-06.svg), [ST-05](preview/st-05.svg), [ST-06](preview/st-06.svg) | NGHIA_VU_HOAN, LAN_CHI, THAO_TAC, NHAT_KY |
| UC-40 — Ghi nhận kết quả lần chi | FR-41, FR-44, FR-04 | [AD-06](preview/ad-06.svg), [SD-06](preview/sd-06.svg), [ST-05](preview/st-05.svg), [ST-06](preview/st-06.svg) | LAN_CHI, SU_KIEN_TIEN, DOI_CHIEU_HOAN, NGHIA_VU_HOAN, SU_VIEC |
| UC-41 — Đối soát lần chi chưa rõ | FR-42, FR-41, FR-44, FR-04 | [AD-06](preview/ad-06.svg), [SD-06](preview/sd-06.svg), [ST-05](preview/st-05.svg), [ST-06](preview/st-06.svg) | LAN_CHI, SU_KIEN_TIEN, DOI_CHIEU_HOAN, NGHIA_VU_HOAN, SU_VIEC |
| UC-42 — Xử lý sai lệch hoàn | FR-43, FR-44, FR-46, FR-04 | [AD-06](preview/ad-06.svg), [SD-06](preview/sd-06.svg), [ST-05](preview/st-05.svg), [ST-06](preview/st-06.svg) | NGHIA_VU_HOAN, SU_KIEN_TIEN, DOI_CHIEU_HOAN, LAN_CHI, SU_VIEC, NHAT_KY |
| UC-43 — Xem báo cáo doanh số và giá trị trả | FR-45 | [AD-08](preview/ad-08.svg), [SD-08](preview/sd-08.svg) | HOA_DON, YEU_CAU, PHIEN_BAN_YC |
| UC-44 — Xem dòng tiền và nghĩa vụ | FR-46, FR-43, FR-44 | [AD-08](preview/ad-08.svg), [SD-08](preview/sd-08.svg), [ST-05](preview/st-05.svg) | SU_KIEN_TIEN, NGHIA_VU_HOAN, DOI_CHIEU_HOAN, LAN_CHI, THU_TIEN |
| UC-45 — Xem báo cáo tồn và yêu cầu mở | FR-47, FR-08, FR-37 | [AD-08](preview/ad-08.svg), [SD-08](preview/sd-08.svg) | TON_KHO, BIEN_DONG_KHO, GIU_TON, YEU_CAU, GIAO_NHAN, SU_VIEC |
| UC-46 — Đối soát cuối ca và bàn giao sự việc | FR-48, FR-17, FR-42, FR-43, FR-10, FR-11, FR-04 | [AD-08](preview/ad-08.svg), [SD-08](preview/sd-08.svg), [ST-08](preview/st-08.svg) | CA_LAM, PHAN_CONG_CA, SU_VIEC, NHAT_KY, THU_TIEN, LAN_CHI, GIAO_NHAN, DIEU_CHINH_KHO |

FR được kế thừa chính xác theo [danh mục Phase 05](../05-use-case/02-danh-muc-va-truy-vet.md). Các thực thể được phân nhóm trong [Data Dictionary](dictionary/); đối chiếu bất biến ở [DC-01–DC-16](04-thiet-ke-du-lieu.md#3-ràng-buộc-toàn-vẹn-nghiệp-vụ). Ma trận ở [trace.json](model/trace.json) dùng để kiểm tra tự động. Đây là truy vết thiết kế, chưa phải kết quả nghiệm thu FR.
