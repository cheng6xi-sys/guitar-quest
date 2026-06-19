import type { AppData } from '../types';

interface Props {
  data: AppData;
}

export function Growth({ data }: Props) {
  const { player, log, skills } = data;

  // Build weekly bar chart data
  const weeks = buildWeekBars(log);
  const maxMin = Math.max(...weeks.map((w) => w.minutes), 1);

  return (
    <div className="page growth-page">
      <h2 className="page-title">📈 成长曲线</h2>

      {/* Training Time Bars */}
      <div className="growth-section">
        <h3>练琴时间</h3>
        <div className="bar-chart">
          {weeks.map((w, i) => (
            <div key={i} className="bar-col">
              <div
                className="bar"
                style={{ height: `${(w.minutes / maxMin) * 100}%` }}
                title={`Week ${w.week}: ${w.minutes}min`}
              />
              <span className="bar-label">W{w.week}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Streak */}
      <div className="growth-section">
        <h3>连续打卡</h3>
        <div className="growth-stat">
          <span className="growth-icon">🔥</span>
          <span className="growth-value">{player.streak} 天</span>
        </div>
      </div>

      {/* XP */}
      <div className="growth-section">
        <h3>XP</h3>
        <div className="growth-stat">
          <span className="growth-icon">⚡</span>
          <span className="growth-value">{player.xp} / {player.xpToNextLevel}</span>
        </div>
      </div>

      {/* Skill Growth */}
      <div className="growth-section">
        <h3>技能成长</h3>
        <div className="skill-growth-list">
          {skills.map((s) => (
            <div key={s.name} className="skill-growth-item">
              <span>{s.icon} {s.label}</span>
              <span className={`growth-arrow ${s.progress > 0 ? 'up' : ''}`}>
                ↑ {Math.floor(s.progress)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function buildWeekBars(log: { date: string; totalMinutes: number }[]) {
  const weekMap: Record<number, number> = {};
  if (log.length === 0) return [{ week: 1, minutes: 0 }];

  log.forEach((entry) => {
    const d = new Date(entry.date);
    const weekNum = getWeekNumber(d);
    weekMap[weekNum] = (weekMap[weekNum] ?? 0) + entry.totalMinutes;
  });

  return Object.entries(weekMap)
    .map(([week, minutes]) => ({ week: parseInt(week), minutes }))
    .sort((a, b) => a.week - b.week)
    .slice(-8);
}

function getWeekNumber(d: Date): number {
  const start = new Date(d.getFullYear(), 0, 1);
  const diff = d.getTime() - start.getTime();
  return Math.ceil((diff / 86400000 + start.getDay() + 1) / 7);
}
