// The line grid over hero and footer grounds. It fades in once (1.2s ease-out, as before) with CSS (.hero-grid-in in
// components/effects/reveal-once.css) instead of framer-motion, so it no longer waits for the scripts and needs no
// JavaScript at all (11 Dec 2026 speed pass). Like the framer version it ends fully opaque.
export function HeroGrid({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
    return (
        <div
            className={`hero-grid-in absolute inset-0 bg-grid-pattern z-0 pointer-events-none ${className}`}
            style={style}
            aria-hidden="true"
        />
    );
}
