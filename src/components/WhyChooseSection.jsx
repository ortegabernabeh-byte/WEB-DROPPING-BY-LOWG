import React from 'react';
import { X, Check } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { brand } from '../data/brand';

const WhyChooseSection = () => {
  const { t } = useLang();

  return (
    <section className="relative py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">{t('why.title')}</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {/* Without */}
          <div className="relative p-7 md:p-9 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-6">{t('why.withoutTitle')}</h3>
            <ul className="space-y-4">
              {['w1', 'w2', 'w3'].map((k) => (
                <li key={k} className="flex items-start gap-3">
                  <div className="shrink-0 w-6 h-6 rounded-full bg-red-500/15 border border-red-500/30 flex items-center justify-center mt-0.5">
                    <X className="w-3.5 h-3.5 text-red-400" strokeWidth={3} />
                  </div>
                  <span className="text-slate-300 leading-relaxed">{t(`why.${k}`)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* With - recommended */}
          <div className="relative p-7 md:p-9 rounded-2xl border border-sky-400/40 bg-gradient-to-b from-sky-500/[0.08] to-transparent shadow-[0_0_50px_rgba(56,189,248,0.15)]">
            <div className="absolute top-5 right-5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider bg-sky-500 text-white">
              {t('why.recommended')}
            </div>
            <div className="flex items-center gap-3 mb-6">
              <h3 className="text-xl md:text-2xl font-bold text-white">{t('why.withTitle')}</h3>
              <img
                src={brand.logoUrl}
                alt={brand.name}
                className="h-10 md:h-12 w-auto object-contain opacity-95 drop-shadow-[0_0_16px_rgba(56,189,248,0.55)]"
              />
            </div>
            <ul className="space-y-4">
              {['g1', 'g2', 'g3'].map((k) => (
                <li key={k} className="flex items-start gap-3">
                  <div className="shrink-0 w-6 h-6 rounded-full bg-sky-500/20 border border-sky-400/40 flex items-center justify-center mt-0.5">
                    <Check className="w-3.5 h-3.5 text-sky-300" strokeWidth={3} />
                  </div>
                  <span className="text-slate-200 leading-relaxed">{t(`why.${k}`)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
