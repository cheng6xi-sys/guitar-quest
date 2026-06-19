import { useState, useEffect } from 'react';
import type { Quest, QuestTask } from '../types';

interface Props {
  quest: Quest | null;
  onComplete: () => void;
  onBack: () => void;
}

export function QuestPage({ quest, onComplete, onBack }: Props) {
  const [tasks, setTasks] = useState<QuestTask[]>(quest?.tasks ?? []);
  const [showComplete, setShowComplete] = useState(false);

  useEffect(() => {
    if (quest) setTasks(quest.tasks.map((t) => ({ ...t })));
  }, [quest]);

  if (!quest) {
    return (
      <div className="page quest-page">
        <h2>No quest generated yet!</h2>
        <button onClick={onBack}>← Back</button>
      </div>
    );
  }

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const allDone = tasks.every((t) => t.completed);
  const totalMin = tasks.reduce((s, t) => s + (t.completed ? t.durationMinutes : 0), 0);

  return (
    <div className="page quest-page">
      <div className="quest-header">
        <button className="back-btn" onClick={onBack}>←</button>
        <div>
          <div className="quest-day">Day {quest.day}</div>
          <div className="quest-type-badge">{quest.type === 'main' ? '主线' : quest.type === 'side' ? '支线' : 'BOSS'}</div>
        </div>
      </div>

      {quest.reason && <div className="quest-reason">💡 {quest.reason}</div>}

      <div className="quest-tasks">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`quest-task ${task.completed ? 'completed' : ''}`}
            onClick={() => toggleTask(task.id)}
          >
            <div className="task-check">{task.completed ? '✅' : '☐'}</div>
            <div className="task-info">
              <div className="task-label">{task.label}</div>
              <div className="task-duration">{task.durationMinutes} min</div>
            </div>
            {task.completed && <div className="task-done-mark" />}
          </div>
        ))}
      </div>

      <div className="quest-reward">
        <span>🎁 奖励</span>
        <span className="reward-xp">+{quest.xpReward} XP</span>
      </div>

      <button
        className={`complete-btn ${allDone ? 'active' : ''}`}
        disabled={!allDone || showComplete}
        onClick={() => {
          setShowComplete(true);
          setTimeout(() => {
            onComplete();
            setShowComplete(false);
          }, 1500);
        }}
      >
        {showComplete ? '🎉 Quest Complete!' : allDone ? '完成 Quest' : `已完成 ${totalMin} min`}
      </button>

      {showComplete && (
        <div className="quest-complete-overlay">
          <div className="quest-complete-anim">
            <div className="complete-icon">🏆</div>
            <div className="complete-text">Quest Complete!</div>
            <div className="complete-xp">+{quest.xpReward} XP</div>
          </div>
        </div>
      )}
    </div>
  );
}
