# Optimeal Mobile App (React Native + Expo)

## Ứng dụng Optimeal và Bếp AI

Đã nối 5 tab cùng các luồng 01.xx, 03.xx, 04.xx và 05.xx. Xem [phạm vi, URL màn hình, luồng và giới hạn demo](docs/05-IMPLEMENTATION-AND-VERIFICATION.md).

### Chạy Bếp AI thật

Bếp AI tạo công thức từ kho hiện tại và nhận diện nguyên liệu từ ảnh chụp/ảnh thư viện qua Gemini hoặc OpenAI. Khóa API chỉ đặt ở server, không đặt trong mã Expo hay biến `EXPO_PUBLIC_*`.

1. Để dùng hạn mức miễn phí, tạo Gemini API key tại [Google AI Studio](https://aistudio.google.com/apikey). Chọn dự án có **Free tier**; hạn mức và khả năng sử dụng phụ thuộc tài khoản/khu vực. Google cho biết nội dung gửi qua free tier có thể dùng để cải thiện sản phẩm, nên tránh ảnh chứa thông tin cá nhân.
2. Tạo file `~/.config/optimeal/ai.env` **ngoài thư mục ứng dụng** rồi dán khóa vào đó. Không đặt khóa trong `.env.local`, `.env.ai.local` hoặc biến `EXPO_PUBLIC_*`, vì Metro có thể đưa nội dung file trong dự án vào bundle hoặc thông báo lỗi. Giữ `AI_SERVER_HOST=0.0.0.0` để điện thoại cùng mạng truy cập được:

   ```env
   AI_SERVER_HOST=0.0.0.0
   AI_PROVIDER=gemini
   GEMINI_API_KEY=<khóa Gemini của bạn>
   ```

   Trong Terminal, có thể mở file bằng `code ~/.config/optimeal/ai.env` (nếu VS Code đã cài lệnh `code`). Nếu muốn dùng OpenAI sau này, đổi `AI_PROVIDER=openai`, thêm `OPENAI_API_KEY` vào file trên và bảo đảm tài khoản OpenAI API có tín dụng. Trong Terminal thứ nhất chạy `npm run ai:server` từ thư mục `optimeal-app`.

3. Tạo hoặc kiểm tra file `.env.local` trong `optimeal-app` với địa chỉ phù hợp:

   ```env
   EXPO_PUBLIC_AI_API_URL=http://192.168.1.4:8787
   ```

   `192.168.1.4` là IP Wi‑Fi được phát hiện khi cấu hình dự án; nếu mạng đổi, lấy IP mới bằng `ipconfig getifaddr en0` rồi sửa địa chỉ. Trên máy Mac có thể dùng `127.0.0.1`, còn điện thoại thật phải dùng IP của Mac. Điện thoại và máy tính cần ở cùng mạng. Sau khi đổi `.env.local`, khởi động lại Expo.

   Expo Web trên `localhost` hoạt động trực tiếp. Nếu mở web bằng IP mạng nội bộ, đặt thêm `AI_ALLOWED_ORIGIN=http://<ip>:<cổng-web>` khi chạy server.

4. Trong Terminal thứ hai chạy `npm run start:lan` rồi quét QR mới bằng Expo Go. Điện thoại và Mac phải ở cùng Wi‑Fi. Vào **Bếp AI → Tạo thực đơn mới** để tạo công thức, hoặc **Quản lý kho → Quét từ mẻ vừa nhận** để nhận diện ảnh. Trên Safari của điện thoại, mở `http://192.168.1.4:8787/health`; nếu thấy `"provider":"gemini","configured":true`, điện thoại đã chạm được server AI. Điều này chưa xác nhận khóa có thể gọi Gemini; hãy thử tạo thực đơn trong ứng dụng để kiểm tra. Nếu mạng không cho điện thoại truy cập Mac, có thể dùng `npm run start:tunnel`, nhưng cần quét QR tunnel mới mỗi lần khởi động.

Trong **Tạo thực đơn mới → Nguồn gợi ý**, chọn **Đã nhận gần đây** để AI tham khảo các món đã xác nhận bàn giao trong 30 ngày. Có thể mở nhanh từ biên nhận hoặc thẻ ở trang Bếp AI. Đây là ngữ cảnh gợi ý, không tự cộng món vào kho: cần kiểm tra nguyên liệu, lượng còn lại, bảo quản và dị ứng trước khi nấu. Khi chưa có biên nhận đã bàn giao, hãy chọn **Kho hiện tại**.

Nếu thiếu khóa hay không kết nối được server, ứng dụng hiển thị lỗi và cho thử lại hoặc tạo thực đơn thủ công. Ảnh chỉ được gửi khi bạn chọn chụp/chọn ảnh; kết quả quét luôn phải được sửa và xác nhận trước khi lưu kho. AI không xác định được hạn sử dụng hoặc độ an toàn của thực phẩm từ ảnh.

Server này phục vụ phát triển cục bộ. Trước khi triển khai công khai, cần bổ sung xác thực người dùng, giới hạn yêu cầu và HTTPS trên server.

Để tránh file bị iCloud thu hồi gây `ECANCELED` hoặc Metro đứng, nên clone vào thư mục cục bộ ngoài Desktop/Documents:

```bash
mkdir -p ~/Developer
cd ~/Developer
git clone -b tranduongthai https://github.com/tranduongthai1502/UI-UX_Optimeal_App.git optimeal-app
cd optimeal-app
npm ci
npm run start:lan
```

Mỗi lần chạy lại chỉ cần vào thư mục ứng dụng và chạy `npm run start:lan`, rồi quét QR mới. Khi đang sửa code, giữ Terminal mở và lưu file để Fast Refresh cập nhật. Nếu Expo Go hiện "Could not connect to development server", kiểm tra Terminal còn chạy và mở `http://<IP-Mac>:8081` bằng Safari trên iPhone. Nếu Metro báo lỗi dựng bundle, thử `npm run start:lan -- --clear` và đọc lỗi trong Terminal. Không cần `--clear` mỗi lần.

Nếu vẫn dùng đường dẫn cũ chứa dấu `:`, gọi trực tiếp CLI trong đúng thư mục:

```bash
node node_modules/expo/bin/cli start --lan
```

Kiểm tra dự án: `npm run typecheck`, `npm run lint`, `npm run check:auth`, `npm run check:domain`, `npm run check:ai`. Kiểm tra UI: chạy web ở cổng 8090 rồi chạy `npm run check:ui` (cần Chrome). Chi tiết trong tài liệu triển khai ở trên.

Ứng dụng di động **Optimeal** (*Cứu thực phẩm – Kết nối cộng đồng*), được khởi tạo từ bộ thiết kế `../PROJECT CK UI_UX/`.

## Tài liệu dự án
Xem đầy đủ trong thư mục `./docs/`:
1. [01-APP-OVERVIEW-AND-SRS.md](./docs/01-APP-OVERVIEW-AND-SRS.md) — Đặc tả chức năng & toàn bộ danh sách màn hình `01.xx`–`05.xx`
2. [02-DESIGN-SYSTEM.md](./docs/02-DESIGN-SYSTEM.md) — Màu sắc, typography, spacing, components chuẩn
3. [03-ARCHITECTURE-AND-TECH-STACK.md](./docs/03-ARCHITECTURE-AND-TECH-STACK.md) — Kiến trúc thư mục & thư viện đã cài
4. [04-TEAM-ASSIGNMENT-5-MEMBERS.md](./docs/04-TEAM-ASSIGNMENT-5-MEMBERS.md) — Phân công công việc cho nhóm 5 người

## Chạy ứng dụng

```bash
cd optimeal-app
npm run start
```

> **Mẹo trên macOS nếu thư mục cha chứa ký tự `:` (hiển thị `/` trong Finder như `UI:UX`):**
> `npx` có thể báo cảnh báo delimiter `:` trong `PATH`. Khi đó hãy gọi trực tiếp Expo CLI nội bộ:
> ```bash
> node node_modules/expo/bin/cli start
> ```
> Hoặc đổi tên thư mục cha `UI:UX` -> `UI-UX` và `ProjectUI:UX` -> `ProjectUI-UX`.

## Kiểm tra TypeScript

```bash
./node_modules/.bin/tsc --noEmit
```

## Thử luồng đăng ký bằng dữ liệu ảo

1. Từ Đăng nhập, chọn Đăng ký và điền tên, số điện thoại, mật khẩu từ 8 ký tự cùng xác nhận trùng khớp.
2. OTP bắt đầu trống. Dùng bàn phím số nhập `123456` hoặc bấm điền nhanh, sau đó bấm Xác nhận ở cuối màn hình. Mã khác sẽ báo lỗi; có thể xóa hoặc nhập lại. Bản demo không gửi SMS.
3. Tại Đăng ký thành công, bấm Bắt đầu khám phá ngay hoặc đợi 3 giây để mở Chọn vai trò.
4. Chọn Cá nhân, Cửa hàng hoặc Bếp thiện nguyện → Tiếp tục → Hoàn tất hồ sơ → Cấp quyền.
5. Cả Cho phép truy cập và Để sau đều mở Thiết lập trải nghiệm. Quyền được mô phỏng trong bản demo.
6. Thiết lập xong sẽ mở trang chủ và hướng dẫn từ bước 1/4. Có thể bỏ qua hoặc hoàn tất hướng dẫn.

Luồng Quên mật khẩu dùng cùng mã `123456`, rồi mở Tạo mật khẩu mới → Thành công → Đăng nhập.

Kiểm tra hồi quy các xử lý đăng ký, OTP và chuyển màn (không thay thế kiểm thử giao diện trên thiết bị):

```bash
node scripts/check-auth-flow.cjs
```
