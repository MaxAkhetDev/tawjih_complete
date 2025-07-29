import api from './api';

// Services pour les baccalauréats

import type { Baccalaureat } from '../store/slices/baccalaureatSlice';

export const baccalaureatApi = {
  fetchAll: async (): Promise<Baccalaureat[]> => {
    const response = await api.get('/api/v1/baccalaureats');
    return response.data as Baccalaureat[];
  },

  create: async (data: Partial<Baccalaureat>): Promise<Baccalaureat> => {
    const response = await api.post('/api/v1/baccalaureats', data);
    return response.data as Baccalaureat;
  },

  update: async (id: string, data: Partial<Baccalaureat>): Promise<Baccalaureat> => {
    const response = await api.put(`/api/v1/baccalaureats/${id}`, data);
    return response.data as Baccalaureat;
  },

  delete: async (id: string): Promise<string> => {
    await api.delete(`/api/v1/baccalaureats/${id}`);
    return id;
  },

  fetchById: async (id: string): Promise<Baccalaureat> => {
    const response = await api.get(`/api/v1/baccalaureats/${id}`);
    return response.data as Baccalaureat;
  },

  fetchByEtudiant: async (etudiantId: string): Promise<Baccalaureat[]> => {
    const response = await api.get(`/api/v1/etudiants/${etudiantId}/baccalaureats`);
    return response.data as Baccalaureat[];
  }
};
