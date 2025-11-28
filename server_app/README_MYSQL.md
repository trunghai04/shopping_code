# Hướng dẫn chuyển đổi sang MySQL

## 1. Cài đặt MySQL

Đảm bảo bạn đã cài đặt MySQL Server trên máy của mình.

## 2. Tạo Database và các bảng

Chạy file SQL để tạo database và các bảng:

```bash
mysql -u root -p < database.sql
```

Hoặc mở MySQL Workbench/phpMyAdmin và chạy nội dung file `database.sql`.

## 3. Cấu hình kết nối

Tạo file `.env` trong thư mục `server_app` (copy từ `.env.example`):

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=cnpm_shopping
```

Hoặc chỉnh sửa trực tiếp trong file `database.js` nếu không dùng `.env`.

## 4. Cài đặt dependencies

```bash
npm install
```

## 5. Chạy ứng dụng

```bash
npm start
```

## Lưu ý

- Tất cả các Models đã được chuyển đổi từ Mongoose sang MySQL
- Các phương thức trong Models vẫn giữ nguyên tên, chỉ thay đổi cách hoạt động bên trong
- Cần cập nhật các Controllers nếu có sử dụng các phương thức đặc biệt của Mongoose (như populate, lean, etc.)

## Cấu trúc Database

- **permission**: Quyền người dùng
- **user**: Người dùng
- **category**: Danh mục sản phẩm
- **product**: Sản phẩm
- **sale**: Khuyến mãi
- **coupon**: Mã giảm giá
- **payment**: Phương thức thanh toán
- **note**: Ghi chú đơn hàng
- **delivery**: Thông tin vận chuyển
- **order**: Đơn hàng
- **detail_order**: Chi tiết đơn hàng
- **cart**: Giỏ hàng
- **favorite**: Sản phẩm yêu thích
- **comment**: Bình luận sản phẩm


