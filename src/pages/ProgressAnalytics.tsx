import SystemPanel from '../components/SystemPanel';
import ProgressBar from '../components/ProgressBar';
import { useQuestContext } from '../contexts/QuestContext';
import { useHunterProfile } from '../hooks/useHunterProfile';
import { formatDuration } from '../utils/dateUtils';

function ProgressAnalytics() {
  const { activeQuests } = useQuestContext();
  const { profile } = useHunterProfile();

  const totalXP = activeQuests.reduce((sum, quest) => sum + quest.experienceReward, 0);
  const totalTime = activeQuests.reduce((sum, quest) => sum + quest.timeRequirement, 0);

  return (
    <div className="layout-grid layout-grid--two layout-grid--analytics">
      <SystemPanel title="Performance Metrics">
        <dl className="metric-grid">
          <div className="surface-card surface-card--accent">
            <dt className="text-caption text-caption--blue">Total XP Queued</dt>
            <dd className="metric-card__value">{totalXP}</dd>
          </div>
          <div className="surface-card surface-card--accent">
            <dt className="text-caption text-caption--blue">Time Investment</dt>
            <dd className="metric-card__value">{formatDuration(totalTime)}</dd>
          </div>
            <div className="surface-card surface-card--accent">
            <dt className="text-caption text-caption--blue">Skill Points</dt>
            <dd className="metric-card__value">{profile.skillPoints}</dd>
          </div>
          <div className="surface-card surface-card--accent">
            <dt className="text-caption text-caption--blue">Achievements</dt>
            <dd className="metric-card__value">{profile.achievements.length}</dd>
          </div>
        </dl>
      </SystemPanel>
      <SystemPanel title="Stat Growth Forecast">
        <div className="stack">
          {Object.entries(profile.stats).map(([key, stat]) => (
            <ProgressBar key={key} value={Math.min(100, (stat.current / stat.nextMilestone) * 100)} label={key} />
          ))}
        </div>
      </SystemPanel>
      <SystemPanel title="Quest Breakdown" className="panel-span-full">
        <div className="analytics-grid analytics-grid--three">
          {activeQuests.map((quest) => (
            <div key={quest.id} className="surface-card">
              <h3 className="text-caption text-caption--blue">{quest.name}</h3>
              <p className="text-small">{quest.description}</p>
              <p className="text-small">Difficulty: {quest.difficulty}</p>
              <p className="text-small">Progress: {quest.progress}%</p>
            </div>
          ))}
        </div>
      </SystemPanel>
    </div>
  );
}

export default ProgressAnalytics;
