import React, { useEffect, useState } from 'react';
import AuthProvider, { useAuth } from './auth/AuthProvider';
import Login from './auth/Login';
import Clients from './pages/Clients';
import Cases from './pages/Cases';
import Fees from './pages/Fees';

function InnerApp(){
  const { user, logout } = useAuth();
  const [tab, setTab] = useState('clients');
  useEffect(()=>{},[]);
  if(!user) return <Login />;
  return (
    <div className="min-h-screen p-6 bg-gray-50 text-gray-900">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Apex Legal — Manager</h1>
          <div className="space-x-2">
            <button onClick={()=>setTab('clients')} className="px-3 py-1 bg-white rounded">Clients</button>
            <button onClick={()=>setTab('cases')} className="px-3 py-1 bg-white rounded">Cases</button>
            <button onClick={()=>setTab('fees')} className="px-3 py-1 bg-white rounded">Fees</button>
            <button onClick={logout} className="px-3 py-1 bg-red-100 rounded">Logout</button>
          </div>
        </header>
        {tab==='clients' && <Clients />}
        {tab==='cases' && <Cases />}
        {tab==='fees' && <Fees />}
      </div>
    </div>
  )
}

export default function App(){
  return (
    <AuthProvider>
      <InnerApp />
    </AuthProvider>
  )
}
