const { query } = require('../database');

class Product {
  // Lấy tất cả products
  static async findAll() {
    const sql = 'SELECT * FROM product';
    return await query(sql);
  }

  // Lấy product theo ID
  static async findById(id) {
    const sql = 'SELECT * FROM product WHERE id = ?';
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  // Lấy products theo category
  static async findByCategory(id_category) {
    const sql = 'SELECT * FROM product WHERE id_category = ?';
    return await query(sql, [id_category]);
  }

  // Lấy products theo gender
  static async findByGender(gender) {
    const sql = 'SELECT * FROM product WHERE gender = ?';
    return await query(sql, [gender]);
  }

  // Đếm số lượng products
  static async count() {
    const sql = 'SELECT COUNT(*) as total FROM product';
    const results = await query(sql);
    return results[0].total;
  }

  // Tạo product mới
  static async create(productData) {
    const { id_category, name_product, price_product, image, description, gender } = productData;
    // Chuyển đổi id_category từ string sang integer hoặc null
    const categoryId = id_category ? parseInt(id_category) || null : null;
    const sql = `INSERT INTO product (id_category, name_product, price_product, image, description, gender) 
                 VALUES (?, ?, ?, ?, ?, ?)`;
    const result = await query(sql, [categoryId, name_product, price_product, image, description, gender]);
    return await this.findById(result.insertId);
  }

  // Cập nhật product
  static async update(id, productData) {
    const { id_category, name_product, price_product, image, description, gender } = productData;
    // Chuyển đổi id_category từ string sang integer hoặc null
    const categoryId = id_category !== undefined ? (id_category ? parseInt(id_category) || null : null) : undefined;
    const sql = `UPDATE product SET id_category = ?, name_product = ?, price_product = ?, 
                 image = ?, description = ?, gender = ? WHERE id = ?`;
    await query(sql, [categoryId, name_product, price_product, image, description, gender, id]);
    return await this.findById(id);
  }

  // Xóa product
  static async delete(id) {
    const sql = 'DELETE FROM product WHERE id = ?';
    await query(sql, [id]);
    return true;
  }

  // Lấy product với category
  static async findByIdWithCategory(id) {
    const sql = `SELECT p.*, c.category 
                FROM product p 
                LEFT JOIN category c ON p.id_category = c.id 
                WHERE p.id = ?`;
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  // Tìm kiếm products
  static async search(keyword) {
    const sql = `SELECT * FROM product 
                WHERE name_product LIKE ? OR description LIKE ?`;
    const searchTerm = `%${keyword}%`;
    return await query(sql, [searchTerm, searchTerm]);
  }

  // Đếm số lượng products
  static async count() {
    const sql = 'SELECT COUNT(*) as count FROM product';
    const results = await query(sql);
    return results[0].count;
  }
}

module.exports = Product;
