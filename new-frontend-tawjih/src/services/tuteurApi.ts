import api from './api';

export interface Tuteur {
  id: string;
  nom: string;
  prenom?: string;
  email?: string;
  telephone?: string;
  lien_parente?: string;
  [key: string]: any;
}

export const tuteurApi = {
  fetchAll: async (): Promise<Tuteur[]> => {
    const response = await api.get('/api/v1/tuteurs');
    return response.data as Tuteur[];
  },

  create: async (data: Partial<Tuteur>): Promise<Tuteur> => {
    const response = await api.post('/api/v1/tuteurs', data);
    return response.data as Tuteur;
  },

  update: async (id: string, data: Partial<Tuteur>): Promise<Tuteur> => {
    const response = await api.put(`/api/v1/tuteurs/${id}`, data);
    return response.data as Tuteur;
  },

  delete: async (id: string): Promise<string> => {
    await api.delete(`/api/v1/tuteurs/${id}`);
    return id;
  },

  fetchById: async (id: string): Promise<Tuteur> => {
    const response = await api.get(`/api/v1/tuteurs/${id}`);
    return response.data as Tuteur;
  },

  fetchByEtudiant: async (etudiantId: string): Promise<Tuteur> => {
    const response = await api.get(`/api/v1/etudiants/${etudiantId}/tuteur`);
    return response.data as Tuteur;
  }
};
