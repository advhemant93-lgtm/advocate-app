const pool = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    const hashed = await bcrypt.hash(password, 10);
    const r = await pool.query('INSERT INTO users (name,email,password,role) VALUES ($1,$2,$3,$4) RETURNING id,name,email,role', [name,email,hashed,role || 'associate']);
    res.json({ user: r.rows[0] });
  } catch (e) {
    console.error(e);
    res.status(400).json({ error: 'Registration failed' });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const r = await pool.query('SELECT id,password,name,email,role FROM users WHERE email=$1', [email]);
    if (!r.rows[0]) return res.status(401).json({ error: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, r.rows[0].password);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ id: r.rows[0].id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: r.rows[0].id, name: r.rows[0].name, email: r.rows[0].email, role: r.rows[0].role } });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Login error' });
  }
};
