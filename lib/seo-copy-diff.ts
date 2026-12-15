/**
 * DEVELOPMENT ONLY. The 14 Dec 2026 SEO copy pass, field by field: what each changed text says now and what it said
 * before. components/dev/SeoDiffOverlay.tsx reads this on `npm run dev` to outline every changed field on the page;
 * hover one to see its old wording, or step through them with the panel. Production never loads this file.
 * `now` must match the rendered text exactly (whitespace aside). `context` picks one match when the same words appear
 * on several cards (text near the field that is unique to its card).
 */
import { LIBRARY, posterAlt } from "@/lib/films";

export type SeoChange = {
    path: string | string[]; // the page, or the pages it appears on
    kind: "text" | "added" | "alt" | "title" | "description";
    now: string;
    was: string; // "" for a line that did not exist before
    why: string;
    context?: string;
};

const OLD_POSTER_ALT = (title: string) => `${title} poster`;
const HERO_POSTERS = ["Vishudha Sakshi", "ADS-369", "Malsya Mandooka Mahamaham", "Welcome Home", "Smile!", "Live a Little", "Harinarayana Kudu Charitham"];
const HERO_FILE_TITLE: Record<string, string> = { "ADS-369": "ADS-369 Part 1" }; // the hero used the file name
const lib = (title: string) => LIBRARY.find((t) => t.title === title)!;

