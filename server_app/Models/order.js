const { query } = require('../database');

class Order {
  // Lấy tất cả orders
  static async findAll() {
    const sql = 'SELECT * FROM `order` ORDER BY created_at DESC';
    return await query(sql);
  }

  // Lấy order theo ID
  static async findById(id) {
    const sql = 'SELECT * FROM `order` WHERE id = ?';
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  // Lấy orders theo user
  static async findByUser(id_user) {
    const sql = 'SELECT * FROM `order` WHERE id_user = ? ORDER BY created_at DESC';
    return await query(sql, [id_user]);
  }

  // Lấy orders theo status
  static async findByStatus(status) {
    const sql = 'SELECT * FROM `order` WHERE status = ? ORDER BY created_at DESC';
    return await query(sql, [status]);
  }

  // Tạo order mới
  static async create(orderData) {
    const { id_user, id_payment, id_note, address, total, status, pay, feeship, id_coupon, create_time } = orderData;
    // Chuyển đổi các foreign keys từ string sang integer hoặc null
    const userId = id_user ? parseInt(id_user) || null : null;
    const paymentId = id_payment ? parseInt(id_payment) || null : null;
    const noteId = id_note ? parseInt(id_note) || null : null;
    const couponId = id_coupon ? parseInt(id_coupon) || null : null;
    const sql = `INSERT INTO \`order\` (id_user, id_payment, id_note, address, total, status, pay, feeship, id_coupon, create_time) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    const result = await query(sql, [userId, paymentId, noteId, address, total, status || 'pending', pay || false, feeship || 0, couponId, create_time]);
    return await this.findById(result.insertId);
  }

  // Cập nhật order
  static async update(id, orderData) {
    const { id_user, id_payment, id_note, address, total, status, pay, feeship, id_coupon, create_time } = orderData;
    // Chuyển đổi các foreign keys từ string sang integer hoặc null
    const userId = id_user !== undefined ? (id_user ? parseInt(id_user) || null : null) : undefined;
    const paymentId = id_payment !== undefined ? (id_payment ? parseInt(id_payment) || null : null) : undefined;
    const noteId = id_note !== undefined ? (id_note ? parseInt(id_note) || null : null) : undefined;
    const couponId = id_coupon !== undefined ? (id_coupon ? parseInt(id_coupon) || null : null) : undefined;
    const sql = `UPDATE \`order\` SET id_user = ?, id_payment = ?, id_note = ?, address = ?, 
                 total = ?, status = ?, pay = ?, feeship = ?, id_coupon = ?, create_time = ? WHERE id = ?`;
    await query(sql, [userId, paymentId, noteId, address, total, status, pay, feeship, couponId, create_time, id]);
    return await this.findById(id);
  }

  // Cập nhật status
  static async updateStatus(id, status) {
    const sql = 'UPDATE `order` SET status = ? WHERE id = ?';
    await query(sql, [status, id]);
    return await this.findById(id);
  }

  // Xóa order
  static async delete(id) {
    const sql = 'DELETE FROM `order` WHERE id = ?';
    await query(sql, [id]);
    return true;
  }

  // Lấy order với thông tin chi tiết
  static async findByIdWithDetails(id) {
    const sql = `SELECT o.*, u.fullname as user_name, u.email, u.phone, 
                p.pay_name, n.fullname as note_name, n.phone as note_phone,
                c.code as coupon_code, c.promotion as coupon_promotion
                FROM \`order\` o
                LEFT JOIN user u ON o.id_user = u.id
                LEFT JOIN payment p ON o.id_payment = p.id
                LEFT JOIN note n ON o.id_note = n.id
                LEFT JOIN coupon c ON o.id_coupon = c.id
                WHERE o.id = ?`;
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  // Lấy tất cả orders với thông tin chi tiết
  static async findAllWithDetails(conditions = {}) {
    let sql = `SELECT o.*, u.fullname as user_name, u.email, u.phone, 
               p.pay_name, n.fullname as note_name, n.phone as note_phone,
               c.code as coupon_code, c.promotion as coupon_promotion
               FROM \`order\` o
               LEFT JOIN user u ON o.id_user = u.id
               LEFT JOIN payment p ON o.id_payment = p.id
               LEFT JOIN note n ON o.id_note = n.id
               LEFT JOIN coupon c ON o.id_coupon = c.id`;
    
    const params = [];
    const whereClauses = [];
    
    if (conditions.status) {
      whereClauses.push('o.status = ?');
      params.push(conditions.status);
    }
    
    if (whereClauses.length > 0) {
      sql += ' WHERE ' + whereClauses.join(' AND ');
    }
    
    sql += ' ORDER BY o.created_at DESC';
    
    return await query(sql, params);
  }

  // Đếm số lượng orders
  static async count(conditions = {}) {
    let sql = 'SELECT COUNT(*) as count FROM `order`';
    const params = [];
    const whereClauses = [];
    
    if (conditions.status) {
      whereClauses.push('status = ?');
      params.push(conditions.status);
    }
    
    if (whereClauses.length > 0) {
      sql += ' WHERE ' + whereClauses.join(' AND ');
    }
    
    const results = await query(sql, params);
    return results[0].count;
  }
}

module.exports = Order;
