import React from 'react';
import { Cpu, Hand, ShieldCheck, RefreshCw } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

const t = {
  es: {
    tag: 'EL MÉTODO',
    title: 'No es suerte. Es física, tiempo y precisión.',
    subtitle: 'Cada dropmap se construye con datos reales del juego, no con adivinanzas. Así es como consigo que ganes el off-spawn.',
    p1t: 'Física real del juego',
    p1d: 'Uso las mecánicas exactas de planeo, salto y despliegue del parche actual. Ni un frame de retraso.',
    p2t: 'Precisión manual',
    p2d: 'Cada marcador se coloca a mano. Sin algoritmos genéricos ni rutas automáticas de dudosa calidad.',
    p3t: 'Validación con pros',
    p3d: 'Antes de entregarte una ruta, la testeo con jugadores del competitivo actual para garantizar resultados.',
    p4t: 'Política de actualización justa',
    p4d: 'Si el mapa se actualiza, actualizas tu dropmap del mismo spot pagando solo la mitad del coste. Si es un spot nuevo, precio completo.',
  },
  en: {
    tag: 'THE METHOD',
    title: "It's not luck. It's physics, timing and precision.",
    subtitle: 'Every dropmap is built with real game data, not guesses. This is how I get you the off-spawn.',
    p1t: 'Real game physics',
    p1d: 'I use the exact glide, jump and deploy mechanics of the current patch. Not a single frame off.',
    p2t: 'Manual precision',
    p2d: 'Every marker is placed by hand. No generic algorithms, no lazy auto-routes.',
    p3t: 'Pro-tested',
    p3d: 'Before you receive a route, I test it with active competitive players to guarantee results.',
    p4t: 'Fair update policy',
    p4d: 'If the map gets updated, you can update your dropmap for the same spot at half the cost. New spot = full price.',
  },
  de: {
    tag: 'DIE METHODE',
    title: 'Kein Zufall. Physik, Timing und Präzision.',
    subtitle: 'Jede Dropmap basiert auf echten Spieldaten, nicht auf Vermutungen. So gewinnst du den Off-Spawn.',
    p1t: 'Echte Spielphysik',
    p1d: 'Ich verwende die exakten Glide-, Sprung- und Deploy-Mechaniken des aktuellen Patches. Kein Frame daneben.',
    p2t: 'Manuelle Präzision',
    p2d: 'Jeder Marker wird von Hand gesetzt. Keine generischen Algorithmen, keine faulen Auto-Routen.',
    p3t: 'Von Pros getestet',
    p3d: 'Bevor du eine Route bekommst, teste ich sie mit aktiven Profispielern.',
    p4t: 'Faire Update-Politik',
    p4d: 'Wenn die Map aktualisiert wird, kannst du deine Dropmap für denselben Spot zum halben Preis aktualisieren. Neuer Spot = voller Preis.',
  },
  fr: {
    tag: 'LA MÉTHODE',
    title: "Ce n'est pas de la chance. C'est physique, timing et précision.",
    subtitle: 'Chaque dropmap est construite avec les vraies données du jeu, pas des suppositions. Voilà comment je vous donne l\'off-spawn.',
    p1t: 'Physique réelle du jeu',
    p1d: 'J\'utilise les mécaniques exactes de plané, saut et déploiement du patch actuel. Pas une frame en trop.',
    p2t: 'Précision manuelle',
    p2d: 'Chaque marqueur est placé à la main. Pas d\'algorithme générique, pas de route automatique paresseuse.',
    p3t: 'Testé par des pros',
    p3d: 'Avant que vous receviez une route, je la teste avec des joueurs pros actifs.',
    p4t: 'Politique de mise à jour équitable',
    p4d: 'Si la map est mise à jour, vous pouvez mettre à jour votre dropmap du même spot à moitié prix. Nouveau spot = prix complet.',
  },
  ja: {
    tag: 'メソッド',
    title: '運じゃない。物理、タイミング、精度だ。',
    subtitle: '推測ではなく、実際のゲームデータでドロップマップを構築。だからオフスポーンで勝てる。',
    p1t: 'リアルなゲーム物理',
    p1d: '現行パッチの正確なグライド、ジャンプ、展開メカニクスを使用。1フレームもズレなし。',
    p2t: '手動の精度',
    p2d: 'すべてのマーカーは手動配置。汎用アルゴリズムや適当な自動ルートは使わない。',
    p3t: 'プロによる検証',
    p3d: '納品前に現役の競技プレイヤーと検証。結果を保証。',
    p4t: '公平な更新ポリシー',
    p4d: 'マップが更新されたら、同じスポットのドロップマップは半額で更新可能。新しいスポットは通常価格。',
  },
};

const MethodSection = () => {
  const { lang } = useLang();
  const l = t[lang] || t.es;
  const pillars = [
    { icon: Cpu, tk: 'p1' },
    { icon: Hand, tk: 'p2' },
    { icon: ShieldCheck, tk: 'p3' },
    { icon: RefreshCw, tk: 'p4' },
  ];

  return (
    <section id="method" className="relative py-24 md:py-32 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-bold text-sky-400 uppercase tracking-widest mb-3">{l.tag}</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">{l.title}</h2>
          <p className="mt-4 text-slate-400 text-lg leading-relaxed">{l.subtitle}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-4">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <div key={i} className="group relative p-6 md:p-8 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.03] to-transparent hover:border-sky-400/40 transition overflow-hidden">
                <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-sky-500/10 blur-3xl group-hover:bg-sky-500/25 transition" />
                <div className="relative">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-400/25 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-sky-300" />
                    </div>
                    <div className="text-[10px] font-black tracking-[0.25em] text-slate-500">0{i + 1}</div>
                  </div>
                  <h3 className="mt-5 text-xl font-black text-white tracking-tight">{l[`${p.tk}t`]}</h3>
                  <p className="mt-2 text-slate-400 leading-relaxed">{l[`${p.tk}d`]}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MethodSection;
