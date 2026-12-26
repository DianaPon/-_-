import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (login, password) => {
    const { data } = await api.get('/users');
    const found = data.find(
      (u) => u.login === login && u.password === password
    );
    if (!found) {
      throw new Error('Неверный логин или пароль');
    }
    setUser(found);
    localStorage.setItem('user', JSON.stringify(found));
    return found;
  };

  const register = async (login, email, password) => {
    const { data } = await api.get('/users');
    const exists = data.find((u) => u.login === login || u.email === email);
    if (exists) {
      throw new Error('Пользователь с таким логином или email уже существует');
    }
    const newUser = {
      login,
      email,
      password,
      role: 'user',
      createdAt: new Date().toISOString(),
    };
    const { data: created } = await api.post('/users', newUser);
    return created;
  };

  const updateProfile = async (id, updates) => {
    const { data } = await api.patch(`/users/${id}`, updates);
    setUser(data);
    localStorage.setItem('user', JSON.stringify(data));
    return data;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, updateProfile, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);