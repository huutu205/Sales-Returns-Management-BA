# Requirements Traceability Matrix (RTM)

**Baseline:** 48 FR + 15 NFR; 19 BRQ, 37 BR, 7 TO-BE, 6 OBJ kế thừa Phase 04. Truy vết theo hai chiều: nguồn → FR/NFR → UC → US/AC → TC/NT → UAT liên quan; và ngược từ test về FR.

- Cột UC là liên kết đầy đủ từ Phase 05; cột US/AC chỉ tiêu chí trực tiếp gắn FR. Không bắt buộc từng cặp UC–FR có một AC riêng vì FR có thể được kiểm tra ở nhiều UC.
- UAT liên quan được suy từ AC ở bước nghiệp vụ; không phải bằng chứng đã chạy hoặc đủ mọi nhánh. NFR có NT riêng, UAT-15 chỉ liên quan NFR-11–14.
- FR “M” bắt buộc và “S” nên có giữ nguyên. Tất cả kết quả “Chưa chạy”. CSV mở bằng Excel để lọc: [rtm.csv](rtm.csv).

## 1. FR → Use Case / User Story / Acceptance Criteria / Test / UAT

| FR | Nguồn BRQ / BR | UC baseline | AC trực tiếp (US cùng số) | TC | UAT liên quan | Trạng thái |
|---|---|---|---|---|---|---|
| FR-01 M | BRQ-01 / BR-01 | UC-01, UC-02 | AC-01.01, AC-01.02, AC-02.01, AC-02.02 | TC-01.01, TC-01.02, TC-02.01, TC-02.02 | UAT-01 | Chưa chạy |
| FR-02 M | BRQ-01, BRQ-19 / BR-01, BR-34 | UC-03, UC-04 | AC-03.01, AC-03.02, AC-04.01, AC-04.02, AC-04.03, AC-04.04 | TC-03.01, TC-03.02, TC-04.01, TC-04.02, TC-04.03, TC-04.04 | UAT-01 | Chưa chạy |
| FR-03 M | BRQ-01, BRQ-13, BRQ-19 / BR-01, BR-02, BR-27 | UC-01, UC-02, UC-03, UC-04, UC-05, UC-12, UC-14, UC-36, UC-37 | AC-01.01, AC-01.03, AC-02.02, AC-03.02, AC-04.02, AC-04.04, AC-05.02, AC-12.02, AC-14.02, AC-36.02, AC-37.02 | TC-01.01, TC-01.03, TC-02.02, TC-03.02, TC-04.02, TC-04.04, TC-05.02, TC-12.02, TC-14.02, TC-36.02, TC-37.02 | UAT-01, UAT-02, UAT-06 | Chưa chạy |
| FR-04 M | BRQ-01, BRQ-14, BRQ-16 / BR-02, BR-34 | UC-03, UC-04, UC-05, UC-06, UC-07, UC-10, UC-11, UC-12, UC-13, UC-14, UC-15, UC-22, UC-36, UC-37, UC-40, UC-41, UC-42, UC-46 | AC-03.01, AC-04.01, AC-04.03, AC-04.04, AC-05.01, AC-05.02, AC-06.01, AC-07.01, AC-10.01, AC-11.01, AC-12.01, AC-13.01, AC-14.02, AC-15.01, AC-22.01, AC-36.03, AC-37.01, AC-40.01, AC-41.01, AC-42.01, AC-46.01 | TC-03.01, TC-04.01, TC-04.03, TC-04.04, TC-05.01, TC-05.02, TC-06.01, TC-07.01, TC-10.01, TC-11.01, TC-12.01, TC-13.01, TC-14.02, TC-15.01, TC-22.01, TC-36.03, TC-37.01, TC-40.01, TC-41.01, TC-42.01, TC-46.01 | UAT-01, UAT-02, UAT-03, UAT-06, UAT-09, UAT-10, UAT-11, UAT-12, UAT-14 | Chưa chạy |
| FR-05 M | BRQ-02, BRQ-19 / BR-03 | UC-06 | AC-06.01, AC-06.02 | TC-06.01, TC-06.02 | UAT-02 | Chưa chạy |
| FR-06 M | BRQ-02, BRQ-19 / BR-03, BR-07, BR-14, BR-15, BR-21, BR-34 | UC-07 | AC-07.01, AC-07.02 | TC-07.01, TC-07.02 | UAT-02 | Chưa chạy |
| FR-07 M | BRQ-02, BRQ-03 / BR-03, BR-04, BR-21 | UC-08, UC-09 | AC-08.01, AC-08.02, AC-09.02 | TC-08.01, TC-08.02, TC-09.02 | UAT-02, UAT-03 | Chưa chạy |
| FR-08 M | BRQ-03, BRQ-11, BRQ-18 / BR-04, BR-05, BR-37 | UC-08, UC-09, UC-45 | AC-08.01, AC-09.01, AC-09.02, AC-45.01 | TC-08.01, TC-09.01, TC-09.02, TC-45.01 | UAT-02, UAT-03, UAT-13 | Chưa chạy |
| FR-09 M | BRQ-03, BRQ-19 / BR-04, BR-05, BR-34 | UC-10 | AC-10.01, AC-10.02 | TC-10.01, TC-10.02 | UAT-03 | Chưa chạy |
| FR-10 M | BRQ-03, BRQ-19 / BR-02, BR-05, BR-34 | UC-11, UC-12, UC-46 | AC-11.01, AC-11.02, AC-12.01, AC-12.02, AC-46.03 | TC-11.01, TC-11.02, TC-12.01, TC-12.02, TC-46.03 | UAT-03, UAT-14 | Chưa chạy |
| FR-11 M | BRQ-03, BRQ-19 / BR-04, BR-05, BR-34 | UC-13, UC-46 | AC-13.01, AC-13.02, AC-46.03 | TC-13.01, TC-13.02, TC-46.03 | UAT-03, UAT-14 | Chưa chạy |
| FR-12 S | BRQ-04 / BR-01, BR-06, BR-34 | UC-14, UC-15, UC-16, UC-23 | AC-14.01, AC-14.02, AC-15.01, AC-15.02, AC-16.01, AC-23.01 | TC-14.01, TC-14.02, TC-15.01, TC-15.02, TC-16.01, TC-23.01 | UAT-02, UAT-04, UAT-05, UAT-07 | Chưa chạy |
| FR-13 M | BRQ-04, BRQ-05 / BR-03, BR-06, BR-07, BR-09 | UC-16 | AC-16.01, AC-16.02, AC-16.03 | TC-16.01, TC-16.02, TC-16.03 | UAT-04 | Chưa chạy |
| FR-14 M | BRQ-05, BRQ-10 / BR-07, BR-17 | UC-16, UC-17, UC-19 | AC-16.01, AC-16.03, AC-17.01, AC-17.02, AC-17.04, AC-17.05, AC-19.01 | TC-16.01, TC-16.03, TC-17.01, TC-17.02, TC-17.04, TC-17.05, TC-19.01 | UAT-04, UAT-05 | Chưa chạy |
| FR-15 M | BRQ-05, BRQ-06 / BR-04, BR-07, BR-08 | UC-17, UC-19 | AC-17.03, AC-17.04, AC-17.05, AC-19.01 | TC-17.03, TC-17.04, TC-17.05, TC-19.01 | UAT-04, UAT-05 | Chưa chạy |
| FR-16 M | BRQ-06 / BR-09, BR-34 | UC-18, UC-19, UC-22, UC-30 | AC-18.01, AC-18.02, AC-18.03, AC-19.01, AC-22.01, AC-30.01 | TC-18.01, TC-18.02, TC-18.03, TC-19.01, TC-22.01, TC-30.01 | UAT-04, UAT-05, UAT-08 | Chưa chạy |
| FR-17 M | BRQ-06, BRQ-07, BRQ-16 / BR-09, BR-11, BR-12, BR-28, BR-34 | UC-18, UC-21, UC-22, UC-29, UC-30, UC-46 | AC-18.03, AC-21.02, AC-22.01, AC-22.02, AC-22.03, AC-29.02, AC-30.02, AC-46.01 | TC-18.03, TC-21.02, TC-22.01, TC-22.02, TC-22.03, TC-29.02, TC-30.02, TC-46.01 | UAT-08, UAT-10, UAT-14 | Chưa chạy |
| FR-18 M | BRQ-03, BRQ-06, BRQ-17 / BR-08, BR-09, BR-10, BR-34 | UC-19 | AC-19.01, AC-19.02 | TC-19.01, TC-19.02 | UAT-04, UAT-05 | Chưa chạy |
| FR-19 M | BRQ-02, BRQ-04, BRQ-06, BRQ-08 / BR-03, BR-06, BR-10, BR-13, BR-24 | UC-20 | AC-20.01, AC-20.02 | TC-20.01, TC-20.02 | UAT-04 | Chưa chạy |
| FR-20 M | BRQ-07, BRQ-17 / BR-11, BR-12, BR-29, BR-33 | UC-21, UC-22, UC-37 | AC-21.01, AC-21.02, AC-21.03, AC-22.03, AC-37.01 | TC-21.01, TC-21.02, TC-21.03, TC-22.03, TC-37.01 | UAT-10 | Chưa chạy |
| FR-21 M | BRQ-04, BRQ-08 / BR-13, BR-18, BR-24 | UC-23 | AC-23.01, AC-23.02 | TC-23.01, TC-23.02 | UAT-05, UAT-06, UAT-07 | Chưa chạy |
| FR-22 M | BRQ-08, BRQ-11 / BR-04, BR-15, BR-19 | UC-24, UC-33, UC-34 | AC-24.01, AC-24.02, AC-33.01, AC-34.02 | TC-24.01, TC-24.02, TC-33.01, TC-34.02 | UAT-05, UAT-07 | Chưa chạy |
| FR-23 M | BRQ-08, BRQ-13 / BR-13, BR-14, BR-15, BR-25 | UC-23, UC-24, UC-26, UC-27, UC-28 | AC-23.02, AC-24.02, AC-26.01, AC-26.05, AC-26.06, AC-27.04, AC-28.04 | TC-23.02, TC-24.02, TC-26.01, TC-26.05, TC-26.06, TC-27.04, TC-28.04 | UAT-06 | Chưa chạy |
| FR-24 M | BRQ-09, BRQ-10 / BR-16, BR-17 | UC-20, UC-23, UC-26, UC-27, UC-28, UC-33 | AC-20.01, AC-23.01, AC-26.02, AC-27.04, AC-28.01, AC-33.01 | TC-20.01, TC-23.01, TC-26.02, TC-27.04, TC-28.01, TC-33.01 | UAT-05, UAT-07 | Chưa chạy |
| FR-25 M | BRQ-12 / BR-03, BR-21, BR-22 | UC-25, UC-26, UC-27, UC-28 | AC-25.01, AC-25.02, AC-25.03, AC-26.03, AC-27.04, AC-28.04 | TC-25.01, TC-25.02, TC-25.03, TC-26.03, TC-27.04, TC-28.04 | UAT-07, UAT-08, UAT-09 | Chưa chạy |
| FR-26 M | BRQ-10, BRQ-12 / BR-17, BR-22 | UC-25, UC-26, UC-27, UC-28 | AC-25.01, AC-25.02, AC-26.03, AC-27.04, AC-28.02 | TC-25.01, TC-25.02, TC-26.03, TC-27.04, TC-28.02 | UAT-07, UAT-08, UAT-09 | Chưa chạy |
| FR-27 M | BRQ-09, BRQ-12, BRQ-13 / BR-16, BR-17, BR-18, BR-21, BR-26 | UC-26, UC-27, UC-28 | AC-26.02, AC-26.03, AC-26.04, AC-26.05, AC-27.01, AC-27.03, AC-28.01 | TC-26.02, TC-26.03, TC-26.04, TC-26.05, TC-27.01, TC-27.03, TC-28.01 | UAT-05, UAT-06, UAT-07, UAT-08 | Chưa chạy |
| FR-28 M | BRQ-09, BRQ-12, BRQ-13 / BR-18, BR-21, BR-27, BR-28 | UC-27, UC-28, UC-29 | AC-27.01, AC-27.02, AC-27.03, AC-28.04, AC-29.04 | TC-27.01, TC-27.02, TC-27.03, TC-28.04, TC-29.04 | UAT-06 | Chưa chạy |
| FR-29 M | BRQ-13 / BR-02, BR-12, BR-25, BR-26, BR-28 | UC-26, UC-27, UC-28, UC-36 | AC-26.03, AC-27.05, AC-28.03, AC-36.01, AC-36.04 | TC-26.03, TC-27.05, TC-28.03, TC-36.01, TC-36.04 | UAT-06, UAT-07, UAT-08 | Chưa chạy |
| FR-30 M | BRQ-13, BRQ-14 / BR-02, BR-26, BR-27, BR-34 | UC-27, UC-31, UC-32, UC-36 | AC-27.01, AC-31.02, AC-32.03, AC-36.01, AC-36.02, AC-36.03, AC-36.04 | TC-27.01, TC-31.02, TC-32.03, TC-36.01, TC-36.02, TC-36.03, TC-36.04 | UAT-06, UAT-08 | Chưa chạy |
| FR-31 M | BRQ-09, BRQ-11, BRQ-14 / BR-19, BR-27, BR-28 | UC-29, UC-34, UC-36 | AC-29.01, AC-29.02, AC-34.02, AC-36.03 | TC-29.01, TC-29.02, TC-34.02, TC-36.03 | UAT-05, UAT-06 | Chưa chạy |
| FR-32 M | BRQ-12 / BR-09, BR-23, BR-30 | UC-22, UC-30, UC-32 | AC-22.02, AC-30.01, AC-30.02, AC-30.03, AC-32.01, AC-32.03 | TC-22.02, TC-30.01, TC-30.02, TC-30.03, TC-32.01, TC-32.03 | UAT-08, UAT-09 | Chưa chạy |
| FR-33 M | BRQ-07, BRQ-12, BRQ-15 / BR-28, BR-29, BR-33, BR-34 | UC-22, UC-29, UC-34, UC-37 | AC-22.03, AC-29.03, AC-34.02, AC-37.01 | TC-22.03, TC-29.03, TC-34.02, TC-37.01 | UAT-05, UAT-10 | Chưa chạy |
| FR-34 M | BRQ-09, BRQ-10, BRQ-11, BRQ-15 / BR-16, BR-17, BR-20, BR-22, BR-27, BR-29 | UC-31, UC-32, UC-33 | AC-31.01, AC-31.02, AC-32.01, AC-33.01, AC-33.02 | TC-31.01, TC-31.02, TC-32.01, TC-33.01, TC-33.02 | UAT-05, UAT-07, UAT-08, UAT-09 | Chưa chạy |
| FR-35 M | BRQ-10, BRQ-12, BRQ-15, BRQ-17 / BR-20, BR-21, BR-22, BR-23, BR-24, BR-29 | UC-32 | AC-32.01, AC-32.02, AC-32.03, AC-32.04 | TC-32.01, TC-32.02, TC-32.03, TC-32.04 | UAT-08, UAT-09 | Chưa chạy |
| FR-36 M | BRQ-06, BRQ-11, BRQ-14 / BR-10, BR-19, BR-20, BR-23, BR-33, BR-34 | UC-24, UC-31, UC-32, UC-34, UC-35 | AC-24.01, AC-31.03, AC-32.04, AC-34.01, AC-34.02, AC-34.03, AC-35.01 | TC-24.01, TC-31.03, TC-32.04, TC-34.01, TC-34.02, TC-34.03, TC-35.01 | UAT-04, UAT-05, UAT-07, UAT-08, UAT-09, UAT-10 | Chưa chạy |
| FR-37 M | BRQ-14, BRQ-18 / BR-18, BR-27, BR-33, BR-34, BR-37 | UC-35, UC-45 | AC-35.01, AC-35.02, AC-45.01 | TC-35.01, TC-35.02, TC-45.01 | UAT-07, UAT-13, UAT-14 | Chưa chạy |
| FR-38 M | BRQ-07, BRQ-15 / BR-12, BR-23, BR-28, BR-29 | UC-21, UC-29, UC-31, UC-32, UC-37, UC-38, UC-39 | AC-21.03, AC-29.03, AC-31.01, AC-32.01, AC-32.02, AC-32.04, AC-37.01, AC-37.02, AC-38.01, AC-39.05 | TC-21.03, TC-29.03, TC-31.01, TC-32.01, TC-32.02, TC-32.04, TC-37.01, TC-37.02, TC-38.01, TC-39.05 | UAT-05, UAT-07, UAT-08, UAT-09, UAT-10 | Chưa chạy |
| FR-39 M | BRQ-15, BRQ-16 / BR-29, BR-31, BR-33, BR-34 | UC-35, UC-38, UC-39 | AC-35.01, AC-38.01, AC-38.02, AC-39.01 | TC-35.01, TC-38.01, TC-38.02, TC-39.01 | UAT-07, UAT-09, UAT-11 | Chưa chạy |
| FR-40 M | BRQ-15, BRQ-16 / BR-29, BR-30, BR-31 | UC-39 | AC-39.01, AC-39.02, AC-39.03, AC-39.04 | TC-39.01, TC-39.02, TC-39.03, TC-39.04 | UAT-09, UAT-11 | Chưa chạy |
| FR-41 M | BRQ-15, BRQ-16 / BR-31, BR-32, BR-34 | UC-40, UC-41 | AC-40.01, AC-40.02, AC-40.03, AC-41.01 | TC-40.01, TC-40.02, TC-40.03, TC-41.01 | UAT-09, UAT-11 | Chưa chạy |
| FR-42 M | BRQ-16 / BR-31, BR-32, BR-33 | UC-41, UC-46 | AC-41.01, AC-41.02, AC-46.02 | TC-41.01, TC-41.02, TC-46.02 | UAT-11, UAT-14 | Chưa chạy |
| FR-43 M | BRQ-16, BRQ-17 / BR-32, BR-34, BR-36 | UC-42, UC-44, UC-46 | AC-42.01, AC-42.02, AC-42.03, AC-44.03, AC-46.02 | TC-42.01, TC-42.02, TC-42.03, TC-44.03, TC-46.02 | UAT-09, UAT-12, UAT-13, UAT-14 | Chưa chạy |
| FR-44 M | BRQ-07, BRQ-14, BRQ-15 / BR-29, BR-33, BR-34 | UC-21, UC-29, UC-31, UC-32, UC-34, UC-37, UC-38, UC-40, UC-41, UC-42, UC-44 | AC-21.03, AC-29.03, AC-31.03, AC-32.04, AC-34.03, AC-37.02, AC-38.02, AC-40.03, AC-40.04, AC-41.03, AC-42.02, AC-42.03, AC-44.01 | TC-21.03, TC-29.03, TC-31.03, TC-32.04, TC-34.03, TC-37.02, TC-38.02, TC-40.03, TC-40.04, TC-41.03, TC-42.02, TC-42.03, TC-44.01 | UAT-07, UAT-09, UAT-10, UAT-11, UAT-12, UAT-13 | Chưa chạy |
| FR-45 M | BRQ-17 / BR-35, BR-37 | UC-43 | AC-43.01, AC-43.02 | TC-43.01, TC-43.02 | UAT-09, UAT-13 | Chưa chạy |
| FR-46 M | BRQ-17 / BR-36, BR-37 | UC-42, UC-44 | AC-42.01, AC-42.03, AC-44.01, AC-44.02, AC-44.03 | TC-42.01, TC-42.03, TC-44.01, TC-44.02, TC-44.03 | UAT-09, UAT-10, UAT-12, UAT-13 | Chưa chạy |
| FR-47 S | BRQ-03, BRQ-18 / BR-04, BR-19, BR-37 | UC-45 | AC-45.01, AC-45.02 | TC-45.01, TC-45.02 | UAT-13, UAT-14 | Chưa chạy |
| FR-48 M | BRQ-16, BRQ-18, BRQ-19 / BR-05, BR-08, BR-34, BR-36, BR-37 | UC-46 | AC-46.01, AC-46.02, AC-46.03 | TC-46.01, TC-46.02, TC-46.03 | UAT-14 | Chưa chạy |

