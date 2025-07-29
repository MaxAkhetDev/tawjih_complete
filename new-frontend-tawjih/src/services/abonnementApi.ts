import api from './api';

// Services pour les abonnements
export const abonnementApi = {
  fetchAll: async () => {
    const response = await api.get('/api/v1/abonnements');
    return response.data;
  },
  
  create: async (data: any) => {
    const response = await api.post('/api/v1/abonnements', data);
    return response.data;
  },
  
  update: async (id: string, data: any) => {
    const response = await api.put(`/api/v1/abonnements/${id}`, data);
    return response.data;
  },
  
  delete: async (id: string) => {
    await api.delete(`/api/v1/abonnements/${id}`);
    return id;
  },
  
  fetchById: async (id: string) => {
    const response = await api.get(`/api/v1/abonnements/${id}`);
    return response.data;
  },
  
  fetchByEtudiant: async (etudiantId: string) => {
    const response = await api.get(`/api/v1/etudiants/${etudiantId}/abonnements`);
    return response.data;
  }
};
