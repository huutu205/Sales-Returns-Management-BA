# Ma trận truy vết yêu cầu — Phase 04

**Phiên bản 0.4.** Mỗi FR có nguồn yêu cầu nghiệp vụ (BRQ), quy tắc (BR) và mô hình TO-BE (TB) hoặc ghi rõ chức năng hỗ trợ. Một FR có thể giải quyết nhiều nguồn; một BRQ được hiện thực bằng nhiều FR. NFR gắn mục tiêu OBJ, quy tắc hoặc FR chịu ảnh hưởng; bảng không tuyên bố đã kiểm thử.

Nguồn: [BRD](../02-yeu-cau-nghiep-vu/01-brd.md) · [Business Rules](../02-yeu-cau-nghiep-vu/02-business-rules.md) · [Mục tiêu](../01-khoi-tao/01-tong-quan-du-an.md) · [TO-BE](../03-mo-hinh-quy-trinh/02-to-be.md).

## 1. FR → BRQ / BR / BPMN

| ID (FR) | Nhu cầu (BRQ) | Quy tắc (BR) | Quy trình liên quan |
|---|---|---|---|
| FR-01 | BRQ-01 | BR-01 | Hỗ trợ nghiệp vụ (ngoài sơ đồ TO-BE cốt lõi) |
| FR-02 | BRQ-01, BRQ-19 | BR-01, BR-34 | Hỗ trợ nghiệp vụ (ngoài sơ đồ TO-BE cốt lõi) |
| FR-03 | BRQ-01, BRQ-13, BRQ-19 | BR-01, BR-02, BR-27 | TB01, TB03, TB05 |
| FR-04 | BRQ-01, BRQ-14, BRQ-16 | BR-02, BR-34 | TB02, TB03, TB05, TB06, TB07 |
| FR-05 | BRQ-02, BRQ-19 | BR-03 | Hỗ trợ nghiệp vụ (ngoài sơ đồ TO-BE cốt lõi) |
| FR-06 | BRQ-02, BRQ-19 | BR-03, BR-07, BR-14, BR-15, BR-21, BR-34 | TB01, TB03 |
| FR-07 | BRQ-02, BRQ-03 | BR-03, BR-04, BR-21 | TB01, TB03 |
| FR-08 | BRQ-03, BRQ-11, BRQ-18 | BR-04, BR-05, BR-37 | TB01, TB03, TB04, TB07 |
| FR-09 | BRQ-03, BRQ-19 | BR-04, BR-05, BR-34 | Hỗ trợ nghiệp vụ (ngoài sơ đồ TO-BE cốt lõi) |
| FR-10 | BRQ-03, BRQ-19 | BR-02, BR-05, BR-34 | TB07 |
| FR-11 | BRQ-03, BRQ-19 | BR-04, BR-05, BR-34 | TB07 |
| FR-12 | BRQ-04 | BR-01, BR-06, BR-34 | TB01, TB03 |
| FR-13 | BRQ-04, BRQ-05 | BR-03, BR-06, BR-07, BR-09 | TB01 |
| FR-14 | BRQ-05, BRQ-10 | BR-07, BR-17 | TB01 |
| FR-15 | BRQ-05, BRQ-06 | BR-04, BR-07, BR-08 | TB01 |
| FR-16 | BRQ-06 | BR-09, BR-34 | TB01 |
| FR-17 | BRQ-06, BRQ-07, BRQ-16 | BR-09, BR-11, BR-12, BR-28, BR-34 | TB02 |
| FR-18 | BRQ-03, BRQ-06, BRQ-17 | BR-08, BR-09, BR-10, BR-34 | TB01 |
| FR-19 | BRQ-02, BRQ-04, BRQ-06, BRQ-08 | BR-03, BR-06, BR-10, BR-13, BR-24 | TB01, TB03 |
| FR-20 | BRQ-07, BRQ-17 | BR-11, BR-12, BR-29, BR-33 | TB02, TB05 |
| FR-21 | BRQ-04, BRQ-08 | BR-13, BR-18, BR-24 | TB03 |
| FR-22 | BRQ-08, BRQ-11 | BR-04, BR-15, BR-19 | TB03 |
| FR-23 | BRQ-08, BRQ-13 | BR-13, BR-14, BR-15, BR-25 | TB03 |
| FR-24 | BRQ-09, BRQ-10 | BR-16, BR-17 | TB03, TB04 |
| FR-25 | BRQ-12 | BR-03, BR-21, BR-22 | TB03 |
| FR-26 | BRQ-10, BRQ-12 | BR-17, BR-22 | TB03, TB04 |
| FR-27 | BRQ-09, BRQ-12, BRQ-13 | BR-16, BR-17, BR-18, BR-21, BR-26 | TB03 |
| FR-28 | BRQ-09, BRQ-12, BRQ-13 | BR-18, BR-21, BR-27, BR-28 | TB03, TB04 |
| FR-29 | BRQ-13 | BR-02, BR-12, BR-25, BR-26, BR-28 | TB02, TB03 |
| FR-30 | BRQ-13, BRQ-14 | BR-02, BR-26, BR-27, BR-34 | TB03, TB04 |
| FR-31 | BRQ-09, BRQ-11, BRQ-14 | BR-19, BR-27, BR-28 | TB02, TB03 |
| FR-32 | BRQ-12 | BR-09, BR-23, BR-30 | TB02, TB04 |
| FR-33 | BRQ-07, BRQ-12, BRQ-15 | BR-28, BR-29, BR-33, BR-34 | TB02, TB05 |
| FR-34 | BRQ-09, BRQ-10, BRQ-11, BRQ-15 | BR-16, BR-17, BR-20, BR-22, BR-27, BR-29 | TB04 |
| FR-35 | BRQ-10, BRQ-12, BRQ-15, BRQ-17 | BR-20, BR-21, BR-22, BR-23, BR-24, BR-29 | TB04 |
| FR-36 | BRQ-06, BRQ-11, BRQ-14 | BR-10, BR-19, BR-20, BR-23, BR-33, BR-34 | TB01, TB02, TB03, TB04, TB05 |
| FR-37 | BRQ-14, BRQ-18 | BR-18, BR-27, BR-33, BR-34, BR-37 | TB03, TB04, TB05, TB07 |
| FR-38 | BRQ-07, BRQ-15 | BR-12, BR-23, BR-28, BR-29 | TB02, TB04, TB05 |
| FR-39 | BRQ-15, BRQ-16 | BR-29, BR-31, BR-33, BR-34 | TB05, TB06 |
| FR-40 | BRQ-15, BRQ-16 | BR-29, BR-30, BR-31 | TB05 |
| FR-41 | BRQ-15, BRQ-16 | BR-31, BR-32, BR-34 | TB05 |
| FR-42 | BRQ-16 | BR-31, BR-32, BR-33 | TB05, TB06 |
| FR-43 | BRQ-16, BRQ-17 | BR-32, BR-34, BR-36 | TB06, TB07 |
| FR-44 | BRQ-07, BRQ-14, BRQ-15 | BR-29, BR-33, BR-34 | TB05 |
| FR-45 | BRQ-17 | BR-35, BR-37 | TB07 |
| FR-46 | BRQ-17 | BR-36, BR-37 | TB07 |
| FR-47 | BRQ-03, BRQ-18 | BR-04, BR-19, BR-37 | TB07 |
| FR-48 | BRQ-16, BRQ-18, BRQ-19 | BR-05, BR-08, BR-34, BR-36, BR-37 | TB07 |

