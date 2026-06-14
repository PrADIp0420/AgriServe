import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('agriserve_user');
    const token = localStorage.getItem('agriserve_token');
    if (savedUser && token) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem('agriserve_user');
        localStorage.removeItem('agriserve_token');
      }
    }
    setLoading(false);
  }, []);

  const login = async (phone, password) => {
    // Clear any stale data first
    localStorage.removeItem('agriserve_token');
    localStorage.removeItem('agriserve_user');

    const { data } = await api.post('/auth/login', { phone, password });

    if (!data.token || !data.user) throw new Error('Invalid server response');

    localStorage.setItem('agriserve_token', data.token);
    localStorage.setItem('agriserve_user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  const register = async (name, phone, password, role, location) => {
    localStorage.removeItem('agriserve_token');
    localStorage.removeItem('agriserve_user');

    const { data } = await api.post('/auth/register', {
      name: name.trim(),
      phone: phone.trim(),
      password,
      role: role || 'farmer',
      location: location || 'Kopargaon, Maharashtra',
    });

    if (!data.token || !data.user) throw new Error('Invalid server response');

    localStorage.setItem('agriserve_token', data.token);
    localStorage.setItem('agriserve_user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem('agriserve_token');
    localStorage.removeItem('agriserve_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
