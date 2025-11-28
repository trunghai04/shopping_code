const { query } = require('../database');

class Favorite {
  // Lấy tất cả favorites
  static async findAll() {
    const sql = 'SELECT * FROM favorite';
    return await query(sql);
  }

  // Lấy favorite theo ID
  static async findById(id) {
    const sql = 'SELECT * FROM favorite WHERE id = ?';
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  // Lấy favorites theo user
  static async findByUser(id_user) {
    const sql = 'SELECT * FROM favorite WHERE id_user = ?';
    return await query(sql, [id_user]);
  }

  // Kiểm tra favorite đã tồn tại
  static async exists(id_user, id_product) {
    const sql = 'SELECT * FROM favorite WHERE id_user = ? AND id_product = ?';
    const results = await query(sql, [id_user, id_product]);
    return results[0] || null;
  }

  // Tạo favorite mới
  static async create(favoriteData) {
    const { id_user, id_product } = favoriteData;
    // Chuyển đổi các foreign keys từ string sang integer
    const userId = id_user ? parseInt(id_user) || null : null;
    const productId = id_product ? parseInt(id_product) || null : null;
    
    // Kiểm tra xem đã tồn tại chưa
    const existing = await this.exists(userId, productId);
    if (existing) {
      return existing;
    }
    
    const sql = 'INSERT INTO favorite (id_user, id_product) VALUES (?, ?)';
    const result = await query(sql, [userId, productId]);
    return await this.findById(result.insertId);
  }

  // Xóa favorite
  static async delete(id) {
    const sql = 'DELETE FROM favorite WHERE id = ?';
    await query(sql, [id]);
    return true;
  }

  // Xóa favorite theo user và product
  static async deleteByUserAndProduct(id_user, id_product) {
    const sql = 'DELETE FROM favorite WHERE id_user = ? AND id_product = ?';
    await query(sql, [id_user, id_product]);
    return true;
  }
}

module.exports = Favorite;
