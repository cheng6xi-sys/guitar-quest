import { useMemo } from 'react';
import type { AppData } from '../types';
import { LEVEL_NAMES } from '../data/defaults';
import { ProgressBar } from '../components/ProgressBar';

interface Props {
  data: AppData;
  onQuestClick: () => void;
}

export function Dashboard({ data, onQuestClick }: Props) {
  const { player } = data;
  const xpPct = Math.round((player.xp / player.xpToNextLevel) * 100);
  const levelName = LEVEL_NAMES[player.level] ?? `Lv.${player.level}`;

  const xpToNext = useMemo(() => {
    if (player.xpToNextLevel > 1000) return `${(player.xpToNextLevel / 1000).toFixed(1)}k`;
    return String(player.xpToNextLevel);
  }, [player.xpToNextLevel]);

  return (
    <div className="page dashboard">
      {/* Level Badge */}
      <div className="level-header">
        <div className="level-badge">
          <span className="level-number">{player.level}</span>
          <span className="level-label">{levelName}</span>
        </div>
      </div>

      <div className="separator" />

      {/* XP Bar */}
      <div className="xp-section">
        <div className="xp-label">XP</div>
        <ProgressBar pct={xpPct} color="var(--xp-color)" />
        <div className="xp-numbers">
          {player.xp} / {xpToNext}
        </div>
      </div>

      {/* Stats Row */}
      <div className="stats-row">
        <div className="stat-card">
          <span className="stat-icon">🔥</span>
          <span className="stat-value">{player.streak} Days</span>
          <span className="stat-label">连续练琴</span>
        </div>
        <div className="stat-card">
          <span className="stat-icon">📊</span>
          <span className="stat-value">{player.weeklyCompletionRate}%</span>
          <span className="stat-label">本周完成率</span>
        </div>
      </div>

      {/* Next Level */}
      <div className="next-level">
        预计达到 Lv.{player.level + 1} 还需要 {player.xpToNextLevel - player.xp} XP
      </div>

      {/* Quest Button */}
      <button className="quest-btn pulse" onClick={onQuestClick}>
        <span className="quest-btn-icon">⚔️</span>
        <div>
          <div className="quest-btn-title">Today's Quest</div>
          <div className="quest-btn-sub">
            {data.currentQuest
              ? `+${data.currentQuest.xpReward} XP`
              : '生成今日训练'}
          </div>
        </div>
        <span className="quest-btn-arrow">→</span>
      </button>
    </div>
  );
}
