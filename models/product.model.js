const db = require('../config/db');

module.exports = {
  getAll() {
    return db.query(`
      SELECT p.*, c.name AS category, b.name AS brand
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN brands b ON p.brand_id = b.id
    `);
  },

  getById(id) {
    return db.query('SELECT * FROM products WHERE id=?', [id]);
  },

  create(data) {
    return db.query(`
      INSERT INTO products
      (name, price, sale_price, description, image, category_id, brand_id)
      VALUES (?,?,?,?,?,?,?)
    `, [
      data.name,
      data.price,
      data.sale_price,
      data.description,
      data.image,
      data.category_id,
      data.brand_id
    ]);
  },

  update(id, data) {
    return db.query(`
      UPDATE products SET
      name=?, price=?, sale_price=?, description=?, image=?, category_id=?, brand_id=?
      WHERE id=?
    `, [
      data.name,
      data.price,
      data.sale_price,
      data.description,
      data.image,
      data.category_id,
      data.brand_id,
      id
    ]);
  },

  delete(id) {
    return db.query('DELETE FROM products WHERE id=?', [id]);
  }
};
