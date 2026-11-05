import React from 'react';
import { ShoppingBag, MessageSquare, Ruler, Truck, Headphones } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

const t = {
  es: {
    tag: 'EL PROCESO',
    title: 'De pedido a victoria en 5 pasos.',
    subtitle: 'Simple, transparente y rápido. Sabes qué esperar en cada momento.',
    steps: [
      { t: 'Elige tu servicio', d: 'Reload, Dropmap, Lowg Service o Pro. Paga con PayPal en segundos.' },
      { t: 'Abre un ticket en Discord', d: 'Comparte tu nickname, prueba de pago y el spot exacto (FN.GG o captura).' },
      { t: 'Análisis y construcción', d: 'Analizo el bus, terreno, obstáculos y timings óptimos. Ruta hecha a medida.' },
      { t: 'Entrega en 24h', d: 'Recibes el link con toda la información: ángulo, ETA, ruta y notas.' },
      { t: 'Soporte directo', d: 'Cualquier duda o ajuste — DM privado por Twitter o Discord.' },
    ],
  },
  en: {
    tag: 'THE PROCESS',
    title: 'From order to victory in 5 steps.',
    subtitle: 'Simple, transparent and fast. You know what to expect at every point.',
    steps: [
      { t: 'Choose your service', d: 'Reload, Dropmap, Lowg Service or Pro. Pay with PayPal in seconds.' },
      { t: 'Open a Discord ticket', d: 'Share your nickname, proof of payment and the exact spot (FN.GG or screenshot).' },
      { t: 'Analysis and build', d: 'I analyze the bus, terrain, obstacles and optimal timings. Custom route.' },
      { t: '24h delivery', d: 'You receive the link with full info: angle, ETA, route and notes.' },
      { t: 'Direct support', d: 'Any question or tweak — private DM on Twitter or Discord.' },
    ],
  },
  de: {
    tag: 'DER PROZESS',
    title: 'Von der Bestellung zum Sieg in 5 Schritten.',
    subtitle: 'Einfach, transparent und schnell. Du weißt jederzeit, was dich erwartet.',
    steps: [
      { t: 'Wähle deinen Service', d: 'Reload, Dropmap, Lowg Service oder Pro. In Sekunden mit PayPal bezahlen.' },
      { t: 'Öffne ein Discord-Ticket', d: 'Teile deinen Nickname, Zahlungsnachweis und den genauen Spot.' },
      { t: 'Analyse und Aufbau', d: 'Ich analysiere Bus, Terrain, Hindernisse und optimale Timings.' },
      { t: 'Lieferung in 24h', d: 'Du erhältst den Link mit allen Infos: Winkel, ETA, Route und Notizen.' },
      { t: 'Direkter Support', d: 'Fragen oder Anpassungen — private DM auf Twitter oder Discord.' },
    ],
  },
  fr: {
    tag: 'LE PROCESSUS',
    title: 'De la commande à la victoire en 5 étapes.',
    subtitle: 'Simple, transparent et rapide. Vous savez à quoi vous attendre à chaque étape.',
    steps: [
      { t: 'Choisissez votre service', d: 'Reload, Dropmap, Lowg Service ou Pro. Payez avec PayPal en quelques secondes.' },
      { t: 'Ouvrez un ticket Discord', d: 'Partagez votre pseudo, la preuve de paiement et le spot exact.' },
      { t: 'Analyse et construction', d: "J'analyse le bus, le terrain, les obstacles et les timings optimaux." },
      { t: 'Livraison en 24h', d: 'Vous recevez le lien avec toutes les infos : angle, ETA, route et notes.' },
      { t: 'Support direct', d: 'Toute question ou ajustement — DM privé sur Twitter ou Discord.' },
    ],
  },
  ja: {
    tag: 'プロセス',
    title: '注文から勝利まで5ステップ。',
    subtitle: 'シンプル、透明、スピーディー。各ステップで期待できることが明確。',
    steps: [
      { t: 'サービスを選択', d: 'Reload、Dropmap、Lowg Service、Pro。PayPalで数秒で支払い。' },
      { t: 'Discordチケットを開く', d: 'ニックネーム、支払い証明、正確なスポットを共有。' },
      { t: '分析と構築', d: 'バス、地形、障害物、最適タイミングを分析。カスタムルート作成。' },
      { t: '24時間以内納品', d: '角度、ETA、ルート、メモを含むリンクを受け取る。' },
      { t: 'ダイレクトサポート', d: '質問や調整は — TwitterかDiscordでプライベートDM。' },
    ],
  },
};

const ProcessSection = () => {
  const { lang } = useLang();
  const l = t[lang] || t.es;
  const icons = [ShoppingBag, MessageSquare, Ruler, Truck, Headphones];

  return (
    <section id="process" className="relative py-24 md:py-32 bg-[#070B16] border-y border-white/5">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm font-bold text-sky-400 uppercase tracking-widest mb-3">{l.tag}</p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">{l.title}</h2>
          <p className="mt-3 text-slate-400 text-lg">{l.subtitle}</p>
        </div>

        <div className="relative mt-16 grid grid-cols-1 md:grid-cols-5 gap-4">
          {/* connecting line */}
          <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-sky-500/30 to-transparent" />

          {l.steps.map((s, i) => {
            const Icon = icons[i];
            return (
              <div key={i} className="relative flex flex-col items-center text-center">
                <div className="relative w-16 h-16 rounded-2xl bg-[#0A1120] border border-sky-400/30 flex items-center justify-center shadow-[0_0_25px_rgba(56,189,248,0.15)]">
                  <Icon className="w-6 h-6 text-sky-300" />
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-sky-500 text-white text-[10px] font-black flex items-center justify-center">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                </div>
                <h3 className="mt-5 text-base font-bold text-white">{s.t}</h3>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">{s.d}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
