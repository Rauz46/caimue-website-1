import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageLd, pageMeta } from "@/lib/seo";

// Contact: the form and the three offices (metadata, canonical and structured data; 4 Dec 2026)
const TITLE = "Contact Caimue | Tampa, Chennai and London";
const DESCRIPTION =
    "Contact Caimue to make a film, grow your brand, invest with us or join the team. Teams in Tampa, Chennai and London. Write to collaborations@caimue.com.";

export const metadata: Metadata = pageMeta({ path: "/contact", title: TITLE, description: DESCRIPTION, imageAlt: "Caimue: Stories Worth The Scroll" });

export default function ContactLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <JsonLd data={pageLd({ path: "/contact", name: "Contact Caimue", description: DESCRIPTION, type: "ContactPage", crumbs: [{ name: "Contact", path: "/contact" }] })} />
            {children}
        </>
    );
}
