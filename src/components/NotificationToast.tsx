import { Notification } from '../types/ui';

interface NotificationToastProps {
  notification: Notification;
  onDismiss: () => void;
}

function NotificationToast({ notification, onDismiss }: NotificationToastProps) {
  return (
    <div className={['toast', 'toast-enter', `toast--${notification.severity}`].join(' ')} role="status" aria-live="polite">
      <div className="toast__header">
        <div>
          <h4 className="toast__title">{notification.title}</h4>
          <p className="toast__message">{notification.message}</p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          className="toast__dismiss"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default NotificationToast;
