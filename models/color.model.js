const db = require('../config/db');

module.exports = {
  getAll() {
    return db.query('SELECT * FROM colors');
  },

  create(data) {
    return db.query(
      'INSERT INTO colors (name, code) VALUES (?,?)',
      [data.name, data.code]
    );
  },

  delete(id) {
    return db.query('DELETE FROM colors WHERE id=?', [id]);
  }
};
