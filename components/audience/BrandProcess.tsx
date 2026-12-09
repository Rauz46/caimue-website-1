"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import "./brand-process.css";

/**
 * For Brands, "From Brief To Release In Weeks" (3 Dec 2026, version 9). The approver: no cards, nothing copied, not
 * interactive, not a diagram, no tab switching. The owner: type alone is plain; small icons too subtle; one big scene
 * left white space and the one-by-one word highlight is not wanted. So every stage gets its own full motion-graphics
 * scene above its word, all five playing at once on a 4s loop (slightly staggered):
 *   Brief   two chat bubbles pop in, the dots type, the reply writes
 *   Story   a script page writes itself, storyboard frames slide in beside it
 *   Shoot   a clapperboard snaps twice inside a camera viewfinder, REC blinking
 *   Release a phone plays, reach chips slide out, hearts float up
 *   Report  bars grow, a trend arrow draws across them
 * Nothing to click; plays only on screen; a still frame for reduced motion. Pure CSS keyframes on SVG.
 * Styles: brand-process.css (.bp-*, .sc-*).
 */
/** photo/alt are kept on the page's data for other versions being compared; this one does not use them */
export type BrandStep = { title: string; text: string; photo?: string; alt?: string };

const HEART = "M0 0c-6.5-5.4-13.6-10.6-13.6-16.4a6.8 6.8 0 0 1 13.6-1.6 6.8 6.8 0 0 1 13.6 1.6c0 5.8-7.1 11-13.6 16.4z";

