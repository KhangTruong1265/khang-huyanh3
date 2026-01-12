const { Color } = require('../models');

exports.getAll = async (req, res) => {
  const [rows] = await Color.getAll();
  res.json(rows);
};

exports.create = async (req, res) => {
  await Color.create(req.body);
  res.json({ message: 'Color created' });
};

exports.delete = async (req, res) => {
  await Color.delete(req.params.id);
  res.json({ message: 'Color deleted' });
};
