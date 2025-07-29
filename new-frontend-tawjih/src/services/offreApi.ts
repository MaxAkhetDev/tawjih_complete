import api from './api';

// Services pour les offres
export const offreApi = {
  fetchAll: async () => {
    const response = await api.get('/api/v1/offres');
    return response.data;
  },
  
  create: async (data: any) => {
    const response = await api.post('/api/v1/offres', data);
    return response.data;
  },
  
  update: async (id: string, data: any) => {
    const response = await api.put(`/api/v1/offres/${id}`, data);
    return response.data;
  },
  
  delete: async (id: string) => {
    await api.delete(`/api/v1/offres/${id}`);
    return id;
  },
  
  fetchById: async (id: string) => {
    const response = await api.get(`/api/v1/offres/${id}`);
    return response.data;
  }
};
