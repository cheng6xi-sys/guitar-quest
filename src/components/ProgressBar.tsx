interface Props {
  pct: number;
  color?: string;
  height?: number;
  animated?: boolean;
}

export function ProgressBar({ pct, color = 'var(--xp-color)', height = 10, animated = true }: Props) {
  return (
    <div className="progress-bar" style={{ height }}>
      <div
        className={`progress-fill ${animated ? 'animated' : ''}`}
        style={{ width: `${Math.min(100, Math.max(0, pct))}%`, background: color }}
      />
    </div>
  );
}
