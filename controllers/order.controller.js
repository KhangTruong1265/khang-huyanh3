const db = require('../config/db');
const { Order } = require('../models');

exports.create = async (req, res) => {
  const { user_id, total, items } = req.body;
  const conn = await db.getConnection();

  try {
    await conn.beginTransaction();

    const [order] = await conn.query(
      'INSERT INTO orders (user_id, total) VALUES (?,?)',
      [user_id, total]
    );

    for (const item of items) {
      // Sử dụng product_id hoặc product_variant_id
      const productRefId = item.product_variant_id || item.product_id;
      
      await conn.query(
        'INSERT INTO order_items (order_id, product_variant_id, price, quantity) VALUES (?,?,?,?)',
        [order.insertId, productRefId, item.price, item.quantity]
      );

      // Cập nhật kho hàng
      await conn.query(
        'UPDATE product_variants SET quantity = quantity - ? WHERE id = ?',
        [item.quantity, productRefId]
      );
    }

    await conn.commit();
    res.json({ message: 'Đơn hàng đã được tạo thành công', order_id: order.insertId });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ error: err.message });
  } finally {
    conn.release();
  }
};

exports.getByUser = async (req, res) => {
  const [rows] = await Order.getByUser(req.params.userId);
  res.json(rows);
};

exports.updateStatus = async (req, res) => {
  await Order.updateStatus(req.params.id, req.body.status);
  res.json({ message: 'Order status updated' });
};
