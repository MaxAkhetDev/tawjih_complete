import { useCallback, useEffect, useRef } from 'react';

interface BrowserNotificationOptions {
  title: string;
  body: string;
  icon?: string;
  badge?: string;
  tag?: string;
  requireInteraction?: boolean;
}

export const useBrowserNotifications = () => {
  const permissionRef = useRef<NotificationPermission>('default');

  // Demander la permission pour les notifications
  const requestPermission = useCallback(async (): Promise<NotificationPermission> => {
    if (!('Notification' in window)) {
      console.warn('Ce navigateur ne supporte pas les notifications de bureau.');
      return 'denied';
    }

    let permission = Notification.permission;

    if (permission === 'default') {
      permission = await Notification.requestPermission();
    }

    permissionRef.current = permission;
    return permission;
  }, []);

  // Afficher une notification
  const showNotification = useCallback(
    async (options: BrowserNotificationOptions): Promise<Notification | null> => {
      const permission = await requestPermission();

      if (permission !== 'granted') {
        console.warn('Permission de notification refusée');
        return null;
      }

      try {
        const notification = new Notification(options.title, {
          body: options.body,
          icon: options.icon || '/favicon.ico',
          badge: options.badge || '/favicon.ico',
          tag: options.tag || 'tawjih-notification',
          requireInteraction: options.requireInteraction || false,
          silent: false,
        });

        // Auto-close après 5 secondes si pas d'interaction requise
        if (!options.requireInteraction) {
          setTimeout(() => {
            notification.close();
          }, 5000);
        }

        return notification;
      } catch (error) {
        console.error('Erreur lors de l\'affichage de la notification:', error);
        return null;
      }
    },
    [requestPermission]
  );

  // Vérifier les permissions au montage
  useEffect(() => {
    if ('Notification' in window) {
      permissionRef.current = Notification.permission;
    }
  }, []);

  return {
    permission: permissionRef.current,
    requestPermission,
    showNotification,
    isSupported: 'Notification' in window,
  };
};
