import api from './api';

export interface CandidatureData {
  etudiant_id: number;
  option_id: number;
  date_c: string;
  ordre_c: number;
  status: 'En attente' | 'Approuvé' | 'Rejeté';
}

export interface Ville {
  id: number;
  nom_fr: string;
  nom_ar: string;
  region_fr?: string;
  region_ar?: string;
  pays_fr?: string;
  pays_ar?: string;
}

export interface Universite {
  id: number;
  nom_fr: string;
  nom_ar: string;
  abr?: string;
  tel?: string;
  email?: string;
  duree_formation?: number;
  tarif?: number;
  internat?: boolean;
  status?: string;
}

export interface Branche {
  id: number;
  nom_fr: string;
  nom_ar: string;
  description_fr?: string;
  description_ar?: string;
  niveau?: string;
  domaine_fr?: string;
  domaine_ar?: string;
  specialite_fr?: string;
  specialite_ar?: string;
}

export interface Option {
  id: number;
  ville: Ville;
  universite: Universite;
  branche: Branche;
}

export interface Candidature extends CandidatureData {
  id: number;
  created_at?: string;
  updated_at?: string;
  option: Option;
  etudiant?: {
    id: number;
    nom: string;
    prenom: string;
    nom_complet?: string;
    cne: string;
    email: string;
    tel?: string;
  };
}

export interface CandidaturesByStudent {
  etudiant: {
    id: number;
    nom: string;
    prenom: string;
    cne: string;
    email: string;
    tel?: string;
  };
  candidatures_count: number;
  candidatures: Candidature[];
}

export interface CandidaturesStats {
  by_status: Record<string, number>;
  total_candidatures: number;
  students_with_candidatures: number;
  average_candidatures_per_student: number;
}

export interface CandidatureUpdate {
  ordre_c?: number;
  status?: 'En attente' | 'Approuvé' | 'Rejeté';
}

// Services pour les candidatures - Mis à jour selon les vraies routes Laravel
export const candidatureApi = {
  // Récupérer les candidatures d'un étudiant spécifique
  getByStudent: async (etudiantId: number): Promise<{
    etudiant_id: number;
    candidatures_count: number;
    candidatures: Candidature[];
  }> => {
    const response = await api.get(`/api/v1/candidatures/${etudiantId}`);
    return response.data as {
      etudiant_id: number;
      candidatures_count: number;
      candidatures: Candidature[];
    };
  },
  
  // Récupérer toutes les options disponibles pour les candidatures
  getOptions: async () => {
    const response = await api.get('/api/v1/options');
    return response.data as any[];
  },
  
  // Créer une nouvelle candidature
  create: async (data: CandidatureData): Promise<Candidature> => {
    const response = await api.post('/api/v1/candidatures', data);
    return response.data as Candidature;
  },
  
  // Mettre à jour une candidature (ordre, statut)
  update: async (id: number, data: CandidatureUpdate): Promise<Candidature> => {
    const response = await api.put(`/api/v1/candidatures/${id}`, data);
    return response.data as Candidature;
  },
  
  // Supprimer une candidature
  delete: async (id: number): Promise<void> => {
    await api.delete(`/api/v1/candidatures/${id}`);
  },
  
  // **NOUVELLES MÉTHODES** basées sur les vraies routes Laravel
  
  // Récupérer toutes les candidatures groupées par étudiants
  getAllByStudents: async (): Promise<{
    total_students: number;
    total_candidatures: number;
    data: CandidaturesByStudent[];
  }> => {
    const response = await api.get('/api/v1/all-candidatures/by-students');
    return response.data as {
      total_students: number;
      total_candidatures: number;
      data: CandidaturesByStudent[];
    };
  },

  // Récupérer toutes les candidatures (liste plate)
  fetchAll: async (): Promise<{
    total: number;
    candidatures: Candidature[];
  }> => {
    const response = await api.get('/api/v1/all-candidatures');
    return response.data as {
      total: number;
      candidatures: Candidature[];
    };
  },

  // Récupérer les statistiques des candidatures
  getStats: async (): Promise<CandidaturesStats> => {
    const response = await api.get('/api/v1/candidatures-stats');
    return response.data as CandidaturesStats;
  },

  // Méthodes de compatibilité avec l'ancien code
  fetchByEtudiant: async (etudiantId: string): Promise<Candidature[]> => {
    const response = await candidatureApi.getByStudent(parseInt(etudiantId));
    return response.candidatures; // Retourner seulement le tableau de candidatures
  }
};
