import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const config = {
            headers: {
              Authorization: `Bearer ${token}`
            }
          };
          const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/users/profile`, config);
          setUser(data.user);
        } catch (error) {
          console.error('Failed to fetch user', error);
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };

    checkUser();
  }, []);

  const login = async (username, password) => {
    const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/auth/login`, { username, password });
    localStorage.setItem('token', data.token);
    setUser({ _id: data._id, username: data.username, email: data.email });
  };

  const register = async (username, email, password) => {
    const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/auth/register`, { username, email, password });
    localStorage.setItem('token', data.token);
    setUser({ _id: data._id, username: data.username, email: data.email });
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
