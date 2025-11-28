const { query } = require('../database');

class Sale {
  // Lấy tất cả sales
  static async findAll() {
    const sql = 'SELECT * FROM sale';
    return await query(sql);
  }

  // Lấy sale theo ID
  static async findById(id) {
    const sql = 'SELECT * FROM sale WHERE id = ?';
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  // Lấy sales theo product
  static async findByProduct(id_product) {
    const sql = 'SELECT * FROM sale WHERE id_product = ?';
    return await query(sql, [id_product]);
  }

  // Lấy sale theo product và status
  static async findByProductAndStatus(id_product, status) {
    const sql = 'SELECT * FROM sale WHERE id_product = ? AND status = ?';
    const results = await query(sql, [id_product, status]);
    return results[0] || null;
  }

  // Đếm số lượng sales
  static async count() {
    const sql = 'SELECT COUNT(*) as total FROM sale';
    const results = await query(sql);
    return results[0].total;
  }

  // Lấy sale với thông tin product
  static async findByIdWithProduct(id) {
    const sql = `SELECT s.*, p.name_product, p.price_product, p.image, p.description 
                FROM sale s 
                LEFT JOIN product p ON s.id_product = p.id 
                WHERE s.id = ?`;
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  // Lấy tất cả sales với thông tin product
  static async findAllWithProduct() {
    const sql = `SELECT s.*, p.name_product, p.price_product, p.image, p.description 
                FROM sale s 
                LEFT JOIN product p ON s.id_product = p.id`;
    return await query(sql);
  }

  // Lấy sales active với thông tin product
  static async findActiveWithProduct() {
    const sql = `SELECT s.*, p.name_product, p.price_product, p.image, p.description 
                FROM sale s 
                LEFT JOIN product p ON s.id_product = p.id
                WHERE s.status = TRUE 
                AND (s.start IS NULL OR s.start <= NOW()) 
                AND (s.end IS NULL OR s.end >= NOW())`;
    return await query(sql);
  }

  // Lấy sales đang active
  static async findActive() {
    const sql = `SELECT * FROM sale 
                 WHERE status = TRUE 
                 AND (start IS NULL OR start <= NOW()) 
                 AND (end IS NULL OR end >= NOW())`;
    return await query(sql);
  }

  // Tạo sale mới
  static async create(saleData) {
    const { id_product, promotion, description, status, start, end } = saleData;
    // Chuyển đổi id_product từ string sang integer hoặc null
    const productId = id_product ? parseInt(id_product) || null : null;
    const sql = `INSERT INTO sale (id_product, promotion, description, status, start, end) 
                 VALUES (?, ?, ?, ?, ?, ?)`;
    const result = await query(sql, [productId, promotion, description, status !== undefined ? status : true, start, end]);
    return await this.findById(result.insertId);
  }

  // Cập nhật sale
  static async update(id, saleData) {
    const { id_product, promotion, description, status, start, end } = saleData;
    // Chuyển đổi id_product từ string sang integer hoặc null
    const productId = id_product !== undefined ? (id_product ? parseInt(id_product) || null : null) : undefined;
    const sql = `UPDATE sale SET id_product = ?, promotion = ?, description = ?, 
                 status = ?, start = ?, end = ? WHERE id = ?`;
    await query(sql, [productId, promotion, description, status, start, end, id]);
    return await this.findById(id);
  }

  // Xóa sale
  static async delete(id) {
    const sql = 'DELETE FROM sale WHERE id = ?';
    await query(sql, [id]);
    return true;
  }

  // Lấy sale với product info
  static async findWithProduct(conditions = {}) {
    let sql = `SELECT s.*, p.name_product, p.price_product, p.image, p.description as product_description
               FROM sale s 
               LEFT JOIN product p ON s.id_product = p.id`;
    
    const params = [];
    const whereClauses = [];
    
    if (conditions.status !== undefined) {
      whereClauses.push('s.status = ?');
      params.push(conditions.status);
    }
    
    if (conditions.id_product) {
      whereClauses.push('s.id_product = ?');
      params.push(conditions.id_product);
    }
    
    if (whereClauses.length > 0) {
      sql += ' WHERE ' + whereClauses.join(' AND ');
    }
    
    return await query(sql, params);
  }

  // Đếm số lượng sales
  static async count() {
    const sql = 'SELECT COUNT(*) as count FROM sale';
    const results = await query(sql);
    return results[0].count;
  }
}

module.exports = Sale;
