import React from 'react';
import { ArrowDown } from 'lucide-react';
import { Button } from './ui/button';
import { useLang } from '../context/LanguageContext';
import VideoPlayer from './VideoPlayer';

const HeroSection = () => {
  const { t } = useLang();

  const scrollToPurchase = () => {
    const el = document.getElementById('purchase');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-24">
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 -translate-x-1/2 w-[900px] h-[800px] rounded-full bg-sky-500/10 blur-[140px]" />
        <div className="absolute top-40 right-10 w-72 h-72 rounded-full bg-blue-600/10 blur-[110px]" />
        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,black,transparent)]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-12 items-center">
          {/* Left - copy */}
          <div className="text-center lg:text-left">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.02]">
              <span className="block">{t('hero.title1')}</span>
              <span className="block bg-gradient-to-r from-sky-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">{t('hero.title2')}</span>
            </h1>

            <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-base md:text-lg text-slate-400 leading-relaxed">
              {t('hero.subtitle')}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3">
              <Button
                size="lg"
                onClick={scrollToPurchase}
                className="bg-sky-500 hover:bg-sky-400 text-white h-12 px-6 font-semibold shadow-[0_0_35px_rgba(56,189,248,0.4)] hover:shadow-[0_0_45px_rgba(56,189,248,0.6)] transition-shadow gap-2"
              >
                {t('hero.cta')}
                <ArrowDown className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Right - video */}
          <div className="relative">
            <div className="absolute -inset-8 bg-gradient-to-br from-sky-500/25 via-blue-500/10 to-transparent blur-3xl rounded-3xl" />
            <div className="relative">
              <VideoPlayer />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
