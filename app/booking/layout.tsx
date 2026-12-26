import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Book a Psychic Reading | Cynthia Faye, Santa Rosa Beach & 30A',
  description: 'Book a Diamond, Signature or Crossover psychic reading with Cynthia Faye, “The Gift.” In person in Santa Rosa Beach, FL or by phone anywhere. Readings every day 8 AM – 8 PM.',
  alternates: { canonical: '/booking' },
};

export default function BookingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
