import api from './api';

export interface Message {
  id: string;
  expediteur_id: string;
  destinataire_id: string;
  objet: string;
  contenu: string;
  lu: boolean;
  date_envoi: string;
  expediteur?: {
    id: string;
    nom: string;
    prenom: string;
    email: string;
  };
  destinataire?: {
    id: string;
    nom: string;
    prenom: string;
    email: string;
  };
  created_at?: string;
  updated_at?: string;
}

export const messageApi = {
  fetchAll: async (): Promise<Message[]> => {
    const response = await api.get('/api/v1/messages');
    return response.data as Message[];
  },

  fetchById: async (id: string): Promise<Message> => {
    const response = await api.get(`/api/v1/messages/${id}`);
    return response.data as Message;
  },

  fetchInbox: async (): Promise<Message[]> => {
    const response = await api.get('/api/v1/messages/inbox');
    return response.data as Message[];
  },

  fetchSent: async (): Promise<Message[]> => {
    const response = await api.get('/api/v1/messages/sent');
    return response.data as Message[];
  },

  fetchUnread: async (): Promise<Message[]> => {
    const response = await api.get('/api/v1/messages/unread');
    return response.data as Message[];
  },

  send: async (data: {
    destinataire_id: string;
    objet: string;
    contenu: string;
  }): Promise<Message> => {
    const response = await api.post('/api/v1/messages', data);
    return response.data as Message;
  },

  markAsRead: async (id: string): Promise<Message> => {
    const response = await api.patch(`/api/v1/messages/${id}/read`);
    return response.data as Message;
  },

  markAsUnread: async (id: string): Promise<Message> => {
    const response = await api.patch(`/api/v1/messages/${id}/unread`);
    return response.data as Message;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/api/v1/messages/${id}`);
  },

  deleteMultiple: async (ids: string[]): Promise<void> => {
    await api.post('/api/v1/messages/delete-multiple', { ids });
  }
};
