import React from 'react';
import { proPlayers } from '../data/mock';
import { useLang } from '../context/LanguageContext';
import { Button } from './ui/button';
import Avatar from './Avatar';

const XIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const PlayersMarquee = () => {
  const { t } = useLang();

  const scrollToPurchase = () => {
    const el = document.getElementById('purchase');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const row = (players, dir = 'left') => (
    <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <div className={`flex gap-3 whitespace-nowrap ${dir === 'left' ? 'animate-[marquee_60s_linear_infinite]' : 'animate-[marqueeR_60s_linear_infinite]'}`}>
        {[...players, ...players, ...players].map((p, i) => (
          <a
            key={i}
            href={`https://x.com/${p.handle}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2.5 pl-1 pr-4 py-1 rounded-full bg-white/5 border border-white/10 hover:border-sky-400/50 hover:bg-white/[0.08] transition"
          >
            <Avatar handle={p.handle} name={p.name} size={32} />
            <span className="text-sm font-semibold text-white tracking-wide">{p.name}</span>
            <XIcon className="w-3 h-3 text-slate-500" />
          </a>
        ))}
      </div>
    </div>
  );

  const half = Math.ceil(proPlayers.length / 2);

  return (
    <section className="relative py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-5 md:px-8 text-center mb-10">
        <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto">
          {t('players.title')}
        </p>
      </div>
      <div className="space-y-3">
        {row(proPlayers.slice(0, half), 'left')}
        {row(proPlayers.slice(half), 'right')}
      </div>
      <div className="text-center mt-12">
        <Button
          onClick={scrollToPurchase}
          size="lg"
          className="bg-sky-500 hover:bg-sky-400 text-white h-12 px-6 font-semibold shadow-[0_0_30px_rgba(56,189,248,0.35)]"
        >
          {t('players.cta')}
        </Button>
      </div>
    </section>
  );
};

export default PlayersMarquee;