## 2. NFR → mục tiêu / quy tắc / chức năng

| ID (NFR) | Mục tiêu (OBJ) | Quy tắc liên quan | FR trọng yếu |
|---|---|---|---|
| NFR-01 | OBJ-01, OBJ-06 | BR-01, BR-37 | FR-07, FR-19, FR-39, FR-45, FR-46 |
| NFR-02 | OBJ-03, OBJ-05 | BR-04, BR-08, BR-16, BR-31 | FR-15, FR-27, FR-40 |
| NFR-03 | OBJ-03, OBJ-05, OBJ-06 | BR-10, BR-20, BR-23, BR-29 | FR-18, FR-34, FR-35, FR-38 |
| NFR-04 | OBJ-03, OBJ-06 | BR-10, BR-31, BR-32, BR-34 | FR-17, FR-18, FR-34, FR-41, FR-42 |
| NFR-05 | OBJ-02, OBJ-04 | BR-01, BR-02, BR-27 | FR-02, FR-03, FR-30 |
| NFR-06 | OBJ-04 | BR-01, BR-34 | FR-01, FR-02, FR-03 |
| NFR-07 | OBJ-01, OBJ-04 | BR-06, BR-34 | FR-04, FR-12, FR-19 |
| NFR-08 | OBJ-04, OBJ-06 | BR-05, BR-27, BR-34 | FR-04, FR-10, FR-30, FR-41 |
| NFR-09 | OBJ-03, OBJ-04 | BR-08, BR-31, BR-32 | FR-15, FR-17, FR-42, FR-48 |
| NFR-10 | OBJ-03, OBJ-06 | BR-31, BR-32, BR-34, BR-36 | FR-04, FR-42, FR-46, FR-48 |
| NFR-11 | OBJ-01, OBJ-02, OBJ-06 | BR-14, BR-17, BR-37 | FR-14, FR-23, FR-45, FR-46 |
| NFR-12 | OBJ-01, OBJ-02, OBJ-04 | BR-13, BR-26, BR-33 | FR-19, FR-21, FR-29, FR-37, FR-39 |
| NFR-13 | OBJ-01, OBJ-04 | BR-01, BR-34 | FR-03, FR-37, FR-39 |
| NFR-14 | OBJ-01, OBJ-04 | BR-01, BR-34 | FR-07, FR-13, FR-21, FR-39 |
| NFR-15 | OBJ-01, OBJ-03, OBJ-04, OBJ-05, OBJ-06 | BR-29, BR-30, BR-34 | FR-04, FR-16, FR-40, FR-48 |

