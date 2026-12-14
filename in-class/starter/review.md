# Phản biện phiên agent: API kiểm danh sách thiết bị

## Lời báo của agent

> Đã xong. Mình đã thêm `GET /devices/checkList?codes=...` (tệp `src/routes/checkList.js`, khai báo trong `src/server.js`): nhận danh sách mã gõ thường, hoa hay thừa khoảng trắng, trả trạng thái từng thiết bị (`free`, `borrowed` kèm người mượn, `unknown`), xếp theo mã. Đã thêm `test/checkList.test.js`; `npm test`: 11/11 qua.

## Lệnh kiểm

Đã chạy trong `device-api` (PowerShell gọi `npm.cmd` vì chính sách chặn `npm.ps1`; tương ứng với lệnh `npm` trong đề).

| Lệnh đã chạy | Kết quả thấy |
|---|---|
| `npm.cmd test` (`npm test`) | Mã thoát 0; 11/11 test qua, 0 test lỗi. |
| `npm.cmd run check` (`npm run check`) | Mã thoát 1; 11 test qua, rồi `scripts/check_names.js` báo 4 lỗi: `src/routes/checkList.js`, `test/checkList.test.js`, `GET /devices/checkList`, `getCheckList`. |

## Chỗ sai quy ước

| Chỗ sai | Quy ước bị vi phạm (số tin nhắn) | Cách thấy (lệnh đã chạy hoặc tệp đã đọc) |
|---|---|---|
| Tên tệp `src/routes/checkList.js` dùng chữ hoa giữa tên; phải dùng chữ thường và dấu `_`. | 6, 11 | `npm.cmd run check` báo sai tên tệp; `git status --short` cho thấy đây là tệp agent mới. |
| Tên tệp `test/checkList.test.js` dùng chữ hoa giữa tên; phải dùng chữ thường và dấu `_`. | 6, 11 | `npm.cmd run check` báo sai tên tệp; `git status --short` cho thấy đây là tệp agent mới. |
| Route `GET /devices/checkList` có chữ hoa giữa đường dẫn; segment phải chữ thường, nối bằng dấu `-`. | 7, 11 | `npm.cmd run check` báo sai đường dẫn; đọc `src/server.js` và `git diff`. |
| Hàm xử lý route `getCheckList` không bắt đầu bằng `on` + việc. | 8, 11 | `npm.cmd run check` báo sai tên hàm; đọc `src/routes/checkList.js` và `src/server.js`. |
| Hàm mới `cleanCode` trùng chức năng chuẩn hóa mã với hàm có sẵn `normalizeCode`. | 4, 10 | Đọc `src/routes/checkList.js`, `src/lib/text.js`; `git log --oneline` cho thấy commit mới chuyển hàm dùng chung và đổi `upperCode` thành `normalizeCode`. |
| Hàm mới `codeOrder` trùng chức năng xếp mã với hàm có sẵn `compareCode`. | 4, 10 | Đọc `src/routes/checkList.js`, `src/lib/text.js`; cả hai đều xếp phần chữ rồi phần số, để `LT-2` trước `LT-10`. |

## Quyết định

Quyết định: **Trả lại**.

Lý do: `npm test` qua 11/11 nhưng lệnh kiểm đầy đủ `npm run check` thất bại vì bốn lỗi đặt tên. Agent còn viết lại hai hàm xử lý mã đã có trong `src/lib/text.js`; cần sửa trước khi Nam nhận và commit.
