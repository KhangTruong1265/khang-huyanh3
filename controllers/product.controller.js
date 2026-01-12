const { Product } = require('../models');

exports.getAll = async (req, res) => {
  const [rows] = await Product.getAll();
  res.json(rows);
};

exports.getById = async (req, res) => {
  const [rows] = await Product.getById(req.params.id);
  res.json(rows[0] || null);
};

exports.create = async (req, res) => {
  await Product.create(req.body);
  res.json({ message: 'Product created' });
};

exports.update = async (req, res) => {
  await Product.update(req.params.id, req.body);
  res.json({ message: 'Product updated' });
};

exports.delete = async (req, res) => {
  await Product.delete(req.params.id);
  res.json({ message: 'Product deleted' });
};
