import api from './api';

// Types pour les nouvelles notifications conformes à l'API backend
export interface NotificationData {
  type: string;
  title: string;
  message: string;
  icon: string;
  color: string;
  data: {
    [key: string]: any;
    message_id?: number;
    sender_id?: number;
    sender_name?: string;
    subject?: string;
    abonnement_id?: number;
    etudiant_id?: number;
    offre_id?: number;
    completion_percentage?: number;
    action_url?: string;
  };
}

export interface Notification {
  id: string;
  type: string;
  notifiable_type: string;
  notifiable_id: number;
  data: NotificationData;
  read_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface NotificationResponse {
  notifications: Notification[];
  unread_count: number;
  pagination: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    has_more_pages: boolean;
  };
}

// Structure paginée directe de Laravel
export interface LaravelPaginatedResponse {
  current_page: number;
  data: Notification[];
  first_page_url: string;
  from: number | null;
  last_page: number;
  last_page_url: string;
  links: any[];
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number | null;
  total: number;
}

export interface UnreadCountResponse {
  unread_count: number;
}

export interface ApiResponse<T = any> {
  success?: boolean;
  error?: string;
  message?: string;
  data?: T;
}

export interface NotificationActionResponse {
  success: boolean;
  message?: string;
}

// Types pour l'ancien système (conservé pour compatibilité)
export interface LegacyNotification {
  id: string;
  user_id: string;
  titre: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'candidature' | 'paiement' | 'document';
  lu: boolean;
  url?: string;
  date_creation: string;
  metadata?: {
    candidature_id?: string;
    document_id?: string;
    paiement_id?: string;
  };
  created_at?: string;
  updated_at?: string;
}

export interface SendNotificationData {
  user_id: string;
  titre: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  url?: string;
}

