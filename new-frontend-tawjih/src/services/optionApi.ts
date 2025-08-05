import api from './api';

export interface Option {
  id: string;
  ville_id: string;
  universite_id: string;
  branche_id: string;
  ville?: {
    id: string;
    nom_fr: string;
    nom_ar: string;
    region_ar: string;
    region_fr: string;
    pays_ar: string;
    pays_fr: string;
  };
  universite?: {
    id: string;
    abr: string;
    nom_ar: string;
    nom_fr: string;
    tel: string;
    email: string;
    duree_formation: string | number;
    tarif: number;
    internat: boolean | number | string;
    status: string;
  };
  branche?: {
    id: string;
    nom: string;
    nom_ar: string;
    nom_fr: string;
    description_ar: string;
    description_fr: string;
    niveau: string;
    domaine_ar: string;
    domaine_fr: string;
    spacialite_ar: string;
    spacialite_fr: string;
  };
  created_at?: string;
  updated_at?: string;
  deleted_at?: string | null;
}

export interface CreateOptionData {
  ville_id: string;
  universite_id: string;
  branche_id: string;
}
export interface UpdateOptionData extends CreateOptionData {}

export const optionApi = {
  fetchAll: async (): Promise<Option[]> => {
    const response = await api.get('/api/v1/options');
    return response.data as Option[];
  },

  fetchById: async (id: string): Promise<Option> => {
    const response = await api.get<Option>(`/api/v1/options/${id}`);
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
};
