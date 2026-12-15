"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { BrandGround } from "@/components/ui/BrandGround";
import { HeroGrid } from "@/components/effects/HeroGrid";
import { FloatingScribbles } from "@/components/effects/FloatingScribbles";
import { HandDrawnScribbles } from "@/components/effects/HandDrawnScribbles";
import { PlatformsSection } from "@/components/ui/PlatformsSection";
import "./originals.css";
import { LIBRARY, posterAlt, type Title } from "@/lib/films";

// LIBRARY DATA: lib/films.ts (shared with the SEO data)

const FORMATS = ["All", "Micro-series", "Short films", "Feature films", "Founder stories"] as const;

// ============================================
// PIECES
// ============================================

function Pills<T extends string>({ label, options, value, onChange }: { label: string; options: readonly T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="or-filter" role="group" aria-label={label}>
      <span className="or-filter-label">{label}</span>
      <div className="or-pills">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            className="or-pill"
            aria-pressed={value === o}
            onClick={() => onChange(o)}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

// intro: the cards on the page as it first loads. Their entrance is the same rise in CSS (fx-in) and framer starts them
// already visible, so the posters (the page's largest element) paint at once instead of waiting for the scripts; cards
// that appear after a filter click keep framer's entrance (11 Dec 2026 speed pass). first: the top poster loads first.
const CARD_IN = { "--fx-y": "16px", "--fx-dur": ".35s", "--fx-ease": "cubic-bezier(.23,1,.32,1)" } as React.CSSProperties;

function TitleCard({ t, intro, first }: { t: Title; intro: boolean; first: boolean }) {
  return (
    <motion.article
      layout
      initial={intro ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
      className={intro ? "or-card fx-in" : "or-card"}
      style={intro ? CARD_IN : undefined}
    >
      <div className="or-poster">
        {t.remote ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={t.poster} alt={posterAlt(t)} loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : undefined} decoding="async" />
        ) : (
          <Image src={t.poster} alt={posterAlt(t)} fill sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 360px" loading={first ? "eager" : undefined} fetchPriority={first ? "high" : undefined} />
        )}
      </div>
      <div className="or-body">
        {/* h2: the library sits straight under the page h1, so its titles are the next heading level (was h3, which skipped one); .or-title sets the look, so nothing changes on screen */}
        <h2 className="or-title">{t.title}</h2>
        <p className="or-meta">
          {t.language} · {t.format === "Short films" ? "Short film" : t.format === "Founder stories" ? "Founder story" : t.format}
          {t.meta ? <> · {t.meta}</> : null}
        </p>
        <a className="or-watch" href={t.href} target="_blank" rel="noopener noreferrer">
          <Play size={14} fill="currentColor" aria-hidden />
          Watch
        </a>
      </div>
    </motion.article>
  );
}

// ============================================
// PAGE
// ============================================

export default function OriginalsPage() {
  const [format, setFormat] = useState<(typeof FORMATS)[number]>("All");
  // false until the visitor picks a filter: until then the cards are the ones the page loaded with
  const [filtered, setFiltered] = useState(false);

  const shown = useMemo(
    () => LIBRARY.filter((t) => format === "All" || t.format === format),
    [format]
  );

  return (
    <div className="min-h-screen">
      {/* ===== Banner 1: Hero ===== */}
      <section className="relative flex items-center justify-center pt-32 pb-14 md:pt-36 md:pb-16 overflow-hidden">
        <BrandGround className="z-0" />
        <HeroGrid className="opacity-40 z-10" />
        <div className="bg-noise opacity-10 z-10" />
        <div className="hidden md:contents">
          <FloatingScribbles className="top-16" />
        </div>
        <div className="cm-decor absolute inset-0 pointer-events-none overflow-hidden z-10 hidden md:block">
          <div className="absolute top-24 right-1/4 text-purple-400/30 text-4xl">✦</div>
          <div className="absolute top-44 left-1/3 text-purple-300/30 text-2xl">★</div>
          <div className="absolute bottom-1/3 right-1/3 text-purple-200/40 text-3xl">✧</div>
        </div>

        <div className="relative z-20 max-w-4xl mx-auto px-6 text-center">
          <h1 className="cm-in text-4xl! md:text-5xl! lg:text-6xl! leading-[1.15]! tracking-tight mb-0! font-serif text-white! font-bold">
            Our Originals
          </h1>
          {/* one plain line saying what the library is (14 Dec 2026 SEO copy pass), styled like the Contact hero line */}
          <p className="cm-in cm-in--2 au-hero-sub">
            Tamil and Malayalam short films, micro-series and founder stories by Caimue, released on Ennitto, Ennamo and TeqDots.
          </p>
        </div>
      </section>

      {/* ===== Banner 2: The library ===== */}
      <section className="relative py-14 md:py-20 overflow-hidden bg-white">
        <div className="or-grid-lines" aria-hidden />
        <HandDrawnScribbles />
        <div className="container relative z-10">
          <div className="or-filters">
            <Pills label="Format" options={FORMATS} value={format} onChange={(v) => { setFiltered(true); setFormat(v); }} />
          </div>

          {shown.length > 0 ? (
            <motion.div layout className="or-library">
              {shown.map((t, i) => (
                <TitleCard key={t.title} t={t} intro={!filtered} first={!filtered && i === 0} />
              ))}
            </motion.div>
          ) : (
            <p className="or-empty">Coming soon.</p>
          )}
        </div>
      </section>

      {/* ===== Banner 3: Coming up ===== */}
      <section className="relative py-14 md:py-20 overflow-hidden" style={{ background: "#F1E6FF" }}>
        <div className="or-grid-lines" aria-hidden />
        <div className="container relative z-10">
          <div className="fx-view text-center mb-10">
            <h2 className="cm-rise cm-h2 font-serif mb-4">
              On The <span className="text-[#5B299D]">Slate</span>
            </h2>
            <p className="text-[#4A3F5C] text-lg mx-auto max-w-xl [text-wrap:balance]">
              What we are writing, shooting and editing right now.
            </p>
          </div>

          <div className="or-slate">
            {[
              { title: "Mirror", line: "Malayalam short film", tone: "cm-disc--purple" },
              { title: "Untitled Feature", line: "Malayalam feature film", note: "In development.", tone: "cm-disc--pink" },
            ].map((s, i) => (
              <div
                key={s.title}
                className={`fx-view or-slate-card cm-disc ${s.tone} [--ds:180px]`}
                style={{ "--fx-y": "24px", "--fx-dur": ".55s", "--fx-delay": `${i * 0.08}s` } as React.CSSProperties}
              >
                <h3 className="font-serif text-2xl md:text-[1.75rem] font-bold leading-tight">{s.title}</h3>
                <p className="mt-2 text-base font-medium">{s.line}</p>
                {s.note ? <p className="mt-1 text-base">{s.note}</p> : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Banner 4: Our channels ===== */}
      <PlatformsSection />

      {/* ===== Banner 5: Close ===== */}
      <section className="relative py-16 md:py-20 overflow-hidden" style={{ background: "#FFFFFF" }}>
        <div className="or-grid-lines" aria-hidden />
        <div className="fx-view container relative z-10 text-center">
          <h2 className="cm-rise cm-h2 font-serif mb-8">
            Have A Story We <span className="text-[#5B299D]">Should Make?</span>
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/for-artists" className="btn-primary">For Artists</Link>
            <Link href="/for-brands" className="or-btn-ghost">For Brands</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
