import { HunterProfile } from '../types/hunter';

export const mockHunter: HunterProfile = {
  id: 'hunter-001',
  name: 'Sung Jinwoo',
  rank: 'S-RANK',
  level: 62,
  experience: 18450,
  skillPoints: 12,
  stats: {
    strength: { current: 145, base: 120, bonus: 25, growthRate: 3.2, nextMilestone: 150 },
    agility: { current: 138, base: 118, bonus: 20, growthRate: 2.9, nextMilestone: 145 },
    intelligence: { current: 122, base: 100, bonus: 22, growthRate: 2.5, nextMilestone: 130 },
    vitality: { current: 130, base: 110, bonus: 20, growthRate: 2.6, nextMilestone: 140 },
    sense: { current: 118, base: 95, bonus: 23, growthRate: 2.3, nextMilestone: 125 },
    luck: { current: 88, base: 70, bonus: 18, growthRate: 1.2, nextMilestone: 90 }
  },
  achievements: [
    {
      id: 'achv-001',
      name: 'Dungeon Conqueror',
      description: 'Completed 10 consecutive S-Rank raids without failure.',
      achievedAt: new Date(Date.now() - 86400000 * 3).toISOString()
    },
    {
      id: 'achv-002',
      name: 'Shadow Monarch',
      description: 'Summoned 100 shadow soldiers in a single day.',
      achievedAt: new Date(Date.now() - 86400000 * 7).toISOString()
    }
  ],
  title: 'Shadow Monarch'
};
