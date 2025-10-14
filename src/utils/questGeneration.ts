import { Quest, QuestDifficulty } from '../types/quest';
import { questTemplates } from '../data/questTemplates';

const difficultyWeights: Record<QuestDifficulty, number> = {
  E: 0.05,
  D: 0.15,
  C: 0.3,
  B: 0.25,
  A: 0.15,
  S: 0.1
};

export function generateQuestId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return `quest-${crypto.randomUUID()}`;
  }
  return `quest-${Math.random().toString(36).slice(2, 10)}`;
}

export function generateQuestFromTemplate(difficulty: QuestDifficulty): Quest {
  const filtered = questTemplates.filter((quest) => quest.difficulty === difficulty);
  const template = filtered[Math.floor(Math.random() * filtered.length)] ?? questTemplates[0];
  return { ...template, id: generateQuestId(), aiOptimized: false };
}

export function getRandomQuest(): Quest {
  const roll = Math.random();
  let cumulative = 0;
  const entries = Object.entries(difficultyWeights) as [QuestDifficulty, number][];
  for (const [difficulty, weight] of entries) {
    cumulative += weight;
    if (roll <= cumulative) {
      return generateQuestFromTemplate(difficulty);
    }
  }
  return generateQuestFromTemplate('C');
}
