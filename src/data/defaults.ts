import type {
  PlayerState,
  Skill,
  Achievement,
  AppData,
  GuitarDNA,
  MentorAdvice,
} from '../types';

export const DEFAULT_PLAYER: PlayerState = {
  level: 1,
  xp: 0,
  xpToNextLevel: 500,
  streak: 0,
  lastPracticeDate: null,
  totalMinutes: 0,
  weeklyCompletionRate: 0,
  questsCompleted: 0,
  achievements: [],
};

export const XP_PER_LEVEL: Record<number, number> = {
  1: 500,
  2: 800,
  3: 1200,
  4: 1800,
  5: 2500,
  6: 3500,
  7: 5000,
  8: 7000,
  9: 10000,
  10: 15000,
};

export const LEVEL_NAMES: Record<number, string> = {
  1: 'Guitar Beginner',
  2: 'Guitar Apprentice',
  3: 'Chord Warrior',
  4: 'Rhythm Keeper',
  5: 'Stage Ready',
  6: 'Guitar Knight',
  7: 'Fretboard Master',
  8: 'Guitar Legend',
};

export const DEFAULT_SKILLS: Skill[] = [
  { name: 'chordTransitions', label: '和弦转换', icon: '🔄', progress: 0, currentLevel: 1 },
  { name: 'rhythm', label: '节奏', icon: '🥁', progress: 0, currentLevel: 1 },
  { name: 'singAndPlay', label: '弹唱', icon: '🎤', progress: 0, currentLevel: 1 },
  { name: 'barreChords', label: '横按', icon: '💪', progress: 0, currentLevel: 1 },
  { name: 'musicTheory', label: '乐理', icon: '📖', progress: 0, currentLevel: 1 },
  { name: 'earTraining', label: '耳朵训练', icon: '👂', progress: 0, currentLevel: 1 },
];

export const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  { id: 'first_f', icon: '🏅', title: '第一次完整按响 F', description: '按响并清晰弹出 F 和弦', unlockedAt: null },
  { id: 'first_barre', icon: '🏅', title: '第一次完成横按', description: '完成任意横按和弦的清晰弹奏', unlockedAt: null },
  { id: 'first_song', icon: '🏅', title: '第一首完整弹唱', description: '完整弹唱一首歌', unlockedAt: null },
  { id: 'streak_30', icon: '🏅', title: '连续练琴30天', description: '保持30天连续练琴', unlockedAt: null },
  { id: 'first_fingerstyle', icon: '🏅', title: '第一首指弹', description: '完成第一首指弹曲目', unlockedAt: null },
  { id: 'first_tab', icon: '🏅', title: '第一首自己扒谱', description: '自己扒出第一首歌的和弦', unlockedAt: null },
];

export const DEFAULT_DNA: GuitarDNA = {
  stability: 0,
  rhythm: 0,
  chordChanges: 0,
  pitch: 0,
  endurance: 0,
  stagePresence: 0,
  musicality: 0,
  lastAssessment: '',
};

export const DEFAULT_MENTOR: MentorAdvice = {
  week: 1,
  biggestWin: '',
  nextFocus: '',
  tips: [],
};

export function getDefaultAppData(): AppData {
  return {
    player: { ...DEFAULT_PLAYER },
    skills: DEFAULT_SKILLS.map((s) => ({ ...s })),
    log: [],
    currentQuest: null,
    questHistory: [],
    weeklyStats: [],
    guitarDNA: null,
    achievements: DEFAULT_ACHIEVEMENTS.map((a) => ({ ...a })),
    mentorAdvice: null,
  };
}
