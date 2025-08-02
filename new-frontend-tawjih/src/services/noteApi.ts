import api from './api';

// Type principal Note
export interface Note {
  id: string;
  moy_regional: string;
  note_ar_regional: string;
  note_fr_regional: string;
  moy_general_cc_1bac: string;
  moy_cc_s1_2bac: string;
  note_cc_math: string;
  note_cc_pc: string;
  note_cc_fr: string;
  note_cc_ang: string;
  note_cc_sp: string;
  baccalaureat_id: string;
  created_at?: string;
  updated_at?: string;
}

// DTO pour la création d'une note
export interface CreateNoteDto {
  moy_regional: string;
  note_ar_regional: string;
  note_fr_regional: string;
  moy_general_cc_1bac: string;
  moy_cc_s1_2bac: string;
  note_cc_math: string;
  note_cc_pc: string;
  note_cc_fr: string;
  note_cc_ang: string;
  note_cc_sp: string;
  baccalaureat_id: string;
}

// DTO pour la mise à jour d'une note
export interface UpdateNoteDto {
  moy_regional?: string;
  note_ar_regional?: string;
  note_fr_regional?: string;
  moy_general_cc_1bac?: string;
  moy_cc_s1_2bac?: string;
  note_cc_math?: string;
  note_cc_pc?: string;
  note_cc_fr?: string;
  note_cc_ang?: string;
  note_cc_sp?: string;
  baccalaureat_id?: string;
}

// Services pour les notes
export const noteApi = {
  fetchAll: async () => {
    const response = await api.get('/api/v1/notes');
    return response.data;
  },
  
  create: async (data: CreateNoteDto) => {
    const response = await api.post('/api/v1/notes', data);
    return response.data;
  },
  
  update: async (id: string, data: UpdateNoteDto) => {
    const response = await api.put(`/api/v1/notes/${id}`, data);
    return response.data;
  },
  
  delete: async (id: string) => {
    await api.delete(`/api/v1/notes/${id}`);
    return id;
  },
  
  fetchById: async (id: string) => {
    const response = await api.get(`/api/v1/notes/${id}`);
    return response.data;
  }
};