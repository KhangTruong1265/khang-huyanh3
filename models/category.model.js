const db = require('../config/db');

module.exports = {
  // Lấy tất cả danh mục
  getAll() {
    return db.query('SELECT * FROM categories ORDER BY id DESC');
  },

  // Lấy 1 danh mục theo id
  getById(id) {
    return db.query('SELECT * FROM categories WHERE id = ?', [id]);
  },

  // Thêm danh mục
  create(data) {
    return db.query(
      'INSERT INTO categories (name, slug) VALUES (?, ?)',
      [
        data.name,
        data.slug
      ]
    );
  },

  // Cập nhật danh mục
  update(id, data) {
    return db.query(
      'UPDATE categories SET name = ?, slug = ? WHERE id = ?',
      [
        data.name,
        data.slug,
        id
      ]
    );
  },

  // Xóa danh mục
  delete(id) {
    return db.query(
      'DELETE FROM categories WHERE id = ?',
      [id]
    );
  }
};
