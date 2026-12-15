import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Candy Fortunes by Cynthia Faye | Magic Fruit Sours',
  description: 'Sugar-coated fruit sours with a little surprise in every bag. Which of Cynthia’s 100 fortunes will you find? Coming soon.',
  alternates: { canonical: 'https://www.cynthiafaye.com/candyfortunes' },
  openGraph: { title: 'Candy Fortunes by Cynthia Faye | Magic Fruit Sours', description: 'Sugar-coated fruit sours with a little surprise in every bag. Coming soon.', type: 'website' },
};

export default function CandyFortunesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
