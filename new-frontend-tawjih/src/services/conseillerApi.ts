import api from './api';
import { User } from './userApi';

// Interface pour un conseiller
export interface Conseiller extends User {
  role: 'employee' | 'secretaire';
}

// Service API pour la gestion des conseillers
export const conseillerApi = {
  // Récupérer tous les conseillers (employees et secrétaires)
  fetchConseillers: async (): Promise<Conseiller[]> => {
    try {
      // Récupérer tous les utilisateurs
      const response = await api.get('/api/v1/users');
      const allUsers = (response as any).data as User[];
      
      // Filtrer pour ne garder que les employees et secrétaires
      const conseillers = allUsers.filter(user => 
        user.role === 'employee' || user.role === 'secretaire'
      ) as Conseiller[];
      
      return conseillers;
    } catch (error) {
      console.error('Erreur lors de la récupération des conseillers:', error);
      throw error;
    }
  },

  // Assigner un conseiller à un étudiant
  assignConseiller: async (etudiantId: string, conseillerId: string): Promise<{
    status: boolean;
    message: string;
  }> => {
    try {
      // Essayer d'abord l'endpoint spécifique
      const response = await api.post(`/api/v1/etudiants/${etudiantId}/assign-conseiller`, {
        conseiller_id: conseillerId
      });
      return (response as any).data;
    } catch (error: any) {
      if (error.response?.status === 404) {
        // Si l'endpoint n'existe pas, récupérer d'abord l'étudiant puis le mettre à jour
        try {
          const etudiantResponse = await api.get(`/api/v1/etudiants/${etudiantId}`);
          const etudiant = (etudiantResponse as any).data;
          
          // Mettre à jour avec les données existantes + conseiller_id
          await api.put(`/api/v1/etudiants/${etudiantId}`, {
            ...etudiant,
            conseiller_id: conseillerId
          });
          return {
            status: true,
            message: 'Conseiller assigné avec succès'
          };
        } catch (updateError) {
          throw updateError;
        }
      }
      throw error;
    }
  },

  // Récupérer les étudiants d'un conseiller
  getEtudiantsDuConseiller: async (conseillerId: string): Promise<any[]> => {
    const response = await api.get(`/api/v1/conseillers/${conseillerId}/etudiants`);
    return (response as any).data.etudiants;
  },

  // Récupérer le conseiller d'un étudiant
  getConseillerDeEtudiant: async (etudiantId: string): Promise<Conseiller | null> => {
    try {
      const response = await api.get(`/api/v1/etudiants/${etudiantId}/conseiller`);
      return (response as any).data.conseiller;
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null; // Aucun conseiller assigné
      }
      throw error;
    }
  }
};
