import { ScanClient } from '@/components/ScanClient';

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col gap-10">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.3em] text-brand-light">Digital shelf agent</p>
        <h1 className="text-4xl font-bold text-white sm:text-5xl">Sorbent @ Coles realtime audit</h1>
        <p className="max-w-2xl text-sm text-slate-300 sm:text-base">
          Benchmark Sorbent toilet tissue SKUs on Coles.com.au, score core digital shelf levers, and prioritise fixes to
          close execution gaps against best practice.
        </p>
      </header>
      <ScanClient />
    </main>
  );
}
