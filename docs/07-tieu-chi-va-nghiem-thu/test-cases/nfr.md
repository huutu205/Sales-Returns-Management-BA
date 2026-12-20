# Non-functional Test Case

**15 bài kiểm tra mục tiêu chất lượng.** Chưa thực hiện. Phạm vi và cấu hình phải được ghi thực tế. Không suy ra NFR đạt từ ảnh/demonstration.

[Danh mục test](../03-test-case.md) · [NFR baseline](../../04-dac-ta-yeu-cau/03-yeu-cau-phi-chuc-nang.md)

## NT-01 — Độ trễ theo nhóm

**Nguồn:** NFR-01 · Hiệu năng · ưu tiên M · Chưa chạy.

**Môi trường:** MVP có backend và công cụ tải

**Điều kiện/dữ liệu:** Bộ dữ liệu 5.000 SKU, 20.000 hóa đơn, 3.000 YC; 10 phiên nhân viên; cấu hình, cache và mạng ghi rõ.

**Bước thực hiện:**

1. Khởi tạo tải 10 phiên và dữ liệu theo mẫu chuẩn; đo cả lỗi.
2. Chạy ít nhất 100 yêu cầu cho từng nhóm tra cứu danh mục/hóa đơn/YC/nghĩa vụ, ghi thông thường và báo cáo 31 ngày.
3. Tính p95 riêng từng nhóm từ gửi đến phản hồi hệ thống; ghi số mẫu, số lỗi, p95 và điều kiện.

**Tiêu chí đạt:** Tra cứu p95 ≤ 2 s; ghi p95 ≤ 3 s; báo cáo p95 ≤ 5 s; không lỗi làm sai số liệu. Không tính thời gian con người/đối soát ngoài hệ thống; không bỏ mẫu lỗi khỏi báo cáo.

**Bằng chứng cần thu:** Log lần đo, bảng n/p95/lỗi từng nhóm, mô tả máy chủ/DB/mạng/cache.

## NT-02 — 10 phiên và tranh chấp

**Nguồn:** NFR-02 · Đồng thời · ưu tiên M · Chưa chạy.

**Môi trường:** MVP có backend và dữ liệu đồng thời

**Điều kiện/dữ liệu:** Dữ liệu chuẩn; 10 phiên; fixture B=5 R=0, HD mua 1 vị trí, N=300.000 P=0 H=0.

**Bước thực hiện:**

1. Chạy 10 phiên thao tác hỗn hợp trong 30 phút.
2. Dùng barrier đồng thời: 2 chốt mỗi chốt 3; 2 gửi tranh cùng vị trí; 2 chuẩn bị lần chi khác ID cùng N.
3. Kiểm tra sau từng lần và cuối 30 phút bằng truy vấn sổ/giữ/chi.

**Tiêu chí đạt:** Không tồn âm, không vượt B/R, không tiêu thụ vị trí hay chi trùng; mỗi tài nguyên chỉ nhận kết quả hợp lệ, bên thua có thông báo cập nhật; không giao dịch mồ côi.

**Bằng chứng cần thu:** Log phiên, request ID, thời điểm, trước–sau B/R/P/H, quyền trả.

## NT-03 — Rollback tại từng điểm ghi

**Nguồn:** NFR-03 · Tính nguyên tử · ưu tiên M · Chưa chạy.

**Môi trường:** MVP, môi trường thử lỗi có kiểm soát

**Điều kiện/dữ liệu:** Fixture bán HD-01 thu xác minh, đổi C=100.000 S=80.000 F=20.000, dữ liệu sổ/giữ trước xử lý.

**Bước thực hiện:**

1. Chèn lỗi có kiểm soát giữa lưu hóa đơn, xuất/giải phóng giữ và ghi doanh số; chạy lại trên fixture sạch.
2. Chèn lỗi giữa ghi C, tiêu thụ quyền, chuyển Q, xuất hàng thay thế, tạo hóa đơn đổi và N; kiểm tra mỗi điểm.
3. Giả lập lỗi sau khi đã có bằng chứng tiền ngoài hệ thống nhưng chưa rõ ghi nhận; khôi phục và đối soát.

**Tiêu chí đạt:** Không lưu phần giao dịch dở dang; tất cả đối tượng trong TX hoặc cùng ghi hoặc không ghi; sự kiện tiền bên ngoài không bị giả định rollback, phải vào đối soát.

**Bằng chứng cần thu:** Log tiêm lỗi, ảnh/truy vấn snapshot trước–sau, sổ kho và tiền/audit.

## NT-04 — Gửi lặp và mất phản hồi

**Nguồn:** NFR-04 · Idempotency · ưu tiên M · Chưa chạy.

**Môi trường:** MVP có backend hỗ trợ idempotency

