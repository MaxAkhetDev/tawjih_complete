import api from './api';

export interface Ville {
  id: string;
  nom: string;
  region?: string;
  code_postal?: string;
  created_at?: string;
  updated_at?: string;
}

export const villeApi = {
  fetchAll: async (): Promise<Ville[]> => {
    const response = await api.get('/api/v1/villes');
    return (response as any).data as Ville[];
  },

  fetchById: async (id: string): Promise<Ville> => {
    const response = await api.get(`/api/v1/villes/${id}`);
    return (response as any).data as Ville;
  },

  create: async (data: Partial<Ville>): Promise<Ville> => {
    const response = await api.post('/api/v1/villes', data);
    return (response as any).data as Ville;
  },

  update: async (id: string, data: Partial<Ville>): Promise<Ville> => {
    const response = await api.put(`/api/v1/villes/${id}`, data);
    return (response as any).data as Ville;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/api/v1/villes/${id}`);
  },

  fetchByRegion: async (region: string): Promise<Ville[]> => {
    const response = await api.get(`/api/v1/villes/region/${region}`);
    return (response as any).data as Ville[];
  }
};
