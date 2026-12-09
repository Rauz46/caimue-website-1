import type { MetadataRoute } from "next";
import { SITE_URL, abs } from "@/lib/seo";
import { LIBRARY } from "@/lib/films";
import { allTeam } from "@/lib/crew";

/**
 * sitemap.xml (4 Dec 2026): the eight live pages, with the images each one shows (film posters, crew portraits,
 * artist photos) so they can surface in image search. Legacy routes redirect and are left out.
 * Update LAST_UPDATED when page content changes.
 */
const LAST_UPDATED = new Date("2026-12-04");

export default function sitemap(): MetadataRoute.Sitemap {
    const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly", images: string[] = []) => ({
        url: `${SITE_URL}${path}`,
        lastModified: LAST_UPDATED,
        changeFrequency,
        priority,
        ...(images.length ? { images: images.map(abs) } : {}),
    });
    const posters = LIBRARY.filter((t) => !t.remote).map((t) => t.poster);
    return [
        page("/", 1, "weekly", ["/og/home.jpg", ...posters.slice(0, 6)]),
        page("/originals", 0.9, "weekly", posters),
        page("/for-brands", 0.9, "monthly", ["/og/for-brands.jpg"]),
        page("/for-artists", 0.9, "monthly", ["/people/artists/actor-2.webp", "/people/artists/writer-2.webp", "/people/artists/dop-3.webp", "/people/artists/editor-2.webp", "/stock/artists/on-set.webp"]),
        page("/about", 0.8, "monthly", allTeam.map((p) => p.image)),
        page("/contact", 0.7, "yearly", ["/stock/offices/office-tampa-hq.webp", "/stock/offices/office-chennai-hq.webp", "/stock/offices/office-london-hq.webp"]),
        page("/privacy", 0.2, "yearly"),
        page("/terms", 0.2, "yearly"),
    ];
}
