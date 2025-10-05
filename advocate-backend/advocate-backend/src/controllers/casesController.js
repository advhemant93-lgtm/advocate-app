const pool = require('../config/db');

exports.list = async (req, res) => {
  const q = await pool.query('SELECT cases.*, clients.name as client_name FROM cases LEFT JOIN clients ON clients.id = cases.client_id ORDER BY cases.created_at DESC');
  res.json(q.rows);
};

exports.create = async (req, res) => {
  const { client_id, title, type, stage, notes } = req.body;
  try {
    const r = await pool.query('INSERT INTO cases (client_id,title,type,stage,notes) VALUES ($1,$2,$3,$4,$5) RETURNING *', [client_id,title,type,stage,notes]);
    res.json(r.rows[0]);
  } catch (e) { res.status(500).json({ error: 'Create failed' }); }
};

exports.update = async (req, res) => {
  const id = req.params.id;
  const { title, type, stage, notes } = req.body;
  try {
    const r = await pool.query('UPDATE cases SET title=$1,type=$2,stage=$3,notes=$4 WHERE id=$5 RETURNING *', [title,type,stage,notes,id]);
    res.json(r.rows[0]);
  } catch (e) { res.status(500).json({ error: 'Update failed' }); }
};

exports.remove = async (req, res) => {
  const id = req.params.id;
  try {
    await pool.query('DELETE FROM cases WHERE id=$1', [id]);
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: 'Delete failed' }); }
};
