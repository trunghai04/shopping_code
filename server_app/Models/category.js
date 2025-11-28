const { query } = require('../database');

class Category {
  // Lấy tất cả categories
  static async findAll() {
    const sql = 'SELECT * FROM category';
    return await query(sql);
  }

  // Lấy category theo ID
  static async findById(id) {
    const sql = 'SELECT * FROM category WHERE id = ?';
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  // Lấy categories với products theo gender (từ bảng product)
  static async findByGender(gender) {
    const sql = `SELECT DISTINCT c.* 
                FROM category c 
                INNER JOIN product p ON c.id = p.id_category 
                WHERE p.gender = ?`;
    return await query(sql, [gender]);
  }

  // Tạo category mới
  static async create(categoryData) {
    const { category } = categoryData;
    const sql = 'INSERT INTO category (category) VALUES (?)';
    const result = await query(sql, [category]);
    return await this.findById(result.insertId);
  }

  // Cập nhật category
  static async update(id, categoryData) {
    const { category } = categoryData;
    const sql = 'UPDATE category SET category = ? WHERE id = ?';
    await query(sql, [category, id]);
    return await this.findById(id);
  }

  // Xóa category
  static async delete(id) {
    const sql = 'DELETE FROM category WHERE id = ?';
    await query(sql, [id]);
    return true;
  }

  // Lấy categories theo gender (thông qua products)
  static async findByGender(gender) {
    const sql = `SELECT DISTINCT c.* 
                FROM category c 
                INNER JOIN product p ON c.id = p.id_category 
                WHERE p.gender = ?`;
    return await query(sql, [gender]);
  }

  // Tìm category theo tên
  static async findByCategoryName(categoryName) {
    const sql = 'SELECT * FROM category WHERE category = ?';
    const results = await query(sql, [categoryName]);
    return results[0] || null;
  }

  // Đếm số lượng categories
  static async count() {
    const sql = 'SELECT COUNT(*) as count FROM category';
    const results = await query(sql);
    return results[0].count;
  }
}

module.exports = Category;
