import { ButtonHTMLAttributes, ReactNode } from 'react';

interface GlowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  active?: boolean;
}

function GlowButton({ children, active, className, type = 'button', ...rest }: GlowButtonProps) {
  return (
    <button
      type={type}
      className={['glow-button', active ? 'glow-button--active' : undefined, className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </button>
  );
}

export default GlowButton;
