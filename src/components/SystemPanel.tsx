import { ReactNode } from 'react';

interface SystemPanelProps {
  title?: string;
  children: ReactNode;
  className?: string;
  footer?: ReactNode;
}

const SystemPanel = ({ title, children, className, footer }: SystemPanelProps) => (
  <section className={['system-panel', className].filter(Boolean).join(' ')}>
    {title && <h2 className="system-panel__title">{title}</h2>}
    <div className="system-panel__content">{children}</div>
    {footer && <div className="system-panel__footer">{footer}</div>}
  </section>
);

export default SystemPanel;
