'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import BeamCanvas from './beam-canvas';
import './neu.css';

const nav = [
  ['Leistungen', 'product'],
  ['Ablauf', 'workflow'],
  ['Designs', 'designs'],
  ['Preise', 'pricing'],
  ['FAQ', 'faq'],
] as const;

const palette = ['#367bff', '#bbdf51', '#ffa348', '#ff6d74', '#53e5ed', '#ad82ff', '#dadde7'];

const highlights = [
  'In 3 Werktagen online',
  'Für Friseursalons & Barbershops',
  '100 % mobil optimiert',
  'Direkter Buchungslink',
  '5 fertige Salon-Designs',
  'Kein Technik-Stress',
  'Persönliche Betreuung',
  'Klare Festpreise',
];

const workflows = [
  [
    'Ich will eine moderne Barbershop-Website mit direktem Buchungslink — fertig in 3 Werktagen.',
    'Atelier Barbers gewählt',
    '10-Min.-Fragebogen',
    'Aufbau & Handy-Check',
    'Online & buchbar 24/7',
  ],
  [
    'Wir haben neue Preise und Öffnungszeiten — bitte bis morgen früh auf der Website aktualisieren.',
    'Kurze WhatsApp-Nachricht',
    'Wir pflegen alles ein',
    'Qualitätsprüfung mobil',
    'Sofort live aktualisiert',
  ],
  [
    'Unser Salon soll in unserer Stadt bei Google endlich professionell und vertrauenswürdig wirken.',
    'Saubere Seitenstruktur',
    'Google-Bewertungen drin',
    'Standort & Anfahrt klar',
    'Mehr neue Stammkunden',
  ],
];

const salonDesigns = [
  {
    slug: 'atelier-barbers',
    name: 'Atelier Barbers',
    tag: 'Dunkel & Gold · Barbershop',
    desc: 'Edler, dunkler Look mit goldenen Akzenten — ideal für Barbershops und Herrenfriseure mit klarem Handwerks-Fokus.',
    img: '/images/preview-atelier-barbers.jpg',
    demoHref: '/demos/atelier-barbers',
    previewUrl: 'atelier-barbers.de',
    accentDot: '#d4af37',
    mobileService: 'Skin Fade + Bartpflege',
    mobileSlot: 'Heute 14:30 Uhr frei',
  },
  {
    slug: 'scissor',
    name: 'Scissor',
    tag: 'Hell & Editorial · Friseursalon',
    desc: 'Warme, helle Studio-Ästhetik mit viel Ruhe — perfekt für moderne Friseursalons, Farbe & Balayage.',
    img: '/images/preview-scissor.jpg',
    demoHref: '/demos/scissor',
    previewUrl: 'scissor-studio.de',
    accentDot: '#e6c7a8',
    mobileService: 'Balayage & Schnitt',
    mobileSlot: 'Morgen 10:15 Uhr frei',
  },
  {
    slug: 'strop',
    name: 'Strop',
    tag: 'Kontrast & Signal-Orange · Urban',
    desc: 'Markanter Großstadt-Style mit klarem Team-Board und schnellen Termin-Buttons direkt oben.',
    img: '/images/preview-strop.jpg',
    demoHref: '/demos/strop',
    previewUrl: 'strop-barber.de',
    accentDot: '#ff6b35',
    mobileService: 'Classic Cut & Styling',
    mobileSlot: 'Heute 16:00 Uhr frei',
  },
  {
    slug: 'ace-barbers',
    name: 'Ace Barbers',
    tag: 'Minimalistisch & Klar · Klassik',
    desc: 'Aufgeräumt, modern und schnörkellos — Preise, Team und Buchung auf einen Blick am Handy.',
    img: '/images/preview-ace-barbers.jpg',
    demoHref: '/demos/ace-barbers',
    previewUrl: 'ace-barbers.de',
    accentDot: '#6fa7ff',
    mobileService: 'Haarschnitt & Finish',
    mobileSlot: 'Heute 15:15 Uhr frei',
  },
  {
    slug: 'silenus',
    name: 'Silenus',
    tag: 'Anthrazit & Bronze · Premium',
    desc: 'Große Bilder, ruhige Typografie und starke Wirkung — ideal für Salons mit eigenem Marken-Anspruch.',
    img: '/images/preview-silenus.jpg',
    demoHref: '/demos/silenus',
    previewUrl: 'silenus-salon.de',
    accentDot: '#c99363',
    mobileService: 'Premium Cut & Pflege',
    mobileSlot: 'Heute 17:00 Uhr frei',
  },
] as const;

