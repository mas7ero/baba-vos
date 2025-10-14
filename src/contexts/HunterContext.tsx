import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import { HunterProfile, HunterStats } from '../types/hunter';
import { mockHunter } from '../data/mockHunter';
import { calculateQuestXP, getXPRequiredForLevel } from '../utils/xpCalculations';
import { Quest } from '../types/quest';
import { applyQuestStatGrowth } from '../utils/statCalculations';
import { useUIContext } from './UIContext';
import { loadFromStorage, migrateStorage, saveToStorage } from '../utils/storageUtils';

interface HunterState {
  profile: HunterProfile;
  streak: number;
}

type HunterAction =
  | { type: 'SET_PROFILE'; payload: HunterProfile }
  | { type: 'GAIN_XP'; payload: { quest: Quest } }
  | { type: 'UPDATE_STATS'; payload: HunterStats }
  | { type: 'INCREMENT_STREAK' }
  | { type: 'RESET_STREAK' };

interface HunterContextValue extends HunterState {
  setProfile: (profile: HunterProfile) => void;
  completeQuest: (quest: Quest) => void;
  resetStreak: () => void;
}

const HunterContext = createContext<HunterContextValue | undefined>(undefined);

const STORAGE_KEY = 'solo-leveling-hunter';
const STORAGE_VERSION = 1;

function getInitialState(): HunterState {
  if (typeof window === 'undefined') {
    return { profile: mockHunter, streak: 3 };
  }
  migrateStorage(STORAGE_VERSION);
  const storedProfile = loadFromStorage<HunterProfile>(STORAGE_KEY, mockHunter);
  return {
    profile: storedProfile,
    streak: 3
  };
}

function hunterReducer(state: HunterState, action: HunterAction): HunterState {
  switch (action.type) {
    case 'SET_PROFILE':
      return { ...state, profile: action.payload };
    case 'GAIN_XP': {
      const xpGain = calculateQuestXP(state.profile, action.payload.quest, state.streak);
      const totalXP = state.profile.experience + xpGain;
      let { level } = state.profile;
      let xpRequired = getXPRequiredForLevel(level);
      let remainingXP = totalXP;
      while (remainingXP >= xpRequired) {
        remainingXP -= xpRequired;
        level += 1;
        xpRequired = getXPRequiredForLevel(level);
      }
      const leveledUp = level > state.profile.level;
      return {
        ...state,
        profile: {
          ...state.profile,
          level,
          experience: remainingXP,
          skillPoints: state.profile.skillPoints + (leveledUp ? 3 : 1)
        }
      };
    }
    case 'UPDATE_STATS':
      return { ...state, profile: { ...state.profile, stats: action.payload } };
    case 'INCREMENT_STREAK':
      return { ...state, streak: state.streak + 1 };
    case 'RESET_STREAK':
      return { ...state, streak: 0 };
    default:
      return state;
  }
}

export function HunterProvider({ children }: { children: ReactNode }) {
  const { addNotification, setLevelUpModal } = useUIContext();
  const [state, dispatch] = useReducer(hunterReducer, undefined, getInitialState);

  useEffect(() => {
    saveToStorage(STORAGE_KEY, state.profile);
  }, [state.profile]);

  const setProfile = useCallback((profile: HunterProfile) => {
    dispatch({ type: 'SET_PROFILE', payload: profile });
  }, []);

  const completeQuest = useCallback(
    (quest: Quest) => {
      const xpGain = calculateQuestXP(state.profile, quest, state.streak);
      const projectedProfile: HunterProfile = {
        ...state.profile,
        experience: state.profile.experience + xpGain
      };
      let projectedLevel = projectedProfile.level;
      let projectedXP = projectedProfile.experience;
      let xpRequired = getXPRequiredForLevel(projectedLevel);
      while (projectedXP >= xpRequired) {
        projectedXP -= xpRequired;
        projectedLevel += 1;
        xpRequired = getXPRequiredForLevel(projectedLevel);
      }

      dispatch({ type: 'GAIN_XP', payload: { quest } });
      const { updatedStats, messages } = applyQuestStatGrowth(state.profile, quest, state.streak);
      dispatch({ type: 'UPDATE_STATS', payload: updatedStats });
      dispatch({ type: 'INCREMENT_STREAK' });

      messages.forEach((message, index) =>
        addNotification({
          id: `${quest.id}-${index}-${Date.now()}`,
          title: 'Stat Increased',
          message,
          severity: 'success',
          duration: 4000
        })
      );

      if (projectedLevel > state.profile.level) {
        addNotification({
          id: `${quest.id}-level-up-${Date.now()}`,
          title: 'Level Up!',
          message: `You reached level ${projectedLevel}!`,
          severity: 'success',
          duration: 6000
        });
        setLevelUpModal(true);
      }
    },
    [addNotification, setLevelUpModal, state.profile, state.streak]
  );

  const resetStreak = useCallback(() => {
    dispatch({ type: 'RESET_STREAK' });
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      setProfile,
      completeQuest,
      resetStreak
    }),
    [state, completeQuest, resetStreak, setProfile]
  );

  return <HunterContext.Provider value={value}>{children}</HunterContext.Provider>;
}

export function useHunter() {
  const context = useContext(HunterContext);
  if (!context) {
    throw new Error('useHunter must be used within HunterProvider');
  }
  return context;
}
