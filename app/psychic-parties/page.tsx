'use client';

import { useState } from 'react';
import Link from 'next/link';
import NavBar from '@/app/components/NavBar';
import Footer from '@/app/components/Footer';
import SparkleField from '@/app/components/SparkleField';
import GlitterDots from '@/app/components/GlitterDots';
import FaqList from '@/app/components/FaqList';
import { PARTY_FAQ, PARTY_HASHTAGS, SITE_URL } from '@/app/lib/seo';

const OCCASIONS = [
  { title: 'Bachelorette Parties', text: 'The bride and her crew get personal readings about love, marriage and what the future holds. The bach weekend activity everyone talks about.' },
  { title: 'Girls’ Trips', text: 'Make your girls’ weekend on 30A unforgettable with a night of laughs, “oh my gosh” moments and messages meant just for you.' },
  { title: 'Vacation Rental Get-Togethers', text: 'Staying in an Airbnb, VRBO or beach house? Cynthia can come to you for a magical evening with your group.' },
  { title: 'Birthdays & Bridal Showers', text: 'A one-of-a-kind way to celebrate the guest of honor, from milestone birthdays to bridal showers and engagement parties.' },
  { title: 'Family Vacations & Reunions', text: 'Bring the whole family together and connect with loved ones, here and beyond, during your Emerald Coast getaway.' },
  { title: 'Corporate & Team Events', text: 'Retreats, team outings and client events on 30A that your group will remember long after the trip.' },
];

const AREAS = ['30A', 'Santa Rosa Beach', 'Seaside', 'WaterColor', 'Grayton Beach', 'Seagrove', 'Rosemary Beach', 'Alys Beach', 'Inlet Beach', 'Miramar Beach', 'Destin', 'Panama City Beach'];

type SendState = 'idle' | 'sending' | 'sent' | 'error';

