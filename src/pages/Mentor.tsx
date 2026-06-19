import type { AppData } from '../types';

interface Props {
  data: AppData;
}

function getMentorAdvice(data: AppData) {
  const week = Math.ceil(data.log.length / 7) || 1;
  const totalMin = data.player.totalMinutes;

  if (totalMin < 60) {
    return {
      week,
      biggestWin: '你已经迈出了第一步！',
      nextFocus: '建立每日练琴习惯，哪怕只有10分钟',
      tips: ['固定一个练琴时间', '不需要完美，只需要坚持'],
    };
  }

  if (totalMin < 300) {
    return {
      week,
      biggestWin: '你的手指开始适应琴弦了',
      nextFocus: '专注 C-G-Am-Em 四大和弦的转换',
      tips: ['慢速练习，保证每个音都清晰', '用节拍器稳定节奏'],
    };
  }

  if (totalMin < 1000) {
    return {
      week,
      biggestWin: '你的右手终于开始稳定摆动了',
      nextFocus: '不要急着追求速度，把 G→Em 的转换做到完全不用看左手',
      tips: ['每天先用5分钟爬格子热身', '录音听听自己的节奏'],
    };
  }

  return {
    week,
    biggestWin: '你的进步正在加速！',
    nextFocus: '挑战第一首完整的弹唱曲目',
    tips: ['分段练习，先唱准再弹', '录下来看哪里需要改进'],
  };
}

export function Mentor({ data }: Props) {
  const advice = getMentorAdvice(data);

  return (
    <div className="page mentor-page">
      <h2 className="page-title">🧙 Mentor</h2>

      <div className="mentor-card">
        <div className="mentor-week">Week {advice.week}</div>

        <div className="mentor-section">
          <div className="mentor-label">🎉 这一周最大的进步</div>
          <p className="mentor-text">{advice.biggestWin}</p>
        </div>

        <div className="mentor-section">
          <div className="mentor-label">🎯 下一周重点</div>
          <p className="mentor-text">{advice.nextFocus}</p>
        </div>

        <div className="mentor-section">
          <div className="mentor-label">💡 建议</div>
          <ul className="mentor-tips">
            {advice.tips.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
