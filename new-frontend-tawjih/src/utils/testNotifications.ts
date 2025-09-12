// Utilitaire de test pour les notifications
// Fichier temporaire pour tester le système de notifications

import { notificationApi } from '../services/notificationApi';

export const testNotifications = {
  // Afficher la structure des données reçues
  async logApiStructure() {
    console.log('=== TEST DES NOTIFICATIONS ===');
    
    try {
      console.log('\n1. Test getAll():');
      const allNotifications = await notificationApi.getAll();
      console.log('Structure retournée:', allNotifications);
      console.log('Nombre de notifications:', allNotifications.notifications.length);
      console.log('Nombre non lues:', allNotifications.unread_count);

      console.log('\n2. Test getUnread():');
      const unreadNotifications = await notificationApi.getUnread();
      console.log('Structure retournée:', unreadNotifications);
      console.log('Nombre de notifications non lues:', unreadNotifications.notifications.length);

      console.log('\n3. Test getUnreadCount():');
      const unreadCount = await notificationApi.getUnreadCount();
      console.log('Compteur non lues:', unreadCount);

    } catch (error) {
      console.error('Erreur lors du test:', error);
    }
  },

  // Tester les différentes méthodes
  async testAllMethods() {
    console.log('=== TEST COMPLET DES MÉTHODES ===');
    
    // Test de chargement
    await this.logApiStructure();
    
    // Si il y a des notifications, tester les actions
    const notifications = await notificationApi.getAll();
    
    if (notifications.notifications.length > 0) {
      const firstNotification = notifications.notifications[0];
      
      console.log('\n4. Test markAsRead():');
      if (!firstNotification.read_at) {
        const markResult = await notificationApi.markAsRead(firstNotification.id);
        console.log('Résultat markAsRead:', markResult);
      } else {
        console.log('Première notification déjà lue');
      }
      
      console.log('\n5. Test markAllAsRead():');
      const markAllResult = await notificationApi.markAllAsRead();
      console.log('Résultat markAllAsRead:', markAllResult);
    } else {
      console.log('\nAucune notification disponible pour tester les actions');
    }
  }
};

// Pour utiliser dans la console du navigateur :
// import { testNotifications } from './utils/testNotifications';
// testNotifications.logApiStructure();
