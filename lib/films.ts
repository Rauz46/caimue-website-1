/**
 * The Originals library (moved here from app/originals/page.tsx on 4 Dec 2026 so the page and the SEO data — the
 * structured data, the sitemap, llms.txt — read one list). Real titles, posters and links already in this repo.
 */
export type Format = "Micro-series" | "Short films" | "Feature films" | "Founder stories";
export type Language = "Tamil" | "Malayalam" | "English";

export type Title = {
  title: string;
  poster: string;
  remote?: boolean; // YouTube thumbnail, served as a plain <img>
  language: Language;
  format: Format;
  meta?: string; // runtime, parts or views, only where the repo has a real value
  href: string;
};

export const ENNITTO = "https://www.youtube.com/@ennitto";
export const ENNAMO = "https://www.youtube.com/channel/UCXWl6JIzlHIJCYbaCvV_VFg";
const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

export const LIBRARY: Title[] = [
  { title: "Nadha Nee Varum Kaalocha Kelkuvaan", poster: "/images/Movies/Nadha Nee Varum Kaalocha Kelkuvaan.jpg", language: "Malayalam", format: "Short films", meta: "1 Lakh+ views", href: yt("HlRkj5mbEM8") },
  { title: "Harinarayana Kudu Charitham", poster: "/images/Movies/Harinarayana Kudu Charitham.jpg", language: "Malayalam", format: "Short films", meta: "3 Lakhs+ views", href: ENNITTO },
  { title: "Vishudha Sakshi", poster: "/images/Movies/Vishudha Sakshi.jpg", language: "Malayalam", format: "Short films", meta: "1 Lakh+ views", href: ENNITTO },
  { title: "Welcome Home", poster: "/images/Movies/Welcome Home.jpg", language: "Malayalam", format: "Short films", meta: "100K views & counting", href: ENNITTO },
  { title: "ADS-369", poster: "/images/Movies/ADS-369 Part 1.jpg", language: "Malayalam", format: "Short films", meta: "4 parts", href: ENNITTO },
  { title: "Malsya Mandooka Mahamaham", poster: "/images/Movies/Malsya Mandooka Mahamaham.jpg", language: "Malayalam", format: "Short films", href: ENNITTO },
  { title: "Smile!", poster: "/images/Movies/Smile!.jpg", language: "Malayalam", format: "Short films", href: ENNITTO },
  { title: "Pazhampori", poster: "/images/Movies/Pazhampori.jpg", language: "Malayalam", format: "Short films", href: ENNITTO },
  { title: "Live a Little", poster: "/images/Movies/Live a Little.jpg", language: "Tamil", format: "Short films", href: yt("UbEN3ahOKcI") },
  { title: "Kadhal GPT", poster: "/images/Movies/Kadhal GPT.webp", language: "Tamil", format: "Short films", href: ENNAMO },
  { title: "Inside Piqual — Episode 1", poster: thumb("zwhRON7SIPU"), remote: true, language: "English", format: "Founder stories", href: yt("zwhRON7SIPU") },
  { title: "Piqual in Action — A Real Day Inside a Startup", poster: thumb("PRvikFx6kU4"), remote: true, language: "English", format: "Founder stories", href: yt("PRvikFx6kU4") },
  { title: "Real SaaS Product Debate — SimBFI × TeqDots", poster: thumb("f_Wn3YpgPcw"), remote: true, language: "English", format: "Founder stories", href: yt("f_Wn3YpgPcw") },
];
