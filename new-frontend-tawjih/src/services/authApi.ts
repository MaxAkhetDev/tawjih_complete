import api from './api';

// Services d'authentification
export const authApi = {
  login: async (credentials: { email: string; password: string }) => {
    const response = await api.post('/api/v1/login', credentials);
    return response.data;
  },
  
  register: async (userData: any) => {
    const response = await api.post('/api/v1/register', userData);
    return response.data;
  },
  
  logout: async () => {
    const response = await api.post('/api/v1/logout');
    return response.data;
  },
  
  getMe: async () => {
    const response = await api.get('/api/v1/user');
    return response.data;
  },
  
  checkAuth: async () => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) throw new Error('No token');
      
      const response = await api.get('/api/v1/user');
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};
