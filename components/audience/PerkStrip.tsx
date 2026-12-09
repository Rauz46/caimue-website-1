import Image from "next/image";
import { Award, Clapperboard, MonitorPlay } from "lucide-react";
import "./perk-strip.css";

/**
 * For Artists, "What You Get" (3 Dec 2026). Ported from Talisman's "Product Benefits" (on Awwwards, by Double Play):
 * one large rounded photograph with the benefits stacked over it as frosted-glass chips, each a coloured icon tile and
 * its line. Ours: a behind-the-scenes film-set photo (Pexels 8088378, the director's chair in front, the actors on set),
 * a slow camera push-in on it, and the three perks as chips on the left in the brand colours.
 * Phones: the photo on top, the chips overlapping its foot. Styles: perk-strip.css (.pk-*).
 */
export type Perk = { text: string };

const TILES = [
    { icon: Award, bg: "#E31B23" },
    { icon: MonitorPlay, bg: "#FF6A00" },
    { icon: Clapperboard, bg: "#5B299D" },
];

export function PerkStrip({ perks }: { perks: Perk[] }) {
    return (
        <div className="pk">
            <div className="pk-photo" aria-hidden>
                <Image src="/stock/artists/on-set.webp" alt="" fill sizes="(max-width: 767px) 100vw, 1120px" className="pk-img" />
            </div>
            <ul className="pk-chips" role="list">
                {perks.map((p, i) => {
                    const t = TILES[i % TILES.length];
                    const Icon = t.icon;
                    return (
                        <li key={p.text} className="pk-chip" style={{ ["--i" as string]: i }}>
                            <span className="pk-tile" style={{ background: t.bg }} aria-hidden><Icon size={22} strokeWidth={2.1} /></span>
                            <span className="pk-text">{p.text}</span>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
