# 🔴 Các Vấn Đề Tiềm Ẩn Khi Deploy Lên VPS

## ❌ CRITICAL - Cần Sửa Ngay

### 1. ✅ **ĐÃ SỬA: Thiếu Kiểm Tra Environment Variables trong `app/utils/telegram.ts`**
- **File**: `app/utils/telegram.ts` (dòng 6-7)
- **Vấn đề**: Không kiểm tra `TELEGRAM_BOT_TOKEN` và `TELEGRAM_CHAT_ID` trước khi sử dụng
- **Hậu quả**: Ứng dụng sẽ crash khi gọi API `/api/send-request` nếu thiếu env vars
- **Ảnh hưởng**: Toàn bộ tính năng gửi form sẽ bị lỗi
- **Đã sửa**: Đã thêm kiểm tra env vars và error handling trong `app/api/send-request/route.ts`

### 2. **Redis Dependency Không Được Sử Dụng**
- **File**: `package.json` (dòng 35)
- **Vấn đề**: Redis được cài đặt nhưng không được sử dụng ở bất kỳ đâu trong code
- **Hậu quả**: 
  - Tăng kích thước build không cần thiết
  - Có thể gây lỗi khi build nếu Redis cần native dependencies
- **Giải pháp**: Xóa khỏi dependencies hoặc implement nếu cần

### 3. **Hardcoded Localhost Fallback**
- **File**: 
  - `app/generateMetadata.js` (dòng 6)
  - `app/required/generateMetadata.js` (dòng 8)
  - `app/required-confirm/generateMetadata.js` (dòng 8)
  - `app/[...not-found]/generateMetadata.js` (dòng 8)
- **Vấn đề**: Fallback về `localhost:3000` có thể tạo metadata sai khi deploy
- **Hậu quả**: Open Graph images và URLs có thể không chính xác

### 4. **Memory Store Không Phù Hợp Cho Production**
- **File**: `app/libs/memoryStore.ts`
- **Vấn đề**: Sử dụng in-memory Map, dữ liệu sẽ mất khi server restart
- **Hậu quả**: 
  - Không hoạt động với multiple instances
  - Mất dữ liệu khi restart server
- **Giải pháp**: Nên sử dụng Redis hoặc database

## ⚠️ WARNING - Cần Lưu Ý

### 5. **HTTPS Agent IPv4 Only**
- **File**: 
  - `app/utils/telegram.ts` (dòng 4)
  - `app/utils/notification.ts` (dòng 4)
- **Vấn đề**: `family: 4` force IPv4, có thể gây vấn đề nếu VPS chỉ có IPv6
- **Giải pháp**: Xóa `family: 4` hoặc thêm fallback

### 6. **Thiếu Error Handling Cho External APIs**
- **File**: `app/utils/index.ts`
  - `getUserLocation()` phụ thuộc `https://apip.cc/json` (dòng 89)
  - `getUserIp()` phụ thuộc `https://api.ipify.org?format=json` (dòng 79)
- **Vấn đề**: Nếu các API này down, ứng dụng có thể bị lỗi
- **Giải pháp**: Thêm fallback hoặc timeout

### 7. **Next.js Obfuscator Có Thể Gây Vấn Đề Build**
- **File**: `next.config.mjs`
- **Vấn đề**: `nextjs-obfuscator` có thể gây lỗi build trên một số môi trường
- **Giải pháp**: Test build trước khi deploy

### 8. **Thiếu Environment Variables Documentation**
- **Vấn đề**: Không có file `.env.example` hoặc README hướng dẫn cấu hình env vars
- **Cần thiết** (xem danh sách bên dưới):
  - `TELEGRAM_BOT_TOKEN` (REQUIRED) - Token cho Telegram bot
  - `TELEGRAM_CHAT_ID` (REQUIRED) - Chat ID để nhận thông báo
  - `NOTIFICATION_TOKEN` (OPTIONAL) - Token cho notification bot
  - `NOTIFICATION_CHAT` (OPTIONAL) - Chat ID cho notification
  - `WEBHOOK_URL` (OPTIONAL) - URL để gửi data đến Google Sheet
  - `NEXT_PUBLIC_SETTING_TIME` (OPTIONAL, default: 30) - Timeout countdown (seconds)
  - `PORT` (OPTIONAL, default: 3000) - Port cho Next.js server

### 9. ✅ **ĐÃ SỬA: Port Hardcoded trong package.json**
- **File**: `package.json` (dòng 9)
- **Vấn đề**: `start` script hardcode port 3000
- **Đã sửa**: Đã xóa hardcode port, Next.js sẽ tự động dùng `PORT` env variable hoặc default 3000

### 10. **Middleware Device Detector Có Thể Fail**
- **File**: `middleware.ts` (dòng 23-29)
- **Vấn đề**: `deviceDetector.parse()` có thể throw error, nhưng chỉ log ra console
- **Giải pháp**: Nên handle error tốt hơn

## 📝 RECOMMENDATIONS

1. **Tạo file `.env.example`** với tất cả các biến môi trường cần thiết
2. **Thêm validation** cho environment variables khi app start
3. **Test build process** trên môi trường tương tự VPS
4. **Kiểm tra firewall** cho port 3000 (hoặc port đang sử dụng)
5. **Setup process manager** (PM2, systemd) cho production
6. **Kiểm tra Node.js version** trên VPS phải tương thích với Next.js 14.2.8
7. **Kiểm tra memory** - Next.js build có thể tốn nhiều RAM

## 🚀 Checklist Trước Khi Deploy

- [ ] Cài đặt tất cả environment variables (xem danh sách ở phần 8)
- [ ] Test build thành công: `npm run build`
- [ ] Test start thành công: `npm start`
- [ ] Kiểm tra tất cả API endpoints hoạt động
- [ ] Kiểm tra Telegram bot token và chat ID đã được set
- [ ] Test trên domain thực tế (không phải localhost)
- [ ] Kiểm tra Open Graph metadata hiển thị đúng
- [ ] Setup reverse proxy (Nginx) nếu cần
- [ ] Setup SSL certificate
- [ ] Kiểm tra firewall rules (mở port 3000 hoặc port đã cấu hình)
- [ ] Setup process manager (PM2 recommended) để auto-restart
- [ ] Kiểm tra log monitoring

## ✅ Đã Sửa

1. ✅ Thêm validation cho TELEGRAM_BOT_TOKEN và TELEGRAM_CHAT_ID trong `app/utils/telegram.ts`
2. ✅ Thêm error handling trong `app/api/send-request/route.ts` để không crash app
3. ✅ Xóa hardcode port trong package.json, sử dụng PORT env variable

## 📋 Environment Variables Cần Thiết

Tạo file `.env` trong root directory với các biến sau:

```env
# REQUIRED - Cho tính năng gửi form qua Telegram
TELEGRAM_BOT_TOKEN=your_telegram_bot_token_here
TELEGRAM_CHAT_ID=your_telegram_chat_id_here

# OPTIONAL - Cho notification khi có visitor mới
NOTIFICATION_TOKEN=your_notification_bot_token_here
NOTIFICATION_CHAT=your_notification_chat_id_here

# OPTIONAL - Webhook URL để gửi data đến Google Sheet
WEBHOOK_URL=https://your-webhook-url.com

# OPTIONAL - Timeout countdown (seconds), default: 30
NEXT_PUBLIC_SETTING_TIME=30

# OPTIONAL - Port cho server, default: 3000
PORT=3000

# REQUIRED - Environment
NODE_ENV=production
```
