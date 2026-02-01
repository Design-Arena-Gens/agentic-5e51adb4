'use client';

import { useState } from 'react';
import type { ScanResponse } from '@/lib/types';
import { ProductCard } from './ProductCard';
import { ScoreGauge } from './ScoreGauge';
import { RecommendationList } from './RecommendationList';

const DEFAULT_BRAND = 'Sorbent';
const DEFAULT_KEYWORD = 'Sorbent toilet paper';

type FetchState = 'idle' | 'loading' | 'loaded' | 'error';

export function ScanClient() {
  const [brand, setBrand] = useState(DEFAULT_BRAND);
  const [keyword, setKeyword] = useState(DEFAULT_KEYWORD);
  const [state, setState] = useState<FetchState>('idle');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ScanResponse | null>(null);

  async function handleScan(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState('loading');
    setError(null);

    try {
      const response = await fetch('/api/scan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ brand, keyword })
      });

      if (!response.ok) {
        throw new Error('Scan failed');
      }

      const data = (await response.json()) as ScanResponse;
      setResult(data);
      setState('loaded');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setState('error');
    }
  }

  return (
    <section className="grid gap-10">
      <form
        onSubmit={handleScan}
        className="grid gap-4 rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-inner backdrop-blur"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="brand" className="text-sm font-medium text-slate-200">
            Brand
          </label>
          <input
            id="brand"
            value={brand}
            onChange={(event) => setBrand(event.target.value)}
            className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/40"
            placeholder="Brand name"
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="keyword" className="text-sm font-medium text-slate-200">
            Search term
          </label>
          <input
            id="keyword"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/40"
            placeholder="Coles search keyword"
            required
          />
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-400">
            The agent scrapes Coles PDP search results live where possible. If blocked, a curated benchmark snapshot is used so you still get actionable guidance.
          </p>
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-full bg-brand px-5 py-3 text-sm font-semibold uppercase tracking-wide text-white transition focus:outline-none focus:ring-2 focus:ring-brand/40 disabled:cursor-not-allowed disabled:bg-slate-700"
            disabled={state === 'loading'}
          >
            {state === 'loading' ? 'Scanning…' : 'Run Scan'}
          </button>
        </div>
      </form>

      {state === 'error' && error && (
        <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 p-5 text-sm text-rose-100">
          {error}
        </div>
      )}

      {state === 'loaded' && result && (
        <div className="grid gap-10">
          <section className="grid gap-6 rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-inner">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
              <ScoreGauge score={result.summary.averageScore} label="Digital shelf" />
              <div className="flex-1 space-y-4">
                <header className="space-y-2">
                  <p className="text-sm uppercase tracking-wide text-slate-400">{result.brand}</p>
                  <h2 className="text-2xl font-semibold text-white">Coles.com.au audit</h2>
                  <p className="text-sm text-slate-300">
                    {result.summary.productCount} Sorbent SKUs analysed · Availability health {result.summary.availability}% · Ratings strength {result.summary.ratingsCoverage}%
                  </p>
                </header>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-300">
                  <p>
                    Source: {result.source === 'live' ? 'Live scrape' : 'Benchmark snapshot'} · refreshed{' '}
                    {new Intl.DateTimeFormat('en-AU', {
                      dateStyle: 'medium',
                      timeStyle: 'short'
                    }).format(new Date(result.fetchedAt))}
                  </p>
                </div>
              </div>
            </div>
            <div className="grid gap-4">
              <h3 className="text-lg font-semibold text-white">Top actions</h3>
              <RecommendationList items={result.summary.keyRisks} />
            </div>
          </section>

          <section className="grid gap-6">
            <h3 className="text-xl font-semibold text-white">SKU scorecards</h3>
            <div className="grid gap-6">
              {result.products.map((product) => (
                <ProductCard key={product.url} product={product} />
              ))}
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
