import { useMemo } from 'react';
import { HunterStats } from '../types/hunter';

interface RadarChartProps {
  stats: HunterStats;
}

const RadarChart = ({ stats }: RadarChartProps) => {
  const entries = useMemo(() => Object.entries(stats) as [keyof HunterStats, (typeof stats)[keyof HunterStats]][], [stats]);
  const maxValue = useMemo(() => Math.max(...entries.map(([, value]) => value.current)), [entries]);

  const points = entries
    .map(([_, value], index) => {
      const angle = ((Math.PI * 2) / entries.length) * index - Math.PI / 2;
      const radius = (value.current / maxValue) * 120;
      const x = 150 + radius * Math.cos(angle);
      const y = 150 + radius * Math.sin(angle);
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <svg viewBox="0 0 300 300" className="radar-chart">
      <defs>
        <radialGradient id="radarGradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(0,191,255,0.6)" />
          <stop offset="100%" stopColor="rgba(0,191,255,0.1)" />
        </radialGradient>
      </defs>
      {[1, 0.75, 0.5, 0.25].map((ratio) => (
        <polygon
          key={ratio}
          className="radar-grid"
          points={entries
            .map((_, index) => {
              const angle = ((Math.PI * 2) / entries.length) * index - Math.PI / 2;
              const radius = ratio * 120;
              const x = 150 + radius * Math.cos(angle);
              const y = 150 + radius * Math.sin(angle);
              return `${x},${y}`;
            })
            .join(' ')}
          fill="none"
        />
      ))}
      <polygon points={points} className="radar-shape" fill="url(#radarGradient)" />
        {entries.map(([key, value], index) => {
          const angle = ((Math.PI * 2) / entries.length) * index - Math.PI / 2;
          const x = 150 + 140 * Math.cos(angle);
          const y = 150 + 140 * Math.sin(angle);
          return (
            <text key={key} x={x} y={y} textAnchor="middle" className="radar-chart__label">
              {key.toUpperCase()}
              <tspan x={x} dy="1.4em" className="radar-chart__value">
                {value.current}
              </tspan>
            </text>
          );
        })}
    </svg>
  );
};

export default RadarChart;
