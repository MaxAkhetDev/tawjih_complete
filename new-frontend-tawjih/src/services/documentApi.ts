 
import api from './api';

// Services pour les documents
export const documentApi = {
  fetchAll: async () => {
    const response = await api.get('/api/v1/fichiers');
    return response.data;
  },

  create: async (data: any) => {
    const response = await api.post('/api/v1/fichiers', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  update: async (id: string, data: any) => {
    const response = await api.put(`/api/v1/fichiers/${id}`, data);
    return response.data;
  },

  delete: async (id: string) => {
    await api.delete(`/api/v1/fichiers/${id}`);
    return id;
  },

  fetchById: async (id: string) => {
    const response = await api.get(`/api/v1/fichiers/${id}`);
    return response.data;
  },

  fetchByEtudiant: async (etudiantId: string) => {
    const response = await api.get(`/api/v1/fichiers/by-etudiant/${etudiantId}`);
    return response.data;
  },

  fetchByConseiller: async (conseillerId: string) => {
    const response = await api.get(`/api/v1/fichiers/by-conseiller/${conseillerId}`);
    return response.data;
  },

  fetchAllByStudents: async () => {
    const response = await api.get('/api/v1/fichiers/grouped-by-students');
    return response.data;
  },

  validate: async (id: string, data: { status: 'validated' | 'rejected'; validated_by: number; validation_comment?: string }) => {
    const response = await api.put(`/api/v1/fichiers/validate/${id}`, data);
    return response.data;
  },

  download: async (id: string) => {
    const response = await api.get(`/api/v1/fichiers/${id}/download`, {
      responseType: 'blob'
    });
    return response;
  },
};
