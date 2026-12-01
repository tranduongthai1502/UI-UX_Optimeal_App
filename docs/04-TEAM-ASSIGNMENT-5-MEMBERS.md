# Kế Hoạch Phân Công Công Việc Cho Nhóm 5 Người — **Optimeal**

Cách chia dựa trực tiếp theo **5 phân hệ UI** trong thư mục `PROJECT CK UI_UX` kết hợp phân bổ đồng đều phần dùng chung (Shared & Integration) để cả 5 thành viên có khối lượng công việc cân bằng, ít phụ thuộc chéo và ghép nối trơn tru.

---

## Tổng quan phân công 5 thành viên

| Thành viên | Vai trò chính | Phân hệ phụ trách | Thư mục code sở hữu | Số lượng màn hình ước tính |
| :--- | :--- | :--- | :--- | :---: |
| **Thành viên 1 (Thái)** | Team Lead / Auth & Core Architecture | **Phần 1:** Auth, OTP, Onboarding, Phân quyền 3 vai trò + Setup Core (`theme`, `navigation`, `shared`) | `src/app/`, `src/theme/`, `src/shared/`, `src/features/auth/` | ~21 màn hình (`01.01`–`01.21`) |
| **Thành viên 2 (Nhật)** | Home & Community Engineer | **Phần 2:** Trang chủ (Home Dashboard), Bảng tin Cộng đồng (Community Feed), Tìm kiếm nhanh & Thao tác nhanh | `src/features/home/` (+ thiết kế bổ sung UI `02.xx`) | ~8–10 màn hình + Empty/Guide states |
| **Thành viên 3** | Map & Handover Engineer | **Phần 3:** Bản đồ thực phẩm, Bottom Sheet, Ghim mẻ 3 bước, Giữ chỗ, Vé QR/PIN & Quét QR bàn giao | `src/features/map/` | ~20 màn hình (`03.01`–`03.20`) |
| **Thành viên 4** | AI Kitchen & Inventory Engineer | **Phần 4:** Bếp AI, Kho nguyên liệu, Cảnh báo hết hạn, Quét AI Vision, Tạo thực đơn AI, Chế độ nấu & Thống kê bếp | `src/features/kitchen-ai/` | ~20 màn hình (`04.01`–`04.20`) |
| **Thành viên 5 (Hạ Vy)** | Profile, Gamification & Offline Engineer | **Phần 5:** Hồ sơ cá nhân, Bảng xếp hạng, Huy hiệu, Mẻ của tôi, Điểm phát cơm, Báo cáo vi phạm, Hỗ trợ & Chế độ Offline | `src/features/profile/` | ~13 màn hình (`05.01`–`05.14`) |

---

## Chi tiết công việc từng thành viên

### Thành viên 1 — Auth, Onboarding, Role Setup & Core Foundation (Thái)
1. **Hạ tầng chung (Tuần 1 - làm trước để mở khóa team):**
   - Hoàn thiện `src/theme/*`, `src/app/navigation/*`, `src/shared/components/*` (`AppButton`, `AppInput`, `AppHeader`, `AppCard`, `ProgressStepsBar`).
   - Xây dựng `useAuthStore` (lưu token, thông tin user, vai trò hiện tại `individual | merchant | charity_kitchen`).
2. **Màn hình Phần 1 (`01.01` – `01.21`):**
   - `SplashScreen` (`01.01`) & `OnboardingCarouselScreen` (`01.02`–`01.04`).
   - `LoginScreen` (`01.05`, `01.06`), `RegisterScreen` (`01.07`), `OtpVerificationScreen` (`01.08`, `01.09`).
   - Luồng quên mật khẩu: `ForgotPassword` → `OTP Error` → `ResetPassword` → `Success` (`01.18`–`01.21`).
   - `RoleSelectionScreen` (`01.10`, `01.11`): chọn 1 trong 3 vai trò.
   - `StoreProfileSetupScreen` (`01.12`) & `IndividualProfileSetupScreen` (`01.13`) — tích hợp `expo-image-picker` tải ảnh VSATTP/avatar.
   - `PermissionsScreen` (`01.14`) — xin quyền `expo-location` & `expo-notifications`, kèm `SetupProcessingScreen` (`01.15`).

---

### Thành viên 2 — Home Dashboard, Community Feed & Discovery (Nhật)
1. **Bổ sung UI/Wireframe Phần 2 (`02.xx`):**
   - Vì thư mục hiện tại mới có ảnh tiêu đề `NHẬT Phần 2` và `01.16`, Thành viên 2 dựng layout `Trang chủ` & `Cộng đồng` bám sát Design System (`02-DESIGN-SYSTEM.md`).
2. **Màn hình Tab `Trang chủ`:**
   - Header vị trí + bán kính tìm kiếm + chuông thông báo.
   - Thanh tìm kiếm + khối **Thao tác nhanh** (Ghim mẻ, Quét QR, Bếp AI `04.02`, Điểm phát gần bạn).
   - Danh sách "Cần giải cứu gấp 24h" & "Mẻ mới quanh bạn" (tái sử dụng `BatchCard` từ Thành viên 3).
   - Tích hợp `01.16 · Empty State` khi chưa có mẻ & `01.17 · Hướng dẫn sử dụng lần đầu` (Coachmarks modal).
