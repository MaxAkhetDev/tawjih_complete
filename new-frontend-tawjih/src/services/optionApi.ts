// Type pour les statistiques d'options
export interface OptionStats {
  total: number;
  par_branche?: { [brancheId: string]: number };
  par_niveau?: { [niveau: string]: number };
  [key: string]: any;
}
// Types pour la création et la mise à jour d'une option
export interface CreateOptionData {
  nom: string;
  description?: string;
  branche_id?: string;
  niveau?: string;
  code?: string;
}

export interface UpdateOptionData {
  nom?: string;
  description?: string;
  branche_id?: string;
  niveau?: string;
  code?: string;
}
import api from './api';

export interface Option {
  id: string;
  nom: string;
  description?: string;
  branche_id?: string;
  branche?: {
    id: string;
    nom: string;
  };
  niveau?: string;
  code?: string;
  created_at?: string;
  updated_at?: string;
}

export const optionApi = {
  fetchAll: async (filters: { [key: string]: any } = {}): Promise<{ data: Option[]; pagination?: any }> => {
    const response = await api.get('/api/v1/options', { params: filters });
    // On suppose que le backend retourne { data, pagination }, sinon adapter ici
    return response.data as { data: Option[]; pagination?: any };
  },

  fetchById: async (id: string): Promise<Option> => {
    const response = await api.get<Option>(`/api/v1/options/${id}`);
    return response.data;
  },

  fetchByBranche: async (brancheId: string, filters: Omit<{ [key: string]: any; }, "branche_id"> | undefined): Promise<Option[]> => {
    const response = await api.get<Option[]>(`/api/v1/options/branche/${brancheId}`, { params: filters });
    return response.data;
  },

  create: async (data: CreateOptionData): Promise<Option> => {
    const response = await api.post<Option>('/api/v1/options', data);
    return response.data;
  },

  update: async (id: string, data: UpdateOptionData): Promise<Option> => {
    const response = await api.put<Option>(`/api/v1/options/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/api/v1/options/${id}`);
  },

  getRecommendations: async (etudiantId?: string): Promise<any> => {
    const response = await api.get(`/api/v1/options/recommendations`, {
      params: etudiantId ? { etudiant_id: etudiantId } : {}
    });
    return response.data;
  },

  compare: async (optionIds: string[]): Promise<any> => {
    const response = await api.post('/api/v1/options/compare', { option_ids: optionIds });
    return response.data;
  },

  checkAvailability: async (optionId: string): Promise<any> => {
    const response = await api.get(`/api/v1/options/${optionId}/availability`);
    return response.data;
  },

  duplicate: async (optionId: string, newName?: string): Promise<Option> => {
    const response = await api.post<Option>(`/api/v1/options/${optionId}/duplicate`, { new_name: newName });
    return response.data;
  },

  toggleArchive: async (optionId: string): Promise<Option> => {
    const response = await api.post<Option>(`/api/v1/options/${optionId}/toggle-archive`);
    return response.data;
  },

  export: async (filters?: { [key: string]: any }, format?: 'excel' | 'pdf' | 'csv'): Promise<Blob> => {
    const response = await api.get('/api/v1/options/export', {
      params: { ...(filters || {}), format },
      responseType: 'blob',
    });
    return response.data as Blob;
  },

  import: async (file: File): Promise<any> => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/api/v1/options/import', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  getStats: async (filters?: { [key: string]: any }): Promise<OptionStats> => {
    const response = await api.get('/api/v1/options/stats', { params: filters });
    return response.data as OptionStats;
  },
};
