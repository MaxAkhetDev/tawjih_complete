// types/notifications.ts
export interface NotificationData {
  type: string;
  title: string;
  message: string;
  icon: string;
  color: string;
  data: Record<string, any>;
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

export interface UnreadCountResponse {
  unread_count: number;
}

export interface UnreadNotificationsResponse {
  notifications: Notification[];
}

export interface ApiResponse<T = any> {
  success?: boolean;
  error?: string;
  message?: string;
  data?: T;
}

// Types spécifiques pour chaque type de notification
export interface NewMessageData {
  message_id: number;
  sender_id: number;
  sender_name: string;
  subject: string;
  action_url: string;
  created_at: string;
}

export interface NewAbonnementData {
  abonnement_id: number;
  etudiant_id: number;
  offre_id: number;
  montant: number;
  methode: string;
  action_url: string;
  created_at: string;
}

export interface ProfileCompletionData {
  completion_percentage: number;
  action_url: string;
  priority: 'low' | 'medium' | 'high';
  created_at: string;
}

export type NotificationTypes = 'new_message' | 'new_abonnement' | 'profile_completion_reminder';
