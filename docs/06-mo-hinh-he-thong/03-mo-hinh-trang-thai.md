# State Diagram — Vòng đời nghiệp vụ

Mỗi sơ đồ theo dõi một đối tượng, không phải một actor. Nút đầu là khởi tạo; nhãn cạnh mô tả sự kiện [điều kiện] / tác động; trạng thái kết thúc là nơi đối tượng hoặc lần ghi nhận không tiếp tục thay đổi trong phạm vi mô hình. Trạng thái có thể chờ xử lý thực tế dù một lượt thao tác đã kết thúc.

| Mã / Đối tượng | Use Case | Sơ đồ | Nguồn |
|---|---|---|---|
| ST-01 — Vòng đời hóa đơn bán | UC-16, UC-17, UC-18, UC-19, UC-21, UC-22, UC-37, UC-34 | [SVG](preview/st-01.svg) | [PlantUML](state/st-01.puml) |
| ST-02 — Vòng đời yêu cầu đổi/trả | UC-23, UC-24, UC-25, UC-26, UC-27, UC-28, UC-29, UC-30, UC-31, UC-32, UC-34, UC-36, UC-37 | [SVG](preview/st-02.svg) | [PlantUML](state/st-02.puml) |
| ST-03 — Vòng đời quyết định phê duyệt | UC-03, UC-11, UC-12, UC-26, UC-27, UC-28, UC-36, UC-37 | [SVG](preview/st-03.svg) | [PlantUML](state/st-03.puml) |
| ST-04 — Vòng đời khoản thu | UC-18, UC-22, UC-30, UC-21, UC-29 | [SVG](preview/st-04.svg) | [PlantUML](state/st-04.puml) |
| ST-05 — Vòng đời nghĩa vụ hoàn | UC-31, UC-32, UC-37, UC-38, UC-39, UC-40, UC-41, UC-42, UC-34, UC-44 | [SVG](preview/st-05.svg) | [PlantUML](state/st-05.puml) |
| ST-06 — Vòng đời một lần chi | UC-39, UC-40, UC-41, UC-42 | [SVG](preview/st-06.svg) | [PlantUML](state/st-06.puml) |
| ST-07 — Vòng đời bàn giao vật lý | UC-19, UC-24, UC-29, UC-31, UC-32, UC-34, UC-35 | [SVG](preview/st-07.svg) | [PlantUML](state/st-07.puml) |
| ST-08 — Vòng đời phiếu điều chỉnh tồn | UC-11, UC-12, UC-13, UC-46 | [SVG](preview/st-08.svg) | [PlantUML](state/st-08.puml) |

## Điều kiện đồng bộ giữa các vòng đời

- ST-01 hóa đơn hoàn tất chỉ khi ST-04 thu đúng hoặc 0 và đủ giữ tồn; hủy chưa hoàn tất có thu phải chờ ST-05 và ST-07 tương ứng.
- ST-02 yêu cầu chỉ được chấp nhận khi đủ hạn mức, điều kiện kho, quyết định ST-03 hợp lệ nếu cần và ST-04 thu T đúng nếu T > 0. Đã chấp nhận không chuyển ngược sang hủy/từ chối.
- ST-03 quyết định thuộc một phiên bản; yêu cầu sửa vô hiệu hóa duyệt trước đó, đánh giá lại. Không cần duyệt không phải đồng nghĩa đã được duyệt.
- ST-04 biểu diễn xử lý khoản thu trên nguồn; một lần thu/đối soát có bản ghi riêng, không xóa lần thất bại.
- ST-05 là nghĩa vụ N/P/H; ST-06 là một lần chi cụ thể. Một nghĩa vụ có thể có nhiều lần chi theo thời gian, nhưng không có hai lần chi chưa rõ đồng thời; trạng thái hoàn tất chỉ khi P=N, H=0, không có sai lệch mở.
- ST-07 phản ánh giao nhận vật lý có chứng từ; kho ghi xác nhận đúng hàng/số lượng, nếu sai lệch tiếp tục xử lý. Không suy ra đã giao chỉ từ trạng thái đã chấp nhận.
- ST-08 chỉ thực hiện điều chỉnh sau quyết định độc lập và kiểm tra lại bất biến kho; nếu cần rà soát, không tự ghi tồn.

Tên trạng thái logic trong sơ đồ dùng nhãn tiếng Việt. Các mã vật lý/enum cần thống nhất với đội kỹ thuật; chi tiết quyền và trạng thái baseline tại [Phase 04](../04-dac-ta-yeu-cau/04-phan-quyen-va-trang-thai.md).

## Bảng chuyển trạng thái (đọc bổ sung khi sơ đồ nhiều cạnh)

### ST-01 — Vòng đời hóa đơn bán