## 2. NFR → mục tiêu / Test / UAT

| NFR | Mục tiêu / BR | FR liên quan theo SRS | NT | UAT liên quan | Trạng thái |
|---|---|---|---|---|---|
| NFR-01 M | OBJ-01, OBJ-06 / BR-01, BR-37 | FR-07, FR-19, FR-39, FR-45, FR-46 | NT-01 | — | Chưa chạy |
| NFR-02 M | OBJ-03, OBJ-05 / BR-04, BR-08, BR-16, BR-31 | FR-15, FR-27, FR-40 | NT-02 | — | Chưa chạy |
| NFR-03 M | OBJ-03, OBJ-05, OBJ-06 / BR-10, BR-20, BR-23, BR-29 | FR-18, FR-34, FR-35, FR-38 | NT-03 | — | Chưa chạy |
| NFR-04 M | OBJ-03, OBJ-06 / BR-10, BR-31, BR-32, BR-34 | FR-17, FR-18, FR-34, FR-41, FR-42 | NT-04 | — | Chưa chạy |
| NFR-05 M | OBJ-02, OBJ-04 / BR-01, BR-02, BR-27 | FR-02, FR-03, FR-30 | NT-05 | — | Chưa chạy |
| NFR-06 M | OBJ-04 / BR-01, BR-34 | FR-01, FR-02, FR-03 | NT-06 | — | Chưa chạy |
| NFR-07 M | OBJ-01, OBJ-04 / BR-06, BR-34 | FR-04, FR-12, FR-19 | NT-07 | — | Chưa chạy |
| NFR-08 M | OBJ-04, OBJ-06 / BR-05, BR-27, BR-34 | FR-04, FR-10, FR-30, FR-41 | NT-08 | — | Chưa chạy |
| NFR-09 M | OBJ-03, OBJ-04 / BR-08, BR-31, BR-32 | FR-15, FR-17, FR-42, FR-48 | NT-09 | — | Chưa chạy |
| NFR-10 S | OBJ-03, OBJ-06 / BR-31, BR-32, BR-34, BR-36 | FR-04, FR-42, FR-46, FR-48 | NT-10 | — | Chưa chạy |
| NFR-11 M | OBJ-01, OBJ-02, OBJ-06 / BR-14, BR-17, BR-37 | FR-14, FR-23, FR-45, FR-46 | NT-11 | UAT-15 | Chưa chạy |
| NFR-12 M | OBJ-01, OBJ-02, OBJ-04 / BR-13, BR-26, BR-33 | FR-19, FR-21, FR-29, FR-37, FR-39 | NT-12 | UAT-15 | Chưa chạy |
| NFR-13 M | OBJ-01, OBJ-04 / BR-01, BR-34 | FR-03, FR-37, FR-39 | NT-13 | UAT-15 | Chưa chạy |
| NFR-14 S | OBJ-01, OBJ-04 / BR-01, BR-34 | FR-07, FR-13, FR-21, FR-39 | NT-14 | UAT-15 | Chưa chạy |
| NFR-15 M | OBJ-01, OBJ-03, OBJ-04, OBJ-05, OBJ-06 / BR-29, BR-30, BR-34 | FR-04, FR-16, FR-40, FR-48 | NT-15 | — | Chưa chạy |

## 3. Ví dụ đọc ngược

TC-36.01 → AC-36.01 → US-36 / UC-36 → FR-29, FR-30 → BRQ-13/14, BR-26/27 → DT-02 (lũy kế F/X). UAT-06 liên quan. Nếu đổi ngưỡng, đánh giá ảnh hưởng cả tiêu chí biên AC-28.03, AC-36.01/04, báo cáo và prototype. Không sửa baseline ngầm.

Xem [nguồn FR → BRQ/BR/BPMN](../04-dac-ta-yeu-cau/06-ma-tran-truy-vet.md), [UC → mô hình → dữ liệu](../06-mo-hinh-he-thong/05-truy-vet.md), [danh mục test](03-test-case.md), [UAT](06-kich-ban-uat.md).
