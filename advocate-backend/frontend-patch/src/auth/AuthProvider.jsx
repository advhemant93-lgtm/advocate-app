import React, { createContext, useContext, useEffect, useState } from 'react';
import api from '../lib/api';

const AuthContext = createContext();

export function useAuth(){ return useContext(AuthContext); }

export default function AuthProvider({ children }){
  const [user, setUser] = useState(()=>{
    try{ return JSON.parse(localStorage.getItem('adv_user')); }catch(e){return null}
  });
  useEffect(()=>{
    if(user) localStorage.setItem('adv_user', JSON.stringify(user));
    else localStorage.removeItem('adv_user');
  }, [user]);

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password }, false);
    if(res?.token){
      localStorage.setItem('adv_token', res.token);
      setUser(res.user);
      return { ok: true };
    }
    return { ok: false, error: res?.error };
  };
  const logout = () => { localStorage.removeItem('adv_token'); setUser(null); };
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
