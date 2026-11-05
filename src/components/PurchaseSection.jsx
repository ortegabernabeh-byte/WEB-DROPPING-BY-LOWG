import React, { useState } from 'react';
import { UserRound, Users, Crown, Check, Zap, Star } from 'lucide-react';
import { Button } from './ui/button';
import { useLang } from '../context/LanguageContext';
import { brand } from '../data/brand';
import PaymentModal from './PaymentModal';

// Prices/descriptions taken from droppingbylowgg.vercel.app
const individualServices = [
  {
    key: 'reload',
    icon: Zap,
    title: 'RELOAD DROPMAP',
    priceEUR: 5,
    priceUSD: 6,
    tagline: { es: 'Reload dropmap link', en: 'Reload dropmap link', de: 'Reload dropmap link', fr: 'Reload dropmap link', ja: 'Reload dropmap link' },
    price: '5€',
    priceAlt: '6$',
    features: [
      { es: 'Reload dropmap link', en: 'Reload dropmap link', de: 'Reload dropmap link', fr: 'Reload dropmap link', ja: 'Reload dropmap link' },
      { es: 'Máxima calidad', en: 'Best quality', de: 'Beste Qualität', fr: 'Meilleure qualité', ja: '最高の品質' },
      { es: 'Drops con todas las funciones actualizadas', en: 'Drops with every feature updated', de: 'Drops mit allen aktualisierten Features', fr: 'Drops avec toutes les fonctions mises à jour', ja: 'すべての機能が更新されたドロップ' },
      { es: 'Entrega en 24h máx.', en: '24h max delivery', de: 'Max. Lieferung in 24h', fr: 'Livraison sous 24h max', ja: '最大24時間で配送' },
      { es: 'Soporte por Discord o Twitter DMs', en: 'Support through Discord or Twitter DMs', de: 'Support über Discord oder Twitter DMs', fr: 'Support par Discord ou Twitter DMs', ja: 'DiscordまたはTwitter DMでサポート' },
    ],
  },
  {
    key: 'dropmap',
    icon: UserRound,
    title: 'DROPMAP',
    priceEUR: 7,
    priceUSD: 8,
    tagline: { es: 'El más popular', en: 'The most popular', de: 'Am beliebtesten', fr: 'Le plus populaire', ja: '一番人気' },
    price: '7€',
    priceAlt: '8$',
    popular: true,
    features: [
      { es: 'Dropmap link', en: 'Dropmap link', de: 'Dropmap link', fr: 'Dropmap link', ja: 'Dropmap link' },
      { es: 'Máxima calidad', en: 'Best quality', de: 'Beste Qualität', fr: 'Meilleure qualité', ja: '最高の品質' },
      { es: 'Drops con todas las funciones actualizadas', en: 'Drops with every feature updated', de: 'Drops mit allen aktualisierten Features', fr: 'Drops avec toutes les fonctions mises à jour', ja: 'すべての機能が更新されたドロップ' },
      { es: 'Entrega en 24h máx.', en: '24h max delivery', de: 'Max. Lieferung in 24h', fr: 'Livraison sous 24h max', ja: '最大24時間で配送' },
      { es: 'Soporte por Discord o Twitter DMs', en: 'Support through Discord or Twitter DMs', de: 'Support über Discord oder Twitter DMs', fr: 'Support par Discord ou Twitter DMs', ja: 'DiscordまたはTwitter DMでサポート' },
    ],
  },
  {
    key: 'lowg',
    icon: Star,
    title: 'LOWG SERVICE',
    priceEUR: 50,
    priceUSD: 60,
    tagline: { es: 'Pago mensual exclusivo', en: 'Exclusive monthly payment', de: 'Exklusive monatliche Zahlung', fr: 'Paiement mensuel exclusif', ja: '月次専用支払い' },
    price: '50€',
    priceAlt: '60$',
    features: [
      { es: 'Pago mensual exclusivo para orgs/tier coaches/tier players', en: 'Exclusive monthly payment for orgs/tier coaches/tier players', de: 'Exklusive Monatszahlung für Orgs/Top-Coaches/Top-Spieler', fr: 'Paiement mensuel exclusif pour orgs/tier coaches/tier players', ja: 'オルグ/トップコーチ/トッププレイヤー専用の月次支払い' },
      { es: 'Drops ilimitados con todas las funciones', en: 'Unlimited drops with every feature updated', de: 'Unbegrenzte Drops mit allen Features', fr: 'Drops illimités avec toutes les fonctions', ja: 'すべての機能を備えた無制限ドロップ' },
      { es: 'Contenido de landing exclusivo', en: 'Exclusive landing content', de: 'Exklusive Landing-Inhalte', fr: 'Contenu de landing exclusif', ja: '専用ランディングコンテンツ' },
      { es: 'Entrega 5m - 10m', en: '5m - 10m delivery', de: '5–10 Min Lieferung', fr: 'Livraison 5–10 min', ja: '5〜10分で配送' },
      { es: 'Soporte personal por Twitter DMs', en: 'Personal support through Twitter DMs', de: 'Persönlicher Support über Twitter DMs', fr: 'Support personnel par Twitter DMs', ja: 'Twitter DMでのパーソナルサポート' },
    ],
  },
];

