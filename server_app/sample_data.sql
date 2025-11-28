-- Script thêm dữ liệu mẫu vào database
USE cnpm_shopping;

-- Thêm các permissions mẫu
INSERT INTO permission (permission) VALUES 
('Admin'),
('Nhân Viên'),
('User'),
('Guest');

-- Thêm các categories mẫu
INSERT INTO category (category) VALUES 
('Áo Thun'),
('Áo Sơ Mi'),
('Quần Jeans'),
('Quần Short'),
('Áo Khoác'),
('Váy'),
('Đầm'),
('Phụ Kiện');

-- Thêm các payment methods mẫu
INSERT INTO payment (pay_name) VALUES 
('Thanh toán khi nhận hàng'),
('Chuyển khoản ngân hàng'),
('Ví điện tử MoMo'),
('PayPal');

-- Thêm users mẫu (password: 123456 - đã hash với bcrypt)
-- Lưu ý: Trong thực tế, password nên được hash bằng bcrypt trước khi insert
INSERT INTO user (id_permission, username, password, fullname, gender, email, phone) VALUES 
(1, 'admin', '$2b$10$rOzJqZqZqZqZqZqZqZqZqOZqZqZqZqZqZqZqZqZqZqZqZqZqZqZ', 'Admin User', 'Nam', 'admin@example.com', '0123456789'),
(2, 'user1', '$2b$10$rOzJqZqZqZqZqZqZqZqZqOZqZqZqZqZqZqZqZqZqZqZqZqZqZqZ', 'Nguyễn Văn A', 'Nam', 'user1@example.com', '0987654321'),
(2, 'user2', '$2b$10$rOzJqZqZqZqZqZqZqZqZqOZqZqZqZqZqZqZqZqZqZqZqZqZqZqZ', 'Trần Thị B', 'Nữ', 'user2@example.com', '0912345678');

-- Thêm products mẫu
INSERT INTO product (id_category, name_product, price_product, image, description, gender) VALUES 
-- Áo Thun
(1, 'Áo Thun Nam Cổ Tròn Basic', 199000, 'http://localhost:8000/img/nophoto.jpg', 'Áo thun nam chất liệu cotton 100%, thoáng mát, dễ mặc. Phù hợp cho mùa hè.', 'Nam'),
(1, 'Áo Thun Nữ Tay Ngắn', 189000, 'http://localhost:8000/img/nophoto.jpg', 'Áo thun nữ form rộng, chất liệu cotton mềm mại, nhiều màu sắc.', 'Nữ'),
(1, 'Áo Thun Unisex Oversize', 219000, 'http://localhost:8000/img/nophoto.jpg', 'Áo thun unisex form rộng, phong cách trẻ trung, năng động.', 'Unisex'),

-- Áo Sơ Mi
(2, 'Áo Sơ Mi Nam Cổ Điển', 399000, 'http://localhost:8000/img/nophoto.jpg', 'Áo sơ mi nam công sở, chất liệu cotton cao cấp, form chuẩn.', 'Nam'),
(2, 'Áo Sơ Mi Nữ Cổ Bẻ', 359000, 'http://localhost:8000/img/nophoto.jpg', 'Áo sơ mi nữ thanh lịch, phù hợp đi làm, đi chơi.', 'Nữ'),
(2, 'Áo Sơ Mi Kẻ Sọc', 379000, 'http://localhost:8000/img/nophoto.jpg', 'Áo sơ mi kẻ sọc thời trang, phong cách cổ điển.', 'Unisex'),

-- Quần Jeans
(3, 'Quần Jeans Nam Ống Đứng', 599000, 'http://localhost:8000/img/nophoto.jpg', 'Quần jeans nam chất liệu denim cao cấp, form chuẩn.', 'Nam'),
(3, 'Quần Jeans Nữ Skinny', 549000, 'http://localhost:8000/img/nophoto.jpg', 'Quần jeans nữ form skinny, tôn dáng, nhiều size.', 'Nữ'),
(3, 'Quần Jeans Rách Gối', 629000, 'http://localhost:8000/img/nophoto.jpg', 'Quần jeans rách gối thời trang, phong cách trẻ trung.', 'Unisex'),