export const SEO_CHANGES: SeoChange[] = [
    // ---------------- Home ----------------
    {
        path: "/", kind: "description",
        was: "Caimue is a digital entertainment company making micro-series, short films and feature films in Tamil and Malayalam, with new artists and brands.",
        now: "Caimue makes Tamil and Malayalam micro-series, short films and a first Malayalam feature: 2M+ organic views, 20+ original short films, 15+ brand collaborations.",
        why: "Google shows this under the link. Real numbers in the snippet win more clicks and are what AI answers quote",
    },
    {
        path: "/", kind: "text",
        was: "Brand collaborations, written into the story.",
        now: "Brand collaborations with Piqual, Hael, XIME and more, written into the story.",
        why: "Names the real brands (the three in the card's picture). Named facts are what AI answers are built from",
    },
    {
        path: "/", kind: "text",
        was: "Artists discovered: writers, directors and actors.",
        now: "Artists discovered: writers, directors and actors who made their first work with us.",
        why: "Says what 'discovered' means, in the words the About story already uses",
    },
    {
        path: "/", kind: "text",
        was: "Four formats from one studio, on homegrown channels that each have their own audience.",
        now: "Four formats from one studio, on homegrown YouTube channels that each have their own audience.",
        why: "Says where the channels are (YouTube). The channel cards right below already give each language",
    },
    {
        path: "/", kind: "text",
        was: "Vertical, made for the phone. One to two minute episodes that end on a hook, released as a season you can binge on Reels and Shorts.",
        now: "Vertical micro-dramas, made for the phone. One to two minute episodes that end on a hook, released as a season you can binge on Reels and Shorts.",
        why: "'Micro-drama' is the word India's industry and press use in 2026 (Story TV, Sun NXT Shorts, KadhaiShorts)",
    },
    {
        path: "/", kind: "text",
        was: "Our first Malayalam feature. Everything we make on the small screen is leading here.",
        now: "Our first Malayalam feature film. Everything we make on the small screen is leading here.",
        why: "'Feature film' is the searched phrase",
    },
    {
        path: "/", kind: "text",
        was: "TeqDots and Startup Musings. Documentary-style conversations on how companies get built, in English.",
        now: "TeqDots and Startup Musings. Documentary-style conversations with founders on how companies get built, in English.",
        why: "Says who the conversations are with, matching 'founder stories'",
    },
    {
        path: ["/", "/originals"], kind: "text",
        was: "Original Tamil shorts and micro-series, made in Chennai.",
        now: "Original Tamil short films and micro-series, made in Chennai.",
        why: "'Tamil short films' is how people search; 'shorts' reads as YouTube Shorts",
    },
    {
        path: "/", kind: "text",
        was: "Looking to tell your story through content that people actually want to watch? We help brands create meaningful video content and integrate into stories naturally.",
        now: "Looking to tell your story through content that people actually want to watch? We write your brand into micro-series and films in Tamil, Malayalam and English, as part of the story.",
        why: "Keeps the 'Looking to…?' opening. The vague second sentence now names the real services and languages",
    },
    {
        path: "/", kind: "text",
        was: "Are you an upcoming artist? Do you have talent in acting, writing scripts, directing, or shooting? We discover individual artists and bring them together to create films under our production. Reach out.",
        now: "Are you an upcoming artist? Do you have talent in acting, writing scripts, directing, shooting, editing or music? Send us your work, no agents needed. If it fits a story on our slate, we call you.",
        why: "Keeps the 'Are you…?' questions. Adds editing and music and says what happens next (both from the For Artists page)",
    },
    ...HERO_POSTERS.map((t): SeoChange => ({
        path: "/", kind: "alt", was: OLD_POSTER_ALT(HERO_FILE_TITLE[t] ?? t), now: posterAlt(lib(t)),
        why: "Image description with language and format, for Google Images and AI readers",
    })),
    ...["Welcome Home", "Malsya Mandooka Mahamaham", "Smile!"].map((t): SeoChange => ({
        path: "/", kind: "alt", was: t, now: posterAlt(lib(t)),
        why: "Image description with language and format, for Google Images and AI readers",
    })),

    // ---------------- Originals ----------------
    {
        path: "/originals", kind: "title",
        was: "Caimue Originals | Tamil and Malayalam Micro-Series, Short Films",
        now: "Watch Tamil and Malayalam Short Films | Caimue Originals",
        why: "Starts with what people type ('watch Malayalam short films'); 56 characters, so Google shows all of it",
    },
    {
        path: "/originals", kind: "description",
        was: "Watch Caimue Originals: Tamil and Malayalam short films and micro-series, and English founder stories, on our channels Ennitto, Ennamo and TeqDots.",
        now: "Watch Caimue Originals: Malayalam and Tamil short films, micro-series and founder stories on YouTube, on our channels Ennitto, Ennamo and TeqDots.",
        why: "Adds where they play (YouTube)",
    },
    {
        path: "/originals", kind: "added", was: "",
        now: "Tamil and Malayalam short films, micro-series and founder stories by Caimue, released on Ennitto, Ennamo and TeqDots.",
        why: "The page had only 'Our Originals' at the top. One plain line says what the library is before anything else",
    },
    {
        path: "/originals", kind: "text", context: "Welcome Home",
        was: "Malayalam · Short film · 100K views & counting",
        now: "Malayalam · Short film · 1 Lakh+ views",
        why: "Same number, written like the other films (1 Lakh = 100K)",
    },
    {
        path: "/originals", kind: "text",
        was: "Malayalam",
        now: "Malayalam feature film",
        why: "Says the untitled project is a feature film",
    },
    {
        path: "/originals", kind: "text",
        was: "Homegrown channels, each with its own audience.",
        now: "Homegrown YouTube channels, each with its own audience.",
        why: "Says where the channels are (YouTube). The cards below give each channel's language",
    },
    ...LIBRARY.map((t): SeoChange => ({
        path: "/originals", kind: "alt", was: OLD_POSTER_ALT(t.title), now: posterAlt(t),
        why: "Image description with language and format, for Google Images and AI readers",
    })),

    // ---------------- For Brands ----------------
    {
        path: "/for-brands", kind: "title",
        was: "Brand Micro-Series, Brand Films and Corporate Video | Caimue",
        now: "Branded Micro-Series and Films in Tamil and Malayalam | Caimue",
        why: "'Branded' is the word buyers of this work search with, plus the two languages",
    },
    {
        path: "/for-brands", kind: "description",
        was: "Caimue writes brands into micro-series and films that audiences choose to watch. Brand series, brand films and corporate video in Tamil, Malayalam and English.",
        now: "Caimue writes brands into Tamil and Malayalam micro-series, brand films and corporate video. 15+ brand collaborations, and 2M+ organic views on our films.",
        why: "Proof in the snippet: two real numbers",
    },
    {
        path: "/for-brands", kind: "added", was: "",
        now: "Branded micro-series, brand films and corporate video in Tamil, Malayalam and English, for brands in India and the US.",
        why: "The page had only the slogan at the top. One plain line says what Caimue does for brands, where and in which languages",
    },
    {
        path: "/for-brands", kind: "text",
        was: "Vertical, one to two minutes, a hook at the end of every episode. Built for how people watch now.",
        now: "Vertical, one to two minutes, a hook at the end of every episode. Built for how people watch now, on Reels and Shorts.",
        why: "Names the platforms",
    },
    {
        path: "/for-brands", kind: "text",
        was: "The brand is part of the plot. Viewers follow the story and take the brand with them.",
        now: "The brand is part of the plot. Viewers follow the story and take the brand with them. Our films reached 2M+ organic views with zero ad spend.",
        why: "A real number near the top of the page. Statistics are among the strongest signals for being quoted by AI",
    },
    {
        path: "/for-brands", kind: "text",
        was: "An original vertical series set in your brand's world.",
        now: "An original vertical series, or micro-drama, set in your brand's world.",
        why: "Adds the industry's word for the format",
    },
    {
        path: "/for-brands", kind: "text",
        was: "Your brand written into one of our originals, or a short film of its own.",
        now: "Your brand written into one of our originals as a brand integration, or a short film of its own.",
        why: "'Brand integration' is the trade term people search for",
    },
    {
        path: "/for-brands", kind: "added", was: "",
        now: "Brands we have worked with include Ignitho, Aventei, Piqual, Hael, XIME, Prodeify, Talentou and Nuivio.",
        why: "The logos are pictures; AI tools that read the page live only see text. Now the names are readable",
    },
    {
        path: "/for-brands", kind: "added", was: "",
        now: "What is a brand micro-series?",
        why: "New question, answered only from the service list on this page. 'What is…' is how people ask AI",
    },
    {
        path: "/for-brands", kind: "added", was: "",
        now: "Do you work with brands outside India?",
        why: "New question, answered only from facts on the site (US companies, India and the US, three offices)",
    },
    {
        path: "/for-brands", kind: "text",
        was: "On your handles, on our channels, or both. We plan the release with you.",
        now: "On your handles, on our channels Ennitto and Ennamo, or both. We plan the release with you.",
        why: "Names the channels",
    },

    // ---------------- For Artists ----------------
    {
        path: "/for-artists", kind: "title",
        was: "For Actors, Writers and Directors | Caimue",
        now: "Auditions for Tamil and Malayalam Actors and Writers | Caimue",
        why: "'Audition' is the word actors search; the languages say who it is for",
    },
    {
        path: "/for-artists", kind: "added", was: "",
        now: "We are looking for Tamil and Malayalam actors, writers, directors, DOPs, editors and musicians. 25+ artists started with us.",
        why: "The page had only the slogan at the top. One plain line says who we want, with a real number (the About story: 25+ artists made their first work with us). 'No agents needed' stays in the first step below",
    },
    {
        path: "/for-artists", kind: "text",
        was: "Fresh faces and trained ones. Tamil or Malayalam. Send a reel or a one-minute self-tape.",
        now: "Fresh faces and trained ones. Tamil or Malayalam. Send a reel or a one-minute self-tape to audition.",
        why: "One word added: 'audition', the word actors search for",
    },
    {
        path: "/for-artists", kind: "text",
        was: "People who can tell a story in sixty seconds, and people with a feature script in the drawer.",
        now: "People who can tell a story in sixty seconds, and people with a feature script in the drawer. Tamil or Malayalam.",
        why: "Same line, with the languages, like the Actors card",
    },
    {
        path: "/for-artists", kind: "text",
        was: "A micro-series or a short. Real set, real release.",
        now: "A micro-series or a short. Real set, real release on Ennitto or Ennamo.",
        why: "Says where the release happens",
    },

    // ---------------- Contact ----------------
    {
        path: "/contact", kind: "text",
        was: "Partner with a digital entertainment company. Let's create stories that matter.",
        now: "Partner with a digital entertainment company making Tamil and Malayalam films. Let's create stories that matter.",
        why: "Same opening and close. The page now says what Caimue makes, in which languages",
    },
    {
        path: "/contact", kind: "added", was: "",
        now: "Make a film, grow your brand, invest or join us. Our films have 2M+ organic views; 15+ brands work with us.",
        why: "The scorecard found no real number on this page. One line names the four topics and two facts already on the site",
    },
    {
        path: "/contact", kind: "text",
        was: "Three Cities. One Vision.",
        now: "Three Cities, One Vision",
        why: "Same words; headings on this site have no full stops",
    },
    {
        path: "/contact", kind: "text",
        was: "Powered by teams working across continents to deliver world-class results.",
        now: "Powered by teams in Tampa, Chennai and London, working across continents to deliver world-class results.",
        why: "Names the three cities in the text, not only on the cards",
    },
    {
        path: "/contact", kind: "added", was: "",
        now: "Watch our Malayalam films on Ennitto, our Tamil films on Ennamo and founder stories on TeqDots, all on YouTube. Follow Caimue on LinkedIn and Instagram.",
        why: "From the copy doc (Contact, 'Below': channel and LinkedIn links). Links the site to its channels and profiles for Google and AI engines, and lifts the page past 250 words",
    },
];
