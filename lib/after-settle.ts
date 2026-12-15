/**
 * Runs work once the page has settled: 1.5 s after the load event, or at once when the visitor scrolls, taps or
 * presses a key (14 Dec 2026 speed pass). Used for media below the fold and the hero reel, so their bytes never
 * compete with the fonts, styles and scripts the first paint needs. One shared trigger for the whole page.
 */
const WAKE = ["scroll", "pointerdown", "keydown", "touchstart"] as const;
let settled: Promise<void> | null = null;

export function afterSettle(): Promise<void> {
    if (settled) return settled;
    settled = new Promise<void>((resolve) => {
        let timer = 0;
        const go = () => {
            window.clearTimeout(timer);
            window.removeEventListener("load", afterLoad);
            WAKE.forEach((e) => window.removeEventListener(e, go));
            resolve();
        };
        const afterLoad = () => {
            timer = window.setTimeout(go, 1500);
        };
        WAKE.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));
        if (document.readyState === "complete") afterLoad();
        else window.addEventListener("load", afterLoad, { once: true });
    });
    return settled;
}
