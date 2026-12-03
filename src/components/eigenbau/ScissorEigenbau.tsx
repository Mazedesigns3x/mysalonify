"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  MoveHorizontal,
  Phone,
  Plus,
  Minus,
  Star,
  X,
  Check,
} from "lucide-react";
import { EigenbauDemoBar } from "./EigenbauDemoBar";
import { MotionReveal } from "./MotionReveal";

const HERO_SLIDES = [
  {
    src: "/mirror/framerusercontent.com/images/0Ypf4KGT6ycdUchfswgnjrOsPo.webp?width=2752&height=1536",
    alt: "Bartpflege und Strähnen im offenen Salon",
  },
  {
    src: "/mirror/framerusercontent.com/images/6qFMrA7vReWmLSggr88d46kY9U.webp?width=2752&height=1536",
    alt: "Helles Haarstudio mit Tageslicht und modernen Plätzen",
  },
  {
    src: "/mirror/framerusercontent.com/images/33WoD3f26gBX3vN4OCYmTjNY1zI.webp?width=2752&height=1536",
    alt: "Schnitt- und Farbberatung im Studio",
  },
];

const TICKER_ITEMS = [
  "Skin Fades",
  "Balayage",
  "Bartpflege",
  "Silk Press",
  "Farbkorrektur",
  "Rasuren mit heißem Tuch",
  "Kinderschnitte",
];

const STUDIO_CARDS = [
  {
    num: "01",
    title: "Skin Fade",
    desc: "Saubere Übergänge, von Hand ausgearbeitet.",
    src: "/mirror/framerusercontent.com/images/Xyk1fvbk0SGM0pIRxA5shCNaEEE.webp?width=1792&height=2400",
    alt: "Barbier arbeitet den Übergang bei einem Skin Fade aus",
  },
  {
    num: "02",
    title: "Locken",
    desc: "Form und Definition für jede Lockenstruktur.",
    src: "/mirror/framerusercontent.com/images/UGnEaJFDrCNOnovrBQPNskuXZBA.webp?width=1792&height=2400",
    alt: "Stylistin bringt Naturlocken in Form",
  },
  {
    num: "03",
    title: "Balayage",
    desc: "Von Hand aufgetragene Farbe, die weich herauswächst.",
    src: "/mirror/framerusercontent.com/images/bKYU8vb4On2bE0nYEW8bVK3O0.webp?width=1792&height=2400",
    alt: "Langes, welliges Haar mit honigfarbenem Balayage von hinten",
  },
  {
    num: "04",
    title: "Bartpflege",
    desc: "Klare Konturen und ein heißes Tuch zum Abschluss.",
    src: "/mirror/framerusercontent.com/images/SRIsJWzzakIwUj5mOcwkP11RffI.webp?width=1792&height=2400",
    alt: "Mann mit geformtem Vollbart und einem heißen Tuch",
  },
  {
    num: "05",
    title: "Lange Stufen",
    desc: "Mehr Bewegung für schulterlanges und längeres Haar.",
    src: "/mirror/framerusercontent.com/images/AeEFEDJCGboGbOqtm0GfjK9k0.webp?width=1792&height=2400",
    alt: "Langes, stufig geschnittenes Haar mit weichen Wellen",
  },
];

const SERVICE_CATEGORIES = [
  {
    num: "01",
    title: "Schnitte",
    tags: ["Fades", "Kurzhaarschnitte", "Lange Stufen"],
    summary:
      "Präzise Schnitte für jede Länge und Haarstruktur, gestylt für deinen Alltag.",
    image:
      "/mirror/framerusercontent.com/images/TEftg5TOIaCQUq5AKNrwxyHfpO0.webp?width=2048&height=2048",
    alt: "Haarschnitt mit Schere und Kamm",
    items: [
      {
        name: "Haarschnitt",
        desc: "Beratung, Wäsche, Schnitt und Styling.",
        price: "ab 65 €",
        duration: "45 Min.",
      },
      {
        name: "Skin Fade",
        desc: "Maschinenschnitt mit weichem Übergang und sauberer Kontur.",
        price: "ab 45 €",
        duration: "40 Min.",
      },
      {
        name: "Langhaarschnitt und Föhnen",
        desc: "Für Haar bis über die Schultern, in Form geschnitten und mit der Rundbürste geföhnt.",
        price: "ab 85 €",
        duration: "75 Min.",
      },
      {
        name: "Kinderhaarschnitt",
        desc: "Für Kinder unter zwölf. Wir nehmen uns Zeit für den Schnitt.",
        price: "ab 35 €",
        duration: "30 Min.",
      },
    ],
  },
  {
    num: "02",
    title: "Farbe",
    tags: ["Balayage", "Gloss", "Grau kaschieren"],
    summary:
      "Weich herauswachsende Farbtechniken, natürliche Dimension und schonende Rezepturen.",
    image:
      "/mirror/framerusercontent.com/images/bKYU8vb4On2bE0nYEW8bVK3O0.webp?width=1792&height=2400",
    alt: "Balayage und Farbbehandlung",
    items: [
      {
        name: "Balayage Komplett",
        desc: "Freihand-Aufhellung mit Glossing, Pflege und natürlichem Finish.",
        price: "ab 165 €",
        duration: "180 Min.",
      },
      {
        name: "Glossing & Farbauffrischung",
        desc: "Neutralisiert Gelbstich und bringt Spiegelglanz in Längen und Spitzen.",
        price: "ab 65 €",
        duration: "45 Min.",
      },
      {
        name: "Ansatzfarbe & Finish",
        desc: "Sanfte Ansatzabdeckung abgestimmt auf deinen Naturton.",
        price: "ab 80 €",
        duration: "90 Min.",
      },
      {
        name: "Grau kaschieren",
        desc: "Unauffällige Tönung ohne harte Übergänge beim Herauswachsen.",
        price: "ab 45 €",
        duration: "35 Min.",
      },
    ],
  },
  {
    num: "03",
    title: "Bartpflege",
    tags: ["Bartpflege", "Rasur", "Konturen"],
    summary:
      "Klare Linien, harmonische Proportionen und entspannte Pflege mit warmen Kompressen.",
    image:
      "/mirror/framerusercontent.com/images/SRIsJWzzakIwUj5mOcwkP11RffI.webp?width=1792&height=2400",
    alt: "Bartpflege mit heißem Tuch",
    items: [
      {
        name: "Bartpflege & Konturen",
        desc: "In Form schneiden, Übergänge verblenden, Konturen mit Messer ausarbeiten.",
        price: "ab 32 €",
        duration: "30 Min.",
      },
      {
        name: "Rasur mit heißem Tuch",
        desc: "Klassische Nassrasur mit zwei heißen Tüchern, Schaum und beruhigendem Balsam.",
        price: "ab 42 €",
        duration: "40 Min.",
      },
      {
        name: "Skin Fade & Bart",
        desc: "Komplettpaket aus präzisem Übergang und sauber konturiertem Bart.",
        price: "ab 55 €",
        duration: "45 Min.",
      },
    ],
  },
  {
    num: "04",
    title: "Pflege",
    tags: ["Gloss", "Keratin", "Kopfhaut"],
    summary:
      "Tiefenwirksame Treatments für gesundes, widerstandsfähiges Haar und ruhige Kopfhaut.",
    image:
      "/mirror/framerusercontent.com/images/AeEFEDJCGboGbOqtm0GfjK9k0.webp?width=1792&height=2400",
    alt: "Haarpflege und Strukturaufbau",
    items: [
      {
        name: "Bond-Building Treatment",
        desc: "Stärkt beanspruchte Haarfasern nachhaltig nach Farbe oder Hitze.",
        price: "ab 35 €",
        duration: "25 Min.",
      },
      {
        name: "Kopfhaut-Detox & Massage",
        desc: "Sanftes Peeling, Dampf und entspannende Kopfmassage.",
        price: "ab 40 €",
        duration: "30 Min.",
      },
      {
        name: "Keratin-Glättungspflege",
        desc: "Reduziert Frizz und erleichtert das tägliche Styling über Wochen.",
        price: "ab 120 €",
        duration: "120 Min.",
      },
    ],
  },
];

