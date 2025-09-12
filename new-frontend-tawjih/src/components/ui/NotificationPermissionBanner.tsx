import React, { useEffect, useState } from 'react';
import { Bell, Check, X } from 'lucide-react';
import { Button } from './Button';
import { useBrowserNotifications } from '../../hooks/useBrowserNotifications';
import { useNotificationWatcher } from '../../hooks/useNotificationWatcher';

const NotificationPermissionBanner: React.FC = () => {
  const { permission, requestPermission, isSupported } = useBrowserNotifications();
  const { startWatching } = useNotificationWatcher();
  const [showBanner, setShowBanner] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Afficher le banner si les notifications sont supportées mais pas autorisées
    if (isSupported && permission === 'default' && !isDismissed) {
      setShowBanner(true);
    } else {
      setShowBanner(false);
    }
  }, [isSupported, permission, isDismissed]);

  const handleAllowNotifications = async () => {
    const newPermission = await requestPermission();
    if (newPermission === 'granted') {
      setShowBanner(false);
      startWatching();
    }
  };

  const handleDismiss = () => {
    setIsDismissed(true);
    setShowBanner(false);
  };

  if (!showBanner) {
    return null;
  }

  return (
    <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <Bell className="h-5 w-5 text-blue-400 mr-3" />
          <div>
            <h3 className="text-sm font-medium text-blue-800">
              Activer les notifications
            </h3>
            <p className="text-sm text-blue-700 mt-1">
              Recevez des alertes en temps réel pour vos nouvelles notifications, même quand l'application est en arrière-plan.
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2 ml-4">
          <Button
            onClick={handleAllowNotifications}
            size="sm"
            className="bg-blue-600 hover:bg-blue-700"
          >
            <Check className="h-4 w-4 mr-2" />
            Autoriser
          </Button>
          <Button
            onClick={handleDismiss}
            variant="outline"
            size="sm"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotificationPermissionBanner;
