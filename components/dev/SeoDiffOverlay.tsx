"use client";

/**
 * REVIEW ONLY: shows on dev.caimue.com and in local development, renders nothing anywhere else (www.caimue.com). Review aid for the 14 Dec 2026 SEO copy pass:
 * every field whose words changed gets a dashed yellow outline; hover it to see what it said before and why it
 * changed. The panel (bottom right) lists the page title and Google description, which are not on the page, and steps
 * through the changed fields one by one. The list of changes: lib/seo-copy-diff.ts.
 * It never touches the page's own elements: the outlines are drawn on a separate fixed layer.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { SeoChange } from "@/lib/seo-copy-diff";

// 15 Dec: also on the dev site so the owner can review the SEO copy there; never on www
const isReview = () => typeof window !== "undefined" && (process.env.NODE_ENV === "development" || window.location.hostname === "dev.caimue.com");
const norm = (s: string | null | undefined) => (s ?? "").replace(/[ ‑ ]/g, (c) => (c === "‑" ? "-" : " ")).replace(/\s+/g, " ").trim();

type Found = { change: SeoChange; el: Element };

function scan(changes: SeoChange[], skip: Element | null): { found: Found[]; missing: SeoChange[] } {
    const found: Found[] = [];
    const missing: SeoChange[] = [];
    const all = Array.from(document.body.querySelectorAll("*")).filter((el) => !(skip && skip.contains(el)) && !["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE"].includes(el.tagName));
    for (const c of changes) {
        if (c.kind === "title" || c.kind === "description") continue;
        let els: Element[];
        if (c.kind === "alt") {
            els = Array.from(document.querySelectorAll("img")).filter((img) => norm(img.getAttribute("alt")) === norm(c.now));
        } else {
            const want = norm(c.now);
            els = all.filter((el) => norm(el.textContent) === want);
            // keep the innermost element that holds the whole text
            els = els.filter((el) => !els.some((o) => o !== el && el.contains(o)));
            if (c.context) {
                els = els.filter((el) => {
                    let a: Element | null = el;
                    for (let i = 0; i < 4 && a; i++, a = a.parentElement) if (a.textContent?.includes(c.context!)) return true;
                    return false;
                });
            }
        }
        if (els.length) els.forEach((el) => found.push({ change: c, el }));
        else missing.push(c);
    }
    return { found, missing };
}

const LABEL: Record<SeoChange["kind"], string> = {
    text: "Before",
    added: "New: this line did not exist before",
    alt: "Image description before",
    title: "Page title before",
    description: "Google description before",
};

export function SeoDiffOverlay() {
    const path = usePathname();
    const [all, setAll] = useState<SeoChange[] | null>(null);
    const [found, setFound] = useState<Found[]>([]);
    const [hover, setHover] = useState<number>(-1);
    const [active, setActive] = useState<number>(-1);
    const [show, setShow] = useState(true);
    const [open, setOpen] = useState(true);
    const layer = useRef<HTMLDivElement>(null);
    const panel = useRef<HTMLDivElement>(null);
    const boxes = useRef<(HTMLDivElement | null)[]>([]);
    const rects = useRef<DOMRect[]>([]);
    const tipEl = useRef<HTMLDivElement>(null);
    const tipAt = useRef(-1);

    useEffect(() => {
        if (!isReview()) return;
        import("@/lib/seo-copy-diff").then((m) => setAll(m.SEO_CHANGES));
    }, []);

    const changes = useMemo(() => (all ?? []).filter((c) => (Array.isArray(c.path) ? c.path.includes(path) : c.path === path)), [all, path]);
    const meta = changes.filter((c) => c.kind === "title" || c.kind === "description");

    // find the changed fields; again whenever the page changes (route, tabs, late content)
    useEffect(() => {
        if (!isReview() || !changes.length) return;
        let t = 0;
        const run = () => {
            const r = scan(changes, layer.current?.parentElement ?? null);
            setFound(r.found);
            (window as unknown as { __seoDiff: unknown }).__seoDiff = { path, found: r.found.length, missing: r.missing.map((m) => m.now) };
            if (r.missing.length) console.info(`[seo diff] ${r.missing.length} change(s) not on screen yet on ${path}:`, r.missing.map((m) => m.now));
        };
        const first = window.setTimeout(run, 600);
        const own = layer.current?.parentElement ?? null;
        const mo = new MutationObserver((recs) => {
            if (own && recs.every((m) => own.contains(m.target))) return; // our own outlines and tooltip
            window.clearTimeout(t); t = window.setTimeout(run, 400);
        });
        mo.observe(document.body, { childList: true, subtree: true, characterData: true });
        return () => { window.clearTimeout(first); window.clearTimeout(t); mo.disconnect(); };
    }, [changes, path]);

    // keep each outline on its field every frame (scrolling, animation, layout changes)
    useEffect(() => {
        if (!isReview()) return;
        let raf = 0;
        const tick = () => {
            rects.current = found.map(({ el }) => el.getBoundingClientRect());
            found.forEach(({ el }, i) => {
                const b = boxes.current[i];
                if (!b) return;
                const r = rects.current[i];
                const visible = r.width > 0 && r.height > 0 && (!("checkVisibility" in el) || (el as HTMLElement).checkVisibility({ opacityProperty: true, visibilityProperty: true }));
                b.style.display = show && visible ? "block" : "none";
                b.style.transform = `translate(${r.left - 4}px, ${r.top - 3}px)`;
                b.style.width = `${r.width + 8}px`;
                b.style.height = `${r.height + 6}px`;
            });
            // the tooltip follows its field too
            const tp = tipEl.current, ti = tipAt.current;
            if (tp && ti >= 0 && rects.current[ti]) {
                const r = rects.current[ti];
                const below = r.top < tp.offsetHeight + 24;
                tp.style.left = `${Math.max(12, Math.min(r.left, window.innerWidth - tp.offsetWidth - 12))}px`;
                tp.style.top = `${below ? r.bottom + 10 : r.top - tp.offsetHeight - 10}px`;
            }
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [found, show]);

    // hover: the smallest outlined field under the pointer
    useEffect(() => {
        if (!isReview()) return;
        const move = (e: PointerEvent) => {
            if (!show || panel.current?.contains(e.target as Node)) return setHover(-1);
            let best = -1, area = Infinity;
            rects.current.forEach((r, i) => {
                if (boxes.current[i]?.style.display === "none") return;
                if (e.clientX >= r.left - 4 && e.clientX <= r.right + 4 && e.clientY >= r.top - 3 && e.clientY <= r.bottom + 3 && r.width * r.height < area) { best = i; area = r.width * r.height; }
            });
            setHover(best);
        };
        window.addEventListener("pointermove", move, { passive: true });
        return () => window.removeEventListener("pointermove", move);
    }, [show]);

    if (!all) return null;

    const go = (dir: 1 | -1) => {
        if (!found.length) return;
        const n = (active + dir + found.length) % found.length;
        setActive(n);
        const r = found[n].el.getBoundingClientRect();
        window.scrollTo({ top: window.scrollY + r.top - window.innerHeight / 2 + r.height / 2, behavior: "smooth" });
    };

    const tipIndex = hover >= 0 ? hover : active;
    const tip = tipIndex >= 0 ? found[tipIndex] : null;
    tipAt.current = tip ? tipIndex : -1;

    return (
        <div data-seo-diff-root>
            <div ref={layer} style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 2147482000 }}>
                {found.map((f, i) => (
                    <div
                        key={i}
                        ref={(n) => { boxes.current[i] = n; }}
                        style={{
                            position: "absolute", left: 0, top: 0, display: "none", borderRadius: 6,
                            outline: i === active || i === hover ? "2px solid #FF6A00" : "2px dashed #FFC633",
                            background: i === active || i === hover ? "rgba(255,106,0,.10)" : "rgba(255,198,51,.14)",
                        }}
                    />
                ))}
            </div>

            {tip && show && (
                <div ref={tipEl} style={{
                    position: "fixed", zIndex: 2147483000, pointerEvents: "none", maxWidth: 380, left: -9999, top: 0,
                    background: "#1E0B3F", color: "#fff", borderRadius: 12, padding: "12px 14px",
                    font: "500 13px/1.5 var(--font-urbanist, system-ui), system-ui, sans-serif", boxShadow: "0 12px 32px rgba(30,11,63,.35)",
                }}>
                    <div style={{ color: "#FFC633", fontWeight: 700, marginBottom: 4 }}>{LABEL[tip.change.kind]}</div>
                    {tip.change.was ? <div style={{ color: "#fff" }}>{tip.change.was}</div> : null}
                    <div style={{ color: "#C9B8F0", marginTop: 8 }}>Why: {tip.change.why}</div>
                </div>
            )}

            <div ref={panel} style={{
                position: "fixed", right: 12, bottom: 68, zIndex: 2147483001, width: open ? 340 : "auto", maxHeight: "60vh", overflow: "auto",
                background: "#1E0B3F", color: "#fff", borderRadius: 14, padding: open ? "12px 14px" : "8px 12px",
                font: "500 13px/1.45 var(--font-urbanist, system-ui), system-ui, sans-serif", boxShadow: "0 12px 32px rgba(30,11,63,.35)",
            }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <strong style={{ flex: 1 }}>SEO copy: {found.length + meta.length} change{found.length + meta.length === 1 ? "" : "s"} here</strong>
                    <button type="button" onClick={() => setOpen(!open)} style={btn}>{open ? "Hide" : "Show"}</button>
                </div>
                {open && (
                    <>
                        {meta.map((m) => (
                            <div key={m.kind} style={{ marginTop: 10, paddingTop: 10, borderTop: "1px solid rgba(255,255,255,.14)" }}>
                                <div style={{ color: "#FFC633", fontWeight: 700 }}>{m.kind === "title" ? "Page title (browser tab and Google)" : "Google description"}</div>
                                <div>Now: {m.now}</div>
                                <div style={{ color: "#C9B8F0", marginTop: 4 }}>Before: {m.was}</div>
                                <div style={{ color: "#9F8BC9", marginTop: 4 }}>Why: {m.why}</div>
                            </div>
                        ))}
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10, paddingTop: 10, borderTop: "1px solid rgba(255,255,255,.14)" }}>
                            <button type="button" onClick={() => go(-1)} style={btn} aria-label="Previous change">‹</button>
                            <span style={{ flex: 1, textAlign: "center" }}>{found.length ? (active >= 0 ? `Field ${active + 1} of ${found.length}` : `${found.length} fields: hover one, or step`) : "No changed fields on this page"}</span>
                            <button type="button" onClick={() => go(1)} style={btn} aria-label="Next change">›</button>
                        </div>
                        <label style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8, cursor: "pointer" }}>
                            <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} /> Show outlines
                        </label>
                    </>
                )}
            </div>
        </div>
    );
}

const btn: React.CSSProperties = { background: "rgba(255,255,255,.12)", color: "#fff", border: 0, borderRadius: 8, padding: "4px 10px", cursor: "pointer", font: "inherit", fontWeight: 700 };
