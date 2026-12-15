"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Handshake, Play, Sparkles } from "lucide-react";
import Image from "next/image";
import { LivelyCard } from "@/components/ui/LivelyCard";
import { HandDrawnScribbles } from "@/components/effects/HandDrawnScribbles";
import { SectionDownArrow } from "@/components/ui/SectionDownArrow";
import { DeferredImg } from "@/components/ui/DeferredImg";
import { posterAltFor } from "@/lib/films";
import "./track-record.css";

export function JourneySection() {
    const sectionRef = useRef(null);

    return (
        <section
            ref={sectionRef}
            className="relative pt-16 md:pt-20 pb-16 md:pb-20 overflow-hidden"
            style={{ background: "#F1E6FF" }}
        >
            <SectionDownArrow />

            {/* Grid Texture Overlay */}
            <div
                className="absolute inset-0 opacity-[0.07] pointer-events-none"
                style={{
                    backgroundImage:
                        "linear-gradient(#4C1D95 1px, transparent 1px), linear-gradient(90deg, #4C1D95 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                }}
            />

            {/* Hand-Drawn Scribbles */}
            <HandDrawnScribbles />

            <div className="relative" style={{ zIndex: 10 }}>
                {/* Header Section */}
                <div className="flex flex-col items-center text-center mb-12">
                    {/* Loved by Audiences Badge */}
                    <motion.div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
                        style={{ background: "#EAE0FB" }}
                    >
                        <span
                            className="text-[13px] font-semibold"
                            style={{ color: "#5B299D" }}
                        >
                            Loved by audiences
                        </span>
                    </motion.div>

                    {/* Main Heading with Small Caps */}
                    <motion.h2
                        className="cm-rise cm-h2 font-serif mb-5"
                    >
                        2 Million Views, Zero Ad Spend
                    </motion.h2>

                    <motion.div
                        className="max-w-[750px] mx-auto font-sans text-lg leading-relaxed [text-wrap:balance]"
                        style={{ color: "#4A3F5C" }}
                    >
                        <p>
                            Every view earned by the story, not bought.
                        </p>
                    </motion.div>
                </div>

                {/* Three stats on three purple cards; each card has its own disc colours */}
                <div className="home-wrap tr-cards grid grid-cols-1 md:grid-cols-3 gap-6 relative" style={{ zIndex: 10 }}>
                    <ReachCard />
                    <BrandCard />
                    <ArtistsCard />
                </div>
            </div>

        </section>
    );
}

// ── Track Record cards: one purple "lively" card per stat (title + badge, a visual rising from the bottom edge
//    with a disc pair behind it). Since 25 Nov the visuals are still: no rotation, no blur, nothing moves inside on
//    hover (the card itself lifts). Disc colours per card: .tr-d--yellow / --red / --orange in globals.css.

// Cut-out widths at 260px, 460px and the full 760px height (public/cutouts/c-*-260.webp, -460.webp; 14 Dec 2026
// speed pass). They show 224px (sides) or 260px (centre) tall at every width, so phones and 1x screens take a
// smaller file and high-density screens still get the full one.
const CUT_W: Record<string, [number, number, number]> = {
    "c-piqual": [260, 459, 759], "c-xime": [237, 419, 692], "c-hael": [207, 367, 606],
    "c-artist2": [194, 343, 566], "c-megha": [187, 330, 546], "c-sajan": [211, 373, 617],
};
function cut(src: string, height: number) {
    const base = src.replace(/\.webp$/, "");
    const [w1, w2, w3] = CUT_W[base.split("/").pop()!];
    return {
        src,
        srcSet: `${base}-260.webp ${w1}w, ${base}-460.webp ${w2}w, ${src} ${w3}w`,
        sizes: `${Math.ceil((w3 * height) / 760)}px`,
        width: w3,
        height: 760,
    };
}

// People group: front person centred and tallest, the two flanking a step back at the card edges, all sharp
function Group({ l, c, r }: { l: [string, string]; c: [string, string]; r: [string, string] }) {
    return (
        <div className="lc-group">
            {/* below the fold on every screen: loaded once the page has settled (DeferredImg, 14 Dec speed pass) */}
            <DeferredImg className="lc-p" data-slot="l" {...cut(l[0], 224)} alt={l[1]} />
            <DeferredImg className="lc-p" data-slot="r" {...cut(r[0], 224)} alt={r[1]} />
            <DeferredImg className="lc-p" data-slot="c" {...cut(c[0], 260)} alt={c[1]} />
        </div>
    );
}

// Card 1 (cards 1 and 2 merged): 2M+ as the stat like the other cards, the 20+ films in its line; three films as a still poster fan
function ReachCard() {
    return (
        <LivelyCard
            tone="purple"
            className="tr-card tr-d--yellow"
            icon={<Play size={22} />}
            stat="2M+"
            text="Organic views across our channels, and 20+ original short films in Tamil and Malayalam."
            visualHeight={250}
            visual={
                <>
                    <div className="lc-poster lc-poster--l"><Image src="/images/Movies/Welcome Home.jpg" alt={posterAltFor("/images/Movies/Welcome Home.jpg", "Welcome Home")} fill sizes="200px" /></div>
                    <div className="lc-poster lc-poster--r"><Image src="/images/Movies/Malsya Mandooka Mahamaham.jpg" alt={posterAltFor("/images/Movies/Malsya Mandooka Mahamaham.jpg", "Malsya Mandooka Mahamaham")} fill sizes="200px" /></div>
                    <div className="lc-poster lc-poster--c"><Image src="/images/Movies/Smile!.jpg" alt={posterAltFor("/images/Movies/Smile!.jpg", "Smile!")} fill sizes="200px" /></div>
                </>
            }
        />
    );
}

// Card 2: Brand Collaborations — three people from the brand films
function BrandCard() {
    return (
        <LivelyCard
            tone="purple"
            className="tr-card tr-d--red"
            stat="15+"
            icon={<Handshake size={22} />}
            text="Brand collaborations with Piqual, Hael, XIME and more, written into the story."
            visualHeight={260}
            visual={<Group l={["/cutouts/c-piqual.webp", "Piqual brand film"]} c={["/cutouts/c-hael.webp", "Hael brand film"]} r={["/cutouts/c-xime.webp", "XIME brand film"]} />}
        />
    );
}

// Card 3: Artists Discovered — three of the artists
function ArtistsCard() {
    return (
        <LivelyCard
            tone="purple"
            className="tr-card tr-d--orange"
            stat="25+"
            icon={<Sparkles size={22} />}
            text="Artists discovered: writers, directors and actors who made their first work with us."
            visualHeight={260}
            visual={<Group l={["/cutouts/c-artist2.webp", "An artist discovered by Caimue"]} c={["/cutouts/c-megha.webp", "Megha, an artist discovered by Caimue"]} r={["/cutouts/c-sajan.webp", "An artist discovered by Caimue"]} />}
        />
    );
}
