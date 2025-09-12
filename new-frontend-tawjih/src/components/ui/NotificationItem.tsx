import React from 'react';
import { 
  MessageCircle, 
  CreditCard, 
  User, 
  Info, 
  X,
  ExternalLink
} from 'lucide-react';
import { Notification } from '../../services/notificationApi';

interface NotificationItemProps {
  notification: Notification;
  onMarkAsRead?: (id: string) => void;
  onDelete?: (id: string) => void;
  onActionClick?: (notification: Notification) => void;
  compact?: boolean;
}

const getNotificationIcon = (type: string) => {
  switch (type) {
    case 'new_message':
      return <MessageCircle className="h-5 w-5 text-blue-500" />;
    case 'new_abonnement':
      return <CreditCard className="h-5 w-5 text-green-500" />;
    case 'profile_completion_reminder':
      return <User className="h-5 w-5 text-orange-500" />;
    default:
      return <Info className="h-5 w-5 text-gray-500" />;
  }
};

const getNotificationColor = (isRead: boolean) => {
  const baseColor = isRead ? 'bg-gray-50' : 'bg-blue-50';
  const borderColor = isRead ? 'border-gray-200' : 'border-blue-200';
  
  return `${baseColor} ${borderColor}`;
};

const formatRelativeTime = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
  
  if (diffInMinutes < 1) return 'À l\'instant';
  if (diffInMinutes < 60) return `Il y a ${diffInMinutes}min`;
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `Il y a ${diffInHours}h`;
  
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) return `Il y a ${diffInDays}j`;
  
  return date.toLocaleDateString('fr-FR');
};

export const NotificationItem: React.FC<NotificationItemProps> = ({
  notification,
  onMarkAsRead,
  onDelete,
  onActionClick,
  compact = false
}) => {
  const isRead = notification.read_at !== null;
  const hasAction = notification.data.data.action_url || onActionClick;

  const handleClick = () => {
    if (!isRead && onMarkAsRead) {
      onMarkAsRead(notification.id);
    }
    
    if (onActionClick) {
      onActionClick(notification);
    } else if (notification.data.data.action_url) {
      window.location.href = notification.data.data.action_url;
    }
  };

  return (
    <div
      className={`border rounded-lg p-4 transition-all duration-200 hover:shadow-md ${getNotificationColor(
        isRead
      )} ${hasAction ? 'cursor-pointer' : ''} ${compact ? 'p-3' : ''}`}
      onClick={hasAction ? handleClick : undefined}
    >
      <div className="flex items-start space-x-3">
        {/* Icône */}
        <div className="flex-shrink-0 mt-1">
          {getNotificationIcon(notification.data.type)}
        </div>

        {/* Contenu */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h4 className={`text-sm font-medium text-gray-900 ${compact ? 'text-xs' : ''}`}>
                {notification.data.title}
              </h4>
              <p className={`text-sm text-gray-600 mt-1 ${compact ? 'text-xs' : ''}`}>
                {notification.data.message}
              </p>
              
              {/* Données additionnelles */}
              {notification.data.data.sender_name && (
                <p className="text-xs text-gray-500 mt-1">
                  De: {notification.data.data.sender_name}
                </p>
              )}
              
              {notification.data.data.completion_percentage && (
                <p className="text-xs text-gray-500 mt-1">
                  Progression: {notification.data.data.completion_percentage}%
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-2 ml-4">
              {!isRead && (
                <span className="h-2 w-2 bg-blue-500 rounded-full"></span>
              )}
              
              {hasAction && (
                <ExternalLink className="h-4 w-4 text-gray-400" />
              )}
              
              {onDelete && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(notification.id);
                  }}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                  aria-label="Supprimer la notification"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Horodatage */}
          <div className="flex items-center justify-between mt-2">
            <span className={`text-xs text-gray-500 ${compact ? 'text-xs' : ''}`}>
              {formatRelativeTime(notification.created_at)}
            </span>
            
            {!isRead && onMarkAsRead && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onMarkAsRead(notification.id);
                }}
                className="text-xs text-blue-600 hover:text-blue-800 transition-colors"
              >
                Marquer comme lu
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationItem;
