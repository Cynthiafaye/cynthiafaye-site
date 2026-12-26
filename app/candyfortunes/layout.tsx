import type { Metadata } from 'next';
import { candyJsonLd } from '@/app/lib/seo';

export const metadata: Metadata = {
  title: 'Candy Fortunes by Cynthia Faye | Magic Fruit Sours',
  description: 'Sugar-coated fruit sours with a little surprise in every bag. Which magic fortune will you get from Cynthia? Coming soon.',
  keywords: ['Candy Fortunes', 'Magic Fruit Sours', 'best new candy', 'fortune candy', 'candy with a fortune inside', 'sour gummies', 'vegan candy', 'gluten free candy', 'dye free candy', 'Cynthia Faye', '#CandyFortunes', '#MagicFruitSours', '#YourFutureAwaits', 'wholesale candy'],
  alternates: { canonical: 'https://www.cynthiafaye.com/candyfortunes' },
  openGraph: { title: 'Candy Fortunes by Cynthia Faye | Magic Fruit Sours', description: 'Sugar-coated fruit sours with a little surprise in every bag. Coming soon.', type: 'website' },
};

export default function CandyFortunesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(candyJsonLd) }} />
    </>
  );
}
