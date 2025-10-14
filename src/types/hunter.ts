export type HunterRank = 'E-RANK' | 'D-RANK' | 'C-RANK' | 'B-RANK' | 'A-RANK' | 'S-RANK';

export interface StatValue {
  current: number;
  base: number;
  bonus: number;
  growthRate: number;
  nextMilestone: number;
}

export interface HunterStats {
  strength: StatValue;
  agility: StatValue;
  intelligence: StatValue;
  vitality: StatValue;
  sense: StatValue;
  luck: StatValue;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  achievedAt: string;
}

export interface HunterProfile {
  id: string;
  name: string;
  rank: HunterRank;
  level: number;
  experience: number;
  skillPoints: number;
  stats: HunterStats;
  achievements: Achievement[];
  title: string;
}
