import api from './api';

export interface Certificat {
  id: string;
  etudiant_id: string;
  nom: string;
  type: 'Langue' | 'Technique' | 'Académique' | 'Professionnel';
  score?: string;
  date_obtention: string;
  organisme: string;
  fichier?: string;
  statut: 'En attente' | 'Vérifié' | 'Rejeté';
  commentaire_admin?: string;
  created_at?: string;
  updated_at?: string;
}

export interface CreateCertificatData {
  nom: string;
  type: 'Langue' | 'Technique' | 'Académique' | 'Professionnel';
  score?: string;
  date_obtention: string;
  organisme: string;
  fichier?: File;
  commentaire?: string;
}

export interface UpdateCertificatData extends Partial<CreateCertificatData> {
  statut?: 'En attente' | 'Vérifié' | 'Rejeté';
  commentaire_admin?: string;
}

export interface CertificatFilters {
  type?: string;
  statut?: string;
  organisme?: string;
  etudiant_id?: string;
  date_debut?: string;
  date_fin?: string;
}

export const certificatApi = {
  // Récupérer tous les certificats (admin) ou certificats de l'étudiant connecté
  getAll: async (filters?: CertificatFilters): Promise<Certificat[]> => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
    }
    
    const response = await api.get(`api/v1/certificats?${params.toString()}`);
    const data = response.data as { data?: Certificat[] } | Certificat[];
    if (typeof data === 'object' && data !== null && 'data' in data && Array.isArray(data.data)) {
      return data.data;
    }
    if (Array.isArray(data)) {
      return data;
    }
    return [];
  },

  // Récupérer les certificats d'un étudiant spécifique (admin)
  getByEtudiant: async (etudiantId: string): Promise<Certificat[]> => {
    const response = await api.get(`api/v1/etudiants/${etudiantId}/certificats`);
    const data = response.data as { data?: Certificat[] } | Certificat[];
    // If response.data has a 'data' property, return it; otherwise, return response.data directly
    if (typeof data === 'object' && data !== null && 'data' in data && Array.isArray(data.data)) {
      return data.data;
    }
    if (Array.isArray(data)) {
      return data;
    }
    return [];
  },

  // Récupérer un certificat par ID
  getById: async (id: string): Promise<Certificat> => {
    const response = await api.get(`api/v1/certificats/${id}`);
    const respData = response.data as { data?: Certificat } | Certificat;
    if (typeof respData === 'object' && respData !== null && 'data' in respData) {
      return respData.data as Certificat;
    }
    return respData as Certificat;
  },

  // Créer un nouveau certificat
  create: async (data: CreateCertificatData): Promise<Certificat> => {
    const formData = new FormData();
    
    formData.append('nom', data.nom);
    formData.append('type', data.type);
    formData.append('date_obtention', data.date_obtention);
    formData.append('organisme', data.organisme);
    
    if (data.score) {
      formData.append('score', data.score);
    }
    
    if (data.fichier) {
      formData.append('fichier', data.fichier);
    }
    
    if (data.commentaire) {
      formData.append('commentaire', data.commentaire);
    }

    const response = await api.post('api/v1/certificats', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    const respData = response.data as { data?: Certificat } | Certificat;
    if (typeof respData === 'object' && respData !== null && 'data' in respData) {
      return respData.data as Certificat;
    }
    return respData as Certificat;
  },

  // Mettre à jour un certificat
  update: async (id: string, data: UpdateCertificatData): Promise<Certificat> => {
    const formData = new FormData();
    formData.append('_method', 'PUT');
    
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (key === 'fichier' && value instanceof File) {
          formData.append(key, value);
        } else if (typeof value === 'string') {
          formData.append(key, value);
        }
      }
    });

    const response = await api.post(`api/v1/certificats/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    const respData = response.data as { data?: Certificat } | Certificat;
    if (typeof respData === 'object' && respData !== null && 'data' in respData) {
      return respData.data as Certificat;
    }
    return respData as Certificat;
  },

  // Supprimer un certificat
  delete: async (id: string): Promise<void> => {
    await api.delete(`api/v1/certificats/${id}`);
  },

  // Valider/Rejeter un certificat (admin)
  updateStatut: async (id: string, statut: 'Vérifié' | 'Rejeté', commentaire?: string): Promise<Certificat> => {
    const response = await api.put(`api/v1/certificats/${id}/statut`, {
      statut,
      commentaire_admin: commentaire,
    });
    const respData = response.data as { data?: Certificat } | Certificat;
    if (typeof respData === 'object' && respData !== null && 'data' in respData) {
      return respData.data as Certificat;
    }
    return respData as Certificat;
  },

  // Télécharger le fichier d'un certificat
  downloadFile: async (id: string): Promise<Blob> => {
    const response = await api.get(`api/v1/certificats/${id}/download`, {
      responseType: 'blob',
    });
    return response.data as Blob;
  },

  // Obtenir les statistiques des certificats (admin)
  getStats: async (): Promise<{
    total: number;
    en_attente: number;
    verifies: number;
    rejetes: number;
    par_type: Record<string, number>;
    par_organisme: Record<string, number>;
  }> => {
    const response = await api.get('api/v1/certificats/statistiques');
    const respData = response.data as { data?: any } | any;
    if (typeof respData === 'object' && respData !== null && 'data' in respData) {
      return respData.data;
    }
    return respData;
  },

  // Valider en lot (admin)
  validateBatch: async (ids: string[], statut: 'Vérifié' | 'Rejeté', commentaire?: string): Promise<void> => {
    await api.post('/certificats/batch-validate', {
      certificat_ids: ids,
      statut,
      commentaire_admin: commentaire,
    });
  },

  // Exporter les certificats (admin)
  export: async (filters?: CertificatFilters, format: 'excel' | 'pdf' = 'excel'): Promise<Blob> => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
    }
    params.append('format', format);
    
    const response = await api.get(`api/v1/certificats/export?${params.toString()}`, {
      responseType: 'blob',
    });
    return response.data as Blob;
  },
};
