const pool = require('../config/db');

exports.list = async (req, res) => {
  const q = await pool.query('SELECT * FROM clients ORDER BY created_at DESC');
  res.json(q.rows);
};

exports.create = async (req, res) => {
  const { name, phone, email, address } = req.body;
  try {
    const r = await pool.query('INSERT INTO clients (name,phone,email,address) VALUES ($1,$2,$3,$4) RETURNING *', [name,phone,email,address]);
    res.json(r.rows[0]);
  } catch (e) { res.status(500).json({ error: 'Create failed' }); }
};

exports.update = async (req, res) => {
  const id = req.params.id;
  const fields = ['name','phone','email','address'];
  const updates = fields.map((f,i) => `${f} = COALESCE($${i+2}, ${f})`).join(',');
  const vals = [id, req.body.name, req.body.phone, req.body.email, req.body.address];
  try {
    const r = await pool.query(`UPDATE clients SET ${updates} WHERE id = $1 RETURNING *`, vals);
    res.json(r.rows[0]);
  } catch (e) { res.status(500).json({ error: 'Update failed' }); }
};

exports.remove = async (req, res) => {
  const id = req.params.id;
  try {
    await pool.query('DELETE FROM clients WHERE id = $1', [id]);
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: 'Delete failed' }); }
};