const FOUR_REASONS = [
  {
    num: "01 / 04",
    title: "Erst die Beratung",
    body: "Am Spiegel besprechen wir den Look, die Dauer und den Preis, bevor es losgeht.",
    tags: ["Gesichtsform", "Haarstruktur", "Klare Preise"],
    image:
      "/mirror/framerusercontent.com/images/zXU8nAQirlk3q7XPBgdd7HIYk.webp?width=2528&height=1696",
  },
  {
    num: "02 / 04",
    title: "Für jede Haarstruktur",
    body: "Ob feines, glattes Haar, dichte Locken oder ein kurzer Fade: Die Haarstruktur bestimmt, wie wir schneiden und stylen.",
    tags: ["Barbiere", "Farbprofis", "Lockenprofis"],
    image:
      "/mirror/framerusercontent.com/images/RKbg1G5SCRaQH8YmD1E3OuXA14.webp?width=2528&height=1696",
  },
  {
    num: "03 / 04",
    title: "Die passende Pflege",
    body: "Farbe und Pflege passend zu deinem Haar, mit Tipps für zu Hause.",
    tags: ["Farbpflege", "Salonprodukte", "Pflegetipps"],
    image:
      "/mirror/framerusercontent.com/images/ErkWKyy3dKwgeev8cISrk70LLU8.webp?width=2528&height=1696",
  },
  {
    num: "04 / 04",
    title: "Ein offenes Studio",
    body: "Tageslicht, Musik und Zeit für deinen Schnitt. Gebucht wird nach Leistung, nicht nach Geschlecht.",
    tags: ["Offener Salon", "Ohne Termin", "Kaffee"],
    image:
      "/mirror/framerusercontent.com/images/zPY6MwXuorDAlj5r4KwFPfix3ms.webp?width=2528&height=1696",
  },
];

const TRANSFORMATIONS = [
  {
    id: "01",
    tabLabel: "Skin Fade und Bart",
    headline: "Frischer Schnitt, klare Konturen",
    body: "Ein tiefer Skin Fade geht ins strukturierte Deckhaar über. Die Bartkontur folgt der Kieferlinie.",
    service: "Skin Fade und Bartkontur",
    duration: "70 Min.",
    stylist: "Marcus, Senior-Barbier",
    before:
      "/mirror/framerusercontent.com/images/L0dUyqQpHcw26sfX1GBq0wNUU0.webp?width=2304&height=1856",
    after:
      "/mirror/framerusercontent.com/images/wylMQVOmaT6gfD7gGw6c2NuZ7CM.webp?width=2304&height=1856",
  },
  {
    id: "02",
    tabLabel: "Von Braun zu Blond",
    headline: "Weiches Balayage mit Tiefenglanz",
    body: "Freihand gesetzte Reflexe rahmen das Gesicht ein und wachsen weich ohne harte Ansatzkante heraus.",
    service: "Balayage & Glossing",
    duration: "180 Min.",
    stylist: "Ava, Leitung Farbe",
    before:
      "/mirror/framerusercontent.com/images/3C1obMWMtQuuSTCtxoU9XzZUWA.webp?width=2304&height=1856",
    after:
      "/mirror/framerusercontent.com/images/LhnggSRDmXwuz9wL09487hJgU.webp?width=2304&height=1856",
  },
  {
    id: "03",
    tabLabel: "Locken neu geformt",
    headline: "Mehr Sprungkraft & Definition",
    body: "Trockenschnitt entlang der natürlichen Lockenbewegung, ergänzt durch Feuchtigkeitspflege und Diffuser-Finish.",
    service: "Lockenschnitt & Pflege",
    duration: "75 Min.",
    stylist: "Jonah, Barbier und Stylist",
    before:
      "/mirror/framerusercontent.com/images/UGnEaJFDrCNOnovrBQPNskuXZBA.webp?width=1792&height=2400",
    after:
      "/mirror/framerusercontent.com/images/dEU3e4R8qF31WvvhuQMBr0oiDOU.webp?width=1792&height=2400",
  },
];

const TEAM = [
  {
    role: "Senior-Stylistin",
    name: "Priya Shah",
    specialty: "Lange Stufen und Föhnstyling",
    src: "/mirror/framerusercontent.com/images/J1a65UDVyNd0DcDwCEKcNA3Bw8Y.webp?width=1792&height=2400",
  },
  {
    role: "Barbier und Stylist",
    name: "Jonah Kim",
    specialty: "Strukturierte Kurzhaarschnitte und Locken",
    src: "/mirror/framerusercontent.com/images/0jTlQ3cZIyrt7N8Jj8cofJUU.webp?width=1792&height=2400",
  },
  {
    role: "Leitung Farbe",
    name: "Ava Laurent",
    specialty: "Balayage und weich herauswachsende Farbe",
    src: "/mirror/framerusercontent.com/images/D1z1kmNYONWPNcDZHXMsEkSwerw.webp?width=1792&height=2400",
  },
  {
    role: "Senior-Barbier",
    name: "Marcus Reid",
    specialty: "Skin Fades und Bartkonturen",
    src: "/mirror/framerusercontent.com/images/nFNWLkWHydVICXsPR31XAtfaRDc.webp?width=1792&height=2400",
  },
];

const VISIT_STEPS = [
  {
    step: "Schritt 01",
    title: "Termin wählen",
    desc: "Wähle die Leistung und dein Teammitglied. In dieser Vorschau wird kein Termin gebucht.",
    duration: "2 Min.",
    src: "/mirror/framerusercontent.com/images/zXU8nAQirlk3q7XPBgdd7HIYk.webp?width=2528&height=1696",
  },
  {
    step: "Schritt 02",
    title: "Beratung",
    desc: "Am Spiegel besprecht ihr Look, Dauer und Preis.",
    duration: "10 Min.",
    src: "/mirror/framerusercontent.com/images/RKbg1G5SCRaQH8YmD1E3OuXA14.webp?width=2528&height=1696",
  },
  {
    step: "Schritt 03",
    title: "Schnitt & Styling",
    desc: "Dein Teammitglied legt los, während du dich zurücklehnst.",
    duration: "45–180 Min.",
    src: "/mirror/framerusercontent.com/images/ErkWKyy3dKwgeev8cISrk70LLU8.webp?width=2528&height=1696",
  },
  {
    step: "Schritt 04",
    title: "Pflege",
    desc: "Zum Schluss gibt’s Tipps für dein Styling zu Hause.",
    duration: "5 Min.",
    src: "/mirror/framerusercontent.com/images/zPY6MwXuorDAlj5r4KwFPfix3ms.webp?width=2528&height=1696",
  },
];

