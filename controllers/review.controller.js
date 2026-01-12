const { Review } = require('../models');

exports.getByProduct = async (req, res) => {
  const [rows] = await Review.getByProduct(req.params.productId);
  res.json(rows);
};

exports.create = async (req, res) => {
  await Review.create(req.body);
  res.json({ message: 'Review created' });
};

exports.delete = async (req, res) => {
  await Review.delete(req.params.id);
  res.json({ message: 'Review deleted' });
};
