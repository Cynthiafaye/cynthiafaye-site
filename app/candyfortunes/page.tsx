'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import SparkleField from '@/app/components/SparkleField';
import GlitterDots from '@/app/components/GlitterDots';

type Star = { id: number; left: string; top: string; size: number; delay: string; duration: string; drift: string };

// Gold four-point stars that drift and twinkle across the page.
function FloatingStars({ count = 26 }: { count?: number }) {
  const [stars, setStars] = useState<Star[]>([]);
  useEffect(() => {
    setStars(Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: 10 + Math.random() * 26,
      delay: `${Math.random() * 6}s`,
      duration: `${6 + Math.random() * 8}s`,
      drift: `${-30 + Math.random() * 60}px`,
    })));
  }, [count]);
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {stars.map((s) => (
        <svg
          key={s.id}
          className="cf-star"
          viewBox="0 0 24 24"
          style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: `${s.delay}, ${s.delay}`, animationDuration: `${s.duration}, 2.4s`, ['--drift' as string]: s.drift }}
        >
          <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0Z" fill="url(#cfGold)" />
        </svg>
      ))}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id="cfGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff6c8" />
            <stop offset="45%" stopColor="#ffd700" />
            <stop offset="100%" stopColor="#c8932e" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export default function CandyFortunesPage() {
  return (
    <main className="cf-page relative min-h-screen flex items-center justify-center overflow-hidden">
      <SparkleField count={60} />
      <GlitterDots count={45} />
      <FloatingStars count={28} />

      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-pink-500/20 rounded-full blur-[110px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[130px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[34rem] h-[34rem] bg-gold-bright/10 rounded-full blur-[150px]" />

      <Link href="/" className="absolute top-6 left-6 z-20 font-script text-3xl text-gold-bright hover:text-pink-200 transition-colors">
        Cynthia Faye
      </Link>

      <div className="relative z-10 text-center px-6 py-16 max-w-3xl mx-auto">
        <p className="cf-coming font-display uppercase tracking-[0.45em] text-lg md:text-2xl animate-slide-up" style={{ animationFillMode: 'both' }}>
          Coming Soon
        </p>

        <div className="cf-logo-wrap mx-auto mt-8 mb-10 animate-float">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/candy-fortunes-logo.png" alt="Candy Fortunes by Cynthia Faye" className="relative w-full h-auto" />
        </div>

        <p className="font-script text-5xl md:text-7xl text-shimmer animate-slide-up" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
          Your future awaits&hellip;
        </p>

        <div className="divider-glam w-48 mx-auto my-8" />

        <Link href="/" className="font-display uppercase tracking-[0.25em] text-sm text-purple-200 hover:text-gold-bright transition-colors">
          &#10024; Back to Cynthia Faye &#10024;
        </Link>
      </div>
    </main>
  );
}
