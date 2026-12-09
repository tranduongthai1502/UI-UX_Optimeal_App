# Tài Liệu Đặc Tả Ứng Dụng **Optimeal** (SRS / PRD)

> **Slogan:** *Cứu thực phẩm – Kết nối cộng đồng*  
> **Nền tảng:** React Native (Expo SDK 58 + TypeScript)  
> **Nguồn UI tham chiếu:** Thư mục `PROJECT CK UI_UX` (tổng hợp thiết kế các màn hình 01.xx – 05.xx)

---

## 1. Tổng quan sản phẩm

**Optimeal** là ứng dụng di động kết nối cộng đồng nhằm giảm lãng phí thực phẩm và điều phối bữa ăn thiện nguyện tại Việt Nam (Sài Gòn, Hà Nội, Đà Nẵng), xoay quanh 3 trụ cột chính:
1. **Chia sẻ & Giải cứu thực phẩm trên Bản đồ thời gian thực:** Cho phép cửa hàng/nhà hàng thanh lý túi thực phẩm cuối ngày (giảm đến 70%) hoặc cá nhân/bếp thiện nguyện ghim mẻ thực phẩm, suất cơm 0 đồng để người cần đến nhận.
2. **Bàn giao minh bạch 2 chiều (QR + PIN 4 số + Biên nhận):** Giữ chỗ trực tuyến, đếm ngược thời gian nhận, quét mã QR / nhập mã PIN dự phòng, xác thực 2 chiều và ghi nhận tác động môi trường (kg thực phẩm cứu, số bữa ăn, kg $\text{CO}_2\text{e}$ giảm thiểu, điểm Eco).
3. **Trợ lý Bếp ăn AI (AI Kitchen):** Quản lý kho nguyên liệu, cảnh báo sắp hết hạn trong 24h, quét nguyên liệu bằng camera (AI Vision), gợi ý thực đơn tối ưu cho bếp từ 50–200+ suất, kiểm tra thiếu/thay thế nguyên liệu, chế độ nấu theo từng bước có bộ đếm giờ, và thống kê hiệu quả bếp.

---

## 2. Đối tượng người dùng & Phân quyền vai trò (3 Roles)

Theo màn hình `01.10`, `01.11`, `01.12`, `01.13`:

| Vai trò | Mô tả | Quyền & Tính năng trọng tâm |
| :--- | :--- | :--- |
| **1. Cá nhân / Hộ gia đình** | Người dân săn túi thực phẩm giảm giá, nhận suất ăn miễn phí, hoặc chia sẻ thực phẩm dư tại nhà. | - Khám phá bản đồ & danh sách quanh đây<br>- Giữ chỗ nhận phần (tối đa theo quy định, có vé QR/PIN)<br>- Ghim mẻ chia sẻ cá nhân<br>- Tích điểm Eco, huy hiệu, bảng xếp hạng |
| **2. Cửa hàng / Nhà hàng / Siêu thị** | Đối tác F&B thanh lý thực phẩm dư cuối ngày (Túi Bất Ngờ), thu hồi chi phí & giảm lãng phí. | - Hoàn tất hồ sơ doanh nghiệp (ảnh mặt tiền, giấy phép VSATTP, khung giờ mở bán, cam kết ATVSTP)<br>- Đăng & quản lý mẻ thực phẩm thanh lý/tặng<br>- Quét QR / PIN bàn giao & theo dõi tiến độ mẻ |
| **3. Bếp ăn từ thiện / Điểm thiện nguyện** | Các bếp ăn 0 đồng (VD: Bếp Thiện Tâm, Bếp Sen Hồng) tiếp nhận nguyên liệu cứu trợ và nấu/phát suất cơm. | - Quản lý Điểm phát cơm của tôi (`05.09`)<br>- Bếp AI (`04.xx`): Kho nguyên liệu, quét AI Vision, tạo thực đơn 50–200 suất, chế độ nấu ăn, thống kê bếp<br>- Mở phiên phát cơm, điều phối người hẹn & bàn giao QR/PIN |

---

## 3. Bản đồ toàn bộ màn hình (Screen Inventory) theo tài liệu UI hiện có

### Phần 1 — Xác thực SĐT, Onboarding & Phân quyền (`01.01` – `01.21`)
*Người thiết kế UI tham chiếu: Thái (`Thái Phần 1_ Xác thực SĐT & Phân quyền vai trò.png`)*

