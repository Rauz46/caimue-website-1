"use client";

import { useEffect, useRef } from "react";
import { afterSettle } from "@/lib/after-settle";

type Source = { src: string; type: string; media?: string };

/**
 * A muted looping <video> whose files only start downloading once the page is up (14 Dec 2026 speed pass).
 * With src set in the HTML, the browser fetched the hero reel (1.6 MB on phones) alongside the fonts, styles and
 * scripts the first paint needs. It now starts 1.5 s after the load event, or at once when the visitor scrolls,
 * taps or presses a key. Until then the poster / CSS still frame shows the reel's own first frame, so nothing
 * visibly changes. Each <source media> still picks the file for the screen size, and screens no source matches
 * download nothing. Reduced-motion visitors keep the still frame and download no video at all.
 */
export function DeferredVideo({ sources, className, poster }: { sources: Source[]; className?: string; poster?: string }) {
    const ref = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const v = ref.current;
        if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let live = true;
        afterSettle().then(() => {
            if (!live) return;
            v.querySelectorAll<HTMLSourceElement>("source[data-src]").forEach((s) => {
                s.src = s.dataset.src!;
            });
            v.load();
            v.play().catch(() => {});
        });
        return () => {
            live = false;
        };
    }, []);

    return (
        <video ref={ref} className={className} poster={poster} autoPlay muted loop playsInline preload="none" aria-hidden>
            {sources.map((s) => (
                <source key={s.src} data-src={s.src} type={s.type} media={s.media} />
            ))}
        </video>
    );
}
