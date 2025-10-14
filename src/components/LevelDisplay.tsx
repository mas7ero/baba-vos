interface LevelDisplayProps {
  level: number;
  rank: string;
}

function LevelDisplay({ level, rank }: LevelDisplayProps) {
  return (
    <div className="level-display">
      <div>
        <p className="text-caption text-caption--blue">Current Level</p>
        <p className="level-display__value">{level}</p>
      </div>
      <div className="level-display__meta">
        <p className="text-caption text-caption--blue">Hunter Rank</p>
        <p className="text-small" style={{ fontSize: '1.2rem', fontWeight: 600 }}>
          {rank}
        </p>
      </div>
    </div>
  );
}

export default LevelDisplay;
