import api from './api';

export interface Tuteur {
  id: string;
  relation: string;
  nom: string;
  nom_ar: string;
  prenom: string;
  prenom_ar: string;
  cin: string;
  profession_ar: string;
  profession_fr: string;
  tel: string;
  email: string;
  lieu_travail_fr: string;
  lieu_travail_ar: string;
  date_naiss: string;
  etudiant_id: string;
}

export const tuteurApi = {
  fetchAll: async (): Promise<Tuteur[]> => {
    const response = await api.get('/api/v1/tuteurs');
    return response.data as Tuteur[];
  },

  create: async (data: Partial<Tuteur>): Promise<Tuteur> => {
    const response = await api.post('/api/v1/tuteurs/', data);
    return response.data as Tuteur;
  },

  update: async (id: string, data: Partial<Tuteur>): Promise<Tuteur> => {
    const response = await api.put(`/api/v1/tuteurs/${id}/`, data);
    return response.data as Tuteur;
  },

  delete: async (id: string): Promise<string> => {
    await api.delete(`/api/v1/tuteurs/${id}/`);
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
  ,

  getByEtudiantId: async (etudiantId: string): Promise<{ status: boolean; message?: string; tuteur?: Tuteur }> => {
    const response = await api.get(`/api/v1/tuteurs/by-etudiant/${etudiantId}/`);
    return response.data as { status: boolean; message?: string; tuteur?: Tuteur };
  },

  updateByEtudiantId: async (etudiantId: string, data: Partial<Tuteur>): Promise<{ status: boolean; message: string; tuteur?: Tuteur }> => {
    const response = await api.put(`/api/v1/tuteurs/by-etudiant/${etudiantId}/`, data);
    return response.data as { status: boolean; message: string; tuteur?: Tuteur };
  }
};
