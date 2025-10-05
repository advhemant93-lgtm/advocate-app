import React, { useEffect, useState } from 'react';
import api from '../lib/api';

export default function Clients(){
  const [list, setList] = useState([]);
  const [name, setName] = useState('');
  useEffect(()=>{ fetchList(); },[]);
  async function fetchList(){ const r = await api.get('/clients'); setList(r || []); }
  async function create(){ if(!name) return alert('Name required'); await api.post('/clients', { name }); setName(''); fetchList(); }
  return (
    <div>
      <div className="bg-white p-4 rounded mb-4">
        <h3 className="font-medium mb-2">Add Client</h3>
        <div className="flex gap-2">
          <input value={name} onChange={e=>setName(e.target.value)} className="border px-2 py-1 rounded" placeholder="Client name" />
          <button onClick={create} className="px-3 py-1 bg-blue-600 text-white rounded">Add</button>
        </div>
      </div>
      <div className="bg-white p-4 rounded">
        <h3 className="font-medium mb-2">Clients</h3>
        {list.map(c => (
          <div key={c.id} className="py-2 border-b last:border-b-0">{c.name} • {c.phone || ''}</div>
        ))}
      </div>
    </div>
  )
}
