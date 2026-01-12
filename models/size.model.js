const db = require('../config/db');

module.exports = {
  getAll() {
    return db.query('SELECT * FROM sizes');
  },
  create(name) {
    return db.query('INSERT INTO sizes (name) VALUES (?)', [name]);
  },
  delete(id) {
    return db.query('DELETE FROM sizes WHERE id=?', [id]);
  }
};
