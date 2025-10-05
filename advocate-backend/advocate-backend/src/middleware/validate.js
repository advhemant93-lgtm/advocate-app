const validate = (schema) => (req, res, next) => {
  // very small validator: ensures required fields exist
  const body = req.body || {};
  const missing = [];
  if (schema.required) {
    for (const f of schema.required) if (!(f in body)) missing.push(f);
  }
  if (missing.length) return res.status(400).json({ error: 'Missing fields', fields: missing });
  next();
};

module.exports = validate;
