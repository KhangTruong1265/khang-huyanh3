const { Brand } = require('../models');

exports.getAll = async (req, res) => {
  const [rows] = await Brand.getAll();
  res.json(rows);
};

exports.getById = async (req, res) => {
  const [rows] = await Brand.getById(req.params.id);
  res.json(rows[0] || null);
};

exports.create = async (req, res) => {
  await Brand.create(req.body);
  res.json({ message: 'Brand created' });
};

exports.update = async (req, res) => {
  await Brand.update(req.params.id, req.body);
  res.json({ message: 'Brand updated' });
};

exports.delete = async (req, res) => {
  await Brand.delete(req.params.id);
  res.json({ message: 'Brand deleted' });
};
