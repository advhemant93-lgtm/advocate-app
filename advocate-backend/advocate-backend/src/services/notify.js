const twilio = require('twilio');
let client = null;
if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
  client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
}

exports.sendSms = async (to, body) => {
  if (!client) return console.log('SMS (dev):', to, body);
  return client.messages.create({ to, from: process.env.TWILIO_FROM_NUMBER, body });
};
