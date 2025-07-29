import api from './api';

export interface Loisir {
  id: string;
  etudiantId: string;
  nom: string;
  type: string;
  niveau: string;
  duree: string;
  description: string;
}

export const pratiqueApi = {
  fetchAll: async (): Promise<Loisir[]> => {
    const response = await api.get('/api/v1/loisirs');
    return response.data as Loisir[];
  },

  create: async (data: Partial<Loisir>): Promise<Loisir> => {
    const response = await api.post('/api/v1/loisirs', data);
    return response.data as Loisir;
  },

  update: async (id: string, data: Partial<Loisir>): Promise<Loisir> => {
    const response = await api.put(`/api/v1/loisirs/${id}`, data);
    return response.data as Loisir;
  },

  delete: async (id: string): Promise<string> => {
    await api.delete(`/api/v1/loisirs/${id}`);
    return id;
  }
};
