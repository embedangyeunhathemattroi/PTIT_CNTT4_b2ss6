## Lệnh
- Chạy test: `npm test`.
- Chạy kiểm đầy đủ của nhóm trước khi giao việc: `npm run check`.
- Kiểm riêng quy ước tên: `node scripts/check_names.js`.
- Chạy API: `npm start` (xem thiết bị ở /devices).
- Xem thay đổi chưa commit để Nam duyệt: `git diff`.
- Xem tệp mới và tệp đã sửa: `git status --short`.

## Cấu trúc thư mục
- `data/devices.json` là sổ mượn thật của nhóm.
- `src/routes/devices.js` chứa các hàm xử lý route; khai báo route trong bảng `routes` của `src/server.js`.
- `src/lib/text.js` có `normalizeCode` chuẩn hóa mã, `compareCode` xếp mã và `sameName` so tên người.
- `src/lib/reply.js` có `reply` trả kết quả và `replyError` trả lỗi.
- `scripts/check_names.js` kiểm tên tệp, đường dẫn API và tên hàm xử lý route.
- `test/start_server.js` cho test chạy với dữ liệu sao chép ở thư mục tạm.

## Quy ước code
- Tên tệp JavaScript dùng chữ thường, nối từ bằng dấu `_`, như `device_store.js` và `devices.test.js` trong `src/store/` và `test/`.
- Segment đường dẫn API dùng chữ thường, nối từ bằng dấu `-`, như `/devices/:code/borrow`.
- Hàm xử lý route đặt tên `on` + việc, như `onListDevices`, và đăng ký trong bảng `routes` của `src/server.js`.
- Dùng `normalizeCode`, `compareCode`, `sameName` từ `src/lib/text.js` khi xử lý mã và tên người; `compareCode` xếp `LT-2` trước `LT-10`.
- Dùng `reply` và `replyError` từ `src/lib/reply.js`; thành công trả `{ "ok": true, "data": ... }`, lỗi trả `{ "ok": false, "code": ..., "message": ... }`.

## Không được làm
- Không sửa tay `data/devices.json` hoặc để code thử ghi vào tệp này (đây là sổ mượn thật; test dùng bản sao tạm).
- Không sửa `scripts/check_names.js` để bỏ qua lỗi tên (script là luật chung của nhóm; phải sửa tên sai).
- Không cài thêm gói npm (repo dùng Node thuần, không có gói ngoài).
- Không tự commit thay Nam (Nam đọc diff rồi mới commit).