3. **Màn hình Tab `Cộng đồng`:**
   - Community Feed: bài viết sẻ chia từ Bếp ăn/Cửa hàng, câu chuyện giải cứu, nút thả tim/chia sẻ, shortcut lên `Bảng xếp hạng` (`05.03`).
   - Màn hình Thông báo (`NotificationsScreen`) truy cập từ icon chuông trên `AppHeader`.

---

### Thành viên 3 — Bản đồ Thực phẩm, Ghim mẻ & Quy trình Bàn giao QR/PIN
1. **Bản đồ & Tìm kiếm (`03.01`, `03.02`, `03.17`–`03.20`):**
   - Màn hình `FoodMapScreen` dùng `react-native-maps`: hiển thị vị trí người dùng, vòng bán kính (3km/5km), custom pin (`15kg rau`, `120 suất cơm 0đ`), cluster pin (`8 mẻ gần bạn`).
   - `@gorhom/bottom-sheet` danh sách `Gần bạn nhất`, chuyển đổi qua lại Bản đồ ↔ Danh sách (`03.20` / `47`), Bộ lọc nâng cao (`03.17`), Empty state (`03.18`), Chi tiết cụm mẻ (`03.19`).
2. **Chi tiết mẻ & Luồng Ghim mẻ 3 bước (`03.03`–`03.08`):**
   - `BatchDetailScreen` (`03.03`): xem ảnh, số lượng còn, hạn dùng, copy địa chỉ, chỉ đường.
   - `PinBatchWizardScreen`: Bước 1 Chọn vị trí (`03.04`) → Bước 2 Thông tin & Ảnh & Cấp cứu 24h (`03.05`) → Bước 3 Xác nhận (`03.06`) → Thành công (`03.07`). Hỗ trợ Lưu nháp vào `AsyncStorage`.
   - `ManageBatchScreen` (`03.08`) & `BatchHandoverHistoryScreen` (`03.16`).
3. **Giữ chỗ & Bàn giao 2 chiều (`03.09`–`03.15`):**
   - `ReservePickupScreen` (`03.09`): chọn số suất, khung giờ, 2 checkbox cam kết.
   - `DigitalTicketScreen` (`03.10`): đếm ngược real-time, QR code (`react-native-qrcode-svg`), PIN 4 số dự phòng, đồng bộ lưu offline cho `05.14`.
   - `DirectionsMapScreen` (`03.11`).
   - `HandoverScannerScreen` (`03.12`–`03.14`): dùng `expo-camera` quét QR, xử lý QR hết hạn, fallback nhập PIN 4 số.
   - `HandoverSuccessScreen` (`03.15`): biên nhận `#HS-99420` & tác động.

---

### Thành viên 4 — Trợ lý Bếp ăn AI & Quản lý Kho Nguyên Liệu (`04.01`–`04.20`)
1. **Tổng quan & Kho nguyên liệu (`04.01`–`04.07`):**
   - `KitchenDashboardScreen` (`04.01`): tổng nguyên liệu, cảnh báo 24h, CTA tạo thực đơn, gợi ý gần đây.
   - `InventoryListScreen` (`04.03`, `04.04`, `04.07`): danh sách sắp xếp theo hạn gần nhất, highlight `Sắp hết hạn`.
   - `IngredientFormScreen` (`04.05`, `04.05b`): thêm/sửa/xóa nguyên liệu.
   - `AIScanIngredientScreen` (`04.06`, `04.06b`): chụp ảnh nguyên liệu (`expo-camera`), trạng thái phân tích AI Vision, hiển thị danh sách nhận diện cho phép sửa lại trước khi lưu kho.
2. **Tạo thực đơn AI & Thủ công (`04.08`–`04.10`, `04.15`–`04.19`):**
   - `CreateAIMenuScreen` (`04.08`, `04.09`, `04.09b`): tùy chỉnh số suất (50–200), chế độ ăn (chay/mặn), ưu tiên đồ sắp hết hạn.
   - `AIMenuSuggestionsScreen` (`04.10`): danh sách món gợi ý + phần cần bổ sung.
   - `ManualMenuScreen` (`04.15`), `MenuHistoryScreen` (`04.16`), `ShareMenuModal` (`04.17`), `RateAIMenuModal` (`04.18`), `AISettingsScreen` (`04.19`).
3. **Chi tiết công thức, Chế độ nấu & Thống kê (`04.11`–`04.14`, `04.20`):**
   - `RecipeDetailScreen` (`04.11`) & `IngredientCheckScreen` (`04.12`, `04.12b`, `04.12c` — gợi ý nguyên liệu thay thế).
   - `CookingModeScreen` (`04.13`): checklist từng bước + bộ đếm thời gian (`04:32`) + ghi chú nhanh.
   - `CookingCompleteScreen` (`04.14`): xác nhận nấu xong và tự động trừ số lượng nguyên liệu trong kho.
   - `KitchenStatsScreen` (`04.20`): 4 KPI cards + biểu đồ cột theo ngày T2–CN (SVG) + xuất báo cáo.

