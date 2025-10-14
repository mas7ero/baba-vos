import SystemPanel from '../components/SystemPanel';
import ProgressBar from '../components/ProgressBar';
import LevelDisplay from '../components/LevelDisplay';
import RadarChart from '../components/RadarChart';
import QuestCard from '../components/QuestCard';
import { useHunterProfile } from '../hooks/useHunterProfile';
import { useQuestSystem } from '../hooks/useQuestSystem';
import QuestTimer from '../components/QuestTimer';
import GlowButton from '../components/GlowButton';
import { NavigationPage } from '../types/ui';

interface SystemStatusProps {
  onNavigate: (page: NavigationPage) => void;
}

function SystemStatus({ onNavigate }: SystemStatusProps) {
  const { profile, progress } = useHunterProfile();
  const { availableQuests, acceptQuest, activeQuests, timerControls, refreshQuests } = useQuestSystem();

  return (
    <div className="layout-grid layout-grid--two system-status-grid">
      <SystemPanel
        title="Hunter Overview"
        footer={
          <GlowButton onClick={() => onNavigate('profile')}>View Detailed Stats</GlowButton>
        }
        className="panel-span-full"
      >
        <div className="system-overview">
          <div className="system-overview__details">
            <LevelDisplay level={profile.level} rank={profile.rank} />
            <ProgressBar value={progress.progress} label="Experience" />
            <p className="text-small">
              XP to next level: {progress.xpToNext - profile.experience}
            </p>
          </div>
          <div className="system-overview__chart">
            <RadarChart stats={profile.stats} />
          </div>
        </div>
      </SystemPanel>

      <SystemPanel
        title="Available Quests"
        footer={
          <button type="button" className="system-button" onClick={refreshQuests}>
            Refresh Quests
          </button>
        }
      >
        <div className="quest-grid">
          {availableQuests.map((quest) => (
            <QuestCard key={quest.id} quest={quest} onClick={() => acceptQuest(quest)} />
          ))}
        </div>
      </SystemPanel>

      <SystemPanel title="Active Quests" className="panel-span-full">
        {activeQuests.length === 0 ? (
          <p className="text-small">No active quests. Accept a quest to begin your streak.</p>
        ) : (
          <div className="quest-grid">
            {activeQuests.map((quest) => (
              <div key={quest.id} className="stack">
                <QuestCard quest={quest} />
                <QuestTimer
                  questId={quest.id}
                  totalMinutes={quest.timeRequirement}
                  remainingSeconds={timerControls.timers[quest.id] ?? quest.timeRequirement * 60}
                  isPaused={quest.isPaused}
                  onTogglePause={(paused) => timerControls.pauseQuest(quest.id, paused)}
                />
              </div>
            ))}
          </div>
        )}
      </SystemPanel>
    </div>
  );
}

export default SystemStatus;
