import { HunterProfile } from '../types/hunter';
import { Quest } from '../types/quest';

export interface XPModifiers {
  difficultyMultiplier: number;
  streakBonus: number;
  skillBonuses: number;
  statBonuses: number;
}

export function calculateXP(baseXP: number, modifiers: XPModifiers): number {
  return Math.round(baseXP * modifiers.difficultyMultiplier * modifiers.streakBonus * modifiers.skillBonuses * modifiers.statBonuses);
}

export function getXPRequiredForLevel(level: number): number {
  return Math.floor(60 * Math.pow(level, 1.3));
}

export function calculateQuestXP(hunter: HunterProfile, quest: Quest, streak: number): number {
  const difficultyMultiplier = 1 + ['E', 'D', 'C', 'B', 'A', 'S'].indexOf(quest.difficulty) * 0.2;
  const streakBonus = 1 + Math.min(streak, 10) * 0.05;
  const skillBonuses = 1 + hunter.skillPoints * 0.01;
  const statBonuses = 1 + (hunter.stats.strength.bonus + hunter.stats.intelligence.bonus) / 200;

  return calculateXP(quest.experienceReward, {
    difficultyMultiplier,
    streakBonus,
    skillBonuses,
    statBonuses
  });
}
