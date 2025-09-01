import api from './api';

// Types pour la messagerie
export interface Message {
  id: number;
  sender_id: number;
  receiver_id?: number; // null pour broadcast
  content: string;
  type: 'private' | 'broadcast';
  broadcast_recipients?: number[];
  is_read: boolean;
  read_at?: string;
  created_at: string;
  updated_at: string;
  sender: {
    id: number;
    first_name: string;
    last_name: string;
    email?: string;
    profile_picture?: string;
    role?: string;
  };
  receiver?: {
    id: number;
    first_name: string;
    last_name: string;
    email?: string;
    profile_picture?: string;
    role?: string;
  };
}

export interface Contact {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  profile_picture?: string;
  role: string;
  unread_count: number;
  last_message?: {
    content: string;
    created_at: string;
    is_sent_by_me: boolean;
  } | null;
  can_message?: boolean;
}

export interface Counselor {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  profile_picture?: string;
  role: string;
  unread_messages_count: number;
  last_message?: {
    content: string;
    created_at: string;
    is_sent_by_me: boolean;
  } | null;
  can_message: boolean;
}

export interface MessagesResponse {
  status: boolean;
  data: {
    data: Message[];
    current_page: number;
    last_page: number;
    total: number;
  };
}

export interface ContactsResponse {
  status: boolean;
  contacts: Contact[];
}

export interface CounselorResponse {
  status: boolean;
  conseiller: Counselor | null;
  message?: string;
}

export interface SendMessageResponse {
  status: boolean;
  message: string;
  data?: Message;
}

export interface ConversationResponse {
  status: boolean;
  data: {
    data: Message[];
    current_page: number;
    last_page: number;
    total: number;
  };
  conversation_with: {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    profile_picture?: string;
  };
}

export interface AvailableUsersResponse {
  status: boolean;
  users: Contact[];
  message?: string;
}

export interface UnreadCountResponse {
  status: boolean;
  unread_count: number;
}

export const messageApi = {
  // 1. Lister tous les messages de l'utilisateur
  getAllMessages: async (page = 1, perPage = 50): Promise<MessagesResponse> => {
    const response = await api.get(`/api/v1/messages/?page=${page}&per_page=${perPage}`);
    return response.data as MessagesResponse;
  },

  // 2. Envoyer un message privé
  sendPrivateMessage: async (data: { receiver_id: number; content: string }): Promise<SendMessageResponse> => {
    const response = await api.post('/api/v1/messages/send-private', data);
    return response.data as SendMessageResponse;
  },

  // 3. Envoyer un message broadcast (conseillers/admins uniquement)
  sendBroadcastMessage: async (data: { recipients: number[]; content: string }): Promise<SendMessageResponse> => {
    const response = await api.post('/api/v1/messages/send-broadcast', data);
    return response.data as SendMessageResponse;
  },

  // 4. Obtenir les infos du conseiller (étudiants uniquement)
  getMyCounselor: async (): Promise<CounselorResponse> => {
    const response = await api.get('/api/v1/messages/my-counselor');
    return response.data as CounselorResponse;
  },

  // 5. Voir la conversation avec un utilisateur
  getConversation: async (userId: number, page = 1, perPage = 50): Promise<ConversationResponse> => {
    const response = await api.get(`/api/v1/messages/conversation/${userId}?page=${page}&per_page=${perPage}`);
    return response.data as ConversationResponse;
  },

  // 6. Liste des contacts
  getContacts: async (): Promise<ContactsResponse> => {
    const response = await api.get('/api/v1/messages/contacts');
    return response.data as ContactsResponse;
  },

  // 7. Marquer comme lu
  markAsRead: async (messageIds: number[]): Promise<{ status: boolean; message: string; updated_count: number }> => {
    const response = await api.post('/api/v1/messages/mark-read', { message_ids: messageIds });
    return response.data as { status: boolean; message: string; updated_count: number };
  },

  // 8. Compter les messages non lus
  getUnreadCount: async (): Promise<UnreadCountResponse> => {
    const response = await api.get('/api/v1/messages/unread-count');
    return response.data as UnreadCountResponse;
  },

  // 9. Supprimer un message
  deleteMessage: async (messageId: number): Promise<{ status: boolean; message: string }> => {
    const response = await api.delete(`/api/v1/messages/${messageId}`);
    return response.data as { status: boolean; message: string };
  },

  // 10. Obtenir les utilisateurs disponibles pour nouvelle conversation
  getAvailableUsers: async (): Promise<AvailableUsersResponse> => {
    const response = await api.get('/api/v1/messages/available-users');
    return response.data as AvailableUsersResponse;
  }
};
