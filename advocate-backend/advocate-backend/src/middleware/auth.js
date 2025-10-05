const jwt = require('jsonwebtoken');
const pool = require('../config/db');

const authMiddleware = async (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: 'No token' });
  const token = auth.split(' ')[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    // basic fetch user
    const r = await pool.query('SELECT id, name, email, role FROM users WHERE id = $1', [payload.id]);
    if (!r.rows[0]) return res.status(401).json({ error: 'Invalid user' });
    req.user = r.rows[0];
    next();
  } catch (e) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

const requireRole = (role) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
  if (req.user.role !== role && req.user.role !== 'partner') return res.status(403).json({ error: 'Forbidden' });
  next();
};

module.exports = { authMiddleware, requireRole };
