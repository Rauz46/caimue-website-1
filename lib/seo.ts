/**
 * SEO and AEO data for caimue.com (4 Dec 2026). One place for the facts search engines and answer engines read:
 * the organisation, its offices, channels and profiles, and builders for the schema.org JSON-LD each page prints.
 * Every fact here is already on the site (copy, footer, contact cards, privacy policy) — nothing is invented, and only
 * real, visible content is marked up (no schema spam). Films come from lib/films.ts, the list the Originals page shows.
 */
import { LIBRARY } from "@/lib/films";

export const SITE_URL = "https://www.caimue.com";
export const abs = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${encodeURI(path)}`);

export const ORG = {
    name: "Caimue",
    legalName: "Caimue Inc.",
    description:
        "Caimue is a digital entertainment company. We make micro-series, short films and feature films in Tamil and Malayalam, with new artists in front of the camera and brands that want to be part of the story.",
    slogan: "Stories Worth The Scroll",
    email: "collaborations@caimue.com",
    logo: "/logos/finalized-logo/Caimue-logo.svg",
    socials: ["https://www.instagram.com/caimue_inc/", "https://www.linkedin.com/company/caimue-inc"],
    offices: [
        { name: "Caimue, Tampa (headquarters)", street: "1211 Tech Blvd., Suite #23", city: "Tampa", region: "FL", postal: "33619", country: "US" },
        { name: "Caimue, Chennai", street: "6th Floor, Arihant Technopolis", city: "Chennai", region: "Tamil Nadu", postal: "600096", country: "IN" },
        { name: "Caimue, London", street: "75 King William Street", city: "London", region: "England", postal: "EC4N 7BE", country: "GB" },
    ],
    channels: [
        { name: "Ennitto", url: "https://www.youtube.com/@ennitto", language: "ml", description: "Original Malayalam short films and micro-series. New faces, familiar feelings." },
        { name: "Ennamo", url: "https://www.youtube.com/channel/UCXWl6JIzlHIJCYbaCvV_VFg", language: "ta", description: "Original Tamil short films and micro-series, made in Chennai." },
        { name: "TeqDots", url: "https://www.youtube.com/@TeqThots", language: "en", description: "How technology companies are built, told by the people building them." },
    ],
    knowsAbout: ["Tamil micro-series", "Malayalam micro-series", "Tamil short films", "Malayalam short films", "Feature films", "Brand micro-series", "Branded entertainment", "Vertical video series", "Micro-dramas", "Branded content", "Brand integration", "Founder stories"],
} as const;

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;
const LANG: Record<string, string> = { Tamil: "ta", Malayalam: "ml", English: "en" };

const address = (o: (typeof ORG.offices)[number]) => ({
    "@type": "PostalAddress",
    streetAddress: o.street,
    addressLocality: o.city,
    addressRegion: o.region,
    postalCode: o.postal,
    addressCountry: o.country,
});

/** The organisation, printed on every page (root layout) and referenced elsewhere by @id */
export function organizationLd() {
    const [hq, ...rest] = ORG.offices;
    return {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": ORG_ID,
        name: ORG.name,
        legalName: ORG.legalName,
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: abs(ORG.logo), width: 1600, height: 416 },
        image: abs("/og/home.jpg"),
        description: ORG.description,
        slogan: ORG.slogan,
        email: ORG.email,
        address: address(hq),
        location: ORG.offices.map((o) => ({ "@type": "Place", name: o.name, address: address(o) })),
        areaServed: ["IN", "US", "GB"],
        knowsLanguage: ["ta", "ml", "en"],
        knowsAbout: ORG.knowsAbout,
        contactPoint: [{ "@type": "ContactPoint", contactType: "customer support", email: ORG.email, availableLanguage: ["English", "Tamil", "Malayalam"] }],
        sameAs: [...ORG.socials, ...ORG.channels.map((c) => c.url)],
        brand: ORG.channels.map((c) => ({ "@type": "Brand", name: c.name, url: c.url, description: c.description })),
        subOrganization: rest.map((o) => ({ "@type": "Organization", name: o.name, address: address(o), parentOrganization: { "@id": ORG_ID } })),
    };
}

/** The website, printed on every page */
export function websiteLd() {
    return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": SITE_ID,
        url: SITE_URL,
        name: ORG.name,
        description: ORG.description,
        inLanguage: "en",
        publisher: { "@id": ORG_ID },
    };
}

/** A page of the site, with its breadcrumb trail */
export function pageLd(opts: { path: string; name: string; description: string; type?: string; crumbs?: { name: string; path: string }[]; extra?: Record<string, unknown> }) {
    const url = abs(opts.path);
    const crumbs = [{ name: "Home", path: "/" }, ...(opts.crumbs ?? [])];
    return [
        {
            "@context": "https://schema.org",
            "@type": opts.type ?? "WebPage",
            "@id": `${url}#webpage`,
            url,
            name: opts.name,
            description: opts.description,
            inLanguage: "en",
            isPartOf: { "@id": SITE_ID },
            about: { "@id": ORG_ID },
            publisher: { "@id": ORG_ID },
            ...(opts.extra ?? {}),
        },
        ...(crumbs.length > 1
            ? [{
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
            }]
            : []),
    ];
}

/** The Originals library as an ItemList of films and series (each links to where it plays on YouTube) */
export function originalsLd() {
    return {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Caimue Originals",
        itemListOrder: "https://schema.org/ItemListUnordered",
        numberOfItems: LIBRARY.length,
        itemListElement: LIBRARY.map((t, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
                "@type": t.format === "Founder stories" ? "CreativeWork" : "Movie",
                name: t.title,
                genre: t.format === "Founder stories" ? "Founder story" : "Short film",
                inLanguage: LANG[t.language],
                image: abs(t.poster),
                url: t.href,
                productionCompany: { "@id": ORG_ID },
            },
        })),
    };
}

/** A visible FAQ, marked up as FAQPage */
export function faqLd(items: { q: string; a: string }[]) {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a } })),
    };
}

/** Services offered on the For Brands page */
export function servicesLd(services: { name: string; description: string; includes: string[] }[]) {
    return services.map((s) => ({
        "@context": "https://schema.org",
        "@type": "Service",
        name: s.name,
        description: s.description,
        serviceType: s.name,
        provider: { "@id": ORG_ID },
        areaServed: ["IN", "US", "GB"],
        hasOfferCatalog: { "@type": "OfferCatalog", name: `${s.name}: what you get`, itemListElement: s.includes.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x } })) },
    }));
}

/** The crew on the About page */
export function crewLd(crew: { name: string; role: string; image: string }[]) {
    return {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "The Caimue crew",
        itemListElement: crew.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: { "@type": "Person", name: p.name, jobTitle: p.role, image: abs(p.image), worksFor: { "@id": ORG_ID } },
        })),
    };
}

/** Page metadata helper: one title, one description, a canonical URL, and matching Open Graph / X cards */
export function pageMeta(opts: { path: string; title: string; description: string; image?: string; imageAlt?: string }) {
    const image = { url: opts.image ?? "/og/home.jpg", width: 1200, height: 630, alt: opts.imageAlt ?? opts.title };
    return {
        title: opts.title,
        description: opts.description,
        alternates: { canonical: opts.path },
        openGraph: { title: opts.title, description: opts.description, url: opts.path, type: "website" as const, siteName: "Caimue", locale: "en_US", images: [image] },
        twitter: { card: "summary_large_image" as const, title: opts.title, description: opts.description, images: [image.url] },
    };
}
