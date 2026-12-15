"use client";

import { useEffect, useRef } from "react";
import { afterSettle } from "@/lib/after-settle";

/**
 * An <img> for pictures below the fold that starts loading once the page has settled (lib/after-settle.ts;
 * 14 Dec 2026 speed pass). Chrome starts plain lazy images up to ~1,250px below the screen, so on phones these
 * downloaded alongside the first paint. The element is in the HTML from the start (alt text, width/height for
 * its shape); only src/srcset wait. After that it is an ordinary lazy image. The cards these sit in animate in
 * when scrolled to, and a scroll starts the load at once, so the pictures are there before they show.
 * Hidden until it has a source (globals.css: img[data-defer]:not([src])), so no alt text flashes.
 */
export function DeferredImg({ src, srcSet, sizes, ...rest }: React.ImgHTMLAttributes<HTMLImageElement> & { src: string }) {
    const ref = useRef<HTMLImageElement>(null);

    useEffect(() => {
        const img = ref.current;
        if (!img) return;
        let live = true;
        afterSettle().then(() => {
            if (!live) return;
            if (sizes) img.sizes = sizes;
            if (srcSet) img.srcset = srcSet;
            img.src = src;
        });
        return () => {
            live = false;
        };
    }, [src, srcSet, sizes]);

    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img ref={ref} data-defer="" loading="lazy" decoding="async" {...rest} />;
}
