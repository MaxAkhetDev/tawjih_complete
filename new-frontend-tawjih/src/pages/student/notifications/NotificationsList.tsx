// @ts-nocheck
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Bell, CheckCircle, AlertCircle, Info, AlertTriangle, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fetchNotifications, markAsRead, deleteNotification, markAllAsRead } from '../../../store/slices/notificationSlice';

const NotificationItem = ({ notification, onMarkAsRead, onDelete }) => {
  const getIcon = () => {
    switch (notification.type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'error':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      default:
        return <Info className="h-5 w-5 text-blue-500" />;
    }
  };

  const getBorderColor = () => {
    switch (notification.type) {
      case 'success':
        return 'border-l-green-400 bg-green-50';
      case 'warning':
        return 'border-l-yellow-400 bg-yellow-50';
      case 'error':
        return 'border-l-red-400 bg-red-50';
      default:
        return 'border-l-blue-400 bg-blue-50';
    }
  };

  return (
    <div className={`border-l-4 rounded-md p-4 mb-4 ${getBorderColor()} ${
      !notification.lu ? 'ring-2 ring-blue-200' : ''
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0 mt-0.5">
            {getIcon()}
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <h3 className="text-sm font-medium text-gray-900">
                {notification.titre}
              </h3>
              {!notification.lu && (
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              )}
            </div>
            <p className="mt-1 text-sm text-gray-700">
              {notification.message}
            </p>
            <div className="mt-2 flex items-center space-x-4 text-xs text-gray-500">
              <span>{new Date(notification.date).toLocaleString('fr-FR')}</span>
              {notification.lien && (
                <Link 
                  to={notification.lien}
                  className="flex items-center text-blue-600 hover:text-blue-800"
                  onClick={() => !notification.lu && onMarkAsRead(notification.id)}
                >
                  <ExternalLink className="h-3 w-3 mr-1" />
                  Voir détails
                </Link>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {!notification.lu && (
            <button
              onClick={() => onMarkAsRead(notification.id)}
              className="text-xs text-blue-600 hover:text-blue-800 font-medium"
            >
              Marquer comme lu
            </button>
          )}
          <button
            onClick={() => onDelete(notification.id)}
            className="text-xs text-red-600 hover:text-red-800 font-medium"
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
};

const NotificationsList = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { items, unreadCount, loading } = useSelector(state => state.notification);

  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);

  const handleMarkAsRead = (id) => {
    dispatch(markAsRead(id));
  };

  const handleDelete = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette notification ?')) {
      dispatch(deleteNotification(id));
    }
  };

  const handleMarkAllAsRead = () => {
    dispatch(markAllAsRead());
  };

  // Group notifications by date
  const groupedNotifications = items.reduce((groups, notification) => {
    const date = new Date(notification.date).toDateString();
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(notification);
    return groups;
  }, {});

  const formatGroupDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    
    if (dateString === today) return "Aujourd'hui";
    if (dateString === yesterday) return "Hier";
    return date.toLocaleDateString('fr-FR', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <Bell className="h-6 w-6 mr-2" />
            Notifications
            {unreadCount > 0 && (
              <span className="ml-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </h1>
          <p className="text-gray-600">Restez informé de l'actualité de vos candidatures</p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllAsRead}
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
          >
            Tout marquer comme lu
          </button>
        )}
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <Bell className="h-5 w-5 text-blue-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-gray-600">Total</p>
              <p className="text-lg font-bold text-blue-600">{items.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <Bell className="h-5 w-5 text-red-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-gray-600">Non lues</p>
              <p className="text-lg font-bold text-red-600">{unreadCount}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-gray-600">Succès</p>
              <p className="text-lg font-bold text-green-600">
                {items.filter(n => n.type === 'success').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <AlertTriangle className="h-5 w-5 text-yellow-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-gray-600">Alertes</p>
              <p className="text-lg font-bold text-yellow-600">
                {items.filter(n => n.type === 'warning').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        {items.length === 0 ? (
          <div className="text-center py-8">
            <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Aucune notification
            </h3>
            <p className="text-gray-600">
              Vous recevrez ici toutes vos notifications importantes
            </p>
          </div>
        ) : (
          Object.entries(groupedNotifications).map(([date, notifications]) => (
            <div key={date} className="mb-6">
              <h3 className="text-sm font-medium text-gray-900 mb-3 border-b border-gray-200 pb-2">
                {formatGroupDate(date)}
              </h3>
              {notifications.map((notification) => (
                <NotificationItem
                  key={notification.id}
                  notification={notification}
                  onMarkAsRead={handleMarkAsRead}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationsList;