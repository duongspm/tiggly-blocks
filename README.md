# Tiggly Blocks

Ứng dụng web cho trẻ 2-6 tuổi (by Duongg), nhận diện **khối vật lý** (tròn, vuông, tam giác, sao) đặt trên màn hình cảm ứng.
Chỉ dùng HTML, CSS và JavaScript thuần, không cần build.

## Chạy thử
- Mở `index.html` trên iPad/tablet. Trên máy tính nên chạy máy chủ tĩnh: `python3 -m http.server 8000` rồi vào `http://localhost:8000`.
- **Không có khối thật?** thêm `?demo` vào địa chỉ (`http://localhost:8000/?demo`): hiện 4 nút "khối ảo" bên trái, bấm để thêm khối, kéo để di chuyển.
- Lần đầu dùng khối thật: giữ nút ⚙️ 1 giây để vào khu phụ huynh, học từng khối (đặt MỘT khối, giữ yên, học 2-3 lần mỗi khối).

## Cấu trúc
```
index.html            khung trang + thứ tự nạp script (thứ tự rất quan trọng)
manifest.webmanifest  cài vào Màn hình chính (toàn màn hình)
css/style.css         toàn bộ giao diện (luật sau ghi đè luật trước)
img/                  ogp.jpg (ảnh chia sẻ), icon-180/192/512.png
build.py              gộp thành MỘT file HTML (thêm --demo để có khối ảo)
js/core/              lõi nhận diện khối
  config.js           SHAPES, ngưỡng, bộ hẹn giờ có sổ theo dõi (clearAllTimers)
  storage.js          lưu dữ liệu học khối
  helpers.js          beep, say (giọng nói), svg()
  input.js            theo dõi điểm chạm, findBlocks() nhận nhiều khối cùng lúc
  render.js           vẽ khối, gọi G.block / G.lift của trò đang chơi
  calibration.js      học khối, kiểm tra độ phân biệt
  scenes.js           nền SVG + chuyển mờ, SCENE_OF (trò nào dùng nền nào)
js/games/             mỗi trò một file
  common.js           biến/hàm dùng chung (hudSet, ok, no, end, sao thưởng...)
  free.js find.js pictures.js memory.js safari.js count.js pattern.js riddle.js balloon.js
  draw.js             Tạo nhân vật: lõi (kéo, tiến độ, hoàn thành, xóa)
  draw-parts.js       Tạo nhân vật: 80 bộ phận, biểu cảm, tô màu, khay thu gọn (nạp SAU draw.js)
js/modes.js           danh sách trò (MODES) + setMode(); một trò lỗi không làm mất trang chủ
js/ui/                base, home (trang chủ 3 nhóm), parent (khu phụ huynh), transition (chuyển cảnh),
                      kiosk (toàn màn hình + chặn thao tác mặc định), demo (khối ảo)
dist/                 bản gộp một file: tiggly-blocks.html và tiggly-blocks-demo.html
```
Các file JS là script thường, dùng chung biến toàn cục: **giữ nguyên thứ tự thẻ `<script>`** (core, games, draw-parts, modes, ui).

## Cách nhận diện khối
- Mỗi khối có vài điểm chạm cố định (thường 3), khác nhau về khoảng cách và vị trí. "Chữ ký" = các khoảng cách giữa mọi cặp điểm, xếp tăng dần.
- `findBlocks()` thử mọi nhóm điểm đủ gần, so với mẫu đã học, rồi chọn tập nhóm không trùng điểm phủ nhiều điểm nhất và sai số nhỏ nhất, nên nhiều khối đặt cùng lúc, kể cả sát nhau, vẫn tách được.
- Khối phải ổn định 90 ms mới tính là "mới đặt", mất điểm 200 ms mới tính là "nhấc lên" (`CONFIRM_MS`, `LIFT_MS` trong `render.js`).
- Giới hạn phần cứng: iPad nhận tối đa khoảng 11 điểm chạm. 3 khối (9 điểm) ổn, 4 khối (12 điểm) có thể không đủ.

## Hiệu ứng chuyển màn hình và hiệu năng
- `transition.js`: mờ dần sang lớp phủ pastel, đổi màn hình khi đã phủ kín (khoảng 1,2 giây, chỉnh ở `FADE_IN`, `HOLD`, `FADE_OUT`).
- Chỉ animate `transform` và `opacity`; khối và điểm chạm dùng lại phần tử, dời bằng `translate`.
- Có hỗ trợ `prefers-reduced-motion`.

## Chế độ cho trẻ (`kiosk.js`)
Nút toàn màn hình (thoát phải giữ 1 giây), chặn phóng to/kéo trang/menu giữ lâu/vuốt mép quay lại, giữ màn hình sáng.
Cử chỉ của hệ điều hành iPad (vuốt 4-5 ngón, vuốt từ đáy lên) web **không chặn được**: dùng Guided Access và tắt cử chỉ nhiều ngón trong Cài đặt.

## Việc hay làm
- **Thêm khối mới:** thêm vào `SHAPES` (`js/core/config.js`) và khóa rỗng trong `samples` (`config.js`, `calibration.js` nút xóa), rồi học khối.
- **Thêm tranh ghép:** thêm dòng vào `PICS` (`js/games/pictures.js`): `{n:"Tên",p:[["circle",0,0],["star",1.2,0]]}`.
- **Thêm con vật Safari:** thêm vào `ANI` (`js/games/safari.js`), khóa là các loại hình xếp theo chữ cái, ví dụ `"circle,star"`.
- **Thêm bộ phận nhân vật:** thêm `part(...)` vào `ACC` và id vào `TABITEMS` (`js/games/draw-parts.js`).
- **Thêm trò mới:** tạo `js/games/ten.js` (object có `block(t,x,y,n)`, `lift(t)`, tùy chọn `start()`), thêm vào `MODES`, `TILE` (`ui/home.js`) và `CATS`, thêm thẻ `<script>` trước `modes.js`.

## Dữ liệu lưu trong trình duyệt (localStorage)
`tiggly-samples` (mẫu khối), `tiggly-tol` (sai số), `tiggly-found` (sổ động vật), `tiggly-pics` (tranh đã ghép), `tiggly-stars` (sao), `tiggly-draw-seen` (đã xem khay lần đầu).

## Gộp thành 1 file
`python3 build.py` tạo `dist/tiggly-blocks.html`; thêm `--demo` để có khối ảo: `python3 build.py dist/tiggly-blocks-demo.html --demo`.
