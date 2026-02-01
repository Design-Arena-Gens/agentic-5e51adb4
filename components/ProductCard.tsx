'use client';

import type { DigitalShelfProduct } from '@/lib/types';

interface ProductCardProps {
  product: DigitalShelfProduct;
}

const SIGNAL_LABELS: Record<keyof DigitalShelfProduct['signals'], string> = {
  titleQuality: 'Title strength',
  priceCompetitiveness: 'Value perception',
  availability: 'Availability',
  contentDepth: 'Content depth',
  ratings: 'Ratings & reviews',
  media: 'Media quality'
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="grid gap-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-sm backdrop-blur">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-800">
          {product.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.image} alt={product.title} className="h-full w-full object-cover" loading="lazy" />
          ) : (
            <span className="text-xs text-slate-500">No image</span>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <header className="flex flex-col gap-1">
            <h3 className="text-lg font-semibold text-slate-100">{product.title}</h3>
            <a
              href={product.url}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-brand-light transition hover:text-brand"
            >
              View on Coles ↗
            </a>
          </header>
          <dl className="grid grid-cols-2 gap-3 text-sm text-slate-300 sm:grid-cols-3">
            <div>
              <dt className="text-slate-500">Price</dt>
              <dd>{product.price ? `$${product.price.toFixed(2)}` : '—'}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Unit price</dt>
              <dd>
                {product.unitPrice ? `$${product.unitPrice.toFixed(2)} / ${product.unitMeasure ?? 'unit'}` : '—'}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Availability</dt>
              <dd>{product.availability ?? 'Unknown'}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Rating</dt>
              <dd>
                {product.rating ? `${product.rating.toFixed(1)} ★ (${product.reviews ?? '—'} reviews)` : 'No reviews'}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Pack size</dt>
              <dd>{product.packSize ?? 'Not set'}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Promotion</dt>
              <dd>{product.promotion ?? '—'}</dd>
            </div>
          </dl>
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className="text-xs uppercase text-slate-500">Digital shelf score</span>
          <span className="text-3xl font-bold text-white">{product.score}</span>
        </div>
      </div>

      <section className="grid gap-3">
        {Object.entries(product.signals).map(([key, value]) => (
          <div key={key} className="grid gap-1">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>{SIGNAL_LABELS[key as keyof typeof SIGNAL_LABELS]}</span>
              <span className="font-semibold text-slate-200">{Math.round(value)}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand to-emerald-400"
                style={{ width: `${Math.max(6, Math.round(value))}%` }}
              />
            </div>
          </div>
        ))}
      </section>

      {product.issues.length > 0 && (
        <section className="grid gap-2">
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Fix this next</h4>
          <ul className="grid gap-2">
            {product.issues.map((issue) => (
              <li
                key={`${issue.title}-${issue.detail}`}
                className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-3 text-sm text-slate-300"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-medium text-slate-100">{issue.title}</span>
                  <span className={priorityPill(issue.priority)}>{issue.priority}</span>
                </div>
                <p className="mt-1 text-xs text-slate-400">{issue.detail}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

function priorityPill(priority: 'high' | 'medium' | 'low') {
  const base = 'rounded-full px-3 py-1 text-xs font-semibold capitalize';
  switch (priority) {
    case 'high':
      return `${base} bg-rose-500/20 text-rose-200`;
    case 'medium':
      return `${base} bg-amber-500/20 text-amber-200`;
    default:
      return `${base} bg-emerald-500/20 text-emerald-200`;
  }
}