const heroMoments = [
  {
    badge: 'Neuer Termin',
    title: 'Skin Fade + Bart',
    meta: 'Heute 14:30 Uhr · direkt über deine Website',
    tone: 'booking',
  },
  {
    badge: 'Immer buchbar',
    title: 'Buchungslink 24/7 aktiv',
    meta: '0 % Provision · dein bestehendes System',
    tone: 'active',
  },
  {
    badge: 'Schnellstart',
    title: 'In 3 Werktagen online',
    meta: 'Mit deinen Fotos, Preisen & Öffnungszeiten',
    tone: 'fast',
  },
] as const;

const faq = [
  [
    'Wie schnell ist unsere neue Salon-Website wirklich online?',
    'Sobald wir deine Infos aus dem kurzen 10-Minuten-Fragebogen und deine Fotos haben, steht deine fertige Vorschau in 3 Werktagen. Nach deinem kurzen Okay schalten wir sie direkt live.',
  ],
  [
    'Kann ich mein bestehendes Buchungssystem weiter nutzen?',
    'Ja, genau dafür ist es gebaut. Ob Treatwell, Planity, Timify, Shore, Phorest oder WhatsApp — wir binden deinen vorhandenen Buchungslink prominent auf allen Buttons ein.',
  ],
  [
    'Wie läuft die Zahlung beim Start ab?',
    'Fair und ohne Risiko: 50 % Anzahlung zum Start per Rechnung, die anderen 50 % erst, wenn deine Website fertig ist und du sie freigegeben hast.',
  ],
  [
    'Brauche ich Technik-Wissen oder muss ich selbst Texte schreiben?',
    'Nein. Du wählst einfach dein Lieblings-Design, beantwortest kurz ein paar einfache Fragen zu deinem Salon und schickst uns deine Fotos — um Texte, Aufbau, Mobil-Optimierung und Technik kümmern wir uns komplett.',
  ],
  [
    'Was ist der Unterschied zwischen Kombi-Start und Einzelkauf?',
    'Beim Kombi-Start zahlst du einmalig 399 € für die komplette Website plus dein Wunsch-Abo ab 29 €/Monat für Hosting, Sicherheit und laufende Pflege. Beim Einzelkauf zahlst du einmalig 699 € ohne laufendes Abo.',
  ],
];

const kombiPlans = [
  {
    name: 'Basis-Abo',
    badge: '',
    desc: 'Sorgenfreies Hosting & Technik im Hintergrund — plus 399 € einmaliger Start.',
    price: '29 €',
    unit: '/ Monat · + 399 € Start',
    cta: 'Mit Basis starten',
    href: '/start?paket=kombi&abo=basis',
    popular: false,
    features: [
      'Komplette Salon-Website in 3 Werktagen',
      'Schnelles Hosting, SSL & tägliche Backups',
      'Dein Buchungslink überall eingebunden',
      'Kleine Preis- & Text-Updates inklusive',
    ],
  },
  {
    name: 'Wachstum-Abo',
    badge: 'Beliebt',
    desc: 'Für Salons, die laufend aktuell bleiben und mehr Buchungen holen wollen.',
    price: '49 €',
    unit: '/ Monat · + 399 € Start',
    cta: 'Mit Wachstum starten',
    href: '/start?paket=kombi&abo=wachstum',
    popular: true,
    features: [
      'Alles aus dem Basis-Paket inklusive',
      'Laufende Änderungen per WhatsApp',
      'Google-Profil & Bewertungs-Pflege',
      'Neue Team-Fotos & Aktionen schnell online',
      'Persönlicher direkter Support',
    ],
  },
  {
    name: 'VIP-Abo',
    badge: '',
    desc: 'Bevorzugte Umsetzung & voller Fokus auf Wachstum und Aktionen.',
    price: '149 €',
    unit: '/ Monat · + 399 € Start',
    cta: 'Mit VIP starten',
    href: '/start?paket=kombi&abo=vip',
    popular: false,
    features: [
      'Alles aus dem Wachstum-Paket inklusive',
      'Bevorzugte Umsetzung meist am selben Tag',
      'Eigene Aktions- & Angebots-Bereiche',
      'Monatlicher Kurz-Check für mehr Buchungen',
      'Direkter Draht zu den Gründern',
    ],
  },
] as const;

