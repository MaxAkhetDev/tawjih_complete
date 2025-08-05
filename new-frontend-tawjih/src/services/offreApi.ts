import api from './api';


export interface Offre {
  id: string;
  titre: string;
  prix: number;
  fonctionnalites: string[];
  description: string;
  user_id: string;
  duree?: number | null;
  duree_unite?: string | null;
  date_debut?: string | null;
  is_active?: boolean | null;
  created_at?: string;
  updated_at?: string;
}

export const offreApi = {
  fetchAll: async (): Promise<Offre[]> => {
    const response = await api.get('/api/v1/offres');
    return response.data as Offre[];
  },

  create: async (data: Omit<Offre, 'id' | 'created_at' | 'updated_at'>): Promise<Offre> => {
    const response = await api.post('/api/v1/offres', data);
    return response.data as Offre;
  },

  update: async (id: string, data: Omit<Offre, 'id' | 'created_at' | 'updated_at'>): Promise<Offre> => {
    const response = await api.put(`/api/v1/offres/${id}`, data);
    return response.data as Offre;
  },

  delete: async (id: string): Promise<string> => {
    await api.delete(`/api/v1/offres/${id}`);
    return id;
  },

  fetchById: async (id: string): Promise<Offre> => {
    const response = await api.get(`/api/v1/offres/${id}`);
    return response.data as Offre;
  }
};
