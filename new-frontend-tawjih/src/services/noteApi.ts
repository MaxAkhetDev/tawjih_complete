
import api from './api';

// Type principal Note
export interface Note {
  id: string;
  etudiant_id: string;
  matiere: string;
  valeur: number;
  semestre?: string;
  annee?: string;
  commentaire?: string;
  created_at?: string;
  updated_at?: string;
}

// DTO pour la création d'une note
export interface CreateNoteDto {
  etudiant_id: string;
  matiere: string;
  valeur: number;
  semestre?: string;
  annee?: string;
  commentaire?: string;
}

// DTO pour la mise à jour d'une note
export interface UpdateNoteDto {
  matiere?: string;
  valeur?: number;
  semestre?: string;
  annee?: string;
  commentaire?: string;
}

// Services pour les notes
export const noteApi = {
  fetchAll: async () => {
    const response = await api.get('/api/v1/notes');
    return response.data;
  },
  
  create: async (data: any) => {
    const response = await api.post('/api/v1/notes', data);
    return response.data;
  },
  
  update: async (id: string, data: any) => {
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
  },
  
  fetchByEtudiant: async (etudiantId: string) => {
    const response = await api.get(`/api/v1/etudiants/${etudiantId}/notes`);
    return response.data;
  }
};
