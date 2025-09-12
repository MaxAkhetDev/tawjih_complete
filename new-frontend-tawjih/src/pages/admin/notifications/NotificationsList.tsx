import React from 'react';
import { Bell, CheckCircle, RefreshCw, Filter } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { NotificationItem } from '../../../components/ui/NotificationItem';
import { useNotifications } from '../../../hooks/useNotifications';
import { Notification } from '../../../services/notificationApi';

const AdminNotificationsList: React.FC = () => {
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

  const [filter, setFilter] = React.useState<'all' | 'unread'>('all');

  const handleActionClick = (notification: Notification) => {
    // Gérer les actions spécifiques pour l'admin
    switch (notification.data.type) {
      case 'new_message':
        window.location.href = '/admin/messages';
        break;
      case 'profile_completion_reminder':
        // Rediriger vers la gestion des étudiants
        window.location.href = '/admin/etudiants';
        break;
      case 'new_abonnement':
        window.location.href = '/admin/abonnements';
        break;
      default:
        break;
    }
  };

  const filteredNotifications = filter === 'unread' 
    ? (Array.isArray(notifications) ? notifications.filter(n => !n.read_at) : [])
    : (Array.isArray(notifications) ? notifications : []);

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4 max-w-6xl">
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
      <div className="container mx-auto px-4 max-w-6xl">
        {/* En-tête Admin */}
        <div className="bg-white rounded-lg shadow-sm border mb-8 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <Bell className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Notifications Administration
                </h1>
                <p className="text-sm text-gray-600">
                  Gérez les notifications système et utilisateurs
                </p>
              </div>
              {unreadCount > 0 && (
                <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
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
                  variant="default"
                  size="sm"
                  disabled={loading}
                  className="bg-red-600 hover:bg-red-700"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Tout marquer comme lu
                </Button>
              )}
            </div>
          </div>

          {/* Statistiques Admin */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-red-50 rounded-lg p-4 border border-red-200">
              <div className="flex items-center">
                <Bell className="h-5 w-5 text-red-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-red-900">Total</p>
                  <p className="text-lg font-bold text-red-600">{notifications.length}</p>
                </div>
              </div>
            </div>
            <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
              <div className="flex items-center">
                <Bell className="h-5 w-5 text-orange-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-orange-900">Non lues</p>
                  <p className="text-lg font-bold text-orange-600">{unreadCount}</p>
                </div>
              </div>
            </div>
            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-green-900">Messages</p>
                  <p className="text-lg font-bold text-green-600">
                    {notifications.filter(n => n.data.type === 'new_message').length}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <div className="flex items-center">
                <Bell className="h-5 w-5 text-blue-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-blue-900">Abonnements</p>
                  <p className="text-lg font-bold text-blue-600">
                    {notifications.filter(n => n.data.type === 'new_abonnement').length}
                  </p>
                </div>
              </div>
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
                className={filter === 'all' ? 'bg-red-600 hover:bg-red-700' : ''}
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
                className={filter === 'unread' ? 'bg-red-600 hover:bg-red-700' : ''}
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
                  ? 'Toutes les notifications ont été traitées.'
                  : 'Aucune notification système disponible.'}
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
                Total: {notifications.length} notification{notifications.length > 1 ? 's' : ''} système
              </span>
              <span>
                Administration: {unreadCount} non lue{unreadCount > 1 ? 's' : ''}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminNotificationsList;
