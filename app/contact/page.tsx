"use client";

import React, { useState, useCallback } from "react";
import { HeroGrid } from "@/components/effects/HeroGrid";
import { BrandGround } from "@/components/ui/BrandGround";
import { FloatingScribbles } from "@/components/effects/FloatingScribbles";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Button as StatefulButton } from "@/components/ui/stateful-button";
import { SuccessModal } from "@/components/ui/SuccessModal";
import { OfficeCards } from "@/components/contact/OfficeCards";
import { TopicCards } from "@/components/contact/TopicCards";
import "./contact.css";


export default function ContactPage() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
    });
    const [showSuccess, setShowSuccess] = useState(false);
    const [submittedName, setSubmittedName] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev: any) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();

        try {
            const response = await fetch("https://formspree.io/f/mreapgye", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setSubmittedName(formData.firstName);
                setFormData({
                    firstName: "",
                    lastName: "",
                    email: "",
                    phone: "",
                    subject: "",
                    message: ""
                });
                setShowSuccess(true);
            } else {
                throw new Error("Form submission failed");
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            throw error; // Re-throw to allow StatefulButton to handle failure if needed
        }
    };

    return (
        <main className="min-h-screen flex flex-col font-sans">
            {/* --- SECTION 1: HERO (our design: brand ground, grid, scribbles, Urbanist) --- */}
            <section className="relative flex items-center justify-center overflow-hidden pt-32 pb-14 md:pt-36 md:pb-16">
                <BrandGround className="z-0" />
                <HeroGrid className="opacity-40 z-10 pointer-events-none" />
                <div className="absolute inset-0 bg-noise opacity-10 z-10 pointer-events-none" />
                <FloatingScribbles className="scale-75 origin-center opacity-80" />

                <div className="container mx-auto px-4 relative z-30 text-center flex flex-col items-center justify-center">
                    <h1 className="cm-in font-serif text-4xl! md:text-5xl! lg:text-6xl! font-bold !text-white leading-[1.15]! mb-0! tracking-tight">
                        Let&apos;s Collaborate
                    </h1>
                    <p className="cm-in mt-4 text-base md:text-lg !text-white/90 leading-relaxed font-medium max-w-2xl mx-auto">
                        Partner with a digital entertainment company making Tamil and Malayalam films. Let&apos;s create stories that matter.
                    </p>
                </div>
            </section>

            {/* --- SECTION 2: CONTENT AREA (Light Purple Theme) --- */}
            <section
                className="pt-20 pb-16 relative overflow-hidden"
                style={{ background: "linear-gradient(to bottom, #F5F0FF, #EDE7FF)" }}
            >
                {/* Checked grid texture */}
                <div
                    className="absolute inset-0 opacity-[0.05] pointer-events-none"
                    style={{
                        backgroundImage: `linear-gradient(#4C1D95 1px, transparent 1px), linear-gradient(90deg, #4C1D95 1px, transparent 1px)`,
                        backgroundSize: "40px 40px",
                    }}
                />

                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col-reverse lg:flex-row items-center lg:items-stretch gap-12 lg:gap-16 max-w-7xl mx-auto">

                        {/* Left Column: Creative Info — centered on mobile */}
                        <div className="flex-1 w-full space-y-8 lg:space-y-0 lg:flex lg:flex-col lg:gap-8 text-center lg:text-left">
                            {/* Heading with gradient accent */}
                            {/* entrances in CSS (fx-in), same motion as the framer versions, so nothing here waits for the
                                scripts (11 Dec 2026 speed pass) */}
                            <div className="fx-in" style={{ "--fx-y": "30px", "--fx-dur": ".7s" } as React.CSSProperties}>
                                {/* the homepage label pill (sentence case), 2 Dec */}
                                <span
                                    className="fx-in inline-flex items-center px-4 py-2 rounded-full mb-4 text-[13px] font-semibold"
                                    style={{ background: "#EAE0FB", color: "#5B299D", "--fx-x": "-10px", "--fx-y": "0px", "--fx-dur": ".5s", "--fx-delay": ".2s", "--fx-ease": "cubic-bezier(.22,1,.36,1)" } as React.CSSProperties}
                                >
                                    Get in touch
                                </span>
                                {/* the site's one section-heading style (cm-h2), accent words in solid brand purple, 2 Dec */}
                                <h2 className="cm-h2 font-serif">
                                    Ready to Get Your
                                    <br />
                                    <span className="text-[#5B299D]">Brand Noticed?</span>
                                </h2>
                                {/* the four topics and two facts in one line (14 Dec 2026 SEO copy pass): the page says what to
                                    write about and carries real numbers; the site's description size */}
                                <p className="mt-5 text-[#4A3F5C] text-base md:text-lg leading-relaxed">
                                    Make a film, grow your brand, invest or join us. Our films have 2M+ organic views; 15+ brands work with us.
                                </p>
                            </div>

                            {/* the four conversation topics: equal cards, one-line text, filling the column so it ends level with the form (2 Dec) */}
                            <div className="lg:flex-1 lg:flex lg:flex-col"><TopicCards /></div>
                        </div>

                        {/* Right Column: Contact Form */}
                        <div
                            style={{ "--fx-x": "20px", "--fx-y": "0px", "--fx-dur": ".6s", "--fx-delay": ".2s", "--fx-ease": "cubic-bezier(.22,1,.36,1)" } as React.CSSProperties}
                            className="fx-in w-full lg:w-[550px] bg-white rounded-[2.5rem] p-10 md:p-12 shadow-[0_20px_50px_rgba(76,29,149,0.05)] relative overflow-hidden border border-purple-100/50"
                        >
                            <form className="relative z-10 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="ct-firstName" className="text-sm font-bold text-neutral-600">First Name *</label>
                                        <input
                                            type="text"
                                            id="ct-firstName"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-[#fbfbfb] border border-neutral-100 rounded-xl px-5 py-4 text-neutral-900 font-medium focus:outline-none focus:border-purple-200 transition-all placeholder:text-neutral-300"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="ct-lastName" className="text-sm font-bold text-neutral-600">Last Name *</label>
                                        <input
                                            type="text"
                                            id="ct-lastName"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-[#fbfbfb] border border-neutral-100 rounded-xl px-5 py-4 text-neutral-900 font-medium focus:outline-none focus:border-purple-200 transition-all placeholder:text-neutral-300"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="ct-email" className="text-sm font-bold text-neutral-600">Email *</label>
                                        <input
                                            type="email"
                                            id="ct-email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-[#fbfbfb] border border-neutral-100 rounded-xl px-5 py-4 text-neutral-900 font-medium focus:outline-none focus:border-purple-200 transition-all placeholder:text-neutral-300"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="ct-phone" className="text-sm font-bold text-neutral-600">Phone Number *</label>
                                        <input
                                            type="tel"
                                            id="ct-phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-[#fbfbfb] border border-neutral-100 rounded-xl px-5 py-4 text-neutral-900 font-medium focus:outline-none focus:border-purple-200 transition-all placeholder:text-neutral-300"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="ct-subject" className="text-sm font-bold text-neutral-600">What&apos;s on your mind? *</label>
                                    <input
                                        type="text"
                                        id="ct-subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-[#fbfbfb] border border-neutral-100 rounded-xl px-5 py-4 text-neutral-900 font-medium focus:outline-none focus:border-purple-200 transition-all placeholder:text-neutral-300"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="ct-message" className="text-sm font-bold text-neutral-600">Message *</label>
                                    <textarea
                                        id="ct-message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={4}
                                        className="w-full bg-[#fbfbfb] border border-neutral-100 rounded-xl px-5 py-4 text-neutral-900 font-medium focus:outline-none focus:border-purple-200 transition-all placeholder:text-neutral-300 resize-none"
                                    ></textarea>
                                </div>

                                <div className="pt-4">
                                    <StatefulButton
                                        className="w-full sm:w-auto font-bold py-6 px-10 shadow-xl shadow-purple-200/50"
                                        onClick={async () => {
                                            await handleSubmit();
                                        }}
                                    >
                                        Send Message
                                    </StatefulButton>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- SECTION 3: THREE CITIES (our design: one heading size, 18px line, calm cards) --- */}
            <section className="cv-auto relative py-16 md:py-20 overflow-hidden bg-white">
                <div className="ct-grid-lines ct-grid-lines--soft" aria-hidden />
                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-12">
                        <h2 className="cm-rise cm-h2 font-serif">Three Cities, One Vision</h2>
                        <p className="mt-5 text-[#4A3F5C] text-base md:text-lg leading-relaxed max-w-2xl mx-auto [text-wrap:balance]">
                            Powered by teams in Tampa, Chennai and London, working across continents to deliver world-class results.
                        </p>
                    </div>

                    <OfficeCards />

                    {/* copy doc v7, Contact "Below": channel and profile links */}
                    <p className="ct-follow mt-10 text-center text-[#4A3F5C] text-base md:text-lg leading-relaxed max-w-2xl mx-auto [text-wrap:balance]">
                        Watch our Malayalam films on <a href="https://www.youtube.com/@ennitto" target="_blank" rel="noopener">Ennitto</a>, our Tamil films on{" "}
                        <a href="https://www.youtube.com/channel/UCXWl6JIzlHIJCYbaCvV_VFg" target="_blank" rel="noopener">Ennamo</a> and founder stories on{" "}
                        <a href="https://www.youtube.com/@TeqThots" target="_blank" rel="noopener">TeqDots</a>, all on YouTube. Follow Caimue on{" "}
                        <a href="https://www.linkedin.com/company/caimue-inc" target="_blank" rel="noopener">LinkedIn</a> and{" "}
                        <a href="https://www.instagram.com/caimue_inc/" target="_blank" rel="noopener">Instagram</a>.
                    </p>
                </div>
            </section>
            {/* Success Modal */}
            <SuccessModal
                isOpen={showSuccess}
                onClose={() => setShowSuccess(false)}
                senderName={submittedName}
            />
        </main>
    );
}