const REVIEWS = [
  {
    name: "Daniel Okafor",
    service: "Skin Fade bei Marcus",
    quote:
      "Marcus hat erst gefragt, wie ich meine Haare im Alltag trage, und dann geschnitten. Der Übergang saß auch nach zwei Wochen noch sauber.",
    src: "/mirror/framerusercontent.com/images/eQgf4JXyZh8qSDioleZGbKBawTU.webp?width=1856&height=2304",
  },
  {
    name: "Sofia Russo",
    service: "Balayage bei Ava",
    quote:
      "Meine Farbe wirkt viel weicher als früher. Ava hat sich Zeit genommen, alles in Ruhe erklärt und der Preis stand vorab klar fest.",
    src: "/mirror/framerusercontent.com/images/9fkUKrBJl6ab3H08ntGRcldEuc.webp?width=1856&height=2304",
  },
  {
    name: "Kwame Asante",
    service: "Kinderhaarschnitt bei Jonah",
    quote:
      "Kinderhaarschnitt ganz entspannt ohne Hektik. Ruhige Atmosphäre, gutes Tageslicht und sehr geduldiges Team.",
    src: "/mirror/framerusercontent.com/images/Awwd5BcHJHBFAHiMZXwixJXXA.webp?width=1856&height=2304",
  },
  {
    name: "Leah Martin",
    service: "Lockenschnitt bei Priya",
    quote:
      "Meine Locken haben wieder Form und fallen im Alltag von selbst. Endlich ein Studio, das verschiedene Haarstrukturen wirklich versteht.",
    src: "/mirror/framerusercontent.com/images/68glrMu5SF8KivitALGY0RDnQ.webp?width=1856&height=2304",
  },
];

const REVIEW_CHIPS = [
  { quote: "Sauberer Übergang", author: "Daniel O." },
  { quote: "Meine Farbe wirkt viel weicher", author: "Sofia R." },
  { quote: "Hier wurde mir zugehört", author: "Priya K." },
  { quote: "Kinderhaarschnitt ganz entspannt", author: "Kwame A." },
  { quote: "Meine Locken haben wieder Form", author: "Leah M." },
  { quote: "Die Zeit hat sich gelohnt", author: "Tom H." },
  { quote: "Ruhig und aufmerksam", author: "Mina L." },
];

const LOOKBOOK_IMAGES = [
  {
    src: "/mirror/framerusercontent.com/images/mqShyftM6wUuiO8Gypwv6LSnNqk.webp?width=1792&height=2400",
    alt: "Kurzer Strukturschnitt mit weichem Übergang",
  },
  {
    src: "/mirror/framerusercontent.com/images/NxYFT5mKijNxvlbhIu7hRI1fY.webp?width=1792&height=2400",
    alt: "Lange Balayage-Wellen",
  },
  {
    src: "/mirror/framerusercontent.com/images/Wv8iQ4mnyySrEPDkrFP0EjKI.webp?width=1792&height=2400",
    alt: "Skin Fade mit sauberer Kontur",
  },
  {
    src: "/mirror/framerusercontent.com/images/UIXoK8Qi058hAtIAP0klJTiwnA4.webp?width=1792&height=2400",
    alt: "Glänzender kastanienbrauner Bob",
  },
  {
    src: "/mirror/framerusercontent.com/images/vehNgM6P2jpVeHe3DzmwFRdvDgE.webp?width=1792&height=2400",
    alt: "Geformter Bart mit Taper",
  },
  {
    src: "/mirror/framerusercontent.com/images/dEU3e4R8qF31WvvhuQMBr0oiDOU.webp?width=1792&height=2400",
    alt: "Trocken geschnittene Naturlocken",
  },
  {
    src: "/mirror/framerusercontent.com/images/e8GASNB2z4X9zAEqZY1ByusOc8.webp?width=1792&height=2400",
    alt: "Kurzer Pixie mit Struktur",
  },
  {
    src: "/mirror/framerusercontent.com/images/x4tIpmSDKOVfKmqfRzTYv8nA.webp?width=1792&height=2400",
    alt: "Klassischer Seitenscheitel mit natürlichem Grau",
  },
  {
    src: "/mirror/framerusercontent.com/images/cZu5yvX5rnt22eFUoYnFb8qyc.webp?width=1792&height=2400",
    alt: "Natürliche Wellen im Tageslicht",
  },
  {
    src: "/mirror/framerusercontent.com/images/7xsaYC3BCeOF2IEgkhR3CRyFkg.webp?width=1792&height=2400",
    alt: "Moderner Crop-Schnitt",
  },
  {
    src: "/mirror/framerusercontent.com/images/JMg9rwgRlQ6lRRqhlLNNGjEfA7Y.webp?width=1792&height=2400",
    alt: "Sanft gestuftes langes Haar",
  },
  {
    src: "/mirror/framerusercontent.com/images/kZ7a98RSt3b9MyYFhjTZZSBI8.webp?width=1792&height=2400",
    alt: "Präziser Fade mit Bart",
  },
];

const FAQ_ITEMS = [
  {
    q: "Zahlen Männer und Frauen unterschiedliche Preise?",
    a: "Nein. Der Preis richtet sich nach der Leistung, der Haarlänge und dem Zeitaufwand, nicht nach dem Geschlecht.",
  },
  {
    q: "Wie buche ich einen Termin?",
    a: "Über das Online-Formular weiter unten wählst du Leistung, Wunschzeit und bei Bedarf dein Teammitglied. Im produktiven Salon-Setup wird dein Buchungssystem direkt angebunden.",
  },
  {
    q: "Kann ich ohne Termin kommen?",
    a: "Spontane Besuche sind möglich, wenn ein Platz frei ist. Für Farbtermine und längere Behandlungen empfehlen wir eine kurze Vorabbuchung.",
  },
  {
    q: "Wie lange dauert ein Farbtermin?",
    a: "Ein Glossing dauert rund 45 Minuten, ein komplettes Balayage inklusive Beratung, Pflege und Finish in der Regel 2,5 bis 3 Stunden.",
  },
  {
    q: "Welche Produkte verwendet ihr?",
    a: "Wir arbeiten mit schonenden, farbsicheren Salonprodukten und beraten dich auf Wunsch, welche Pflege zu Hause sinnvoll ist.",
  },
  {
    q: "Wie sage ich einen Termin ab?",
    a: "Bis 24 Stunden vor dem Termin kannst du kostenlos verschieben oder absagen – einfach über deinen Bestätigungslink oder kurz telefonisch.",
  },
];

