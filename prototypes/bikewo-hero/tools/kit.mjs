// Shared building blocks for the BikeWo hero scenes.
// Everything is flat vector, 1920x1080 user units, palette taken from bikewo.in (navy + green).

export const C = {
  navy900: "#1B1749",
  navy800: "#241F5D", // brand navy
  navy700: "#2E2989",
  navy600: "#3B3589",
  navy400: "#6A64B8",
  lav300: "#A9A4E0",
  lav200: "#D5D3F1",
  lav100: "#EEEDFB",
  green600: "#1F9A68",
  green500: "#2AB77C", // brand green
  green300: "#7DDDB3",
  green100: "#D8F5E8",
  white: "#FFFFFF",
  amber: "#FFC857",
  coral: "#FF7A6B",
  skin: "#C98A5E",
};

export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n) => Math.round(n * 10) / 10;

export const BASE_CSS = `
.drive{animation:drive var(--t,20s) linear infinite;animation-delay:var(--d,0s)}
@keyframes drive{from{transform:translateX(var(--from,-500px))}to{transform:translateX(var(--to,2500px))}}
.cloud{animation:cloud var(--t,110s) linear infinite;animation-delay:var(--d,0s)}
@keyframes cloud{from{transform:translateX(-600px)}to{transform:translateX(2500px)}}
.spin{transform-box:fill-box;transform-origin:center;animation:spin var(--t,8s) linear infinite}
.rev{animation-direction:reverse}
@keyframes spin{to{transform:rotate(360deg)}}
.bob{animation:bob var(--t,3.4s) ease-in-out infinite;animation-delay:var(--d,0s)}
@keyframes bob{50%{transform:translateY(-14px)}}
.pulse{transform-box:fill-box;transform-origin:center;animation:pulse var(--t,2.4s) ease-in-out infinite;animation-delay:var(--d,0s)}
@keyframes pulse{0%,100%{opacity:.35;transform:scale(.88)}50%{opacity:1;transform:scale(1.1)}}
.flow{stroke-dasharray:6 18;animation:flow 1.4s linear infinite}
@keyframes flow{to{stroke-dashoffset:-48}}
.dash{stroke-dasharray:70 58;animation:dash .9s linear infinite}
@keyframes dash{to{stroke-dashoffset:-128}}
.rotor{transform-box:fill-box;transform-origin:center;animation:rotor .16s linear infinite alternate}
@keyframes rotor{from{transform:scaleX(.25)}to{transform:scaleX(1)}}
.ring{transform-box:fill-box;transform-origin:center;animation:ring 3.2s ease-out infinite;animation-delay:var(--d,0s)}
@keyframes ring{from{opacity:.75;transform:scale(.15)}to{opacity:0;transform:scale(1.5)}}
.shuttle{animation:shuttle var(--t,9s) ease-in-out infinite alternate;animation-delay:var(--d,0s)}
@keyframes shuttle{from{transform:translateX(0)}to{transform:translateX(var(--dx,320px))}}
.swing{transform-box:fill-box;transform-origin:50% 0%;animation:swing 4.4s ease-in-out infinite alternate}
@keyframes swing{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
.wheel{transform-box:fill-box;transform-origin:center;animation:spin .5s linear infinite}
.blink{animation:blink 1.6s steps(2,start) infinite;animation-delay:var(--d,0s)}
@keyframes blink{50%{opacity:.25}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
`;

