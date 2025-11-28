// Script tạo tài khoản admin
const bcrypt = require('bcrypt');
const { connectDB, query, closeDB } = require('./database');

async function createAdmin() {
    try {
        await connectDB();
        
        // Kiểm tra và tạo các permissions cần thiết
        const [adminPerms] = await query("SELECT id FROM permission WHERE permission = 'Admin'");
        const [nhanVienPerms] = await query("SELECT id FROM permission WHERE permission = 'Nhân Viên'");
        
        let adminPermissionId;
        if (adminPerms.length === 0) {
            // Tạo permission Admin nếu chưa có
            const result = await query("INSERT INTO permission (permission) VALUES ('Admin')");
            adminPermissionId = result.insertId;
            console.log('Đã tạo permission Admin với ID:', adminPermissionId);
        } else {
            adminPermissionId = adminPerms[0].id;
            console.log('Permission Admin đã tồn tại với ID:', adminPermissionId);
        }
        
        // Tạo permission Nhân Viên nếu chưa có
        if (nhanVienPerms.length === 0) {
            const result = await query("INSERT INTO permission (permission) VALUES ('Nhân Viên')");
            console.log('Đã tạo permission Nhân Viên với ID:', result.insertId);
        } else {
            console.log('Permission Nhân Viên đã tồn tại với ID:', nhanVienPerms[0].id);
        }
        
        // Kiểm tra xem đã có user admin chưa
        const [existingAdmins] = await query("SELECT id FROM user WHERE username = 'admin' OR email = 'admin@example.com'");
        
        if (existingAdmins.length > 0) {
            console.log('Tài khoản admin đã tồn tại!');
            console.log('Để đặt lại mật khẩu, hãy xóa user admin cũ và chạy lại script này.');
            await closeDB();
            return;
        }
        
        // Hash password (mật khẩu mặc định: admin123)
        const password = 'admin123';
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        
        // Tạo user admin
        const result = await query(
            `INSERT INTO user (id_permission, username, password, fullname, gender, email, phone) 
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [adminPermissionId, 'admin', hashedPassword, 'Admin User', 'Nam', 'admin@example.com', '0123456789']
        );
        
        console.log('\n========================================');
        console.log('✅ Đã tạo tài khoản admin thành công!');
        console.log('========================================');
        console.log('Thông tin đăng nhập:');
        console.log('Email: admin@example.com');
        console.log('Password: admin123');
        console.log('========================================\n');
        
        await closeDB();
        
    } catch (error) {
        console.error('Lỗi khi tạo admin:', error);
        await closeDB();
        process.exit(1);
    }
}

// Chạy script
createAdmin();

