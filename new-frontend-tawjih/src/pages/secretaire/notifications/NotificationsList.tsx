import React, { useState } from 'react';
import { Bell, CheckCircle, RefreshCw, Filter } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { NotificationItem } from '../../../components/ui/NotificationItem';
import { useNotifications } from '../../../hooks/useNotifications';
import { Notification } from '../../../services/notificationApi';

const SecretaireNotificationsList: React.FC = () => {
  const {
    notifications,
    unreadCount,
    loading,
    error,
    loadNotifications,
    loadUnreadNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification
  } = useNotifications();

  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const handleActionClick = (notification: Notification) => {
    // Gérer les actions spécifiques selon le type
    switch (notification.data.type) {
      case 'new_message':
        if (notification.data.data.message_id) {
          // Rediriger vers la messagerie
          window.location.href = `/secretaire/messagerie?message=${notification.data.data.message_id}`;
        }
        break;
      case 'profile_completion_reminder':
        if (notification.data.data.action_url) {
          window.location.href = notification.data.data.action_url;
        } else {
          window.location.href = '/secretaire/profil';
        }
        break;
      case 'new_abonnement':
        // Rediriger vers les paiements
        window.location.href = '/secretaire/paiements';
        break;
      default:
        // Action par défaut
        break;
    }
  };

  const filteredNotifications = filter === 'unread' 
    ? (Array.isArray(notifications) ? notifications.filter(n => !n.read_at && n.data.type !== 'new_message') : [])
    : (Array.isArray(notifications) ? notifications.filter(n => n.data.type !== 'new_message') : []);

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <h2 className="text-lg font-semibold text-red-800 mb-2">
              Erreur de chargement
            </h2>
            <p className="text-red-600 mb-4">{error}</p>
            <Button onClick={() => loadNotifications()} variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Réessayer
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* En-tête */}
        <div className="bg-white rounded-lg shadow-sm border mb-8 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Bell className="h-6 w-6 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">
                Notifications
              </h1>
              {unreadCount > 0 && (
                <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm font-medium">
                  {unreadCount} non lue{unreadCount > 1 ? 's' : ''}
                </span>
              )}
            </div>

            <div className="flex items-center space-x-2">
              <Button
                onClick={() => loadNotifications()}
                variant="outline"
                size="sm"
                disabled={loading}
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                Actualiser
              </Button>

              {unreadCount > 0 && (
                <Button
                  onClick={markAllAsRead}
                  variant="outline"
                  size="sm"
                  disabled={loading}
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Tout marquer comme lu
                </Button>
              )}
            </div>
          </div>

          {/* Filtres */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Afficher:</span>
            </div>
            
            <div className="flex space-x-2">
              <Button
                variant={filter === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('all')}
              >
                Toutes ({notifications.length})
              </Button>
              <Button
                variant={filter === 'unread' ? 'default' : 'outline'}
                size="sm"
                onClick={() => {
                  setFilter('unread');
                  if (filter !== 'unread') {
                    loadUnreadNotifications();
                  }
                }}
              >
                Non lues ({unreadCount})
              </Button>
            </div>
          </div>
        </div>

        {/* Liste des notifications */}
        <div className="space-y-4">
          {loading && notifications.length === 0 ? (
            <div className="bg-white rounded-lg shadow-sm border p-8 text-center">
              <RefreshCw className="h-8 w-8 text-gray-400 mx-auto mb-4 animate-spin" />
              <p className="text-gray-600">Chargement des notifications...</p>
            </div>
          ) : filteredNotifications.length === 0 ? (
            <div className="bg-white rounded-lg shadow-sm border p-8 text-center">
              <Bell className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {filter === 'unread' ? 'Aucune notification non lue' : 'Aucune notification'}
              </h3>
              <p className="text-gray-600 mb-4">
                {filter === 'unread' 
                  ? 'Toutes vos notifications ont été lues.'
                  : 'Vous n\'avez pas encore de notifications.'}
              </p>
            </div>
          ) : (
            filteredNotifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onMarkAsRead={markAsRead}
                onDelete={deleteNotification}
                onActionClick={handleActionClick}
              />
            ))
          )}
        </div>

        {/* Statistiques en bas */}
        {notifications.length > 0 && (
          <div className="mt-8 bg-white rounded-lg shadow-sm border p-4">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>
                Total: {notifications.length} notification{notifications.length > 1 ? 's' : ''}
              </span>
              <span>
                Non lues: {unreadCount}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SecretaireNotificationsList;
