const { query } = require('../database');
const Permission = require('./permission');

class User {
  // Lấy tất cả users
  static async findAll() {
    const sql = 'SELECT * FROM user';
    return await query(sql);
  }

  // Lấy user theo ID
  static async findById(id) {
    const sql = 'SELECT * FROM user WHERE id = ?';
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  // Lấy user theo username
  static async findByUsername(username) {
    const sql = 'SELECT * FROM user WHERE username = ?';
    const results = await query(sql, [username]);
    return results[0] || null;
  }

  // Tạo user mới
  static async create(userData) {
    const { id_permission, username, password, fullname, gender, email, phone } = userData;
    // Chuyển đổi id_permission từ string sang integer và validate
    let permissionId = null;
    if (id_permission) {
      const parsedId = parseInt(id_permission);
      if (!isNaN(parsedId)) {
        // Kiểm tra xem permission có tồn tại không
        const permission = await Permission.findById(parsedId);
        permissionId = permission ? parsedId : null;
      }
    }
    const sql = `INSERT INTO user (id_permission, username, password, fullname, gender, email, phone) 
                 VALUES (?, ?, ?, ?, ?, ?, ?)`;
    const result = await query(sql, [permissionId, username, password, fullname, gender, email, phone]);
    return await this.findById(result.insertId);
  }

  // Cập nhật user
  static async update(id, userData) {
    const { id_permission, username, password, fullname, gender, email, phone } = userData;
    // Chuyển đổi id_permission từ string sang integer và validate
    let permissionId = undefined;
    if (id_permission !== undefined) {
      if (id_permission) {
        const parsedId = parseInt(id_permission);
        if (!isNaN(parsedId)) {
          // Kiểm tra xem permission có tồn tại không
          const permission = await Permission.findById(parsedId);
          permissionId = permission ? parsedId : null;
        } else {
          permissionId = null;
        }
      } else {
        permissionId = null;
      }
    }
    const sql = `UPDATE user SET id_permission = ?, username = ?, password = ?, 
                 fullname = ?, gender = ?, email = ?, phone = ? WHERE id = ?`;
    await query(sql, [permissionId, username, password, fullname, gender, email, phone, id]);
    return await this.findById(id);
  }

  // Xóa user
  static async delete(id) {
    const sql = 'DELETE FROM user WHERE id = ?';
    await query(sql, [id]);
    return true;
  }

  // Lấy user với permission
  static async findByIdWithPermission(id) {
    const sql = `SELECT u.*, p.id as permission_id, p.permission 
                FROM user u 
                LEFT JOIN permission p ON u.id_permission = p.id 
                WHERE u.id = ?`;
    const results = await query(sql, [id]);
    if (results[0]) {
      // Format lại để frontend có thể truy cập response.user.id_permission.permission
      return {
        ...results[0],
        id_permission: {
          id: results[0].permission_id,
          permission: results[0].permission
        }
      };
    }
    return null;
  }

  // Lấy tất cả users với permission
  static async findAllWithPermission(conditions = {}) {
    let sql = `SELECT u.*, p.permission 
               FROM user u 
               LEFT JOIN permission p ON u.id_permission = p.id`;
    
    const params = [];
    const whereClauses = [];
    
    if (conditions.id_permission) {
      whereClauses.push('u.id_permission = ?');
      // Chuyển đổi id_permission từ string sang integer
      const permissionId = parseInt(conditions.id_permission) || null;
      params.push(permissionId);
    }
    
    if (whereClauses.length > 0) {
      sql += ' WHERE ' + whereClauses.join(' AND ');
    }
    
    return await query(sql, params);
  }

  // Tìm user theo username hoặc email
  static async findByUsernameOrEmail(usernameOrEmail) {
    const sql = 'SELECT * FROM user WHERE username = ? OR email = ?';
    const results = await query(sql, [usernameOrEmail, usernameOrEmail]);
    return results[0] || null;
  }

  // Đếm số lượng users
  static async count() {
    const sql = 'SELECT COUNT(*) as count FROM user';
    const results = await query(sql);
    return results[0].count;
  }
}

module.exports = User;
