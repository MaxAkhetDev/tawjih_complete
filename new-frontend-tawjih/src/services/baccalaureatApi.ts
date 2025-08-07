import api from './api';

// Services pour les baccalauréats

import type { BaccalaureatNote } from '../store/slices/baccalaureatSlice';

export const baccalaureatApi = {
  fetchAll: async (): Promise<BaccalaureatNote[]> => {
    const response = await api.get('/api/v1/baccalaureats');
    return response.data as BaccalaureatNote[];
  },

  create: async (data: any): Promise<BaccalaureatNote> => {
    const response = await api.post('/api/v1/bacnotes', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data as BaccalaureatNote;
  },

  update: async (etu_id: string, data: Partial<BaccalaureatNote>): Promise<BaccalaureatNote> => {
    const response = await api.put(`/api/v1/bacnotes/by-etudiant/${etu_id}/`, data);
    return response.data as BaccalaureatNote;
  },

  delete: async (id: string): Promise<string> => {
    await api.delete(`/api/v1/baccalaureats/${id}`);
    return id;
  },

  fetchById: async (id: string): Promise<BaccalaureatNote> => {
    const response = await api.get(`/api/v1/baccalaureats/${id}`);
    return response.data as BaccalaureatNote;
  },

  fetchByEtudiant: async (etudiantId: string): Promise<BaccalaureatNote[]> => {
    const response = await api.get(`/api/v1/bacnotes/${etudiantId}/`);
    return response.data as BaccalaureatNote[];
  }
};