const SCENES: { box: string; art: ReactNode }[] = [
    // Brief
    { box: "87 30 320 250", art: (
        <>
            <g className="sc-pop">
                <path d="M128 70h104a22 22 0 0 1 22 22v40a22 22 0 0 1-22 22h-64l-30 24v-24h-10a22 22 0 0 1-22-22V92a22 22 0 0 1 22-22z" fill="#5B299D" />
                <circle className="sc-dot" cx="152" cy="112" r="8" fill="#fff" />
                <circle className="sc-dot sc-dot--2" cx="180" cy="112" r="8" fill="#fff" />
                <circle className="sc-dot sc-dot--3" cx="208" cy="112" r="8" fill="#fff" />
            </g>
            <g className="sc-pop sc-pop--late">
                <path d="M262 150h106a20 20 0 0 1 20 20v30a20 20 0 0 1-20 20h-8v20l-26-20h-72a20 20 0 0 1-20-20v-30a20 20 0 0 1 20-20z" fill="#fff" stroke="#5B299D" strokeWidth="5" strokeLinejoin="round" />
                <path className="sc-write sc-w1" pathLength={1} d="M266 176h92" stroke="#5B299D" strokeWidth="6" strokeLinecap="round" />
                <path className="sc-write sc-w2" pathLength={1} d="M266 196h60" stroke="#C9B3EE" strokeWidth="6" strokeLinecap="round" />
            </g>
        </>
    ) },
    // Story
    { box: "106 25 320 250", art: (
        <>
            <g className="sc-pop">
                <rect x="150" y="42" width="136" height="216" rx="16" fill="#fff" stroke="#E31B23" strokeWidth="5" />
                <path className="sc-write sc-w1" pathLength={1} d="M176 86h84" stroke="#E31B23" strokeWidth="7" strokeLinecap="round" />
                <path className="sc-write sc-w2" pathLength={1} d="M176 118h84" stroke="#F3A7AA" strokeWidth="7" strokeLinecap="round" />
                <path className="sc-write sc-w3" pathLength={1} d="M176 150h84" stroke="#F3A7AA" strokeWidth="7" strokeLinecap="round" />
                <path className="sc-write sc-w4" pathLength={1} d="M176 182h52" stroke="#F3A7AA" strokeWidth="7" strokeLinecap="round" />
            </g>
            {[64, 128, 192].map((y, j) => (
                <g key={y} className={`sc-slide sc-slide--${j + 1}`}>
                    <rect x="306" y={y - 8} width="76" height="52" rx="10" fill="#fff" stroke="#E31B23" strokeWidth="5" />
                    <path d={`M318 ${y + 32}l14-16 10 10 8-6 20 12`} fill="none" stroke="#F3A7AA" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                </g>
            ))}
        </>
    ) },
    // Shoot
    { box: "80 35 320 250", art: (
        <>
            <path className="sc-frame" d="M112 84V52h32M368 84V52h-32M112 236v32h32M368 236v32h-32" fill="none" stroke="#C4501C" strokeWidth="5" strokeLinecap="round" />
            <circle className="sc-rec" cx="214" cy="262" r="7" fill="#E31B23" />
            <text className="sc-rec sc-rec-t" x="228" y="269" fill="#C4501C">REC</text>
            <g className="sc-pop">
                <rect x="152" y="132" width="176" height="108" rx="14" fill="#fff" stroke="#FF6A00" strokeWidth="5" />
                <path d="M152 168h176" stroke="#FF6A00" strokeWidth="5" />
                <path d="M176 202h64M176 220h40" stroke="#FFC7A0" strokeWidth="6" strokeLinecap="round" />
                <g className="sc-arm">
                    <rect x="152" y="88" width="176" height="34" rx="9" fill="#FF6A00" />
                    <path d="M194 88l-16 34M236 88l-16 34M278 88l-16 34M320 88l-16 34" stroke="#fff" strokeWidth="9" />
                </g>
            </g>
        </>
    ) },
    // Release
    { box: "80 25 320 250", art: (
        <>
            {/* two channel badges slide out, clear of the phone */}
            <g className="sc-chip sc-chip--l">
                <rect x="100" y="78" width="52" height="52" rx="15" fill="#fff" stroke="#8E63E0" strokeWidth="5" />
                <path d="M119 92v24l19-12z" fill="#8E63E0" />
            </g>
            <g className="sc-chip sc-chip--r">
                <rect x="328" y="168" width="52" height="52" rx="15" fill="#fff" stroke="#8E63E0" strokeWidth="5" />
                <rect x="340" y="180" width="28" height="28" rx="9" fill="none" stroke="#5B299D" strokeWidth="4.5" />
                <circle cx="354" cy="194" r="6" fill="none" stroke="#5B299D" strokeWidth="4.5" />
            </g>
            {/* the phone: a short video playing — filled screen, play button, captions, a heart on the rail, a progress bar */}
            <g className="sc-pop">
                <rect x="176" y="28" width="128" height="244" rx="26" fill="#fff" stroke="#8E63E0" strokeWidth="5" />
                <rect x="188" y="46" width="104" height="210" rx="15" fill="#EDE4FB" />
                <path d="M226 37h28" stroke="#8E63E0" strokeWidth="4" strokeLinecap="round" />
                <g className="sc-play">
                    <circle cx="240" cy="132" r="26" fill="#fff" />
                    <path d="M232 118v28l24-14z" fill="#8E63E0" />
                </g>
                <path d="M200 206h46M200 220h30" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
                <path d="M276 198c-3.4-2.9-7.2-5.6-7.2-8.7a3.6 3.6 0 0 1 7.2-.9 3.6 3.6 0 0 1 7.2.9c0 3.1-3.8 5.8-7.2 8.7z" fill="#8E63E0" />
                <rect x="200" y="238" width="80" height="6" rx="3" fill="#fff" />
                <rect className="sc-progress" x="200" y="238" width="80" height="6" rx="3" fill="#8E63E0" />
            </g>
            {[[286, 186], [298, 176], [280, 172]].map(([x, y], j) => (
                <path key={j} className={`sc-heart sc-heart--${j + 1}`} transform={`translate(${x} ${y})`} d={HEART} fill={j === 1 ? "#5B299D" : "#8E63E0"} />
            ))}
        </>
    ) },
    // Report
    { box: "80 30 320 250", art: (
        <>
            <path d="M110 254h260" stroke="#3B1A7A" strokeWidth="5" strokeLinecap="round" />
            {[[132, 56], [186, 92], [240, 128], [294, 170]].map(([x, h], j) => (
                <rect key={x} className={`sc-bar sc-bar--${j + 1}`} x={x} y={244 - h} width="40" height={h} rx="10" fill={["#D9C8F5", "#B49AEA", "#8E63E0", "#5B299D"][j]} />
            ))}
            <path className="sc-trend" pathLength={1} d="M120 176 L176 140 L226 150 L330 56 M300 54 H332 V86" fill="none" stroke="#3B1A7A" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </>
    ) },
];

