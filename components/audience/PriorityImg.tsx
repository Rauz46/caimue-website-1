"use client";

/**
 * An eager, high-priority <img> for a page's largest image (11 Dec 2026 speed pass).
 * It is a client component on purpose: an eager <img> rendered by a server component makes React put a
 * preload hint into the page's RSC payload, and link prefetching then downloads the image on every other
 * page. From a client component the preload only goes into this page's own HTML.
 */
export default function PriorityImg(props: React.ImgHTMLAttributes<HTMLImageElement>) {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} loading="eager" fetchPriority="high" />;
}
