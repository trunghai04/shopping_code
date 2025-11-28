# Hướng Dẫn Về Role/Permission

## Cấu trúc Role trong hệ thống:

### 1. Bảng Permission
Hệ thống sử dụng bảng `permission` để quản lý các quyền:
- **Admin**: Quyền quản trị viên (có thể quản lý user và permission)
- **Nhân Viên**: Quyền nhân viên (quản lý sản phẩm, đơn hàng, khách hàng)
- **User**: Quyền người dùng thường (khách hàng)
- **Guest**: Quyền khách (chưa đăng nhập)

### 2. Cách hệ thống nhận biết role khi login:

#### Backend (server_app):
- Khi login, API trả về user kèm theo permission:
```javascript
{
  msg: "Đăng nhập thành công",
  user: {
    id: 1,
    username: "admin",
    email: "admin@example.com",
    id_permission: {
      id: 1,
      permission: "Admin"  // <-- Role được trả về ở đây
    }
  },
  jwt: "token..."
}
```

#### Frontend (admin_app):
- Kiểm tra permission để redirect:
  - `permission === "Admin"` → redirect đến `/user` (quản lý user)
  - `permission === "Nhân Viên"` → redirect đến `/customer` (quản lý khách hàng)
  - Khác → hiển thị "Bạn không có quyền truy cập"

### 3. Tạo tài khoản với role:

#### Tạo Admin:
```bash
cd server_app
node create_admin.js
```

#### Tạo Nhân Viên (thủ công):
1. Tạo permission "Nhân Viên" nếu chưa có:
```sql
INSERT INTO permission (permission) VALUES ('Nhân Viên');
```

2. Tạo user với id_permission = ID của permission "Nhân Viên"

### 4. Kiểm tra role hiện tại:

Sau khi login, role được lưu trong:
- `localStorage.getItem('user')` - chứa toàn bộ thông tin user kèm permission
- `user.id_permission.permission` - chứa tên role (Admin, Nhân Viên, etc.)

### 5. Phân quyền trong Menu:

Menu hiển thị dựa trên permission:
- **Nhân Viên** thấy: Customer, Coupon, Product, Sale, Category, Order, etc.
- **Admin** thấy: Tất cả menu của Nhân Viên + User, Permission

### 6. Lưu ý:

- Permission name phải chính xác: "Admin", "Nhân Viên" (có dấu)
- User phải có `id_permission` được set đúng
- Nếu `id_permission = NULL`, user sẽ không có quyền truy cập admin panel