function PartyForm() {
  const [state, setState] = useState<SendState>('idle');
  const [error, setError] = useState('');

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState('sending');
    setError('');
    try {
      const res = await fetch('/api/party', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const out = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(out.error || 'Something went wrong. Please try again.');
      setState('sent');
      form.reset();
    } catch (err) {
      setState('error');
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  }

  if (state === 'sent') {
    return (
      <div className="cfp-form cfp-done" role="status">
        <p className="font-script text-5xl text-pink-600">Thank you!</p>
        <p className="font-body text-xl text-purple-800 mt-3">Your party request has been sent. Cynthia will be in touch soon to plan your magical night.</p>
        <button type="button" className="btn-gold mt-6" onClick={() => setState('idle')}>Send another request</button>
      </div>
    );
  }

  return (
    <form className="cfp-form" onSubmit={submit}>
      <div className="cfp-grid">
        <label>Your name<input name="name" required maxLength={120} autoComplete="name" /></label>
        <label>Phone number<input name="phone" type="tel" required maxLength={40} autoComplete="tel" /></label>
        <label>Email<input name="email" type="email" required maxLength={160} autoComplete="email" /></label>
        <label>Occasion
          <select name="occasion" defaultValue="Bachelorette party">
            <option>Bachelorette party</option>
            <option>Girls’ trip / weekend</option>
            <option>Birthday</option>
            <option>Bridal shower</option>
            <option>Vacation rental get-together</option>
            <option>Family vacation / reunion</option>
            <option>Corporate / team event</option>
            <option>Virtual party (Zoom)</option>
            <option>Other</option>
          </select>
        </label>
        <label>Party date<input name="date" type="date" /></label>
        <label>Number of guests<input name="guests" type="number" min={1} max={200} inputMode="numeric" /></label>
        <label className="cfp-wide">Where are you staying? <span className="cfp-opt">(town, rental or venue)</span><input name="location" maxLength={200} placeholder="e.g. Rosemary Beach rental, Destin, Seaside..." /></label>
        <label className="cfp-wide">Anything else? <span className="cfp-opt">(optional)</span><textarea name="message" rows={3} maxLength={2000} /></label>
      </div>
      <input name="website" type="text" tabIndex={-1} autoComplete="off" className="cfp-hp" aria-hidden="true" />
      {state === 'error' && <p className="cfp-err" role="alert">{error}</p>}
      <button type="submit" className="btn-glam cfp-submit" disabled={state === 'sending'}>
        &#10024; {state === 'sending' ? 'Sending…' : 'Request My Party'} &#10024;
      </button>
      <p className="cfp-note">Prefer to talk? Call or text <a href="tel:6369490117">(636) 949-0117</a>.</p>
    </form>
  );
}

export default function PsychicPartiesPage() {
  return (
    <main className="relative">
      <NavBar isBookingPage />

      <section className="relative overflow-hidden bg-glam-hero pt-32 pb-20 md:pt-40 md:pb-28 text-center">
        <SparkleField count={30} />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <p className="font-display text-sm md:text-base tracking-[0.3em] uppercase text-gold-bright">&#10022; 30A &bull; Santa Rosa Beach &bull; Destin &bull; PCB &#10022;</p>
          <h1 className="font-display text-4xl md:text-6xl text-white mt-5 leading-tight">
            Psychic Parties on <span className="text-gold-bright">30A</span>
          </h1>
          <p className="font-script text-4xl md:text-5xl text-pink-200 mt-4">Bachelorettes, girls’ trips &amp; vacation magic</p>
          <p className="font-body text-xl md:text-2xl text-purple-100 mt-6 max-w-2xl mx-auto leading-relaxed">
            Bring Cynthia Faye, &ldquo;The Gift,&rdquo; to your beach house, Airbnb, VRBO or venue for a night of personal readings your group will never forget. More than 45 years of experience.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
            <a href="#plan" className="btn-glam text-base md:text-lg">&#10024; Plan Your Party &#10024;</a>
            <a href="tel:6369490117" className="btn-gold text-sm md:text-base">Call or Text Cynthia</a>
          </div>
        </div>
      </section>

      <section className="relative py-20 md:py-28 bg-glam-light overflow-hidden">
        <GlitterDots count={12} />
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="font-display text-sm tracking-[0.3em] uppercase text-pink-500 mb-3">&#10024; Perfect For &#10024;</p>
            <h2 className="font-display text-3xl md:text-5xl text-purple-900">The Most Talked-About Party Activity on 30A</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {OCCASIONS.map((o) => (
              <div key={o.title} className="card-glam rounded-2xl p-7 text-center">
                <div className="text-gold text-2xl mb-2" aria-hidden="true">&#10022;</div>
                <h3 className="font-display text-xl text-purple-800 mb-2">{o.title}</h3>
                <p className="font-body text-lg text-purple-700/80 leading-relaxed">{o.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 md:py-24 bg-glam-pink overflow-hidden">
        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="font-display text-sm tracking-[0.3em] uppercase text-pink-500 mb-3">&#10024; How It Works &#10024;</p>
            <h2 className="font-display text-3xl md:text-5xl text-purple-900">Your Party, Planned With Cynthia</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              ['1', 'Send your request', 'Tell Cynthia your date, where you’re staying and how many guests. It takes one minute.'],
              ['2', 'Plan the details', 'Cynthia reaches out to plan the night around your group, at your rental, beach house or venue, or by Zoom.'],
              ['3', 'Enjoy the magic', 'Sit back while each guest gets messages about love, life and what’s ahead. Your future awaits!'],
            ].map(([n, t, d]) => (
              <div key={n} className="card-glam rounded-2xl p-7 text-center">
                <div className="mx-auto w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 text-white font-display text-xl flex items-center justify-center shadow-lg">{n}</div>
                <h3 className="font-display text-xl text-purple-800 mt-4 mb-2">{t}</h3>
                <p className="font-body text-lg text-purple-700/80 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <p className="font-display text-sm tracking-[0.25em] uppercase text-purple-500 mb-4">Parties along the Emerald Coast</p>
            <div className="flex flex-wrap justify-center gap-2">
              {AREAS.map((a) => (
                <span key={a} className="cfp-chip">{a}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="plan" className="relative py-20 md:py-28 bg-glam-light overflow-hidden scroll-mt-20">
        <GlitterDots count={10} />
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <div className="text-center mb-10">
            <p className="font-display text-sm tracking-[0.3em] uppercase text-pink-500 mb-3">&#10024; Plan Your Party &#10024;</p>
            <h2 className="font-display text-3xl md:text-5xl text-purple-900">Request a Psychic Party</h2>
            <p className="font-body text-xl text-purple-700/80 mt-4">Popular weekends fill up fast during wedding and spring break season.</p>
          </div>
          <PartyForm />
        </div>
      </section>

      <section className="relative py-20 md:py-24 bg-glam-pink overflow-hidden">
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <div className="text-center mb-10">
            <p className="font-display text-sm tracking-[0.3em] uppercase text-pink-500 mb-3">&#10024; Questions &#10024;</p>
            <h2 className="font-display text-3xl md:text-5xl text-purple-900">Psychic Parties FAQ</h2>
          </div>
          <FaqList faq={PARTY_FAQ} url={`${SITE_URL}/psychic-parties`} />
          <p className="cfp-tags">{PARTY_HASHTAGS.join('  ')}</p>
          <div className="text-center mt-10">
            <Link href="/booking" className="btn-gold inline-block">Book a Private Reading</Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
