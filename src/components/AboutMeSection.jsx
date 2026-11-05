import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { useLang } from '../context/LanguageContext';
import { brand } from '../data/brand';
import { teamsWorkedWith } from '../data/mock';

const DiscordIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20.317 4.492c-1.53-.69-3.17-1.2-4.885-1.49a.075.075 0 0 0-.079.036c-.21.369-.444.85-.608 1.23a18.566 18.566 0 0 0-5.487 0 12.36 12.36 0 0 0-.617-1.23A.077.077 0 0 0 8.562 3c-1.714.29-3.354.8-4.885 1.491a.07.07 0 0 0-.032.027C.533 9.093-.32 13.555.099 17.961a.08.08 0 0 0 .031.055 20.03 20.03 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.201 13.201 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.963 19.963 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.094-.838-9.52-3.549-13.442a.061.061 0 0 0-.031-.028zM8.02 15.278c-1.182 0-2.157-1.086-2.157-2.419 0-1.333.956-2.42 2.157-2.42 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.955-2.42 2.157-2.42 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.419-2.157 2.419z" />
  </svg>
);
const XIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);
const TikTokIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.85a8.16 8.16 0 0 0 4.77 1.52V6.93a4.85 4.85 0 0 1-1.84-.24z" />
  </svg>
);
const TwitchIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714z" />
  </svg>
);

const AboutMeSection = () => {
  const { t } = useLang();

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="grid md:grid-cols-[auto_1fr] gap-10 md:gap-14 items-start">
          {/* PFP */}
          <div className="relative mx-auto md:mx-0">
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-sky-400/40 via-blue-500/20 to-transparent blur-xl" />
            <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <img src={brand.pfpUrl} alt="Lowg" className="w-full h-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <span className="text-white font-bold text-sm tracking-wider">LOWG</span>
                <span className="inline-flex items-center gap-1 text-[10px] text-slate-200 bg-white/10 backdrop-blur px-2 py-0.5 rounded-full border border-white/10">
                  <MapPin className="w-3 h-3" /> ES
                </span>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-300 text-xs font-semibold uppercase tracking-wider mb-4">
              World’s #1 Dropmap Maker
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">{t('about.title')}</h2>
            <p className="mt-3 text-slate-400 text-base font-medium">{t('about.role')}</p>
            <p className="mt-6 text-slate-300 leading-relaxed text-lg max-w-2xl">{t('about.bio')}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild className="bg-[#5865F2] hover:bg-[#4752c4] text-white h-11 font-semibold gap-2">
                <a href={brand.discord} target="_blank" rel="noreferrer">
                  <DiscordIcon className="w-4 h-4" /> Discord <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </Button>
              <Button asChild variant="outline" className="bg-white/5 hover:bg-white/10 border-white/10 text-white h-11 font-semibold gap-2">
                <a href={brand.twitter} target="_blank" rel="noreferrer">
                  <XIcon className="w-4 h-4" /> {brand.twitterHandle} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </Button>
              <Button asChild variant="outline" className="bg-white/5 hover:bg-white/10 border-white/10 text-white h-11 font-semibold gap-2">
                <a href={brand.tiktok} target="_blank" rel="noreferrer">
                  <TikTokIcon className="w-4 h-4" /> TikTok <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </Button>
              <Button asChild className="bg-[#9146FF] hover:bg-[#772ce8] text-white h-11 font-semibold gap-2">
                <a href={brand.twitch} target="_blank" rel="noreferrer">
                  <TwitchIcon className="w-4 h-4" /> Twitch <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </Button>
            </div>

            {/* Teams */}
            <div className="mt-10">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">{t('about.teamsTitle')}</h3>
              <div className="flex flex-wrap gap-2">
                {teamsWorkedWith.map((tm) => (
                  <a
                    key={tm.name}
                    href={tm.twitter}
                    target="_blank"
                    rel="noreferrer"
                    className="group px-3.5 py-2 rounded-lg border border-white/10 bg-white/[0.03] hover:border-sky-400/40 hover:bg-white/[0.06] transition"
                  >
                    <div className="text-sm font-bold text-white tracking-wide group-hover:text-sky-300 transition">{tm.name}</div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-wider">{tm.role}</div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMeSection;
