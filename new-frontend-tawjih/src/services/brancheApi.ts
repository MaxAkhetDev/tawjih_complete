import api from './api';

export interface Branche {
  id: string;
  nom_ar: string;
  nom_fr: string;
  description_fr: string;
  description_ar: string;
  niveau: string;
  domaine_ar: string;
  domaine_fr: string;
  specialite_ar: string;
  specialite_fr: string;
  created_at?: string;
  updated_at?: string;
}

export const brancheApi = {
  fetchAll: async (): Promise<Branche[]> => {
    const response = await api.get('/api/v1/branches');
    return response.data as Branche[];
  },

  fetchById: async (id: string): Promise<Branche> => {
    const response = await api.get<Branche>(`/api/v1/branches/${id}`);
    return response.data as Branche;
  },

  create: async (data: Omit<Branche, 'id' | 'created_at' | 'updated_at'>): Promise<Branche> => {
    const response = await api.post<Branche>('/api/v1/branches', data);
    return response.data as Branche;
  },

  update: async (id: string, data: Omit<Branche, 'id' | 'created_at' | 'updated_at'>): Promise<Branche> => {
    const response = await api.put<Branche>(`/api/v1/branches/${id}`, data);
    return response.data as Branche;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/api/v1/branches/${id}`);
  },

  // Les méthodes fetchByType et fetchByNiveau ne sont pas supportées par le contrôleur Laravel fourni
};