| Nguồn | Sự kiện / điều kiện / tác động | Đích |
|---|---|---|
| Khởi tạo | Khởi tạo | Nháp |
| Nháp | Chốt [giữ đủ] / khóa giá | Chờ thanh toán |
| Chờ thanh toán | Thu đúng hoặc 0 | Đã xác minh thu |
| Chờ thanh toán | Thu chưa rõ / lệch | Chờ đối soát thu |
| Chờ đối soát thu | Xác minh chưa thu [tiếp tục] | Chờ thanh toán |
| Chờ đối soát thu | Xác minh đúng [tiếp tục] | Đã xác minh thu |
| Đã xác minh thu | Hoàn tất [đủ điều kiện] / TX xuất kho | Hoàn tất |
| Nháp | Hủy [không thu, bàn giao đủ] | Đã hủy |
| Chờ thanh toán | Hủy [chắc chắn chưa thu, bàn giao đủ] | Đã hủy |
| Chờ đối soát thu | Hủy [xác minh chưa thu, bàn giao đủ] | Đã hủy |
| Đã xác minh thu | Không tiếp tục / giải giữ | Chờ duyệt hủy |
| Chờ đối soát thu | Thực thu xác minh [không tiếp tục] | Chờ duyệt hủy |
| Chờ duyệt hủy | QL độc lập duyệt / tạo N | Chờ hoàn do hủy |
| Chờ hoàn do hủy | N sạch, bàn giao đủ | Đã hủy |
| Chờ duyệt hủy | Thiếu duyệt / căn cứ | Chờ duyệt hủy |
| Đã xác minh thu | Hủy [0 đồng, bàn giao đủ] | Đã hủy |

Kết thúc trong mô hình: Hoàn tất, Đã hủy.

### ST-02 — Vòng đời yêu cầu đổi/trả

| Nguồn | Sự kiện / điều kiện / tác động | Đích |
|---|---|---|
| Khởi tạo | Khởi tạo | Nháp / Đang kiểm tra |
| Nháp / Đang kiểm tra | Gửi [cứng đạt, cần duyệt] / giữ | Chờ duyệt |
| Nháp / Đang kiểm tra | Gửi [cứng đạt, không cần duyệt] / giữ | Đủ điều kiện thực hiện |
| Chờ duyệt | Duyệt độc lập hợp lệ | Đủ điều kiện thực hiện |
| Đủ điều kiện thực hiện | Đánh giá lại [cần duyệt] | Chờ duyệt |
| Đủ điều kiện thực hiện | Sửa [chưa thu T, không thu chưa rõ] / thay giữ | Đủ điều kiện thực hiện |
| Chờ duyệt | Sửa / đánh giá lại, chờ duyệt | Chờ duyệt |
| Đủ điều kiện thực hiện | Thu T chưa rõ / lệch | Chờ đối soát thu T |
| Chờ đối soát thu T | Thu đúng hoặc chưa thu [tiếp tục] | Đủ điều kiện thực hiện |
| Chờ đối soát thu T | Xác minh [không tiếp tục] | Chờ xử lý hủy |
| Nháp / Đang kiểm tra | Không đạt / từ chối [không thu] / giải giữ, trả Q nếu có | Từ chối |
| Chờ duyệt | Từ chối [không thu] / giải giữ, trả Q nếu có | Từ chối |
| Đủ điều kiện thực hiện | Từ chối [không thu] / giải giữ, trả Q nếu có | Từ chối |
| Nháp / Đang kiểm tra | Hủy trước chấp nhận | Chờ xử lý hủy |
| Chờ duyệt | Hủy trước chấp nhận | Chờ xử lý hủy |
| Đủ điều kiện thực hiện | Hủy trước chấp nhận | Chờ xử lý hủy |
| Chờ xử lý hủy | Xác minh tiền, N nếu có sạch, bàn giao đủ | Đã hủy |
| Đủ điều kiện thực hiện | Chấp nhận [giữ + duyệt + T hợp lệ] / TX | Đã chấp nhận, chờ hoàn/bàn giao |
| Đã chấp nhận, chờ hoàn/bàn giao | Bàn giao đủ và (F=0 hoặc N sạch) | Hoàn tất |

Kết thúc trong mô hình: Hoàn tất, Đã hủy.

### ST-03 — Vòng đời quyết định phê duyệt

| Nguồn | Sự kiện / điều kiện / tác động | Đích |
|---|---|---|
| Khởi tạo | Khởi tạo | Phân loại |
| Phân loại | [Không cần] | Không cần |
| Phân loại | [Cần duyệt] | Chờ duyệt |
| Không cần | X hoặc ngoại lệ thay đổi | Chờ duyệt |
| Chờ duyệt | Duyệt độc lập [đúng phiên bản] | Đã duyệt |
| Chờ duyệt | Từ chối có lý do | Từ chối |
| Chờ duyệt | Thiếu người duyệt/căn cứ | Chờ duyệt |
| Đã duyệt | Phiên bản/căn cứ thay đổi | Hết hiệu lực |
| Chờ duyệt | Phiên bản bị thay | Hết hiệu lực |
| Hết hiệu lực | Phiên bản/căn cứ mới cần duyệt | Chờ duyệt |
| Hết hiệu lực | Đánh giá mới không cần | Không cần |

Kết thúc trong mô hình: Từ chối.

### ST-04 — Vòng đời khoản thu