export function svg(id, { defs = "", css = "", body }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080" role="img" aria-label="${id}">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4E8FF"/><stop offset=".62" stop-color="#F1F8FB"/><stop offset="1" stop-color="#E9F8F0"/></linearGradient>
<radialGradient id="halo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${C.amber}" stop-opacity=".55"/><stop offset="1" stop-color="${C.amber}" stop-opacity="0"/></radialGradient>
${defs}
</defs>
<style>${BASE_CSS}${css}</style>
<rect width="1920" height="1080" fill="url(#sky)"/>
${body}
</svg>
`;
}

export const sun = (x, y, r = 84) =>
  `<circle cx="${x}" cy="${y}" r="${r * 2.6}" fill="url(#halo)"/><circle cx="${x}" cy="${y}" r="${r}" fill="${C.amber}"/>`;

export function cloud(x, y, s = 1, t = 110, d = 0, op = 0.92) {
  return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op}"><g class="cloud" style="--t:${t}s;--d:${d}s"><g fill="#fff"><ellipse cx="0" cy="0" rx="92" ry="26"/><circle cx="-32" cy="-18" r="34"/><circle cx="22" cy="-28" r="44"/><circle cx="62" cy="-8" r="26"/></g></g></g>`;
}

export const bolt = (x, y, s = 1, fill = C.white) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M7 -24 L-12 5 H-2 L-7 24 L13 -6 H3 Z" fill="${fill}"/>`;

export function skyline({ baseY, fill, win, seed, x0 = -40, x1 = 1960, minH = 140, maxH = 360, lit = 0.3, litFill = C.amber, wMin = 74, wMax = 150 }) {
  const rnd = rng(seed);
  let x = x0;
  let out = "";
  while (x < x1) {
    const w = Math.round(wMin + rnd() * (wMax - wMin));
    const h = Math.round(minH + rnd() * (maxH - minH));
    out += `<rect x="${x}" y="${baseY - h}" width="${w}" height="${h + 2}" fill="${fill}"/>`;
    if (rnd() > 0.72) out += `<rect x="${x + w / 2 - 2}" y="${baseY - h - 44}" width="4" height="44" fill="${fill}"/>`;
    const cols = Math.max(1, Math.floor((w - 18) / 24));
    const rows = Math.max(1, Math.floor((h - 26) / 34));
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        const on = rnd() < lit;
        out += `<rect x="${x + 11 + c * 24}" y="${baseY - h + 16 + r * 34}" width="12" height="16" rx="2" fill="${on ? litFill : win}" opacity="${on ? 0.95 : 0.7}"/>`;
      }
    }
    x += w + Math.round(rnd() * 8);
  }
  return out;
}

export function tree(x, y, s = 1, crown = C.green500, crown2 = C.green300) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-60" width="10" height="60" rx="4" fill="${C.navy600}"/><circle cx="0" cy="-92" r="44" fill="${crown}"/><circle cx="-18" cy="-102" r="24" fill="${crown2}" opacity=".85"/></g>`;
}

const wheel = (cx, cy, r = 24) =>
  `<g transform="translate(${cx} ${cy})"><circle r="${r}" fill="${C.navy900}"/><circle r="${r * 0.5}" fill="${C.lav200}"/><g class="wheel" style="--t:.55s"><circle r="${r * 0.5}" fill="${C.lav200}"/><rect x="-1.8" y="${-r * 0.5}" width="3.6" height="${r}" fill="${C.navy600}"/><rect x="${-r * 0.5}" y="-1.8" width="${r}" height="3.6" fill="${C.navy600}"/></g><circle r="${r * 0.16}" fill="${C.navy800}"/></g>`;

/** Side-view electric delivery van, facing right. Origin = ground centre. */
export function van({ s = 1, body = C.white, cab = C.green500, flip = false, tag = true } = {}) {
  return `<g transform="scale(${flip ? -s : s} ${s})">
<ellipse cx="0" cy="6" rx="150" ry="9" fill="${C.navy900}" opacity=".16"/>
<rect x="-152" y="-138" width="196" height="112" rx="12" fill="${body}"/>
<rect x="-152" y="-52" width="196" height="26" rx="6" fill="${C.lav200}"/>
<path d="M40 -108 H102 Q124 -108 134 -84 L152 -52 V-24 H40 Z" fill="${cab}"/>
<path d="M52 -97 H98 Q114 -97 122 -80 L132 -62 H52 Z" fill="${C.lav100}"/>
<rect x="-152" y="-38" width="304" height="16" rx="6" fill="${C.navy800}"/>
${tag ? `<circle cx="-54" cy="-92" r="30" fill="${C.navy800}"/>${bolt(-54, -92, 1.05, C.green300)}` : ""}
<rect x="-132" y="-122" width="50" height="8" rx="4" fill="${C.green500}" opacity=".9"/>
<rect x="146" y="-52" width="8" height="12" rx="3" fill="${C.amber}"/>
${wheel(-96, -24, 25)}${wheel(88, -24, 25)}
</g>`;
}

