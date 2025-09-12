import React, { useEffect, useState } from 'react';
import { messageApi } from '../../services/modernMessageApi';
import { MessageCircle } from 'lucide-react';

interface MessageNotificationBadgeProps {
  className?: string;
}

export const MessageNotificationBadge: React.FC<MessageNotificationBadgeProps> = ({ className = '' }) => {
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const fetchUnreadCount = async () => {
      try {
        const response = await messageApi.getUnreadCount();
        if (response.status) {
          setUnreadCount(response.unread_count);
        }
      } catch (error) {
        console.error('Erreur lors du chargement du nombre de messages non lus:', error);
      }
    };

    fetchUnreadCount();

    // Actualiser toutes les 30 secondes
    // const interval = setInterval(fetchUnreadCount, 30000);

    // return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative ${className}`}>
      <MessageCircle className="w-5 h-5" />
      {unreadCount > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1 min-w-[1.25rem] h-5 flex items-center justify-center">
          {unreadCount > 99 ? '99+' : unreadCount}
        </span>
      )}
    </div>
  );
};
