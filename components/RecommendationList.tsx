'use client';

import type { DigitalShelfRecommendation } from '@/lib/types';

interface RecommendationListProps {
  items: DigitalShelfRecommendation[];
}

const PRIORITY_LABEL: Record<DigitalShelfRecommendation['priority'], string> = {
  high: 'High impact',
  medium: 'Medium impact',
  low: 'Low impact'
};

export function RecommendationList({ items }: RecommendationListProps) {
  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 text-sm text-slate-300">
        All core digital shelf levers look strong. Monitor price ladders ahead of the next catalogue week.
      </div>
    );
  }

  return (
    <ul className="grid gap-4">
      {items.map((item) => (
        <li key={`${item.title}-${item.detail}`} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <h4 className="text-base font-semibold text-white">{item.title}</h4>
            <span className={priorityBadge(item.priority)}>{PRIORITY_LABEL[item.priority]}</span>
          </div>
          <p className="mt-2 text-sm text-slate-300">{item.detail}</p>
        </li>
      ))}
    </ul>
  );
}

function priorityBadge(priority: DigitalShelfRecommendation['priority']) {
  const base = 'rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide';
  switch (priority) {
    case 'high':
      return `${base} bg-rose-500/20 text-rose-200`;
    case 'medium':
      return `${base} bg-amber-500/20 text-amber-200`;
    default:
      return `${base} bg-sky-500/20 text-sky-200`;
  }
}
