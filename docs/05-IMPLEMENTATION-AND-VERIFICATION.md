# Triển khai giao diện và luồng demo

## Phạm vi

Ứng dụng dùng React Native, Expo SDK 58 và Expo Router, có 5 tab: Trang chủ, Bản đồ, Bếp AI, Cộng đồng, Hồ sơ. Các luồng khác dùng dữ liệu demo; tạo thực đơn và quét nguyên liệu có thể gọi OpenAI qua server theo hướng dẫn trong README.

| Thiết kế | Nơi triển khai / điểm truy cập |
| --- | --- |
| 01.01–01.21 và các biến thể | `src/features/auth` → Splash → Giới thiệu → Đăng nhập/Đăng ký → OTP → Vai trò → Hồ sơ → Cấp quyền → Trang chủ |
| 01.16–01.17 | Trạng thái trang chủ trống và hướng dẫn 4 bước; có nút mở lại |
| 02 · Trang chủ, Cộng đồng | `Dashboard.tsx`; bổ sung theo hệ thống màu chung vì bộ tham chiếu chưa có thiết kế 02.xx chi tiết |
| 03.01, 03.02, 03.17–03.20; 29, 30, 47 | Bản đồ minh họa có pin tương tác, danh sách, tìm kiếm/bộ lọc, trạng thái trống, cụm mẻ |
| 03.03 | Chi tiết điểm phát → giữ chỗ / chỉ đường / báo cáo |
| 03.04–03.07 | Ghim mẻ 3 bước → xác nhận → xuất hiện trong danh sách và mẻ của tôi |
| 03.08, 03.16 | Sửa/đóng mẻ; tiến độ, vé và lịch sử của từng mẻ |
| 03.09–03.11 | Chọn số phần, khung giờ, cam kết → vé QR/PIN có thời hạn → tuyến đường minh họa |
| 03.12–03.15 | Quét QR mô phỏng, nhánh lỗi/hết hạn, PIN dự phòng, biên nhận |
| 04.01–04.07, 04.05b, 04.06b | Bếp AI, kho đủ/trống, thêm/sửa/xóa nguyên liệu, chụp/chọn ảnh và nhận diện qua AI, sắp hết hạn |
| 04.08–04.12c, 04.09b | Tùy chỉnh khẩu phần/chế độ ăn → AI tạo công thức từ kho / báo thiếu dữ liệu hoặc lỗi cấu hình → kiểm tra nguyên liệu |
| 04.13–04.14 | Checklist bước nấu, đồng hồ đếm ngược, xem trước lượng bị trừ, xác nhận trừ kho |
| 04.15–04.20 | Thực đơn thủ công, lịch sử, chia sẻ hệ thống, đánh giá, ưu tiên AI, thống kê minh họa |
| 05.01, 05.03–05.07 | Hồ sơ, bảng xếp hạng, huy hiệu, cài đặt, FAQ tìm kiếm/mở rộng, trợ lý trả lời theo từ khóa |
| 05.08–05.11 | Mẻ của tôi, điểm phát, báo cáo sự cố, lịch sử có bộ lọc |
| 05.12–05.14 | Tác động sau bàn giao, tính năng mới, vé cục bộ / mô phỏng ngoại tuyến |
| Bổ sung | Thông báo, quyền riêng tư, trang dữ liệu không còn tồn tại, xác nhận đóng/xóa/hủy |

Danh mục URL để kiểm tra: `src/navigation/catalog.ts`, trang `/preview`. Các biến thể dùng chung component, không phải mỗi ảnh tham chiếu một file màn hình.

## Luồng liên thông

- Đăng ký: OTP `123456`; tên đăng ký được giữ đến hồ sơ và trang chủ.
- Ghim: Vị trí → Thông tin/ảnh → Xem trước → Đăng; chỉnh sửa/đóng từ Hồ sơ → Mẻ của tôi.
- Nhận: Bản đồ → Chi tiết → Giữ 1–2 phần → Vé QR/PIN. Hủy hoặc hết hạn trả phần về mẻ. Vé đã bàn giao không được dùng/hủy lần nữa.
- Bàn giao: Mở vé → Mô phỏng đến nơi → Quét QR hợp lệ hoặc nhập PIN của vé. Có nhánh QR lỗi, PIN sai, hết hạn và vé đã sử dụng. Thành công cộng điểm đúng một lần.
- Bếp: Kho → Thêm nguyên liệu / nhận diện ảnh → Tạo thực đơn → Kiểm tra định lượng → Checklist nấu → Xác nhận. Thiếu nguyên liệu chặn trừ kho, hỗ trợ quy đổi g/kg và không trừ lặp cho cùng lần nấu.
- Dữ liệu mẻ, vé, kho, tên, thích/lưu, công thức AI đã tạo, thực đơn thủ công, cài đặt, đánh giá và báo cáo được lưu cục bộ bằng AsyncStorage. Lời nhắn cộng đồng và điểm phát thêm mới ghi rõ chỉ lưu trong phiên.

