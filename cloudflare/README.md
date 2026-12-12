# MangaKệ trên Cloudflare Workers

Thư mục này chạy độc lập với trang GitHub Pages ở thư mục gốc. Mã nguồn và danh mục công khai. Dữ liệu theo dõi và trạng thái sưu tập được lưu trong D1, chỉ truy cập qua Worker có xác thực.

## Triển khai

1. Trong Workers Builds, kết nối kho GitHub, chọn nhánh main và thư mục cloudflare. Đặt tên Worker là mangake.
2. Dùng Node.js 24. Chạy `node build.mjs` khi build và `npx wrangler@4 deploy` khi triển khai. Kiểm tra liên kết D1 tên DB với mangake-catalog. Worker tạo bảng khi nhận yêu cầu API đã xác thực đầu tiên.
3. Trong Settings → Variables and Secrets, thêm secret OWNER_PASSWORD. Dùng mật khẩu ngẫu nhiên riêng, gồm ít nhất 20 ký tự ASCII. Lưu và triển khai. Không ghi mật khẩu vào Git.
4. Mở địa chỉ HTTPS của Worker, đăng nhập với tên owner và mật khẩu vừa đặt. Khi chưa đặt mật khẩu, Worker trả về 503. Khi thiếu hoặc sai thông tin đăng nhập, Worker trả về 401.

## Kiểm thử

Chạy `npm test` với Node.js 24. Kiểm thử dùng SQLite trong bộ nhớ và mật khẩu tạm tạo ngẫu nhiên. Trạng thái lưu trong trình duyệt ở trang GitHub Pages cũ không tự chuyển sang D1.
