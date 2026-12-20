# Checklist bàn giao Portfolio v1.0

## Tài liệu và truy vết

- [x] README giới thiệu bối cảnh, phạm vi, nghiệp vụ, demo, tài liệu trọng tâm và giới hạn.
- [x] Có mục lục chi tiết Phase 01–09, mã tài liệu, tệp sơ đồ nguồn và bản xem.
- [x] 19 BRQ, 37 BR, 48 FR, 15 NFR, 46 UC, 46 US được giữ nguyên mã. 161 cặp UC–FR có AC trực tiếp.
- [x] RTM cập nhật 130 AC, 145 TC/NT, 15 UAT, UI trace; tài liệu gốc nghiệm thu giữ “Chưa chạy”.
- [x] Có CV bullet tiếng Việt/Anh, 30 giây giới thiệu, demo 3–5 phút và câu hỏi ôn tập.
- [x] Có nhật ký thay đổi và danh sách hạn chế, không tuyên bố kết quả sản xuất.

## Tái kiểm tra kỹ thuật

Từ thư mục gốc repo (Python 3.10+ và Node.js):

```bash
python tools/validate_bpmn.py
python tools/validate_srs.py
python tools/validate_use_cases.py
python tools/validate_system_models.py
python tools/validate_acceptance.py
python tools/validate_prototype.py
python tools/validate_portfolio.py
node tools/test_prototype.js
```

Các checker kiểm tra cấu trúc/truy vết và 21 test model chạy trực tiếp. Không cần npm hoặc DB. Để tái tạo RTM hợp nhất sau thay đổi có phê duyệt, chạy `python tools/validate_portfolio.py --write-trace`. Trước khi tái sinh tài liệu Phase 07, phải bảo toàn mọi bằng chứng thực thi nếu đã có; generator hiện dùng bộ kết quả trống của case study.

## Người sở hữu Portfolio thực hiện trước khi gửi CV

- [ ] Chạy prototype trên Chrome/Edge máy cá nhân (sau giải nén) và reset.
- [ ] Chạy luồng bán, trả một phần, đổi đắt/rẻ/cùng giá, duyệt, hoàn chưa rõ và hủy đã thu; xác nhận số trước/sau và ghi nhận lỗi nếu có.
- [ ] Kiểm tra desktop 1280×720 trở lên, màn hình nhỏ, bảng cuộn ngang, điều hướng bàn phím/focus, hộp thoại, lỗi và nút disabled; không ghi Pass khi chưa thấy kết quả.
- [ ] Kiểm tra mã nguồn và README trên GitHub; mở repo ở cửa sổ không đăng nhập để chắc chắn nhà tuyển dụng đọc được.
- [ ] Nếu muốn live demo, vào Settings → Pages, chọn Deploy from a branch, main, /docs và Save (xem [hướng dẫn GitHub](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)). Chờ deploy; mở đúng URL hiển thị trên Settings ở cửa sổ ẩn danh. Toàn bộ site là dữ liệu mô phỏng, không nhập dữ liệu cá nhân thật. Trạng thái lúc bàn giao: chưa xác nhận Pages hoạt động.
- [ ] Gắn link GitHub và link live đã kiểm tra (nếu có) vào CV; đọc lại mô tả đóng góp cá nhân.
- [ ] Tự diễn tập 3–5 phút; trả lời được câu hỏi về C/S/K/T/F, B/R/U/Q, N/P/H, include/extend, RTM và giới hạn.

## Điều kiện bổ sung nếu chuyển sang triển khai MVP

Stakeholder thực xác nhận BRD/policy; yêu cầu và thiết kế được chấp thuận; backend/DB, quyền, bảo mật, giao dịch thực và môi trường test sẵn sàng; thực thi 145 case/15 UAT, sửa lỗi, lưu evidence, ký nghiệm thu theo kế hoạch. **Không phải mục tiêu hoàn thành của Portfolio v1.0.**
