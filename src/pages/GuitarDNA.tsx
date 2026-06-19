import type { AppData } from '../types';
import { DEFAULT_DNA } from '../data/defaults';
import { ProgressBar } from '../components/ProgressBar';

interface Props {
  data: AppData;
}

const DNA_STATS = [
  { key: 'stability' as const, label: '稳定性', icon: '⚖️' },
  { key: 'rhythm' as const, label: '节奏感', icon: '🥁' },
  { key: 'chordChanges' as const, label: '换和弦', icon: '🔄' },
  { key: 'pitch' as const, label: '音准', icon: '🎯' },
  { key: 'endurance' as const, label: '耐力', icon: '💪' },
  { key: 'stagePresence' as const, label: '舞台表现', icon: '🎭' },
  { key: 'musicality' as const, label: '乐感', icon: '🎼' },
];

export function GuitarDNAPage({ data }: Props) {
  const dna = data.guitarDNA ?? DEFAULT_DNA;
  const { player } = data;

  return (
    <div className="page dna-page">
      <h2 className="page-title">🧬 Guitar DNA</h2>
      <p className="page-sub">当前等级 Lv.{player.level}</p>

      <div className="dna-card">
        {DNA_STATS.map((stat) => (
          <div key={stat.key} className="dna-stat">
            <div className="dna-header">
              <span className="dna-icon">{stat.icon}</span>
              <span className="dna-label">{stat.label}</span>
              <span className="dna-value">{dna[stat.key]}</span>
            </div>
            <ProgressBar pct={dna[stat.key]} color="#8b5cf6" height={8} animated={false} />
          </div>
        ))}
      </div>

      <p className="dna-note">
        每月评估一次，记录你从民谣吉他初级到高级的完整旅程
      </p>
    </div>
  );
}
