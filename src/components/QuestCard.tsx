import { Quest } from '../types/quest';
import { formatDuration } from '../utils/dateUtils';

interface QuestCardProps {
  quest: Quest;
  onClick?: () => void;
  selected?: boolean;
}

function QuestCard({ quest, onClick, selected }: QuestCardProps) {
  return (
    <article
      className={['quest-card', selected ? 'quest-card--active' : undefined]
        .filter(Boolean)
        .join(' ')}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter') {
          onClick?.();
        }
      }}
    >
      <header className="quest-card__header">
        <h3 className="quest-card__title">{quest.name}</h3>
        <span className={['quest-card__pill', `quest-card__pill--${quest.difficulty}`].join(' ')}>
          {quest.difficulty}-Rank
        </span>
      </header>
      <p className="text-small">{quest.description}</p>
      <dl className="quest-card__details">
        <div>
          <dt>Category</dt>
          <dd>{quest.category}</dd>
        </div>
        <div>
          <dt>Time</dt>
          <dd>{formatDuration(quest.timeRequirement)}</dd>
        </div>
        <div>
          <dt>XP</dt>
          <dd>{quest.experienceReward}</dd>
        </div>
        <div>
          <dt>AI Optimized</dt>
          <dd>{quest.aiOptimized ? 'Yes' : 'No'}</dd>
        </div>
      </dl>
    </article>
  );
}

export default QuestCard;