const proService = {
  key: 'pro',
  icon: Crown,
  title: 'PRO SERVICE',
  tagline: { es: 'Servicio exclusivo personalizado', en: 'Exclusive personalized service', de: 'Exklusiver personalisierter Service', fr: 'Service exclusif personnalisé', ja: '専用パーソナライズドサービス' },
  price: { es: 'A consultar', en: 'On request', de: 'Auf Anfrage', fr: 'Sur demande', ja: 'お問合せ' },
  priceAlt: { es: 'Personalizado', en: 'Custom', de: 'Individuell', fr: 'Personnalisé', ja: 'カスタム' },
  isPro: true,
  features: [
    { es: 'Dropmap link', en: 'Dropmap link', de: 'Dropmap link', fr: 'Dropmap link', ja: 'Dropmap link' },
    { es: 'Calidad exclusiva', en: 'Exclusive quality', de: 'Exklusive Qualität', fr: 'Qualité exclusive', ja: 'エクスクルーシブブな品質' },
    { es: 'Acuerdos exclusivos', en: 'Exclusive agreements', de: 'Exklusive Vereinbarungen', fr: 'Accords exclusifs', ja: '専用契約' },
    { es: 'Entrega 5m - 10m', en: '5m - 10m delivery', de: '5–10 Min Lieferung', fr: 'Livraison 5–10 min', ja: '5〜10分で配送' },
    { es: 'Contenido de landing exclusivo', en: 'Exclusive landing content', de: 'Exklusive Landing-Inhalte', fr: 'Contenu de landing exclusif', ja: '専用ランディングコンテンツ' },
    { es: 'Soporte personal por Twitter DMs', en: 'Personal support through Twitter DMs', de: 'Persönlicher Support über Twitter DMs', fr: 'Support personnel par Twitter DMs', ja: 'Twitter DMでのパーソナルサポート' },
  ],
};