export const notificationApi = {
  // === NOUVELLES MÉTHODES CONFORMES À L'API BACKEND ===
  
  // Récupérer toutes les notifications avec pagination
  getAll: async (page: number = 1, perPage: number = 15): Promise<NotificationResponse> => {
    try {
      const response = await api.get(`/api/v1/notifications?page=${page}&per_page=${perPage}`);
      console.log('API Response getAll:', response.data);
      
      // Vérifier la structure de la réponse
      if (response.data && typeof response.data === 'object') {
        // Si c'est une réponse paginée Laravel directe
        if ('data' in response.data && Array.isArray(response.data.data)) {
          const paginatedData = response.data as LaravelPaginatedResponse;
          
          // Calculer le nombre de non lues depuis les données
          const unreadCount = paginatedData.data.filter((n: Notification) => !n.read_at).length;
          
          return {
            notifications: paginatedData.data,
            unread_count: unreadCount,
            pagination: {
              current_page: paginatedData.current_page,
              last_page: paginatedData.last_page,
              per_page: paginatedData.per_page,
              total: paginatedData.total,
              has_more_pages: paginatedData.current_page < paginatedData.last_page
            }
          };
        }
        
        // Si c'est déjà au bon format
        const result = response.data as NotificationResponse;
        if (Array.isArray(result.notifications)) {
          return result;
        }
        
        console.warn('Structure de notifications inattendue:', result);
      }
      
      return { 
        notifications: [], 
        unread_count: 0,
        pagination: {
          current_page: 1,
          last_page: 1,
          per_page: perPage,
          total: 0,
          has_more_pages: false
        }
      };
    } catch (error) {
      console.error('Erreur lors de la récupération des notifications:', error);
      return { 
        notifications: [], 
        unread_count: 0,
        pagination: {
          current_page: 1,
          last_page: 1,
          per_page: perPage,
          total: 0,
          has_more_pages: false
        }
      };
    }
  },

  // Récupérer uniquement les notifications non-lues
  getUnread: async (): Promise<{ notifications: Notification[] }> => {
    try {
      const response = await api.get('/api/v1/notifications/unread');
      console.log('API Response getUnread:', response.data);
      
      // Vérifier la structure de la réponse
      if (response.data && typeof response.data === 'object') {
        // Si c'est une réponse paginée Laravel directe
        if ('data' in response.data && Array.isArray(response.data.data)) {
          const paginatedData = response.data as LaravelPaginatedResponse;
          
          return {
            notifications: paginatedData.data
          };
        }
        
        // Si c'est déjà au bon format
        const result = response.data as any;
        if (Array.isArray(result.notifications)) {
          return { notifications: result.notifications };
        }
        
        // Si c'est directement un tableau
        if (Array.isArray(response.data)) {
          return { notifications: response.data };
        }
        
        console.warn('Structure de notifications unread inattendue:', response.data);
      }
      
      return { notifications: [] };
    } catch (error) {
      console.error('Erreur lors de la récupération des notifications non lues:', error);
      return { notifications: [] };
    }
  },

  // Compteur de notifications non-lues
  getUnreadCount: async (): Promise<UnreadCountResponse> => {
    try {
      const response = await api.get('/api/v1/notifications/unread-count');
      console.log('API Response getUnreadCount:', response.data);
      
      // Vérifier différents formats de réponse possibles
      if (response.data && typeof response.data === 'object') {
        const data = response.data as any;
        
        // Format { unread_count: number }
        if ('unread_count' in data && typeof data.unread_count === 'number') {
          return { unread_count: data.unread_count };
        }
        // Format { count: number }
        if ('count' in data && typeof data.count === 'number') {
          return { unread_count: data.count };
        }
        // Format { total: number }
        if ('total' in data && typeof data.total === 'number') {
          return { unread_count: data.total };
        }
      }
      
      // Si c'est juste un nombre
      if (typeof response.data === 'number') {
        return { unread_count: response.data };
      }
      
      return { unread_count: 0 };
    } catch (error) {
      console.error('Erreur lors de la récupération du compteur:', error);
      return { unread_count: 0 };
    }
  },

  // Marquer une notification comme lue
  markAsRead: async (id: string): Promise<ApiResponse> => {
    try {
      const response = await api.patch(`/api/v1/notifications/${id}/read`);
      return response.data as ApiResponse;
    } catch (error) {
      console.error('Erreur lors du marquage comme lu:', error);
      return { success: false, message: 'Erreur lors du marquage' };
    }
  },

  // Marquer toutes les notifications comme lues
  markAllAsRead: async (): Promise<ApiResponse> => {
    try {
      const response = await api.patch('/api/v1/notifications/mark-all-read');
      return response.data as ApiResponse;
    } catch (error) {
      console.error('Erreur lors du marquage global:', error);
      return { success: false, message: 'Erreur lors du marquage global' };
    }
  },

  // Supprimer une notification
  delete: async (id: string): Promise<ApiResponse> => {
    try {
      const response = await api.delete(`/api/v1/notifications/${id}`);
      return response.data as ApiResponse;
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      return { success: false, message: 'Erreur lors de la suppression' };
    }
  },

  // === MÉTHODES LEGACY (conservées pour compatibilité) ===
  
  fetchAll: async (): Promise<LegacyNotification[]> => {
    const response = await api.get('/api/v1/notifications');
    return response.data as LegacyNotification[];
  },

  fetchById: async (id: string): Promise<LegacyNotification> => {
    const response = await api.get(`/api/v1/notifications/${id}`);
    return response.data as LegacyNotification;
  },

  fetchUnread: async (): Promise<LegacyNotification[]> => {
    const response = await api.get('/api/v1/notifications/unread');
    return response.data as LegacyNotification[];
  },

  getLegacyUnreadCount: async (): Promise<number> => {
    const response = await api.get('/api/v1/notifications/unread/count');
    const data = response.data as { count: number };
    return data.count;
  },

  deleteAll: async (): Promise<void> => {
    await api.delete('/api/v1/notifications/all');
  },

  // Admin functions to send notifications
  sendToUser: async (data: {
    user_id: string;
    titre: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
    url?: string;
  }): Promise<LegacyNotification> => {
    const response = await api.post('/api/v1/notifications/send', data);
    return response.data as LegacyNotification;
  },

  sendToMultipleUsers: async (data: {
    user_ids: string[];
    titre: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
    url?: string;
  }): Promise<LegacyNotification[]> => {
    const response = await api.post('/api/v1/notifications/send-multiple', data);
    return response.data as LegacyNotification[];
  },

  sendToAllUsers: async (data: {
    titre: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
    url?: string;
  }): Promise<void> => {
    await api.post('/api/v1/notifications/send-all', data);
  }
};

export default notificationApi;
