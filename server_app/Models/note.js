const { query } = require('../database');

class Note {
  // Lấy tất cả notes
  static async findAll() {
    const sql = 'SELECT * FROM note';
    return await query(sql);
  }

  // Lấy note theo ID
  static async findById(id) {
    const sql = 'SELECT * FROM note WHERE id = ?';
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  // Tạo note mới
  static async create(noteData) {
    const { fullname, phone } = noteData;
    const sql = 'INSERT INTO note (fullname, phone) VALUES (?, ?)';
    const result = await query(sql, [fullname, phone]);
    return await this.findById(result.insertId);
  }

  // Cập nhật note
  static async update(id, noteData) {
    const { fullname, phone } = noteData;
    const sql = 'UPDATE note SET fullname = ?, phone = ? WHERE id = ?';
    await query(sql, [fullname, phone, id]);
    return await this.findById(id);
  }

  // Xóa note
  static async delete(id) {
    const sql = 'DELETE FROM note WHERE id = ?';
    await query(sql, [id]);
    return true;
  }
}

module.exports = Note;
