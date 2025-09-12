import { useEffect, useRef, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { useBrowserNotifications } from './useBrowserNotifications';
import { useNotifications } from './useNotifications';
import NotificationConfig from '../config/notificationConfig';

interface NotificationSound {
  play: () => void;
  volume: number;
}

export const useNotificationWatcher = () => {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const { showNotification } = useBrowserNotifications();
  const { notifications, loadUnreadNotifications } = useNotifications();
  
  const lastNotificationCountRef = useRef<number>(0);
  const intervalRef = useRef<number | null>(null);
  const soundRef = useRef<NotificationSound | null>(null);

  // Créer le son de notification
  const initializeSound = useCallback(() => {
    try {
      // Utiliser le son par défaut de la configuration
      const audio = new Audio(NotificationConfig.sounds.default);
      audio.volume = 0.5;
      soundRef.current = {
        play: () => audio.play().catch(() => {}), // Ignore les erreurs de lecture
        volume: 0.5
      };
    } catch (error) {
      console.warn('Impossible de charger le son de notification:', error);
    }
  }, []);

  // Afficher une notification pour une nouvelle notification reçue
  const showNewNotificationAlert = useCallback(
    async (notificationData: any) => {
      // Jouer le son
      if (soundRef.current) {
        soundRef.current.play();
      }

      // Utiliser la configuration pour préparer le contenu
      const notificationType = notificationData?.data?.type || 'default';
      const messageConfig = NotificationConfig.messages[notificationType as keyof typeof NotificationConfig.messages];
      
      let title = 'Nouvelle notification';
      let body = 'Vous avez reçu une nouvelle notification.';
      let icon = NotificationConfig.icons.default;

      if (messageConfig) {
        title = messageConfig.title;
        body = messageConfig.getBody(notificationData?.data?.data);
      } else if (notificationData?.data) {
        title = notificationData.data.title || title;
        body = notificationData.data.message || body;
      }

      // Choisir l'icône appropriée
      if (NotificationConfig.icons[notificationType as keyof typeof NotificationConfig.icons]) {
        icon = NotificationConfig.icons[notificationType as keyof typeof NotificationConfig.icons];
      }

      // Afficher la notification du navigateur
      const browserNotification = await showNotification({
        title,
        body,
        icon,
        tag: `notification-${notificationData.id || Date.now()}`,
        requireInteraction: false,
      });

      // Ajouter un click handler pour rediriger
      if (browserNotification) {
        browserNotification.onclick = () => {
          window.focus();
          
          // Utiliser la configuration pour la redirection
          const role = user?.role || 'student';
          const redirectUrl = NotificationConfig.getRedirectUrl(
            role, 
            notificationType, 
            notificationData?.data?.data
          );
          
          window.location.href = redirectUrl;
          browserNotification.close();
        };

        // Auto-close après la durée configurée
        setTimeout(() => {
          browserNotification.close();
        }, NotificationConfig.displayDuration);
      }
    },
    [showNotification, user?.role]
  );

  // Vérifier les nouvelles notifications périodiquement
  const checkForNewNotifications = useCallback(async () => {
    if (!isAuthenticated) return;

    try {
      // Charger les notifications non lues
      await loadUnreadNotifications();
      
      // Comparer avec le compte précédent
      const currentCount = notifications.filter(n => !n.read_at).length;
      
      if (currentCount > lastNotificationCountRef.current) {
        // Il y a de nouvelles notifications
        const newNotificationsCount = currentCount - lastNotificationCountRef.current;
        
        // Afficher une notification pour chaque nouvelle notification
        const unreadNotifications = notifications
          .filter(n => !n.read_at)
          .slice(0, newNotificationsCount);
          
        for (const notification of unreadNotifications) {
          await showNewNotificationAlert(notification);
        }
      }
      
      lastNotificationCountRef.current = currentCount;
    } catch (error) {
      console.error('Erreur lors de la vérification des notifications:', error);
    }
  }, [isAuthenticated, notifications, loadUnreadNotifications, showNewNotificationAlert]);

  // Démarrer/arrêter la surveillance
  const startWatching = useCallback(() => {
    if (intervalRef.current) return; // Déjà en cours

    // Vérification initiale
    checkForNewNotifications();
    
    // Vérifier selon l'intervalle configuré
    intervalRef.current = setInterval(checkForNewNotifications, NotificationConfig.checkInterval) as unknown as number;
  }, [checkForNewNotifications]);

  const stopWatching = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Démarrer automatiquement quand l'utilisateur est connecté
  useEffect(() => {
    if (isAuthenticated) {
      initializeSound();
      startWatching();
    } else {
      stopWatching();
    }

    return () => {
      stopWatching();
    };
  }, [isAuthenticated, initializeSound, startWatching, stopWatching]);

  // Nettoyer à la déstruction du composant
  useEffect(() => {
    return () => {
      stopWatching();
    };
  }, [stopWatching]);

  return {
    startWatching,
    stopWatching,
    isWatching: intervalRef.current !== null,
  };
};
