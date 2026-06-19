// ── Player State ──
export interface PlayerState {
  level: number;
  xp: number;
  xpToNextLevel: number;
  streak: number;
  lastPracticeDate: string | null;
  totalMinutes: number;
  weeklyCompletionRate: number;
  questsCompleted: number;
  achievements: string[];
}

// ── Quest System ──
export type QuestType = 'main' | 'side' | 'boss';

export interface QuestTask {
  id: string;
  label: string;
  durationMinutes: number;
  completed: boolean;
}

export interface Quest {
  day: number;
  type: QuestType;
  tasks: QuestTask[];
  xpReward: number;
  completed: boolean;
  generatedAt: string;
  reason?: string;
}

// ── Skill Tree ──
export type SkillName =
  | 'chordTransitions'
  | 'rhythm'
  | 'singAndPlay'
  | 'barreChords'
  | 'musicTheory'
  | 'earTraining';

export interface Skill {
  name: SkillName;
  label: string;
  icon: string;
  progress: number; // 0-100
  currentLevel: number;
}

// ── Practice Log ──
export interface PracticeLogEntry {
  date: string;
  day: number;
  totalMinutes: number;
  bpm: number;
  hardestPart: string;
  bestPart: string;
  rating: number; // 1-5
  notes: string;
}

// ── Weekly Stats ──
export interface WeeklyStats {
  week: number;
  totalMinutes: number;
  daysPracticed: number;
  avgBpm: number;
  xpGained: number;
  skillsProgress: Record<SkillName, number>;
}

// ── Guitar DNA ──
export interface GuitarDNA {
  stability: number;
  rhythm: number;
  chordChanges: number;
  pitch: number;
  endurance: number;
  stagePresence: number;
  musicality: number;
  lastAssessment: string;
}

// ── Achievements ──
export interface Achievement {
  id: string;
  icon: string;
  title: string;
  description: string;
  unlockedAt: string | null;
}

// ── Mentor Advice ──
export interface MentorAdvice {
  week: number;
  biggestWin: string;
  nextFocus: string;
  tips: string[];
}

// ── App Data ──
export interface AppData {
  player: PlayerState;
  skills: Skill[];
  log: PracticeLogEntry[];
  currentQuest: Quest | null;
  questHistory: Quest[];
  weeklyStats: WeeklyStats[];
  guitarDNA: GuitarDNA | null;
  achievements: Achievement[];
  mentorAdvice: MentorAdvice | null;
}
