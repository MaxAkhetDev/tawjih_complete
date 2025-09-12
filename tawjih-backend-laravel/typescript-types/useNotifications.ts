// hooks/useNotifications.ts
import { useState, useEffect, useCallback } from 'react';
import { Notification, NotificationResponse } from '../types/notifications';
import { notificationService } from '../services/notificationService';

interface UseNotificationsReturn {
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  error: string | null;
  hasMorePages: boolean;
  currentPage: number;
  // Actions
  loadNotifications: (page?: number) => Promise<void>;
  loadMoreNotifications: () => Promise<void>;
  markAsRead: (notificationId: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  deleteNotification: (notificationId: string) => Promise<void>;
  refreshUnreadCount: () => Promise<void>;
}

export default function useNotifications(
  autoRefresh: boolean = true,
  refreshInterval: number = 30000
): UseNotificationsReturn {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMorePages, setHasMorePages] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Charger les notifications
  const loadNotifications = useCallback(async (page: number = 1) => {
    try {
      setLoading(true);
      setError(null);
      
      const response: NotificationResponse = await notificationService.getAllNotifications(page);
      
      if (page === 1) {
        setNotifications(response.notifications);
      } else {
        setNotifications(prev => [...prev, ...response.notifications]);
      }
      
      setUnreadCount(response.unread_count);
      setHasMorePages(response.pagination.has_more_pages);
      setCurrentPage(response.pagination.current_page);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors du chargement');
      console.error('Erreur chargement notifications:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Charger plus de notifications (pagination)
  const loadMoreNotifications = useCallback(async () => {
    if (!hasMorePages || loading) return;
    await loadNotifications(currentPage + 1);
  }, [hasMorePages, loading, currentPage, loadNotifications]);

  // Marquer comme lue
  const markAsRead = useCallback(async (notificationId: string) => {
    try {
      await notificationService.markAsRead(notificationId);
      
      // Mettre à jour l'état local
      setNotifications(prev => 
        prev.map(notif => 
          notif.id === notificationId 
            ? { ...notif, read_at: new Date().toISOString() }
            : notif
        )
      );
      
      // Décrémenter le compteur si la notification était non-lue
      setUnreadCount(prev => {
        const notification = notifications.find(n => n.id === notificationId);
        return notification && !notification.read_at ? Math.max(0, prev - 1) : prev;
      });
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors du marquage');
      console.error('Erreur markAsRead:', err);
    }
  }, [notifications]);

  // Marquer toutes comme lues
  const markAllAsRead = useCallback(async () => {
    try {
      await notificationService.markAllAsRead();
      
      // Mettre à jour l'état local
      const now = new Date().toISOString();
      setNotifications(prev => 
        prev.map(notif => ({ ...notif, read_at: now }))
      );
      setUnreadCount(0);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors du marquage');
      console.error('Erreur markAllAsRead:', err);
    }
  }, []);

  // Supprimer une notification
  const deleteNotification = useCallback(async (notificationId: string) => {
    try {
      await notificationService.deleteNotification(notificationId);
      
      // Retirer de l'état local
      const notification = notifications.find(n => n.id === notificationId);
      setNotifications(prev => prev.filter(notif => notif.id !== notificationId));
      
      // Ajuster le compteur si nécessaire
      if (notification && !notification.read_at) {
        setUnreadCount(prev => Math.max(0, prev - 1));
      }
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la suppression');
      console.error('Erreur deleteNotification:', err);
    }
  }, [notifications]);

  // Rafraîchir uniquement le compteur
  const refreshUnreadCount = useCallback(async () => {
    try {
      const response = await notificationService.getUnreadCount();
      setUnreadCount(response.unread_count);
    } catch (err) {
      console.error('Erreur refresh count:', err);
    }
  }, []);

  // Chargement initial
  useEffect(() => {
    loadNotifications(1);
  }, [loadNotifications]);

  // Auto-refresh du compteur
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      refreshUnreadCount();
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [autoRefresh, refreshInterval, refreshUnreadCount]);

  return {
    notifications,
    unreadCount,
    loading,
    error,
    hasMorePages,
    currentPage,
    loadNotifications,
    loadMoreNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    refreshUnreadCount,
  };
}
