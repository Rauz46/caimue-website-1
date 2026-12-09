import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { originalsLd, pageLd, pageMeta } from "@/lib/seo";

// Originals: the library of films and series (metadata, canonical and structured data; 4 Dec 2026)
const TITLE = "Caimue Originals | Tamil and Malayalam Micro-Series and Short Films";
const DESCRIPTION =
    "Watch Caimue Originals: Tamil and Malayalam short films and micro-series, and English founder stories, on our channels Ennitto, Ennamo and TeqDots. Plus what we are writing, shooting and editing right now.";

export const metadata: Metadata = pageMeta({ path: "/originals", title: TITLE, description: DESCRIPTION, image: "/og/originals.jpg", imageAlt: "Caimue Originals" });

export default function OriginalsLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <JsonLd data={[...pageLd({ path: "/originals", name: "Caimue Originals", description: DESCRIPTION, type: "CollectionPage", crumbs: [{ name: "Originals", path: "/originals" }] }), originalsLd()]} />
            {children}
        </>
    );
}
