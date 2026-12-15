import type { Metadata } from "next";
import { Smartphone, Languages, Eye, Clapperboard, Film, Briefcase } from "lucide-react";
import { AudienceHero, AudienceSection, SectionHead, AudienceCard, Faq, LogoStrip } from "@/components/audience/AudienceParts";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqLd, pageLd, pageMeta, servicesLd } from "@/lib/seo";
import { BrandProcess } from "@/components/audience/BrandProcess";

// Copy: reference/content/v7-content/Caimue_Film_Website_Copy.docx, "For Brands page" (word for word; headings in Title Case).
// Left out until confirmed (yellow in the doc): the case cards under Proof and the starting-price note in the FAQ.
const TITLE = "Branded Micro-Series and Films in Tamil and Malayalam | Caimue";
const DESCRIPTION =
    "Caimue writes brands into Tamil and Malayalam micro-series, brand films and corporate video. 15+ brand collaborations, and 2M+ organic views on our films.";

export const metadata: Metadata = pageMeta({ path: "/for-brands", title: TITLE, description: DESCRIPTION, image: "/og/for-brands.jpg", imageAlt: "Caimue for brands" });

const ICON = { size: 22, strokeWidth: 2 };

// the FAQ and the three services, shared by the page and its structured data (4 Dec 2026)
const FAQ = [
    { q: "What is a brand micro-series?", a: "An original vertical series set in your brand's world: 5 to 10 episodes of 1 to 2 minutes. We write, cast, shoot, edit and release it, then report on how it performed." },
    { q: "What does it cost?", a: "It depends on format, episodes and cast. Tell us your budget and we will shape the series to fit it." },
    { q: "Which languages?", a: "Tamil and Malayalam are our home. We also make English content for founder stories and for US companies." },
    { q: "Do you work with brands outside India?", a: "Yes. We make English content for US companies, and corporate and founder films for India and the US, with teams in Tampa, Chennai and London." },
    { q: "Where does it release?", a: "On your handles, on our channels Ennitto and Ennamo, or both. We plan the release with you." },
    { q: "Who owns the content?", a: "Work made for your brand is yours. Our originals with your brand inside stay on our channels." },
    { q: "How long does it take?", a: "A brand micro-series usually takes three to five weeks from brief to first episode. A brand film takes two to three weeks." },
];
const SERVICES = [
    { name: "Brand Micro-Series", description: "An original vertical series, or micro-drama, set in your brand's world.", includes: ["Concept and scripts", "5 to 10 episodes of 1 to 2 minutes", "Cast and shoot", "Edit, subtitles, thumbnails", "Release on your handles and ours", "Performance report"] },
    { name: "Brand Films And Integrations", description: "Your brand written into one of our originals as a brand integration, or a short film of its own.", includes: ["Story placement or a 3 to 8 minute film", "Release on Ennitto or Ennamo", "Cut-downs for Reels and Shorts"] },
    { name: "Corporate And Founder Films", description: "Company films, founder stories and launch videos for India and the US.", includes: ["Script", "Shoot or remote capture", "Edit and motion graphics", "Versions for website, LinkedIn and events"] },
];


const LOGOS = [
    { src: "/logos/loglos/Ignitho-Updated-Logo.png", name: "Ignitho" },
    { src: "/logos/loglos/aventei.png", name: "Aventei" },
    { src: "/logos/loglos/piqual.png", name: "Piqual" },
    { src: "/logos/loglos/hael.png", name: "Hael" },
    { src: "/logos/loglos/xime.png", name: "XIME" },
    { src: "/logos/loglos/Prodeify-logo-final-768x280-1.png", name: "Prodeify" },
    { src: "/logos/loglos/cropped-Talentou-3.png", name: "Talentou" },
    { src: "/logos/loglos/Nuivio.png", name: "Nuivio" },
];

export default function ForBrandsPage() {
    return (
        <div className="min-h-screen">
            <JsonLd data={[...pageLd({ path: "/for-brands", name: TITLE, description: DESCRIPTION, crumbs: [{ name: "For Brands", path: "/for-brands" }] }), faqLd(FAQ), ...servicesLd(SERVICES)]} />
            <AudienceHero
                title={<>Your Brand, <em>As A Series People Follow</em></>}
                sub="Branded micro-series, brand films and corporate video in Tamil, Malayalam and English, for brands in India and the US."
            />

            {/* Why story */}
            <AudienceSection tone="tint">
                <SectionHead title="Attention Is Earned, One Episode At A Time" />
                <div className="au-cards au-cards--3">
                    <AudienceCard tone="purple" icon={<Smartphone {...ICON} />} title="Made For The Phone"
                        text="Vertical, one to two minutes, a hook at the end of every episode. Built for how people watch now, on Reels and Shorts." />
                    <AudienceCard tone="yellow" icon={<Languages {...ICON} />} title="In Their Language"
                        text="Tamil and Malayalam, written by people who live in the culture, not translated into it." />
                    <AudienceCard tone="orange" icon={<Eye {...ICON} />} title="Watched, Not Skipped"
                        text="The brand is part of the plot. Viewers follow the story and take the brand with them. Our films reached 2M+ organic views with zero ad spend." />
                </div>
            </AudienceSection>

            {/* What we make for brands */}
            <AudienceSection tone="white">
                <SectionHead title="Three Ways To Work With Us" />
                <div className="au-cards au-cards--3">
                    <AudienceCard tone="purple" icon={<Clapperboard {...ICON} />} title={SERVICES[0].name}
                        text={SERVICES[0].description} listLabel="What you get"
                        list={SERVICES[0].includes} />
                    <AudienceCard tone="pink" icon={<Film {...ICON} />} title={SERVICES[1].name}
                        text={SERVICES[1].description} listLabel="What you get"
                        list={SERVICES[1].includes} />
                    <AudienceCard tone="orange" icon={<Briefcase {...ICON} />} title={SERVICES[2].name}
                        text={SERVICES[2].description} listLabel="What you get"
                        list={SERVICES[2].includes} />
                </div>
            </AudienceSection>

            {/* How it works */}
            <AudienceSection tone="tint">
                <SectionHead title="From Brief To Release In Weeks" />
                <BrandProcess steps={[
                    { photo: "/stock/process/brief.webp", alt: "A woman waving hello on a video call, her notebook open", title: "Brief", text: "One call. Your brand, your audience, what you want people to feel." },
                    { photo: "/stock/process/story.webp", alt: "Hands going through storyboard pages", title: "Story", text: "We come back with a concept, characters and an episode plan." },
                    { photo: "/stock/process/shoot.webp", alt: "A clapperboard held up on set", title: "Shoot", text: "Our cast and crew, or yours. AI-first production keeps it fast and lean." },
                    { photo: "/stock/process/release.webp", alt: "A man on a couch smiling at his phone", title: "Release", text: "On your channels and ours, planned episode by episode." },
                    { photo: "/stock/process/report.webp", alt: "Two women watching something on a phone together", title: "Report", text: "Views, watch time, shares and what the audience said." },
                ]} />
            </AudienceSection>

            {/* Proof */}
            <AudienceSection tone="white">
                <SectionHead title="15+ Brand Collaborations And Counting" sub="Brands we have worked with include Ignitho, Aventei, Piqual, Hael, XIME, Prodeify, Talentou and Nuivio." />
                <LogoStrip logos={LOGOS} />
            </AudienceSection>

            {/* FAQ */}
            <AudienceSection tone="tint">
                <SectionHead title="Questions Brands Ask" />
                <Faq items={FAQ} />
            </AudienceSection>
        </div>
    );
}
