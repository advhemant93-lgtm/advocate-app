const pool = require('../config/db');
const pdfService = require('../services/pdfService');
const stringify = require('csv-stringify').stringify;

exports.list = async (req, res) => {
  const q = await pool.query('SELECT fees.*, clients.name as client_name FROM fees LEFT JOIN clients ON clients.id = fees.client_id ORDER BY fees.created_at DESC');
  res.json(q.rows);
};

exports.create = async (req, res) => {
  const { client_id, case_id, amount, title, note } = req.body;
  try {
    const r = await pool.query('INSERT INTO fees (client_id,case_id,amount,title,note) VALUES ($1,$2,$3,$4,$5) RETURNING *', [client_id,case_id,amount,title,note]);
    // increment case fees_paid
    if (case_id) await pool.query('UPDATE cases SET fees_paid = COALESCE(fees_paid,0) + $1 WHERE id = $2', [amount, case_id]);
    res.json(r.rows[0]);
  } catch (e) { console.error(e); res.status(500).json({ error: 'Create failed' }); }
};

exports.receipt = async (req, res) => {
  const id = req.params.id;
  try {
    const q = await pool.query('SELECT fees.*, clients.name as client_name FROM fees LEFT JOIN clients ON clients.id = fees.client_id WHERE fees.id = $1', [id]);
    if (!q.rows[0]) return res.status(404).json({ error: 'Not found' });
    const pdfBuffer = await pdfService.generateReceipt(q.rows[0]);
    res.setHeader('Content-Type','application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=receipt-${id}.pdf`);
    res.send(pdfBuffer);
  } catch (e) { console.error(e); res.status(500).json({ error: 'Receipt failed' }); }
};

exports.exportCsv = async (req, res) => {
  const from = req.query.from;
  const to = req.query.to;
  const q = await pool.query('SELECT fees.*, clients.name as client_name FROM fees LEFT JOIN clients ON clients.id = fees.client_id WHERE ($1::timestamptz IS NULL OR fees.created_at >= $1) AND ($2::timestamptz IS NULL OR fees.created_at <= $2) ORDER BY fees.created_at DESC', [from || null, to || null]);
  const rows = q.rows || [];
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition','attachment; filename=fees-export.csv');
  stringify(rows, { header: true }, (err, out) => {
    if (err) return res.status(500).json({ error: 'CSV failed' });
    res.send(out);
  });
};
