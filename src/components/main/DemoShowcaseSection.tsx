import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import {
  DEMO_HERO_SLOT_BY_ID,
  DemoShowcaseCard,
  mainSiteCopy,
} from "@/data/content";
import { getMediaSlot } from "@/lib/media";
import { Reveal } from "./Reveal";
import { AccentPillButton, SectionHeading } from "./UiPrimitives";

function DemoProjectCard({
  demo,
  index,
}: {
  demo: DemoShowcaseCard;
  index: number;
}) {
  const slot = getMediaSlot(DEMO_HERO_SLOT_BY_ID[demo.id]);
  const num = String(index + 1).padStart(2, "0");

  return (
    <Reveal delayMs={index * 70}>
      <article className="group flex flex-col gap-[10px]">
        {/* Large Rounded Image Container (matches 81ed1df Project Slide 665x665 r:30px + grayscale->color hover) */}
        <Link
          href={`/demos/${demo.id}`}
          className="relative block aspect-[16/10] w-full overflow-hidden rounded-[26px] bg-[#141414] sm:aspect-[16/12] lg:rounded-[30px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slot.src || `/images/d${index + 1}-hero.jpg`}
            alt={slot.alt}
            loading="lazy"
            className="h-full w-full object-cover grayscale-[0.55] brightness-90 transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0 group-hover:brightness-100"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/75 via-transparent to-transparent"
          />
          <div className="absolute top-5 left-5 flex items-center gap-2">
            <span className="rounded-[39px] bg-[#0A0A0A]/80 px-3 py-1 text-[11px] font-bold tracking-[0.06em] text-[#ADFFFF] uppercase backdrop-blur-md">
              Designvorschau {num}
            </span>
            <span className="rounded-[39px] bg-white/15 px-3 py-1 text-[11px] font-bold tracking-[0.04em] text-white uppercase backdrop-blur-md">
              {demo.templateBase}
            </span>
          </div>
          <div className="absolute right-5 bottom-5 flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#ADFFFF] text-[#0A0A0A] shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-45">
            <ArrowUpRight className="h-5 w-5" strokeWidth={2.2} />
          </div>
        </Link>

        {/* Glass Content Box (matches 81ed1df rgba(255,255,255,0.05) r:30px p:20px) */}
        <div className="flex flex-col justify-between gap-6 rounded-[30px] border border-white/[0.06] bg-white/5 p-5 transition-colors duration-300 group-hover:border-[#ADFFFF]/30 sm:p-6">
          <div className="flex flex-col gap-2.5">
            <span className="w-fit rounded-[39px] bg-white/10 px-3 py-[3px] text-[11px] leading-[22px] font-bold tracking-[0.04em] text-[#ADFFFF] uppercase">
              {demo.style}
            </span>
            <h3 className="font-[family-name:var(--font-unbounded)] text-[20px] leading-[26px] font-normal tracking-[-0.1px] text-white">
              {demo.demoBrandName}
            </h3>
            <p className="text-[15px] leading-[24px] font-normal text-white/75">
              {demo.shortDescription}
            </p>
          </div>

          {/* 2-Column Details Row */}
          <div className="grid grid-cols-1 gap-4 border-t border-white/10 pt-4 sm:grid-cols-2">
            <div>
              <p className="text-[11px] leading-[18px] font-bold tracking-[0.06em] text-white/45 uppercase">
                Ideal für
              </p>
              <p className="mt-1 text-[13px] leading-[20px] text-white/85">
                {demo.targetSalon}
              </p>
            </div>
            <div>
              <p className="text-[11px] leading-[18px] font-bold tracking-[0.06em] text-white/45 uppercase">
                Highlights
              </p>
              <ul className="mt-1 space-y-1">
                {demo.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-1.5 text-[13px] leading-[19px] text-white/80"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ADFFFF]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={`/demos/${demo.id}`}
              className="inline-flex h-[42px] items-center gap-2 rounded-[30px] bg-[#ADFFFF] px-5 font-[family-name:var(--font-unbounded)] text-[11px] font-normal tracking-[-0.1px] text-[#0A0A0A] uppercase transition hover:bg-[#c9ffff]"
            >
              <span>{mainSiteCopy.demoShowcase.cardCta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href={`/?vorlage=${encodeURIComponent(demo.demoBrandName)}#kontakt`}
              prefetch={false}
              className="inline-flex h-[42px] items-center rounded-[30px] border border-white/15 bg-white/5 px-5 font-[family-name:var(--font-unbounded)] text-[11px] font-normal tracking-[-0.1px] text-white uppercase transition hover:border-[#ADFFFF]/60 hover:text-[#ADFFFF]"
            >
              {mainSiteCopy.demoShowcase.selectCta}
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function DemoShowcaseSection() {
  const { demoShowcase } = mainSiteCopy;
  // Staggered 2-column distribution (3 left, 2 right with 150px top offset just like 81ed1df!)
  const leftDemos = [
    { demo: demoShowcase.demos[0], idx: 0 },
    { demo: demoShowcase.demos[2], idx: 2 },
    { demo: demoShowcase.demos[4], idx: 4 },
  ].filter((x) => Boolean(x.demo));

  const rightDemos = [
    { demo: demoShowcase.demos[1], idx: 1 },
    { demo: demoShowcase.demos[3], idx: 3 },
  ].filter((x) => Boolean(x.demo));

  return (
    <section
      id="demos"
      className="mx-auto max-w-[1440px] px-5 py-[50px] lg:px-10 lg:pt-[100px] lg:pb-[140px]"
    >
      <div className="flex flex-col items-center gap-[50px] lg:gap-[60px]">
        <SectionHeading
          eyebrow={demoShowcase.eyebrow}
          title={demoShowcase.headline}
          subline={demoShowcase.subline}
          align="center"
        />

        {/* Staggered 2-Column Projects Grid (matches 81ed1df 665px / 665px gap:30px + right pt:150px) */}
        <div className="grid w-full max-w-[1360px] grid-cols-1 items-start gap-[30px] lg:grid-cols-2">
          <div className="flex flex-col gap-[40px]">
            {leftDemos.map(({ demo, idx }) => (
              <DemoProjectCard key={demo.id} demo={demo} index={idx} />
            ))}
          </div>

          <div className="flex flex-col gap-[40px] lg:pt-[150px]">
            {rightDemos.map(({ demo, idx }) => (
              <DemoProjectCard key={demo.id} demo={demo} index={idx} />
            ))}

            {/* Clean editorial balance card in right column under Demo 4 */}
            <Reveal delayMs={220}>
              <div className="flex flex-col justify-between gap-6 rounded-[30px] border border-[#ADFFFF]/25 bg-gradient-to-br from-[#ADFFFF]/15 via-white/5 to-white/[0.02] p-7 sm:p-8">
                <div className="space-y-3">
                  <span className="inline-flex rounded-[39px] bg-[#ADFFFF] px-3 py-1 text-[11px] font-bold tracking-[0.04em] text-[#0A0A0A] uppercase">
                    100 % auf Ihren Salon angepasst
                  </span>
                  <h3 className="font-[family-name:var(--font-unbounded)] text-[22px] leading-[28px] font-normal tracking-[-0.5px] text-white">
                    Noch unsicher, welche Stilrichtung passt?
                  </h3>
                  <p className="text-[15px] leading-[24px] text-white/75">
                    {demoShowcase.disclaimer}
                  </p>
                </div>
                <div>
                  <AccentPillButton
                    href="#kontakt"
                    label="Kurze Stil-Empfehlung anfragen"
                    size="sm"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <AccentPillButton href="#kontakt" label="Wunsch-Vorlage unverbindlich anfragen" />
      </div>
    </section>
  );
}
