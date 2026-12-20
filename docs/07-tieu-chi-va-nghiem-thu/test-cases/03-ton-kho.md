# Tồn kho và điều chỉnh — Functional Test Case

**Chưa chạy.** Điều kiện/dữ liệu dưới đây là fixture độc lập; reset trước mỗi case (trừ các bước nối tiếp trong chính case). Ghi thực tế vào [mẫu thực thi](../templates/test-execution.csv). Không sử dụng tiền thật.

[Danh mục test](../03-test-case.md) · [Story/AC](../stories/03-ton-kho.md)

## TC-09.01 — Tách B/R/U/Q

**Nguồn:** US-09 · AC-09.01 · UC-09 · FR-08 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** ST-A: B=5,R=2,U=1,Q=2, có sổ kho gắn HD-01.

**Bước thực hiện:**

1. KHO-A tra tồn, lọc SKU ST-A và mở sổ.

**Kết quả kỳ vọng:** Hiển thị B=5,R=2,U=1,Q=2, khả dụng=3; liên kết HD-01; Q không thuộc tồn cửa hàng.

**Bằng chứng cần thu:** Snapshot B/R/U/Q, phiếu nguồn, bút toán và quyết định/audit trước–sau.

## TC-09.02 — Giới hạn dữ liệu kho

**Nguồn:** US-09 · AC-09.02 · UC-09 · FR-08, FR-07 · Quyền · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** TN-A và KHO-A được giao cùng SKU; TN chỉ xem khả dụng.

**Bước thực hiện:**

1. TN-A tra SKU rồi truy cập trực tiếp chi tiết sổ kho.

**Kết quả kỳ vọng:** Thấy khả dụng 3; không thấy bản ghi ngoài phạm vi kho.

**Bằng chứng cần thu:** Snapshot B/R/U/Q, phiếu nguồn, bút toán và quyết định/audit trước–sau.

## TC-10.01 — Nhập hai nhóm

**Nguồn:** US-10 · AC-10.01 · UC-10 · FR-09, FR-04 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** ST-A B=5,R=0,U=1; chứng từ NK-01 và NK-02 có căn cứ.

**Bước thực hiện:**

1. Ghi nhập 3 bán được NK-01.
2. ghi 2 không bán được NK-02.

**Kết quả kỳ vọng:** B=8,R=0,U=3, hai bút toán đúng nguồn, người, thời điểm, lý do.

**Bằng chứng cần thu:** Snapshot B/R/U/Q, phiếu nguồn, bút toán và quyết định/audit trước–sau.

## TC-10.02 — Lượng sai và gửi lại

**Nguồn:** US-10 · AC-10.02 · UC-10 · FR-09 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** NK-01 đã ghi thành công; B=8,U=3.

**Bước thực hiện:**

1. Gửi lại NK-01 cùng dữ liệu.
2. thử nhập lượng 0 hoặc -1 với mã mới.

**Kết quả kỳ vọng:** Không tăng B lần hai; lượng không dương bị chặn; sổ không phát sinh bút toán sai.

**Bằng chứng cần thu:** Snapshot B/R/U/Q, phiếu nguồn, bút toán và quyết định/audit trước–sau.

## TC-11.01 — Đề nghị giảm tồn

**Nguồn:** US-11 · AC-11.01 · UC-11 · FR-10, FR-04 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** ST-A B=5,R=0,U=1; kiểm kê lệch 2 bán được, có chứng từ DC-01.

**Bước thực hiện:**

1. KHO-A gửi phiếu delta B=-2, lý do và chứng từ.

**Kết quả kỳ vọng:** Phiếu chờ duyệt đúng phiên bản; B vẫn 5; ghi nguồn/người gửi.

**Bằng chứng cần thu:** Snapshot B/R/U/Q, phiếu nguồn, bút toán và quyết định/audit trước–sau.

## TC-11.02 — Thiếu lý do

**Nguồn:** US-11 · AC-11.02 · UC-11 · FR-10 · Ngoại lệ · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** Có SKU ST-A nhưng không có căn cứ điều chỉnh.

**Bước thực hiện:**

1. Thử gửi delta B=-2 bỏ trống lý do/chứng từ.

**Kết quả kỳ vọng:** Không gửi phiếu hợp lệ; B/R/U không đổi.

**Bằng chứng cần thu:** Snapshot B/R/U/Q, phiếu nguồn, bút toán và quyết định/audit trước–sau.

## TC-12.01 — Duyệt đúng phiên bản

**Nguồn:** US-12 · AC-12.01 · UC-12 · FR-10, FR-04 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** DC-01 chờ duyệt, KHO-A gửi giảm B=2; QL-A độc lập.

**Bước thực hiện:**

1. QL-A xem căn cứ.
2. duyệt đúng revision 1.

**Kết quả kỳ vọng:** Lưu quyết định, lý do, người/thời điểm; B chưa đổi; đúng phiên bản được phép thực hiện.

**Bằng chứng cần thu:** Snapshot B/R/U/Q, phiếu nguồn, bút toán và quyết định/audit trước–sau.

## TC-12.02 — Tự duyệt và sửa

**Nguồn:** US-12 · AC-12.02 · UC-12 · FR-10, FR-03 · Quyền · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** KHO-A kiêm QL đã gửi DC-01; hoặc revision 2 sửa delta từ -2 thành -3.

**Bước thực hiện:**

1. Thử tự duyệt.
2. thử thực hiện bằng quyết định revision 1 sau khi sửa.

**Kết quả kỳ vọng:** Tự duyệt bị chặn; quyết định cũ không còn hiệu lực, cần duyệt lại.

**Bằng chứng cần thu:** Snapshot B/R/U/Q, phiếu nguồn, bút toán và quyết định/audit trước–sau.

## TC-13.01 — Thực hiện hợp lệ

**Nguồn:** US-13 · AC-13.01 · UC-13 · FR-11, FR-04 · Chính · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** DC-01 duyệt giảm B=2, ST-A B=5,R=1,U=1, chưa thực hiện.

**Bước thực hiện:**

1. KHO-A thực hiện.
2. gửi lại cùng khóa.

**Kết quả kỳ vọng:** B=3,R=1,U=1, khả dụng 2; một bút toán và một hiệu lực, audit đầy đủ.

**Bằng chứng cần thu:** Snapshot B/R/U/Q, phiếu nguồn, bút toán và quyết định/audit trước–sau.

## TC-13.02 — Tồn thay đổi sau duyệt

**Nguồn:** US-13 · AC-13.02 · UC-13 · FR-11 · Biên · ưu tiên M · Chưa chạy.

**Điều kiện và dữ liệu thử:** DC-01 duyệt giảm B=2, B=5 nhưng R tăng 4.

**Bước thực hiện:**

1. Thực hiện DC-01.

**Kết quả kỳ vọng:** Chặn vì B mới 3 nhỏ hơn R=4; cần rà soát, B/R/U và sổ không đổi.

**Bằng chứng cần thu:** Snapshot B/R/U/Q, phiếu nguồn, bút toán và quyết định/audit trước–sau.
