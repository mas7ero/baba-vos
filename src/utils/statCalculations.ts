import { HunterProfile, HunterStats } from '../types/hunter';
import { Quest } from '../types/quest';

export interface StatGrowthResult {
  updatedStats: HunterStats;
  messages: string[];
}

const STAT_MAP = {
  strength: 'Strength',
  agility: 'Agility',
  intelligence: 'Intelligence',
  vitality: 'Vitality',
  sense: 'Sense',
  luck: 'Luck'
} as const;

export function applyQuestStatGrowth(hunter: HunterProfile, quest: Quest, streak: number): StatGrowthResult {
  const updatedStats: HunterStats = JSON.parse(JSON.stringify(hunter.stats));
  const messages: string[] = [];

  (Object.keys(quest.statRewards) as (keyof HunterStats)[]).forEach((key) => {
    const reward = quest.statRewards[key] ?? 0;
    if (!reward) return;

    const streakBonus = key === 'luck' && streak % 7 === 0 ? 1 : 0;
    const stat = updatedStats[key];
    const growth = reward + streakBonus;
    stat.current += growth;
    stat.bonus += growth * 0.4;
    stat.nextMilestone = Math.ceil(stat.current / 10) * 10;
    messages.push(`${STAT_MAP[key]} increased by ${growth}!`);
  });

  return { updatedStats, messages };
}
