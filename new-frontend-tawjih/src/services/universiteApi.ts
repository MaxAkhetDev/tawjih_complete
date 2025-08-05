import api from './api';

export interface Universite {
  id: number;
  abr: string;
  nom_ar: string;
  nom_fr: string;
  tel: string;
  email: string;
  duree_formation: string | number;
  tarif: number;
  internat: boolean | number | string;
  status: string;
}

export const universiteApi = {
  fetchAll: async (): Promise<Universite[]> => {
    const response = await api.get('/api/v1/universites');
    return response.data as Universite[];
  },

  create: async (data: Partial<Universite>): Promise<Universite> => {
    const response = await api.post('/api/v1/universites', data);
    return response.data as Universite;
  },

  update: async (id: string, data: Partial<Universite>): Promise<Universite> => {
    const response = await api.put(`/api/v1/universites/${id}`, data);
    return response.data as Universite;
  },

  delete: async (id: string): Promise<string> => {
    await api.delete(`/api/v1/universites/${id}`);
    return id;
  },

  fetchById: async (id: string): Promise<Universite> => {
    const response = await api.get(`/api/v1/universites/${id}`);
    return response.data as Universite;
  }
};
