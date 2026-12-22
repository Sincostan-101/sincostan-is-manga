# MangaKệ · GitHub Pages

Danh mục công khai ẩn ấn phẩm ngoài Nhật trên giao diện; dữ liệu gốc đầy đủ được giữ trong data/catalog-base.json.gz. Supabase đồng bộ trạng thái theo tài khoản email (RLS), chỉ publishable key được đưa vào trình duyệt.

## Cập nhật một bộ
1. Đọc danh mục base và mọi bản bổ sung trong data/manifest.json; đối chiếu từng ID, JP 10/10/5 nguồn.
2. Lưu tệp JSON mới riêng từng bộ ({series,rows,sales,images,mal,profile,profileNotes,evidence}); rows/sales chỉ JP và có đúng series, thay thế dữ liệu JP của bộ đó, giữ mọi thị trường khác.
3. Thêm đường dẫn tệp cập nhật vào manifest.updates (theo thứ tự). Không sửa dữ liệu chủ sở hữu, không đưa khóa bí mật, không đăng Cloudflare.
4. Kiểm thử UI desktop, tìm kiếm, ảnh, giá và không cộng trùng; triển khai trên nhánh Pages đã cấu hình.

Dữ liệu base: 15.232 hàng, 8.604 Nhật, 119 bộ; Hikaru có 44 mục Nhật (43 có bằng chứng ảnh). Giữ nguyên bộ sưu tập/lịch sử từ D1 trong Supabase.
