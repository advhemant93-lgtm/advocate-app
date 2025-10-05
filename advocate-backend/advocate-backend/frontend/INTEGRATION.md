# Frontend Integration Notes (React)

1) Auth flow
- Add login form that POSTs to /auth/login and stores returned JWT in localStorage as 'adv_token'.
- For API calls include header: { Authorization: `Bearer ${token}` }.

2) Receipts download
- After creating fee, call GET /fees/:id/receipt with Authorization header and download the PDF (fetch blob and createObjectURL).

3) S3 direct uploads (optional)
- Recommended flow: backend provides signed upload URL (you can add endpoint `/uploads/signed`), then frontend PUTs file to that URL and notifies backend with the key.

4) Example snippet to download receipt:

```js
async function downloadReceipt(id, token){
  const r = await fetch(`/fees/${id}/receipt`, { headers: { Authorization: `Bearer ${token}` } });
  const blob = await r.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = `receipt-${id}.pdf`; a.click();
}
```

5) Update the existing App.jsx: add login page, store token and pass to API helper. Use fetch wrapper to add Authorization header.
