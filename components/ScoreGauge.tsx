'use client';

interface ScoreGaugeProps {
  score: number;
  label?: string;
  size?: number;
}

export function ScoreGauge({ score, label = 'Score', size = 140 }: ScoreGaugeProps) {
  const clamped = Math.max(0, Math.min(100, score));
  const hue = 40 + clamped * 1.2; // shift from orange to green
  const background = {
    background: `conic-gradient(hsl(${Math.min(hue, 140)} 85% 55%) ${clamped * 3.6}deg, rgba(148, 163, 184, 0.2) 0deg)`
  } as const;

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="flex items-center justify-center rounded-full bg-slate-900 text-center font-semibold shadow-inner"
        style={{ width: size, height: size, ...background }}
      >
        <div className="flex flex-col items-center justify-center rounded-full bg-slate-900/90 px-6 py-6 shadow-lg">
          <span className="text-4xl font-bold">{clamped}</span>
          <span className="text-sm uppercase text-slate-400">{label}</span>
        </div>
      </div>
    </div>
  );
}
