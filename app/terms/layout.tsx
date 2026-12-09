import type { Metadata } from "next";
import { pageLd, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

// Terms of Service: its own title and canonical (it used to show the homepage title; 4 Dec 2026)
const PATH = "/terms";
const TITLE = "Terms of Service | Caimue";
const DESCRIPTION = "The terms that apply when you use caimue.com, the website of Caimue Inc.";

export const metadata: Metadata = pageMeta({
    path: PATH,
    title: TITLE,
    description: DESCRIPTION,
});

export default function TermsLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <JsonLd data={pageLd({ path: PATH, name: TITLE, description: DESCRIPTION, crumbs: [{ name: "Terms of Service", path: PATH }] })} />
            {children}
        </>
    );
}
