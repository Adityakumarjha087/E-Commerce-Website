import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { API_ENDPOINTS } from '../config';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

const TIMEOUT = 20000;

const setToken = (token) => {
  if (token) {
    localStorage.setItem('token', token);
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
  }
};

const messageFor = (err, fallback) => {
  if (!err.response) return 'The sign-in service is not responding right now. Please try again in a minute.';
  const { message, errors } = err.response.data ?? {};
  return message || errors?.[0]?.msg || fallback;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem('token')));

  // Restore the session without holding up the shop.
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    setToken(token);
    axios
      .get(API_ENDPOINTS.AUTH.USER, { timeout: TIMEOUT })
      .then(({ data }) => setCurrentUser(data))
      .catch((err) => {
        // Only a rejected token is discarded; an unreachable server is not.
        if (err.response?.status === 401) setToken(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const authenticate = async (url, body, fallback) => {
    try {
      const { data } = await axios.post(url, body, { timeout: TIMEOUT });
      setToken(data.token);
      const user = await axios.get(API_ENDPOINTS.AUTH.USER, { timeout: TIMEOUT });
      setCurrentUser(user.data);
      return { success: true };
    } catch (err) {
      return { success: false, error: messageFor(err, fallback) };
    }
  };

  const value = {
    currentUser,
    loading,
    register: (userData) => authenticate(API_ENDPOINTS.AUTH.REGISTER, userData, 'Registration failed'),
    login: (credentials) => authenticate(API_ENDPOINTS.AUTH.LOGIN, credentials, 'Login failed'),
    logout: () => {
      setToken(null);
      setCurrentUser(null);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
