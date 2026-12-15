"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Clock, MapPin } from "lucide-react";
import "./office-cards.css";

/**
 * The three offices (2 Dec 2026): a port of the "Our Studios" cards on framestore.com/contact (a film VFX studio),
 * measured from the live page: the office photo across the top, then the city large, the address lines (plain text,
 * no map link at the owner's request) and the city's local time written with its zone, "Local time 11:26 (GMT)",
 * so the number reads as a time at first glance. Framestore's panel is charcoal; the owner found a dark panel too
 * heavy, so here the card is light with a light touch of the homepage cards: one logo colour per city on a round pin
 * chip sitting on the photo's edge, the HQ pill and the time chip, and a soft quarter disc of its tint in the corner.
 * Title Case city names (Framestore sets caps). Their phone line and "More" link are left out
 * (no phone numbers or office pages in our copy). Photos from aventei.com/contact, full 1536px, served as-is.
 * Shared by the Contact page and the About page. Styles: .oc-*.
 */
const OFFICES = [
    // photos: 1080px copies (shown at most ~410px wide, so sharp on 3x phones and 2x desktops; the 1536px originals,
    // ~2x the bytes, stay for the sitemap; 11 Dec 2026 speed pass)
    { city: "Tampa", country: "United States", hq: true, tz: "America/New_York", locale: "en-US", photo: "/stock/offices/office-tampa-hq-1080.webp", lines: ["1211, Tech Blvd., #23,", "Tampa, FL 33619"] },
    { city: "Chennai", country: "India", hq: false, tz: "Asia/Kolkata", locale: "en-IN", photo: "/stock/offices/office-chennai-hq-1080.webp", lines: ["6th Floor, Arihant Technopolis,", "Chennai, Tamil Nadu 600096"] },
    { city: "London", country: "United Kingdom", hq: false, tz: "Europe/London", locale: "en-GB", photo: "/stock/offices/office-london-hq-1080.webp", lines: ["75 King William Street,", "London EC4N 7BE"] },
];

function useNow() {
    const [now, setNow] = useState<Date | null>(null);
    useEffect(() => {
        setNow(new Date());
        const t = window.setInterval(() => setNow(new Date()), 30_000);
        return () => window.clearInterval(t);
    }, []);
    return now;
}

/** "11:26 (GMT)": the city's 24-hour local time and its zone abbreviation (EST/EDT, IST, GMT/BST) */
function localTime(now: Date, tz: string, locale: string) {
    const time = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz });
    const zone = new Intl.DateTimeFormat(locale, { timeZone: tz, timeZoneName: "short" }).formatToParts(now).find((p) => p.type === "timeZoneName")?.value ?? "";
    return `${time} (${zone})`;
}

export function OfficeCards() {
    const now = useNow();

    return (
        <ul className="oc">
            {OFFICES.map((o, i) => {
                return (
                    <li key={o.city} className={`oc-card oc-card--${i}`}>
                        <div className="oc-photo">
                            <Image src={o.photo} alt={`The ${o.city} office`} fill unoptimized sizes="(max-width: 899px) 92vw, 410px" className="oc-img" />
                        </div>
                        <div className="oc-body">
                            <span className="oc-pin" aria-hidden><MapPin size={20} strokeWidth={2} /></span>
                            <h3 className="oc-city">{o.city}{o.hq && <span className="oc-hq">HQ</span>}</h3>
                            <p className="oc-addr">
                                {o.lines.map((l) => <span key={l}>{l}</span>)}
                                <span>{o.country}</span>
                            </p>
                            <p className="oc-time"><Clock size={15} strokeWidth={2} aria-hidden /><span className="oc-time__label">Local time</span>{now ? localTime(now, o.tz, o.locale) : "--:--"}</p>
                        </div>
                    </li>
                );
            })}
        </ul>
    );
}
