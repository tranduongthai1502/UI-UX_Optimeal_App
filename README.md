# Optimeal Mobile App (React Native + Expo)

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
