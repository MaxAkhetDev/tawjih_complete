import React, { useState, useRef, useEffect } from 'react';
import { Bell, X, Eye, Trash2, ExternalLink } from 'lucide-react';
import { Button } from './Button';
import { NotificationBadge } from './NotificationBadge';
import { useNotifications } from '../../hooks/useNotifications';
import { Notification } from '../../services/notificationApi';

interface NotificationDropdownProps {
  onViewAll?: () => void;
}

export const NotificationDropdown: React.FC<NotificationDropdownProps> = ({ onViewAll }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  const {
    notifications,
    unreadCount,
    loading,
    hasMorePages,
    loadUnreadNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification
  } = useNotifications();

  // Fermer le dropdown quand on clique à l'extérieur
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Prendre les 5 notifications les plus récentes avec vérification de sécurité
  const recentNotifications = Array.isArray(notifications) ? notifications.slice(0, 5) : [];

  const handleNotificationClick = (notification: Notification) => {
    // Marquer comme lu s'il ne l'est pas déjà
    if (!notification.read_at) {
      markAsRead(notification.id);
    }

    // Gérer les actions spécifiques selon le type
    switch (notification.data.type) {
      case 'new_message':
        if (notification.data.data.message_id) {
          window.location.href = `/student/messages?message=${notification.data.data.message_id}`;
        }
        break;
      case 'profile_completion_reminder':
        if (notification.data.data.action_url) {
          window.location.href = notification.data.data.action_url;
        } else {
          window.location.href = '/student/profile';
        }
        break;
      case 'new_abonnement':
        window.location.href = '/student/abonnements';
        break;
      default:
        break;
    }
    
    setIsOpen(false);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 1) return 'À l\'instant';
    if (diffMins < 60) return `Il y a ${diffMins} min`;
    if (diffHours < 24) return `Il y a ${diffHours}h`;
    if (diffDays < 7) return `Il y a ${diffDays}j`;
    return date.toLocaleDateString('fr-FR');
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'new_message':
        return '💬';
      case 'new_abonnement':
        return '🎯';
      case 'profile_completion_reminder':
        return '📝';
      default:
        return '🔔';
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bouton de notification */}
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          if (!isOpen) {
            loadUnreadNotifications();
          }
        }}
        className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label="Notifications"
      >
        <NotificationBadge />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-96 bg-white rounded-lg shadow-lg border border-gray-200 z-50 max-h-96 overflow-hidden">
          {/* En-tête */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">
                Notifications
                {unreadCount > 0 && (
                  <span className="ml-2 bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-medium">
                    {unreadCount} non lue{unreadCount > 1 ? 's' : ''}
                  </span>
                )}
              </h3>
              
              <div className="flex items-center space-x-2">
                {unreadCount > 0 && (
                  <Button
                    onClick={() => {
                      markAllAsRead();
                    }}
                    variant="ghost"
                    size="sm"
                    className="text-xs"
                  >
                    <Eye className="h-3 w-3 mr-1" />
                    Tout lire
                  </Button>
                )}
                
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <X className="h-4 w-4 text-gray-500" />
                </button>
              </div>
            </div>
          </div>

          {/* Contenu */}
          <div className="max-h-80 overflow-y-auto">
            {loading && notifications.length === 0 ? (
              <div className="p-6 text-center">
                <div className="animate-spin h-6 w-6 border-2 border-blue-500 border-t-transparent rounded-full mx-auto mb-2"></div>
                <p className="text-sm text-gray-600">Chargement...</p>
              </div>
            ) : recentNotifications.length === 0 ? (
              <div className="p-6 text-center">
                <Bell className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Aucune notification</p>
              </div>
            ) : (
              <div>
                {recentNotifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors ${
                      !notification.read_at ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
                    }`}
                    onClick={() => handleNotificationClick(notification)}
                  >
                    <div className="flex items-start space-x-3">
                      <span className="text-lg flex-shrink-0 mt-0.5">
                        {getNotificationIcon(notification.data.type)}
                      </span>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2">
                          <p className={`text-sm font-medium text-gray-900 truncate ${
                            !notification.read_at ? 'font-semibold' : ''
                          }`}>
                            {notification.data.title}
                          </p>
                          {!notification.read_at && (
                            <span className="h-2 w-2 bg-blue-500 rounded-full flex-shrink-0"></span>
                          )}
                        </div>
                        
                        <p className="text-sm text-gray-600 line-clamp-2 mt-1">
                          {notification.data.message}
                        </p>
                        
                        <p className="text-xs text-gray-500 mt-2">
                          {formatDate(notification.created_at)}
                        </p>
                      </div>

                      {/* Actions rapides */}
                      <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {!notification.read_at && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              markAsRead(notification.id);
                            }}
                            className="p-1 hover:bg-gray-200 rounded"
                            title="Marquer comme lu"
                          >
                            <Eye className="h-3 w-3 text-gray-500" />
                          </button>
                        )}
                        
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteNotification(notification.id);
                          }}
                          className="p-1 hover:bg-gray-200 rounded"
                          title="Supprimer"
                        >
                          <Trash2 className="h-3 w-3 text-gray-500" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Pied */}
          {recentNotifications.length > 0 && (
            <div className="p-3 border-t border-gray-200 bg-gray-50">
              <Button
                onClick={() => {
                  setIsOpen(false);
                  onViewAll?.();
                }}
                variant="ghost"
                size="sm"
                className="w-full justify-center text-sm"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Voir toutes les notifications
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
