import api from './api';

export interface Parle {
  id: string;
  etudiant_id: string;
  langue_id: string;
  ordre_lang?: number;
  lang_perso?: string;
  created_at?: string;
  updated_at?: string;
  // Relations
  langue?: {
    id: string;
    nom: string;
  };
}

export interface CreateParleData {
  etudiant_id: string;
  langue_id: string;
  ordre_lang?: number;
  lang_perso?: string;
}

export const parleApi = {
  fetchAll: async (): Promise<Parle[]> => {
    const response = await api.get<Parle[]>('/parles');
    return response.data as Parle[];
  },

  fetchByEtudiant: async (etudiantId: string): Promise<Parle[]> => {
    const response = await api.get<Parle[]>(`/parles?etudiant_id=${etudiantId}`);
    return response.data as Parle[];
  },

  findById: async (id: string): Promise<Parle> => {
    const response = await api.get<Parle>(`/parles/${id}`);
    return response.data;
  },

  create: async (data: CreateParleData): Promise<Parle> => {
    const response = await api.post<Parle>('/parles', data);
    return response.data;
  },

  update: async (id: string, data: Partial<CreateParleData>): Promise<Parle> => {
    const response = await api.put<Parle>(`/parles/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/parles/${id}`);
  }
};
