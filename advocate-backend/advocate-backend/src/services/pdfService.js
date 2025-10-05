const puppeteer = require('puppeteer');
exports.generateReceipt = async (fee) => {
  const html = `
    <html><body style="font-family: Arial, sans-serif; padding:20px;">
      <h2>Apex Legal — Receipt</h2>
      <div><strong>Receipt ID:</strong> ${fee.id}</div>
      <div><strong>Date:</strong> ${new Date(fee.created_at || Date.now()).toLocaleString('en-IN', {timeZone:'Asia/Kolkata'})}</div>
      <div><strong>Client:</strong> ${fee.client_name || ''}</div>
      <div><strong>Title:</strong> ${fee.title || 'Fee'}</div>
      <div><strong>Amount:</strong> ₹ ${fee.amount}</div>
      <div style="margin-top:12px"><em>Thank you for your payment.</em></div>
    </body></html>`;
  const browser = await puppeteer.launch({ args: ['--no-sandbox','--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle0' });
  const pdf = await page.pdf({ format: 'A4', printBackground: true });
  await browser.close();
  return pdf;
};