/** Electric cargo three-wheeler, facing right. */
export function trike({ s = 1, flip = false, canopy = C.green500 } = {}) {
  return `<g transform="scale(${flip ? -s : s} ${s})">
<ellipse cx="0" cy="6" rx="100" ry="7" fill="${C.navy900}" opacity=".16"/>
<rect x="-98" y="-84" width="104" height="52" rx="7" fill="${C.lav200}"/>
<rect x="-90" y="-112" width="38" height="28" rx="4" fill="${C.white}"/><rect x="-46" y="-104" width="30" height="20" rx="4" fill="${C.white}"/>
<rect x="-96" y="-44" width="100" height="12" fill="${C.navy800}"/>
<path d="M8 -112 H56 Q70 -112 74 -96 L82 -46 H8 Z" fill="${canopy}"/>
<path d="M18 -102 H54 Q62 -102 64 -92 L68 -72 H18 Z" fill="${C.lav100}"/>
<circle cx="40" cy="-70" r="9" fill="${C.skin}"/><path d="M30 -78 Q40 -92 52 -78 Z" fill="${C.navy800}"/>
<rect x="8" y="-118" width="66" height="8" rx="4" fill="${C.navy800}"/>
${bolt(-44, -60, .8, C.navy800)}
${wheel(-62, -20, 20)}${wheel(54, -20, 20)}
</g>`;
}

/** Courier on an electric scooter with a delivery box, facing right. */
export function scooter({ s = 1, flip = false } = {}) {
  return `<g transform="scale(${flip ? -s : s} ${s})">
<ellipse cx="0" cy="5" rx="62" ry="5" fill="${C.navy900}" opacity=".16"/>
<rect x="-62" y="-118" width="38" height="36" rx="6" fill="${C.green500}"/>${bolt(-43, -100, .5, C.white)}
<path d="M-40 -48 Q-42 -76 -12 -80 L16 -80 Q26 -80 28 -66 L30 -48 Z" fill="${C.navy600}"/>
<rect x="-6" y="-102" width="26" height="40" rx="12" fill="${C.navy800}"/>
<circle cx="8" cy="-116" r="12" fill="${C.skin}"/><path d="M-4 -118 Q8 -136 20 -118 Z" fill="${C.green500}"/>
<path d="M8 -98 L34 -80 L40 -62" stroke="${C.navy800}" stroke-width="7" stroke-linecap="round" fill="none"/>
<path d="M-40 -42 H30 Q40 -42 44 -58 L50 -78" stroke="${C.navy800}" stroke-width="8" stroke-linecap="round" fill="none"/>
<rect x="-44" y="-44" width="76" height="10" rx="5" fill="${C.green500}"/>
${wheel(-38, -18, 18)}${wheel(42, -18, 18)}
</g>`;
}

export function drive(inner, { x = 0, y, from = -500, to = 2500, t = 20, d = 0 }) {
  return `<g transform="translate(${x} ${y})"><g class="drive" style="--from:${from}px;--to:${to}px;--t:${t}s;--d:${d}s">${inner}</g></g>`;
}

export function drone(x, y, t = 3.4, d = 0, withBox = true) {
  return `<g transform="translate(${x} ${y})"><g class="bob" style="--t:${t}s;--d:${d}s">
<path d="M-26 -8 L-44 -16 M26 -8 L44 -16" stroke="${C.navy800}" stroke-width="5" stroke-linecap="round"/>
<ellipse cx="-46" cy="-20" rx="26" ry="3.5" fill="${C.navy400}" class="rotor"/><ellipse cx="46" cy="-20" rx="26" ry="3.5" fill="${C.navy400}" class="rotor"/>
<rect x="-32" y="-14" width="64" height="26" rx="13" fill="${C.navy800}"/><circle cx="14" cy="0" r="6" fill="${C.green300}" class="blink"/>
${withBox ? `<path d="M-14 12 L-18 34 M14 12 L18 34" stroke="${C.navy800}" stroke-width="2.5"/><rect x="-24" y="34" width="48" height="34" rx="6" fill="${C.green500}"/>${bolt(0, 51, .62, C.white)}` : ""}
</g></g>`;
}

