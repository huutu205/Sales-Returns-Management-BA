# Rà soát Phase 07 — Acceptance & Verification

**Trạng thái:** review thiết kế, không có kết quả thực thi phần mềm.

## 1. Rủi ro từ Phase 06 được chuyển thành ca kiểm tra

Các ID RV kế thừa [Phase 06](../06-mo-hinh-he-thong/06-kiem-tra-phase-06.md). Một case có thể chỉ kiểm một phần rủi ro; chạy tất cả case liên quan để xác minh.

| RV | Rủi ro cần kiểm | TC / NT liên quan | UAT liên quan |
|---|---|---|---|
| RV-0601 | Phiên và quyền, quyền tài chính mặc định | TC-01.02, TC-01.03, TC-04.02, TC-04.03, NT-05, NT-06 | UAT-01 |
| RV-0602 | Hai người tranh tồn | TC-17.03, NT-02 | UAT-04 (luồng bán, tranh tồn bằng TC/NT) |
| RV-0603 | Sửa chốt trước thu | TC-17.04, TC-20.02 | UAT-04 |
| RV-0604 | Khoản thu chưa rõ/lệch | TC-18.03, TC-22.01, TC-22.02, TC-22.03 | UAT-10 |
| RV-0605 | Hủy có thu lệch | TC-21.03, TC-37.01, TC-40.04 | UAT-10 |
| RV-0606 | Tranh vị trí/giá trị gốc | TC-26.02, TC-28.01, NT-02 | UAT-05 |
| RV-0607 | Mất chứng từ giấy, lỗi nguồn cứng | TC-23.02, TC-36.02, TC-36.03 | UAT-06 |
| RV-0608 | Ngưỡng 2 triệu và re-evaluation | TC-28.03, TC-36.01, TC-36.04 | UAT-06 |
| RV-0609 | Sửa yêu cầu đã duyệt | TC-27.01, TC-27.02, TC-27.03 | UAT-06 |
| RV-0610 | Từ chối trả hàng khách, Q riêng | TC-24.01, TC-29.01, TC-34.02 | UAT-05 |
| RV-0611 | Đổi thu T chưa rõ | TC-30.02, TC-32.03 | UAT-08 |
| RV-0612 | Đổi rẻ hơn, Q sang U, F | TC-31.01, TC-32.02, TC-33.01, NT-03 | UAT-07, UAT-09 |
| RV-0613 | Đổi tiếp trả hàng thay thế | TC-32.02, TC-43.02, TC-44.03 | UAT-09 |
| RV-0614 | Gửi lại sau timeout | TC-31.01, NT-04 | UAT-07 |
| RV-0615 | Hoàn từng phần và chưa rõ | TC-39.01, TC-39.03, TC-40.03, TC-41.01 | UAT-11 |
| RV-0616 | Chi sai số/nguồn thực tế | TC-42.01, TC-42.02, TC-42.03 | UAT-12 |
| RV-0617 | Hoàn đủ còn bàn giao | TC-34.03, TC-40.04 | UAT-09, UAT-10 |
| RV-0618 | Tự duyệt/đổi tồn sau duyệt | TC-12.02, TC-13.02, NT-05 | UAT-03 |
| RV-0619 | Chứng từ tiền đến muộn | TC-44.02, NT-11 | UAT-13 |
| RV-0620 | Cuối ca còn việc mở | TC-46.01, TC-46.02, TC-46.03 | UAT-14 |

## 2. Kiểm tra cấu trúc và chất lượng tài liệu

- [x] Có 46 US đúng ID UC và ngữ cảnh; không thêm actor khách/hệ thống hay cấp quyền mới.
- [x] 130 AC có điều kiện, hành động, kỳ vọng, FR liên quan, gồm chính/ngoại lệ/biên/quyền/đồng thời.
- [x] 130 TC chức năng từ 130 AC; 15 NT có phương pháp/điều kiện/tiêu chí; 15 UAT có 45 bước và người phụ trách dự kiến.
- [x] RTM có đủ 63 yêu cầu; nguồn Phase 04 và UC Phase 05 không đổi, tất cả FR/NFR có case trực tiếp; 48 FR có UAT liên quan. Không tuyên bố mọi nhánh hoặc mọi cặp UC–FR đã được kiểm thử.
- [x] Đã soát xét các ví dụ E-01–07, ngưỡng F/X, ranh giới ngày, giữ B/R/Q, quyền trả, tiền thu/chi thật và N/P/H; chỉ kiểm tra công thức và tính nhất quán trong tài liệu.
- [x] Có mẫu thực thi 145 ID, mẫu 15 UAT, defect log và biên bản chưa ký. Không gắn Pass giả.
- [x] Quy ước ưu tiên M/S đúng baseline. Đã phân biệt review prototype và nghiệm thu MVP.

Chạy các validator tại repo:

```bash
python tools/generate_acceptance.py
python tools/validate_acceptance.py
python tools/validate_system_models.py
python tools/validate_use_cases.py
python tools/validate_srs.py
python tools/validate_bpmn.py
```

## 3. Quyết định và giới hạn

| Quyết định | Tác động / điều chưa được xác nhận |
|---|---|
| Một US cho mỗi UC, một TC mỗi AC | Giữ truy vết đơn giản; UC nội bộ viết theo giá trị của DT qua UC gọi; có thể tách story nhỏ hơn khi lập sprint thực tế. |
| Một NT mỗi NFR với nhiều bước/điều kiện | Đủ độ phủ cấp requirement; đội QA cần phân rã nhiều phép đo/test kỹ thuật khi có backend. |
| 15 UAT xuyên vai trò | Kịch bản trọng tâm và UI, không thay test chức năng/phi chức năng đầy đủ; UAT ref chỉ liên quan nghiệp vụ. |
| Dữ liệu fixture logic, không script seed SQL | ERD Phase 06 chưa phải schema vật lý; fixture sẵn sàng để kỹ thuật cụ thể hóa. |
| CSV + Markdown | CSV lọc/sort trên Excel, Markdown dễ đọc GitHub; không dùng Excel workbook hoặc quản lý test chuyên dụng ở phase này. |
| Chưa ký nghiệm thu | Dự án cá nhân giả lập, chưa có stakeholder doanh nghiệp thật hay phần mềm MVP; toàn bộ 145 case và 15 UAT Chưa chạy. |

**Đầu ra cho Phase 08:** prototype bám US/AC, ưu tiên luồng UAT bán/đổi/trả/duyệt/hoàn/báo cáo; review NFR-11–14 trong phạm vi UI. Bố cục tiếng Việt, màu trung tính, trạng thái có nhãn, thông báo lỗi rõ, phân tách quyền mô phỏng; không giả lập kết quả backend thành chứng nhận thật.

**Rà soát Phase 09:** 6 tiêu chí bổ sung lấp 10 liên kết UC–FR thiếu kiểm chứng trực tiếp; kết quả thiết kế không phải thực thi UAT.
