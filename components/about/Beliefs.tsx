import Image from "next/image";
import { Clapperboard, Languages, Sparkles, Zap, type LucideIcon } from "lucide-react";
import "./beliefs.css";

/**
 * "What We Believe" (2 Dec 2026): a port of the commitments row on microsoft.com/en-us/about ("We believe that
 * companies that can do more, should"): four cards, each a photo with a speech bubble on it, a colour bar in one of
 * the logo colours, then the title and the line. Here the photos are our own film thumbnails, the bubble names the
 * film shown, and the bars use the Caimue logo colours (purple, red, orange, light purple). A light touch of the
 * homepage cards on top (owner: "slight resemblance, not too much"): rounder corners, a round icon chip in the card's
 * colour sitting on the colour bar, and a soft quarter disc in the body's corner. Copy unchanged. Styles: .bl-*.
 */
type Belief = { title: string; line: string };

const STILLS = [
    { src: "/images/Movies/Live a Little.jpg", film: "Live a Little", pos: "62% 40%" },
    { src: "/images/Movies/Malsya Mandooka Mahamaham.jpg", film: "Malsya Mandooka Mahamaham", pos: "50% 30%" },
    { src: "/images/Movies/Smile!.jpg", film: "Smile!", pos: "50% 25%" },
    { src: "/images/Movies/Kadhal GPT.webp", film: "Kadhal GPT", pos: "60% 35%" },
];
const ICONS: LucideIcon[] = [Clapperboard, Languages, Sparkles, Zap];

export function Beliefs({ beliefs }: { beliefs: Belief[] }) {
    return (
        <ul className="bl">
            {beliefs.map((b, i) => {
                const s = STILLS[i % STILLS.length];
                const Icon = ICONS[i % ICONS.length];
                return (
                    <li key={b.title} className={`bl-card bl-card--${i % 4}`}>
                        <div className="bl-photo">
                            <Image src={s.src} alt={`A still from ${s.film}`} fill sizes="(max-width: 639px) 92vw, (max-width: 1099px) 45vw, 300px"
                                className="bl-img" style={{ objectPosition: s.pos }} />
                            <span className="bl-bubble">{s.film}</span>
                        </div>
                        <div className="bl-body">
                            <span className="bl-ic" aria-hidden><Icon size={20} strokeWidth={2} /></span>
                            <h3 className="bl-title">{b.title}</h3>
                            <p className="bl-line">{b.line}</p>
                        </div>
                    </li>
                );
            })}
        </ul>
    );
}