export function turbine(x, y, h, { blade = C.white, stroke = C.lav300, t = 9, d = 0, s = 1 } = {}) {
  const L = h * 0.42;
  const w = 3.2 * s;
  const blades = [0, 120, 240]
    .map((a) => `<path transform="rotate(${a})" d="M0 0 L${-w * 1.4} ${-L * 0.12} L0 ${-L} L${w * 1.4} ${-L * 0.12} Z" fill="${blade}" stroke="${stroke}" stroke-width="1.5"/>`)
    .join("");
  return `<g transform="translate(${x} ${y})"><path d="M${-5 * s} 0 L${-2 * s} ${-h} L${2 * s} ${-h} L${5 * s} 0 Z" fill="${blade}" stroke="${stroke}" stroke-width="1.5"/><g transform="translate(0 ${-h})"><g class="spin" style="--t:${t}s;animation-delay:${d}s"><circle r="${L}" fill="none"/>${blades}</g><circle r="${7 * s}" fill="${C.navy600}"/></g></g>`;
}

export function gear(x, y, r, teeth, fill, { t = 14, reverse = false, hole = C.lav100 } = {}) {
  let d = "";
  const n = teeth * 2;
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2;
    const a1 = ((i + 0.5) / n) * Math.PI * 2;
    const rad = i % 2 === 0 ? r : r * 0.82;
    d += `${i === 0 ? "M" : "L"}${r1(Math.cos(a0) * rad)} ${r1(Math.sin(a0) * rad)} L${r1(Math.cos(a1) * rad)} ${r1(Math.sin(a1) * rad)} `;
  }
  return `<g transform="translate(${x} ${y})"><g class="spin${reverse ? " rev" : ""}" style="--t:${t}s"><path d="${d}Z" fill="${fill}"/><circle r="${r * 0.28}" fill="${hole}"/><circle r="${r * 0.1}" fill="${fill}"/></g></g>`;
}

export function charger(x, y, { cableTo = null } = {}) {
  const cable = cableTo
    ? `<path d="M${x + 27} ${y - 58} C ${x + 70} ${y - 56}, ${cableTo[0] - 40} ${cableTo[1] + 40}, ${cableTo[0]} ${cableTo[1]}" fill="none" stroke="${C.navy800}" stroke-width="5" stroke-linecap="round"/>`
    : "";
  return `<g><ellipse cx="${x}" cy="${y + 2}" rx="38" ry="6" fill="${C.navy900}" opacity=".15"/><rect x="${x - 27}" y="${y - 132}" width="54" height="132" rx="13" fill="${C.green500}"/><rect x="${x - 19}" y="${y - 118}" width="38" height="34" rx="7" fill="${C.lav100}"/>${bolt(x, y - 101, .62, C.navy800)}<rect x="${x - 12}" y="${y - 72}" width="24" height="7" rx="3.5" fill="${C.green100}"/><circle cx="${x}" cy="${y - 50}" r="5" fill="${C.amber}" class="blink"/>${cable}</g>`;
}

export function pin(x, y, fill = C.coral, t = 2.4, d = 0) {
  return `<g transform="translate(${x} ${y})"><g class="bob" style="--t:${t}s;--d:${d}s"><path d="M0 0 C-22 -22 -26 -34 -26 -44 A26 26 0 1 1 26 -44 C26 -34 22 -22 0 0 Z" fill="${fill}"/><circle cx="0" cy="-44" r="10" fill="#fff"/></g></g>`;
}

export const hill = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