- `01.01 · Chào mừng`: Splash screen gradient xanh, logo Optimeal, thông điệp & số liệu tác động.
- `01.02 · Giới thiệu · Chia sẻ thực phẩm trên bản đồ`: Onboarding slide 1.
- `01.03 · Giới thiệu · Nhận thực phẩm và cơm miễn phí`: Onboarding slide 2.
- `01.04 · Giới thiệu · Trợ lý AI cho bếp thiện nguyện`: Onboarding slide 3.
- `01.05 · Đăng nhập`: SĐT/Email, mật khẩu (hiện/ẩn), Quên mật khẩu, Google/Apple Sign-in.
- `01.06 · Đăng nhập · Thành công`: Trạng thái phản hồi đăng nhập thành công.
- `01.07 · Đăng ký tài khoản`: Form đăng ký mới.
- `01.08 · Xác thực tài khoản · Mã OTP không hợp lệ`: Màn hình nhập OTP + xử lý lỗi OTP sai/hết hạn.
- `01.09 · Đăng ký · Thành công`: Xác nhận tạo tài khoản thành công.
- `01.10` & `01.11 (v2, v3) · Chọn vai trò cộng đồng`: Bước 1/3 — Chọn 1 trong 3 vai trò (Cá nhân, Cửa hàng/Đối tác, Bếp ăn từ thiện).
- `01.12 · Hoàn tất hồ sơ · Cửa hàng/Đối tác`: Bước 2/3 — Ảnh mặt tiền & VSATTP, tên thương hiệu, ngành hàng, địa chỉ, khung giờ mở bán, cam kết ATVSTP.
- `01.13 · Hoàn tất hồ sơ · Cá nhân/Hộ gia đình`: Bước 2/3 — Ảnh đại diện, họ tên, khẩu phần gia đình (1 / 2–4 / >4 người), địa chỉ, khung giờ nhận thuận tiện, cam kết không lãng phí.
- `01.14 · Cấp quyền vị trí và truy cập`: Bước 3/3 — Quyền Vị trí địa lý (Bắt buộc) & Thông báo đẩy (Khuyên dùng).
- `01.15 · Thiết lập trải nghiệm · Đang xử lý`: Loading/Setup state sau onboarding.
- `01.16 · Trang chủ lần đầu · Chưa có mẻ gần bạn`: Empty state trang chủ kèm nút "Ghim mẻ tặng ngay" & "Mở rộng bán kính 5km".
- `01.17 · Hướng dẫn sử dụng lần đầu`: Coachmarks / First-time walkthrough.
- `01.18` – `01.21`: Luồng Khôi phục mật khẩu (`Quên mật khẩu` → `Lỗi OTP` → `Tạo mật khẩu mới` → `Đặt lại thành công`).

---

### Phần 2 — Home Dashboard & Community Feed *(Lưu ý khoảng trống UI)*
*Tham chiếu trong thư mục: `NHẬT Phần 2_ Home Dashboard & Community Feed.png`, Tab `Trang chủ` và Tab `Cộng đồng` trên Bottom Navigation.*

> **Ghi chú quan trọng cho nhóm:** Trong thư mục `PROJECT CK UI_UX` hiện mới có ảnh tiêu đề `NHẬT Phần 2_ Home Dashboard & Community Feed.png` và trạng thái trống `01.16 · Trang chủ lần đầu`, **chưa có các file ảnh thiết kế chi tiết `02.xx`**. Nhóm cần thống nhất bổ sung wireframe/UI cho 2 tab này hoặc code theo chuẩn Design System chung:
- **Tab `Trang chủ` (`HomeDashboardScreen`):**
  - Header chọn khu vực (`Bến Nghé, Quận 1`) + bán kính + thông báo.
  - Thanh tìm kiếm + Quick Actions (Ghim mẻ nhanh, Quét QR bàn giao, Vào Bếp AI `04.02`, Điểm phát gần bạn).
  - Banner/Summary tác động cá nhân trong ngày/tuần.
  - Carousel "Cần giải cứu gấp" (badge vàng cam 24h) & Danh sách mẻ gần bạn.
  - Empty state tái sử dụng thiết kế `01.16`.