**Điều kiện/dữ liệu:** HD-01, YC-R01, LC-01 có khóa yêu cầu ổn định và tham chiếu; có chứng từ thử.

**Bước thực hiện:**

1. Gửi thao tác ghi/chấp nhận/thu/chi cùng khóa và cùng payload 10 lần; so sổ.
2. Ngắt kết nối sau commit nhưng trước phản hồi, tải lại và gửi cùng khóa; thử cùng khóa khác payload.
3. Với tiền chưa rõ, thử lần thu/chi mới bằng ID khác trước xác minh.

**Tiêu chí đạt:** Chỉ một hiệu lực tiền/kho/giá trị trả theo khóa; cùng khóa khác payload bị từ chối; chưa rõ khóa thao tác mới và hiện bước xác minh.

**Bằng chứng cần thu:** Request/response log 10 lần, mã nguồn, count bản ghi, audit.

## NT-05 — Truy cập trái quyền

**Nguồn:** NFR-05 · Bảo mật · ưu tiên M · Chưa chạy.

**Môi trường:** MVP; prototype chỉ review hiển thị menu và hành vi demo

**Điều kiện/dữ liệu:** Các tài khoản demo TN, DT, KHO, QL, KT, QT; đối tượng ngoài ca; DT kiêm QL.

**Bước thực hiện:**

1. TN truy cập trực tiếp chi tiết/lệnh xác minh chi; KHO thử mở liên hệ khách; QT thử duyệt.
2. DT kiêm QL thử duyệt hồ sơ chính mình gửi; truy cập ID ngoài phạm vi.
3. Thu hồi quyền đang dùng và gửi lại yêu cầu bằng phiên cũ.

**Tiêu chí đạt:** Mặc định từ chối mọi truy vấn/lệnh ngoài quyền; không xuất dữ liệu hoặc thay đổi sổ; quyền thu hồi hiệu lực tại yêu cầu tiếp theo.

**Bằng chứng cần thu:** Ma trận request/role/response, log quyền, so trạng thái trước–sau; chỉ dữ liệu giả.

## NT-06 — Phiên, mật khẩu, giới hạn sai

**Nguồn:** NFR-06 · Bảo mật · ưu tiên M · Chưa chạy.

**Môi trường:** MVP có xác thực thực sự

**Điều kiện/dữ liệu:** Tài khoản giả TN-A; đồng hồ thử, quyền xem cấu hình/log bảo mật trong môi trường test.

**Bước thực hiện:**

1. Kiểm tra dữ liệu lưu mật khẩu/token và log; đăng nhập rồi đăng xuất/khóa tài khoản, dùng lại phiên cũ.
2. Để phiên không hoạt động 30 phút, thử thao tác bảo vệ; kiểm tra trước mốc 30 phút với phiên riêng.
3. Gửi 5 lần sai trong 15 phút trên cùng tài khoản; thử lần vượt giới hạn; xem thông báo.

**Tiêu chí đạt:** Không lưu mật khẩu rõ hoặc lộ bí mật; phiên cũ bị thu hồi, hết hạn sau 30 phút không hoạt động; lần thử vượt giới hạn 5/15 phút bị hạn chế, hướng dẫn tiếng Việt.

**Bằng chứng cần thu:** Cấu hình đã che bí mật, dấu thời gian, log phiên, kết quả kiểm tra giới hạn.

## NT-07 — Tối thiểu hóa dữ liệu khách

**Nguồn:** NFR-07 · Riêng tư · ưu tiên M · Chưa chạy.

**Môi trường:** MVP; review dữ liệu và UI prototype được một phần

**Điều kiện/dữ liệu:** Khách lẻ và KH-GIA01 dùng tên giả, chuỗi liên hệ demo; TN/DT/KHO/KT/QL.

**Bước thực hiện:**

1. Lập khách lẻ không nhập PII; lưu hồ sơ khách đồng ý với trường tối thiểu.
2. So màn hình và dữ liệu xuất/log của KHO/KT và vai trò được phép; thử mở liên hệ không cần thiết.
3. Rà repo, fixture và log, che token/mật khẩu; rà luồng ẩn liên hệ không mất khóa.

**Tiêu chí đạt:** Chỉ lưu dữ liệu cần thiết có đồng ý; không có dữ liệu thật, bí mật hoặc liên hệ đầy đủ trong log/báo cáo không cần; KHO/KT không xem liên hệ không phục vụ nhiệm vụ.

**Bằng chứng cần thu:** Checklist trường, ảnh che thông tin demo, mẫu log/xuất đã làm sạch.

## NT-08 — Truy xuất 20 sự kiện nhạy cảm

**Nguồn:** NFR-08 · Kiểm toán · ưu tiên M · Chưa chạy.

**Môi trường:** MVP có ghi audit

