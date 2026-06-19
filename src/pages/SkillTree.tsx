import type { Skill } from '../types';
import { ProgressBar } from '../components/ProgressBar';

interface Props {
  skills: Skill[];
}

export function SkillTree({ skills }: Props) {
  return (
    <div className="page skill-tree">
      <h2 className="page-title">🌳 技能树</h2>
      <p className="page-sub">每周更新</p>
      <div className="skills-list">
        {skills.map((s) => (
          <div key={s.name} className="skill-card">
            <div className="skill-header">
              <span className="skill-icon">{s.icon}</span>
              <span className="skill-label">{s.label}</span>
              <span className="skill-pct">{Math.floor(s.progress)}%</span>
            </div>
            <ProgressBar pct={s.progress} color={getSkillColor(s.name)} />
          </div>
        ))}
      </div>
    </div>
  );
}

function getSkillColor(name: string): string {
  const colors: Record<string, string> = {
    chordTransitions: '#f59e0b',
    rhythm: '#ef4444',
    singAndPlay: '#8b5cf6',
    barreChords: '#10b981',
    musicTheory: '#3b82f6',
    earTraining: '#ec4899',
  };
  return colors[name] ?? '#888';
}
