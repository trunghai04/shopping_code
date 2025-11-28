// Script hash lại password cho user admin
const bcrypt = require('bcrypt');
const { connectDB, query, closeDB } = require('./database');

async function fixAdminPassword() {
    try {
        await connectDB();
        
        // Tìm user admin
        const adminUsers = await query(`
            SELECT u.*, p.permission 
            FROM user u 
            LEFT JOIN permission p ON u.id_permission = p.id 
            WHERE p.permission = 'Admin' OR u.username = 'admin' OR u.email = 'admin@example.com'
        `);
        
        if (!adminUsers || adminUsers.length === 0) {
            console.log('❌ Không tìm thấy user admin!');
            console.log('Chạy: node create_admin.js để tạo admin mới');
            await closeDB();
            return;
        }
        
        console.log('\n📋 Danh sách user admin:');
        console.table(adminUsers.map(u => ({
            id: u.id,
            username: u.username,
            email: u.email,
            permission: u.permission,
            password_length: u.password ? u.password.length : 0
        })));
        
        // Hash password mới cho tất cả admin
        const newPassword = 'admin123';
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);
        
        for (const admin of adminUsers) {
            // Kiểm tra xem password đã hash chưa (bcrypt hash có độ dài ~60)
            if (admin.password && admin.password.length < 50) {
                console.log(`\n🔄 Đang hash lại password cho user: ${admin.username} (ID: ${admin.id})`);
                await query(
                    'UPDATE user SET password = ? WHERE id = ?',
                    [hashedPassword, admin.id]
                );
                console.log(`✅ Đã cập nhật password cho ${admin.username}`);
            } else {
                console.log(`\n⏭️  User ${admin.username} đã có password hash, bỏ qua`);
            }
        }
        
        console.log('\n========================================');
        console.log('✅ Hoàn tất!');
        console.log('========================================');
        console.log('Thông tin đăng nhập admin:');
        console.log('Email: admin@example.com (hoặc email của user admin)');
        console.log('Password: admin123');
        console.log('========================================\n');
        
        await closeDB();
        
    } catch (error) {
        console.error('Lỗi:', error);
        await closeDB();
        process.exit(1);
    }
}

fixAdminPassword();

