import { createContext, ReactNode, useCallback, useContext, useMemo, useReducer } from 'react';
import { Quest } from '../types/quest';
import { questTemplates } from '../data/questTemplates';
import { getRandomQuest } from '../utils/questGeneration';
import { useUIContext } from './UIContext';

export interface TrackedQuest extends Quest {
  acceptedAt: number;
  completedAt?: number;
  progress: number;
  isPaused: boolean;
}

interface QuestState {
  availableQuests: Quest[];
  activeQuests: TrackedQuest[];
}

type QuestAction =
  | { type: 'ACCEPT_QUEST'; payload: Quest }
  | { type: 'UPDATE_PROGRESS'; payload: { id: string; progress: number } }
  | { type: 'COMPLETE_QUEST'; payload: { id: string } }
  | { type: 'PAUSE_QUEST'; payload: { id: string; isPaused: boolean } }
  | { type: 'REFRESH_QUESTS' };

interface QuestContextValue extends QuestState {
  acceptQuest: (quest: Quest) => void;
  updateProgress: (id: string, progress: number) => void;
  completeQuest: (id: string) => void;
  pauseQuest: (id: string, isPaused: boolean) => void;
  refreshQuests: () => void;
}

const QuestContext = createContext<QuestContextValue | undefined>(undefined);

const initialState: QuestState = {
  availableQuests: questTemplates,
  activeQuests: []
};

function questReducer(state: QuestState, action: QuestAction): QuestState {
  switch (action.type) {
    case 'ACCEPT_QUEST':
      return {
        ...state,
        activeQuests: [
          ...state.activeQuests,
          { ...action.payload, acceptedAt: Date.now(), progress: 0, isPaused: false }
        ]
      };
    case 'UPDATE_PROGRESS':
      return {
        ...state,
        activeQuests: state.activeQuests.map((quest) =>
          quest.id === action.payload.id ? { ...quest, progress: action.payload.progress } : quest
        )
      };
    case 'COMPLETE_QUEST':
      return {
        ...state,
        activeQuests: state.activeQuests.map((quest) =>
          quest.id === action.payload.id
            ? { ...quest, progress: 100, completedAt: Date.now(), isPaused: false }
            : quest
        )
      };
    case 'PAUSE_QUEST':
      return {
        ...state,
        activeQuests: state.activeQuests.map((quest) =>
          quest.id === action.payload.id ? { ...quest, isPaused: action.payload.isPaused } : quest
        )
      };
    case 'REFRESH_QUESTS':
      return { ...state, availableQuests: [getRandomQuest(), getRandomQuest(), getRandomQuest()] };
    default:
      return state;
  }
}

export function QuestProvider({ children }: { children: ReactNode }) {
  const { addNotification } = useUIContext();
  const [state, dispatch] = useReducer(questReducer, initialState);

  const acceptQuest = useCallback((quest: Quest) => {
    dispatch({ type: 'ACCEPT_QUEST', payload: quest });
    addNotification({
      id: `${quest.id}-accepted`,
      title: 'Quest Accepted',
      message: `${quest.name} initiated.`,
      severity: 'info',
      duration: 3500
    });
  }, [addNotification]);

  const updateProgress = useCallback((id: string, progress: number) => {
    dispatch({ type: 'UPDATE_PROGRESS', payload: { id, progress } });
  }, []);

  const completeQuest = useCallback((id: string) => {
    dispatch({ type: 'COMPLETE_QUEST', payload: { id } });
    addNotification({
      id: `${id}-complete`,
      title: 'Quest Completed',
      message: 'Quest cleared successfully.',
      severity: 'success',
      duration: 4000
    });
  }, [addNotification]);

  const pauseQuest = useCallback((id: string, isPaused: boolean) => {
    dispatch({ type: 'PAUSE_QUEST', payload: { id, isPaused } });
  }, []);

  const refreshQuests = useCallback(() => {
    dispatch({ type: 'REFRESH_QUESTS' });
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      acceptQuest,
      updateProgress,
      completeQuest,
      pauseQuest,
      refreshQuests
    }),
    [state, acceptQuest, updateProgress, completeQuest, pauseQuest, refreshQuests]
  );

  return <QuestContext.Provider value={value}>{children}</QuestContext.Provider>;
}

export function useQuestContext() {
  const context = useContext(QuestContext);
  if (!context) {
    throw new Error('useQuestContext must be used within QuestProvider');
  }
  return context;
}
