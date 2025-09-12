import React from 'react';
import { Bell } from 'lucide-react';
import { useNotifications } from '../../hooks/useNotifications';

interface NotificationBadgeProps {
  className?: string;
  onClick?: () => void;
  showCount?: boolean;
}

export const NotificationBadge: React.FC<NotificationBadgeProps> = ({ 
  className = '', 
  onClick,
  showCount = true 
}) => {
  const { unreadCount, loading } = useNotifications();

  return (
    <button
      onClick={onClick}
      className={`relative p-2 text-gray-600 hover:text-gray-900 transition-colors ${className}`}
      aria-label={`Notifications ${unreadCount > 0 ? `(${unreadCount} non lues)` : ''}`}
    >
      <Bell size={20} />
      
      {showCount && unreadCount > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center min-w-[20px]">
          {unreadCount > 99 ? '99+' : unreadCount}
        </span>
      )}
      
      {loading && (
        <span className="absolute -top-1 -right-1 bg-blue-500 h-3 w-3 rounded-full animate-pulse"></span>
      )}
    </button>
  );
};

export default NotificationBadge;
