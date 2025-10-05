import React, { useState } from 'react';
import { useAuth } from './AuthProvider';

export default function Login(){
  const { login } = useAuth();
  const [email, setEmail] = useState('partner@example.com');
  const [password, setPassword] = useState('pass123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const onSubmit = async (e) => {
    e.preventDefault(); setLoading(true); setError(null);
    const r = await login(email, password);
    setLoading(false);
    if(!r.ok) setError(r.error || 'Login failed');
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={onSubmit} className="bg-white p-6 rounded shadow w-96">
        <h2 className="text-lg font-semibold mb-4">Sign in</h2>
        {error && <div className="text-red-600 mb-2">{error}</div>}
        <label className="block mb-2 text-sm">Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} className="w-full border px-2 py-1 mb-3 rounded" />
        <label className="block mb-2 text-sm">Password</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full border px-2 py-1 mb-4 rounded" />
        <div className="flex justify-end">
          <button className="px-3 py-1 bg-blue-600 text-white rounded" disabled={loading}>{loading? 'Signing...': 'Sign in'}</button>
        </div>
      </form>
    </div>
  )
}
