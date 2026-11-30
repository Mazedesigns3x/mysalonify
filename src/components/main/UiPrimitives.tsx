import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SectionPillBadge({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-[39px] bg-white/10 px-3 py-[3px] text-[11px] leading-[22px] font-bold tracking-[0.04em] text-[#ADFFFF] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subline,
  align = "center",
  className = "",
}: {
  eyebrow: string;
  title: string;
  subline?: string;
  align?: "center" | "left";
  className?: string;
}) {
  if (align === "left") {
    return (
      <div className={`flex flex-col gap-4 ${className}`}>
        <div className="flex flex-col items-start gap-3 lg:flex-row lg:items-center lg:gap-6">
          <SectionPillBadge className="shrink-0">{eyebrow}</SectionPillBadge>
          <h2 className="font-[family-name:var(--font-unbounded)] text-[28px] leading-[30.8px] font-normal tracking-[-1.8px] text-white lg:text-[40px] lg:leading-[44px] lg:tracking-[-1.8px]">
            {title}
          </h2>
        </div>
        {subline && (
          <p className="max-w-[640px] text-[15px] leading-[23px] font-normal text-white/65 lg:text-[16px] lg:leading-[24px]">
            {subline}
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      className={`mx-auto flex max-w-[780px] flex-col items-center gap-[10px] text-center ${className}`}
    >
      <SectionPillBadge>{eyebrow}</SectionPillBadge>
      <h2 className="font-[family-name:var(--font-unbounded)] text-[28px] leading-[30.8px] font-normal tracking-[-1.8px] text-white lg:text-[40px] lg:leading-[44px] lg:tracking-[-1.8px]">
        {title}
      </h2>
      {subline && (
        <p className="mt-1 max-w-[640px] text-[15px] leading-[23px] font-normal text-white/65 lg:text-[16px] lg:leading-[24px]">
          {subline}
        </p>
      )}
    </div>
  );
}

export function AccentPillButton({
  href,
  label,
  size = "md",
  fullWidth = false,
  className = "",
}: {
  href: string;
  label: string;
  size?: "md" | "sm";
  fullWidth?: boolean;
  className?: string;
}) {
  const isSmall = size === "sm";
  const heightClass = isSmall ? "h-[42px]" : "h-[50px]";
  const iconSizeClass = isSmall ? "h-[42px] w-[42px]" : "h-[50px] w-[50px]";
  const disablePrefetch = href.includes("?") || href.startsWith("#");

  return (
    <Link
      href={href}
      prefetch={disablePrefetch ? false : undefined}
      className={`group inline-flex items-center rounded-[30px] transition-all duration-300 ${
        fullWidth ? "w-full" : ""
      } ${className}`}
    >
      <span
        className={`flex ${heightClass} ${
          fullWidth ? "flex-1" : ""
        } items-center justify-center rounded-[30px] bg-[#ADFFFF] px-5 sm:px-[30px] font-[family-name:var(--font-unbounded)] text-[11px] sm:text-[12px] leading-[24px] font-normal tracking-[-0.1px] text-[#0A0A0A] uppercase transition-colors duration-300 group-hover:bg-[#c9ffff]`}
      >
        {label}
      </span>
      <span
        className={`flex ${iconSizeClass} shrink-0 items-center justify-center rounded-full bg-[#ADFFFF] text-[#0A0A0A] transition-all duration-300 group-hover:ml-1.5 group-hover:bg-[#c9ffff]`}
      >
        <ArrowUpRight
          className="h-[18px] w-[18px] transition-transform duration-300 group-hover:rotate-45"
          strokeWidth={2.2}
        />
      </span>
    </Link>
  );
}
