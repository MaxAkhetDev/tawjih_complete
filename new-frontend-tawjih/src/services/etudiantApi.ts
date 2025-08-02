import api from './api';

// Services pour les étudiants
export const etudiantApi = {
  fetchAll: async () => {
    const response = await api.get('/api/v1/etudiants');
    return response.data;
  },
  
  create: async (data: any) => {
    const response = await api.post('/api/v1/etudiants', data);
    return response.data;
  },
  
  update: async (id: string, data: any) => {
    const response = await api.put(`/api/v1/etudiants/${id}`, data);
    return response.data;
  },
  
  delete: async (id: string) => {
    await api.delete(`/api/v1/etudiants/${id}`);
    return id;
  },
  
  fetchById: async (id: string) => {
    const response = await api.get(`/api/v1/etudiants/${id}`);
    return response.data;
  },

  fetchByUserId: async (id: string) => {
    const response = await api.get(`/api/v1/user/etudiants/${id}`);
    return response.data;
  }
};
