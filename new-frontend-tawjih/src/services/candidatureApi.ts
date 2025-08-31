import api from './api';

export interface CandidatureData {
  etudiant_id: number;
  option_id: number;
  date_c: string;
  ordre_c: number;
  status: string;
}

export interface CandidatureUpdate {
  ordre_c?: number;
  status?: string;
}

// Services pour les candidatures
export const candidatureApi = {
  // Récupérer toutes les candidatures (pour les administrateurs/employés)
  fetchAll: async () => {
    try {
      // Essayer le nouveau endpoint d'abord
      const response = await api.get('/api/v1/all-candidatures');
      return response.data;
    } catch (error: any) {
      // Si le nouveau endpoint n'existe pas, utiliser l'ancien
      if (error?.response?.status === 404 || error?.response?.status === 500) {
        console.warn('Nouveau endpoint non disponible, utilisation de l\'ancien endpoint');
        const response = await api.get('/api/candidatures');
        // Adapter le format de l'ancienne réponse au nouveau format
        const candidatures = Array.isArray(response.data) ? response.data : [];
        return {
          total: candidatures.length,
          candidatures: candidatures
        };
      }
      throw error;
    }
  },

  // Récupérer toutes les candidatures groupées par étudiants
  getAllByStudents: async () => {
    try {
      const response = await api.get('/api/v1/all-candidatures/by-students');
      return response.data;
    } catch (error: any) {
      if (error?.response?.status === 404 || error?.response?.status === 500) {
        console.warn('Endpoint by-students non disponible, utilisation de l\'endpoint standard');
        const response = await api.get('/api/candidatures');
        const candidatures = Array.isArray(response.data) ? response.data : [];
        return {
          total: candidatures.length,
          candidatures: candidatures
        };
      }
      throw error;
    }
  },

  // Récupérer les statistiques des candidatures
  getStats: async () => {
    try {
      const response = await api.get('/api/v1/candidatures-stats');
      return response.data;
    } catch (error: any) {
      if (error?.response?.status === 404 || error?.response?.status === 500) {
        console.warn('Endpoint stats non disponible, calcul des statistiques côté client');
        const candidaturesResponse = await api.get('/api/candidatures');
        const candidatures = Array.isArray(candidaturesResponse.data) ? candidaturesResponse.data : [];
        
        // Calculer les statistiques côté client
        const stats = {
          total: candidatures.length,
          en_attente: candidatures.filter((c: any) => c.status === 'en_attente').length,
          acceptee: candidatures.filter((c: any) => c.status === 'acceptee').length,
          refusee: candidatures.filter((c: any) => c.status === 'refusee').length
        };
        return stats;
      }
      throw error;
    }
  },
  
  // Récupérer les candidatures d'un étudiant spécifique (correspond à index($etudiant_id))
  getByStudent: async (etudiantId: number) => {
    const response = await api.get(`/api/v1/candidatures/${etudiantId}`);
    return response.data;
  },
  
  // Récupérer les options disponibles (correspond à getOptions())
  getOptions: async () => {
    const response = await api.get('/api/v1/options');
    return response.data;
  },
  
  // Créer une nouvelle candidature
  create: async (data: CandidatureData) => {
    const response = await api.post('/api/v1/candidatures', data);
    return response.data;
  },
  
  // Mettre à jour une candidature (notamment l'ordre)
  update: async (id: number, data: CandidatureUpdate) => {
    const response = await api.put(`/api/v1/candidatures/${id}`, data);
    return response.data;
  },
  
  // Supprimer une candidature
  delete: async (id: number) => {
    const response = await api.delete(`/api/v1/candidatures/${id}`);
    return response.data;
  },
  
  // Récupérer une candidature spécifique
  fetchById: async (id: number) => {
    const response = await api.get(`/api/v1/candidatures/${id}`);
    return response.data;
  },
  
  // Pour compatibilité avec l'ancien code
  fetchByEtudiant: async (etudiantId: string) => {
    const response = await api.get(`/api/v1/candidatures/${etudiantId}`);
    return response.data;
  }
};
