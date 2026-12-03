"use client";

import type React from "react";
import Link from "next/link";
import "./shiny-button.css";

interface ShinyButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
}

export function ShinyButton({
  children,
  href,
  onClick,
  className = "",
  type = "button",
}: ShinyButtonProps) {
  const classes = `shiny-cta ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        <span>{children}</span>
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      <span>{children}</span>
    </button>
  );
}
