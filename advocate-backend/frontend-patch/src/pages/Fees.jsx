import React, { useEffect, useState } from 'react';
import api from '../lib/api';

function downloadBlob(blob, filename){
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

export default function Fees(){
  const [clients, setClients] = useState([]);
  const [fees, setFees] = useState([]);
  const [form, setForm] = useState({ client_id:'', amount:'', title:'Consultation' });
  useEffect(()=>{ fetch(); },[]);
  async function fetch(){ setClients(await api.get('/clients')||[]); setFees(await api.get('/fees')||[]);} 
  async function submit(e){
    e.preventDefault();
    if(!form.client_id || !form.amount) return alert('Client and amount required');
    const r = await api.post('/fees', form);
    setForm({ client_id:'', amount:'', title:'Consultation' });
    fetch();
  }
  async function download(id){
    const token = localStorage.getItem('adv_token');
    const res = await fetch((process.env.REACT_APP_API_BASE || 'http://localhost:4000') + `/fees/${id}/receipt`, { headers: { Authorization: `Bearer ${token}` } });
    const blob = await res.blob();
    downloadBlob(blob, `receipt-${id}.pdf`);
  }
  return (
    <div>
      <div className="bg-white p-4 rounded mb-4">
        <h3 className="font-medium mb-2">Record Payment</h3>
        <form onSubmit={submit} className="grid grid-cols-4 gap-2 items-end">
          <div>
            <label className="text-sm">Client</label>
            <select className="w-full border px-2 py-1 rounded" value={form.client_id} onChange={e=>setForm(f=>({...f, client_id:e.target.value}))}>
              <option value="">Select client</option>
              {clients.map(c=> <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm">Amount</label>
            <input className="w-full border px-2 py-1 rounded" value={form.amount} onChange={e=>setForm(f=>({...f, amount:e.target.value}))} />
          </div>
          <div>
            <label className="text-sm">Title</label>
            <input className="w-full border px-2 py-1 rounded" value={form.title} onChange={e=>setForm(f=>({...f, title:e.target.value}))} />
          </div>
          <div>
            <button className="px-3 py-1 bg-blue-600 text-white rounded">Save</button>
          </div>
        </form>
      </div>

      <div className="bg-white p-4 rounded">
        <h3 className="font-medium mb-2">All Payments</h3>
        {fees.map(f=> (
          <div key={f.id} className="py-2 border-b last:border-b-0 flex justify-between items-center">
            <div>{f.title} — {f.client_name} • ₹ {f.amount}</div>
            <div><button onClick={()=>download(f.id)} className="px-2 py-1 bg-gray-100 rounded">Download Receipt</button></div>
          </div>
        ))}
      </div>
    </div>
  )
}
