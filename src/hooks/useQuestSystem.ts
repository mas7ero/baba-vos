import { useCallback, useEffect, useMemo, useState } from 'react';
import { useQuestContext } from '../contexts/QuestContext';

export function useQuestSystem() {
  const { activeQuests, availableQuests, acceptQuest, updateProgress, completeQuest, pauseQuest, refreshQuests } =
    useQuestContext();
  const [timers, setTimers] = useState<Record<string, number>>({});

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimers((prev) => {
        const updates: Record<string, number> = {};
        activeQuests.forEach((quest) => {
          if (quest.isPaused) {
            updates[quest.id] = prev[quest.id] ?? quest.timeRequirement * 60;
          } else {
            const next = Math.max(0, (prev[quest.id] ?? quest.timeRequirement * 60) - 1);
            updates[quest.id] = next;
          }
        });
        return { ...prev, ...updates };
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [activeQuests]);

  useEffect(() => {
    const mapping: Record<string, number> = {};
    activeQuests.forEach((quest) => {
      const remaining = Math.max(0, quest.timeRequirement * 60 - Math.floor((Date.now() - quest.acceptedAt) / 1000));
      mapping[quest.id] = remaining;
    });
    setTimers(mapping);
  }, [activeQuests]);

  const timerControls = useMemo(
    () => ({
      timers,
      pauseQuest,
      resumeQuest: (id: string) => pauseQuest(id, false),
      stopQuest: completeQuest
    }),
    [timers, pauseQuest, completeQuest]
  );

  const handleUpdateProgress = useCallback(
    (id: string, progress: number) => {
      updateProgress(id, progress);
      if (progress >= 100) {
        completeQuest(id);
      }
    },
    [completeQuest, updateProgress]
  );

  return {
    activeQuests,
    availableQuests,
    acceptQuest,
    updateProgress: handleUpdateProgress,
    completeQuest,
    refreshQuests,
    timerControls
  };
}
