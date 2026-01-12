const { Variant } = require('../models');

module.exports = {
  // 1️⃣ Lấy biến thể theo sản phẩm
  async getByProduct(req, res) {
    try {
      const productId = Number(req.params.productId);

      if (!productId) {
        return res.status(400).json({
          error: 'Invalid productId'
        });
      }

      const [rows] = await Variant.getByProduct(productId);
      res.json(rows);
    } catch (err) {
      console.error('GET VARIANTS ERROR:', err);
      res.status(500).json({
        error: err.message
      });
    }
  },

  // 2️⃣ Tạo biến thể
  async create(req, res) {
    try {
      const { product_id, size_id, color_id, quantity } = req.body;

      if (!product_id || !size_id || !color_id) {
        return res.status(400).json({
          error: 'Missing required fields'
        });
      }

      await Variant.create({
        product_id,
        size_id,
        color_id,
        quantity: quantity ?? 0
      });

      res.json({ message: 'Variant created' });
    } catch (err) {
      console.error('CREATE VARIANT ERROR:', err);
      res.status(500).json({
        error: err.message
      });
    }
  },

  // 3️⃣ Cập nhật số lượng
  async updateQuantity(req, res) {
    try {
      const id = Number(req.params.id);
      const quantity = Number(req.body.quantity);

      if (!id || isNaN(quantity)) {
        return res.status(400).json({
          error: 'Invalid id or quantity'
        });
      }

      await Variant.updateQuantity(id, quantity);
      res.json({ message: 'Variant updated' });
    } catch (err) {
      console.error('UPDATE VARIANT ERROR:', err);
      res.status(500).json({
        error: err.message
      });
    }
  },

  // 4️⃣ Xóa biến thể
  async delete(req, res) {
    try {
      const id = Number(req.params.id);

      if (!id) {
        return res.status(400).json({
          error: 'Invalid variant id'
        });
      }

      await Variant.delete(id);
      res.json({ message: 'Variant deleted' });
    } catch (err) {
      console.error('DELETE VARIANT ERROR:', err);
      res.status(500).json({
        error: err.message
      });
    }
  }
};