const einzelPlans = [
  {
    name: 'Komplett-Website',
    badge: '',
    desc: 'Einmalig zahlen, kein monatliches Abo — ideal, wenn du selbst hostest.',
    price: '699 €',
    unit: 'einmalig · 50 % zum Start',
    cta: 'Einzelkauf anfragen',
    href: '/start?paket=einzelkauf',
    popular: false,
    features: [
      'Wunsch-Design aus unseren 5 Vorlagen',
      'Komplett eingerichtet in 3 Werktagen',
      '100 % mobil optimiert & Buchungslink aktiv',
      '50 % Anzahlung, 50 % erst nach Freigabe',
    ],
  },
  {
    name: 'Kombi-Tipp (399 €)',
    badge: '300 € sparen',
    desc: 'Deutlich günstiger starten und Technik + Updates komplett abgeben.',
    price: '399 €',
    unit: 'Start + 49 € / Monat',
    cta: 'Kombi-Start wählen',
    href: '/start?paket=kombi&abo=wachstum',
    popular: true,
    features: [
      '300 € Ersparnis bei der Einrichtung',
      'Hosting, Sicherheit & Backups inklusive',
      'Laufende Preis- & Foto-Updates per WhatsApp',
      'Google- & Bewertungs-Pflege enthalten',
    ],
  },
  {
    name: 'Mehrere Standorte',
    badge: '',
    desc: 'Für Salon-Teams mit 2 oder mehr Filialen und einheitlichem Auftritt.',
    price: 'Individuell',
    unit: 'nach kurzem Gespräch',
    cta: 'Unverbindlich anfragen',
    href: '/start?paket=kombi&abo=vip',
    popular: false,
    features: [
      'Einheitliche Marke über alle Filialen',
      'Eigene Buchungslinks pro Standort & Team',
      'Zentrale Pflege ohne doppelte Arbeit',
      'Persönliche Begleitung beim Rollout',
    ],
  },
] as const;

const modules = [
  'Online-Buchungslink aktiv',
  'Leistungen & Preisliste',
  'Google-Bewertungen sichtbar',
  'Team, Karte & Öffnungszeiten',
];

const metricLabels = [
  'Werktage bis zur fertigen Vorschau',
  'fertige Salon-Designs zur Auswahl',
  'Minuten für den Start-Fragebogen',
  'mobil optimiert für Smartphone-Kunden',
];

const metricValues = (p: number) => [
  `${Math.max(1, Math.round(3 * p))} Tage`,
  `${Math.max(1, Math.round(5 * p))}`,
  `${Math.max(1, Math.round(10 * p))} Min.`,
  `${Math.round(100 * p)} %`,
];

