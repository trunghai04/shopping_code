const { query } = require('../database');

class Comment {
  // Lấy tất cả comments
  static async findAll() {
    const sql = 'SELECT * FROM comment ORDER BY created_at DESC';
    return await query(sql);
  }

  // Lấy comment theo ID
  static async findById(id) {
    const sql = 'SELECT * FROM comment WHERE id = ?';
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  // Lấy comments theo product
  static async findByProduct(id_product) {
    const sql = 'SELECT * FROM comment WHERE id_product = ? ORDER BY created_at DESC';
    return await query(sql, [id_product]);
  }

  // Lấy comments theo user
  static async findByUser(id_user) {
    const sql = 'SELECT * FROM comment WHERE id_user = ? ORDER BY created_at DESC';
    return await query(sql, [id_user]);
  }

  // Tạo comment mới
  static async create(commentData) {
    const { id_product, id_user, content, star } = commentData;
    // Chuyển đổi các foreign keys từ string sang integer
    const productId = id_product ? parseInt(id_product) || null : null;
    const userId = id_user ? parseInt(id_user) || null : null;
    const sql = `INSERT INTO comment (id_product, id_user, content, star) 
                 VALUES (?, ?, ?, ?)`;
    const result = await query(sql, [productId, userId, content, star || 0]);
    return await this.findById(result.insertId);
  }

  // Cập nhật comment
  static async update(id, commentData) {
    const { id_product, id_user, content, star } = commentData;
    const sql = `UPDATE comment SET id_product = ?, id_user = ?, content = ?, star = ? WHERE id = ?`;
    await query(sql, [id_product, id_user, content, star, id]);
    return await this.findById(id);
  }

  // Xóa comment
  static async delete(id) {
    const sql = 'DELETE FROM comment WHERE id = ?';
    await query(sql, [id]);
    return true;
  }

  // Lấy comment với thông tin user
  static async findByIdWithUser(id) {
    const sql = `SELECT c.*, u.fullname as user_name, u.username 
                FROM comment c 
                LEFT JOIN user u ON c.id_user = u.id 
                WHERE c.id = ?`;
    const results = await query(sql, [id]);
    return results[0] || null;
  }
}

module.exports = Comment;
