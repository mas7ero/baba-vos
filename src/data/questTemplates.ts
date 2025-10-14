import { Quest } from '../types/quest';

export const questTemplates: Quest[] = [
  {
    id: 'quest-001',
    name: 'Shadow Assault Training',
    description: 'Perform 5 sets of high-intensity combat drills with shadow soldiers.',
    category: 'BODY',
    difficulty: 'B',
    timeRequirement: 45,
    experienceReward: 950,
    statRewards: { strength: 3, agility: 2, vitality: 2 },
    aiOptimized: true,
    successProbability: 0.82
  },
  {
    id: 'quest-002',
    name: 'Mana Meditation',
    description: 'Deep focus session to expand mana capacity and control.',
    category: 'MIND',
    difficulty: 'C',
    timeRequirement: 30,
    experienceReward: 600,
    statRewards: { intelligence: 3, sense: 2 },
    aiOptimized: false,
    successProbability: 0.93
  },
  {
    id: 'quest-003',
    name: 'Dungeon Recon',
    description: 'Scout a high-level dungeon and map threats for raid planning.',
    category: 'BODY',
    difficulty: 'A',
    timeRequirement: 90,
    experienceReward: 1500,
    statRewards: { sense: 2, agility: 2, luck: 1 },
    aiOptimized: true,
    successProbability: 0.71
  }
];
