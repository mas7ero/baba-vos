import { useEffect } from 'react';
import { useUIContext } from '../contexts/UIContext';

export function useNotifications() {
  const { notifications, addNotification, removeNotification } = useUIContext();

  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission().catch(() => undefined);
    }

    const timers = notifications
      .filter((notification) => notification.duration > 0)
      .map((notification) =>
        window.setTimeout(() => removeNotification(notification.id), notification.duration)
      );

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [notifications, removeNotification]);

  return {
    notifications,
    addNotification,
    removeNotification
  };
}
