import api from './api';

// Services pour les assignations
export const assignationApi = {
  fetchAll: async () => {
    const response = await api.get('/api/v1/assignations');
    return response.data;
  },
  
  create: async (data: any) => {
    const response = await api.post('/api/v1/assignations', data);
    return response.data;
  },
  
  update: async (id: string, data: any) => {
    const response = await api.put(`/api/v1/assignations/${id}`, data);
    return response.data;
  },
  
  delete: async (id: string) => {
    await api.delete(`/api/v1/assignations/${id}`);
    return id;
  },
  
  fetchById: async (id: string) => {
    const response = await api.get(`/api/v1/assignations/${id}`);
    return response.data;
  },
  
  fetchActiveByEtudiant: async (etudiantId: string) => {
    const response = await api.get(`/api/v1/assignations/active/${etudiantId}`);
    return response.data;
  }
};
