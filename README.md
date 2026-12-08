# Đấu trường Toán

Trò chơi trắc nghiệm Toán cho cả lớp: thầy cô chiếu trang chính lên TV, học sinh quét mã QR và trả lời bằng điện thoại.

- `index.html`: màn hình TV của thầy cô (chọn câu hỏi, mở phòng, điều khiển trận đấu).
- `hs.html`: trang học sinh mở trên điện thoại.

Câu hỏi lấy từ kho mẫu, từ file Word (.docx, đọc được cả công thức MathType) hoặc dán nhanh.
TV và điện thoại liên lạc qua máy chủ MQTT công cộng; nội dung được mã hoá theo mã phòng.

## Bản đồ chinh phục (học sinh tự chơi)

Trang `chinh-phuc.html`: mỗi bài SGK Toán 12 là một ải. Học sinh điền khái niệm, định lí, quy tắc theo gợi ý để mở khoá bí kíp, rồi hạ boss bằng câu trắc nghiệm, Đúng/Sai và trả lời ngắn. Xong mỗi ải, học sinh gửi mã kết quả (bắt đầu bằng `DTT-`) qua Zalo; thầy cô dán mã vào mục **Kết quả học tập** của trang chính. Ải mới soạn trong mục **Ngân hàng câu hỏi** được gửi cho học sinh bằng đường link.
