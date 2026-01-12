const { Category } = require('../models');

exports.getAll = async (req, res) => {
  const [rows] = await Category.getAll();
  res.json(rows);
};

exports.getById = async (req, res) => {
  const [rows] = await Category.getById(req.params.id);
  res.json(rows[0] || null);
};

exports.create = async (req, res) => {
  await Category.create(req.body);
  res.json({ message: 'Category created' });
};

exports.update = async (req, res) => {
  await Category.update(req.params.id, req.body);
  res.json({ message: 'Category updated' });
};

exports.delete = async (req, res) => {
  await Category.delete(req.params.id);
  res.json({ message: 'Category deleted' });
};
