import { ReactNode } from 'react';
import { useModalTransition } from '../hooks/useAnimations';

interface ModalOverlayProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

function ModalOverlay({ open, title, onClose, children }: ModalOverlayProps) {
  const { shouldRender, style } = useModalTransition(open);

  if (!shouldRender) {
    return null;
  }

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div style={style} className="modal-overlay__content">
        <header className="toast__header">
          <h3 className="toast__title">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="toast__dismiss"
            aria-label="Close modal"
          >
            Close
          </button>
        </header>
        <div className="text-small" style={{ marginTop: '1.5rem' }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export default ModalOverlay;
