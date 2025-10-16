import { useState, useEffect, useCallback } from 'react';
import { notificationApi, type Notification, type NotificationResponse } from '../services/notificationApi';

interface UseNotificationsReturn {
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  error: string | null;
  hasMorePages: boolean;
  currentPage: number;
  loadNotifications: (page?: number) => Promise<void>;
  loadMoreNotifications: () => Promise<void>;
  loadUnreadNotifications: () => Promise<void>;
  refreshUnreadCount: () => Promise<void>;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  deleteNotification: (id: string) => Promise<void>;
  deleteAllNotifications: () => Promise<void>;
}

export const useNotifications = (
  autoRefresh: boolean = false,
  refreshInterval: number = 30000
): UseNotificationsReturn => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMorePages, setHasMorePages] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Charger toutes les notifications avec pagination
  const loadNotifications = useCallback(async (page: number = 1) => {
    try {
      setLoading(true);
      setError(null);
      
      const response: NotificationResponse = await notificationApi.getAll(page);
      
      if (page === 1) {
        setNotifications(response.notifications);
      } else {
        setNotifications(prev => [...prev, ...response.notifications]);
      }
      
      setUnreadCount(response.unread_count);
      setHasMorePages(response.pagination.has_more_pages);
      setCurrentPage(response.pagination.current_page);
      
    } catch (err: any) {
      setError(err.message || 'Erreur lors du chargement des notifications');
      console.error('Erreur notifications:', err);
      setNotifications([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Charger plus de notifications (pagination)
  const loadMoreNotifications = useCallback(async () => {
    if (!hasMorePages || loading) return;
    await loadNotifications(currentPage + 1);
  }, [hasMorePages, loading, currentPage, loadNotifications]);

  // Charger seulement les notifications non lues
  const loadUnreadNotifications = useCallback(async () => {
    try {
      setError(null);
      const response = await notificationApi.getUnread();
      
      const notificationsArray = Array.isArray(response.notifications) 
        ? response.notifications 
        : [];
      
      setUnreadCount(notificationsArray.filter((n: Notification) => !n.read_at).length);
      
      if (notifications.length === 0) {
        setNotifications(notificationsArray);
      }
      
    } catch (err: any) {
      setError(err.message || 'Erreur lors du chargement des notifications');
      console.error('Erreur notifications non lues:', err);
    }
  }, [notifications.length]);

  // Rafraîchir uniquement le compteur de notifications non lues
  const refreshUnreadCount = useCallback(async () => {
    try {
      const response = await notificationApi.getUnreadCount();
      setUnreadCount(response.unread_count);
    } catch (err: any) {
      console.error('Erreur refresh count:', err);
    }
  }, []);

  // Marquer une notification comme lue
  const markAsRead = useCallback(async (id: string) => {
    try {
      await notificationApi.markAsRead(id);
      
      setNotifications(prev => 
        prev.map(notification => 
          notification.id === id 
            ? { ...notification, read_at: new Date().toISOString() }
            : notification
        )
      );
      
      setUnreadCount(prev => Math.max(0, prev - 1));
      
    } catch (err: any) {
      setError(err.message || 'Erreur lors du marquage comme lu');
      console.error('Erreur mark as read:', err);
    }
  }, []);

  // Marquer toutes les notifications comme lues
  const markAllAsRead = useCallback(async () => {
    try {
      await notificationApi.markAllAsRead();
      
      setNotifications(prev => 
        prev.map(notification => ({
          ...notification,
          read_at: notification.read_at || new Date().toISOString()
        }))
      );
      
      setUnreadCount(0);
      
    } catch (err: any) {
      setError(err.message || 'Erreur lors du marquage global');
      console.error('Erreur mark all as read:', err);
    }
  }, []);

  // Supprimer une notification
  const deleteNotification = useCallback(async (id: string) => {
    try {
      await notificationApi.delete(id);
      
      const deletedNotification = notifications.find(n => n.id === id);
      setNotifications(prev => prev.filter(notification => notification.id !== id));
      
      if (deletedNotification && !deletedNotification.read_at) {
        setUnreadCount(prev => Math.max(0, prev - 1));
      }
      
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la suppression');
      console.error('Erreur delete notification:', err);
    }
  }, [notifications]);

  // Supprimer toutes les notifications
  const deleteAllNotifications = useCallback(async () => {
    try {
      await notificationApi.deleteAll();
      
      setNotifications([]);
      setUnreadCount(0);
      
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la suppression globale');
      console.error('Erreur delete all notifications:', err);
    }
  }, []);

  // Auto-refresh si activé
  /*useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        refreshUnreadCount();
      }, refreshInterval);
      
      return () => clearInterval(interval);
    }
  }, [autoRefresh, refreshInterval, refreshUnreadCount]);*/

  // Charger les notifications au montage du composant
  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  return {
    notifications,
    unreadCount,
    loading,
    error,
    hasMorePages,
    currentPage,
    loadNotifications,
    loadMoreNotifications,
    loadUnreadNotifications,
    refreshUnreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    deleteAllNotifications
  };
};
