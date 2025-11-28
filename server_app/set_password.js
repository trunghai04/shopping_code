// Script set password cho user cụ thể
const bcrypt = require('bcrypt');
const { connectDB, query, closeDB } = require('./database');

async function setPassword() {
    try {
        await connectDB();
        
        const username = process.argv[2] || 'trunghai';
        const newPassword = process.argv[3] || '123456789';
        
        console.log(`\nĐang set password cho user: ${username}`);
        console.log(`Password mới: ${newPassword}\n`);
        
        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);
        
        // Update password
        const result = await query(
            'UPDATE user SET password = ? WHERE username = ?',
            [hashedPassword, username]
        );
        
        if (result.affectedRows > 0) {
            console.log(`✅ Đã cập nhật password cho user: ${username}`);
            console.log(`\nThông tin đăng nhập:`);
            console.log(`Username/Email: ${username}`);
            console.log(`Password: ${newPassword}`);
        } else {
            console.log(`❌ Không tìm thấy user: ${username}`);
        }
        
        await closeDB();
        
    } catch (error) {
        console.error('Lỗi:', error);
        await closeDB();
        process.exit(1);
    }
}

setPassword();


