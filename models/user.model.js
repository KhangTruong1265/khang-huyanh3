const db = require('../config/db');

module.exports = {
  getAll() {
    return db.execute(`
      SELECT id, name, email, role, created_at
      FROM users
      ORDER BY id DESC
    `);
  },

  findByEmail(email) {
    return db.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
  },

  create(data) {
    return db.execute(
      `INSERT INTO users (name, email, password, role)
       VALUES (?,?,?,?)`,
      [
        data.name,
        data.email,
        data.password,
        data.role || 'customer'
      ]
    );
  }
};
