import type { Metadata } from "next";
import { pageLd, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

// Privacy Policy: its own title and canonical (it used to show the homepage title; 4 Dec 2026)
const PATH = "/privacy";
const TITLE = "Privacy Policy | Caimue";
const DESCRIPTION = "How Caimue Inc. collects, uses and protects your information when you visit caimue.com or contact us, and the choices and rights you have.";

export const metadata: Metadata = pageMeta({
    path: PATH,
    title: TITLE,
    description: DESCRIPTION,
});

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <JsonLd data={pageLd({ path: PATH, name: TITLE, description: DESCRIPTION, crumbs: [{ name: "Privacy Policy", path: PATH }] })} />
            {children}
        </>
    );
}
