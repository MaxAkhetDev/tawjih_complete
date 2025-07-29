import api from './api';

export interface Branche {
  id: string;
  nom: string;
  description?: string;
  code?: string;
  type?: string;
  niveau?: string;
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

  create: async (data: Partial<Branche>): Promise<Branche> => {
    const response = await api.post<Branche>('/api/v1/branches', data);
    return response.data as Branche;
  },

  update: async (id: string, data: Partial<Branche>): Promise<Branche> => {
    const response = await api.put<Branche>(`/api/v1/branches/${id}`, data);
    return response.data as Branche;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/api/v1/branches/${id}`);
  },

  fetchByType: async (type: string): Promise<Branche[]> => {
    const response = await api.get(`/api/v1/branches/type/${type}`);
    return response.data as Branche[];
  },

  fetchByNiveau: async (niveau: string): Promise<Branche[]> => {
    const response = await api.get(`/api/v1/branches/niveau/${niveau}`);
    return response.data as Branche[];
  }
};
