'use client';

import { useEffect, useRef, useState } from 'react';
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
  const fortuneRef = useRef<HTMLDialogElement>(null);
  const openFortune = () => {
    const d = fortuneRef.current;
    if (!d) return;
    if (typeof d.showModal === 'function') d.showModal();
    else d.setAttribute('open', '');
  };
  const closeFortune = () => {
    const d = fortuneRef.current;
    if (!d) return;
    if (typeof d.close === 'function') d.close();
    else d.removeAttribute('open');
  };

  return (
    <main className="cf-page cfl relative min-h-screen overflow-hidden">
      <SparkleField count={60} />
      <GlitterDots count={45} />
      <FloatingStars count={28} />

      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 25% 20%, rgba(255,255,255,0.3), transparent 35%), radial-gradient(circle at 80% 70%, rgba(217,70,239,0.18), transparent 40%)' }} />

      <header className="cfl-head relative z-20">
        <a href="/" className="font-script text-3xl text-[#8b1a55] hover:text-white transition-colors">
          Cynthia Faye
        </a>
        <nav className="cfl-nav">
          <a href="#inside">What&apos;s inside</a>
          <a href="/" className="cfl-hide-sm">Meet Cynthia</a>
        </nav>
      </header>

      <section className="cfl-hero relative z-10">
        <div className="cfl-copy">
          <p className="cf-coming font-display uppercase tracking-[0.45em] text-sm md:text-base">Coming Soon</p>
          <h1 className="cfl-logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/candyfortunes/candy-fortunes-logo.webp" alt="Candy Fortunes by Cynthia Faye" width={900} height={548} fetchPriority="high" />
          </h1>
          <h2 className="cfl-h2">Magic Fruit Sours</h2>
          <p className="cfl-p">
            Sugar-coated fruit sours with a little surprise in every bag. Which of Cynthia&rsquo;s 100 fortunes will you find?
          </p>
          <button type="button" className="cfl-btn" onClick={openFortune}>
            <span aria-hidden="true">&#10022;</span>Reveal My Fortune
          </button>
        </div>
        <div className="cfl-dish">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/candyfortunes/candy-dish-1536.webp"
            srcSet="/candyfortunes/candy-dish-900.webp 900w, /candyfortunes/candy-dish-1536.webp 1536w"
            sizes="(max-width: 760px) 100vw, 55vw"
            alt="Crystal dish piled with sugar-coated Candy Fortunes fruit sours"
            width={1536}
            height={1024}
          />
        </div>
      </section>

      <div className="cfl-strip relative z-10">
        100% Vegan<span aria-hidden="true">&#10022;</span>Gluten Free<span aria-hidden="true">&#10022;</span>Dye Free
      </div>

      <section id="inside" className="cfl-inside relative z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="cfl-pack"
          src="/candyfortunes/pouch-front.webp"
          alt="Pink Candy Fortunes Magic Fruit Sours snack pouch"
          width={712}
          height={772}
          loading="lazy"
          decoding="async"
        />
        <div className="cfl-story">
          <small>Inside the bag</small>
          <h2 className="cfl-h2">Ten little surprises</h2>
          <p className="cfl-p">
            Each bag holds 10 snack-size pouches of Magic Fruit Sours. Open a pouch to find 20 grams of sweet, tangy candy and a fortune written by psychic and medium Cynthia Faye.
          </p>
          <p className="cfl-p">Keep your favorite message tucked in your wallet or pass it along to someone who needs it.</p>
          <b>Contains soy</b>
        </div>
      </section>

      <footer className="cfl-foot relative z-10">
        <a href="/">CynthiaFaye.com</a>
        <span aria-hidden="true">&#10022;</span>
        <a href="https://www.tiktok.com/@cynthiafayethegift" target="_blank" rel="noopener noreferrer">Cynthia on TikTok</a>
      </footer>

      <dialog
        ref={fortuneRef}
        className="cfl-fortune"
        aria-label="Your magic fortune"
        onClick={(e) => { if (e.target === e.currentTarget) closeFortune(); }}
      >
        <button type="button" className="cfl-x" aria-label="Close fortune" onClick={closeFortune}>&times;</button>
        <div aria-hidden="true">&#10023; &#10022; &#10023;</div>
        <blockquote>Your Magic Fortune Coming Soon!</blockquote>
        <div aria-hidden="true">&#10022;</div>
      </dialog>
    </main>
  );
}
