const db = require('../config/db');

module.exports = {
  // Lấy tất cả thương hiệu
  getAll() {
    return db.query('SELECT * FROM brands ORDER BY id DESC');
  },

  // Lấy 1 thương hiệu theo id
  getById(id) {
    return db.query('SELECT * FROM brands WHERE id = ?', [id]);
  },

  // Thêm thương hiệu
  create(data) {
    return db.query(
      'INSERT INTO brands (name) VALUES (?)',
      [data.name]
    );
  },

  // Cập nhật thương hiệu
  update(id, data) {
    return db.query(
      'UPDATE brands SET name = ? WHERE id = ?',
      [
        data.name,
        id
      ]
    );
  },

  // Xóa thương hiệu
  delete(id) {
    return db.query(
      'DELETE FROM brands WHERE id = ?',
      [id]
    );
  }
};
