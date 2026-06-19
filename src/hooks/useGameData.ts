import { useState, useCallback, useEffect } from 'react';
import type { AppData, PracticeLogEntry, Quest } from '../types';
import { getDefaultAppData, XP_PER_LEVEL } from '../data/defaults';

const STORAGE_KEY = 'guitar-quest-data';

function loadData(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as AppData;
  } catch {}
  return getDefaultAppData();
}

function saveData(data: AppData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function useGameData() {
  const [data, setData] = useState<AppData>(loadData);

  useEffect(() => {
    saveData(data);
  }, [data]);

  const update = useCallback((mutator: (d: AppData) => AppData) => {
    setData((prev) => {
      const next = mutator(JSON.parse(JSON.stringify(prev)));
      return next;
    });
  }, []);

  const completeQuest = useCallback(() => {
    update((d) => {
      if (!d.currentQuest || d.currentQuest.completed) return d;
      const quest = d.currentQuest;
      quest.completed = true;
      quest.tasks.forEach((t) => (t.completed = true));
      const totalMin = quest.tasks.reduce((s, t) => s + t.durationMinutes, 0);

      // XP and level
      let newXp = d.player.xp + quest.xpReward;
      let newLevel = d.player.level;
      let xpToNext = d.player.xpToNextLevel;

      while (newXp >= xpToNext) {
        newXp -= xpToNext;
        newLevel += 1;
        xpToNext = XP_PER_LEVEL[newLevel] ?? 5000;
      }

      // Progress skills
      const updatedSkills = d.skills.map((s) => {
        let gain = 0;
        switch (s.name) {
          case 'chordTransitions': gain = totalMin * 0.1; break;
          case 'rhythm': gain = totalMin * 0.08; break;
          case 'singAndPlay': gain = totalMin * 0.06; break;
          case 'barreChords': gain = totalMin * 0.05; break;
          case 'musicTheory': gain = totalMin * 0.03; break;
          case 'earTraining': gain = totalMin * 0.02; break;
        }
        return { ...s, progress: Math.min(100, s.progress + gain) };
      });

      // Log entry
      const logEntry: PracticeLogEntry = {
        date: new Date().toISOString().slice(0, 10),
        day: d.log.length + 1,
        totalMinutes: totalMin,
        bpm: 60 + Math.floor(Math.random() * 30),
        hardestPart: 'N/A',
        bestPart: 'N/A',
        rating: 4,
        notes: '',
      };

      // Streak
      const today = new Date().toISOString().slice(0, 10);
      const lastDate = d.player.lastPracticeDate;
      let streak = d.player.streak;
      if (!lastDate || lastDate < today) {
        const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        streak = lastDate === yesterday ? streak + 1 : 1;
      }

      // Weekly rate
      const weekLogs = [...d.log, logEntry].filter(
        (l) => {
          const d_ = new Date(l.date);
          const now = new Date();
          const weekAgo = new Date(now.getTime() - 7 * 86400000);
          return d_ >= weekAgo;
        }
      );
      const weeklyRate = Math.min(100, Math.round((weekLogs.length / 7) * 100));

      return {
        ...d,
        player: {
          ...d.player,
          xp: newXp,
          level: newLevel,
          xpToNextLevel: xpToNext,
          streak,
          lastPracticeDate: today,
          totalMinutes: d.player.totalMinutes + totalMin,
          weeklyCompletionRate: weeklyRate,
          questsCompleted: d.player.questsCompleted + 1,
        },
        skills: updatedSkills,
        log: [...d.log, logEntry],
        questHistory: [...d.questHistory, quest],
        currentQuest: null,
      };
    });
  }, [update]);

  const setCurrentQuest = useCallback((quest: Quest) => {
    update((d) => ({ ...d, currentQuest: quest }));
  }, [update]);

  const resetData = useCallback(() => {
    setData(getDefaultAppData());
  }, []);

  return { data, completeQuest, setCurrentQuest, resetData };
}