## 3. Đọc truy vết và kiểm soát thay đổi

- **Xuôi:** ví dụ BRQ-09 / BR-16 → FR-24, FR-27, FR-28, FR-34 → điều kiện giữ vị trí, tiêu thụ và xử lý cạnh tranh ở TB03/TB04.
- **Ngược:** FR-43 → BRQ-16/17, BR-32/34/36 → căn cứ phải ghi thực chi lệch và tách đối soát khỏi P; nếu bỏ chức năng sẽ che khuất sai lệch báo cáo.
- **Hỗ trợ:** quản trị tài khoản, danh mục, nhập kho đơn giản không có BPMN riêng ở Phase 03; BRQ/BR vẫn là nguồn, không tự tạo mã TB.
- Phủ nguồn cấu trúc: 48 FR; 15 NFR; 19/19 BRQ; 37/37 BR; 7/7 TB; 6/6 OBJ. Chạy công cụ kiểm tra cấu trúc ở repo để đối chiếu số lượng, ID và liên kết.
- Phase 05 sẽ thêm UC và Phase 07 thêm User Story, Acceptance Criteria, Test Case, RTM đầy đủ; thay đổi nguồn phải đánh giá ảnh hưởng hai chiều trước khi sửa. Chưa có ánh xạ UC/TC giả hoặc trạng thái test Passed cho phần mềm chưa triển khai.

[FR](02-yeu-cau-chuc-nang.md) · [NFR](03-yeu-cau-phi-chuc-nang.md) · [Rà soát Phase 04](07-kiem-tra-phase-04.md)
