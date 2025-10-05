const cron = require('node-cron');
const pool = require('../config/db');
const notify = require('../services/notify');

const job = cron.schedule('0 8 * * *', async () => { // every day at 08:00 server time
  try {
    const upcoming = await pool.query("SELECT cd.*, c.title, cl.name as client_name FROM court_dates cd JOIN cases c ON c.id = cd.case_id LEFT JOIN clients cl ON cl.id = c.client_id WHERE cd.hearing_date >= now() AND cd.hearing_date < now() + interval '3 days' AND cd.notified = false");
    for (const r of upcoming.rows) {
      const text = `Reminder: Court date for case '${r.title}' on ${new Date(r.hearing_date).toLocaleString('en-IN', {timeZone:'Asia/Kolkata'})}.`;
      // send SMS to office number — configure as needed
      await notify.sendSms(process.env.TWILIO_FROM_NUMBER || '+911234567890', text);
      await pool.query('UPDATE court_dates SET notified = true WHERE id = $1', [r.id]);
    }
  } catch (e) { console.error('Reminder job failed', e); }
}, { scheduled: false });

module.exports = job;
