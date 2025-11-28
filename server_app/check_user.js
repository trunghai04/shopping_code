// Script kiểm tra user trong database
const { connectDB, query, closeDB } = require('./database');

async function checkUser() {
    try {
        await connectDB();
        
        // Tìm user có username là "trunghai"
        const [users] = await query("SELECT * FROM user WHERE username = ?", ['trunghai']);
        
        if (users.length === 0) {
            console.log('❌ Không tìm thấy user với username "trunghai"');
            console.log('\nDanh sách tất cả users trong database:');
            const [allUsers] = await query("SELECT id, username, email, fullname FROM user");
            if (allUsers.length === 0) {
                console.log('Database không có user nào!');
            } else {
                console.table(allUsers);
            }
        } else {
            console.log('\n✅ Tìm thấy user:');
            console.table(users);
            console.log('\nThông tin chi tiết:');
            users.forEach(user => {
                console.log(`ID: ${user.id}`);
                console.log(`Username: ${user.username}`);
                console.log(`Email: ${user.email}`);
                console.log(`Fullname: ${user.fullname}`);
                console.log(`Gender: ${user.gender || 'N/A'}`);
                console.log(`Phone: ${user.phone || 'N/A'}`);
                console.log('---');
            });
        }
        
        await closeDB();
        
    } catch (error) {
        console.error('Lỗi:', error);
        await closeDB();
        process.exit(1);
    }
}

checkUser();


