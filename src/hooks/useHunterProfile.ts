import { useMemo } from 'react';
import { useHunter } from '../contexts/HunterContext';
import { getXPRequiredForLevel } from '../utils/xpCalculations';

export function useHunterProfile() {
  const { profile, streak } = useHunter();

  const progress = useMemo(() => {
    const currentLevelRequirement = getXPRequiredForLevel(profile.level);
    return {
      xpToNext: currentLevelRequirement,
      progress: Math.min(100, Math.round((profile.experience / currentLevelRequirement) * 100))
    };
  }, [profile]);

  return {
    profile,
    streak,
    progress
  };
}
