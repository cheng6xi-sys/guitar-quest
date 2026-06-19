import type { Quest, QuestTask, AppData } from '../types';

const MAIN_QUEST_TEMPLATES: { tasks: Omit<QuestTask, 'id' | 'completed'>[]; xpReward: number }[] = [
  {
    tasks: [
      { label: '热身', durationMinutes: 15 },
      { label: '和弦自动化', durationMinutes: 30 },
      { label: '节奏训练', durationMinutes: 20 },
      { label: '歌曲', durationMinutes: 35 },
      { label: '横按', durationMinutes: 10 },
    ],
    xpReward: 120,
  },
  {
    tasks: [
      { label: '热身 & 爬格子', durationMinutes: 10 },
      { label: 'C-G-Am-Em 转换', durationMinutes: 25 },
      { label: '节奏型练习', durationMinutes: 20 },
      { label: '歌曲弹唱', durationMinutes: 30 },
      { label: 'F 和弦专项', durationMinutes: 15 },
    ],
    xpReward: 110,
  },
  {
    tasks: [
      { label: '手指热身', durationMinutes: 10 },
      { label: '横按耐力', durationMinutes: 20 },
      { label: '换和弦速度', durationMinutes: 25 },
      { label: '新歌学习', durationMinutes: 35 },
      { label: '自由练习', durationMinutes: 20 },
    ],
    xpReward: 130,
  },
];

const FOCUS_REASONS: Record<string, string> = {
  barreChords: '横按完成率下降',
  rhythm: '节奏准确度需要提升',
  chordTransitions: '和弦转换速度下降',
  musicTheory: '是时候补一下乐理了',
};

export function generateDailyQuest(data: AppData): Quest {
  const day = data.log.length + 1;
  const templateIndex = day % MAIN_QUEST_TEMPLATES.length;
  const template = MAIN_QUEST_TEMPLATES[templateIndex];

  // Smart quest generation: find weakest skill
  const weakestSkill = [...data.skills].sort((a, b) => a.progress - b.progress)[0];
  const reason = FOCUS_REASONS[weakestSkill.name] ?? `重点提升${weakestSkill.label}`;

  const tasks: QuestTask[] = template.tasks.map((t, i) => ({
    id: `q-${Date.now()}-${i}`,
    label: t.label,
    durationMinutes: t.durationMinutes,
    completed: false,
  }));

  return {
    day,
    type: 'main',
    tasks,
    xpReward: template.xpReward + (day * 2),
    completed: false,
    generatedAt: new Date().toISOString(),
    reason,
  };
}

export function generateSideQuest(_: number): Partial<Quest> {
  const xpReward = Math.floor(20 + Math.random() * 40);
  return {
    type: 'side',
    tasks: [
      {
        id: `sq-${Date.now()}-0`,
        label: ['连续5次 C→Am 没有停拍', '连续3次 G→D 流畅转换', '完整弹完一首歌的主歌部分'][Math.floor(Math.random() * 3)],
        durationMinutes: 15,
        completed: false,
      },
    ],
    xpReward,
    completed: false,
  };
}

export function generateBossChallenge(): Partial<Quest> {
  const challenges = [
    '录一段奇妙能力歌',
    '完整弹唱《送别》',
    '录一段横按切换',
    '弹一段即兴旋律',
  ];
  return {
    type: 'boss',
    tasks: [
      {
        id: `boss-${Date.now()}-0`,
        label: challenges[Math.floor(Math.random() * challenges.length)],
        durationMinutes: 0,
        completed: false,
      },
    ],
    xpReward: 200,
    completed: false,
  };
}
