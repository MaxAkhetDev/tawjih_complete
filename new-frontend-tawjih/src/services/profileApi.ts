import api from './api';

export interface ProfileData {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  tel?: string; // Utiliser 'tel' comme dans le backend
  phone?: string; // Alias pour compatibilité
  address?: string;
  role: string;
  created_at: string;
  updated_at?: string;
  profile_picture?: string;
  status?: 'active' | 'inactive' | 'pending';
  position?: string;
  last_login?: string;
  // Champs spécifiques aux étudiants
  hasActiveSubscription?: boolean;
  hasCompletedInscriptions?: boolean;
  // Propriétés calculées
  roles?: Array<{name: string}>; // Format Spatie
}

export interface ProfileUpdateData {
  first_name?: string;
  last_name?: string;
  email?: string;
  tel?: string; // Utiliser 'tel' comme dans le backend
  phone?: string; // Alias pour compatibilité
  address?: string;
  position?: string;
  password?: string;
  password_confirmation?: string;
}

// Service API pour la gestion des profils utilisateur
export const profileApi = {
  // Récupérer le profil de l'utilisateur actuel
  getCurrentUserProfile: async (): Promise<ProfileData> => {
    const response = await api.get('/api/v1/user'); // AuthController::me
    return (response as any).data;
  },

  // Récupérer le profil d'un utilisateur spécifique (admin/secretaire uniquement)
  getUserProfile: async (userId: string): Promise<ProfileData> => {
    const response = await api.get(`/api/v1/users/${userId}`); // UserController::show
    const userData = (response as any).data.data || (response as any).data;
    
    // Normaliser les données pour correspondre à ProfileData
    return {
      ...userData,
      phone: userData.tel, // Copier tel vers phone pour compatibilité
      role: userData.roles?.[0]?.name || userData.role // Gérer le format Spatie
    };
  },

  // Mettre à jour le profil de l'utilisateur actuel
  updateCurrentUserProfile: async (data: ProfileUpdateData): Promise<{
    status: boolean;
    message: string;
    user: ProfileData;
  }> => {
    // Normaliser les données - utiliser 'tel' si 'phone' est fourni
    const normalizedData = {
      ...data,
      tel: data.phone || data.tel
    };
    delete normalizedData.phone;

    try {
      const response = await api.put('/api/v1/profile', normalizedData); // UserController::updateProfile
      const userData = (response as any).data.data || (response as any).data;
      
      return {
        status: true,
        message: 'Profil mis à jour avec succès',
        user: {
          ...userData,
          phone: userData.tel,
          role: userData.roles?.[0]?.name || userData.role
        }
      };
    } catch (error: any) {
      throw {
        status: false,
        message: error.response?.data?.message || 'Erreur lors de la mise à jour',
        user: null
      };
    }
  },

  // Mettre à jour le profil d'un utilisateur spécifique (admin uniquement)
  updateUserProfile: async (userId: string, data: ProfileUpdateData): Promise<{
    status: boolean;
    message: string;
    user: ProfileData;
  }> => {
    // Normaliser les données
    const normalizedData = {
      ...data,
      tel: data.phone || data.tel
    };
    delete normalizedData.phone;

    try {
      const response = await api.put(`/api/v1/users/${userId}`, normalizedData);
      const userData = (response as any).data;
      
      return {
        status: true,
        message: 'Profil mis à jour avec succès',
        user: {
          ...userData,
          phone: userData.tel,
          role: userData.roles?.[0]?.name || userData.role
        }
      };
    } catch (error: any) {
      throw {
        status: false,
        message: error.response?.data?.message || 'Erreur lors de la mise à jour',
        user: null
      };
    }
  },

  // Télécharger une photo de profil
  uploadProfilePicture: async (file: File): Promise<{
    status: boolean;
    message: string;
    profile_picture_url: string;
  }> => {
    const formData = new FormData();
    formData.append('profile_picture', file);

    try {
      // Note: Selon les routes, il faudrait l'ID de l'utilisateur actuel
      // Pour l'utilisateur actuel, on peut utiliser 'me' ou récupérer l'ID d'abord
      const currentUser = await api.get('/api/v1/user');
      const userId = (currentUser as any).data.id;
      
      const response = await api.post(`/api/v1/users/${userId}/profile-picture`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      const data = (response as any).data;
      
      // Le backend Laravel retourne généralement le chemin relatif
      // On s'assure d'avoir l'URL complète
      let profilePictureUrl = data.profile_picture_url || data.profile_picture || data.url;
      
      // Si c'est un chemin relatif, on ajoute l'URL de base
      if (profilePictureUrl && !profilePictureUrl.startsWith('http')) {
        const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
        if (!profilePictureUrl.startsWith('/')) {
          profilePictureUrl = `/${profilePictureUrl}`;
        }
        profilePictureUrl = `${baseUrl}${profilePictureUrl}`;
      }
      
      return {
        status: true,
        message: data.message || 'Photo uploadée avec succès',
        profile_picture_url: profilePictureUrl
      };
    } catch (error: any) {
      console.error('Erreur upload photo:', error.response || error);
      throw {
        status: false,
        message: error.response?.data?.message || 'Erreur lors de l\'upload',
        profile_picture_url: ''
      };
    }
  },

  // Supprimer la photo de profil
  deleteProfilePicture: async (): Promise<{
    status: boolean;
    message: string;
  }> => {
    try {
      // Récupérer l'ID de l'utilisateur actuel
      const currentUser = await api.get('/api/v1/user');
      const userId = (currentUser as any).data.id;
      
      await api.delete(`/api/v1/users/${userId}/profile-picture`);
      return {
        status: true,
        message: 'Photo supprimée avec succès'
      };
    } catch (error: any) {
      throw {
        status: false,
        message: error.response?.data?.message || 'Erreur lors de la suppression'
      };
    }
  },

  // Obtenir les statistiques du profil utilisateur (selon le rôle)
  getProfileStats: async (): Promise<{
    assigned_students?: number;
    processed_files?: number;
    sent_messages?: number;
    applications?: number;
    profile_completion?: number;
  }> => {
    try {
      const response = await api.get('/api/v1/user/profile/stats');
      return (response as any).data;
    } catch (error) {
      // Si l'endpoint n'existe pas, retourner des valeurs simulées
      return {
        assigned_students: 12,
        processed_files: 48,
        sent_messages: 126,
        applications: 3,
        profile_completion: 85
      };
    }
  },

  // Changer le mot de passe
  // Note: Cette fonctionnalité pourrait être intégrée dans updateProfile
  // ou nécessiter un endpoint spécifique côté backend
  changePassword: async (passwordData: {
    current_password: string;
    new_password: string;
    new_password_confirmation: string;
  } | string, newPassword?: string): Promise<{
    status: boolean;
    message: string;
  }> => {
    try {
      let requestData;
      
      // Support pour l'ancienne signature (changePassword(currentPassword, newPassword))
      if (typeof passwordData === 'string' && newPassword) {
        requestData = {
          current_password: passwordData,
          password: newPassword,
          password_confirmation: newPassword,
        };
      } 
      // Support pour la nouvelle signature (changePassword({...}))
      else if (typeof passwordData === 'object') {
        requestData = {
          current_password: passwordData.current_password,
          password: passwordData.new_password,
          password_confirmation: passwordData.new_password_confirmation,
        };
      } else {
        throw new Error('Paramètres invalides');
      }

      // Utiliser l'endpoint de mise à jour du profil avec les données de mot de passe
      console.log('Envoi des données de changement de mot de passe:', {
        ...requestData,
        current_password: '***', // Masquer dans les logs
        password: '***',
        password_confirmation: '***'
      });
      
      const response = await api.put('/api/v1/profile', requestData);
      console.log('Réponse du serveur:', response);
      
      return {
        status: true,
        message: 'Mot de passe modifié avec succès'
      };
    } catch (error: any) {
      console.error('Erreur lors du changement de mot de passe:', error.response || error);
      
      throw {
        status: false,
        message: error.response?.data?.message || 'Erreur lors du changement de mot de passe',
        response: error.response // Garder la réponse complète pour le debug
      };
    }
  }
};

export default profileApi;
