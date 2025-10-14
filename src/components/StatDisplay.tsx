import { StatValue } from '../types/hunter';
import { useXPAnimation } from '../hooks/useAnimations';

interface StatDisplayProps {
  label: string;
  stat: StatValue;
}

function StatDisplay({ label, stat }: StatDisplayProps) {
  const percentage = stat.nextMilestone > 0 ? Math.min(100, (stat.current / stat.nextMilestone) * 100) : 0;
  const barStyle = useXPAnimation(percentage);

  return (
    <div className="stat-card">
      <div className="stat-card__header">
        <h4 className="text-caption text-caption--blue">{label}</h4>
        <span className="stat-card__value">{stat.current}</span>
      </div>
      <p className="text-small">Base {stat.base} | Bonus +{stat.bonus.toFixed(1)}</p>
      <div className="progress" style={{ width: '100%' }}>
        <div className="progress__track" style={{ height: '0.5rem' }}>
          <div style={barStyle} className="progress__bar" />
        </div>
      </div>
      <div className="stat-card__footer" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem' }}>
        <span className="stat-card__delta">Growth {stat.growthRate.toFixed(1)}</span>
        <span className="text-small--muted">Next {stat.nextMilestone}</span>
      </div>
    </div>
  );
}

export default StatDisplay;