## Ranh giới của bản demo

- Bản đồ là ảnh nền trích từ tham chiếu và pin tương tác, không phải vị trí GPS hoặc điều hướng thực tế.
- QR là mã tạo từ vé thật trong dữ liệu cục bộ, còn camera quét là thao tác mô phỏng có nút thử hợp lệ/lỗi; không gửi dữ liệu camera.
- Bếp AI có thể gọi Gemini hoặc OpenAI qua server cục bộ khi được cấu hình như README: tạo công thức theo kho và nhận diện ảnh; không cấu hình thì hiển thị lỗi rõ ràng. Chat hỗ trợ vẫn dùng từ khóa; không gửi SMS/push.
- Chọn ảnh từ thư viện và mở bảng chia sẻ dùng API hệ thống; hủy chọn được xử lý.
- Biểu đồ, bảng xếp hạng và huy hiệu có số liệu mẫu. Không thanh toán, không liên hệ bên thứ ba, không tự gửi báo cáo ra ngoài thiết bị.
- Đã thử tạo thực đơn và nhận diện ảnh bằng Gemini API thật; các luồng OpenAI được thử với phản hồi giả lập vì tài khoản hiện không có tín dụng. Chưa kiểm tra bằng thiết bị iOS/Android thật.

## Kiểm tra

Chạy ở thư mục đã tải đầy đủ, tốt nhất ngoài Desktop/Documents có iCloud:

```bash
npm ci
npm run typecheck
npm run lint
npm run check:auth
npm run check:domain
```

Kiểm thử trình duyệt dùng Chrome đã cài sẵn. Mở web trong một Terminal:

```bash
node node_modules/expo/bin/cli start --web --port 8090
```

Sau đó ở Terminal khác:

```bash
npm run check:ui
```

Script đi qua đăng ký, giữ chỗ/bàn giao, ghim mẻ, nấu/trừ kho và mở tất cả URL tính năng; ảnh kiểm tra trong `artifacts/screenshots/` (không commit). Kiểm tra chiều rộng 320, 390 và 430 px. Muốn đổi địa chỉ server, đặt `OPTIMEAL_URL` khi chạy script.

Xuất kiểm tra 3 nền tảng:

```bash
node node_modules/expo/bin/cli export --platform all --output-dir dist
```

## Kết quả kiểm tra tại lần bàn giao

- TypeScript `--noEmit`: đạt; đã loại `dist` khỏi phạm vi kiểm tra để tránh phân tích lại bundle nén.
- ESLint toàn bộ `src`, `App.tsx`, `index.ts`: đạt, không còn cảnh báo.
- Kiểm tra xử lý xác thực và nghiệp vụ cục bộ: đạt.
- Chrome ở kích thước điện thoại: đi hết đăng ký → OTP → vai trò → hồ sơ → cấp quyền → trang chủ; giữ chỗ → vé → bàn giao; ghim 3 bước; gợi ý → công thức → kiểm kho → nấu → trừ kho.
- Mở các URL tính năng trong danh mục, kiểm tra các chiều rộng 320/390/430 px và lỗi JavaScript chưa xử lý: đạt.
- Xuất bundle iOS, Android, web: đạt. Đây chưa phải bản APK/IPA đã ký hoặc kiểm thử trên điện thoại thật.

## Tài nguyên thiết kế gốc

Ảnh canh, rau xào và cải bó xôi được trích từ các PDF 04.xx do người dùng cung cấp; ảnh suất ăn và nền bản đồ được trích từ PNG 03.xx. Các ảnh này chỉ làm lớp trình bày, nút và trạng thái được dựng bằng component React Native.
