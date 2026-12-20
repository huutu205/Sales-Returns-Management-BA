# User Acceptance Testing — Kế hoạch nghiệm thu

**Phiên bản 0.7.1 · Trạng thái: kế hoạch / chưa thực thi**

## 1. Mục tiêu và phạm vi

UAT xác nhận người sử dụng nghiệp vụ có thể hoàn thành công việc thực tế theo chính sách đã thống nhất: bán và giao, tiếp nhận/kiểm hàng, duyệt ngoại lệ, chấp nhận trả/đổi, hoàn có bằng chứng, theo dõi việc mở và báo cáo. Kịch bản nghiệp vụ dựa trên 46 UC; mỗi bước có kết quả quan sát, chủ thể và AC liên quan.

Không xem UAT là test đơn vị, kiểm thử bảo mật, tải hay kiểm định kế toán/pháp lý. MVP chưa được xây dựng; không dùng thông tin khách thật, kết nối ngân hàng/gửi thông báo thật, hoặc tự chuyển tiền trong cả demo lẫn kiểm thử. Báo cáo là vận hành giả lập.

| Tầng | Phạm vi chạy sau này | Điều kiện đánh giá |
|---|---|---|
| Review tài liệu Phase 07 | 46 US, 130 AC, 145 case, 15 UAT, 63 dòng RTM | Đủ truy vết, cụ thể, rõ quyền, tính tiền và dữ liệu; không đánh dấu TC/UAT đã chạy |
| Review prototype Phase 08 | Màn hình tiếng Việt, thao tác, xác nhận, dữ liệu mô phỏng; UAT-15 và các bước khả dụng ở UAT-01–14 | Ghi “mô phỏng UI”; phần server/tiền/kho không triển khai đánh dấu Không áp dụng hoặc Bị chặn có lý do; không suy ra MVP đạt |
| Nghiệm thu MVP tương lai | Toàn bộ TC/NT bắt buộc + hành trình UAT phù hợp yêu cầu đã thống nhất | Build thật, dữ liệu thử, vai trò, hạ tầng, rollback và bằng chứng kiểm chứng; ký theo thẩm quyền |

## 2. Phân công dự kiến

| Vai trò | Nhiệm vụ nghiệm thu |
|---|---|
| BA | Chuẩn bị fixture, hướng dẫn, RTM, điều phối test, ghi lỗi và đánh giá ảnh hưởng; không tự thay thế xác nhận nghiệp vụ. |
| Thu ngân (TN) | Bán, thu, chốt/giữ tồn, chứng từ, hủy và việc thu cuối ca. Không chi hoàn. |
| Đổi trả (DT) | Tra nguồn, tiếp nhận, gửi/sửa, chấp nhận/từ chối/hủy theo quyền, thông báo và hồ sơ mở. |
| Kho (KHO) | Nhận/kiểm/phân loại, ghi nhập và điều chỉnh, xác nhận bàn giao vật lý. |
| Quản lý (QL) | Xác nhận cấp quyền, cấu hình, duyệt độc lập, rà báo cáo và quyết định nghiệm thu nghiệp vụ. |
| Kế toán (KT) | Xác minh thu/chi ngoài hệ thống bằng chứng giả, đối soát, N/P/H, báo cáo và chặn sai lệch. |
| Quản trị (QT) | Tài khoản/quyền có căn cứ, phiên và kỹ thuật; không trao quyền tài chính mặc định. |
| QA/đội kỹ thuật tương lai | Môi trường, dữ liệu, test hệ thống/NFR, phân tích lỗi và hỗ trợ retest. |

Tất cả vai trò là nhân sự mô phỏng trong case study. Chưa xác nhận có đại diện doanh nghiệp thật hoặc ngày nghiệm thu.

## 3. Điều kiện bắt đầu

1. Baseline chức năng/phi chức năng được chủ dự án giả lập chấp nhận; phạm vi prototype và MVP được phân biệt.
2. Có phiên bản/build, môi trường test riêng, tài khoản theo vai trò và fixture có thể reset. Ghi ngày giờ theo Asia/Ho_Chi_Minh.
3. Đối với UAT MVP: đã chạy test hệ thống liên quan, không có lỗi nghiêm trọng chưa xử lý gây sai số dư/tiền/quyền; có chức năng kiểm chứng lưu bền, đối soát, audit.
4. Người review được hướng dẫn ngắn, có kịch bản và biểu mẫu; không dùng tài khoản/chứng từ thật.
5. Thiếu điều kiện thì **Bị chặn**, không ghi Không đạt thay cho chưa thể chạy.

## 4. Trình tự chạy

