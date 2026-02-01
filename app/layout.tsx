import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sorbent Digital Shelf Agent',
  description: 'Audits Sorbent products on Coles.com.au and surfaces actionable digital shelf improvements.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-900 text-slate-100">
        <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </div>
      </body>
    </html>
  );
}
