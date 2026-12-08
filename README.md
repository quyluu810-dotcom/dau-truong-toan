# Đấu trường Toán

Trò chơi trắc nghiệm Toán cho cả lớp: thầy cô chiếu trang chính lên TV, học sinh quét mã QR và trả lời bằng điện thoại.

- `index.html`: màn hình TV của thầy cô (chọn câu hỏi, mở phòng, điều khiển trận đấu).
- `hs.html`: trang học sinh mở trên điện thoại.

Câu hỏi lấy từ kho mẫu, từ file Word (.docx, đọc được cả công thức MathType) hoặc dán nhanh.
TV và điện thoại liên lạc qua máy chủ MQTT công cộng; nội dung được mã hoá theo mã phòng.

## Bản đồ chinh phục (học sinh tự chơi)

Trang `chinh-phuc.html`: mỗi bài SGK Toán 12 là một ải. Học sinh điền khái niệm, định lí, quy tắc theo gợi ý để mở khoá bí kíp, rồi hạ boss bằng câu trắc nghiệm, Đúng/Sai và trả lời ngắn. Xong mỗi ải, học sinh gửi mã kết quả (bắt đầu bằng `DTT-`) qua Zalo; thầy cô dán mã vào mục **Kết quả học tập** của trang chính. Ải mới soạn trong mục **Ngân hàng câu hỏi** được gửi cho học sinh bằng đường link.

## Cài như ứng dụng (PWA)

Cả ba trang cài được lên điện thoại, máy tính như một ứng dụng và mở được khi mất mạng (những trang đã mở ít nhất một lần).

- Học sinh: mở `chinh-phuc.html` bằng Chrome trên Android, bấm ⋮ → **Thêm vào màn hình chính** (hoặc **Cài đặt ứng dụng**). Trên iPhone: mở bằng Safari, bấm Chia sẻ → **Thêm vào MH chính**. Ứng dụng tên **Chinh phục Toán**.
- Thầy cô: mở `index.html` trên Chrome hoặc Edge của máy tính, bấm biểu tượng cài đặt ở thanh địa chỉ. Ứng dụng tên **Đấu trường Toán**.

Tệp liên quan: `app-hoc-sinh.webmanifest`, `app-giao-vien.webmanifest`, `sw.js`, thư mục `icons/`. Trang luôn lấy bản mới nhất khi có mạng; khi sửa `sw.js` thì tăng `VER` ở đầu tệp.
