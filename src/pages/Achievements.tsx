import type { Achievement } from '../types';

interface Props {
  achievements: Achievement[];
}

export function Achievements({ achievements }: Props) {
  const unlocked = achievements.filter((a) => a.unlockedAt);
  const locked = achievements.filter((a) => !a.unlockedAt);

  return (
    <div className="page achievements-page">
      <h2 className="page-title">🏆 收藏系统</h2>
      <p className="page-sub">{unlocked.length} / {achievements.length} 已解锁</p>

      <div className="achievement-grid">
        {/* Unlocked first */}
        {unlocked.map((a) => (
          <div key={a.id} className="achievement-card unlocked">
            <div className="achievement-icon">{a.icon}</div>
            <div className="achievement-title">{a.title}</div>
            <div className="achievement-desc">{a.description}</div>
            <div className="achievement-date">{a.unlockedAt}</div>
          </div>
        ))}

        {/* Locked */}
        {locked.map((a) => (
          <div key={a.id} className="achievement-card locked">
            <div className="achievement-icon">🔒</div>
            <div className="achievement-title">{a.title}</div>
            <div className="achievement-desc">{a.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
