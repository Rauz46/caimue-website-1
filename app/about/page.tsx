"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { BrandGround } from "@/components/ui/BrandGround";
import { HeroGrid } from "@/components/effects/HeroGrid";
import { FloatingScribbles } from "@/components/effects/FloatingScribbles";
import { CrewGrid } from "@/components/about/CrewGrid";
import { OfficeCards } from "@/components/contact/OfficeCards";
import { Beliefs } from "@/components/about/Beliefs";
import { allTeam } from "@/lib/crew";

// ============================================
// DATA ARRAYS
// ============================================

// the crew list: lib/crew.ts (shared with the About structured data)

const clients = [
  { name: "Hael", src: "/logos/loglos/hael.png" },
  { name: "Prodeify", src: "/logos/loglos/Prodeify-logo-final-768x280-1.png" },
  { name: "Piqual", src: "/logos/loglos/piqual.png" },
  { name: "Aventei", src: "/logos/loglos/aventei.png" },
  { name: "Talentou", src: "/logos/loglos/cropped-Talentou-3.png" },
  { name: "Nuivio", src: "/logos/loglos/Nuivio.png" },
];

const beliefs = [
  { title: "Story First",       line: "Format, platform and budget come second. If the story is weak, nothing else matters.", rotation: "-rotate-[3deg]", tape: "#C4B5FD" },
  { title: "Rooted In Language", line: "Tamil and Malayalam stories, written from inside the culture, in the language they are lived in.",                                                 rotation: "rotate-[2deg]",  tape: "#FBCFE8" },
  { title: "New Talent",        line: "We would rather discover a new artist and give them the screen than rent a famous face.",                                            rotation: "-rotate-[2deg]", tape: "#FDE68A" },
  { title: "Lean And AI-First", line: "A small team working in fast cycles, so every rupee of the budget ends up on the screen.",                                                    rotation: "rotate-[3deg]",  tape: "#A5F3FC" },
];

const cultureCards = [
  { img: "/images/culture/craft.png",   caption: "Craft over noise",         sub: "every frame earns its place",  rotation: "-rotate-[6deg]", tape: "#C4B5FD" },
  { img: "/images/culture/ai-soul.png", caption: "AI with soul",             sub: "tech that serves the story",   rotation: "rotate-[4deg]",  tape: "#FBCFE8" },
  { img: "/images/culture/coffee.png",  caption: "Coffee-fueled chaos",      sub: "our best ideas start here",    rotation: "-rotate-[3deg]", tape: "#FDE68A" },
  { img: "/images/culture/remote.png",  caption: "Remote, everywhere",       sub: "three cities, one crew",       rotation: "rotate-[5deg]",  tape: "#A5F3FC" },
  { img: "/images/culture/laugh.png",   caption: "Work hard, laugh harder",  sub: "the blooper reel is sacred",   rotation: "-rotate-[4deg]", tape: "#BBF7D0" },
];

// ============================================
// MAIN PAGE COMPONENT
// ============================================

