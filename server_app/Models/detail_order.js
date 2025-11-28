const { query } = require('../database');

class DetailOrder {
  // Lấy tất cả detail orders
  static async findAll() {
    const sql = 'SELECT * FROM detail_order';
    return await query(sql);
  }

  // Lấy detail order theo ID
  static async findById(id) {
    const sql = 'SELECT * FROM detail_order WHERE id = ?';
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  // Lấy detail orders theo order ID
  static async findByOrderId(id_order) {
    const sql = 'SELECT * FROM detail_order WHERE id_order = ?';
    return await query(sql, [id_order]);
  }

  // Tạo detail order mới
  static async create(detailOrderData) {
    const { id_order, id_product, name_product, price_product, count, size } = detailOrderData;
    // Chuyển đổi các foreign keys từ string sang integer
    const orderId = id_order ? parseInt(id_order) || null : null;
    const productId = id_product ? parseInt(id_product) || null : null;
    const sql = `INSERT INTO detail_order (id_order, id_product, name_product, price_product, count, size) 
                 VALUES (?, ?, ?, ?, ?, ?)`;
    const result = await query(sql, [orderId, productId, name_product, price_product, count, size]);
    return await this.findById(result.insertId);
  }

  // Tạo nhiều detail orders cùng lúc
  static async createMany(detailOrders) {
    if (!detailOrders || detailOrders.length === 0) return [];
    
    const sql = `INSERT INTO detail_order (id_order, id_product, name_product, price_product, count, size) 
                 VALUES ?`;
    const values = detailOrders.map(item => [
      item.id_order,
      item.id_product,
      item.name_product,
      item.price_product,
      item.count,
      item.size
    ]);
    
    await query(sql, [values]);
    return await this.findByOrderId(detailOrders[0].id_order);
  }

  // Cập nhật detail order
  static async update(id, detailOrderData) {
    const { id_order, id_product, name_product, price_product, count, size } = detailOrderData;
    const sql = `UPDATE detail_order SET id_order = ?, id_product = ?, name_product = ?, 
                 price_product = ?, count = ?, size = ? WHERE id = ?`;
    await query(sql, [id_order, id_product, name_product, price_product, count, size, id]);
    return await this.findById(id);
  }

  // Xóa detail order
  static async delete(id) {
    const sql = 'DELETE FROM detail_order WHERE id = ?';
    await query(sql, [id]);
    return true;
  }

  // Xóa tất cả detail orders của một order
  static async deleteByOrderId(id_order) {
    const sql = 'DELETE FROM detail_order WHERE id_order = ?';
    await query(sql, [id_order]);
    return true;
  }
}

module.exports = DetailOrder;
