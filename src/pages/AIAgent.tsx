import SystemPanel from '../components/SystemPanel';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAIAgent } from '../hooks/useAIAgent';
import GlowButton from '../components/GlowButton';
import { NavigationPage } from '../types/ui';

interface AIAgentProps {
  onNavigate: (page: NavigationPage) => void;
}

function AIAgent({ onNavigate }: AIAgentProps) {
  const { recommendations, isAnalyzing, refreshRecommendations, profile } = useAIAgent();

  return (
    <div className="layout-grid layout-grid--two">
      <SystemPanel
        title="AI Insight Engine"
        footer={
          <button type="button" className="system-button" onClick={refreshRecommendations}>
            Recalculate Recommendations
          </button>
        }
      >
        {isAnalyzing ? (
          <LoadingSpinner message="Synthesizing data" />
        ) : (
          <ul className="stack">
            {recommendations.map((recommendation) => (
              <li key={recommendation.id} className="surface-card">
                <p className="text-caption text-caption--blue">{recommendation.type}</p>
                <p className="text-small">{recommendation.message}</p>
                <p className="text-small">Reason: {recommendation.reasoning}</p>
                <p className="text-caption" style={{ marginTop: '0.5rem' }}>
                  Priority {recommendation.priority} • {recommendation.relativeTime}
                </p>
              </li>
            ))}
          </ul>
        )}
      </SystemPanel>
      <SystemPanel title="Optimization Targets">
        <div className="stack">
          <p className="text-small">
            The AI analyzes your recent quest history, success rate, and stat distribution to prioritize growth paths.
          </p>
          <dl className="stack">
            <div className="surface-card surface-card--accent">
              <dt className="text-caption text-caption--blue">Hunter Name</dt>
              <dd className="text-small" style={{ fontSize: '1.2rem', fontWeight: 600 }}>
                {profile.name}
              </dd>
            </div>
            <div className="surface-card surface-card--accent">
              <dt className="text-caption text-caption--blue">Title</dt>
              <dd className="text-small" style={{ fontSize: '1.2rem', fontWeight: 600 }}>
                {profile.title}
              </dd>
            </div>
            <div className="surface-card surface-card--accent">
              <dt className="text-caption text-caption--blue">Skill Points</dt>
              <dd className="text-small" style={{ fontSize: '1.2rem', fontWeight: 600 }}>
                {profile.skillPoints}
              </dd>
            </div>
          </dl>
          <GlowButton onClick={() => onNavigate('quests')}>Assign AI Quest</GlowButton>
        </div>
      </SystemPanel>
    </div>
  );
}

export default AIAgent;
