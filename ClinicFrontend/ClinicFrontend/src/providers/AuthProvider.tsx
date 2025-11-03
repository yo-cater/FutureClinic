import React, { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/api';

type User = { id: string; email: string; fullName?: string; roles?: string[] } | null;

const AuthContext = createContext<{
  user: User;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, fullName: string) => Promise<void>;
  logout: () => void;
}>({ user: null, login: async () => {}, register: async () => {}, logout: () => {} });

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // optional: decode token to get user id/email, or call /users/me
      const parts = token.split('.');
      try {
        const payload = JSON.parse(atob(parts[1]));
        setUser({ id: payload.sub, email: payload.email, roles: payload.role ? [payload.role] : undefined });
      } catch {
        setUser(null);
      }
    }
  }, []);

  const login = async (email: string, password: string) => {
    const res = await api.post('/auth/login', { email, password });
    const token = res.data.token;
    localStorage.setItem('token', token);
    const payload = JSON.parse(atob(token.split('.')[1]));
    setUser({ id: payload.sub, email: payload.email, roles: payload.role ? [payload.role] : undefined });
  };

  const register = async (email: string, password: string, fullName: string) => {
    await api.post('/auth/register', { email, password, fullName });
    // after register, auto-login
    await login(email, password);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
