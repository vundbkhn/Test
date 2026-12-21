# Bé Học Toán

Ứng dụng web (PWA) dạy toán cho bé, có minigame. Chạy offline sau lần mở đầu tiên.

## Cấu trúc

```
index.html              khung giao diện (HTML thuần, không nhúng CSS/JS/ảnh)
manifest.webmanifest    thông tin cài app lên màn hình chính
sw.js                   service worker: lưu toàn bộ file để chạy offline
version.json            số phiên bản mới nhất (app dùng để kiểm tra cập nhật)
css/style.css           toàn bộ giao diện
js/config.js            số phiên bản APP_VERSION (sw.js cũng đọc file này)
js/boot.js              nhận diện iPad (chạy trong <head>)
js/app.js               logic chính: bài học, sao, nhà Capy, cài đặt...
js/*.js                 các tính năng tách riêng: boss-game, challenge, graphics...
assets/icons/           icon app (favicon, apple-touch-icon, 192, 512, maskable)
assets/img/park/        ảnh 4 thẻ trò chơi ở công viên
assets/img/stickers/    ảnh sticker Capy
```

Thứ tự nạp file JS nằm ở cuối `index.html`; giữ nguyên thứ tự này khi thêm file mới.

## Chạy thử trên máy

Service worker chỉ hoạt động qua http(s), không chạy khi mở file trực tiếp:

```
python3 -m http.server 8000
```

Mở http://localhost:8000

## Đưa lên GitHub Pages

1. Tạo repo, đẩy toàn bộ thư mục này lên nhánh `main`.
2. Settings → Pages → Source: `Deploy from a branch`, chọn `main` / `/ (root)`.
3. Mở địa chỉ `https://<tên>.github.io/<repo>/`, bấm "Thêm vào Màn hình chính".

Mọi đường dẫn đều tương đối nên chạy được trong thư mục con của GitHub Pages.

## Phát hành bản mới

1. Sửa code.
2. Đổi số phiên bản ở **hai chỗ**: `js/config.js` và `version.json`.
3. Nếu thêm hoặc xoá file, cập nhật danh sách `PRECACHE` trong `sw.js`.
4. Đẩy lên GitHub. Máy bé sẽ tự phát hiện bản mới khi có mạng.

## Ghi chú

- Icon 192 và 512 được phóng to từ icon gốc 180 px nên hơi mềm; nên thay bằng ảnh vẽ lại độ phân giải cao.
- Dữ liệu học của bé lưu trong trình duyệt (localStorage) của từng máy.
