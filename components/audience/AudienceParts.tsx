import React from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import { BrandGround } from "@/components/ui/BrandGround";
import { HeroGrid } from "@/components/effects/HeroGrid";
import { FloatingScribbles } from "@/components/effects/FloatingScribbles";
import { HandDrawnScribbles } from "@/components/effects/HandDrawnScribbles";
import PriorityImg from "./PriorityImg";
import { DeferredImg } from "@/components/ui/DeferredImg";
import "./audience.css";

/* Cut-out widths at 360px, 640px and the full 760px height (public/people/artists/*-360.webp, -640.webp; 14 Dec 2026
   speed pass). The cut-outs show 320px tall on phones, 360px on tablets and 310px on desktops (audience.css), so
   phones and 1x screens take a smaller file and high-density screens still get the full one. */
const PERSON_W: Record<string, [number, number, number]> = {
    "actor-2": [344, 611, 726], "writer-2": [249, 442, 525], "dop-3": [277, 492, 584], "editor-2": [278, 493, 586],
};
function personSrc(src: string) {
    const base = src.replace(/\.webp$/, "");
    const w = PERSON_W[base.split("/").pop()!];
    if (!w) return { src };
    const at = (h: number) => `${Math.ceil((w[2] * h) / 760)}px`;
    return {
        src,
        srcSet: `${base}-360.webp ${w[0]}w, ${base}-640.webp ${w[1]}w, ${src} ${w[2]}w`,
        sizes: `(min-width: 1280px) ${at(310)}, (min-width: 768px) ${at(360)}, ${at(320)}`,
        width: w[2],
        height: 760,
    };
}

/** Inner-page hero on the site's purple ground (same layers as /about and /contact). */
export function AudienceHero({ title, sub }: { title: React.ReactNode; sub?: string }) {
    return (
        <section className="au-hero">
            <BrandGround className="z-0" />
            <HeroGrid className="opacity-40 z-10" />
            <div className="bg-noise opacity-10 z-10" />
            <div className="hidden md:contents">
                <FloatingScribbles className="top-16" />
            </div>
            <div className="cm-decor absolute inset-0 pointer-events-none overflow-hidden z-10 hidden md:block" aria-hidden="true">
                <div className="absolute top-28 right-1/4 text-purple-300/30 text-4xl">✦</div>
                <div className="absolute top-48 left-1/3 text-purple-300/30 text-2xl">★</div>
                <div className="absolute bottom-1/4 right-1/3 text-purple-200/40 text-3xl">✧</div>
            </div>
            <div className="container relative z-20 text-center">
                <h1 className="au-hero-title font-serif cm-in">{title}</h1>
                {/* one plain line under the slogan saying what the page is about (14 Dec 2026 SEO copy pass), styled like the Contact hero line */}
                {sub && <p className="cm-in cm-in--2 au-hero-sub">{sub}</p>}
            </div>
        </section>
    );
}

/** A content section on the tinted or white ground, with the faint grid lines (and the doodles on white). */
export function AudienceSection({
    tone,
    id,
    children,
}: {
    tone: "tint" | "white";
    id?: string;
    children: React.ReactNode;
}) {
    return (
        <section id={id} className={`au-section au-section--${tone} cv-auto${id ? " au-anchor" : ""}`}>
            <div className="au-grid-lines" aria-hidden="true" />
            {tone === "white" && <HandDrawnScribbles />}
            <div className="container au-inner">{children}</div>
        </section>
    );
}

/** Centred section heading (and optional line), the site's one h2 style. */
export function SectionHead({ title, sub }: { title: React.ReactNode; sub?: string }) {
    return (
        <div className="au-head">
            <h2 className="cm-rise cm-h2 font-serif">{title}</h2>
            {sub && <p>{sub}</p>}
        </div>
    );
}

/** Titled steps joined by a quiet dashed rule; icons instead of numerals. */
export function Steps({ steps }: { steps: { icon: React.ReactNode; title: string; text: string }[] }) {
    return (
        <ol className={`au-steps au-steps--${steps.length}`}>
            {steps.map((s) => (
                <li key={s.title} className="au-step">
                    <span className="au-step-icon" aria-hidden="true">{s.icon}</span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                </li>
            ))}
        </ol>
    );
}

/** A card in the home "lively" style (lc classes from globals.css) with an optional dotted list. */
export function AudienceCard({
    tone,
    icon,
    title,
    text,
    listLabel,
    list,
    person,
}: {
    tone: "purple" | "pink" | "orange" | "yellow";
    icon: React.ReactNode;
    title: string;
    text: string;
    listLabel?: string;
    list?: string[];
    /** a person cut-out rising from the card's foot, as on the homepage cards (For Artists, 3 Dec 2026) */
    person?: { src: string; alt: string; wide?: boolean; /** the first card on the page: load at once and first (it is the page's largest element on a phone); see PriorityImg for why it is a client component */ priority?: boolean };
}) {
    return (
        <article className={`lc lc--${tone}${person ? " au-card--person" : " lc--plain"}`}>
            <div className="lc-head">
                <h3 className="lc-title">{title}</h3>
                <span className="lc-badge" aria-hidden="true">{icon}</span>
            </div>
            <p className="lc-text">{text}</p>
            {list && (
                <>
                    {listLabel && <p className="au-get-label">{listLabel}</p>}
                    <ul className="au-list">
                        {list.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </>
            )}
            {person && (
                <div className="lc-visual au-person">
                    {person.priority ? (
                        <PriorityImg className={`lc-cut${person.wide ? " lc-cut--wide" : ""}`} {...personSrc(person.src)} alt={person.alt} />
                    ) : (
                        // the cards after the first are below the fold: loaded once the page has settled (DeferredImg, 14 Dec)
                        <DeferredImg className={`lc-cut${person.wide ? " lc-cut--wide" : ""}`} {...personSrc(person.src)} alt={person.alt} />
                    )}
                </div>
            )}
        </article>
    );
}

/** Accessible FAQ built on native disclosure elements. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
    return (
        <div className="au-faq">
            {items.map((it) => (
                <details key={it.q}>
                    <summary>
                        {it.q}
                        <span className="au-faq-icon" aria-hidden="true"><Plus size={16} strokeWidth={2.4} /></span>
                    </summary>
                    <p className="au-faq-a">{it.a}</p>
                </details>
            ))}
        </div>
    );
}

/** Brand logos we have worked with. */
export function LogoStrip({ logos }: { logos: { name: string; src: string }[] }) {
    return (
        <ul className="logo-grid" role="list">
            {logos.map((l) => (
                <li key={l.name} className="logo-grid-cell">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={l.src} alt={l.name} loading="lazy" decoding="async" />
                </li>
            ))}
        </ul>
    );
}
