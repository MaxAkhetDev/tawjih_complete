import api from './api';

// Services pour les documents
export const documentApi = {
  fetchAll: async () => {
    const response = await api.get('/api/v1/documents');
    return response.data;
  },
  
  create: async (data: any) => {
    const response = await api.post('/api/v1/documents', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
  
  update: async (id: string, data: any) => {
    const response = await api.put(`/api/v1/documents/${id}`, data);
    return response.data;
  },
  
  delete: async (id: string) => {
    await api.delete(`/api/v1/documents/${id}`);
    return id;
  },
  
  fetchById: async (id: string) => {
    const response = await api.get(`/api/v1/documents/${id}`);
    return response.data;
  },
  
  fetchByEtudiant: async (etudiantId: string) => {
    const response = await api.get(`/api/v1/etudiants/${etudiantId}/documents`);
    return response.data;
  },
  
  download: async (id: string) => {
    const response = await api.get(`/api/v1/documents/${id}/download`, {
      responseType: 'blob'
    });
    return response;
  }
};
