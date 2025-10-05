const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const clientsRoutes = require('./routes/clients');
const casesRoutes = require('./routes/cases');
const feesRoutes = require('./routes/fees');
const reminders = require('./jobs/reminders');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/auth', authRoutes);
app.use('/clients', clientsRoutes);
app.use('/cases', casesRoutes);
app.use('/fees', feesRoutes);

// health
app.get('/', (req, res) => res.json({ ok: true, env: process.env.NODE_ENV || 'dev' }));

// start background jobs in non-test env
if (process.env.NODE_ENV !== 'test') {
  reminders.start();
}

module.exports = app;