export default function AboutPage() {
  return (
    <div className="min-h-screen">

      {/* =================================================================
          SECTION 1,HERO
          ================================================================= */}
      <section className="relative flex items-center justify-center pt-32 pb-14 md:pt-36 md:pb-16 overflow-hidden">
        {/* Animated gradient background,same as homepage */}
        <BrandGround className="z-0" />

        {/* Subtle line grid overlay,same as homepage */}
        <HeroGrid className="opacity-40 z-10" />
        <div className="bg-noise opacity-10 z-10" />

        {/* Decorative scribbles,same as homepage — desktop only */}
        <div className="hidden md:contents">
          <FloatingScribbles className="top-16" />
        </div>

        {/* Decorative Stars — desktop only */}
        <div className="cm-decor absolute inset-0 pointer-events-none overflow-hidden z-10 hidden md:block">
          <div className="absolute top-24 right-1/4 text-purple-400/30 text-4xl">✦</div>
          <div className="absolute top-44 left-1/3 text-purple-300/30 text-2xl">★</div>
          <div className="absolute bottom-1/3 right-1/3 text-purple-200/40 text-3xl">✧</div>
          <div className="absolute bottom-1/4 left-1/2 text-purple-300/30 text-2xl">✦</div>
        </div>

        <div className="relative z-20 max-w-6xl mx-auto px-6 text-center">
          {/* Headline */}
          <motion.h1
            className="cm-in text-4xl! md:text-5xl! lg:text-6xl! leading-[1.15]! tracking-tight mb-0! font-serif [text-wrap:balance]"
          >
            <span className="text-white font-bold block">
              A Digital Entertainment Company
            </span>
            <span className="text-[#FFC4DD] font-bold block">
              For Tamil And Malayalam
            </span>
          </motion.h1>

        </div>
      </section>

      {/* =================================================================
          SECTION 3,OUR STORY & VALUES
          ================================================================= */}
      <section className="relative py-16 md:py-24 overflow-hidden" style={{ backgroundColor: "#F1E6FF" }}>
        {/* Checked grid texture */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: 0.06,
            backgroundImage:
              "linear-gradient(#4C1D95 1px, transparent 1px), linear-gradient(90deg, #4C1D95 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Floating handwritten doodles — desktop only */}
        <div className="cm-decor absolute inset-0 pointer-events-none overflow-hidden hidden md:block">
          <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 }}
            className="absolute top-12 left-[8%] text-purple-400/25 text-5xl font-handwriting -rotate-12"><img className="deco-img" loading="lazy" decoding="async" src="/deco/ideas-24.webp" alt="" aria-hidden="true" width={124} height={82} style={{ margin: -17 }} draggable={false} /></motion.span>
          <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.5 }}
            className="absolute top-20 right-[10%] text-pink-400/20 text-4xl font-handwriting rotate-6"><img className="deco-img" loading="lazy" decoding="async" src="/deco/create-25.webp" alt="" aria-hidden="true" width={140} height={66} style={{ margin: -13 }} draggable={false} /></motion.span>
          <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.7 }}
            className="absolute bottom-24 left-[12%] text-purple-500/20 text-3xl font-handwriting rotate-3"><img className="deco-img" loading="lazy" decoding="async" src="/deco/stories-26.webp" alt="" aria-hidden="true" width={121} height={58} style={{ margin: -11 }} draggable={false} /></motion.span>
          <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.9 }}
            className="absolute bottom-16 right-[8%] text-pink-400/20 text-4xl font-handwriting -rotate-6"><img className="deco-img" loading="lazy" decoding="async" src="/deco/play-27.webp" alt="" aria-hidden="true" width={110} height={66} style={{ margin: -13 }} draggable={false} /></motion.span>
          <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.6 }}
            className="absolute top-1/2 left-[3%] text-purple-300/15 text-6xl font-handwriting -rotate-90"><img className="deco-img" loading="lazy" decoding="async" src="/deco/ai-28.webp" alt="" aria-hidden="true" width={96} height={102} style={{ margin: -21 }} draggable={false} /></motion.span>
          <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.8 }}
            className="absolute top-1/3 right-[3%] text-purple-300/15 text-5xl font-handwriting rotate-90"><img className="deco-img" loading="lazy" decoding="async" src="/deco/film-29.webp" alt="" aria-hidden="true" width={94} height={82} style={{ margin: -17 }} draggable={false} /></motion.span>

          {/* Decorative circles */}
          <div className="absolute top-16 right-1/4 w-32 h-32 rounded-full border-2 border-dashed border-purple-300/15 animate-spin" style={{ animationDuration: "25s" }} />
          <div className="absolute bottom-20 left-[20%] w-20 h-20 rounded-full border border-pink-300/15 animate-spin" style={{ animationDuration: "18s", animationDirection: "reverse" }} />

          {/* Soft glow blobs */}
        </div>

        <div className="relative z-10 container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            {/* Left — Our Story */}
            {/* fx-view: the same fade-up in CSS, so this text (the page's largest) shows on the first paint instead of
                after the scripts load (11 Dec 2026 speed pass) */}
            <div className="fx-view text-center">
              <h2 className="cm-rise cm-h2 mb-5 font-serif text-center [text-wrap:balance]">
                It Started With{" "}
                <span className="text-[#5B299D]">
                  Short Films
                </span>
              </h2>
              <p className="text-[#4A3F5C] text-base md:text-lg leading-relaxed font-sans [text-wrap:pretty] max-w-[34em] mx-auto">
                Caimue began as Café Musings, a small group making short films and building channels from
                zero. With no ad spend, those films crossed 2 million organic views, and 25+ writers,
                directors and actors made their first work with us. Brands noticed and asked to be part of
                the stories. Today we make micro-series, short films and brand stories in Tamil and
                Malayalam, and we are building toward our first Malayalam feature film.
              </p>
            </div>

            {/* Right — Our Culture image (values built in) */}
            <div
              className="fx-view flex justify-center"
              style={{ "--fx-x": "30px", "--fx-y": "0px", "--fx-delay": ".15s" } as React.CSSProperties}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <Image
                src="/our story.png"
                alt="The Caimue crew on set — driven by passion, integrity, and performance"
                width={1108}
                height={854}
                sizes="(max-width: 768px) 88vw, 660px"
                className="w-full max-w-[660px] h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 4,TEAM
          ================================================================= */}
      <section className="cv-auto relative py-16 md:py-24 overflow-hidden" style={{ background: "white" }}>
        {/* Checked grid texture */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: 0.05,
            backgroundImage:
              "linear-gradient(#4C1D95 1px, transparent 1px), linear-gradient(90deg, #4C1D95 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Floating doodles — desktop only */}
        <div className="cm-decor absolute inset-0 pointer-events-none overflow-hidden hidden md:block">
          <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 }}
            className="absolute top-16 left-[6%] text-purple-300/20 text-5xl font-handwriting -rotate-12"><img className="deco-img" loading="lazy" decoding="async" src="/deco/team-30.webp" alt="" aria-hidden="true" width={124} height={82} style={{ margin: -17 }} draggable={false} /></motion.span>
          <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.5 }}
            className="absolute top-24 right-[8%] text-pink-300/20 text-4xl font-handwriting rotate-8"><img className="deco-img" loading="lazy" decoding="async" src="/deco/creators-31.webp" alt="" aria-hidden="true" width={166} height={66} style={{ margin: -13 }} draggable={false} /></motion.span>
          <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.7 }}
            className="absolute bottom-20 left-[10%] text-amber-300/20 text-3xl font-handwriting rotate-3"><img className="deco-img" loading="lazy" decoding="async" src="/deco/builders-32.webp" alt="" aria-hidden="true" width={131} height={58} style={{ margin: -11 }} draggable={false} /></motion.span>
          <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.9 }}
            className="absolute bottom-24 right-[6%] text-blue-300/20 text-4xl font-handwriting -rotate-6"><img className="deco-img" loading="lazy" decoding="async" src="/deco/dreamers-33.webp" alt="" aria-hidden="true" width={173} height={66} style={{ margin: -13 }} draggable={false} /></motion.span>

          {/* Decorative shapes */}
          <div className="absolute top-12 right-1/4 w-24 h-24 rounded-full border-2 border-dashed border-purple-200/20 animate-spin" style={{ animationDuration: "30s" }} />
          <div className="absolute bottom-16 left-1/3 w-16 h-16 rounded-full border border-pink-200/20 animate-spin" style={{ animationDuration: "20s", animationDirection: "reverse" }} />

          {/* Dot accents */}
          <div className="absolute top-1/3 left-[4%] w-3 h-3 rounded-full bg-purple-400/30" />
          <div className="absolute top-1/4 right-[5%] w-4 h-4 rounded-full bg-pink-400/20" />
          <div className="absolute bottom-1/3 right-[12%] w-3 h-3 rounded-full bg-amber-400/30" />
          <div className="absolute bottom-1/4 left-[8%] w-5 h-5 rounded-full bg-blue-400/15" />

          {/* Soft glow blobs */}
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          {/* Heading */}
          <div className="fx-view text-center mb-6">
            <h2 className="cm-rise cm-h2 mb-4 font-serif">
              Meet the Caimue{" "}
              <span className="text-[#5B299D]">
                Crew
              </span>
            </h2>
            <p className="text-[#4A3F5C] text-lg mx-auto font-sans md:whitespace-nowrap">
              A small, mighty team of builders, creators, and dreamers who refuse to play it safe.
            </p>
          </div>

          {/* the crew, ported 1:1 from the ignitho.com/about Leadership Team cards (2 Dec) */}
          <div className="mt-10 md:mt-12">
            <CrewGrid crew={allTeam} />
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 6,LIFE AT CAIMUE
          ================================================================= */}
      <section className="cv-auto relative py-16 md:py-24 overflow-hidden" style={{ background: "#F1E6FF" }}>
        {/* Checked grid texture */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: 0.06,
            backgroundImage:
              "linear-gradient(#4C1D95 1px, transparent 1px), linear-gradient(90deg, #4C1D95 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          {/* Heading */}
          <div className="fx-view text-center mb-12">
            <h2 className="cm-rise cm-h2 mb-0 font-serif">
              What We{" "}
              <span className="text-[#5B299D]">Believe</span>
            </h2>
          </div>

          {/* the beliefs as a port of the commitments cards on microsoft.com/en-us/about, with our film stills (2 Dec) */}
          <Beliefs beliefs={beliefs} />
        </div>
      </section>

      {/* =================================================================
          WHERE WE ARE
          ================================================================= */}
      <section className="cv-auto relative py-16 md:py-24 overflow-hidden bg-white">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: 0.05,
            backgroundImage:
              "linear-gradient(#4C1D95 1px, transparent 1px), linear-gradient(90deg, #4C1D95 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <h2 className="cm-rise cm-h2 mb-12 font-serif">
            Where We{" "}
            <span className="text-[#5B299D]">Are</span>
          </h2>
          {/* the three offices, as on the Contact page (27 Nov) */}
          <div className="text-left">
            <OfficeCards />
          </div>
        </div>
      </section>

    </div>
  );
}
