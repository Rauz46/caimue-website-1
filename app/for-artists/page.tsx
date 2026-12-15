import type { Metadata } from "next";
import { Drama, PenLine, Clapperboard, Scissors } from "lucide-react";
import { AudienceHero, AudienceSection, SectionHead, AudienceCard } from "@/components/audience/AudienceParts";
import { BrandProcess } from "@/components/audience/BrandProcess";
import { PerkStrip } from "@/components/audience/PerkStrip";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageLd, pageMeta } from "@/lib/seo";

// Copy: reference/content/v7-content/Caimue_Film_Website_Copy.docx, "For Artists page" (word for word; headings in Title Case).
// Banners 2-4 have no heading in the doc, so each uses its banner name; the form uses the hero button's words.
// Left out until confirmed (yellow in the doc): the payment-terms line under What You Get.
const TITLE = "Auditions for Tamil and Malayalam Actors and Writers | Caimue";
const DESCRIPTION =
    "Your first break could be a one-minute episode. Caimue is looking for actors, writers, directors and DOPs, editors and musicians in Tamil and Malayalam.";

export const metadata: Metadata = pageMeta({ path: "/for-artists", title: TITLE, description: DESCRIPTION, image: "/og/for-artists.jpg", imageAlt: "Caimue for artists" });

const ICON = { size: 22, strokeWidth: 2 };

export default function ForArtistsPage() {
    return (
        <div className="min-h-screen">
            <JsonLd data={pageLd({ path: "/for-artists", name: TITLE, description: DESCRIPTION, crumbs: [{ name: "For Artists", path: "/for-artists" }] })} />
            <AudienceHero
                title={<>Your First Break Could Be <em>A One-Minute Episode</em></>}
                sub="We are looking for Tamil and Malayalam actors, writers, directors, DOPs, editors and musicians. 25+ artists started with us."
            />

            {/* Who we are looking for */}
            <AudienceSection tone="tint">
                <SectionHead title="Who We Are Looking For" />
                <div className="au-cards au-cards--4">
                    {/* people: free Pexels stock models, cut out (public/people/artists/SOURCES.md) */}
                    <AudienceCard tone="purple" icon={<Drama {...ICON} />} title="Actors"
                        text="Fresh faces and trained ones. Tamil or Malayalam. Send a reel or a one-minute self-tape to audition."
                        person={{ src: "/people/artists/actor-2.webp", alt: "A young woman in a white blouse reading her script", priority: true }} />
                    <AudienceCard tone="pink" icon={<PenLine {...ICON} />} title="Writers"
                        text="People who can tell a story in sixty seconds, and people with a feature script in the drawer. Tamil or Malayalam."
                        person={{ src: "/people/artists/writer-2.webp", alt: "A man in a black hoodie writing in a notepad" }} />
                    <AudienceCard tone="orange" icon={<Clapperboard {...ICON} />} title="Directors And DOPs"
                        text="Show us something you shot. A short, a reel, a music video."
                        person={{ src: "/people/artists/dop-3.webp", alt: "A camera operator in a black turtleneck holding a gimbal camera rig" }} />
                    <AudienceCard tone="yellow" icon={<Scissors {...ICON} />} title="Editors And Musicians"
                        text="Fast hands and a feel for rhythm. Vertical editing is a plus."
                        person={{ src: "/people/artists/editor-2.webp", alt: "A grey-bearded man listening on studio headphones" }} />
                </div>
            </AudienceSection>

            {/* How it works */}
            <AudienceSection tone="white">
                <SectionHead title="How It Works" />
                {/* the For Brands process cards, with the artist's four scenes (BrandProcess set="artist") */}
                <BrandProcess set="artist" steps={[
                    { title: "Send Your Work", text: "Fill the form with links. No agents needed." },
                    { title: "We Meet", text: "If it fits a story on our slate, we call you." },
                    { title: "We Make Something Small", text: "A micro-series or a short. Real set, real release on Ennitto or Ennamo." },
                    { title: "You Grow With Us", text: "The people who do well on the small screen are the ones we take to the feature." },
                ]} />
            </AudienceSection>

            {/* What you get */}
            <AudienceSection tone="tint">
                <SectionHead title="What You Get" />
                {/* the perks as frames on a strip of film (PerkStrip) */}
                <PerkStrip perks={[
                    { text: "Credit on every release" },
                    { text: "Work published on Ennitto and Ennamo" },
                    { text: "A path from micro‑series to short film to feature" },
                ]} />
            </AudienceSection>
        </div>
    );
}
