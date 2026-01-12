const { Size } = require('../models');

exports.getAll = async (req, res) => {
  const [rows] = await Size.getAll();
  res.json(rows);
};

exports.create = async (req, res) => {
  await Size.create(req.body.name);
  res.json({ message: 'Size created' });
};

exports.delete = async (req, res) => {
  await Size.delete(req.params.id);
  res.json({ message: 'Size deleted' });
};