/** For Artists "How It Works" (3 Dec 2026): the same cards, four scenes for the artist's path */
const PLANE = "M0 0 L40 -16 L25 16 L18 5 Z M18 5 L40 -16";
const ARTIST_SCENES: { box: string; art: ReactNode }[] = [
    // Send Your Work: a form fills in links, the send button pops, a paper plane flies off
    { box: "112 30 320 250", art: (
        <>
            <g className="sc-pop">
                <rect x="140" y="60" width="200" height="190" rx="18" fill="#fff" stroke="#5B299D" strokeWidth="5" />
                <rect x="162" y="86" width="156" height="30" rx="10" fill="#F1EAFC" />
                <path className="sc-write sc-w1" pathLength={1} d="M176 101h96" stroke="#5B299D" strokeWidth="6" strokeLinecap="round" />
                <rect x="162" y="130" width="156" height="30" rx="10" fill="#F1EAFC" />
                <path className="sc-write sc-w2" pathLength={1} d="M176 145h70" stroke="#8E63E0" strokeWidth="6" strokeLinecap="round" />
            </g>
            <g className="sc-pop sc-pop--late">
                <rect x="162" y="182" width="96" height="40" rx="20" fill="#5B299D" />
                <path d="M184 202h40M212 192l12 10-12 10" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <g className="sc-plane"><path transform="translate(262 200)" d={PLANE} fill="#8E63E0" stroke="#5B299D" strokeWidth="3" strokeLinejoin="round" /></g>
        </>
    ) },
    // We Meet: a chat starts, then a call rings
    { box: "87 30 320 250", art: (
        <>
            <g className="sc-pop">
                <path d="M128 76h100a22 22 0 0 1 22 22v36a22 22 0 0 1-22 22h-62l-28 22v-22h-10a22 22 0 0 1-22-22V98a22 22 0 0 1 22-22z" fill="#E31B23" />
                <circle className="sc-dot" cx="152" cy="116" r="8" fill="#fff" />
                <circle className="sc-dot sc-dot--2" cx="178" cy="116" r="8" fill="#fff" />
                <circle className="sc-dot sc-dot--3" cx="204" cy="116" r="8" fill="#fff" />
            </g>
            <g className="sc-pop sc-pop--late">
                <path d="M262 160h100a20 20 0 0 1 20 20v26a20 20 0 0 1-20 20h-8v18l-24-18h-68a20 20 0 0 1-20-20v-26a20 20 0 0 1 20-20z" fill="#fff" stroke="#E31B23" strokeWidth="5" strokeLinejoin="round" />
                <path className="sc-write sc-w1" pathLength={1} d="M266 184h82" stroke="#E31B23" strokeWidth="6" strokeLinecap="round" />
                <path className="sc-write sc-w2" pathLength={1} d="M266 202h52" stroke="#F3A7AA" strokeWidth="6" strokeLinecap="round" />
            </g>
            <circle className="sc-ring" cx="340" cy="86" r="26" fill="none" stroke="#E31B23" strokeWidth="4" />
            <circle className="sc-ring sc-ring--2" cx="340" cy="86" r="26" fill="none" stroke="#E31B23" strokeWidth="4" />
            <g className="sc-call">
                <circle cx="340" cy="86" r="26" fill="#E31B23" />
                <path d="M330 74c2-1 4 0 5 2l2 5c1 2 0 3-1 4l-2 1c1 3 4 6 7 7l1-2c1-1 2-2 4-1l5 2c2 1 3 3 2 5l-1 3c-1 2-3 3-5 3-11-1-20-10-21-21 0-2 1-4 4-8z" fill="#fff" />
            </g>
        </>
    ) },
    // We Make Something Small: a phone shoots — the clapper snaps on its screen, the take plays, episodes stack up
    { box: "112 25 320 250", art: (
        <>
            {[70, 118, 166].map((y, j) => (
                <g key={y} className={`sc-slide sc-slide--${j + 1}`}>
                    <rect x="312" y={y} width="62" height="40" rx="9" fill="#fff" stroke="#FF6A00" strokeWidth="5" />
                    <path d={`M336 ${y + 11}v18l14-9z`} fill="#FF6A00" />
                </g>
            ))}
            <g className="sc-pop">
                <rect x="186" y="30" width="108" height="240" rx="24" fill="#fff" stroke="#FF6A00" strokeWidth="5" />
                <rect x="198" y="48" width="84" height="204" rx="14" fill="#FFE7D6" />
                <rect x="210" y="130" width="60" height="44" rx="7" fill="#fff" stroke="#FF6A00" strokeWidth="4" />
                <g className="sc-arm sc-arm--phone">
                    <rect x="210" y="112" width="60" height="13" rx="4" fill="#FF6A00" />
                    <path d="M226 112l-6 13M242 112l-6 13M258 112l-6 13" stroke="#fff" strokeWidth="4" />
                </g>
                <rect x="210" y="226" width="60" height="6" rx="3" fill="#fff" />
                <rect className="sc-progress" x="210" y="226" width="60" height="6" rx="3" fill="#FF6A00" />
            </g>
        </>
    ) },
    // You Grow With Us: from the small screen to the big one — a phone, a rising path, a cinema screen growing
    { box: "92 30 320 250", art: (
        <>
            <g className="sc-pop">
                <rect x="112" y="150" width="54" height="96" rx="12" fill="#fff" stroke="#8E63E0" strokeWidth="5" />
                <path d="M133 186v22l18-11z" fill="#8E63E0" />
            </g>
            <path className="sc-write sc-w2" pathLength={1} d="M172 178 C206 156 214 132 236 122" fill="none" stroke="#B49AEA" strokeWidth="6" strokeLinecap="round" />
            <g className="sc-grow">
                <rect x="232" y="58" width="168" height="112" rx="12" fill="#EDE4FB" stroke="#5B299D" strokeWidth="5" />
                <path d="M302 92v44l38-22z" fill="#5B299D" />
                <path d="M266 170l-14 44M366 170l14 44M246 214h140" stroke="#5B299D" strokeWidth="5" strokeLinecap="round" />
            </g>
        </>
    ) },
];

export function BrandProcess({ steps, set = "brand" }: { steps: BrandStep[]; set?: "brand" | "artist" }) {
    const SCENES_FOR = set === "artist" ? ARTIST_SCENES : SCENES;
    const root = useRef<HTMLOListElement>(null);
    const [live, setLive] = useState(false);

    useEffect(() => {
        const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.15 });
        if (root.current) io.observe(root.current);
        return () => io.disconnect();
    }, []);

    return (
        <ol className={`bp bp--${steps.length}${live ? " is-live" : ""}`} role="list" ref={root}>
            {steps.map((s, i) => {
                const sc = SCENES_FOR[i % SCENES_FOR.length];
                return (
                    <li key={s.title} className={`bp-stage bp-stage--${i % 5}`} style={{ ["--i" as string]: i }}>
                        <div className="bp-screen" aria-hidden>
                            <svg className="sc" viewBox={sc.box} focusable="false">{sc.art}</svg>
                        </div>
                        <div className="bp-copy">
                            <h3 className="bp-word">{s.title}</h3>
                            <p className="bp-line">{s.text}</p>
                        </div>
                    </li>
                );
            })}
        </ol>
    );
}
