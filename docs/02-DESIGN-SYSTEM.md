# Design System & UI Guidelines — **Optimeal**

Tài liệu chuẩn hóa Design Tokens trích xuất trực tiếp từ bộ thiết kế `PROJECT CK UI_UX` để cả 5 thành viên code đồng nhất 100% về màu sắc, khoảng cách, bo góc và component.

---

## 1. Bảng màu (Color Palette)

| Token | Hex | Vai trò sử dụng |
| :--- | :--- | :--- |
| `primary` | `#146C43` | Màu thương hiệu chính: nút CTA chính, tab active, badge xác thực, header icon |
| `primaryDark` | `#0F5132` | Gradient nền Splash (`01.01`), trạng thái nhấn nút (pressed) |
| `primaryLight` | `#E6F4EA` | Nền tab active ở Bottom Bar, pill thành công, card cam kết |
| `primarySoft` | `#D1E7DD` | Viền card nổi bật, highlight tiến độ |
| `accentOrange` | `#F59E0B` | Điểm nhấn chữ **O** trong `Optimeal`, huy hiệu ưu tiên, cảnh báo nhẹ |
| `warningBg` | `#FEF3C7` | Nền cảnh báo nguyên liệu sắp hết hạn 24h (`04.01`, `04.03`), đếm ngược giữ chỗ (`03.10`) |
| `warningText` | `#B45309` | Chữ trên nền cảnh báo hết hạn |
| `urgent` | `#EA580C` | Mẻ cần giải cứu gấp trong 24h (`03.05`, `05.08`) |
| `danger` | `#DC2626` | Báo cáo vi phạm (`05.10`), OTP sai (`01.08`), QR hết hạn (`03.13`), pin cơm 0đ nổi bật (`03.01`) |
| `dangerBg` | `#FEE2E2` | Nền badge lỗi / cảnh báo kiểm duyệt |
| `info` | `#0284C7` | Tag đối tác, thông tin mẹo kết nối |
| `background` | `#F6F8F7` | Nền màn hình tổng thể (xám xanh rất nhạt) |
| `surface` | `#FFFFFF` | Nền Card, Bottom Sheet, Input container |
| `surfaceMuted` | `#F1F5F9` | Nền input field (`01.05`), chip chưa chọn, nút phụ |
| `textPrimary` | `#111827` | Tiêu đề lớn, nội dung chính |
| `textSecondary` | `#4B5563` | Mô tả phụ, sub-label |
| `textMuted` | `#9CA3AF` | Placeholder, caption phụ |
| `border` | `#E5E7EB` | Đường viền card, divider |

---

## 2. Typography

- **Font khuyến nghị:** Hệ thống mặc định (`System` / `SF Pro` trên iOS, `Roboto` trên Android) hoặc cài thêm `Inter` / `Plus Jakarta Sans` qua `expo-font` nếu cần đồng bộ tuyệt đối 2 nền tảng.
- **Scale chuẩn:**
  - `h1` (Hero / Splash / Screen Headline): `24px–28px`, `fontWeight: '700'`, lineHeight `32–36`
  - `h2` (Section Title / Sheet Header): `18px–20px`, `fontWeight: '700'`, lineHeight `26`
  - `h3` (Card Title): `16px`, `fontWeight: '600'–'700'`, lineHeight `22`
  - `body`: `14px`, `fontWeight: '400'`, lineHeight `20`
  - `bodyMedium`: `14px`, `fontWeight: '500'–'600'`, lineHeight `20`
  - `caption`: `12px`, `fontWeight: '500'`, lineHeight `16`
  - `overline` / `badge`: `11px`, `fontWeight: '700'`, uppercase (dùng cho `BƯỚC 1/3`, `ĐANG CÓ HIỆU LỰC`)

---

## 3. Spacing, Radius & Elevation

- **Spacing Scale (`4px` base):** `xs: 4`, `sm: 8`, `md: 12`, `lg: 16`, `xl: 20`, `2xl: 24`, `3xl: 32`
- **Screen horizontal padding:** `16px`
- **Border Radius:**
  - `sm`: `8px` (badge nhỏ, ô OTP/PIN)
  - `md`: `12px` (input field, nút phụ, thumbnail ảnh)
  - `lg`: `16px` (Card chuẩn, Bottom Sheet section)
  - `xl`: `24px` (Bottom Sheet top corners, Card nổi bật)
  - `full`: `9999px` (Pill Button chính, Filter Chips, Avatar)
- **Shadow (Card chuẩn):**
  - iOS: `shadowColor: '#000'`, `shadowOffset: { width: 0, height: 2 }`, `shadowOpacity: 0.05`, `shadowRadius: 8`
  - Android: `elevation: 2`

---

## 4. Cấu trúc Navigation & Bottom Tab Bar

Theo toàn bộ màn hình `03.xx`, `04.xx`, `05.xx`, ứng dụng sử dụng **5 Bottom Tabs cố định**:

| Thứ tự | Tên Tab (UI) | Route Name | Icon (`lucide-react-native`) | Phụ trách chính |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Trang chủ** | `HomeTab` | `Home` | Thành viên 2 |
| 2 | **Bản đồ** | `MapTab` | `Map` | Thành viên 3 |
| 3 | **Bếp AI** | `KitchenAITab` | `CookingPot` / `Utensils` | Thành viên 4 |
| 4 | **Cộng đồng** | `CommunityTab` | `HandHeart` | Thành viên 2 + Thành viên 5 |
| 5 | **Hồ sơ** | `ProfileTab` | `User` | Thành viên 5 |

- **Tab Active Style:** Nền bo góc `12px` màu `primaryLight` (`#E6F4EA`), icon + label màu `primary` (`#146C43`), chữ đậm.
- **Tab Inactive Style:** Icon + label màu `#6B7280`.

---

## 5. Bộ Shared UI Components bắt buộc dùng chung (`src/shared/components`)

1. **`AppHeader`**: Logo/nút Back bên trái, tiêu đề giữa/trái, nút Chuông thông báo (có chấm cam unread) & Avatar/Profile bên phải.
2. **`AppButton`**: Hỗ trợ `variant`: `primary` (pill xanh `#146C43`), `secondary` (nền `#F1F5F9`), `outline` (viền xanh), `danger` (đỏ `#DC2626`), `urgent` (cam `#EA580C`), kèm `leftIcon`, `rightIcon`, `loading`.
3. **`AppCard`**: Card trắng bo `16px`, padding `16px`, shadow nhẹ.
4. **`AppInput`**: Label + dấu `*` bắt buộc, icon trái, nút `Hiện/Ẩn` mật khẩu, thông báo lỗi bên dưới.
5. **`StatusBadge`**: Pill tag cho `Sắp hết hạn`, `Cần giải cứu gấp`, `0 Đồng`, `Đã duyệt`, `Đang mở`, `Offline Ready`.
6. **`ProgressStepsBar`**: Thanh tiến độ 3 bước dùng cho Onboarding (`Bước 1/3`, `2/3`, `3/3`) và Ghim mẻ (`1 Vị trí - 2 Thông tin - 3 Xác nhận`).
7. **`EmptyStateView`**: Minh họa tròn giữa màn hình + tiêu đề + mô tả + CTA chính/phụ (dùng cho `01.16`, `03.18`, `04.04`).
8. **`OfflineBanner`**: Banner tự động hiện khi mất mạng (lắng nghe `NetInfo`), cho phép chuyển nhanh tới màn hình `05.14 · Tiện ích ngoại tuyến`.
