const db = require('../config/db');

module.exports = {
  getByProduct(productId) {
    return db.query(`
      SELECT r.*, u.name AS user
      FROM reviews r
      JOIN users u ON r.user_id = u.id
      WHERE r.product_id = ?
      ORDER BY r.created_at DESC
    `, [productId]);
  },

  create(data) {
    return db.query(`
      INSERT INTO reviews
      (product_id, user_id, rating, comment)
      VALUES (?,?,?,?)
    `, [
      data.product_id,
      data.user_id,
      data.rating,
      data.comment
    ]);
  },

  delete(id) {
    return db.query('DELETE FROM reviews WHERE id=?', [id]);
  }
};