- Chuẩn bị môi trường/fixture theo [dữ liệu thử](07-du-lieu-kiem-thu.md); chạy TC và NT liên quan trước. Dữ liệu độc lập giữa kịch bản, reset để không cộng tiền/kho trùng.
- Thực hiện [15 UAT](06-kich-ban-uat.md) theo vai trò; sau mỗi bước lưu kết quả thực tế, số dư, trạng thái và bằng chứng đã che dữ liệu nhạy cảm.
- Ghi [test-execution.csv](templates/test-execution.csv) và [uat-results.csv](templates/uat-results.csv) (sao chép theo build). Tạo lỗi khi kỳ vọng không khớp.
- Sau sửa: retest ID lỗi và test hồi quy liên quan FR/UC/AC theo RTM; lưu build và bằng chứng mới, không xóa lịch sử lần chạy.
- Xin quyết định nghiệm thu trong [biên bản](templates/uat-signoff.md) sau khi kiểm tra điều kiện kết thúc, ghi mọi ngoại lệ được chấp thuận.

## 5. Trạng thái và mức độ lỗi

| Trạng thái test | Điều kiện |
|---|---|
| Chưa chạy | Chưa có lần thực thi. |
| Đạt | Tất cả bước/điều kiện của case thỏa với bằng chứng. |
| Không đạt | Có ít nhất một sai khác có chứng cứ. |
| Bị chặn | Không thể chạy do môi trường/dữ liệu/tiền đề; ghi lý do và người xử lý. |
| Không áp dụng | Ngoài phạm vi phiên nghiệm thu đã được xác nhận trước; ghi lý do, không loại M khi nghiệm thu MVP. |

| Severity | Ví dụ | Hành động |
|---|---|---|
| Critical | Trả/chi trùng, tồn âm, cho tự duyệt hoặc lộ dữ liệu nhạy cảm, không thể truy vết tiền | Dừng nghiệm thu luồng, cô lập dữ liệu thử; sửa và hồi quy bắt buộc |
| High | Sai C/S/K/T/F, hoàn thành khi tiền chưa rõ, sai báo cáo kỳ, mất liên kết nguồn | Sửa trước ký; chạy lại liên phân hệ |
| Medium | Bộ lọc/hiển thị trạng thái sai không làm thay đổi số dư nhưng gây khó theo dõi | Ưu tiên sửa; chỉ hoãn nếu người phụ trách đồng ý và không vi phạm M |
| Low | Lỗi bố cục/nhãn không chặn thao tác và không làm sai nghiệp vụ | Sửa hoặc ghi tồn đọng có quyết định |

Priority xử lý khác severity; quyết định P0–P3 dựa rủi ro, mức độ ảnh hưởng và phiên nghiệm thu. Lỗi không được hạ severity chỉ để ký. Mẫu [defect-log.csv](templates/defect-log.csv) lưu nguồn TC/UAT/FR, môi trường, bước tái hiện, kỳ vọng, thực tế, bằng chứng, trách nhiệm, retest và quyết định ngoại lệ.

## 6. Điều kiện kết thúc đề xuất

**Nghiệm thu MVP:** 100% case áp dụng cho yêu cầu M được chạy và đạt, UAT nghiệp vụ trong phạm vi đạt; không có Critical/High mở hoặc case M bị chặn/không đạt; S chưa đạt chỉ hoãn khi có quyết định rõ và không ảnh hưởng bất biến/quyền/tiền. 15 NFR vẫn cần đo hoặc có quyết định xử lý đúng ưu tiên; không dùng đánh giá UI thay bằng chứng backend. Người sở hữu nghiệp vụ xác nhận theo thẩm quyền; BA tổng hợp, không tự ký thay.

**Review prototype:** đánh giá riêng phần UI và dữ liệu mô phỏng, ghi danh mục giới hạn/không áp dụng có lý do và phần cần kiểm chứng ở MVP. Không gọi kết quả prototype là UAT MVP.

Báo cáo:
- Số case trong phạm vi = tổng thiết kế − số Không áp dụng có căn cứ.
- Tỷ lệ thực thi = (Đạt + Không đạt) / số case trong phạm vi; Bị chặn vẫn nằm mẫu số.
- Tỷ lệ đạt trên đã chạy = Đạt / (Đạt + Không đạt); nếu mẫu số 0 ghi “Chưa có dữ liệu”, không công bố 100%.
- Độ phủ thiết kế = số requirement có ít nhất một test liên kết / tổng requirement. Chỉ phản ánh độ phủ truy vết, không phải tỷ lệ đạt.

**Hiện tại:** 145 case thiết kế và 15 UAT đều Chưa chạy; chưa có kết quả thực tế, defect đã ghi nhận hoặc chữ ký. Mọi ngưỡng/điều kiện kết thúc là đề xuất cho MVP giả lập.
