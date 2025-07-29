import api from './api';

export interface Parentmp {
  id: string;
  nom: string;
  prenom?: string;
  email?: string;
  telephone?: string;
  lien_parente?: string;
  [key: string]: any;
}

export const parentmpApi = {
  fetchAll: async (): Promise<Parentmp[]> => {
    const response = await api.get('/api/v1/parentmps');
    return response.data as Parentmp[];
  },

  create: async (data: Partial<Parentmp>): Promise<Parentmp> => {
    const response = await api.post('/api/v1/parentmps', data);
    return response.data as Parentmp;
  },

  update: async (id: string, data: Partial<Parentmp>): Promise<Parentmp> => {
    const response = await api.put(`/api/v1/parentmps/${id}`, data);
    return response.data as Parentmp;
  },

  delete: async (id: string): Promise<string> => {
    await api.delete(`/api/v1/parentmps/${id}`);
    return id;
  },

  fetchById: async (id: string): Promise<Parentmp> => {
    const response = await api.get(`/api/v1/parentmps/${id}`);
    return response.data as Parentmp;
  },

  fetchByEtudiant: async (etudiantId: string): Promise<Parentmp[]> => {
    const response = await api.get(`/api/v1/etudiants/${etudiantId}/parentmps`);
    return response.data as Parentmp[];
  }
};
