"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";

interface ReviewNote {
  id: string;
  route: string;
  section: string;
  selector: string;
  tag: string;
  textPreview: string;
  imageSrc?: string;
  note: string;
  createdAt: string;
}

interface TargetInfo {
  rect: { top: number; left: number; width: number; height: number };
  section: string;
  selector: string;
  tag: string;
  label: string;
  textPreview: string;
  imageSrc?: string;
}

interface PinPosition {
  id: string;
  index: number;
  top: number;
  left: number;
  note: ReviewNote;
}

const TAG_LABELS: Record<string, string> = {
  h1: "Hauptüberschrift",
  h2: "Überschrift",
  h3: "Zwischenüberschrift",
  h4: "Überschrift",
  p: "Text",
  a: "Link / Button",
  button: "Button",
  img: "Bild",
  svg: "Icon",
  section: "Bereich",
  header: "Navigation",
  nav: "Navigation",
  footer: "Footer",
  input: "Eingabefeld",
  textarea: "Textfeld",
  li: "Listenpunkt",
  article: "Karte",
};

function isOverlayElement(el: Element | null): boolean {
  return Boolean(el?.closest("[data-dev-review-ui='true']"));
}

function getSectionLabel(el: Element): string {
  const landmark = el.closest("section, header, footer, main");
  if (!landmark) return "Seite";
  if (landmark.tagName.toLowerCase() === "header") return "Navigation";
  if (landmark.tagName.toLowerCase() === "footer") return "Footer";
  const id = landmark.getAttribute("id");
  const heading = landmark.querySelector("h1, h2");
  const headingText = heading?.textContent?.replace(/\s+/g, " ").trim() ?? "";
  if (headingText) {
    return headingText.length > 36 ? `${headingText.slice(0, 36)}…` : headingText;
  }
  if (id) return `#${id}`;
  return "Bereich";
}

function buildSelector(el: Element): string {
  if (el.id) return `#${CSS.escape(el.id)}`;
  const parts: string[] = [];
  let current: Element | null = el;
  let depth = 0;
  while (
    current &&
    current.nodeType === 1 &&
    current.tagName.toLowerCase() !== "body" &&
    depth < 6
  ) {
    const tag = current.tagName.toLowerCase();
    if (current.id) {
      parts.unshift(`#${CSS.escape(current.id)}`);
      break;
    }
    const parent: Element | null = current.parentElement;
    if (!parent) {
      parts.unshift(tag);
      break;
    }
    const sameTagSiblings = Array.from(parent.children).filter(
      (child) => child.tagName === current?.tagName
    );
    if (sameTagSiblings.length > 1) {
      const idx = sameTagSiblings.indexOf(current) + 1;
      parts.unshift(`${tag}:nth-of-type(${idx})`);
    } else {
      parts.unshift(tag);
    }
    current = parent;
    depth += 1;
  }
  return parts.join(" > ");
}

function describeElement(el: Element): TargetInfo {
  const rect = el.getBoundingClientRect();
  const tag = el.tagName.toLowerCase();
  const section = getSectionLabel(el);
  const tagLabel = TAG_LABELS[tag] ?? "Element";
  const imgEl = tag === "img" ? (el as HTMLImageElement) : el.querySelector("img");
  const imageSrc = imgEl?.getAttribute("src") ?? undefined;
  const rawText = (el.textContent ?? "").replace(/\s+/g, " ").trim();
  const textPreview = rawText.length > 90 ? `${rawText.slice(0, 90)}…` : rawText;

  return {
    rect: {
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
    },
    section,
    selector: buildSelector(el),
    tag,
    label: `${section} · ${tagLabel}`,
    textPreview,
    imageSrc,
  };
}

