"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Instagram, Linkedin } from "lucide-react";
import { HeroGrid } from "@/components/effects/HeroGrid";
import { FloatingScribbles } from "@/components/effects/FloatingScribbles";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";

import WorldMap from "@/components/ui/world-map";

// Dot locations for the world map
const locations = [
    {
        start: { lat: 27.9506, lng: -82.4572, label: "Tampa(HQ)" },
        end: { lat: 51.5074, lng: -0.1278, label: "London" },
    },
    {
        start: { lat: 51.5074, lng: -0.1278, label: "London" },
        end: { lat: 13.0827, lng: 80.2707, label: "Chennai" },
    },
];

export function Footer() {
    return (
        <footer className="relative bg-white overflow-hidden">
            {/* FANCY A CHAT SECTION - HERO STYLE */}
            <section className="cv-auto relative min-h-[400px] md:h-[450px] flex items-center overflow-hidden" style={{ containIntrinsicSize: "auto 450px" }}>
                <BackgroundGradientAnimation
                    autoMove
                    blendingValue="normal" // violet on violet: hard-light looked identical but doubled the GPU cost
                    maskImage="linear-gradient(to right, transparent 0%, transparent 42%, black 72%)"
                    containerClassName="absolute inset-0 z-0"
                    // same colours as the hero (BrandGround)
                    firstColor="124, 58, 237"
                    secondColor="109, 40, 217"
                    thirdColor="91, 33, 182"
                    fourthColor="126, 34, 206"
                    fifthColor="107, 33, 168"
                    pointerColor="124, 58, 237"
                    gradientBackgroundStart="rgb(46, 16, 101)"
                    gradientBackgroundEnd="rgb(59, 7, 100)"
                />

                <HeroGrid className="opacity-30 z-10" />
                <FloatingScribbles color="text-white/20" className="z-10" />

                <div className="container relative z-20">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="max-w-xl mx-auto lg:mx-0 flex flex-col items-center lg:items-start text-center lg:text-left">
                            <motion.h2
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="font-serif text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight drop-shadow-2xl !text-white"
                            >
                                Fancy a chat?
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="text-white/90 text-lg md:text-xl mb-10 leading-relaxed max-w-lg font-medium drop-shadow-lg"
                            >
                                Discover how Caimue drives stories with impact. Teams in the US, UK, and India are ready to connect.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                            >
                                <Link
                                    href="/contact"
                                    className="inline-flex w-fit px-10 py-5 bg-white text-[#4C1D95] font-bold text-lg rounded-full hover:bg-gray-50 transition-colors flex items-center gap-3"
                                >
                                    Start a Conversation <ArrowRight size={20} />
                                </Link>
                            </motion.div>
                        </div>

                        {/* Dynamic World Map */}
                        <div className="hidden lg:block w-full">
                            <WorldMap dots={locations} lineColor="#FF0000" />
                        </div>
                    </div>
                </div>
            </section>

            {/* WHITE PLAIN BOTTOM FOOTER - NAVBAR STYLE */}
            <div className="bg-white py-10">
                <div className="container">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                        {/* LOGO + what Caimue is (v7 footer line) */}
                        <div className="flex flex-col items-center md:items-start gap-3 text-center md:text-left">
                            <Link href="/" className="cm-logo-link" aria-label="Caimue - Go to homepage">
                            <Image
                                src="/logos/finalized-logo/Caimue-logo.svg"
                                alt="Caimue"
                                width={400}
                                height={104}
                                className="h-12 md:h-14 w-auto object-contain"
                            />
                            </Link>
                            <p className="text-[14px] text-gray-500 leading-snug md:whitespace-nowrap [text-wrap:balance]">
                                Caimue. A digital entertainment company. Tamil · Malayalam · English.
                            </p>
                        </div>

                        {/* RIGHT SIDE: Contact + Social Icons grouped together */}
                        <div className="flex flex-col lg:flex-row items-center gap-6">
                            <nav aria-label="Footer" className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2">
                                {[
                                    ["/originals", "Originals"],
                                    ["/for-brands", "For Brands"],
                                    ["/for-artists", "For Artists"],
                                    ["/about", "About"],
                                    ["/contact", "Contact"],
                                ].map(([href, label]) => (
                                    <Link key={href} href={href} className="whitespace-nowrap text-[15px] font-bold text-gray-800 hover:text-[var(--caimue-purple)] transition-colors">{label}</Link>
                                ))}
                            </nav>
                            <div className="flex items-center gap-4">
                                <a href="https://www.instagram.com/caimue_inc/" target="_blank" rel="noopener noreferrer" aria-label="Caimue on Instagram" className="w-11 h-11 rounded-md border border-gray-100 flex items-center justify-center text-gray-400 hover:text-[var(--caimue-purple)] hover:border-gray-200 transition-all bg-gray-50/50">
                                    <Instagram size={18} />
                                </a>
                                <a href="https://www.linkedin.com/company/caimue-inc" target="_blank" rel="noopener noreferrer" aria-label="Caimue on LinkedIn" className="w-11 h-11 rounded-md border border-gray-100 flex items-center justify-center text-gray-400 hover:text-[var(--caimue-purple)] hover:border-gray-200 transition-all bg-gray-50/50">
                                    <Linkedin size={18} />
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-[13px] font-medium">
                        <p>© 2026 Caimue. All rights reserved.</p>
                        <p className="text-center">
                            <a href="https://www.youtube.com/@ennitto" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">Ennitto</a>
                            {" · "}
                            <a href="https://www.youtube.com/channel/UCXWl6JIzlHIJCYbaCvV_VFg" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">Ennamo</a>
                            {" · "}
                            <a href="https://www.youtube.com/@TeqThots" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">TeqDots</a>
                            {" on YouTube and Instagram · Chennai"}
                        </p>
                        <div className="flex gap-8">
                            <Link href="/privacy" className="hover:text-gray-600 transition-colors">Privacy Policy</Link>
                            <Link href="/terms" className="hover:text-gray-600 transition-colors">Terms of Service</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
