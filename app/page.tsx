import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { ORG, pageLd, pageMeta } from "@/lib/seo";

// The homepage body is a client component (components/home/HomePage.tsx); this server wrapper (4 Dec 2026) gives the
// route its own metadata, canonical URL and structured data. Nothing on the page changes.
const DESCRIPTION =
    "Caimue makes Tamil and Malayalam micro-series, short films and a first Malayalam feature: 2M+ organic views, 20+ original short films, 15+ brand collaborations.";

export const metadata: Metadata = {
    ...pageMeta({ path: "/", title: "Caimue | Tamil and Malayalam Micro-Series and Short Films", description: DESCRIPTION, imageAlt: "Caimue: Stories Worth The Scroll" }),
};

export default function Page() {
    return (
        <>
            <JsonLd data={pageLd({ path: "/", name: "Caimue", description: ORG.description })} />
            <HomePage />
        </>
    );
}
