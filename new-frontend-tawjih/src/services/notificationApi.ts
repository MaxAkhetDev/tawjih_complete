// Type pour l'envoi d'une notification à un utilisateur
export interface SendNotificationData {
  user_id: string;
  titre: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  url?: string;
}
import api from './api';

export interface Notification {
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

export const notificationApi = {
  fetchAll: async (): Promise<Notification[]> => {
    const response = await api.get('/api/v1/notifications');
    return response.data as Notification[];
  },

  fetchById: async (id: string): Promise<Notification> => {
    const response = await api.get(`/api/v1/notifications/${id}`);
    return response.data as Notification;
  },

  fetchUnread: async (): Promise<Notification[]> => {
    const response = await api.get('/api/v1/notifications/unread');
    return response.data as Notification[];
  },

  getUnreadCount: async (): Promise<number> => {
    const response = await api.get('/api/v1/notifications/unread/count');
    const data = response.data as { count: number };
    return data.count;
  },

  markAsRead: async (id: string): Promise<Notification> => {
    const response = await api.patch(`/api/v1/notifications/${id}/read`);
    return response.data as Notification;
  },

  markAllAsRead: async (): Promise<void> => {
    await api.patch('/api/v1/notifications/mark-all-read');
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/api/v1/notifications/${id}`);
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
  }): Promise<Notification> => {
    const response = await api.post('/api/v1/notifications/send', data);
    return response.data as Notification;
  },

  sendToMultipleUsers: async (data: {
    user_ids: string[];
    titre: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
    url?: string;
  }): Promise<Notification[]> => {
    const response = await api.post('/api/v1/notifications/send-multiple', data);
    return response.data as Notification[];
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
