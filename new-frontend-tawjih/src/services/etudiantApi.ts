import api from './api';

// Types pour la complétude du profil
export interface ProfileCompletionSection {
  completed: boolean;
  details?: Record<string, boolean>;
  count?: number;
  has_tuteur?: boolean;
}

export interface ProfileCompletionData {
  etudiant_id: number;
  etudiant_name: string;
  etudiant_name_ar: string;
  completion_percentage: number;
  completed_sections: number;
  total_sections: number;
  is_complete: boolean;
  sections: {
    personal_info: ProfileCompletionSection;
    parents: ProfileCompletionSection;
    tuteur: ProfileCompletionSection;
    baccalaureat: ProfileCompletionSection;
  };
  missing_sections: string[];
}

export interface ProfileCompletionResponse {
  status: boolean;
  data: ProfileCompletionData;
  message?: string;
}

// Interface pour la réponse de fetchByUserId
export interface EtudiantByUserIdResponse {
  etudiant: {
    id: number;
    nom: string;
    prenom: string;
    nom_ar?: string;
    prenom_ar?: string;
    email: string;
    [key: string]: any; // Pour les autres propriétés
  };
  parents?: any[];
  tuteur?: any;
  baccalaureat?: any[];
  loisirs?: any[];
  langues?: any[];
  abonnements?: any[];
}

// Services pour les étudiants
export const etudiantApi = {
  fetchAll: async () => {
    const response = await api.get('/api/v1/etudiants');
    return response.data;
  },
  
  create: async (data: any) => {
    const response = await api.post('/api/v1/etudiants', data);
    return response.data;
  },
  
  update: async (id: string, data: any) => {
    const response = await api.put(`/api/v1/etudiants/${id}`, data);
    return response.data;
  },
  
  delete: async (id: string) => {
    await api.delete(`/api/v1/etudiants/${id}`);
    return id;
  },
  
  fetchById: async (id: string) => {
    const response = await api.get(`/api/v1/etudiants/${id}`);
    return response.data;
  },

  fetchByUserId: async (id: string): Promise<EtudiantByUserIdResponse> => {
    const response = await api.get(`/api/v1/user/etudiants/${id}`);
    return response.data as EtudiantByUserIdResponse;
  },

  // Méthode pour récupérer le pourcentage de complétude du profil par etudiant_id
  getProfileCompletion: async (etudiantId: string): Promise<ProfileCompletionResponse> => {
    const response = await api.get(`/api/v1/etudiants/${etudiantId}/completion`);
    return response.data as ProfileCompletionResponse;
  }
};