**Điều kiện/dữ liệu:** Tạo ít nhất 20 sự kiện thực thi thử, gồm giá, kho, duyệt, thu, chi, quyền; có ID nguồn.

**Bước thực hiện:**

1. Lập bảng mẫu tối thiểu 20 sự kiện, phân bố mọi nhóm trên.
2. Từ từng chứng từ truy log người/thời điểm/nguồn/hành động/trước–sau/lý do/tham chiếu khi cần.
3. Dùng quyền vận hành thử sửa/xóa nhật ký; so dữ liệu trước–sau.

**Tiêu chí đạt:** 20/20 mẫu trở lên đủ trường theo nghiệp vụ; không sửa/xóa thành công; không lộ bí mật và lịch sử theo đúng quyền.

**Bằng chứng cần thu:** Bảng 20+ ID, trường bắt buộc, bằng chứng read-only, log kiểm thử sửa/xóa.

## NT-09 — Tải lại và gián đoạn

**Nguồn:** NFR-09 · Khôi phục phiên · ưu tiên M · Chưa chạy.

**Môi trường:** MVP có lưu bền; demo không chứng minh độ bền

**Điều kiện/dữ liệu:** HD nháp đã lưu, HD đang giữ, YC/thu chưa rõ và LC chưa rõ H>0.

**Bước thực hiện:**

1. Lưu nháp, tải lại và tra ID; ngắt/kết nối lại trong lúc đã giữ tồn.
2. Gián đoạn ngắn trước/sau trạng thái ghi thu và chi chưa rõ; khởi động lại, tra hồ sơ.
3. Thử chốt/thu/chi lại khi chưa xác minh; kiểm tra sổ/giữ.

**Tiêu chí đạt:** Mọi hồ sơ đã ghi đọc lại được; R/H vẫn đúng, không tự ghi tiền/chuyển trạng thái/xóa giữ; chưa rõ tiếp tục bị chặn và có hướng xử lý.

**Bằng chứng cần thu:** Ảnh/ID trước–sau, log gián đoạn, sổ và thông báo.

## NT-10 — Diễn tập sao lưu và phục hồi

**Nguồn:** NFR-10 · Khôi phục thảm họa · ưu tiên S · Chưa chạy.

**Môi trường:** MVP/hạ tầng thử; không áp dụng nghiệm thu production bằng prototype

**Điều kiện/dữ liệu:** Bản sao dữ liệu tổng hợp, mốc sao lưu kiểm soát, giao dịch tiền đang dở; môi trường cô lập.

**Bước thực hiện:**

1. Ghi mốc sao lưu và mốc sự cố giả lập; phục hồi bản gần nhất.
2. Đo RPO từ mốc dữ liệu phục hồi tới sự cố, RTO từ bắt đầu sự cố tới dịch vụ khôi phục được dùng có kiểm soát.
3. Kiểm tra tính toàn vẹn; thử giao dịch tiền liên quan chưa đối soát với chứng từ ngoài snapshot.

**Tiêu chí đạt:** Có bản sao hằng ngày; RPO ≤ 24 giờ, RTO ≤ 4 giờ; tiền chưa đối soát bị khóa, không chi/thu lặp.

**Bằng chứng cần thu:** Nhật ký backup/restore, mốc thời gian và phép tính RPO/RTO, bảng đối soát sau phục hồi.

## NT-11 — Tiếng Việt, tiền và ngày

**Nguồn:** NFR-11 · UI & định dạng · ưu tiên M · Chưa chạy.

**Môi trường:** Prototype: nhãn/định dạng; MVP: thời gian và tính toán

**Điều kiện/dữ liệu:** Tên Sổ tay, số 1.250.000 ₫ và 289.999 ₫, mốc bán 13/12/2026; đổi múi giờ máy test.

**Bước thực hiện:**

1. Review nhãn, trạng thái, lỗi, hướng dẫn các màn hình; tìm tên có dấu.
2. Nhập/hiển thị 1.250.000 và E-01 số lẻ 289.999; kiểm tra ngày dd/MM/yyyy.
3. Kiểm tra tiếp nhận 20/12 23:59 vs 21/12 00:00 và báo cáo kỳ khi múi giờ thiết bị khác.

**Tiêu chí đạt:** Tiếng Việt có dấu; định dạng nguyên đồng VND, không làm tròn; ngày dd/MM/yyyy; thời gian nghiệp vụ Asia/Ho_Chi_Minh không lệch mốc.

**Bằng chứng cần thu:** Ảnh màn hình, bảng giá trị kỳ vọng/thực tế, timezone thiết bị và kết quả biên.

## NT-12 — 5 nhiệm vụ sử dụng

**Nguồn:** NFR-12 · Usability · ưu tiên M · Chưa chạy.

