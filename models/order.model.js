const db = require('../config/db');

module.exports = {
  create(userId, total) {
    return db.query(
      'INSERT INTO orders (user_id, total) VALUES (?,?)',
      [userId, total]
    );
  },

  getById(id) {
    return db.query('SELECT * FROM orders WHERE id=?', [id]);
  },

  getByUser(userId) {
    return db.query(
      'SELECT * FROM orders WHERE user_id=? ORDER BY created_at DESC',
      [userId]
    );
  },

  updateStatus(id, status) {
    return db.query(
      'UPDATE orders SET status=? WHERE id=?',
      [status, id]
    );
  }
};
