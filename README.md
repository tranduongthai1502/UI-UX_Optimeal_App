# Optimeal Mobile App (React Native + Expo)

## Bản giao diện hoàn chỉnh dùng dữ liệu ảo

Đã nối 5 tab cùng các luồng 01.xx, 03.xx, 04.xx và 05.xx. Xem [phạm vi, URL màn hình, luồng và giới hạn demo](docs/05-IMPLEMENTATION-AND-VERIFICATION.md).

Để tránh file bị iCloud thu hồi gây `ECANCELED` hoặc Metro đứng, nên clone vào thư mục cục bộ ngoài Desktop/Documents:

```bash
mkdir -p ~/Developer
cd ~/Developer
git clone -b tranduongthai https://github.com/tranduongthai1502/UI-UX_Optimeal_App.git optimeal-app
cd optimeal-app
npm ci
npm run start:tunnel
```

Mỗi lần chạy lại chỉ cần vào thư mục ứng dụng và chạy `npm run start:tunnel`, rồi quét QR mới. Khi đang sửa code, giữ Terminal mở và lưu file để Fast Refresh cập nhật. Expo CLI và Expo Go trên iPhone phải đăng nhập cùng tài khoản. Không cần `--clear` mỗi lần.

Nếu vẫn dùng đường dẫn cũ chứa dấu `:`, gọi trực tiếp CLI trong đúng thư mục:

```bash
node node_modules/expo/bin/cli start --tunnel
```

Kiểm tra dự án: `npm run typecheck`, `npm run lint`, `npm run check:auth`, `npm run check:domain`. Kiểm tra UI: chạy web ở cổng 8090 rồi chạy `npm run check:ui` (cần Chrome). Chi tiết trong tài liệu triển khai ở trên.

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
