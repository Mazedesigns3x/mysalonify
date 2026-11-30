import { CheckCircle2, Clock, Percent, PhoneOff, Smartphone } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./UiPrimitives";

const STATS = [
  { value: "3 Tage", label: "Handy-Vorschau", offset: true },
  { value: "5", label: "Salon-Designs", offset: false },
  { value: "10 Min", label: "Ihr Zeitaufwand", offset: true },
  { value: "0 %", label: "Portal-Provision", offset: false },
];

const PAIN_SOLUTION_CARDS = [
  {
    id: "abend-google",
    badge: "Nach Feierabend",
    icon: Smartphone,
    title: "Abends gesucht – bei der Konkurrenz gebucht",
    problem:
      "Viele Kunden suchen nach Feierabend auf dem Handy. Ohne klare Website mit Preisen klicken sie in Sekunden weiter.",
    solution:
      "Lösung: Ihre Seite zeigt Leistungen, Preise und Termin-Button sofort auf einen Blick.",
  },
  {
    id: "telefon-stress",
    badge: "Am Stuhl",
    icon: PhoneOff,
    title: "Das Telefon klingelt mitten im Schnitt",
    problem:
      "Entweder wartet Ihr Gast am Stuhl oder der Anruf geht ins Leere – beides kostet Ruhe und Termine.",
    solution:
      "Lösung: Kunden buchen selbst online über Ihren bestehenden Buchungslink.",
  },
  {
    id: "portal-falle",
    badge: "Ihre Marge",
    icon: Percent,
    title: "Portale kassieren Provision und zeigen Konkurrenz",
    problem:
      "Auf Buchungsportalen zahlen Sie hohe Neukunden-Provisionen – und direkt unter Ihrem Profil stehen andere Salons.",
    solution:
      "Lösung: Auf Ihrer eigenen Website gehören die Kunden 100 % Ihrem Salon.",
  },
  {
    id: "agentur-angst",
    badge: "Zeit & Kosten",
    icon: Clock,
    title: "Agenturen zu teuer, Baukasten frisst Zeit",
    problem:
      "Agenturen kosten schnell tausende Euro. Selbst bauen kostet Abende und passt oft nicht zu Ihrem Niveau.",
    solution:
      "Lösung: Fairer Festpreis ab 399 € netto – fertige Vorschau in 3 Werktagen.",
  },
];

const TRUST_PILLS = [
  "Ab 399 € netto im Kombi-Paket",
  "Handy-Vorschau in 3 Werktagen",
  "Mit Treatwell, Planity, Shore & TIMIFY",
  "Erst prüfen, dann live gehen",
];

export function AboutPainSection() {
  return (
    <section
      id="problem"
      className="relative overflow-hidden py-[50px] lg:py-[100px]"
    >
      {/* Atmospheric Cyan Shader Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 48% at 50% 18%, rgba(173, 255, 255, 0.17) 0%, rgba(173, 255, 255, 0.04) 45%, transparent 72%), radial-gradient(ellipse 50% 40% at 80% 80%, rgba(173, 255, 255, 0.09) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center gap-[40px] px-5 lg:gap-[52px] lg:px-10">
        {/* 4 Overlapping Circular Frosted Stat Bubbles */}
        <Reveal className="w-full">
          <div className="mx-auto grid max-w-[740px] grid-cols-2 justify-items-center gap-4 sm:flex sm:items-center sm:justify-center sm:gap-0 sm:pb-[44px]">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`flex h-[156px] w-[156px] flex-col items-center justify-center rounded-full border border-white/10 bg-white/5 p-5 text-center backdrop-blur-[6px] transition duration-300 hover:border-[#ADFFFF]/40 hover:bg-white/[0.08] sm:h-[187px] sm:w-[187px] ${
                  idx > 0 ? "sm:-ml-[16px]" : ""
                } ${stat.offset ? "sm:translate-y-[44px]" : "sm:translate-y-0"}`}
              >
                <p className="font-[family-name:var(--font-unbounded)] text-[28px] leading-[34px] font-normal tracking-[-1.4px] text-white sm:text-[34px] sm:leading-[40px] sm:tracking-[-1.8px]">
                  {stat.value}
                </p>
                <p className="mt-1 text-[13px] leading-[18px] font-normal text-white/75 sm:text-[14px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Crisp Problem -> Solution Header */}
        <SectionHeading
          eyebrow="Problem & Lösung"
          title="Stark am Stuhl – aber online verliert Ihr Salon Kunden."
          subline="Wer heute einen Salon sucht, entscheidet in Sekunden am Handy. Wir schließen diese Lücke."
          align="center"
        />

        {/* 4 Concise Problem -> Solution Cards */}
        <div className="grid w-full max-w-[1360px] grid-cols-1 gap-[12px] md:grid-cols-2">
          {PAIN_SOLUTION_CARDS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.id} delayMs={idx * 60}>
                <article className="flex h-full flex-col justify-between gap-5 rounded-[22px] border border-white/10 bg-[#0D0D0D]/65 p-5 backdrop-blur-[10px] transition duration-300 hover:border-[#ADFFFF]/30 sm:p-6">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-[52px] w-[52px] items-center justify-center rounded-[16px] bg-white/5 text-[#ADFFFF]">
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </div>
                      <span className="rounded-[39px] bg-white/10 px-3 py-1 text-[11px] font-bold tracking-[0.04em] text-[#ADFFFF] uppercase">
                        {item.badge}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-unbounded)] text-[18px] leading-[25px] font-normal tracking-[-0.2px] text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-[23px] text-white/65">
                        {item.problem}
                      </p>
                    </div>
                  </div>
                  <p className="border-t border-white/10 pt-3.5 text-[14px] leading-[20px] font-medium text-[#ADFFFF]">
                    {item.solution}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Crisp Trust Pills (no academic source note) */}
        <div className="flex w-full max-w-[1360px] flex-wrap items-center justify-center gap-[10px]">
          {TRUST_PILLS.map((bullet) => (
            <div
              key={bullet}
              className="inline-flex items-center gap-2 rounded-[20px] border border-white/[0.06] bg-white/10 px-4 py-2.5 text-[13px] leading-[20px] text-white backdrop-blur-[5px] sm:px-5 sm:text-[14px]"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#ADFFFF]" />
              <span>{bullet}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
