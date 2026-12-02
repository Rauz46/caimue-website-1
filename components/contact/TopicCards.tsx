import Image from "next/image";
import { Clapperboard, Coins, Megaphone, Sparkles, type LucideIcon } from "lucide-react";
import "./topic-cards.css";

/**
 * The four conversation topics beside the Contact form (2 Dec 2026): cinematic photo cards. Each topic's photo
 * (free Unsplash, see public/stock/CREDITS.txt) fills its card under a faded tint of one brand colour (deep purple,
 * red, burnt orange, dark violet), light at the top and strong at the foot; the topic sits large in white on the picture with its short line under it,
 * each on one line, and a white circle badge (the homepage card badge) carries the topic icon in the top corner. A 2×2
 * grid; on desktop it fills the left column's remaining height (the column matches the form's height), so the cards
 * end level with the form. Design only, no interaction. Copy unchanged. Styles: .tc-*.
 */
const TOPICS: { photo: string; alt: string; label: string; desc: string; tone: string; pos: string; icon: LucideIcon }[] = [
    { photo: "/stock/contact/topic-invest.webp", alt: "Two people shaking hands across a desk", label: "Invest with Us", desc: "Back stories that scale", tone: "purple", pos: "50% 40%", icon: Coins },
    { photo: "/stock/contact/topic-film.webp", alt: "A cinema camera on set", label: "Make a Film", desc: "Stories worth telling", tone: "red", pos: "60% 45%", icon: Clapperboard },
    { photo: "/stock/contact/topic-brand.webp", alt: "A team brainstorming with sticky notes", label: "Grow Your Brand", desc: "Let's get you noticed", tone: "orange", pos: "50% 35%", icon: Megaphone },
    { photo: "/stock/contact/topic-team.webp", alt: "A team smiling around a laptop", label: "Join the Team", desc: "Become part of the story", tone: "violet", pos: "50% 30%", icon: Sparkles },
];

export function TopicCards() {
    return (
        <ul className="tc" aria-label="What you can talk to us about">
            {TOPICS.map(({ icon: Icon, ...t }) => (
                <li key={t.label} className={`tc-card tc-card--${t.tone}`}>
                    <Image src={t.photo} alt={t.alt} fill sizes="(max-width: 639px) 92vw, (max-width: 1279px) 460px, 330px" className="tc-img" style={{ objectPosition: t.pos }} />
                    <span className="tc-badge" aria-hidden><Icon size={20} strokeWidth={2.1} /></span>
                    <div className="tc-text">
                        <h3 className="tc-title">{t.label}</h3>
                        <p className="tc-desc">{t.desc}</p>
                    </div>
                </li>
            ))}
        </ul>
    );
}
