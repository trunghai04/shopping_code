const mysql = require('mysql2/promise');

// Cấu hình kết nối MySQL
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'Dangtrunghai2402@',
  database: process.env.DB_NAME || 'cnpm_shopping',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
};

// Tạo connection pool
let pool = null;

// Hàm kết nối database
const connectDB = async () => {
  try {
    // Tạo pool connection
    pool = mysql.createPool(dbConfig);

    // Test connection
    const connection = await pool.getConnection();
    console.log('✅ MySQL Connected successfully!');
    console.log(`📊 Database: ${dbConfig.database}`);
    console.log(`🔗 Host: ${dbConfig.host}`);
    
    connection.release();
    
    return pool;
  } catch (error) {
    console.error(`❌ Error connecting to MySQL: ${error.message}`);
    process.exit(1);
  }
};

// Hàm lấy pool connection
const getPool = () => {
  if (!pool) {
    throw new Error('Database not connected. Call connectDB() first.');
  }
  return pool;
};

// Helper function để chuyển đổi ID từ string sang integer
const sanitizeId = (id) => {
  if (id === null || id === undefined) return null;
  if (typeof id === 'number') return id;
  if (typeof id === 'string') {
    const parsed = parseInt(id);
    return isNaN(parsed) ? null : parsed;
  }
  return null;
};

// Hàm thực thi query
const query = async (sql, params = []) => {
  try {
    // Chuyển đổi undefined thành null và sanitize IDs cho MySQL
    const sanitizedParams = params.map(param => {
      if (param === undefined) return null;
      // Nếu là số hoặc string có thể parse thành số, giữ nguyên (MySQL sẽ tự xử lý)
      return param;
    });
    const [results] = await pool.execute(sql, sanitizedParams);
    return results;
  } catch (error) {
    console.error('Query error:', error.message);
    throw error;
  }
};

// Hàm đóng kết nối
const closeDB = async () => {
  if (pool) {
    await pool.end();
    console.log('MySQL connection closed');
  }
};

// Xử lý khi ứng dụng tắt
process.on('SIGINT', async () => {
  await closeDB();
  process.exit(0);
});

module.exports = {
  connectDB,
  getPool,
  query,
  closeDB
};
