const { query } = require('../database');

class Permission {
  // Lấy tất cả permissions
  static async findAll() {
    const sql = 'SELECT * FROM permission';
    return await query(sql);
  }

  // Lấy permission theo ID
  static async findById(id) {
    const sql = 'SELECT * FROM permission WHERE id = ?';
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  // Tạo permission mới
  static async create(permissionData) {
    const { permission } = permissionData;
    const sql = 'INSERT INTO permission (permission) VALUES (?)';
    const result = await query(sql, [permission]);
    return await this.findById(result.insertId);
  }

  // Cập nhật permission
  static async update(id, permissionData) {
    const { permission } = permissionData;
    const sql = 'UPDATE permission SET permission = ? WHERE id = ?';
    await query(sql, [permission, id]);
    return await this.findById(id);
  }

  // Xóa permission
  static async delete(id) {
    const sql = 'DELETE FROM permission WHERE id = ?';
    await query(sql, [id]);
    return true;
  }

  // Đếm số lượng permissions
  static async count() {
    const sql = 'SELECT COUNT(*) as count FROM permission';
    const results = await query(sql);
    return results[0].count;
  }
}

module.exports = Permission;
