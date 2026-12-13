import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Candy Fortunes by Cynthia Faye | Coming Soon',
  description: 'Candy Fortunes by Cynthia Faye is coming soon. Your future awaits…',
};

export default function CandyFortunesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
