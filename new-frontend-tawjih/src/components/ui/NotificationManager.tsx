import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { useNotificationWatcher } from '../../hooks/useNotificationWatcher';
import NotificationPermissionBanner from './NotificationPermissionBanner';

const NotificationManager: React.FC = () => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  
  // Démarrer automatiquement la surveillance des notifications
  useNotificationWatcher();

  // Ne pas afficher le banner si l'utilisateur n'est pas connecté
  if (!isAuthenticated) {
    return null;
  }

  return <NotificationPermissionBanner />;
};

export default NotificationManager;
