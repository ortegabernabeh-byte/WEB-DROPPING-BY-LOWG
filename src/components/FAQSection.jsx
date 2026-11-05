import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { useLang } from '../context/LanguageContext';
import { brand } from '../data/brand';

const t = {
  es: {
    tag: 'FAQ',
    title: 'Preguntas frecuentes',
    subtitle: 'Todo lo que necesitas saber antes de comprar.',
    items: [
      { q: '¿Cuánto tarda la entrega?', a: 'Los servicios individuales (Reload, Dropmap) se entregan en un máximo de 24 horas. Lowg Service y Pro se entregan en 5-10 minutos, ya que son prioridad total.' },
      { q: '¿Qué es exactamente un dropmap?', a: 'Es un enlace con la ruta óptima para tu spot: punto exacto de salto, ángulo de dive, ETA hasta el suelo y notas para maximizar loot y ganar off-spawn.' },
      { q: '¿Funciona con la temporada actual?', a: 'Sí. Cada parche o cambio del mapa fuerza una revisión completa. Si ya compraste, contacta por Discord para el reload con descuento.' },
      { q: '¿Puedo pedir cualquier ubicación?', a: 'Sí, cualquier POI o spot competitivo. Solo necesito el enlace FN.GG o una captura marcando el spot exacto.' },
      { q: '¿Qué es el Lowg Service?', a: 'Suscripción mensual exclusiva para orgs, coaches de alto nivel y jugadores tier. Incluye drops ilimitados, contenido exclusivo y soporte personal directo.' },
      { q: '¿Hay reembolsos?', a: 'No hay reembolsos una vez entregado el dropmap. Si hay un problema con la calidad o precisión, lo reviso y ajusto sin coste.' },
      { q: '¿Puedo pagar con otra cosa que no sea PayPal?', a: 'Sí. Abre un ticket en Discord y coordinamos un método alternativo (crypto, transferencia, etc.).' },
      { q: '¿Trabajas con equipos profesionales?', a: 'Sí. Actualmente colaboro con ASCEND ESPORTS, KPI WORLD, ATC y ZENN. Contacta para colaboraciones a nivel org.' },
    ],
    cta: '¿Otra pregunta? Escríbeme por Discord',
  },
  en: {
    tag: 'FAQ',
    title: 'Frequently asked questions',
    subtitle: 'Everything you need to know before buying.',
    items: [
      { q: 'How long does delivery take?', a: 'Individual services (Reload, Dropmap) are delivered within 24 hours max. Lowg Service and Pro are delivered in 5-10 minutes as full priority.' },
      { q: 'What exactly is a dropmap?', a: 'A link with the optimal route for your spot: exact jump point, dive angle, ETA to ground and notes to maximize loot and win off-spawn.' },
      { q: 'Does it work with the current season?', a: 'Yes. Every patch or map change forces a full rebuild. If you already bought, contact via Discord for a discounted reload.' },
      { q: 'Can I request any location?', a: 'Yes, any POI or competitive spot. I just need the FN.GG link or a screenshot marking the exact spot.' },
      { q: 'What is the Lowg Service?', a: 'Exclusive monthly subscription for orgs, top-tier coaches and tier players. Includes unlimited drops, exclusive content and direct personal support.' },
      { q: 'Are refunds available?', a: 'No refunds after the dropmap is delivered. If there is a quality or accuracy issue, I review and adjust at no cost.' },
      { q: 'Can I pay with something other than PayPal?', a: 'Yes. Open a Discord ticket and we\'ll coordinate an alternative method (crypto, transfer, etc.).' },
      { q: 'Do you work with pro teams?', a: 'Yes. I currently collaborate with ASCEND ESPORTS, KPI WORLD, ATC and ZENN. Contact me for org-level partnerships.' },
    ],
    cta: 'Another question? Message me on Discord',
  },
  de: {
    tag: 'FAQ',
    title: 'Häufig gestellte Fragen',
    subtitle: 'Alles, was du vor dem Kauf wissen musst.',
    items: [
      { q: 'Wie lange dauert die Lieferung?', a: 'Einzelne Dienste (Reload, Dropmap) werden maximal in 24 Stunden geliefert. Lowg Service und Pro in 5-10 Minuten als volle Priorität.' },
      { q: 'Was ist eine Dropmap?', a: 'Ein Link mit der optimalen Route: exakter Sprungpunkt, Tauchwinkel, ETA und Notizen.' },
      { q: 'Funktioniert es mit der aktuellen Season?', a: 'Ja. Jeder Patch erzwingt einen Rebuild. Kontaktiere Discord für ein vergünstigtes Reload.' },
      { q: 'Kann ich jeden Ort anfragen?', a: 'Ja, jeder POI. Ich brauche nur den FN.GG-Link oder einen Screenshot.' },
      { q: 'Was ist der Lowg Service?', a: 'Exklusives Monatsabo für Orgs, Top-Coaches und Tier-Spieler.' },
      { q: 'Gibt es Rückerstattungen?', a: 'Keine Rückerstattungen nach Lieferung. Qualitätsprobleme werden kostenlos angepasst.' },
      { q: 'Andere Zahlungsmethoden?', a: 'Ja. Öffne ein Discord-Ticket für Alternativen.' },
      { q: 'Arbeitest du mit Pro-Teams?', a: 'Ja: ASCEND, KPI WORLD, ATC, ZENN. Kontakt für org-Kooperationen.' },
    ],
    cta: 'Weitere Frage? Schreib mir auf Discord',
  },
  fr: {
    tag: 'FAQ',
    title: 'Questions fréquentes',
    subtitle: "Tout ce que vous devez savoir avant d'acheter.",
    items: [
      { q: 'Combien de temps pour la livraison ?', a: 'Services individuels : 24h max. Lowg Service et Pro : 5-10 minutes en priorité absolue.' },
      { q: "Qu'est-ce qu'une dropmap ?", a: 'Un lien avec la route optimale : point de saut, angle de plongée, ETA et notes.' },
      { q: 'Compatible avec la saison actuelle ?', a: "Oui. Chaque patch force une reconstruction. Contactez Discord pour un reload à prix réduit." },
      { q: "N'importe quel spot ?", a: "Oui, tout POI. J'ai besoin du lien FN.GG ou d'une capture." },
      { q: "Qu'est-ce que le Lowg Service ?", a: 'Abonnement mensuel exclusif pour orgs, coaches et joueurs tier.' },
      { q: 'Remboursements ?', a: 'Pas de remboursement après livraison. Ajustements gratuits en cas de problème.' },
      { q: 'Autres moyens de paiement ?', a: 'Oui. Ouvrez un ticket Discord.' },
      { q: 'Travail avec des équipes pros ?', a: 'Oui : ASCEND, KPI WORLD, ATC, ZENN.' },
    ],
    cta: 'Autre question ? Écrivez-moi sur Discord',
  },
  ja: {
    tag: 'FAQ',
    title: 'よくある質問',
    subtitle: '購入前に知っておくべきすべて。',
    items: [
      { q: '納期はどのくらい？', a: '個別サービス（Reload、Dropmap）は最大24時間。Lowg ServiceとProは最優先で5〜10分。' },
      { q: 'ドロップマップとは？', a: '最適ルートのリンク：ジャンプポイント、ダイブ角度、ETA、メモを含む。' },
      { q: '現在のシーズンに対応？', a: 'はい。パッチごとに再構築。既存購入者はDiscordで割引リロード。' },
      { q: 'どの場所でもリクエストできる？', a: 'はい。FN.GGリンクまたはスクショが必要。' },
      { q: 'Lowg Serviceとは？', a: 'オルグ、トップコーチ、ティアプレイヤー向け月額サブスク。' },
      { q: '返金は？', a: '納品後は返金不可。品質問題は無料で調整。' },
      { q: 'PayPal以外の支払い？', a: 'Discordでチケットを開けば対応可能。' },
      { q: 'プロチームとの仕事？', a: 'はい：ASCEND、KPI WORLD、ATC、ZENN。' },
    ],
    cta: 'その他の質問は？Discordでご連絡ください',
  },
};

const FAQSection = () => {
  const { lang } = useLang();
  const l = t[lang] || t.es;

  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-5 md:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-bold text-sky-400 uppercase tracking-widest mb-3">{l.tag}</p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">{l.title}</h2>
          <p className="mt-3 text-slate-400 text-lg">{l.subtitle}</p>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {l.items.map((q, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition px-5 data-[state=open]:border-sky-400/30 data-[state=open]:bg-sky-500/[0.03]"
            >
              <AccordionTrigger className="text-left text-white font-semibold hover:no-underline hover:text-sky-300 py-5">
                {q.q}
              </AccordionTrigger>
              <AccordionContent className="text-slate-400 leading-relaxed pb-5">
                {q.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-10 text-center">
          <a
            href={brand.discord}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-sky-300 transition"
          >
            {l.cta} →
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
