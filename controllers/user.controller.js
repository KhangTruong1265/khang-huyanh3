const { User } = require('../models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

module.exports = {
  // 1️⃣ Lấy danh sách user
  async getAll(req, res) {
    const [rows] = await User.getAll();
    res.json(rows);
  },

  // 2️⃣ Register
async register(req, res) {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Missing fields' });
    }

    const [exist] = await User.findByEmail(email);
    if (exist.length > 0) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const hash = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hash,
      role: role === 'admin' ? 'admin' : 'customer'
    });

    res.json({ message: 'Register success' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
},


  // 3️⃣ Login
  async login(req, res) {
    try {
      const { email, password } = req.body;

      const [rows] = await User.findByEmail(email);
      if (rows.length === 0) {
        return res.status(400).json({ message: 'Email not found' });
      }

      const user = rows[0];
      const ok = await bcrypt.compare(password, user.password);
      if (!ok) {
        return res.status(400).json({ message: 'Wrong password' });
      }

      const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
      );

      res.json({
        message: 'Login success',
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};