**Môi trường:** Prototype hoặc MVP, kết quả chỉ cho môi trường đã thử

**Điều kiện/dữ liệu:** Người review được hướng dẫn ngắn; màn hình desktop; fixture bán, HD, YC, chờ duyệt, nghĩa vụ; không dữ liệu thật.

**Bước thực hiện:**

1. Lần lượt: lập/chốt bán mẫu, tìm HD-E01, gửi trả ST-A, tìm YC chờ duyệt, xem nghĩa vụ NVH-01; dùng đồng hồ cho từng tác vụ.
2. Ghi thành công, thời gian, lỗi nghiêm trọng, khó hiểu/nhầm trạng thái; không hướng dẫn từng click.
3. Rà nút chính, nguồn/trạng thái/số tiền/bước tiếp, xác nhận thao tác không thể đảo ngược và màu sắc.

**Tiêu chí đạt:** Ít nhất 4/5 nhiệm vụ thành công ≤ 2 phút/nhiệm vụ, không lỗi nghiệp vụ nghiêm trọng; hành động rõ, xác nhận phù hợp, UI sáng trung tính.

**Bằng chứng cần thu:** Phiếu 5 nhiệm vụ có giờ bắt đầu/kết thúc, thành công, lỗi và ghi chú; ghi reviewer.

## NT-13 — Tương phản, bàn phím và zoom

**Nguồn:** NFR-13 · Tiếp cận · ưu tiên M · Chưa chạy.

**Môi trường:** Prototype/MVP, không phải chứng nhận tiếp cận

**Điều kiện/dữ liệu:** Màn bán, tiếp nhận, phê duyệt, hoàn, báo cáo; trình duyệt desktop và công cụ đo tương phản.

**Bước thực hiện:**

1. Đo cặp màu chữ thường/nền ở các màn trọng yếu, ghi tỷ lệ.
2. Dùng Tab/Shift+Tab/Enter, kiểm tra thứ tự và focus, xác nhận tác vụ chính không phụ thuộc chuột.
3. Zoom 200%, kiểm tra bảng cuộn và trạng thái có nhãn văn bản ngoài màu.

**Tiêu chí đạt:** Chữ thường ≥ 4,5:1; thao tác cơ bản bằng bàn phím, focus rõ; trạng thái không chỉ bằng màu; zoom 200% vẫn đọc/thao tác được, bảng cuộn phù hợp.

**Bằng chứng cần thu:** Bảng đo tỷ lệ, ảnh focus/zoom, checklist phím và lỗi.

## NT-14 — Chrome/Edge và viewport

**Nguồn:** NFR-14 · Tương thích · ưu tiên S · Chưa chạy.

**Môi trường:** Prototype/MVP

**Điều kiện/dữ liệu:** Chrome và Edge stable tại ngày chạy; viewport 1280×720 trở lên; dữ liệu mẫu.

**Bước thực hiện:**

1. Ghi phiên bản 2 trình duyệt/kích thước; chạy luồng bán, đổi và hoàn trên mỗi trình duyệt.
2. Ở 1280×720 và một kích thước lớn hơn, kiểm tra form, nhãn, lỗi, bảng cuộn, báo cáo.
3. So khả năng hoàn thành và kiểm tra vùng bị che/cắt.

**Tiêu chí đạt:** Luồng cơ bản dùng được trên cả hai trình duyệt/kích thước; không che nút chính, label không cắt mất; bảng chi tiết cuộn.

**Bằng chứng cần thu:** Ma trận browser/version/viewport/luồng, ảnh lỗi và kết quả.

## NT-15 — Tái tạo và an toàn demo

**Nguồn:** NFR-15 · Bảo trì · ưu tiên M · Chưa chạy.

**Môi trường:** Tài liệu + prototype khi có; kiểm tra full khi có ứng dụng

**Điều kiện/dữ liệu:** Repo phiên bản cố định; môi trường sạch; fixture và hướng dẫn demo.

**Bước thực hiện:**

1. Kiểm tra ID, truy vết, version, dữ liệu mẫu và hướng dẫn; chạy lại validator.
2. Khi có prototype, dựng từ repo/môi trường sạch và reset dữ liệu; thử thao tác thu/chi/thông báo demo.
3. Rà toàn bộ Git và file cấu hình/log để phát hiện token, bí mật và dữ liệu thật; ghi cách rà soát không lộ bí mật.

**Tiêu chí đạt:** Tài liệu/dữ liệu mẫu tái tạo được; demo tách dữ liệu thật, không thực chi/thu/gửi thông báo thật; không chứa bí mật, truy vết đầy đủ.

**Bằng chứng cần thu:** Commit, log dựng/validate/reset, kết quả rà repo đã che; không đưa bí mật vào bằng chứng.
