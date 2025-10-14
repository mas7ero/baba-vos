import { createContext, ReactNode, useCallback, useContext, useMemo, useReducer } from 'react';
import { AIRecommendation } from '../types/ai';
import { aiInsights } from '../data/aiInsights';
import { generateAIRecommendations } from '../utils/aiRecommendations';
import { useHunter } from './HunterContext';
import { useUIContext } from './UIContext';

interface AIState {
  recommendations: AIRecommendation[];
  isAnalyzing: boolean;
}

type AIAction =
  | { type: 'SET_RECOMMENDATIONS'; payload: AIRecommendation[] }
  | { type: 'SET_ANALYZING'; payload: boolean };

interface AIContextValue extends AIState {
  refreshRecommendations: () => void;
}

const AIContext = createContext<AIContextValue | undefined>(undefined);

const initialState: AIState = {
  recommendations: aiInsights,
  isAnalyzing: false
};

function aiReducer(state: AIState, action: AIAction): AIState {
  switch (action.type) {
    case 'SET_RECOMMENDATIONS':
      return { ...state, recommendations: action.payload };
    case 'SET_ANALYZING':
      return { ...state, isAnalyzing: action.payload };
    default:
      return state;
  }
}

export function AIProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(aiReducer, initialState);
  const { profile } = useHunter();
  const { addNotification } = useUIContext();

  const refreshRecommendations = useCallback(() => {
    dispatch({ type: 'SET_ANALYZING', payload: true });
    setTimeout(() => {
      const recs = generateAIRecommendations(profile);
      dispatch({ type: 'SET_RECOMMENDATIONS', payload: recs });
      dispatch({ type: 'SET_ANALYZING', payload: false });
      addNotification({
        id: `ai-refresh-${Date.now()}`,
        title: 'AI Updated',
        message: 'New personalized strategies available.',
        severity: 'info',
        duration: 4000
      });
    }, 600);
  }, [addNotification, profile]);

  const value = useMemo(
    () => ({
      ...state,
      refreshRecommendations
    }),
    [state, refreshRecommendations]
  );

  return <AIContext.Provider value={value}>{children}</AIContext.Provider>;
}

export function useAIContext() {
  const context = useContext(AIContext);
  if (!context) {
    throw new Error('useAIContext must be used within AIProvider');
  }
  return context;
}
