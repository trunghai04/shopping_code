const { query } = require('../database');

class Cart {
  // Lấy tất cả carts
  static async findAll() {
    const sql = 'SELECT * FROM cart';
    return await query(sql);
  }

  // Lấy cart theo ID
  static async findById(id) {
    const sql = 'SELECT * FROM cart WHERE id = ?';
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  // Lấy carts theo user
  static async findByUser(id_user) {
    const sql = 'SELECT * FROM cart WHERE id_user = ?';
    return await query(sql, [id_user]);
  }

  // Tạo cart mới
  static async create(cartData) {
    const { id_user, id_product, name_product, price_product, count, image, size } = cartData;
    // Chuyển đổi các foreign keys từ string sang integer
    const userId = id_user ? parseInt(id_user) || null : null;
    const productId = id_product ? parseInt(id_product) || null : null;
    const sql = `INSERT INTO cart (id_user, id_product, name_product, price_product, count, image, size) 
                 VALUES (?, ?, ?, ?, ?, ?, ?)`;
    const result = await query(sql, [userId, productId, name_product, price_product, count, image, size]);
    return await this.findById(result.insertId);
  }

  // Cập nhật cart
  static async update(id, cartData) {
    const { id_user, id_product, name_product, price_product, count, image, size } = cartData;
    const sql = `UPDATE cart SET id_user = ?, id_product = ?, name_product = ?, 
                 price_product = ?, count = ?, image = ?, size = ? WHERE id = ?`;
    await query(sql, [id_user, id_product, name_product, price_product, count, image, size, id]);
    return await this.findById(id);
  }

  // Xóa cart
  static async delete(id) {
    const sql = 'DELETE FROM cart WHERE id = ?';
    await query(sql, [id]);
    return true;
  }

  // Xóa tất cả carts của một user
  static async deleteByUser(id_user) {
    const sql = 'DELETE FROM cart WHERE id_user = ?';
    await query(sql, [id_user]);
    return true;
  }
}

module.exports = Cart;
