import { useXPAnimation } from '../hooks/useAnimations';

interface ProgressBarProps {
  value: number;
  label?: string;
}

function ProgressBar({ value, label }: ProgressBarProps) {
  const animationStyle = useXPAnimation(value);

  return (
    <div className="progress">
      {label && <p className="text-caption text-caption--blue">{label}</p>}
      <div className="progress__track">
        <div style={animationStyle} className="progress__bar" />
      </div>
      <p className="text-small text-small--muted" style={{ textAlign: 'right' }}>
        {value.toFixed(0)}%
      </p>
    </div>
  );
}

export default ProgressBar;