function SectionTitle({ label, title, description }: { label: string; title: string; description: string }) {
  return (
    <div className="intro reveal">
      <span className="eyebrow">{label}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function Metrics() {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (reduced.matches) {
          setProgress(1);
          return;
        }
        const start = performance.now();
        const draw = (now: number) => {
          const t = Math.min(1, (now - start) / 1050);
          setProgress(1 - (1 - t) ** 3);
          if (t < 1) frame = requestAnimationFrame(draw);
        };
        frame = requestAnimationFrame(draw);
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const display = metricValues(progress);
  const finalVals = metricValues(1);

  return (
    <section ref={ref} className="wrap metrics" aria-label="MySalonify Eckdaten">
      {metricLabels.map((t, i) => (
        <div key={t} role="group" aria-label={`${finalVals[i]} ${t}`}>
          <b aria-hidden="true">{display[i]}</b>
          <span aria-hidden="true">{t}</span>
        </div>
      ))}
    </section>
  );
}

function Mark() {
  return (
    <span className="brand">
      <i aria-hidden="true">✦</i>
      MySalonify
    </span>
  );
}

function Beam({ closing = false, tick = 0 }: { closing?: boolean; tick?: number }) {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = layer.current;
    const host = el?.parentElement;
    if (!el || !host || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const move = (e: PointerEvent) => {
      const box = host.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width - 0.5;
      el.style.setProperty('--beam-shift', `${x * 65}px`);
      el.style.setProperty('--beam-lean', `${x * 8}deg`);
    };
    const reset = () => {
      el.style.setProperty('--beam-shift', '0px');
      el.style.setProperty('--beam-lean', '0deg');
    };
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', reset);
    return () => {
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', reset);
    };
  }, []);

  return (
    <div ref={layer} aria-hidden="true" className={'beam ' + (closing ? 'beam-close' : '')}>
      <BeamCanvas closing={closing} tick={tick} />
      {Array.from({ length: 26 }, (_, i) => (
        <i
          key={i}
          style={
            {
              '--x': `${(i * 31.7) % 100}%`,
              '--y': `${(i * 19.3) % 100}%`,
              '--delay': `${i * -0.43}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export default function NeuHomeClient() {
  const [menu, setMenu] = useState(false);
  const [theme, setTheme] = useState(0); // Default #367bff (existing Axon blue)
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [momentIdx, setMomentIdx] = useState(0);
  const [sample, setSample] = useState(0);
  const [typed, setTyped] = useState(0);
  const [designIdx, setDesignIdx] = useState(0);
  const [einzelkauf, setEinzelkauf] = useState(false);
  const [question, setQuestion] = useState<number | null>(0);
  const [activeMods, setActiveMods] = useState([true, true, true, true]);
  const dashboard = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = dashboard.current;
    if (!node) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const enter = () => {
      if (node.dataset.entered === 'true') return;
      const hostTop = node.offsetParent?.getBoundingClientRect().top ?? 0;
      if (!reduce && node.offsetTop + hostTop > window.innerHeight * 0.8) return;
      node.dataset.entered = 'true';
      window.removeEventListener('scroll', enter);
      window.removeEventListener('resize', enter);
    };
    node.dataset.motion = 'ready';
    enter();
    if (node.dataset.entered !== 'true') {
      window.addEventListener('scroll', enter, { passive: true });
      window.addEventListener('resize', enter);
    }
    return () => {
      window.removeEventListener('scroll', enter);
      window.removeEventListener('resize', enter);
    };
  }, []);

  useEffect(() => {
    if (heroPaused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      setHeroIdx((v) => (v + 1) % salonDesigns.length);
    }, 4500);
    return () => clearInterval(id);
  }, [heroPaused]);

  useEffect(() => {
    if (heroPaused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      setMomentIdx((v) => (v + 1) % heroMoments.length);
    }, 3000);
    return () => clearInterval(id);
  }, [heroPaused]);

  useEffect(() => {
    const sentence = workflows[sample][0];
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const id = setInterval(() => setTyped((v) => (reduce ? sentence.length : Math.min(v + 1, sentence.length))), 28);
    return () => clearInterval(id);
  }, [sample]);

  const chooseWorkflow = (i: number) => {
    setTyped(0);
    setSample(i);
  };

  const activeHeroDesign = salonDesigns[heroIdx];
  const activeDesign = salonDesigns[designIdx];
  const plans = einzelkauf ? einzelPlans : kombiPlans;

  return (
    <div id="top" className="ms-neu" style={{ '--accent': palette[theme] } as CSSProperties}>
      <header className="topbar">
        <div className="wrap top-inner">
          <a href="#top" onClick={() => setMenu(false)}>
            <Mark />
          </a>
          <nav aria-label="Hauptnavigation" className={menu ? 'open' : ''}>
            {nav.map(([title, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
                {title}
              </a>
            ))}
            <Link className="btn light mobile-cta" href="/start" onClick={() => setMenu(false)}>
              Jetzt starten
            </Link>
          </nav>
          <div className="account">
            <Link href="/vergleich">Vergleich</Link>
            <Link className="btn light small" href="/start">
              Jetzt starten
            </Link>
          </div>
          <button
            className="menu"
            type="button"
            aria-label="Menü"
            aria-expanded={menu}
            onClick={() => setMenu((v) => !v)}
          >
            {menu ? '×' : '☰'}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <Beam tick={heroIdx} />
          <div className="hero-copy reveal">
            <a className="badge" href="#designs">
              <b>Neu</b> 5 fertige Salon-Designs · In 3 Werktagen online <span>›</span>
            </a>
            <h1 id="hero-title">
              Deine neue Salon-Website,
              <br className="wide" /> die rund um die Uhr Termine füllt
            </h1>
            <p>
              Wir bauen deinen modernen Auftritt für Friseursalons und Barbershops — mobil optimiert, mit deinem
              Buchungslink verbunden und ohne Technik-Stress.
            </p>
            <div className="actions">
              <a className="btn light" href="#designs">
                5 Designs live ansehen
              </a>
              <Link className="btn ghost" href="/start">
                Unverbindlich starten
              </Link>
            </div>
          </div>

          <div
            className="demo hero-showcase"
            ref={dashboard}
            onMouseEnter={() => setHeroPaused(true)}
            onMouseLeave={() => setHeroPaused(false)}
            onFocusCapture={() => setHeroPaused(true)}
            onBlurCapture={() => setHeroPaused(false)}
          >
            <div className="showcase-bar">
              <div className="showcase-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="showcase-url">
                <i className="live-dot" aria-hidden="true" />
                <span>{activeHeroDesign.previewUrl}</span>
                <small>Salon-Vorschau</small>
              </div>
              <Link className="showcase-live-btn" href={activeHeroDesign.demoHref}>
                Live ansehen <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <div className="showcase-body">
              <div className="showcase-stage">
                <div className="showcase-screens">
                  {salonDesigns.map((d, i) => (
                    <div
                      key={d.slug}
                      className={`showcase-slide ${heroIdx === i ? 'is-active' : ''}`}
                      aria-hidden={heroIdx !== i}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={d.img} alt={`Salon-Vorschau ${d.name}`} />
                    </div>
                  ))}
                  <div className="showcase-scrim" aria-hidden="true" />
                </div>

                <div className="showcase-caption" key={activeHeroDesign.slug}>
                  <span className="caption-tag">{activeHeroDesign.tag}</span>
                  <strong>{activeHeroDesign.name}</strong>
                  <p>{activeHeroDesign.desc}</p>
                </div>

                <div className="phone-preview" aria-label={`Handy-Vorschau für ${activeHeroDesign.name}`}>
                  <div className="phone-notch" aria-hidden="true" />
                  <div className="phone-screen">
                    <div className="phone-media">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={activeHeroDesign.img} alt="" aria-hidden="true" />
                      <span className="phone-open">
                        <i aria-hidden="true" /> Geöffnet
                      </span>
                    </div>
                    <div className="phone-info">
                      <b>{activeHeroDesign.name}</b>
                      <span>{activeHeroDesign.mobileService}</span>
                      <small>{activeHeroDesign.mobileSlot}</small>
                      <Link className="phone-cta" href={activeHeroDesign.demoHref}>
                        Termin buchen
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <aside className="showcase-feed" aria-label="Echte Salon-Momente">
                <div className="feed-head">
                  <span>
                    <i className="live-dot" aria-hidden="true" />
                    So wirkt dein Salon live
                  </span>
                  <small>24/7 bereit</small>
                </div>

                <div className="moment-list">
                  {heroMoments.map((m, i) => (
                    <div
                      key={m.title}
                      className={`moment-card ${momentIdx === i ? 'is-featured' : ''}`}
                    >
                      <div className="moment-top">
                        <span className={`moment-pill tone-${m.tone}`}>{m.badge}</span>
                        <small>{i === 0 ? 'Gerade eben' : i === 1 ? 'Aktiv' : 'Garantiert'}</small>
                      </div>
                      <b>{m.title}</b>
                      <span>{m.meta}</span>
                    </div>
                  ))}
                </div>

                <div className="feed-footer">
                  <div>
                    <span>Aktuelles Design</span>
                    <b>{activeHeroDesign.name}</b>
                  </div>
                  <Link className="feed-demo-link" href={activeHeroDesign.demoHref}>
                    Demo öffnen ↗
                  </Link>
                </div>
              </aside>
            </div>

            <div className="showcase-tabs" role="tablist" aria-label="5 Salon-Designs auswählen">
              {salonDesigns.map((d, i) => (
                <button
                  key={d.slug}
                  type="button"
                  role="tab"
                  aria-selected={heroIdx === i}
                  className={`showcase-tab ${heroIdx === i ? 'is-active' : ''}`}
                  onClick={() => setHeroIdx(i)}
                >
                  <span className="tab-dot" style={{ background: d.accentDot }} aria-hidden="true" />
                  <span className="tab-label">{d.name}</span>
                  {heroIdx === i && !heroPaused && <span className="tab-progress" aria-hidden="true" />}
                </button>
              ))}
            </div>
          </div>

          <a className="run-link" href="#workflow">
            So läuft dein Start ab ↓
          </a>
        </section>

        <section className="logo-band" aria-label="Vorteile für Salons">
          <p>Gebaut für moderne Friseursalons & Barbershops</p>
          <div className="marquee">
            <div>
              {[...highlights, ...highlights].map((x, i) => (
                <span key={i} aria-hidden={i >= highlights.length}>
                  <i aria-hidden="true">{['✦', '◈', '◉', '◆', '✣', '◒', '▣', '⌁'][i % highlights.length]}</i>
                  {x}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="product" className="wrap section product">
          <SectionTitle
            label="Leistungen"
            title="Alles, was ein Salon für volle Stühle braucht"
            description="Design, Texte, Buchungslink und mobile Qualität aus einer Hand — damit du dich um deine Kunden kümmerst und nicht um Technik."
          />
          <div className="features">
            {[
              {
                title: 'Alles sauber verbunden',
                desc: 'Dein bestehender Buchungslink, Google Maps, Instagram, Preisliste und Team-Infos greifen sauber ineinander — ohne extra Software-Zwang.',
              },
              {
                title: 'Du prüfst, wir schalten live',
                desc: 'Nichts geht online ohne dein Okay. Du bekommst einen fertigen Vorschau-Link aufs Handy und gibst kurz grünes Licht.',
              },
              {
                title: 'Gebaut für Smartphone-Kunden',
                desc: 'Über 80 % suchen ihren Friseur am Handy. Schnelle Ladezeiten, klare Preise und ein Buchungs-Button, der sofort ins Auge fällt.',
              },
              {
                title: 'Klarer 3-Werktage-Ablauf',
                desc: 'Kein monatelanges Agentur-Hin-und-Her. Vom kurzen Fragebogen bis zur fertigen Vorschau in 3 Werktagen.',
              },
              {
                title: 'Wichtige Bausteine inklusive',
                desc: 'Klicke dich durch die Bausteine — alles Wichtige für Vertrauen und schnelle Terminbuchung ist direkt dabei.',
              },
              {
                title: 'Gemacht für Inhaber mit wenig Zeit',
                desc: 'Du stehst im Salon am Stuhl, nicht am Laptop. Wenn sich Preise, Team oder Öffnungszeiten ändern, reicht eine kurze Nachricht — wir erledigen den Rest.',
              },
            ].map((item, i) => (
              <article key={item.title}>
                <div className={`illustration illustration-${i}`}>
                  {i === 0 ? (
                    <div className="diagram">
                      <b>✦</b>
                      {['Website', 'Buchung', 'Google', 'Preise', 'Team', 'Insta'].map((label, j) => (
                        <span key={label} style={{ '--angle': `${j * 60}deg` } as CSSProperties}>
                          {label}
                        </span>
                      ))}
                    </div>
                  ) : i === 1 ? (
                    <div className="rows">
                      {['Startseite & Look', 'Leistungen & Preise', 'Buchungslink-Test', 'Handy-Ansicht'].map((t) => (
                        <div key={t}>
                          {t}
                          <span>Freigeben</span>
                        </div>
                      ))}
                    </div>
                  ) : i === 2 ? (
                    <div className="rows">
                      {['Handy-Geschwindigkeit', 'Klare Preisliste', 'Buchungsweg', 'Google-Grundstruktur'].map(
                        (t, j) => (
                          <div className="score" key={t}>
                            {t}
                            <span aria-hidden="true">{[99, 100, 98, 96][j]}%</span>
                            <meter aria-label={t} min={0} max={100} value={[99, 100, 98, 96][j]} />
                          </div>
                        )
                      )}
                    </div>
                  ) : i === 3 ? (
                    <div className="rows trace">
                      {['1. Design aussuchen', '2. 10-Min.-Fragebogen', '3. Aufbau in 3 Tagen', '4. Handy-Check', '5. Live online'].map(
                        (t) => (
                          <div key={t}>◇ {t}</div>
                        )
                      )}
                    </div>
                  ) : i === 4 ? (
                    <div className="rows">
                      {modules.map((t, j) => (
                        <button
                          type="button"
                          className="switchrow"
                          aria-pressed={activeMods[j]}
                          key={t}
                          onClick={() => setActiveMods((v) => v.map((on, k) => (k === j ? !on : on)))}
                        >
                          {t}
                          <span>{activeMods[j] ? 'An' : 'Aus'}</span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="avatars">
                      {['MS', 'AB', 'SC', 'ST', 'AC', 'SI'].map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="feature-text">
                  <span>✦</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="workflow" className="wrap section flow">
          <SectionTitle
            label="Ablauf"
            title="Von der Auswahl bis zur fertigen Website in 4 Schritten"
            description="Kein kompliziertes Projekt, keine langen Meetings. Klicke durch 3 typische Alltagssituationen mit MySalonify."
          />
          <div className="flow-demo">
            <div className="flow-prompt">
              <b>›</b>
              <span>
                {workflows[sample][0].slice(0, typed)}
                <i />
              </span>
              <button type="button" onClick={() => chooseWorkflow((sample + 1) % workflows.length)}>
                ↻ nächstes Beispiel
              </button>
            </div>
            <div className="flow-nodes">
              {workflows[sample].slice(1).map((t, i) => (
                <div key={i}>
                  <small>{['SCHRITT 1', 'SCHRITT 2', 'SCHRITT 3', 'ERGEBNIS'][i]}</small>
                  <b>{t}</b>
                </div>
              ))}
            </div>
          </div>
          <div className="pagination">
            {workflows.map((_, i) => (
              <button
                aria-label={`Beispiel ${i + 1}`}
                aria-pressed={sample === i}
                key={i}
                type="button"
                onClick={() => chooseWorkflow(i)}
              />
            ))}
          </div>
        </section>

        <section id="designs" className="wrap section dev">
          <div className="dev-grid">
            <div>
              <SectionTitle
                label="5 Salon-Designs"
                title="Such dir deinen Stil aus — wir passen alles auf dich an"
                description="Jede Vorlage wird komplett mit deinem Logo, deinen Fotos, deinen Leistungen und deinem Buchungslink eingerichtet."
              />
              <ul>
                <li>Dunkel & edel oder hell & modern</li>
                <li>100 % auf deinen Salon zugeschnitten</li>
                <li>Direkt als Live-Vorschau klickbar</li>
                <li>Ohne laufende Fremd-Plattform-Gebühren</li>
              </ul>
            </div>

            <div className="code">
              <div className="code-head">
                {salonDesigns.map((d, i) => (
                  <button
                    type="button"
                    aria-pressed={designIdx === i}
                    key={d.slug}
                    onClick={() => setDesignIdx(i)}
                  >
                    {d.name}
                  </button>
                ))}
              </div>
              <div className="design-stage">
                <div className="design-thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={activeDesign.img} alt={`Vorschau ${activeDesign.name}`} />
                </div>
                <div className="design-meta">
                  <div>
                    <h3>{activeDesign.name}</h3>
                    <p>{activeDesign.tag} — {activeDesign.desc}</p>
                  </div>
                  <div className="design-actions">
                    <Link className="btn ghost small" href={activeDesign.demoHref}>
                      Live ansehen
                    </Link>
                    <Link className="btn accent small" href={`/start?design=${activeDesign.slug}`}>
                      Design wählen
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Metrics />

        <section id="pricing" className="wrap section pricing">
          <SectionTitle
            label="Preise"
            title="Transparent, fair und ohne versteckte Kosten"
            description="Starte günstig im Kombi-Paket mit laufender Betreuung — oder hol dir deine Website als einmaligen Einzelkauf."
          />
          <div className="billing" data-mode={einzelkauf ? 'einzelkauf' : 'kombi'}>
            <span className="billing-indicator" aria-hidden="true" />
            <button type="button" aria-pressed={!einzelkauf} onClick={() => setEinzelkauf(false)}>
              Kombi-Start (399 € + Abo)
            </button>
            <button type="button" aria-pressed={einzelkauf} onClick={() => setEinzelkauf(true)}>
              Einzelkauf (699 €)
            </button>
          </div>
          <div className="plans">
            {plans.map((plan) => (
              <article className={plan.popular ? 'popular' : ''} key={plan.name}>
                <h3>
                  {plan.name}
                  {plan.badge && <small>{plan.badge}</small>}
                </h3>
                <p>{plan.desc}</p>
                <div className="price">
                  <span key={`${einzelkauf}-${plan.name}`}>{plan.price}</span>
                  <small>{plan.unit}</small>
                </div>
                <Link className={'btn ' + (plan.popular ? 'accent' : 'ghost')} href={plan.href}>
                  {plan.cta}
                </Link>
                <ul>
                  {plan.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className="wrap section faq">
          <SectionTitle
            label="FAQ"
            title="Häufige Fragen, klar beantwortet"
            description="Noch etwas offen? Schreib uns kurz — wir antworten persönlich und ohne Fachchinesisch."
          />
          <div className="questions">
            {faq.map(([q, a], i) => (
              <div key={q}>
                <button
                  type="button"
                  aria-expanded={question === i}
                  aria-controls={`neu-answer-${i}`}
                  onClick={() => setQuestion(question === i ? null : i)}
                >
                  {q}
                  <span aria-hidden="true">{question === i ? '−' : '+'}</span>
                </button>
                <p hidden={question !== i} id={`neu-answer-${i}`}>
                  {a}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="closing">
          <Beam closing />
          <div className="contact-card">
            <h2>
              Mach aus Besuchern volle Stühle —
              <br className="wide" /> in nur 3 Werktagen
            </h2>
            <p>Wähle jetzt dein Lieblings-Design, fülle den kurzen Start-Fragebogen aus und lehne dich zurück.</p>
            <div className="actions">
              <Link className="btn light" href="/start">
                Jetzt Design wählen
              </Link>
              <a className="btn ghost" href="#designs">
                Alle 5 Designs ansehen
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap bottom">
        <div className="bottom-grid">
          <div>
            <a href="#top">
              <Mark />
            </a>
            <p>Moderne Websites & digitale Sichtbarkeit speziell für Friseursalons und Barbershops.</p>
          </div>
          <div>
            <b>Seiten</b>
            <a href="#product">Leistungen</a>
            <a href="#workflow">Ablauf</a>
            <a href="#designs">5 Designs</a>
            <a href="#pricing">Preise</a>
            <a href="#faq">FAQ</a>
          </div>
          <div>
            <b>Salon-Designs</b>
            {salonDesigns.map((d) => (
              <Link key={d.slug} href={d.demoHref}>
                {d.name}
              </Link>
            ))}
          </div>
          <div>
            <b>Direkt starten</b>
            <Link href="/start">Design & Paket wählen</Link>
            <Link href="/vergleich">Interne Vergleichs-Ansicht</Link>
            <Link href="/eigenbau">Bisheriger Eigenbau</Link>
            <Link href="/">Interne Original-Vorschau</Link>
          </div>
        </div>
        <div className="fine">
          <span>Interne Vorschau (/neu) · 100 % eigener Code · MySalonify</span>
          <span>● Alle Systeme bereit</span>
        </div>
        <div className="wordmark" aria-hidden="true">
          MySalonify
        </div>
      </footer>

      <div className="palettes" aria-label="Farbton testen">
        {palette.map((color, i) => (
          <button
            type="button"
            key={color}
            style={{ background: color }}
            aria-label={`Farbton ${i + 1}`}
            aria-pressed={theme === i}
            onClick={() => setTheme(i)}
          />
        ))}
      </div>
    </div>
  );
}
