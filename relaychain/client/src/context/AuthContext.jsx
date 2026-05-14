import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { cacheUser } from '../utils/indexedDB';

const AuthContext = createContext(null);

const API = axios.create({ baseURL: '/api' });

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('rc_token'));
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Attach token to all requests
  useEffect(() => {
    const id = API.interceptors.request.use((cfg) => {
      if (token) cfg.headers.Authorization = `Bearer ${token}`;
      return cfg;
    });
    return () => API.interceptors.request.eject(id);
  }, [token]);

  // Verify token on mount
  useEffect(() => {
    const verify = async () => {
      if (!token) { setLoading(false); return; }
      try {
        const res = await API.get('/auth/me');
        setUser(res.data.user);
        setIsAuthenticated(true);
        await cacheUser({ ...res.data.user, _id: res.data.user._id });
      } catch {
        // Token invalid — clear it
        localStorage.removeItem('rc_token');
        setToken(null);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };
    verify();
  }, [token]);

  const login = useCallback(async (email, password) => {
    const res = await API.post('/auth/login', { email, password });
    const { token: newToken, user: newUser } = res.data;
    localStorage.setItem('rc_token', newToken);
    setToken(newToken);
    setUser(newUser);
    setIsAuthenticated(true);
    await cacheUser({ ...newUser, _id: newUser._id });
    return newUser;
  }, []);

  const register = useCallback(async (data) => {
    const res = await API.post('/auth/register', data);
    const { token: newToken, user: newUser } = res.data;
    localStorage.setItem('rc_token', newToken);
    setToken(newToken);
    setUser(newUser);
    setIsAuthenticated(true);
    await cacheUser({ ...newUser, _id: newUser._id });
    return newUser;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('rc_token');
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated, loading, login, logout, register, API }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export { API };
