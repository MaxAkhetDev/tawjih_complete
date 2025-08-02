import api from './api';

export interface Parentmp {
  id: string;
  parent_vivant: string;
  relation: string;
  nom: string;
  nom_ar: string;
  prenom: string;
  prenom_ar: string;
  cin: string;
  profession_ar: string;
  profession_fr: string;
  email: string;
  tel: string;
  lieu_travail_fr: string;
  lieu_travail_ar: string;
  date_naiss: string;
  etudiant_id: string;
  [key: string]: any;
}

export const parentmpApi = {
  fetchAll: async (): Promise<Parentmp[]> => {
    const response = await api.get('/api/v1/peremere/');
    return response.data as Parentmp[];
  },

  create: async (data: Partial<Parentmp>): Promise<Parentmp> => {
    const response = await api.post('/api/v1/peremere/', data);
    return response.data as Parentmp;
  },

  update: async (data: Partial<Parentmp>): Promise<Parentmp> => {
    const response = await api.put(`/api/v1/peremere/`, data);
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

  fetchByEtudiant: async (etudiantId: string): Promise<{ pere: Parentmp|null, mere: Parentmp|null }> => {
    const response = await api.get(`/api/v1/peremere/${etudiantId}`);
    // On suppose que le backend renvoie { pere: {...}, mere: {...} }
    return response.data as { pere: Parentmp|null, mere: Parentmp|null };
  }
};
