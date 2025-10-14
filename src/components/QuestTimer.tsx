import { useEffect, useState } from 'react';
import { formatDuration } from '../utils/dateUtils';

interface QuestTimerProps {
  questId: string;
  totalMinutes: number;
  remainingSeconds: number;
  isPaused: boolean;
  onTogglePause: (paused: boolean) => void;
}

function QuestTimer({ questId, totalMinutes, remainingSeconds, isPaused, onTogglePause }: QuestTimerProps) {
  const [displaySeconds, setDisplaySeconds] = useState(remainingSeconds);

  useEffect(() => {
    setDisplaySeconds(remainingSeconds);
  }, [remainingSeconds]);

  const progress = Math.max(0, 100 - (displaySeconds / (totalMinutes * 60)) * 100);

  return (
    <div className="timer">
      <header className="toast__header" style={{ width: '100%' }}>
        <span className="text-caption text-caption--blue">Timer</span>
        <span className="text-caption text-caption--blue">{formatDuration(totalMinutes)}</span>
      </header>
      <div className="timer__value" aria-live="polite">
        {Math.floor(displaySeconds / 60).toString().padStart(2, '0')}:{(displaySeconds % 60)
          .toString()
          .padStart(2, '0')}
      </div>
      <div className="timer__controls">
        <button type="button" onClick={() => onTogglePause(!isPaused)} className="timer__button">
          {isPaused ? 'Resume' : 'Pause'}
        </button>
      </div>
      <div className="progress" style={{ width: '100%' }}>
        <div className="progress__track">
          <div className="progress__bar" style={{ width: `${progress}%` }} />
        </div>
      </div>
      <p className="text-caption" style={{ marginTop: '0.5rem' }}>
        Quest ID: {questId}
      </p>
    </div>
  );
}

export default QuestTimer;
