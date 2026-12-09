import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { ORG, pageLd, pageMeta } from "@/lib/seo";

// The homepage body is a client component (components/home/HomePage.tsx); this server wrapper (4 Dec 2026) gives the
// route its own metadata, canonical URL and structured data. Nothing on the page changes.
const DESCRIPTION =
    "Caimue is a digital entertainment company making micro-series, short films and feature films in Tamil and Malayalam, with new artists in front of the camera and brands that want to be part of the story.";

export const metadata: Metadata = {
    ...pageMeta({ path: "/", title: "Caimue | Tamil and Malayalam Micro-Series, Short Films and Originals", description: DESCRIPTION, imageAlt: "Caimue: Stories Worth The Scroll" }),
};

export default function Page() {
    return (
        <>
            <JsonLd data={pageLd({ path: "/", name: "Caimue", description: ORG.description })} />
            <HomePage />
        </>
    );
}
