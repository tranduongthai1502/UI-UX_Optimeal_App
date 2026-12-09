# Kiến Trúc Kỹ Thuật & Thư Viện — **Optimeal**

## 1. Kiến trúc tổng thể (Feature-Based Modular Architecture)

Dự án áp dụng **Feature-Sliced / Feature-Based Architecture** kết hợp **TypeScript strict mode** để 5 thành viên có thể phát triển song song 5 phân hệ độc lập, hạn chế tối đa xung đột Git (`merge conflict`).

```text
optimeal-app/
├── App.tsx                        # Entry point (Providers: SafeArea, GestureHandler, QueryClient, Navigation)
├── app.json                       # Cấu hình Expo (permissions: location, camera, notifications)
├── package.json
├── tsconfig.json                  # Path aliases (@/* -> src/*)
├── assets/                        # Ảnh tĩnh, logo, splash, illustration
└── src/
    ├── app/                       # Root navigation, providers, deep linking, offline listener
    │   ├── AppProviders.tsx
    │   ├── navigation/
    │   │   ├── RootNavigator.tsx  # AuthStack <-> MainTabNavigator + Modal screens
    │   │   ├── AuthNavigator.tsx
    │   │   ├── MainTabNavigator.tsx
    │   │   └── types.ts           # Typed navigation params cho toàn bộ 5 module
    ├── theme/                     # Design System Tokens (colors, typography, spacing, radius, shadows)
    ├── shared/                    # Thành phần dùng chung giữa cả 5 thành viên
    │   ├── components/            # AppButton, AppCard, AppInput, AppHeader, EmptyStateView, OfflineBanner...
    │   ├── hooks/                 # useNetworkStatus, useCountdown, usePermissions
    │   ├── services/              # apiClient (Axios), storage (AsyncStorage), mockData
    │   ├── types/                 # Domain models (User, FoodBatch, Reservation, Ingredient, Recipe...)
    │   └── utils/                 # Format tiền, khoảng cách, ngày giờ, validator Zod
    └── features/                  # 5 Module nghiệp vụ tách biệt cho 5 thành viên
        ├── auth/                  # [Thành viên 1] Phần 1 (01.01 -> 01.21)
        ├── home/                  # [Thành viên 2] Phần 2 (Trang chủ + Cộng đồng Feed)
        ├── map/                   # [Thành viên 3] Phần 3 (03.01 -> 03.20)
        ├── kitchen-ai/            # [Thành viên 4] Phần 4 (04.01 -> 04.20)
        └── profile/               # [Thành viên 5] Phần 5 (05.01 -> 05.14)
```

Mỗi thư mục trong `src/features/<module>/` tuân theo cấu trúc chuẩn:
- `screens/` — Các màn hình React Native của module
- `components/` — Component nội bộ chỉ dùng trong module đó
- `hooks/` — Custom hooks gọi API / xử lý logic module
- `store/` — Zustand store cục bộ của module (nếu cần)
- `services/` — API endpoints & mock service của module
- `types.ts` — Kiểu dữ liệu riêng của module
- `index.ts` — Barrel export để `RootNavigator` và các module khác import sạch sẽ

---

## 2. Luồng điều hướng (Navigation Tree)

