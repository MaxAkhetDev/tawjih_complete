import axios from 'axios';
import { store } from '../store';
import { clearAuthState } from '../mes-composants/Slices/authSlice';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const state = store.getState();
    const token = state.auth.token;
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Clear auth state on unauthorized
      store.dispatch(clearAuthState());
      
      // Redirect to login
      window.location.href = '/auth-login';
    }
    return Promise.reject(error);
  }
);

export default api;