- **Tab `Cộng đồng` (`CommunityFeedScreen`):**
  - Bảng tin bài đăng lan tỏa/nhật ký giải cứu (Story/Post từ các bếp & đối tác).
  - Thẻ kỷ niệm sau bàn giao (`05.12`), lời kêu gọi hỗ trợ nguyên liệu cho bếp thiện nguyện, truy cập nhanh Bảng xếp hạng (`05.03`).

---

### Phần 3 — Bản đồ Thực phẩm, Ghim mẻ, Giữ chỗ & Bàn giao (`03.01` – `03.20`)
- `03.01 · Bản đồ thực phẩm quanh bạn`: Map full screen, thanh tìm kiếm + chọn bán kính (3km), filter chips (`Tất cả`, `Rau củ`, `Cơm 0đ`, `Đồ khô`), pin giá trị/số lượng, cluster pin (`8 mẻ gần bạn`), nút `Ghim mẻ mới`, Bottom Sheet `Gần bạn nhất` (`29`, `30`).
- `03.02` & `03.20` & `47.`: Danh sách mẻ quanh đây dạng Bottom Sheet mở rộng và chế độ xem danh sách thay map.
- `03.03 · Bản đồ · Chi tiết điểm phát`: Ảnh mẻ, badge loại món + thời gian còn lại, số lượng còn (`38/150`), hạn dùng, khoảng cách đi bộ, khung giờ tiếp nhận, địa chỉ (nút Sao chép), nút `Chỉ đường` và `Giữ chỗ ngay (Miễn phí)`.
- `03.04` – `03.07 · Luồng Ghim mẻ 3 bước`:
  1. `03.04`: Bước 1 — Chọn vị trí trên bản đồ / địa chỉ.
  2. `03.05`: Bước 2 — Tiêu đề mẻ, 4 danh mục thực phẩm (`Rau củ quả sạch`, `Cơm & Suất ăn nóng`, `Đồ khô & Đóng gói`, `Thực phẩm tươi sống`), số lượng + đơn vị (`Suất / Phần / kg / Thùng`), 1–4 ảnh thực tế, ngày phát & khung giờ, toggle `Cần giải cứu gấp trong 24h`, ghi chú bảo quản.
  3. `03.06`: Bước 3 — Xem trước & Xác nhận đăng.
  4. `03.07`: Đăng thành công.
- `03.08 · Quản lý mẻ · Chỉnh sửa và xóa`: Dành cho chủ mẻ.
- `03.09 · Giữ chỗ nhận thực phẩm · Chọn số lượng`: Chọn số suất (VD tối đa 2 suất/lần), chọn khung giờ nhận, thông tin người nhận & SMS/Zalo, 2 checkbox cam kết cộng đồng (mang hộp đựng cá nhân, đến đúng giờ).
- `03.10 · Vé giữ chỗ · Mã QR và mã PIN`: Mã vé `#FD-89240`, đếm ngược thời gian giữ chỗ (`00:38:25`), mã QR chính, mã PIN 4 số dự phòng (`8 9 2 4`), thông tin điểm phát, mini map chỉ đường, nút hủy giữ chỗ.
- `03.11 · Chỉ đường đến điểm nhận`: Bản đồ điều hướng đến điểm phát.
- `03.12` – `03.15 · Luồng Bàn giao`:
  - `03.12`: Camera quét QR bàn giao (chuyển tab Giao / Nhận phần, nhập PIN thủ công, chọn ảnh QR từ thư viện).
  - `03.13`: Xử lý lỗi QR hết hạn / không hợp lệ.
  - `03.14`: Nhập mã PIN 4 số dự phòng.
  - `03.15`: Bàn giao thành công & Biên nhận (`#HS-99420`), cộng `+25 Điểm xanh`, `+1 Bữa ăn`, `-2.4kg CO2e`.
- `03.16`: Tiến độ và lịch sử bàn giao của mẻ.
- `03.17` – `03.19`: Bộ lọc nâng cao, Empty state không có mẻ trong bán kính, Chi tiết cụm mẻ (cluster).

---