```text
RootNavigator
├── [Chưa đăng nhập / Chưa xong Onboarding] -> AuthNavigator (Stack)
│   ├── SplashScreen (01.01)
│   ├── OnboardingCarouselScreen (01.02 - 01.04)
│   ├── LoginScreen (01.05 - 01.06)
│   ├── RegisterScreen (01.07)
│   ├── OtpVerificationScreen (01.08 - 01.09)
│   ├── ForgotPasswordStack (01.18 - 01.21)
│   ├── RoleSelectionScreen (01.10 - 01.11)
│   ├── StoreProfileSetupScreen (01.12)
│   ├── IndividualProfileSetupScreen (01.13)
│   ├── PermissionsScreen (01.14)
│   └── SetupProcessingScreen (01.15)
│
└── [Đã đăng nhập] -> MainNavigator
    ├── MainTabNavigator (5 Bottom Tabs)
    │   ├── HomeTab (Trang chủ + First-time Guide 01.17 + Empty State 01.16)
    │   ├── MapTab (Bản đồ 03.01, Danh sách 03.02/03.20, Filter 03.17)
    │   ├── KitchenAITab (Bếp AI Tổng quan 04.01, Kho 04.03, Quét AI 04.06, Menu AI 04.08-04.14, Thống kê 04.20)
    │   ├── CommunityTab (Community Feed + Bảng xếp hạng 05.03 + Chia sẻ câu chuyện)
    │   └── ProfileTab (Hồ sơ 05.01, Huy hiệu 05.04, Mẻ của tôi 05.08, Điểm phát 05.09, Cài đặt 05.05)
    │
    └── Global Modal / Stack Screens (Truy cập xuyên tab)
        ├── BatchDetailScreen (03.03)
        ├── PinBatchWizardScreen (03.04 - 03.07)
        ├── ManageBatchScreen (03.08, 03.16)
        ├── ReservePickupScreen (03.09)
        ├── DigitalTicketScreen (03.10)
        ├── DirectionsMapScreen (03.11)
        ├── HandoverScannerScreen (03.12 - 03.14)
        ├── HandoverSuccessScreen (03.15, 05.12)
        ├── ViolationReportScreen (05.10)
        ├── ActivityHistoryScreen (05.11)
        ├── HelpCenterScreen (05.06) & SupportChatScreen (05.07)
        ├── WhatsNewModal (05.13)
        └── OfflineUtilitiesScreen (05.14)
```

---

## 3. Danh sách thư viện đã cài đặt & Công dụng

| Nhóm | Thư viện | Phục vụ tính năng cụ thể |
| :--- | :--- | :--- |
| **Core** | `expo`, `react`, `react-native`, `typescript` | Nền tảng ứng dụng React Native chuẩn TypeScript |
| **Navigation** | `@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/bottom-tabs`, `react-native-screens`, `react-native-safe-area-context` | 5 Bottom Tabs, Stack điều hướng đa tầng, Modal bàn giao/ghim mẻ |
| **Gesture & Sheet** | `react-native-gesture-handler`, `react-native-reanimated`, `@gorhom/bottom-sheet` | Bottom sheet "Gần bạn nhất" (`03.02`, `29`), Chi tiết điểm phát (`03.03`), Bộ lọc (`03.17`) |
| **Icons & Vector** | `lucide-react-native`, `react-native-svg`, `expo-linear-gradient` | Bộ icon outline đồng bộ thiết kế, biểu đồ cột thống kê bếp (`04.20`), gradient màn Splash (`01.01`) |
| **Bản đồ & Vị trí** | `react-native-maps`, `expo-location` | Bản đồ pin/cluster (`03.01`), chọn tọa độ ghim mẻ (`03.04`), chỉ đường (`03.11`), quyền vị trí (`01.14`) |
| **Camera, QR & Ảnh** | `expo-camera`, `expo-image-picker`, `react-native-qrcode-svg` | Quét QR bàn giao (`03.12`), AI Vision quét nguyên liệu (`04.06`), sinh mã QR vé (`03.10`, `05.14`), tải ảnh VSATTP/món ăn/báo cáo |
| **State & Network** | `zustand`, `@tanstack/react-query`, `axios` | Quản lý auth/role/giỏ giữ chỗ/kho nguyên liệu, gọi API & cache |
| **Offline & Storage** | `@react-native-async-storage/async-storage`, `@react-native-community/netinfo` | Phát hiện mất mạng & lưu mã QR khẩn cấp offline (`05.14`), lưu nháp mẻ (`03.05`) |
| **Forms & Validation** | `react-hook-form`, `@hookform/resolvers`, `zod` | Validate SĐT, OTP, mật khẩu, hồ sơ đối tác, form ghim mẻ, thêm nguyên liệu, báo cáo sự cố |
| **Tiện ích thiết bị** | `expo-clipboard`, `expo-sharing`, `expo-notifications` | Copy địa chỉ/mã giới thiệu (`CK-MINH77`), chia sẻ thực đơn/thẻ kỷ niệm (`04.17`, `05.12`), nhắc hết hạn nguyên liệu |

> **Lưu ý khi chạy native modules trên thiết bị thật:** Các thư viện như `react-native-maps`, `expo-camera`, `expo-location` hoạt động tốt nhất khi dùng **Expo Development Build** (`npx expo prebuild` / `npx expo run:ios` hoặc `run:android`) hoặc Expo Go với các API được hỗ trợ. Để test `react-native-maps` trên production cần cấu hình Google Maps API key trong `app.json` (Android).
