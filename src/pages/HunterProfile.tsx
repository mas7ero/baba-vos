import SystemPanel from '../components/SystemPanel';
import StatDisplay from '../components/StatDisplay';
import LevelDisplay from '../components/LevelDisplay';
import { useHunterProfile } from '../hooks/useHunterProfile';
import { formatRelativeTime } from '../utils/dateUtils';

function HunterProfile() {
  const { profile, streak, progress } = useHunterProfile();

  return (
    <div className="layout-grid layout-grid--two">
      <SystemPanel title="Hunter Identity">
        <div className="stack">
          <LevelDisplay level={profile.level} rank={profile.rank} />
          <div className="surface-card surface-card--accent stack">
            <p className="text-caption text-caption--blue">Hunter Title</p>
            <p className="text-small" style={{ fontSize: '1.4rem', fontWeight: 700 }}>
              {profile.title}
            </p>
            <p className="text-small">Current streak: {streak} days</p>
            <p className="text-small">XP Progress: {progress.progress.toFixed(0)}%</p>
          </div>
        </div>
      </SystemPanel>

      <SystemPanel title="Achievements">
        <div className="stack">
          {profile.achievements.map((achievement) => (
            <div key={achievement.id} className="surface-card">
              <h4 className="text-caption text-caption--blue">{achievement.name}</h4>
              <p className="text-small">{achievement.description}</p>
              <p className="text-caption" style={{ marginTop: '0.5rem' }}>
                {formatRelativeTime(achievement.achievedAt)}
              </p>
            </div>
          ))}
        </div>
      </SystemPanel>

      <SystemPanel title="Stats" className="panel-span-full">
        <div className="layout-grid layout-grid--three">
          {Object.entries(profile.stats).map(([key, stat]) => (
            <StatDisplay key={key} label={key.toUpperCase()} stat={stat} />
          ))}
        </div>
      </SystemPanel>
    </div>
  );
}

export default HunterProfile;
