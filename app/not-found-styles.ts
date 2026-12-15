// The 404 page styles (were app/not-found.css). They are written into the 404 page itself by app/not-found.tsx
// (a <style> tag) instead of being imported: Next.js treats the root not-found page as part of every page, so an
// imported stylesheet was linked and preloaded on every page of the site (a render-blocking request, and the
// "preloaded but not used" console warning on /contact). Now only the 404 page carries them (11 Dec 2026 speed pass).
// Next also carries the 404 page in every page's data, so the text is minified (comments and spacing dropped) to keep
// that small; edit the readable source below.
const minify = (css: string) =>
    css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{};,>])\s*/g, "$1").replace(/:\s+/g, ":").replace(/;}/g, "}").trim();
// (a space before ":" is kept on purpose: in a selector like ".a :hover" it means a descendant)

export const NOT_FOUND_CSS = minify(`/* 404 page styles, loaded only by app/not-found.tsx.
   A floating island at sunset with faceted 404 letters on a white ground filled with the site's card-disc language.
   Motion after the "orange dot motion system" prompt (prompt-motion.com): one dot connects the intro, small springs,
   no dead time, nothing that is not attached to an element on screen. No pointer interaction. */
.nf{ --spring:linear(0, 0.034, 0.119, 0.236, 0.368, 0.502, 0.629, 0.743, 0.840, 0.919, 0.981, 1.026, 1.056, 1.074, 1.082, 1.083, 1.078, 1.070, 1.059, 1.048, 1.037, 1.027, 1.018, 1.010, 1.004, 1.000, 0.997, 0.995, 0.993, 0.993, 0.993, 0.994, 0.995, 0.995, 0.996, 0.997, 0.998, 0.999, 0.999, 1, 1); --out:cubic-bezier(.16,1,.3,1);
  min-height:100svh; display:flex; align-items:center; padding:120px 0 80px; background:#fff; }
.nf-art{ width:100%; max-width:620px; height:auto; display:block; overflow:visible; }

/* ---------- background: disc clusters, soft discs, outline arcs, dots, marks ---------- */
.nf-bg{ position:absolute; inset:0; overflow:hidden; pointer-events:none; z-index:1; }
.nf-bg > *, .nf-cluster > *{ position:absolute; }
.nf-blob{ border-radius:50%; display:block; }
.nf-ring{ border-radius:50%; border:1.5px solid #D9CBF7; display:block; }
.nf-cluster{ position:absolute; width:0; height:0; }
.nf-cluster--tr{ top:0; right:0; }
.nf-cluster--bl{ bottom:0; left:0; }
.nf-cluster--br{ bottom:0; right:0; }

.nf-blob--tl{ width:min(34vw, 620px); aspect-ratio:1; left:-10vw; top:-13vw; background:#EEE6FD; }
.nf-ring--tl{ width:min(48vw, 860px); aspect-ratio:1; left:-23vw; top:-22vw; }
.nf-blob--soft-tr{ width:30vw; aspect-ratio:1; right:-7vw; top:-11vw; background:#EEE6FD; }
.nf-blob--purple{ width:23vw; aspect-ratio:1; right:-8vw; top:-9vw; background:#6B2BE5; }
.nf-blob--orange{ width:14vw; aspect-ratio:1; right:9.5vw; top:-6.5vw; background:#FFB23F; }
.nf-blob--red{ width:15vw; aspect-ratio:1; right:-7.5vw; top:11vw; background:#E31B23; }
.nf-ring--tr{ width:38vw; aspect-ratio:1; right:-17vw; top:-15vw; }
.nf-blob--soft-bl{ width:30vw; aspect-ratio:1; left:-12vw; bottom:-15vw; background:#EEE6FD; }
.nf-blob--pink{ width:8vw; aspect-ratio:1; left:-4vw; bottom:24vw; background:#FBD3E4; }
.nf-ring--bl{ width:44vw; aspect-ratio:1; left:-20vw; bottom:-27vw; }
.nf-blob--soft-br{ width:22vw; aspect-ratio:1; right:-8vw; bottom:-6vw; background:#EEE6FD; }
.nf-blob--peach{ width:12vw; aspect-ratio:1; right:17vw; bottom:-7vw; background:#FFE0C2; }
.nf-ring--br{ width:36vw; aspect-ratio:1; right:-15vw; bottom:-19vw; }

.nf-dot{ width:10px; height:10px; border-radius:50%; display:block; }
.nf-dot--s{ width:7px; height:7px; }
.nf-dot--l{ width:18px; height:18px; }
.nf-mark{ fill:none; stroke:#A88BEB; stroke-width:1.5; stroke-linecap:round; }
.nf-mark--plus{ width:52px; height:52px; }
.nf-mark--wave{ width:86px; height:20px; }
.nf-mark--plus-s{ width:14px; height:14px; }
.nf-spark4{ width:26px; height:26px; fill:currentColor; }
.nf-spark4--line{ fill:none; stroke:currentColor; stroke-width:1.2; }
@media (max-width:767px){
  .nf-ring, .nf-mark, .nf-spark4--line{ display:none; }
  .nf-blob--tl{ width:56vw; left:-24vw; top:-20vw; }
  .nf-blob--soft-tr{ width:46vw; } .nf-blob--purple{ width:34vw; right:-14vw; top:-12vw; }
  .nf-blob--orange{ width:20vw; right:12vw; top:-8vw; } .nf-blob--red{ width:20vw; right:-10vw; top:16vw; }
  .nf-blob--soft-bl{ width:52vw; left:-24vw; bottom:-22vw; } .nf-blob--soft-br{ width:40vw; right:-16vw; bottom:-12vw; }
  .nf-blob--peach{ width:20vw; right:20vw; bottom:-10vw; } .nf-blob--pink{ width:14vw; left:-7vw; bottom:40vw; }
}

/* ---------- intro: the dot drops, lands on a spring, grows into the sun; everything else builds off it ---------- */
.nf-sun{ transform-box:view-box; transform-origin:320px 168px; animation:nf-seed 1.5s .05s both; }
.nf-cluster{ animation:nf-pop 1s var(--spring) both; }
.nf-cluster--tr{ transform-origin:100% 0; animation-delay:.75s; }
.nf-cluster--br{ transform-origin:100% 100%; animation-delay:.88s; }
.nf-cluster--bl{ transform-origin:0 100%; animation-delay:1s; }
.nf-ring{ animation:nf-ring 1.2s var(--out) 1.05s both; }
.nf-mark{ animation:nf-fade .8s ease 1.3s both; }
.nf-line{ transform-box:fill-box; transform-origin:0% 50%; animation:nf-draw-line .8s var(--out) 1.05s both; }
.nf-island{ transform-box:fill-box; transform-origin:50% 0%; animation:nf-island .9s var(--out) .6s both; }
.nf-letter{ animation:nf-rise 1s var(--spring) both; }
.nf-tree{ transform-box:fill-box; transform-origin:50% 100%; animation:nf-grow .9s var(--spring) both; }

/* ---------- intro + quiet loops on the same elements ---------- */
.nf-blob--tl{ transform-origin:0 0; will-change:transform; animation:nf-pop 1.1s var(--spring) .82s both, nf-wander 16s ease-in-out 2.4s infinite alternate-reverse; }
.nf-cluster > .nf-blob{ will-change:transform; animation:nf-wander 14s ease-in-out 2.4s infinite alternate; }
.nf-cluster > .nf-blob:nth-child(2n){ animation-duration:17s; animation-direction:alternate-reverse; }
.nf-dot{ animation:nf-pop .7s var(--spring) 1.1s both, nf-bob 7s ease-in-out 2.4s infinite alternate; }
.nf-dot:nth-of-type(2n){ animation-duration:.7s, 9s; }
.nf-spark4{ animation:nf-fade .8s ease 1.3s both, nf-twinkle 3.6s ease-in-out 2.4s infinite; }
.nf-spark4:nth-of-type(2n){ animation-delay:1.3s, 3.4s; }
.nf-float{ animation:nf-float 5s ease-in-out 2.4s infinite alternate; }
.nf-shadow{ transform-box:fill-box; transform-origin:50% 50%; animation:nf-shadow-in 1s var(--out) .75s both, nf-shadow 5s ease-in-out 2.4s infinite alternate; }
.nf-sway{ transform-box:fill-box; transform-origin:50% 100%; animation:nf-sway 6s ease-in-out 2.4s infinite alternate; }
.nf-tree:nth-of-type(2n) .nf-sway{ animation-duration:7.5s; animation-delay:3s; }
.nf-lines{ animation:nf-lines 7s ease-in-out 2.4s infinite alternate; }
.nf-puff{ animation:nf-puff 1s var(--out) 1s both, nf-drift 9s ease-in-out 2.4s infinite alternate; }
.nf-shine{ animation:nf-shine 7s cubic-bezier(.45,0,.2,1) infinite; }

/* message and way back: readable early, before the scene finishes */
.nf-copy{ margin-top:clamp(20px, 3vw, 32px); font-size:clamp(1.05rem, 1rem + .3vw, 1.2rem); font-weight:500; color:#4A3F5C; animation:nf-up .7s var(--out) .6s both; }
.nf-btn{
  display:inline-flex; align-items:center; margin-top:20px; padding:13px 28px; border-radius:999px;
  background:#5B299D; color:#fff; font-weight:600; font-size:1rem;
  transition:background-color .18s ease, transform .16s cubic-bezier(.23,1,.32,1);
  animation:nf-up .7s var(--out) .7s both;
}
.nf-btn:hover{ background:#4A1F85; }
.nf-btn:active{ transform:scale(.97); }
.nf-btn:focus-visible{ outline:2px solid #5B299D; outline-offset:4px; }

@keyframes nf-seed{
  0%{ opacity:0; transform:translateY(-300px) scale(.07); animation-timing-function:cubic-bezier(.55,0,.85,.35); }
  6%{ opacity:1; }
  32%{ transform:translateY(0) scale(.07); animation-timing-function:linear(0, 0.034, 0.119, 0.236, 0.368, 0.502, 0.629, 0.743, 0.840, 0.919, 0.981, 1.026, 1.056, 1.074, 1.082, 1.083, 1.078, 1.070, 1.059, 1.048, 1.037, 1.027, 1.018, 1.010, 1.004, 1.000, 0.997, 0.995, 0.993, 0.993, 0.993, 0.994, 0.995, 0.995, 0.996, 0.997, 0.998, 0.999, 0.999, 1, 1); }
  100%{ opacity:1; transform:none; }
}
@keyframes nf-pop{ from{ transform:scale(0); } to{ transform:none; } }
@keyframes nf-ring{ from{ opacity:0; transform:scale(.85); } to{ opacity:1; transform:none; } }
@keyframes nf-fade{ from{ opacity:0; } to{ opacity:1; } }
@keyframes nf-island{ from{ opacity:0; transform:translateY(46px) scaleX(.92); } to{ opacity:1; transform:none; } }
@keyframes nf-rise{ from{ transform:translateY(150px); } to{ transform:none; } }
@keyframes nf-grow{ from{ transform:scaleY(0); } to{ transform:none; } }
@keyframes nf-draw-line{ from{ transform:scaleX(0); } to{ transform:none; } }
@keyframes nf-puff{ from{ opacity:0; transform:translateX(-28px); } to{ opacity:1; transform:none; } }
@keyframes nf-shadow-in{ from{ opacity:0; transform:scaleX(.5); } to{ opacity:.12; transform:none; } }
@keyframes nf-float{ from{ transform:translateY(0); } to{ transform:translateY(-8px); } }
@keyframes nf-shadow{ from{ transform:none; opacity:.12; } to{ transform:scaleX(.86); opacity:.07; } }
@keyframes nf-sway{ from{ transform:rotate(-2deg); } to{ transform:rotate(2deg); } }
@keyframes nf-lines{ from{ transform:translateX(0); } to{ transform:translateX(-12px); } }
@keyframes nf-drift{ from{ transform:translateX(0); } to{ transform:translateX(14px); } }
@keyframes nf-shine{ 0%{ transform:translateX(0); } 24%, 100%{ transform:translateX(2900px); } }
@keyframes nf-wander{ from{ transform:translate(0, 0); } to{ transform:translate(-14px, 10px); } }
@keyframes nf-bob{ from{ transform:translateY(0); } to{ transform:translateY(-10px); } }
@keyframes nf-twinkle{ 0%, 100%{ opacity:1; transform:scale(1) rotate(0deg); } 50%{ opacity:.45; transform:scale(.72) rotate(20deg); } }
@keyframes nf-up{ from{ opacity:0; transform:translateY(12px); } to{ opacity:1; transform:none; } }

@media (prefers-reduced-motion: reduce){
  .nf *{ animation:none !important; }
}
`);
