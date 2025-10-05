import React, { useEffect, useState } from 'react';
import api from '../lib/api';
export default function Cases(){
  const [list, setList] = useState([]);
  const [title, setTitle] = useState('');
  useEffect(()=>{ fetchList(); },[]);
  async function fetchList(){ const r = await api.get('/cases'); setList(r || []); }
  async function create(){ if(!title) return alert('Title required'); await api.post('/cases', { title }); setTitle(''); fetchList(); }
  return (
    <div>
      <div className="bg-white p-4 rounded mb-4">
        <h3 className="font-medium mb-2">Add Case</h3>
        <div className="flex gap-2">
          <input value={title} onChange={e=>setTitle(e.target.value)} className="border px-2 py-1 rounded" placeholder="Case title" />
          <button onClick={create} className="px-3 py-1 bg-blue-600 text-white rounded">Add</button>
        </div>
      </div>
      <div className="bg-white p-4 rounded">
        <h3 className="font-medium mb-2">Cases</h3>
        {list.map(c => (
          <div key={c.id} className="py-2 border-b last:border-b-0">{c.title} • {c.client_name || '—'}</div>
        ))}
      </div>
    </div>
  )
}
