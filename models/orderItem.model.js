const db = require('../config/db');

module.exports = {
  create(data) {
    return db.query(`
      INSERT INTO order_items
      (order_id, product_variant_id, price, quantity)
      VALUES (?,?,?,?)
    `, [
      data.order_id,
      data.product_variant_id,
      data.price,
      data.quantity
    ]);
  },

  getByOrder(orderId) {
    return db.query(`
      SELECT oi.*, p.name
      FROM order_items oi
      JOIN product_variants pv ON oi.product_variant_id = pv.id
      JOIN products p ON pv.product_id = p.id
      WHERE oi.order_id = ?
    `, [orderId]);
  }
};
