import api from './api';

export interface Pratique {
  id: string;
  etudiant_id: string;
  loisir_id: string;
  ordre_loisir?: number;
  loisir_personalise?: string;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string;
  etudiant?: any;
  loisir?: any;
}

export const pratiqueApi = {
  fetchAll: async (): Promise<Pratique[]> => {
    const response = await api.get('/api/v1/pratiques');
    return response.data as Pratique[];
  },

  create: async (data: Partial<Pratique>): Promise<Pratique> => {
    const response = await api.post('/api/v1/pratiques', data);
    return response.data as Pratique;
  },

  update: async (id: string, data: Partial<Pratique>): Promise<Pratique> => {
    const response = await api.put(`/api/v1/pratiques/${id}`, data);
    return response.data as Pratique;
  },

  delete: async (id: string): Promise<string> => {
    await api.delete(`/api/v1/pratiques/${id}`);
    return id;
  }
};
