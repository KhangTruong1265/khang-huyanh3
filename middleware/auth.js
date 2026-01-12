const jwt = require('jsonwebtoken');
const SECRET = 'utehy_secret_truong dai hóc su pham ky thuat';

module.exports = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) return res.sendStatus(401);

  try {
    const data = jwt.verify(token, SECRET);
    req.user = data;
    next();
  } catch {
    res.sendStatus(403);
  }
};