const PurchaseSection = () => {
  const { t, lang } = useLang();
  const [selected, setSelected] = useState('individual');
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);

  const handleBuy = (product) => {
    setCurrentProduct({
      title: product.title,
      priceEUR: product.priceEUR,
      priceUSD: product.priceUSD,
      paypalHandle: 'LowgFN',
    });
    setPaymentOpen(true);
  };

  const handleContact = () => {
    window.open(brand.discord, '_blank');
  };

  const renderCard = (s, i) => {
    const Icon = s.icon;
    const isPop = s.popular;
    const isPro = s.isPro;
    const priceStr = typeof s.price === 'string' ? s.price : s.price[lang] || s.price.es;
    const priceAltStr = typeof s.priceAlt === 'string' ? s.priceAlt : s.priceAlt[lang] || s.priceAlt.es;

    return (
      <div
        key={s.key || i}
        className={`relative p-6 md:p-7 rounded-2xl border-2 transition ${
          isPop
            ? 'border-sky-400/60 bg-gradient-to-b from-sky-500/[0.08] to-transparent shadow-[0_0_60px_rgba(56,189,248,0.18)]'
            : isPro
              ? 'border-sky-400/40 bg-gradient-to-b from-blue-500/[0.06] to-transparent'
              : 'border-white/10 bg-white/[0.02] hover:border-white/25'
        }`}
      >
        {isPop && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest bg-sky-500 text-white shadow-[0_0_15px_rgba(56,189,248,0.5)]">
            {t('purchase.popular')}
          </div>
        )}
        {isPro && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest bg-blue-500 text-white">
            {t('purchase.exclusive')}
          </div>
        )}

        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-lg bg-sky-500/10 border border-sky-400/20 flex items-center justify-center">
            <Icon className="w-5 h-5 text-sky-300" />
          </div>
          <h3 className="text-lg md:text-xl font-black text-white tracking-wide">{s.title}</h3>
        </div>
        <p className="text-sm text-slate-400">{s.tagline[lang] || s.tagline.es}</p>

        <div className="my-5 flex items-baseline gap-2">
          <span className="text-4xl md:text-5xl font-black text-white tracking-tight">{priceStr}</span>
          <span className="text-slate-500 font-medium">{priceAltStr ? `/ ${priceAltStr}` : ''}</span>
        </div>

        <ul className="space-y-2.5 mb-6">
          {s.features.map((f, j) => (
            <li key={j} className="flex items-start gap-2.5 text-sm text-slate-300">
              <Check className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <span>{f[lang] || f.es}</span>
            </li>
          ))}
        </ul>

        <Button
          onClick={() => (isPro ? handleContact() : handleBuy(s))}
          className={`w-full h-11 font-semibold ${
            isPop
              ? 'bg-sky-500 hover:bg-sky-400 text-white shadow-[0_0_25px_rgba(56,189,248,0.35)]'
              : isPro
                ? 'bg-blue-500 hover:bg-blue-400 text-white'
                : 'bg-white/10 hover:bg-white/20 text-white'
          }`}
        >
          {isPro ? t('purchase.contact') : t('purchase.buy')}
        </Button>
      </div>
    );
  };

  return (
    <section id="purchase" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">{t('purchase.title')}</h2>
          <p className="mt-3 text-slate-400 text-lg">{t('purchase.subtitle')}</p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch justify-center gap-4 max-w-2xl mx-auto mb-12">
          <button
            onClick={() => setSelected('individual')}
            className={`flex-1 flex items-center justify-center gap-3 px-6 py-4 rounded-xl border-2 transition ${
              selected === 'individual'
                ? 'border-sky-400 bg-sky-500/10 text-white shadow-[0_0_30px_rgba(56,189,248,0.25)]'
                : 'border-white/10 bg-white/[0.02] text-slate-200 hover:border-white/25 hover:bg-white/[0.05]'
            }`}
          >
            <UserRound className={`w-5 h-5 ${selected === 'individual' ? 'text-sky-300' : 'text-slate-400'}`} />
            <span className="font-semibold">{t('purchase.individual')}</span>
          </button>

          <button
            onClick={() => setSelected('pro')}
            className={`flex-1 flex items-center justify-center gap-3 px-6 py-4 rounded-xl border-2 transition ${
              selected === 'pro'
                ? 'border-sky-400 bg-sky-500/10 text-white shadow-[0_0_30px_rgba(56,189,248,0.25)]'
                : 'border-white/10 bg-white/[0.02] text-slate-200 hover:border-white/25 hover:bg-white/[0.05]'
            }`}
          >
            <Users className={`w-5 h-5 ${selected === 'pro' ? 'text-sky-300' : 'text-slate-400'}`} />
            <span className="font-semibold">{t('purchase.pro')}</span>
          </button>
        </div>

        {selected === 'individual' && (
          <div className="grid md:grid-cols-3 gap-4">
            {individualServices.map(renderCard)}
          </div>
        )}
        {selected === 'pro' && (
          <div className="max-w-lg mx-auto">
            {renderCard(proService, 0)}
          </div>
        )}
      </div>

      <PaymentModal open={paymentOpen} onOpenChange={setPaymentOpen} product={currentProduct} />
    </section>
  );
};

export default PurchaseSection;
