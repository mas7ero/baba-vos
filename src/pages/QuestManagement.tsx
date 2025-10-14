import SystemPanel from '../components/SystemPanel';
import QuestCard from '../components/QuestCard';
import QuestTimer from '../components/QuestTimer';
import { useQuestSystem } from '../hooks/useQuestSystem';

function QuestManagement() {
  const { availableQuests, activeQuests, acceptQuest, updateProgress, timerControls } = useQuestSystem();

  return (
    <div className="layout-grid layout-grid--two">
      <SystemPanel title="Quest Board">
        <div className="stack">
          {availableQuests.map((quest) => (
            <QuestCard key={quest.id} quest={quest} onClick={() => acceptQuest(quest)} />
          ))}
        </div>
      </SystemPanel>
      <SystemPanel title="Active Operations">
        {activeQuests.length === 0 ? (
          <p className="text-small">No quests active. Accept one from the board to begin.</p>
        ) : (
          <div className="stack">
            {activeQuests.map((quest) => (
              <div key={quest.id} className="stack">
                <QuestCard quest={quest} selected />
                <QuestTimer
                  questId={quest.id}
                  totalMinutes={quest.timeRequirement}
                  remainingSeconds={timerControls.timers[quest.id] ?? quest.timeRequirement * 60}
                  isPaused={quest.isPaused}
                  onTogglePause={(paused) => timerControls.pauseQuest(quest.id, paused)}
                />
                <div className="stack--tight" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <label htmlFor={`progress-${quest.id}`} className="text-caption text-caption--blue">
                    Progress
                  </label>
                  <input
                    id={`progress-${quest.id}`}
                    type="range"
                    min={0}
                    max={100}
                    value={quest.progress}
                    onChange={(event) => updateProgress(quest.id, Number(event.target.value))}
                    className="progress-slider"
                  />
                  <span className="text-small" style={{ width: '3rem', textAlign: 'right', fontFamily: 'Orbitron, sans-serif' }}>
                    {quest.progress}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </SystemPanel>
    </div>
  );
}

export default QuestManagement;
