// services/notificationService.ts
import { 
  Notification, 
  NotificationResponse, 
  UnreadCountResponse, 
  UnreadNotificationsResponse,
  ApiResponse 
} from '../types/notifications';

class NotificationService {
  private baseURL: string;
  private authToken: string | null = null;

  constructor(baseURL: string = 'http://localhost:8000/api/v1') {
    this.baseURL = baseURL;
  }

  setAuthToken(token: string): void {
    this.authToken = token;
  }

  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    if (this.authToken) {
      headers['Authorization'] = `Bearer ${this.authToken}`;
    }

    return headers;
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP Error: ${response.status}`);
    }
    return response.json();
  }

  // Récupérer toutes les notifications avec pagination
  async getAllNotifications(page: number = 1): Promise<NotificationResponse> {
    const response = await fetch(`${this.baseURL}/notifications?page=${page}`, {
      method: 'GET',
      headers: this.getHeaders(),
    });

    return this.handleResponse<NotificationResponse>(response);
  }

  // Récupérer uniquement les notifications non-lues
  async getUnreadNotifications(): Promise<UnreadNotificationsResponse> {
    const response = await fetch(`${this.baseURL}/notifications/unread`, {
      method: 'GET',
      headers: this.getHeaders(),
    });

    return this.handleResponse<UnreadNotificationsResponse>(response);
  }

  // Obtenir le compteur de notifications non-lues
  async getUnreadCount(): Promise<UnreadCountResponse> {
    const response = await fetch(`${this.baseURL}/notifications/unread-count`, {
      method: 'GET',
      headers: this.getHeaders(),
    });

    return this.handleResponse<UnreadCountResponse>(response);
  }

  // Marquer une notification comme lue
  async markAsRead(notificationId: string): Promise<ApiResponse> {
    const response = await fetch(`${this.baseURL}/notifications/${notificationId}/read`, {
      method: 'PATCH',
      headers: this.getHeaders(),
    });

    return this.handleResponse<ApiResponse>(response);
  }

  // Marquer toutes les notifications comme lues
  async markAllAsRead(): Promise<ApiResponse> {
    const response = await fetch(`${this.baseURL}/notifications/mark-all-read`, {
      method: 'PATCH',
      headers: this.getHeaders(),
    });

    return this.handleResponse<ApiResponse>(response);
  }

  // Supprimer une notification
  async deleteNotification(notificationId: string): Promise<ApiResponse> {
    const response = await fetch(`${this.baseURL}/notifications/${notificationId}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });

    return this.handleResponse<ApiResponse>(response);
  }
}

// Instance singleton
export const notificationService = new NotificationService();

// Hook React personnalisé pour les notifications
export { default as useNotifications } from './useNotifications';
