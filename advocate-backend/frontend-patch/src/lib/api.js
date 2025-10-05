/** Minimal API helper for the frontend. Saves/reads token from localStorage and returns parsed JSON. */
const BASE = process.env.REACT_APP_API_BASE || (window.__API_BASE__ || 'http://localhost:4000');

async function request(path, opts={}){
  const headers = opts.headers || {};
  if(opts.json !== false) headers['Content-Type'] = 'application/json';
  const token = localStorage.getItem('adv_token');
  if(token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(BASE + path, { ...opts, headers });
  const txt = await res.text();
  try{ return JSON.parse(txt); }catch(e){ return txt; }
}

export default {
  get: (p) => request(p, { method: 'GET' }),
  post: (p, body, json=true) => request(p, { method: 'POST', body: json? JSON.stringify(body): body }),
  put: (p, body) => request(p, { method: 'PUT', body: JSON.stringify(body) }),
  del: (p) => request(p, { method: 'DELETE' })
};
