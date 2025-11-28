const { query } = require('../database');

class Delivery {
  // Lấy tất cả deliveries
  static async findAll() {
    const sql = 'SELECT * FROM delivery';
    return await query(sql);
  }

  // Lấy delivery theo ID
  static async findById(id) {
    const sql = 'SELECT * FROM delivery WHERE id = ?';
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  // Tạo delivery mới
  static async create(deliveryData) {
    const { id_delivery, from_location, to_location, distance, duration, price } = deliveryData;
    const sql = `INSERT INTO delivery (id_delivery, from_location, to_location, distance, duration, price) 
                 VALUES (?, ?, ?, ?, ?, ?)`;
    const result = await query(sql, [id_delivery, from_location, to_location, distance, duration, price]);
    return await this.findById(result.insertId);
  }

  // Cập nhật delivery
  static async update(id, deliveryData) {
    const { id_delivery, from_location, to_location, distance, duration, price } = deliveryData;
    const sql = `UPDATE delivery SET id_delivery = ?, from_location = ?, to_location = ?, 
                 distance = ?, duration = ?, price = ? WHERE id = ?`;
    await query(sql, [id_delivery, from_location, to_location, distance, duration, price, id]);
    return await this.findById(id);
  }

  // Xóa delivery
  static async delete(id) {
    const sql = 'DELETE FROM delivery WHERE id = ?';
    await query(sql, [id]);
    return true;
  }

  // Tìm delivery theo id_delivery
  static async findByDeliveryId(id_delivery) {
    const sql = 'SELECT * FROM delivery WHERE id_delivery = ?';
    const results = await query(sql, [id_delivery]);
    return results[0] || null;
  }
}

module.exports = Delivery;
