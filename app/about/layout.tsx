import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { crewLd, pageLd, pageMeta } from "@/lib/seo";
import { allTeam } from "@/lib/crew";

// About: the story and the crew (metadata, canonical and structured data; 4 Dec 2026)
const TITLE = "About Caimue | Digital Entertainment in Tamil and Malayalam";
const DESCRIPTION =
    "Caimue began as Café Musings, a small group making short films and building channels from zero. With no ad spend, those films crossed 2 million organic views. Today we make micro-series, short films and brand stories in Tamil and Malayalam.";

export const metadata: Metadata = pageMeta({ path: "/about", title: TITLE, description: DESCRIPTION, image: "/og/about.jpg", imageAlt: "About Caimue" });

export default function AboutLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <JsonLd data={[...pageLd({ path: "/about", name: "About Caimue", description: DESCRIPTION, type: "AboutPage", crumbs: [{ name: "About", path: "/about" }] }), crewLd(allTeam)]} />
            {children}
        </>
    );
}
