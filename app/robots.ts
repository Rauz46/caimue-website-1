import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/**
 * robots.txt (4 Dec 2026). Every search engine and every AI answer engine may crawl the whole public site, so
 * Caimue can be found in Google and Bing and cited by ChatGPT, Perplexity, Claude, Gemini, Copilot and Apple
 * Intelligence. Only the design lab (/hero-lab, also noindex) is kept out.
 *
 * NOTE: caimue.com sits behind Cloudflare, whose "managed robots.txt" and "Block AI bots" settings were blocking
 * GPTBot, ClaudeBot, PerplexityBot, Google-Extended and others (robots rules plus 403 responses). Those settings
 * must be switched off in the Cloudflare dashboard, or they override this file.
 */
const AI_AND_SEARCH_BOTS = [
    // OpenAI / ChatGPT
    "GPTBot", "OAI-SearchBot", "ChatGPT-User",
    // Anthropic / Claude
    "ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai",
    // Perplexity
    "PerplexityBot", "Perplexity-User",
    // Google (search, Gemini and AI Overviews grounding)
    "Googlebot", "Googlebot-Image", "Google-Extended",
    // Microsoft (Bing, Copilot, ChatGPT search)
    "Bingbot",
    // Apple (Siri, Spotlight, Apple Intelligence)
    "Applebot", "Applebot-Extended",
    // Others that feed answer engines
    "DuckAssistBot", "YouBot", "cohere-ai", "MistralAI-User", "CCBot",
];

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            { userAgent: "*", allow: "/", disallow: ["/hero-lab"] },
            { userAgent: AI_AND_SEARCH_BOTS, allow: "/", disallow: ["/hero-lab"] },
        ],
        sitemap: `${SITE_URL}/sitemap.xml`,
        host: SITE_URL,
    };
}
