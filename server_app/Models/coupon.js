const { query } = require('../database');

class Coupon {
  // Lấy tất cả coupons
  static async findAll() {
    const sql = 'SELECT * FROM coupon';
    return await query(sql);
  }

  // Lấy coupon theo ID
  static async findById(id) {
    const sql = 'SELECT * FROM coupon WHERE id = ?';
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  // Lấy coupon theo code
  static async findByCode(code) {
    const sql = 'SELECT * FROM coupon WHERE code = ?';
    const results = await query(sql, [code]);
    return results[0] || null;
  }

  // Tạo coupon mới
  static async create(couponData) {
    const { code, count, promotion, description } = couponData;
    const sql = `INSERT INTO coupon (code, count, promotion, description) 
                 VALUES (?, ?, ?, ?)`;
    const result = await query(sql, [code, count, promotion, description]);
    return await this.findById(result.insertId);
  }

  // Cập nhật coupon
  static async update(id, couponData) {
    const { code, count, promotion, description } = couponData;
    const sql = `UPDATE coupon SET code = ?, count = ?, promotion = ?, description = ? WHERE id = ?`;
    await query(sql, [code, count, promotion, description, id]);
    return await this.findById(id);
  }

  // Xóa coupon
  static async delete(id) {
    const sql = 'DELETE FROM coupon WHERE id = ?';
    await query(sql, [id]);
    return true;
  }

  // Giảm số lượng coupon
  static async decreaseCount(id) {
    const sql = 'UPDATE coupon SET count = count - 1 WHERE id = ? AND count > 0';
    await query(sql, [id]);
    return await this.findById(id);
  }

  // Đếm số lượng coupons
  static async count() {
    const sql = 'SELECT COUNT(*) as count FROM coupon';
    const results = await query(sql);
    return results[0].count;
  }
}

module.exports = Coupon;
