import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Candy Fortunes by Cynthia Faye | Coming Soon',
  description: 'Candy Fortunes by Cynthia Faye is coming soon. Your future awaits…',
  openGraph: { title: 'Candy Fortunes by Cynthia Faye | Coming Soon', description: 'Your future awaits…', type: 'website' },
};

export default function CandyFortunesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
