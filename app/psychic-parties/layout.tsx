import type { Metadata } from 'next';
import { partyJsonLd } from '@/app/lib/seo';

export const metadata: Metadata = {
  title: 'Psychic Parties on 30A | Bachelorette Parties & Girls’ Trips | Cynthia Faye',
  description: 'Book psychic medium Cynthia Faye for your 30A bachelorette party, girls’ trip, birthday or vacation rental get-together in Santa Rosa Beach, Destin or Panama City Beach. A fun, unforgettable bachelorette idea.',
  keywords: ['30A bachelorette party', '30A events', 'bachelorette party ideas 30A', 'Santa Rosa Beach bachelorette', 'Destin bachelorette party', 'Panama City Beach bachelorette', 'PCB bachelorette', 'psychic party', 'vacation psychic party', 'girls trip 30A', 'girls bachelorette party', 'psychic for bachelorette party', 'Airbnb experience 30A', 'VRBO 30A things to do', 'Cynthia Faye'],
  alternates: { canonical: '/psychic-parties' },
  openGraph: {
    title: 'Psychic Parties on 30A | Bachelorette Parties & Girls’ Trips',
    description: 'Bring psychic medium Cynthia Faye to your 30A bachelorette party, girls’ trip or vacation rental. Santa Rosa Beach, Destin & Panama City Beach.',
    type: 'website',
  },
};

export default function PartiesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(partyJsonLd) }} />
    </>
  );
}
