import type { CSSProperties } from "react";
import { LivelyCard } from "@/components/ui/LivelyCard";
import "./crew-grid.css";

/**
 * "Meet the Caimue Crew" (2 Dec 2026): the round profile photo at the top left with the name and role beside it, and
 * the bio below (the earlier circle-portrait card the owner asked to bring back), built on the homepage card (LivelyCard) in a light theme (white card, dark type): its
 * a clean professional card (the corner circles removed at the owner's request: "cluttered"): the portrait on a
 * round fade, almost white at the centre and a hint of the card's accent colour at the rim, a hairline, then the bio. Accent colours cycle yellow, red, orange as on the home section. Three a row. Cut-outs from public/team/v3.
 * Styles: .lc-* (globals.css) plus .cg-*.
 */
export type CrewMember = { name: string; role: string; image: string; bio: string };

const ACCENTS = ["tr-d--yellow", "tr-d--red", "tr-d--orange"];
/** each person's own colour (r,g,b) for the ring and the fade behind their photo */
const RIM: Record<string, string> = {
    joseph: "142,99,224", vivin: "120,140,240", gowtham: "247,154,110", oliviya: "240,130,190",
    megha: "110,200,180", godson: "236,190,100", manjusri: "245,140,130", roshan: "120,175,235",
};
const key = (src: string) => src.split("/").pop()!.replace(".webp", "");

export function CrewGrid({ crew }: { crew: CrewMember[] }) {
    return (
        <ul className="cg" aria-label="The Caimue crew">
            {crew.map((p, i) => (
                <li key={p.name} className="cg-item">
                    <LivelyCard
                        tone="purple"
                        className={`cg-lc ${ACCENTS[i % ACCENTS.length]}`}
                        head={
                            <div className="cg-head">
                                <div className="cg-avatar" style={{ "--rim": RIM[key(p.image)] ?? "142,99,224" } as CSSProperties}>
                                    {/* 96/140/280px copies (public/team/v3/96, 140, 280): the avatar is 76px on phones and 88px
                                        from 1024px, so each screen takes the smallest sharp one (280 covers 3x screens);
                                        the 800px originals stay for the structured data (11 and 14 Dec 2026 speed passes) */}
                                    <img src={p.image.replace("/team/v3/", "/team/v3/280/")}
                                        srcSet={`${p.image.replace("/team/v3/", "/team/v3/96/")} 96w, ${p.image.replace("/team/v3/", "/team/v3/140/")} 140w, ${p.image.replace("/team/v3/", "/team/v3/280/")} 280w`}
                                        sizes="(min-width: 1024px) 88px, 76px"
                                        alt={p.name} width={280} height={280} loading="lazy" decoding="async" />
                                </div>
                                <div className="cg-id">
                                    <h3 className="lc-title cg-name">{p.name}</h3>
                                    <p className={`cg-role${p.role.length > 26 ? " cg-role--long" : ""}`}>{p.role}</p>
                                </div>
                            </div>
                        }
                        text={p.bio}
                    />
                </li>
            ))}
        </ul>
    );
}
