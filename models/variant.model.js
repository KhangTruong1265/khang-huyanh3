const db = require('../config/db');

module.exports = {
  getByProduct(productId) {
    return db.execute(
      `SELECT 
        pv.id,
        pv.product_id,
        pv.size_id,
        s.name AS size_name,
        pv.color_id,
        c.name AS color_name,
        pv.quantity
      FROM product_variants pv
      INNER JOIN sizes s ON pv.size_id = s.id
      INNER JOIN colors c ON pv.color_id = c.id
      WHERE pv.product_id = ?`,
      [productId]
    );
  },

  create(data) {
    return db.execute(
      `INSERT INTO product_variants
       (product_id, size_id, color_id, quantity)
       VALUES (?,?,?,?)`,
      [
        data.product_id,
        data.size_id,
        data.color_id,
        data.quantity
      ]
    );
  },

  updateQuantity(id, quantity) {
    return db.execute(
      `UPDATE product_variants SET quantity = ? WHERE id = ?`,
      [quantity, id]
    );
  },

  delete(id) {
    return db.execute(
      `DELETE FROM product_variants WHERE id = ?`,
      [id]
    );
  }
};