### Phần 4 — Trợ lý Bếp ăn AI (`04.01` – `04.20`)
- `04.01 · Bếp AI · Tổng quan`: Tổng số loại nguyên liệu trong kho, cảnh báo loại cần dùng trong 24h, CTA `Tạo thực đơn mới`, danh sách gợi ý gần đây.
- `04.02`: Truy cập nhanh Bếp AI từ thao tác nhanh.
- `04.03` – `04.07 · Quản lý Kho nguyên liệu`:
  - `04.03`: Danh sách nguyên liệu sắp xếp theo hạn gần nhất, tag `Sắp hết hạn`.
  - `04.04`: Trạng thái kho trống.
  - `04.05` & `04.05b`: Thêm / Chỉnh sửa nguyên liệu thủ công.
  - `04.06` & `04.06b · Quét nguyên liệu bằng AI`: Chụp ảnh → trạng thái chờ AI Vision → danh sách nguyên liệu nhận diện được kèm số lượng & hạn ước tính (có nút chỉnh sửa trước khi `Thêm vào kho`).
  - `04.07`: Cảnh báo nguyên liệu sắp hết hạn.
- `04.08` – `04.10 · Tạo thực đơn AI`:
  - `04.08`: Tùy chỉnh yêu cầu (số suất, chế độ ăn, ưu tiên đồ sắp hết hạn).
  - `04.09` & `04.09b`: Đang phân tích / Chưa đủ dữ liệu kho.
  - `04.10`: Danh sách gợi ý thực đơn (VD: `Canh cải bó xôi đậu phụ - 50 suất - 45 phút`, `Cải bó xôi xào nấm - 100 suất`, `Cháo cải bó xôi đậu xanh - 200 suất`), hiển thị rõ nguyên liệu sẵn có & phần cần bổ sung.
- `04.11` – `04.14 · Chi tiết công thức & Chế độ nấu`:
  - `04.11`: Chi tiết công thức (nguyên liệu theo định lượng suất lớn, gia vị, các bước nấu, lưu ý An toàn thực phẩm ≤5°C / ≥75°C / giữ nóng ≥60°C, cảnh báo dị ứng).
  - `04.12` / `04.12b` / `04.12c`: Kiểm tra nguyên liệu (Đã đủ / Thiếu & gợi ý nguyên liệu thay thế).
  - `04.13`: Chế độ nấu ăn từng bước với bộ đếm giờ (VD `04:32`), checkbox hoàn thành bước, ghi chú nhanh.
  - `04.14`: Hoàn tất nấu — xác nhận & tự động trừ nguyên liệu trong kho.
- `04.15` – `04.20`: Tạo thực đơn thủ công (`04.15`), Lịch sử thực đơn (`04.16`), Chia sẻ thực đơn (`04.17`), Đánh giá gợi ý AI (`04.18`), Cài đặt gợi ý AI (`04.19`), Thống kê hiệu quả bếp (`04.20`: biểu đồ cột nguyên liệu cứu theo ngày T2–CN, số kg cứu, suất đã nấu, % dùng trước hạn, tiền tiết kiệm, nút Xuất báo cáo).

---

### Phần 5 — Hồ sơ, Cộng đồng sâu & Tiện ích hoàn thiện (`05.01` – `05.14`)
*Người thiết kế UI tham chiếu: Hạ Vy (`Hạ Vy Phần 5_ Hồ sơ, Cộng đồng sâu & Hoàn thiện luồng.png`)*

