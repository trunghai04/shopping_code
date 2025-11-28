const { query } = require('../database');

class Payment {
  // Lấy tất cả payments
  static async findAll() {
    const sql = 'SELECT * FROM payment';
    return await query(sql);
  }

  // Lấy payment theo ID
  static async findById(id) {
    const sql = 'SELECT * FROM payment WHERE id = ?';
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  // Tạo payment mới
  static async create(paymentData) {
    const { pay_name } = paymentData;
    const sql = 'INSERT INTO payment (pay_name) VALUES (?)';
    const result = await query(sql, [pay_name]);
    return await this.findById(result.insertId);
  }

  // Cập nhật payment
  static async update(id, paymentData) {
    const { pay_name } = paymentData;
    const sql = 'UPDATE payment SET pay_name = ? WHERE id = ?';
    await query(sql, [pay_name, id]);
    return await this.findById(id);
  }

  // Xóa payment
  static async delete(id) {
    const sql = 'DELETE FROM payment WHERE id = ?';
    await query(sql, [id]);
    return true;
  }
}

module.exports = Payment;