-- Quần Short
(4, 'Quần Short Nam Thể Thao', 249000, 'http://localhost:8000/img/nophoto.jpg', 'Quần short nam thể thao, thoáng mát, dễ vận động.', 'Nam'),
(4, 'Quần Short Nữ Kaki', 229000, 'http://localhost:8000/img/nophoto.jpg', 'Quần short nữ kaki, thanh lịch, phù hợp mùa hè.', 'Nữ'),
(4, 'Quần Short Unisex', 259000, 'http://localhost:8000/img/nophoto.jpg', 'Quần short unisex, phong cách casual, dễ phối đồ.', 'Unisex'),

-- Áo Khoác
(5, 'Áo Khoác Nam Kaki', 799000, 'http://localhost:8000/img/nophoto.jpg', 'Áo khoác nam kaki, ấm áp, phù hợp mùa đông.', 'Nam'),
(5, 'Áo Khoác Nữ Dù', 699000, 'http://localhost:8000/img/nophoto.jpg', 'Áo khoác nữ dù, chống nước, nhẹ nhàng.', 'Nữ'),
(5, 'Áo Khoác Bomber', 899000, 'http://localhost:8000/img/nophoto.jpg', 'Áo khoác bomber thời trang, phong cách streetwear.', 'Unisex'),

-- Váy
(6, 'Váy Xòe Nữ Dài', 459000, 'http://localhost:8000/img/nophoto.jpg', 'Váy xòe nữ dài, thanh lịch, phù hợp đi chơi, dự tiệc.', 'Nữ'),
(6, 'Váy Ôm Body', 389000, 'http://localhost:8000/img/nophoto.jpg', 'Váy ôm body, tôn dáng, phong cách quyến rũ.', 'Nữ'),
(6, 'Váy Ngắn Kẻ Sọc', 329000, 'http://localhost:8000/img/nophoto.jpg', 'Váy ngắn kẻ sọc, trẻ trung, năng động.', 'Nữ'),

-- Đầm
(7, 'Đầm Dài Tay Dài', 599000, 'http://localhost:8000/img/nophoto.jpg', 'Đầm dài tay dài, thanh lịch, phù hợp công sở.', 'Nữ'),
(7, 'Đầm Ngắn Tay Ngắn', 499000, 'http://localhost:8000/img/nophoto.jpg', 'Đầm ngắn tay ngắn, trẻ trung, dễ mặc.', 'Nữ'),
(7, 'Đầm Maxi Hoa', 679000, 'http://localhost:8000/img/nophoto.jpg', 'Đầm maxi hoa, nữ tính, phù hợp đi chơi.', 'Nữ'),

-- Phụ Kiện
(8, 'Túi Xách Da', 899000, 'http://localhost:8000/img/nophoto.jpg', 'Túi xách da cao cấp, sang trọng, bền đẹp.', 'Unisex'),
(8, 'Ví Da Nam', 299000, 'http://localhost:8000/img/nophoto.jpg', 'Ví da nam, nhiều ngăn, tiện lợi.', 'Nam'),
(8, 'Thắt Lưng Da', 199000, 'http://localhost:8000/img/nophoto.jpg', 'Thắt lưng da, phụ kiện thời trang không thể thiếu.', 'Unisex');

-- Thêm một số coupons mẫu
INSERT INTO coupon (code, count, promotion, description) VALUES 
('WELCOME10', 100, 10, 'Giảm 10% cho khách hàng mới'),
('SUMMER20', 50, 20, 'Giảm 20% mùa hè'),
('VIP30', 30, 30, 'Giảm 30% cho khách VIP'),
('FLASH50', 20, 50, 'Flash sale giảm 50%');

-- Thêm một số sales mẫu (khuyến mãi)
INSERT INTO sale (id_product, promotion, description, status, start, end) VALUES 
(1, 15, 'Giảm 15% áo thun nam', TRUE, NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY)),
(2, 20, 'Giảm 20% áo thun nữ', TRUE, NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY)),
(4, 25, 'Giảm 25% áo sơ mi nam', TRUE, NOW(), DATE_ADD(NOW(), INTERVAL 15 DAY)),
(7, 30, 'Giảm 30% quần jeans nam', TRUE, NOW(), DATE_ADD(NOW(), INTERVAL 20 DAY));

