# Hướng Dẫn Đăng Nhập Admin

## Cách 1: Sử dụng script tự động (Khuyến nghị)

1. Chạy script để tạo tài khoản admin:
```bash
cd server_app
node create_admin.js
```

2. Thông tin đăng nhập sẽ được hiển thị:
   - **Email:** `admin@example.com`
   - **Password:** `admin123`

3. Truy cập admin panel:
   - Mở trình duyệt và vào: `http://localhost:3001` (hoặc port bạn đã cấu hình)
   - Nhập email và password ở trên

## Cách 2: Tạo thủ công trong database

1. Đảm bảo đã có permission "Admin" trong bảng `permission`:
```sql
INSERT INTO permission (permission) VALUES ('Admin');
```

2. Tạo user admin với password đã hash (sử dụng bcrypt):
   - Password mặc định: `admin123`
   - Bạn cần hash password này bằng bcrypt trước khi insert vào database

3. Hoặc sử dụng script Node.js để hash password:
```javascript
const bcrypt = require('bcrypt');
const password = 'admin123';
const salt = await bcrypt.genSalt(10);
const hashedPassword = await bcrypt.hash(password, salt);
console.log(hashedPassword);
```

## Lưu ý:

- Admin panel chỉ cho phép user có `permission = "Admin"` truy cập
- User có `permission = "Nhân Viên"` sẽ được redirect đến `/customer`
- User thường sẽ không thể truy cập admin panel

## Thông tin mặc định sau khi chạy script:

- **Email:** admin@example.com
- **Password:** admin123
- **Username:** admin
- **Fullname:** Admin User

**⚠️ QUAN TRỌNG:** Sau khi đăng nhập thành công, nên đổi mật khẩu ngay để bảo mật!