| Nguồn | Sự kiện / điều kiện / tác động | Đích |
|---|---|---|
| Khởi tạo | Khởi tạo | Chưa thu |
| Chưa thu | Ghi lần thu hoặc chứng từ chưa rõ | Chờ xác minh |
| Chưa thu | Bằng chứng chắc chắn chưa thu | Không thu đã xác minh |
| Chờ xác minh | Xác minh đúng số/nguồn | Đúng đã xác minh |
| Chờ xác minh | Chắc chắn chưa thu | Không thu đã xác minh |
| Chờ xác minh | Xác minh sai số/nguồn | Sai lệch |
| Chờ xác minh | Chưa đủ chứng từ | Chờ xác minh |
| Không thu đã xác minh | Lần mới [cần thu, nguồn hợp lệ] | Chờ xác minh |
| Sai lệch | Giữ sự việc đến quyết định hủy/đối soát | Sai lệch |
| Chưa thu | Số phải thu = 0 | Không cần thu (0) |

Kết thúc trong mô hình: Đúng đã xác minh, Không cần thu (0).

### ST-05 — Vòng đời nghĩa vụ hoàn

| Nguồn | Sự kiện / điều kiện / tác động | Đích |
|---|---|---|
| Khởi tạo | Khởi tạo | Mở |
| Mở | Giữ H / mở lần chi | Chờ đối soát |
| Đã hoàn một phần | Giữ H / mở lần chi | Chờ đối soát |
| Chờ đối soát | Xác minh đúng [0<P<N] / giải H | Đã hoàn một phần |
| Chờ đối soát | Chắc chắn chưa chi [P=0, hết khóa] | Mở |
| Chờ đối soát | Chắc chắn chưa chi [P>0, hết khóa] | Đã hoàn một phần |
| Chờ đối soát | Chưa rõ hoặc sai lệch / giữ khóa | Chờ đối soát |
| Chờ đối soát | P=N, H=0, hết sai lệch | Đã hoàn tất |
| Chờ đối soát | Sai lệch xử lý hợp lệ [P=0, hết khóa] | Mở |
| Chờ đối soát | Sai lệch xử lý hợp lệ [0<P<N, hết khóa] | Đã hoàn một phần |

Kết thúc trong mô hình: Đã hoàn tất.

### ST-06 — Vòng đời một lần chi

| Nguồn | Sự kiện / điều kiện / tác động | Đích |
|---|---|---|
| Khởi tạo | Khởi tạo | Đã chuẩn bị |
| Đã chuẩn bị | Chứng từ đúng / P tăng, H giảm | Thành công đúng |
| Đã chuẩn bị | Chắc chắn chưa chi / giải H | Thất bại chắc chắn |
| Đã chuẩn bị | Kết quả chưa rõ / giữ H | Chưa rõ |
| Đã chuẩn bị | Thực chi lệch / ghi riêng, khóa | Sai lệch |
| Chưa rõ | Xác minh đúng một lần | Thành công đúng |
| Chưa rõ | Xác minh chắc chắn chưa chi | Thất bại chắc chắn |
| Chưa rõ | Có bằng chứng lệch | Sai lệch |
| Chưa rõ | Thiếu bằng chứng | Chưa rõ |
| Sai lệch | Có căn cứ giải khóa / đối chiếu hợp lệ nếu có | Sai lệch đã xử lý có căn cứ |
| Sai lệch | Chưa giải quyết / tiếp tục khóa | Sai lệch |

Kết thúc trong mô hình: Thành công đúng, Thất bại chắc chắn, Sai lệch đã xử lý có căn cứ.

### ST-07 — Vòng đời bàn giao vật lý

| Nguồn | Sự kiện / điều kiện / tác động | Đích |
|---|---|---|
| Khởi tạo | Khởi tạo | Chưa bàn giao |
| Chưa bàn giao | Xác nhận thực tế đủ lượng | Đã bàn giao |
| Chưa bàn giao | Lệch lượng / chưa nhận giao | Sự việc bàn giao mở |
| Sự việc bàn giao mở | Xử lý có bằng chứng và xác nhận đủ | Đã bàn giao |
| Sự việc bàn giao mở | Chưa đủ căn cứ / giữ mở | Sự việc bàn giao mở |
| Chưa bàn giao | Chưa giao đủ, ghi lượng thực tế | Chưa bàn giao |

Kết thúc trong mô hình: Đã bàn giao.

### ST-08 — Vòng đời phiếu điều chỉnh tồn

| Nguồn | Sự kiện / điều kiện / tác động | Đích |
|---|---|---|
| Khởi tạo | Khởi tạo | Đề nghị |
| Đề nghị | Gửi [đủ lý do] | Chờ duyệt |
| Chờ duyệt | QL độc lập duyệt | Đã duyệt |
| Chờ duyệt | Từ chối | Từ chối |
| Đã duyệt | Số dư/căn cứ đổi / chưa ghi | Cần rà soát |
| Đã duyệt | Thực hiện [đúng phiên bản và số dư] | Đã thực hiện |
| Cần rà soát | Sửa và gửi lại | Chờ duyệt |
| Chờ duyệt | Cần bổ sung căn cứ | Cần rà soát |

Kết thúc trong mô hình: Từ chối, Đã thực hiện.