export function ScissorEigenbau() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeStudioCard, setActiveStudioCard] = useState(2);
  const [openServiceCat, setOpenServiceCat] = useState<string>("01");
  const [activeTransIdx, setActiveTransIdx] = useState(0);
  const [sliderPct, setSliderPct] = useState(50);
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    service: "Haarschnitt",
    stylist: "Keine Präferenz",
    notes: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  const activeTrans = TRANSFORMATIONS[activeTransIdx];
  const activeReview = REVIEWS[activeReviewIdx];

  const handleSliderMove = (clientX: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPct(Math.max(5, Math.min(95, pct)));
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#302C28] font-[family-name:var(--font-jakarta)] selection:bg-[#92745B] selection:text-[#F7F5F0]">
      <EigenbauDemoBar slug="scissor" designName="Scissor" statusLabel="1:1 Eigenbau" />

      {/* 01 INSET DARK HERO FRAME */}
      <section aria-label="Einführung" className="bg-[#F7F5F0] p-3 sm:p-4">
        <div className="relative flex min-h-[760px] flex-col justify-between overflow-hidden rounded-[6px] bg-[#1F1C19] text-[#F7F5F0] lg:min-h-[868px]">
          {/* Background Image Carousel */}
          <div className="absolute inset-0">
            <AnimatePresence mode="wait">
              <motion.img
                key={HERO_SLIDES[heroIndex].src}
                src={HERO_SLIDES[heroIndex].src}
                alt={HERO_SLIDES[heroIndex].alt}
                initial={{ opacity: 0.4, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="h-full w-full object-cover object-center"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-b from-[#1F1C19]/70 via-[#1F1C19]/40 to-[#1F1C19]/88" />
          </div>

          {/* Integrated Top Nav */}
          <header className="relative z-20 border-b border-[#F5EEE6]/15">
            <div className="mx-auto flex h-[88px] max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:h-[104px]">
              <a href="#top" className="flex items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mirror/framerusercontent.com/images/Lbs1fOGylFeUjTCOXJbuj237LU.png?width=2200&height=374"
                  alt="Scissor"
                  className="h-5 w-auto sm:h-6"
                />
              </a>

              <nav
                aria-label="Hauptnavigation"
                className="hidden items-center gap-8 text-[14px] font-medium text-[#F7F5F0]/85 md:flex"
              >
                <a href="#studio" className="transition hover:text-white">
                  Über uns
                </a>
                <a href="#studio-galerie" className="transition hover:text-white">
                  Studio
                </a>
                <a href="#leistungen" className="transition hover:text-white">
                  Leistungen
                </a>
                <a href="#team" className="transition hover:text-white">
                  Team
                </a>
                <a href="#termin" className="transition hover:text-white">
                  Kontakt
                </a>
              </nav>

              <div className="flex items-center gap-3">
                <a
                  href="#termin"
                  className="hidden rounded-[3px] bg-[#F7F5F0] px-5 py-2.5 text-[14px] font-medium text-[#1F1C19] transition hover:bg-[#E5D9CA] sm:inline-flex"
                >
                  Termin wählen
                </a>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((v) => !v)}
                  aria-label="Menü öffnen"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-[#F5EEE6]/25 bg-[#F5EEE6]/10 text-[#F7F5F0] md:hidden"
                >
                  {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Mobile Dropdown */}
            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden border-t border-[#F5EEE6]/15 bg-[#1F1C19]/95 backdrop-blur-md md:hidden"
                >
                  <div className="flex flex-col gap-3 px-5 py-5 text-[15px] font-medium text-[#F7F5F0]">
                    {[
                      { label: "Über uns", href: "#studio" },
                      { label: "Studio", href: "#studio-galerie" },
                      { label: "Leistungen", href: "#leistungen" },
                      { label: "Team", href: "#team" },
                      { label: "FAQ", href: "#faq" },
                      { label: "Kontakt", href: "#termin" },
                    ].map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="py-1 text-[#F7F5F0]/85 hover:text-white"
                      >
                        {item.label}
                      </a>
                    ))}
                    <a
                      href="#termin"
                      onClick={() => setMobileMenuOpen(false)}
                      className="mt-2 inline-flex justify-center rounded-[3px] bg-[#F7F5F0] px-5 py-3 text-[14px] font-medium text-[#1F1C19]"
                    >
                      Termin wählen
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </header>

          {/* Hero Bottom Content */}
          <div
            id="top"
            className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-end px-5 pt-16 pb-8 sm:px-8 sm:pb-10"
          >
            {/* Slide Switcher Dots */}
            <div className="mb-6 flex items-center gap-2" role="region" aria-label="Studiobilder">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => setHeroIndex(idx)}
                  aria-label={`Bild ${idx + 1} anzeigen`}
                  className={`h-1.5 rounded-full transition-all ${
                    heroIndex === idx
                      ? "w-10 bg-[#F7F5F0]"
                      : "w-4 bg-[#F7F5F0]/35 hover:bg-[#F7F5F0]/65"
                  }`}
                />
              ))}
            </div>

            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2.5 rounded-[2px] border border-[#F5EEE6]/25 bg-[#F5EEE6]/12 px-3 py-1.5 text-[12px] font-medium text-[#F7F5F0] backdrop-blur-md">
                  <span className="border-r border-[#F5EEE6]/30 pr-2.5 font-semibold text-[#C9A98A]">
                    01
                  </span>
                  <span>Haarstudio · Designvorschau</span>
                </div>

                <h1 className="mt-6 text-[48px] leading-[1.0] font-medium tracking-[-0.02em] text-[#F7F5F0] sm:text-[76px] lg:text-[112px]">
                  Die Kunst guter Schnitte.
                </h1>

                <p className="mt-5 max-w-[540px] text-[16px] leading-[1.55] text-[#F7F5F0]/82 sm:text-[18px]">
                  Schnitt, Farbe und Bartpflege. Passend zu deinem Haar und zu dem Look, den du im
                  Alltag tragen willst.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#termin"
                    className="rounded-[3px] bg-[#F7F5F0] px-7 py-3.5 text-[14px] font-medium text-[#1F1C19] transition hover:bg-[#E5D9CA]"
                  >
                    Termin wählen
                  </a>
                  <a
                    href="#leistungen"
                    className="rounded-[3px] border border-[#F5EEE6]/30 bg-[#F5EEE6]/10 px-6 py-3.5 text-[14px] font-medium text-[#F7F5F0] backdrop-blur-md transition hover:bg-[#F5EEE6]/20"
                  >
                    Leistungen entdecken
                  </a>
                </div>
              </div>

              {/* Bottom-Right Featured Glass Card */}
              <div className="lg:col-span-4">
                <a
                  href="#vorher-nachher"
                  className="group flex items-center gap-4 rounded-[4px] border border-[#F5EEE6]/24 bg-[#F5EEE6]/12 p-3.5 backdrop-blur-md transition hover:bg-[#F5EEE6]/20"
                >
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-[2px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/mirror/framerusercontent.com/images/wylMQVOmaT6gfD7gGw6c2NuZ7CM.webp?width=2304&height=1856"
                      alt="Frischer Skin Fade mit geformtem Bart"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#C9A98A]">
                      Beispiel-Leistung
                    </p>
                    <h3 className="mt-0.5 truncate text-[18px] font-medium tracking-[-0.02em] text-[#F7F5F0]">
                      Skin Fade und Bart
                    </h3>
                    <p className="mt-1 text-[13px] text-[#F7F5F0]/75">45 Min., ab 55 €</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#F7F5F0] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE TICKER — #92745B Bronze Marquee */}
      <div className="overflow-hidden bg-[#92745B] py-5 text-[#F7F5F0]">
        <div className="ms-marquee-track flex items-center gap-8">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8">
              <span className="text-[18px] font-medium tracking-[-0.02em] whitespace-nowrap sm:text-[20px]">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-[#F7F5F0]/65" />
            </div>
          ))}
        </div>
      </div>

      <main>
        {/* 02 DAS STUDIO */}
        <section
          id="studio"
          aria-label="Über das Studio"
          className="scroll-mt-12 bg-[#F7F5F0] py-20 lg:py-[140px]"
        >
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <div className="inline-flex items-center gap-2.5 rounded-[2px] border border-[#302C28]/15 px-3 py-1 text-[12px] font-medium text-[#6B635B]">
              <span className="font-semibold text-[#92745B]">02</span>
              <span>Das Studio</span>
            </div>

            <div className="mt-8 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <MotionReveal>
                  <h2 className="text-[30px] leading-[1.18] font-medium tracking-[-0.03em] text-[#302C28] sm:text-[40px]">
                    Fades und Wasserwellen, Bartpflege und Balayage. Ein Studio für
                    unterschiedliche Haarstrukturen, ein Qualitätsanspruch – und jeder Kopf bekommt
                    dieselbe Aufmerksamkeit.
                  </h2>
                </MotionReveal>
              </div>

              <div className="flex flex-col justify-between gap-6 lg:col-span-4 lg:items-end lg:text-right">
                <div>
                  <div className="flex gap-1 text-[#92745B] lg:justify-end">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-2 text-[14px] font-medium text-[#302C28]">
                    Beispielbewertungen
                  </p>
                  <p className="mt-2 max-w-[300px] text-[14px] leading-relaxed text-[#6B635B]">
                    Beim Gespräch am Spiegel klären wir zuerst, welcher Look zu dir passt, wie
                    lange der Termin dauert und was er kostet.
                  </p>
                </div>
                <a
                  href="#termin"
                  className="inline-flex w-fit rounded-[3px] border border-[#302C28] px-6 py-3 text-[14px] font-medium text-[#302C28] transition hover:bg-[#1F1C19] hover:text-[#F7F5F0]"
                >
                  Beratung anfragen
                </a>
              </div>
            </div>

            {/* 5 Interactive Expanding Studio Cards (1:1 Scissor Signature) */}
            <div
              id="studio-galerie"
              className="mt-14 flex flex-col gap-3 md:h-[560px] md:flex-row"
            >
              {STUDIO_CARDS.map((card, idx) => {
                const isActive = activeStudioCard === idx;
                return (
                  <button
                    key={card.num}
                    type="button"
                    onClick={() => setActiveStudioCard(idx)}
                    onMouseEnter={() => setActiveStudioCard(idx)}
                    className={`group relative overflow-hidden rounded-[4px] text-left transition-all duration-500 ${
                      isActive
                        ? "h-[360px] md:h-full md:flex-[2.4]"
                        : "h-[160px] md:h-full md:flex-[1]"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={card.src}
                      alt={card.alt}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1F1C19]/85 via-[#1F1C19]/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-[#F7F5F0]">
                      <span className="text-[11px] font-semibold tracking-wider text-[#C9A98A]">
                        {card.num}
                      </span>
                      <h3 className="mt-1 text-[22px] font-medium tracking-[-0.02em]">
                        {card.title}
                      </h3>
                      <p
                        className={`mt-1 text-[13px] leading-snug text-[#F7F5F0]/80 transition-opacity duration-300 ${
                          isActive ? "opacity-100" : "opacity-80 md:opacity-0"
                        }`}
                      >
                        {card.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 03 LEISTUNGEN — #E5D9CA Soft Warm Sand */}
        <section
          id="leistungen"
          aria-label="Leistungen"
          className="scroll-mt-12 bg-[#E5D9CA] py-20 lg:py-[140px]"
        >
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end">
              <div>
                <div className="inline-flex items-center gap-2.5 rounded-[2px] border border-[#302C28]/20 px-3 py-1 text-[12px] font-medium text-[#735A45]">
                  <span className="font-semibold">03</span>
                  <span>Leistungen</span>
                </div>
                <h2 className="mt-5 text-[42px] leading-[1.02] font-medium tracking-[-0.04em] text-[#92745B] sm:text-[64px]">
                  Für jedes Haar der passende Schnitt.
                </h2>
              </div>
              <p className="max-w-[420px] text-[15px] leading-relaxed text-[#6B635B]">
                Die Preise sind Beispiele und richten sich nach dem Aufwand. Beim
                Beratungsgespräch steht der genaue Preis bereits vor dem ersten Schnitt fest.
              </p>
            </div>

            <div className="divide-y divide-[#302C28]/15 border-y border-[#302C28]/15">
              {SERVICE_CATEGORIES.map((cat) => {
                const isOpen = openServiceCat === cat.num;
                return (
                  <div key={cat.num} className="py-6 sm:py-8">
                    <button
                      type="button"
                      onClick={() => setOpenServiceCat(isOpen ? "" : cat.num)}
                      aria-expanded={isOpen}
                      className="flex w-full flex-wrap items-center justify-between gap-4 text-left"
                    >
                      <div className="flex flex-wrap items-baseline gap-4 sm:gap-8">
                        <span className="text-[14px] font-semibold text-[#92745B]">
                          {cat.num}
                        </span>
                        <h3 className="text-[28px] font-medium tracking-[-0.03em] text-[#302C28] sm:text-[42px]">
                          {cat.title}
                        </h3>
                        <div className="hidden flex-wrap gap-2 sm:flex">
                          {cat.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-[2px] border border-[#302C28]/15 px-2.5 py-1 text-[12px] text-[#6B635B]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#302C28]/25 text-[#302C28] transition">
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-8 grid gap-8 lg:grid-cols-12">
                            <div className="lg:col-span-5">
                              <div className="overflow-hidden rounded-[4px] bg-[#DCD2C4]">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={cat.image}
                                  alt={cat.alt}
                                  className="aspect-square w-full object-cover"
                                />
                              </div>
                              <p className="mt-4 text-[14px] leading-relaxed text-[#6B635B]">
                                {cat.summary}
                              </p>
                            </div>

                            <div className="flex flex-col justify-between lg:col-span-7">
                              <div className="divide-y divide-[#302C28]/15 border-t border-[#302C28]/15">
                                {cat.items.map((item) => (
                                  <div
                                    key={item.name}
                                    className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-center"
                                  >
                                    <div className="max-w-md">
                                      <h4 className="text-[20px] font-medium tracking-[-0.02em] text-[#302C28]">
                                        {item.name}
                                      </h4>
                                      <p className="mt-1 text-[14px] text-[#6B635B]">{item.desc}</p>
                                    </div>
                                    <div className="flex shrink-0 items-baseline gap-4 sm:flex-col sm:items-end sm:gap-0.5">
                                      <span className="text-[20px] font-medium text-[#302C28]">
                                        {item.price}
                                      </span>
                                      <span className="text-[12px] text-[#735A45]">
                                        {item.duration}
                                      </span>
                                    </div>
                                  </div>
                                ))}
                              </div>

                              <div className="mt-6">
                                <a
                                  href="#termin"
                                  className="inline-flex rounded-[3px] bg-[#1F1C19] px-6 py-3 text-[14px] font-medium text-[#F7F5F0] transition hover:bg-[#302C28]"
                                >
                                  Termin wählen
                                </a>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 04 WARUM SCISSOR? — Dark #1F1C19 */}
        <section
          aria-label="Warum Scissor?"
          className="bg-[#1F1C19] py-20 text-[#F7F5F0] lg:py-[140px]"
        >
          <div className="mx-auto grid max-w-[1360px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:sticky lg:top-20 lg:col-span-5 lg:self-start">
              <div className="inline-flex items-center gap-2.5 rounded-[2px] border border-[#F5EEE6]/20 px-3 py-1 text-[12px] font-medium text-[#C9A98A]">
                <span className="font-semibold">04</span>
                <span>Warum Scissor?</span>
              </div>
              <h2 className="mt-5 text-[42px] leading-[1.03] font-medium tracking-[-0.04em] text-[#F7F5F0] sm:text-[64px]">
                Vier Gründe für Scissor.
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#F7F5F0]/72">
                Was beim Besuch im Studio zählt – von der Beratung bis zur Pflege danach.
              </p>
              <div className="mt-8">
                <a
                  href="#termin"
                  className="inline-flex rounded-[3px] bg-[#F7F5F0] px-6 py-3 text-[14px] font-medium text-[#1F1C19] transition hover:bg-[#E5D9CA]"
                >
                  Termin wählen
                </a>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {FOUR_REASONS.map((reason) => (
                <article
                  key={reason.num}
                  className="flex flex-col justify-between overflow-hidden rounded-[4px] bg-[#F7F5F0] text-[#302C28]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={reason.image}
                      alt={reason.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <span className="text-[12px] font-semibold tracking-wider text-[#92745B]">
                        {reason.num}
                      </span>
                      <h3 className="mt-3 text-[24px] font-medium tracking-[-0.03em] text-[#302C28]">
                        {reason.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-relaxed text-[#6B635B]">
                        {reason.body}
                      </p>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#DCD2C4] pt-4">
                      {reason.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[2px] bg-[#E5D9CA]/60 px-2.5 py-1 text-[11px] font-medium text-[#735A45]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 05 VORHER & NACHHER */}
        <section
          id="vorher-nachher"
          aria-label="Vorher-Nachher-Beispiele"
          className="scroll-mt-12 bg-[#F7F5F0] py-20 lg:py-[140px]"
        >
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <div className="inline-flex items-center gap-2.5 rounded-[2px] border border-[#302C28]/15 px-3 py-1 text-[12px] font-medium text-[#6B635B]">
                  <span className="font-semibold text-[#92745B]">05</span>
                  <span>Vorher &amp; nachher</span>
                </div>
                <h2 className="mt-4 text-[42px] leading-[1.03] font-medium tracking-[-0.04em] text-[#302C28] sm:text-[64px]">
                  Vorher und nachher im Vergleich.
                </h2>
              </div>
              <p className="max-w-sm text-[15px] text-[#6B635B]">
                Zieh den Regler, um die Beispiellooks direkt zu vergleichen.
              </p>
            </div>

            {/* Look Tabs */}
            <div
              role="navigation"
              aria-label="Beispiellooks"
              className="mt-10 grid gap-3 sm:grid-cols-3"
            >
              {TRANSFORMATIONS.map((tr, idx) => {
                const active = activeTransIdx === idx;
                return (
                  <button
                    key={tr.id}
                    type="button"
                    onClick={() => {
                      setActiveTransIdx(idx);
                      setSliderPct(50);
                    }}
                    className={`flex items-center justify-between rounded-[4px] border px-5 py-4 text-left transition ${
                      active
                        ? "border-[#1F1C19] bg-[#1F1C19] text-[#F7F5F0]"
                        : "border-[#DCD2C4] bg-white text-[#302C28] hover:border-[#92745B]"
                    }`}
                  >
                    <span className="text-[16px] font-medium">{tr.tabLabel}</span>
                    <span
                      className={`text-[12px] font-semibold ${
                        active ? "text-[#C9A98A]" : "text-[#92745B]"
                      }`}
                    >
                      {tr.id}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Interactive Slider + Details */}
            <div className="mt-6 grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div
                  ref={sliderRef}
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    handleSliderMove(e.clientX);
                  }}
                  onPointerMove={(e) => {
                    if (e.buttons > 0) handleSliderMove(e.clientX);
                  }}
                  className="relative aspect-[4/3] w-full cursor-ew-resize overflow-hidden rounded-[4px] bg-[#1F1C19] select-none touch-none"
                >
                  {/* After Image */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeTrans.after}
                    alt={`${activeTrans.tabLabel} Nachher`}
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                  {/* Before Image Clipped */}
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - sliderPct}% 0 0)` }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activeTrans.before}
                      alt={`${activeTrans.tabLabel} Vorher`}
                      draggable={false}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  {/* Divider Line + Handle */}
                  <div
                    className="absolute inset-y-0 w-0.5 bg-[#F7F5F0]"
                    style={{ left: `${sliderPct}%` }}
                  >
                    <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#F7F5F0] text-[#1F1C19] shadow-lg">
                      <MoveHorizontal className="h-5 w-5" />
                    </div>
                  </div>
                  <span className="absolute top-4 left-4 rounded-[2px] bg-[#1F1C19]/75 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-[#F7F5F0] backdrop-blur-sm">
                    Vorher
                  </span>
                  <span className="absolute top-4 right-4 rounded-[2px] bg-[#1F1C19]/75 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-[#F7F5F0] backdrop-blur-sm">
                    Nachher
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-[4px] border border-[#DCD2C4] bg-white p-7 lg:col-span-5 sm:p-9">
                <div>
                  <span className="text-[12px] font-semibold text-[#92745B]">
                    Look {activeTrans.id}
                  </span>
                  <h3 className="mt-3 text-[28px] leading-[1.12] font-medium tracking-[-0.03em] text-[#302C28] sm:text-[34px]">
                    {activeTrans.headline}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#6B635B]">
                    {activeTrans.body}
                  </p>

                  <dl className="mt-8 divide-y divide-[#DCD2C4] border-y border-[#DCD2C4] text-[14px]">
                    <div className="flex justify-between py-3.5">
                      <dt className="text-[#6B635B]">Leistung</dt>
                      <dd className="font-medium text-[#302C28]">{activeTrans.service}</dd>
                    </div>
                    <div className="flex justify-between py-3.5">
                      <dt className="text-[#6B635B]">Dauer</dt>
                      <dd className="font-medium text-[#302C28]">{activeTrans.duration}</dd>
                    </div>
                    <div className="flex justify-between py-3.5">
                      <dt className="text-[#6B635B]">Teammitglied</dt>
                      <dd className="font-medium text-[#302C28]">{activeTrans.stylist}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8">
                  <a
                    href="#termin"
                    className="inline-flex rounded-[3px] bg-[#1F1C19] px-6 py-3.5 text-[14px] font-medium text-[#F7F5F0] transition hover:bg-[#302C28]"
                  >
                    Look anfragen
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 06 DAS TEAM — #E5D9CA */}
        <section
          id="team"
          aria-label="Das Team"
          className="scroll-mt-12 bg-[#E5D9CA] py-20 lg:py-[140px]"
        >
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <div className="inline-flex items-center gap-2.5 rounded-[2px] border border-[#302C28]/20 px-3 py-1 text-[12px] font-medium text-[#735A45]">
                  <span className="font-semibold">06</span>
                  <span>Das Team</span>
                </div>
                <h2 className="mt-4 text-[42px] leading-[1.03] font-medium tracking-[-0.04em] text-[#302C28] sm:text-[64px]">
                  Die Menschen hinter den Schnitten.
                </h2>
              </div>
              <p className="max-w-sm text-[15px] text-[#6B635B]">
                Schnitt, Farbe oder Bart: Hier siehst du, wer welchen Schwerpunkt hat.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {TEAM.map((member) => (
                <article
                  key={member.name}
                  className="group overflow-hidden rounded-[4px] bg-[#F7F5F0]"
                >
                  <div className="aspect-[3/4] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={member.src}
                      alt={member.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-[12px] font-medium text-[#92745B]">{member.role}</p>
                    <h3 className="mt-1 text-[22px] font-medium tracking-[-0.02em] text-[#302C28]">
                      {member.name}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#6B635B]">
                      {member.specialty}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 07 DEIN BESUCH */}
        <section aria-label="Dein Besuch" className="bg-[#F7F5F0] py-20 lg:py-[140px]">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <div className="inline-flex items-center gap-2.5 rounded-[2px] border border-[#302C28]/15 px-3 py-1 text-[12px] font-medium text-[#6B635B]">
                  <span className="font-semibold text-[#92745B]">07</span>
                  <span>Dein Besuch</span>
                </div>
                <h2 className="mt-4 text-[42px] leading-[1.03] font-medium tracking-[-0.04em] text-[#302C28] sm:text-[64px]">
                  Von der Begrüßung bis zum letzten Blick.
                </h2>
              </div>
              <a
                href="#termin"
                className="inline-flex w-fit rounded-[3px] bg-[#1F1C19] px-6 py-3 text-[14px] font-medium text-[#F7F5F0] transition hover:bg-[#302C28]"
              >
                Termin wählen
              </a>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {VISIT_STEPS.map((s) => (
                <article
                  key={s.step}
                  className="flex flex-col overflow-hidden rounded-[4px] border border-[#DCD2C4] bg-white"
                >
                  <div className="aspect-[16/11] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.src} alt={s.title} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="font-semibold text-[#92745B]">{s.step}</span>
                        <span className="text-[#6B635B]">{s.duration}</span>
                      </div>
                      <h3 className="mt-2.5 text-[22px] font-medium tracking-[-0.02em] text-[#302C28]">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#6B635B]">{s.desc}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 08 BEISPIELBEWERTUNGEN */}
        <section
          id="bewertungen"
          aria-label="Beispielbewertungen"
          className="scroll-mt-12 border-t border-[#DCD2C4] bg-[#F7F5F0] py-20 lg:py-[140px]"
        >
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <div className="inline-flex items-center gap-2.5 rounded-[2px] border border-[#302C28]/15 px-3 py-1 text-[12px] font-medium text-[#6B635B]">
              <span className="font-semibold text-[#92745B]">08</span>
              <span>Beispielbewertungen</span>
            </div>

            <div className="mt-10 grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="aspect-[4/5] overflow-hidden rounded-[4px] bg-[#E5D9CA]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeReview.src}
                    alt={activeReview.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between gap-8 lg:col-span-7">
                <div>
                  <div className="flex gap-1 text-[#92745B]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-6 text-[26px] leading-[1.24] font-medium tracking-[-0.03em] text-[#302C28] sm:text-[38px]">
                    &ldquo;{activeReview.quote}&rdquo;
                  </blockquote>
                  <div className="mt-6">
                    <h3 className="text-[18px] font-medium text-[#302C28]">{activeReview.name}</h3>
                    <p className="text-[13px] text-[#92745B]">{activeReview.service}</p>
                  </div>
                </div>

                {/* Reviewer Switcher Buttons */}
                <div className="flex flex-wrap gap-2.5 border-t border-[#DCD2C4] pt-6">
                  {REVIEWS.map((rev, idx) => (
                    <button
                      key={rev.name}
                      type="button"
                      onClick={() => setActiveReviewIdx(idx)}
                      className={`rounded-[3px] px-4 py-2 text-[13px] font-medium transition ${
                        activeReviewIdx === idx
                          ? "bg-[#1F1C19] text-[#F7F5F0]"
                          : "border border-[#DCD2C4] bg-white text-[#302C28] hover:border-[#92745B]"
                      }`}
                    >
                      {rev.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Review Chips Row */}
            <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {REVIEW_CHIPS.slice(0, 4).map((chip) => (
                <div
                  key={chip.author}
                  className="rounded-[4px] border border-[#DCD2C4] bg-white px-5 py-4"
                >
                  <p className="text-[14px] font-medium text-[#302C28]">
                    &ldquo;{chip.quote}&rdquo;
                  </p>
                  <p className="mt-1 text-[12px] text-[#92745B]">{chip.author}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 09 LOOKBOOK — #E5D9CA */}
        <section
          aria-label="Lookbook"
          className="bg-[#E5D9CA] py-20 lg:py-[140px]"
        >
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <div className="inline-flex items-center gap-2.5 rounded-[2px] border border-[#302C28]/20 px-3 py-1 text-[12px] font-medium text-[#735A45]">
                  <span className="font-semibold">09</span>
                  <span>Lookbook</span>
                </div>
                <h2 className="mt-4 text-[42px] leading-[1.03] font-medium tracking-[-0.04em] text-[#302C28] sm:text-[64px]">
                  Frisch aus dem Studio.
                </h2>
              </div>
              <div className="flex flex-col gap-4 lg:items-end">
                <p className="max-w-sm text-[15px] text-[#6B635B] lg:text-right">
                  Schnitte, Farbe und Bartpflege im Beispiel. Entdecke aktuelle Looks aus dem
                  Studio.
                </p>
                <a
                  href="#termin"
                  className="inline-flex w-fit rounded-[3px] bg-[#1F1C19] px-6 py-3 text-[14px] font-medium text-[#F7F5F0] transition hover:bg-[#302C28]"
                >
                  Look anfragen
                </a>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {LOOKBOOK_IMAGES.map((img) => (
                <figure
                  key={img.src}
                  className="group overflow-hidden rounded-[4px] bg-[#DCD2C4]"
                >
                  <div className="aspect-[3/4] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 10 FAQ */}
        <section
          id="faq"
          aria-label="Häufige Fragen"
          className="scroll-mt-12 bg-[#F7F5F0] py-20 lg:py-[140px]"
        >
          <div className="mx-auto grid max-w-[1360px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2.5 rounded-[2px] border border-[#302C28]/15 px-3 py-1 text-[12px] font-medium text-[#6B635B]">
                <span className="font-semibold text-[#92745B]">10</span>
                <span>FAQ</span>
              </div>
              <h2 className="mt-4 text-[42px] leading-[1.03] font-medium tracking-[-0.04em] text-[#302C28] sm:text-[64px]">
                Kurz gefragt, klar beantwortet.
              </h2>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#6B635B]">
                Hier findest du Beispielantworten rund um den Studiobesuch.
              </p>
              <a
                href="#termin"
                className="mt-7 inline-flex items-center gap-2 rounded-[3px] border border-[#302C28] px-5 py-3 text-[14px] font-medium text-[#302C28] transition hover:bg-[#1F1C19] hover:text-[#F7F5F0]"
              >
                <Phone className="h-4 w-4" />
                <span>Studio anrufen</span>
              </a>
            </div>

            <div className="divide-y divide-[#DCD2C4] border-y border-[#DCD2C4] lg:col-span-7">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={item.q} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <h3 className="text-[18px] font-medium tracking-[-0.01em] text-[#302C28] sm:text-[20px]">
                        {item.q}
                      </h3>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#92745B] transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pt-3 text-[15px] leading-relaxed text-[#6B635B]"
                        >
                          {item.a}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 11 TERMIN VEREINBAREN — #E5D9CA */}
        <section
          id="termin"
          aria-label="Termin vereinbaren"
          className="scroll-mt-12 bg-[#E5D9CA] py-20 lg:py-[140px]"
        >
          <div className="mx-auto grid max-w-[1360px] gap-10 px-5 sm:px-8 lg:grid-cols-12">
            {/* Left Info Card */}
            <div className="flex flex-col justify-between rounded-[6px] bg-[#1F1C19] p-8 text-[#F7F5F0] lg:col-span-5 sm:p-10">
              <div>
                <div className="inline-flex items-center gap-2.5 rounded-[2px] border border-[#F5EEE6]/20 px-3 py-1 text-[12px] font-medium text-[#C9A98A]">
                  <span className="font-semibold">11</span>
                  <span>Termin</span>
                </div>
                <h2 className="mt-5 text-[42px] leading-[1.03] font-medium tracking-[-0.04em] text-[#F7F5F0] sm:text-[56px]">
                  Dein nächster Termin.
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#F7F5F0]/75">
                  So könnte eine Terminanfrage aussehen. Das Formular ist eine interaktive
                  Designvorschau.
                </p>
              </div>

              <dl className="mt-10 divide-y divide-[#F5EEE6]/15 border-t border-[#F5EEE6]/15 text-[14px]">
                <div className="flex justify-between py-3.5">
                  <dt className="text-[#C9A98A]">Dein Besuch</dt>
                  <dd>Beispieladresse</dd>
                </div>
                <div className="flex justify-between py-3.5">
                  <dt className="text-[#C9A98A]">Öffnungszeiten</dt>
                  <dd>Beispiel: Di–So, 9–20 Uhr</dd>
                </div>
                <div className="flex justify-between py-3.5">
                  <dt className="text-[#C9A98A]">Telefon</dt>
                  <dd>Nicht aktiv (Vorschau)</dd>
                </div>
                <div className="flex justify-between py-3.5">
                  <dt className="text-[#C9A98A]">E-Mail</dt>
                  <dd>Nicht aktiv (Vorschau)</dd>
                </div>
              </dl>
            </div>

            {/* Right Interactive Preview Form */}
            <div className="rounded-[6px] bg-[#F7F5F0] p-8 lg:col-span-7 sm:p-10">
              <h3 className="text-[28px] font-medium tracking-[-0.03em] text-[#302C28]">
                Termin anfragen
              </h3>
              <p className="mt-1 text-[14px] text-[#6B635B]">
                Mit Stern markierte Felder sind Pflichtfelder.
              </p>

              {formSubmitted ? (
                <div className="mt-8 rounded-[4px] border border-[#92745B]/35 bg-[#E5D9CA]/45 p-6">
                  <div className="flex items-center gap-2.5 text-[#302C28]">
                    <Check className="h-5 w-5 text-[#92745B]" />
                    <p className="text-[16px] font-medium">Vorschau-Anfrage erfasst</p>
                  </div>
                  <p className="mt-2 text-[14px] text-[#6B635B]">
                    Dies ist eine Designvorschau von MySalonify – es wurde kein echter Termin
                    gebucht. Im fertigen Salon-Auftritt landet diese Anfrage direkt in deinem
                    Kalender oder Postfach.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormSubmitted(false)}
                    className="mt-4 rounded-[3px] bg-[#1F1C19] px-5 py-2.5 text-[13px] font-medium text-[#F7F5F0]"
                  >
                    Formular zurücksetzen
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setFormSubmitted(true);
                  }}
                  className="mt-6 grid gap-4 sm:grid-cols-2"
                >
                  <div>
                    <label className="block text-[12px] font-medium text-[#302C28]">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Dein Name"
                      className="mt-1.5 w-full rounded-[3px] border border-[#DCD2C4] bg-white px-3.5 py-2.5 text-[14px] text-[#302C28] outline-none focus:border-[#92745B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[#302C28]">
                      Telefon *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="+49 170 0000000"
                      className="mt-1.5 w-full rounded-[3px] border border-[#DCD2C4] bg-white px-3.5 py-2.5 text-[14px] text-[#302C28] outline-none focus:border-[#92745B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[#302C28]">
                      E-Mail *
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="name@beispiel.de"
                      className="mt-1.5 w-full rounded-[3px] border border-[#DCD2C4] bg-white px-3.5 py-2.5 text-[14px] text-[#302C28] outline-none focus:border-[#92745B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[#302C28]">
                      Wunschtermin
                    </label>
                    <input
                      type="date"
                      value={formState.date}
                      onChange={(e) => setFormState({ ...formState, date: e.target.value })}
                      className="mt-1.5 w-full rounded-[3px] border border-[#DCD2C4] bg-white px-3.5 py-2.5 text-[14px] text-[#302C28] outline-none focus:border-[#92745B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[#302C28]">
                      Leistung *
                    </label>
                    <select
                      value={formState.service}
                      onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                      className="mt-1.5 w-full rounded-[3px] border border-[#DCD2C4] bg-white px-3.5 py-2.5 text-[14px] text-[#302C28] outline-none focus:border-[#92745B]"
                    >
                      <option>Haarschnitt (ab 65 €)</option>
                      <option>Skin Fade (ab 45 €)</option>
                      <option>Balayage Komplett (ab 165 €)</option>
                      <option>Bartpflege &amp; Konturen (ab 32 €)</option>
                      <option>Langhaarschnitt &amp; Föhnen (ab 85 €)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[#302C28]">
                      Bevorzugtes Teammitglied
                    </label>
                    <select
                      value={formState.stylist}
                      onChange={(e) => setFormState({ ...formState, stylist: e.target.value })}
                      className="mt-1.5 w-full rounded-[3px] border border-[#DCD2C4] bg-white px-3.5 py-2.5 text-[14px] text-[#302C28] outline-none focus:border-[#92745B]"
                    >
                      <option>Keine Präferenz</option>
                      {TEAM.map((m) => (
                        <option key={m.name}>{m.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[12px] font-medium text-[#302C28]">
                      Was sollen wir vorab wissen?
                    </label>
                    <textarea
                      rows={3}
                      value={formState.notes}
                      onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                      placeholder="Haarlänge, Farbwunsch oder besondere Hinweise..."
                      className="mt-1.5 w-full rounded-[3px] border border-[#DCD2C4] bg-white px-3.5 py-2.5 text-[14px] text-[#302C28] outline-none focus:border-[#92745B]"
                    />
                  </div>
                  <div className="flex flex-col gap-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="rounded-[3px] bg-[#1F1C19] px-7 py-3.5 text-[14px] font-medium text-[#F7F5F0] transition hover:bg-[#302C28]"
                    >
                      Termin anfragen (Vorschau)
                    </button>
                    <span className="text-[12px] text-[#6B635B]">
                      Das Formular dient zur Ansicht in dieser Demo.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* DARK FOOTER — #1F1C19 */}
      <footer className="bg-[#1F1C19] pt-24 pb-24 text-[#F7F5F0]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 border-b border-[#F5EEE6]/15 pb-16 lg:flex-row lg:items-end">
            <div>
              <h2 className="text-[42px] leading-[1.03] font-medium tracking-[-0.04em] text-[#F7F5F0] sm:text-[64px]">
                Bereit für den nächsten Schnitt?
              </h2>
              <p className="mt-4 max-w-md text-[15px] text-[#F7F5F0]/70">
                Haarstudio mit Schnitt, Farbe und Bartpflege für unterschiedliche Haarstrukturen.
              </p>
            </div>
            <a
              href="#termin"
              className="inline-flex w-fit rounded-[3px] bg-[#F7F5F0] px-7 py-4 text-[14px] font-medium text-[#1F1C19] transition hover:bg-[#E5D9CA]"
            >
              Termin wählen
            </a>
          </div>

          <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/mirror/framerusercontent.com/images/Lbs1fOGylFeUjTCOXJbuj237LU.png?width=2200&height=374"
                alt="Scissor"
                className="h-6 w-auto"
              />
              <p className="mt-4 text-[13px] leading-relaxed text-[#F7F5F0]/60">
                Schnitt, Farbe und Bartpflege – Designvorschau von MySalonify.
              </p>
            </div>

            <nav aria-label="Navigation im Fußbereich" className="space-y-2.5 text-[14px]">
              <p className="text-[12px] font-medium tracking-wider uppercase text-[#C9A98A]">
                Entdecken
              </p>
              <div className="flex flex-col gap-2 text-[#F7F5F0]/75">
                <a href="#studio" className="hover:text-white">
                  Über uns
                </a>
                <a href="#leistungen" className="hover:text-white">
                  Leistungen
                </a>
                <a href="#team" className="hover:text-white">
                  Team
                </a>
                <a href="#bewertungen" className="hover:text-white">
                  Bewertungen
                </a>
                <a href="#faq" className="hover:text-white">
                  FAQ
                </a>
              </div>
            </nav>

            <div className="space-y-2 text-[14px] text-[#F7F5F0]/75">
              <p className="text-[12px] font-medium tracking-wider uppercase text-[#C9A98A]">
                Dein Besuch
              </p>
              <p>Beispieladresse · keine echte Filiale</p>
              <p>Beispiel: Di–So, 9–20 Uhr</p>
            </div>

            <div className="space-y-2 text-[14px] text-[#F7F5F0]/75">
              <p className="text-[12px] font-medium tracking-wider uppercase text-[#C9A98A]">
                Kontakt
              </p>
              <p>Nicht aktiv (Vorschau)</p>
              <p>Instagram</p>
            </div>
          </div>

          {/* Giant Scissor Wordmark */}
          <div className="pt-4 pb-8 opacity-90">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/mirror/framerusercontent.com/images/Ct04JZyxPv7ZviFzMl4dl72uZ0.png?width=2200&height=374"
              alt=""
              className="w-full h-auto"
            />
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-[#F5EEE6]/15 pt-6 text-[12px] text-[#F7F5F0]/55 sm:flex-row">
            <p>© 2026 Scissor Hair Studio · Designvorschau von MySalonify</p>
            <div className="flex gap-5">
              <span>Datenschutz</span>
              <span>Nutzungsbedingungen</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
