import { describe, expect, it } from 'vitest';
import { calculateXP, getXPRequiredForLevel } from '../utils/xpCalculations';

describe('XP Calculations', () => {
  it('applies modifiers correctly', () => {
    const xp = calculateXP(100, {
      difficultyMultiplier: 1.5,
      streakBonus: 1.2,
      skillBonuses: 1.1,
      statBonuses: 1.05
    });
    expect(xp).toBe(Math.round(100 * 1.5 * 1.2 * 1.1 * 1.05));
  });

  it('computes level requirements', () => {
    expect(getXPRequiredForLevel(1)).toBe(60);
    expect(getXPRequiredForLevel(10)).toBe(Math.floor(60 * Math.pow(10, 1.3)));
  });
});
