import { useState } from 'react';
import { useGameData } from './hooks/useGameData';
import { useDarkMode } from './hooks/useDarkMode';
import { Dashboard } from './pages/Dashboard';
import { QuestPage } from './pages/QuestPage';
import { SkillTree } from './pages/SkillTree';
import { PracticeLog } from './pages/PracticeLog';
import { Growth } from './pages/Growth';
import { Mentor } from './pages/Mentor';
import { GuitarDNAPage } from './pages/GuitarDNA';
import { Achievements } from './pages/Achievements';
import { generateDailyQuest } from './data/quests';

type Page =
  | 'dashboard'
  | 'quest'
  | 'skills'
  | 'log'
  | 'growth'
  | 'mentor'
  | 'dna'
  | 'achievements';

export default function App() {
  const { data, completeQuest, setCurrentQuest } = useGameData();
  const { dark, toggle: toggleDark } = useDarkMode();
  const [page, setPage] = useState<Page>('dashboard');

  const handleGenerateQuest = () => {
    const quest = generateDailyQuest(data);
    setCurrentQuest(quest);
    setPage('quest');
  };

  const handleQuestComplete = () => {
    completeQuest();
    setPage('dashboard');
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <h1 className="app-title" onClick={() => setPage('dashboard')}>
          🎸 Guitar Quest
        </h1>
        <button className="theme-toggle" onClick={toggleDark}>
          {dark ? '☀️' : '🌙'}
        </button>
      </header>

      {/* Page Content */}
      <main className="app-main">
        {page === 'dashboard' && (
          <Dashboard data={data} onQuestClick={handleGenerateQuest} />
        )}
        {page === 'quest' && (
          <QuestPage
            quest={data.currentQuest}
            onComplete={handleQuestComplete}
            onBack={() => setPage('dashboard')}
          />
        )}
        {page === 'skills' && <SkillTree skills={data.skills} />}
        {page === 'log' && <PracticeLog log={data.log} />}
        {page === 'growth' && <Growth data={data} />}
        {page === 'mentor' && <Mentor data={data} />}
        {page === 'dna' && <GuitarDNAPage data={data} />}
        {page === 'achievements' && <Achievements achievements={data.achievements} />}
      </main>

      {/* Navigation */}
      <nav className="bottom-nav">
        <NavItem icon="🏠" label="Home" active={page === 'dashboard'} onClick={() => setPage('dashboard')} />
        <NavItem icon="🌳" label="Skills" active={page === 'skills'} onClick={() => setPage('skills')} />
        <NavItem icon="📝" label="Log" active={page === 'log'} onClick={() => setPage('log')} />
        <NavItem icon="📈" label="Growth" active={page === 'growth'} onClick={() => setPage('growth')} />
        <NavItem icon="🧙" label="Mentor" active={page === 'mentor'} onClick={() => setPage('mentor')} />
        <NavItem icon="🧬" label="DNA" active={page === 'dna'} onClick={() => setPage('dna')} />
        <NavItem icon="🏆" label="Badges" active={page === 'achievements'} onClick={() => setPage('achievements')} />
      </nav>
    </div>
  );
}

function NavItem({
  icon,
  label,
  active,
  onClick,
}: {
  icon: string;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button className={`nav-item ${active ? 'active' : ''}`} onClick={onClick}>
      <span className="nav-icon">{icon}</span>
      <span className="nav-label">{label}</span>
    </button>
  );
}
