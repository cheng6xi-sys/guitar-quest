import { useState } from 'react';
import type { PracticeLogEntry } from '../types';

interface Props {
  log: PracticeLogEntry[];
}

export function PracticeLog({ log }: Props) {
  const [filter, setFilter] = useState<'all' | 'week' | 'month'>('all');

  const filtered = [...log].reverse().filter((entry) => {
    if (filter === 'all') return true;
    const entryDate = new Date(entry.date);
    const now = new Date();
    const cutoff = new Date(now.getTime() - (filter === 'week' ? 7 : 30) * 86400000);
    return entryDate >= cutoff;
  });

  return (
    <div className="page practice-log">
      <h2 className="page-title">📝 练琴日志</h2>

      <div className="filter-row">
        {(['all', 'week', 'month'] as const).map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {{ all: '全部', week: '近一周', month: '近一月' }[f]}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">还没有练琴记录，完成第一个 Quest 吧！</div>
      ) : (
        <div className="log-list">
          {filtered.map((entry, i) => (
            <div key={i} className="log-card">
              <div className="log-header">
                <span className="log-day">Day {entry.day}</span>
                <span className="log-date">{entry.date}</span>
              </div>
              <div className="log-stats">
                <div className="log-stat">
                  <span className="log-stat-icon">⏱️</span>
                  <span>练琴 {entry.totalMinutes} 分钟</span>
                </div>
                <div className="log-stat">
                  <span className="log-stat-icon">🎵</span>
                  <span>BPM {entry.bpm}</span>
                </div>
              </div>
              <div className="log-details">
                <div>最难: {entry.hardestPart || '-'}</div>
                <div>最好: {entry.bestPart || '-'}</div>
              </div>
              <div className="log-rating">
                {'★'.repeat(entry.rating)}{'☆'.repeat(5 - entry.rating)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