- `05.01 · Hồ sơ cá nhân`: Cấp bậc (`Cấp 5 • Người gieo mầm`), tags danh hiệu, Dấu ấn đóng góp (`142.5 kg`, `28 lần`, `650 suất`, `2,840 Điểm Eco`), Huy hiệu (`12/20`), lối tắt Mẻ ghim & Bếp của tôi, Điểm phát cơm, Lịch sử bàn giao, Mã giới thiệu (`CK-MINH77`), Cam kết VSATTP.
- `05.03 · Bảng xếp hạng cộng đồng`: Lọc theo Tuần / Tháng / Tất cả và theo Tổng Kg / Suất cơm / Điểm Eco; Podium Top 1–2–3 + danh sách thứ hạng & vị trí hiện tại của user.
- `05.04 · Bộ sưu tập huy hiệu`: Các thành tích đã mở khóa và chưa mở khóa.
- `05.05 · Cài đặt tài khoản`: Quản lý tài khoản, vai trò, thông báo, bảo mật, đăng xuất.
- `05.06 · Trung tâm trợ giúp · Câu hỏi thường gặp (FAQ)`.
- `05.07 · Trò chuyện với trợ lý hỗ trợ`: Chat UI hỗ trợ người dùng.
- `05.08 · Mẻ thực phẩm của tôi`: Tabs `Đang mở`, `Đã hết`, `Đã đóng / Hủy`, thanh tiến độ phân phát, nút xem QR / cập nhật SL / quản lý người hẹn / đẩy thông báo gấp.
- `05.09 · Điểm phát cơm tôi quản lý`: Dành cho Bếp trưởng — tổng suất chuẩn bị/đã phát, toggle bật/tắt điểm phát, kế hoạch phát sắp tới, lưu ý an toàn thực phẩm.
- `05.10 · Báo cáo vi phạm thực phẩm`: Chọn 1 trong 5 lý do (hư hỏng ôi thiu ưu tiên 15p, không có mặt, thu tiền trái phép, mạo danh, khác), mô tả chi tiết (300 ký tự) + tag nhanh, tối đa 4 ảnh bằng chứng, cam kết xác thực.
- `05.11 · Lịch sử bàn giao · Tất cả hoạt động`.
- `05.12 · Cảm ơn sau bàn giao · Tác động & Huy hiệu`: Màn hình ăn mừng khi bàn giao hoàn tất, mở khóa huy hiệu mới, tạo Thẻ kỷ niệm xã hội chia sẻ Facebook/Zalo hoặc tải ảnh.
- `05.13 · Giới thiệu tính năng mới` (What's New modal/screen).
- `05.14 · Mất kết nối · Tiện ích ngoại tuyến`: Banner Offline, hiển thị Mã QR nhận cơm khẩn cấp đã mã hóa/lưu local (Offline Ready) với nút Phóng to, Hotline cứu trợ miễn phí `1900 6868`, nút Thử kết nối lại & Xem dữ liệu đã lưu ngoại tuyến.

---

## 4. Kiến trúc dữ liệu cốt lõi (Core Domain Entities)

1. **`User`**: `id`, `fullName`, `phone`, `email`, `avatarUrl`, `role` (`individual` | `merchant` | `charity_kitchen`), `level`, `ecoPoints`, `badges[]`, `referralCode`, `stats` (`kgShared`, `rescueCount`, `mealsServed`), `profileDetails` (householdSize hoặc storeName/vsattpImages/businessHours).
2. **`FoodBatch` (Mẻ thực phẩm)**: `id`, `ownerId`, `ownerName`, `ownerType`, `title`, `category` (`produce` | `cooked_meal` | `dry_goods` | `fresh_raw`), `quantityTotal`, `quantityRemaining`, `unit` (`suat` | `phan` | `kg` | `thung`), `price` (0 hoặc giá thanh lý), `images[]`, `location` (`lat`, `lng`, `address`, `district`), `pickupWindow` (`date`, `startTime`, `endTime`), `isUrgent24h`, `storageNotes`, `status` (`open` | `completed` | `closed` | `expired`).
3. **`Reservation` (Vé giữ chỗ & Bàn giao)**: `id`, `code` (`#FD-89240`), `batchId`, `receiverId`, `quantity`, `pickupSlot`, `qrPayload`, `pinCode` (4 số), `expiresAt`, `status` (`active` | `handed_over` | `cancelled` | `expired`), `handshakeId` (`#HS-99420`), `handedOverAt`, `offlineCached`.
4. **`Ingredient` (Kho nguyên liệu Bếp AI)**: `id`, `kitchenId`, `name`, `quantity`, `unit`, `expiryDate`, `isExpiringSoon24h`, `source` (`manual` | `ai_scan` | `batch_rescue`), `imageUrl`.
5. **`Recipe` / `MenuSuggestion`**: `id`, `title`, `servings`, `prepTimeMinutes`, `tags[]`, `ingredients[]` (kèm phần có sẵn vs cần bổ sung), `seasonings[]`, `steps[]` (có `timerSeconds`), `foodSafetyNotes[]`, `allergens[]`.
6. **`DistributionPoint` (Điểm phát cơm)**: `id`, `managerId`, `name`, `address`, `isOpen`, `todayPrepared`, `todayDistributed`, `scheduleText`, `nextPlan`.
7. **`ViolationReport`**: `id`, `batchId`, `reporterId`, `reasonCode`, `description`, `evidenceImages[]`, `createdAt`, `status`.
