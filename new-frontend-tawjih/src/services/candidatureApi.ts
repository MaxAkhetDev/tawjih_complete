import api from './api';

// Services pour les candidatures
export const candidatureApi = {
  fetchAll: async () => {
    const response = await api.get('/api/v1/candidatures');
    return response.data;
  },
  
  create: async (data: any) => {
    const response = await api.post('/api/v1/candidatures', data);
    return response.data;
  },
  
  update: async (id: string, data: any) => {
    const response = await api.put(`/api/v1/candidatures/${id}`, data);
    return response.data;
  },
  
  delete: async (id: string) => {
    await api.delete(`/api/v1/candidatures/${id}`);
    return id;
  },
  
  fetchById: async (id: string) => {
    const response = await api.get(`/api/v1/candidatures/${id}`);
    return response.data;
  },
  
  fetchByEtudiant: async (etudiantId: string) => {
    const response = await api.get(`/api/v1/etudiants/${etudiantId}/candidatures`);
    return response.data;
  }
};