export function DevReviewOverlay() {
  const pathname = usePathname() || "/";
  const [active, setActive] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notes, setNotes] = useState<ReviewNote[]>([]);
  const [hoverInfo, setHoverInfo] = useState<TargetInfo | null>(null);
  const [selected, setSelected] = useState<TargetInfo | null>(null);
  const [draft, setDraft] = useState("");
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const [pins, setPins] = useState<PinPosition[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/dev-review", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { notes?: ReviewNote[] } | null) => {
        if (!cancelled && data && Array.isArray(data.notes)) {
          setNotes(data.notes);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  const routeNotes = useMemo(
    () => notes.filter((n) => n.route === pathname),
    [notes, pathname]
  );

  const recomputePins = useCallback(() => {
    const nextPins: PinPosition[] = [];
    routeNotes.forEach((note, idx) => {
      if (!note.selector) return;
      try {
        const el = document.querySelector(note.selector);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) return;
        nextPins.push({
          id: note.id,
          index: idx + 1,
          top: rect.top + window.scrollY,
          left: rect.left + window.scrollX,
          note,
        });
      } catch {
        // invalid selector
      }
    });
    setPins(nextPins);
  }, [routeNotes]);

  useEffect(() => {
    const raf = window.requestAnimationFrame(recomputePins);
    const onResize = () => recomputePins();
    window.addEventListener("resize", onResize);
    const timer = window.setTimeout(recomputePins, 350);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.clearTimeout(timer);
    };
  }, [recomputePins, pathname]);

  useEffect(() => {
    if (!active) return;

    const handleMouseMove = (event: MouseEvent) => {
      if (selected) return;
      const target = document.elementFromPoint(event.clientX, event.clientY);
      if (
        !target ||
        isOverlayElement(target) ||
        target === document.body ||
        target === document.documentElement
      ) {
        setHoverInfo(null);
        return;
      }
      setHoverInfo(describeElement(target));
    };

    const handleClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (!target || isOverlayElement(target)) return;
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      const info = describeElement(target);
      setSelected(info);
      setHoverInfo(null);
      setDraft("");
      window.setTimeout(() => textareaRef.current?.focus(), 20);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null);
        setDraft("");
      }
    };

    document.addEventListener("mousemove", handleMouseMove, true);
    document.addEventListener("click", handleClick, true);
    document.addEventListener("keydown", handleKeyDown, true);
    return () => {
      document.removeEventListener("mousemove", handleMouseMove, true);
      document.removeEventListener("click", handleClick, true);
      document.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [active, selected]);

  const handleSave = async () => {
    if (!selected || !draft.trim() || saving) return;
    setSaving(true);
    try {
      const res = await fetch("/api/dev-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          route: pathname,
          section: selected.section,
          selector: selected.selector,
          tag: selected.tag,
          textPreview: selected.textPreview,
          imageSrc: selected.imageSrc,
          note: draft.trim(),
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { notes?: ReviewNote[] };
        if (Array.isArray(data.notes)) {
          setNotes(data.notes);
        }
        setSelected(null);
        setDraft("");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/dev-review?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      const data = (await res.json()) as { notes?: ReviewNote[] };
      setNotes(Array.isArray(data.notes) ? data.notes : []);
    }
  };

  const handleClearAll = async () => {
    const res = await fetch("/api/dev-review?all=1", { method: "DELETE" });
    if (res.ok) {
      setNotes([]);
    }
  };

  const handleCopyAll = async () => {
    const text = notes
      .map(
        (item, idx) =>
          `${idx + 1}. [${item.route} · ${item.section}] ${item.note}${
            item.textPreview ? ` (Element: "${item.textPreview.slice(0, 60)}")` : ""
          }`
      )
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const popoverStyle = useMemo(() => {
    if (!selected || typeof window === "undefined") return {};
    const width = 340;
    const estimatedHeight = 230;
    const rawLeft = selected.rect.left;
    const left = Math.max(12, Math.min(rawLeft, window.innerWidth - width - 12));
    const preferBelow = selected.rect.top + selected.rect.height + 12;
    const top =
      preferBelow + estimatedHeight < window.innerHeight
        ? preferBelow
        : Math.max(12, selected.rect.top - estimatedHeight - 12);
    return { top, left, width };
  }, [selected]);

  return (
    <>
      {active && hoverInfo && !selected && (
        <div
          data-dev-review-ui="true"
          className="pointer-events-none fixed z-[99990] rounded-lg border-2 border-[#ADFFFF] bg-[#ADFFFF]/10 transition-all duration-75"
          style={{
            top: hoverInfo.rect.top,
            left: hoverInfo.rect.left,
            width: hoverInfo.rect.width,
            height: hoverInfo.rect.height,
          }}
        >
          <div className="absolute -top-7 left-0 max-w-[320px] truncate rounded-md bg-[#0A0A0A] px-2.5 py-1 text-[11px] font-semibold text-[#ADFFFF] shadow-lg ring-1 ring-[#ADFFFF]/60">
            {hoverInfo.label}
          </div>
        </div>
      )}

      {selected && (
        <div
          data-dev-review-ui="true"
          className="pointer-events-none fixed z-[99991] rounded-lg border-2 border-[#ADFFFF] bg-[#ADFFFF]/15 shadow-[0_0_0_9999px_rgba(0,0,0,0.28)]"
          style={{
            top: selected.rect.top,
            left: selected.rect.left,
            width: selected.rect.width,
            height: selected.rect.height,
          }}
        />
      )}

      {pins.map((pin) => (
        <button
          key={pin.id}
          type="button"
          data-dev-review-ui="true"
          title={`${pin.note.section}: ${pin.note.note}`}
          onClick={() => setDrawerOpen(true)}
          className="absolute z-[99985] flex h-7 w-7 -translate-x-2 -translate-y-2 items-center justify-center rounded-full bg-[#ADFFFF] text-xs font-extrabold text-[#0A0A0A] shadow-lg ring-2 ring-[#0A0A0A] transition hover:scale-110"
          style={{ top: pin.top, left: pin.left }}
        >
          {pin.index}
        </button>
      ))}

      {selected && (
        <div
          data-dev-review-ui="true"
          className="fixed z-[99995] rounded-2xl border border-[#ADFFFF]/50 bg-[#111315] p-4 text-white shadow-2xl"
          style={popoverStyle}
        >
          <div className="mb-2 flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#ADFFFF]">
                {selected.label}
              </p>
              {selected.textPreview && (
                <p className="mt-0.5 line-clamp-1 text-xs text-white/60">
                  „{selected.textPreview}“
                </p>
              )}
              {selected.imageSrc && (
                <p className="mt-0.5 truncate text-[11px] text-white/50">
                  Bild: {selected.imageSrc}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="rounded-md px-1.5 py-0.5 text-xs text-white/60 hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>
          </div>

          <textarea
            ref={textareaRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSave();
              }
            }}
            rows={3}
            placeholder="Was soll hier anders werden? (Enter zum Speichern)"
            className="w-full resize-none rounded-xl border border-white/15 bg-[#0A0A0A] px-3 py-2 text-sm text-white placeholder:text-white/40 focus:border-[#ADFFFF] focus:outline-none"
          />

          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="text-[11px] text-white/45">
              Wird direkt für mich gespeichert
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-white/80 hover:bg-white/10"
              >
                Abbrechen
              </button>
              <button
                type="button"
                disabled={saving || !draft.trim()}
                onClick={handleSave}
                className="rounded-lg bg-[#ADFFFF] px-3.5 py-1.5 text-xs font-bold text-[#0A0A0A] transition hover:brightness-110 disabled:opacity-40"
              >
                {saving ? "Speichert…" : "Speichern"}
              </button>
            </div>
          </div>
        </div>
      )}

      {drawerOpen && (
        <div
          data-dev-review-ui="true"
          className="fixed bottom-20 right-5 z-[99994] flex max-h-[65vh] w-[360px] flex-col rounded-2xl border border-white/15 bg-[#111315]/95 text-white shadow-2xl backdrop-blur"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div>
              <p className="text-sm font-bold text-white">
                Gespeicherte Punkte ({notes.length})
              </p>
              <p className="text-[11px] text-white/55">
                Schreib im Chat einfach „mach die Punkte“
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="rounded-md px-2 py-1 text-xs text-white/60 hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-2 overflow-y-auto p-3">
            {notes.length === 0 ? (
              <p className="py-6 text-center text-xs text-white/50">
                Noch keine Punkte markiert. Klick einfach auf ein Element auf der Seite.
              </p>
            ) : (
              notes.map((item, idx) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-white/10 bg-[#0A0A0A] p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-bold text-[#ADFFFF]">
                      #{idx + 1} · {item.route} · {item.section}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="text-[11px] text-white/45 hover:text-red-400"
                    >
                      Löschen
                    </button>
                  </div>
                  <p className="mt-1 text-sm text-white">{item.note}</p>
                  {item.textPreview && (
                    <p className="mt-1 truncate text-[11px] text-white/45">
                      Element: „{item.textPreview}“
                    </p>
                  )}
                </div>
              ))
            )}
          </div>

          {notes.length > 0 && (
            <div className="flex items-center justify-between gap-2 border-t border-white/10 px-3 py-2.5">
              <button
                type="button"
                onClick={handleClearAll}
                className="rounded-lg px-2.5 py-1.5 text-xs text-white/55 hover:bg-white/10 hover:text-red-300"
              >
                Alle leeren
              </button>
              <button
                type="button"
                onClick={handleCopyAll}
                className="rounded-lg bg-[#ADFFFF] px-3 py-1.5 text-xs font-bold text-[#0A0A0A] hover:brightness-110"
              >
                {copied ? "Kopiert ✓" : "Liste kopieren"}
              </button>
            </div>
          )}
        </div>
      )}

      <div
        data-dev-review-ui="true"
        className="fixed bottom-4 right-4 z-[99994] flex items-center gap-2 rounded-full border border-[#ADFFFF]/40 bg-[#0A0A0A]/95 px-3 py-2 text-xs text-white shadow-2xl backdrop-blur"
      >
        <button
          type="button"
          onClick={() => {
            setActive((prev) => !prev);
            setSelected(null);
            setHoverInfo(null);
          }}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 font-bold transition ${
            active
              ? "bg-[#ADFFFF] text-[#0A0A0A]"
              : "bg-white/10 text-white/80 hover:bg-white/20"
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              active ? "bg-[#0A0A0A]" : "bg-white/40"
            }`}
          />
          {active ? "Klick-Modus: AN" : "Klick-Modus: AUS"}
        </button>

        <button
          type="button"
          onClick={() => setDrawerOpen((prev) => !prev)}
          className="rounded-full bg-white/10 px-3 py-1.5 font-semibold text-white hover:bg-white/20"
        >
          Punkte ({notes.length})
        </button>
      </div>
    </>
  );
}