---

### Thành viên 5 — Hồ sơ, Cộng đồng sâu, Báo cáo & Tiện ích Offline (`05.01`–`05.14`) (Hạ Vy)
1. **Hồ sơ & Thành tích (`05.01`, `05.03`, `05.04`, `05.12`):**
   - `ProfileScreen` (`05.01`): thẻ cấp bậc, 4 KPI đóng góp, huy hiệu, mã giới thiệu (`expo-clipboard`), cam kết VSATTP.
   - `LeaderboardScreen` (`05.03`): filter Tuần/Tháng/Tất cả & Kg/Suất/Điểm Eco, Podium Top 1–2–3, sticky card hạng hiện tại của user.
   - `BadgesCollectionScreen` (`05.04`): danh sách huy hiệu đã mở / chưa mở.
   - `ImpactThankYouScreen` (`05.12`): màn hình cảm ơn sau bàn giao, mở khóa huy hiệu, tạo Thẻ kỷ niệm xã hội (`expo-sharing`).
2. **Quản lý vận hành cá nhân & Điểm phát (`05.08`, `05.09`, `05.11`):**
   - `MyBatchesScreen` (`05.08`): tabs `Đang mở / Đã hết / Đã đóng`, progress bar, nút đẩy thông báo gấp.
   - `MyDistributionPointsScreen` (`05.09`): quản lý nhiều điểm phát cơm, bật/tắt trạng thái đang mở phát, kế hoạch phát.
   - `AllActivityHistoryScreen` (`05.11`).
3. **An toàn, Hỗ trợ & Ngoại tuyến (`05.05`, `05.06`, `05.07`, `05.10`, `05.13`, `05.14`):**
   - `AccountSettingsScreen` (`05.05`), `HelpCenterScreen` (`05.06`), `SupportChatScreen` (`05.07`), `WhatsNewModal` (`05.13`).
   - `ViolationReportScreen` (`05.10`): 5 lý do vi phạm, mô tả, quick tags, upload 4 ảnh bằng chứng.
   - `OfflineUtilitiesScreen` (`05.14`): lắng nghe `@react-native-community/netinfo`, hiển thị mã QR cứu trợ đã lưu cục bộ (phóng to QR), nút gọi hotline `1900 6868` (`Linking.openURL('tel:19006868')`), thử kết nối lại.

---

## 3. Quy trình làm việc nhóm & Hợp đồng tích hợp (Integration Contract)

### Lộ trình 4 Sprint gợi ý (4 tuần)
- **Sprint 1 (Tuần 1 — Nền tảng & UI tĩnh):**
  - TV1 hoàn thành `theme`, `shared`, `navigation` và luồng Login/Onboarding.
  - TV2, TV3, TV4, TV5 dựng xong UI + Mock Data cho các màn hình chính của từng tab.
- **Sprint 2 (Tuần 2 — Nghiệp vụ lõi):**
  - TV3 xong Bản đồ + Ghim mẻ + Giữ chỗ QR/PIN.
  - TV4 xong Kho nguyên liệu + Tạo thực đơn AI + Chế độ nấu.
  - TV5 xong Hồ sơ + Mẻ của tôi + Bảng xếp hạng + Báo cáo vi phạm.
  - TV2 xong Home Dashboard + Community Feed + kết nối nút "Thao tác nhanh".
- **Sprint 3 (Tuần 3 — Tích hợp chéo & Thiết bị thật):**
  - Kết nối luồng liên thông: `Home/Map -> Chi tiết mẻ -> Giữ chỗ -> Vé QR -> Quét QR -> Cảm ơn & Cộng điểm Eco (TV5)`.
  - Kết nối luồng: `Nhận mẻ nguyên liệu (TV3) -> Quét đưa vào Kho Bếp AI (TV4)`.
  - Kiểm thử quyền Camera, Location, Offline mode (`05.14`).
- **Sprint 4 (Tuần 4 — Backend API / Firebase, Polish & Test):**
  - Thay thế mock service bằng API thật (hoặc Firebase Auth/Firestore/Storage).
  - Kiểm tra responsive trên iOS & Android, sửa bug, build bản demo.

### Quy tắc Git cho 5 người
- Nhánh chính: `main` (ổn định), `develop` (tích hợp).
- Nhánh tính năng theo module:
  - `feat/auth-<ten-man-hinh>` (TV1)
  - `feat/home-<ten-man-hinh>` (TV2)
  - `feat/map-<ten-man-hinh>` (TV3)
  - `feat/kitchen-ai-<ten-man-hinh>` (TV4)
  - `feat/profile-<ten-man-hinh>` (TV5)
- **Quy tắc vàng:** Không tự ý sửa file trong `src/features/<nguoi-khac>/`. Nếu cần sửa `src/shared/` hoặc `src/app/navigation/types.ts`, tạo PR ngắn và báo cả nhóm trước khi merge vào `develop`.
