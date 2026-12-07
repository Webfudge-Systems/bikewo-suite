// Generates the five flat-illustration hero scenes into ../assets/scenes/*.svg
//   node tools/build-scenes.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { C, svg, sun, cloud, bolt, skyline, tree, van, trike, scooter, drive, drone, turbine, gear, charger, pin, hill } from "./kit.mjs";

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "assets", "scenes");
mkdirSync(out, { recursive: true });

const road = ({ top = 826, bottom = 1080, lane = 940 } = {}) => `
<rect x="0" y="${top - 26}" width="1920" height="26" fill="${C.lav200}"/>
<rect x="0" y="${top - 6}" width="1920" height="6" fill="${C.lav300}"/>
<rect x="0" y="${top}" width="1920" height="${bottom - top}" fill="${C.navy800}"/>
<rect x="0" y="${top}" width="1920" height="10" fill="${C.navy900}" opacity=".45"/>
<line x1="0" y1="${lane}" x2="1920" y2="${lane}" stroke="#fff" stroke-width="6" opacity=".75" class="dash"/>`;

const check = (x, y, s = 1, fill = C.white) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M-11 1 L-3 9 L12 -8" fill="none" stroke="${fill}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>`;

/* ---------------------------------------------------------------- 01 EV Logistics */
function evLogistics() {
  const body = `
${sun(1500, 230)}
${cloud(300, 170, 1.1, 120, -30)}${cloud(1100, 120, 0.8, 150, -90, 0.8)}${cloud(1700, 320, 0.9, 135, -60, 0.85)}
${skyline({ baseY: 760, fill: C.lav200, win: C.lav100, seed: 11, minH: 150, maxH: 400, lit: 0, wMin: 80, wMax: 170 })}
${skyline({ baseY: 810, fill: C.lav300, win: C.lav100, seed: 29, minH: 110, maxH: 300, lit: 0.18, litFill: C.white, wMin: 70, wMax: 140 })}
${tree(760, 820, 0.95)}${tree(1190, 820, 0.8, C.green600, C.green500)}${tree(1650, 820, 1.0)}
${road()}
${drive(van({ s: 0.6, flip: true, cab: C.navy600 }), { y: 896, from: 2400, to: -700, t: 26, d: -9 })}
${drive(van({ s: 0.98 }), { y: 1034, t: 19, d: -6 })}
${drive(trike({ s: 0.82 }), { y: 1048, t: 25, d: -17 })}
${drive(scooter({ s: 1.02 }), { y: 990, t: 12, d: -4 })}
${drone(1290, 350, 3.4, 0)}${drone(1700, 470, 4.2, -1.2, false)}
`;
  return svg("EV Logistics: electric delivery vans, cargo three-wheelers and couriers moving through a city", { body });
}

/* ---------------------------------------------------------------- 02 Strategic Asset Leasing */
function assetLeasing() {
  const tag = (x, y, d) =>
    `<g transform="translate(${x} ${y})"><g class="bob" style="--t:3s;--d:${d}s"><path d="M-6 0 V20 M6 0 V20" stroke="${C.navy800}" stroke-width="2.5"/><rect x="-28" y="-30" width="56" height="34" rx="9" fill="${C.green500}"/>${check(0, -13, 0.9)}</g></g>`;
  const key = (x, y) => `<g transform="translate(${x} ${y})"><circle r="74" fill="${C.green500}"/><circle r="74" fill="none" stroke="${C.green300}" stroke-width="5" class="ring"/><g transform="rotate(-35)"><circle cx="-22" cy="0" r="17" fill="none" stroke="#fff" stroke-width="9"/><path d="M-5 0 H44 M30 0 V16 M44 0 V13" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none"/></g></g>`;
  const glassPanes = Array.from({ length: 5 }, (_, i) => `<rect x="${908 + i * 126}" y="516" width="118" height="296" fill="#DCE8FF" opacity=".95"/>`).join("");
  const body = `
${sun(430, 230)}
${cloud(980, 150, 1.0, 130, -50)}${cloud(1580, 250, 0.85, 150, -100, 0.85)}${cloud(260, 380, 0.7, 170, -20, 0.7)}
${skyline({ baseY: 760, fill: C.lav200, win: C.lav100, seed: 5, minH: 130, maxH: 330, lit: 0, wMin: 80, wMax: 170 })}
${tree(790, 830, 0.85)}${tree(1690, 830, 0.8, C.green600, C.green500)}
<rect x="860" y="458" width="722" height="38" rx="12" fill="${C.navy800}"/>
<rect x="860" y="496" width="722" height="13" fill="${C.green500}"/>
<rect x="900" y="509" width="642" height="318" fill="${C.lav100}"/>
${glassPanes}
<g opacity=".9">${`<g transform="translate(1060 818)">${van({ s: 0.36, body: C.lav200, cab: C.navy400, tag: false })}</g>`}${`<g transform="translate(1380 818)">${van({ s: 0.36, body: C.lav200, cab: C.navy400, tag: false })}</g>`}</g>
${Array.from({ length: 6 }, (_, i) => `<rect x="${1026 + i * 128 - 3}" y="509" width="6" height="318" fill="${C.navy400}" opacity=".55"/>`).join("")}
<rect x="1166" y="690" width="90" height="137" rx="6" fill="${C.navy800}" opacity=".9"/>
<rect x="1180" y="704" width="62" height="123" fill="${C.lav200}" opacity=".35"/>
<rect x="860" y="826" width="722" height="14" rx="5" fill="${C.navy800}"/>
${key(1221, 360)}
<rect x="0" y="830" width="1920" height="250" fill="${C.lav200}"/>
<rect x="0" y="830" width="1920" height="10" fill="${C.lav300}"/>
${Array.from({ length: 11 }, (_, i) => `<rect x="${620 + i * 125}" y="890" width="6" height="150" fill="#fff" opacity=".85" transform="skewX(-14) translate(250 0)"/>`).join("")}
<g transform="translate(870 1010)">${van({ s: 0.56 })}</g>${tag(870, 836, 0)}
<g transform="translate(1110 1010)">${van({ s: 0.56, cab: C.navy600 })}</g>${tag(1110, 836, 0.5)}
<g transform="translate(1350 1010)">${van({ s: 0.56 })}</g>${tag(1350, 836, 1)}
<g transform="translate(1580 1010)">${trike({ s: 0.72 })}</g>${tag(1580, 866, 1.5)}
<g transform="translate(1790 1010)">${scooter({ s: 0.85 })}</g>${tag(1790, 890, 2)}
${drive(van({ s: 0.86, cab: C.green600 }), { y: 1068, t: 32, d: -11 })}
<g transform="translate(1610 270)"><g class="bob" style="--t:4.2s">
<rect x="-70" y="-90" width="150" height="190" rx="16" fill="${C.navy900}" opacity=".12" transform="translate(10 12)"/>
<rect x="-70" y="-90" width="150" height="190" rx="16" fill="#fff"/>
<rect x="-46" y="-62" width="70" height="10" rx="5" fill="${C.navy800}"/><rect x="-46" y="-38" width="104" height="8" rx="4" fill="${C.lav200}"/><rect x="-46" y="-20" width="92" height="8" rx="4" fill="${C.lav200}"/><rect x="-46" y="-2" width="100" height="8" rx="4" fill="${C.lav200}"/>
<path d="M-46 52 Q-30 28 -16 52 T12 52" fill="none" stroke="${C.navy400}" stroke-width="4" stroke-linecap="round"/>
<circle cx="46" cy="66" r="28" fill="${C.green500}"/>${check(46, 66, 1.1)}
</g></g>
`;
  return svg("Strategic Asset Leasing: a showroom and a fleet of leased electric vehicles ready to deploy", { body });
}

/* ---------------------------------------------------------------- 03 Energy Infrastructure */
function energy() {
  const panel = (x, y, w = 82, h = 30, f = C.navy700) =>
    `<polygon points="${x},${y} ${x + w},${y} ${x + w - 14},${y + h} ${x - 14},${y + h}" fill="${f}" stroke="${C.lav300}" stroke-width="1.5"/><line x1="${x + w / 2 - 7}" y1="${y}" x2="${x + w / 2 - 14 - 0}" y2="${y + h}" stroke="${C.lav300}" stroke-width="1" opacity=".7"/>`;
  const solarField = [0, 1, 2]
    .map((row) => Array.from({ length: 9 }, (_, i) => panel(640 + i * 94 - row * 8, 800 + row * 40)).join(""))
    .join("");
  const container = (x, y, d0) =>
    `<g><rect x="${x}" y="${y}" width="230" height="102" rx="9" fill="#fff"/><rect x="${x}" y="${y + 78}" width="230" height="24" rx="6" fill="${C.lav200}"/>${Array.from({ length: 5 }, (_, i) => `<rect x="${x + 20 + i * 38}" y="${y + 18}" width="26" height="54" rx="6" fill="${C.green500}" class="pulse" style="--d:${d0 + i * 0.3}s"/>`).join("")}</g>`;
  const posts = [1004, 1404, 1796].map((x) => `<rect x="${x}" y="500" width="16" height="436" fill="${C.navy600}"/>`).join("");
  const body = `
${sun(1730, 170, 76)}
${cloud(380, 150, 1.0, 120, -40)}${cloud(1000, 250, 0.8, 140, -70, 0.8)}${cloud(1560, 330, 0.9, 150, -110, 0.8)}
${hill("M0 760 C 220 640 420 690 640 730 C 860 770 1040 640 1260 660 C 1500 680 1700 620 1920 700 V1080 H0 Z", "#C9EDDC")}
${turbine(250, 705, 230, { t: 10, d: -3 })}${turbine(560, 738, 180, { t: 12, d: -6, s: 0.85 })}${turbine(960, 690, 250, { t: 9, d: -1 })}${turbine(1290, 668, 210, { t: 11, d: -8 })}${turbine(1680, 655, 190, { t: 13, d: -2, s: 0.85 })}
${hill("M0 830 C 300 740 560 780 820 810 C 1100 845 1360 760 1640 790 C 1780 805 1860 790 1920 780 V1080 H0 Z", C.green300)}
${solarField}
${tree(480, 940, 0.9)}${tree(1900, 930, 0.8, C.green600, C.green500)}
<rect x="0" y="930" width="1920" height="150" fill="${C.navy800}"/>
<rect x="0" y="922" width="1920" height="12" fill="${C.lav200}"/>
<line x1="0" y1="1010" x2="1920" y2="1010" stroke="#fff" stroke-width="6" opacity=".6" class="dash"/>
${container(706, 828, 0)}${container(706, 726, 0.7)}
${posts}
<polygon points="982,470 1066,418 1820,418 1850,470" fill="${C.navy700}"/>
${Array.from({ length: 12 }, (_, i) => `<line x1="${1066 + i * 63}" y1="418" x2="${1040 + i * 66}" y2="470" stroke="${C.lav300}" stroke-width="1.6" opacity=".7"/>`).join("")}
<polygon points="1100,418 1180,418 1150,470 1070,470" fill="${C.green300}" opacity=".25"/>
<rect x="960" y="470" width="888" height="28" rx="8" fill="${C.navy800}"/>
<rect x="960" y="498" width="888" height="9" fill="${C.green500}" class="blink"/>
<g fill="none" stroke="${C.green500}" stroke-width="5" stroke-linecap="round" class="flow">
<path d="M1405 507 V690 H1130 V796"/><path d="M1405 507 V690 H1625 V796"/><path d="M936 880 H1004"/><path d="M1405 418 V330"/></g>
<g transform="translate(1405 270)"><circle r="56" fill="${C.green500}"/><circle r="56" fill="none" stroke="${C.green300}" stroke-width="5" class="ring"/>${bolt(0, 0, 1.55, "#fff")}</g>
${charger(1130, 930)}<g transform="translate(1330 930)">${van({ s: 0.8 })}</g>
${charger(1625, 930)}<g transform="translate(1790 930)">${trike({ s: 0.88 })}</g>
<path d="M1157 872 C 1200 872, 1218 850, 1228 842" fill="none" stroke="${C.navy800}" stroke-width="5" stroke-linecap="round"/>
<path d="M1652 872 C 1675 872, 1692 862, 1700 850" fill="none" stroke="${C.navy800}" stroke-width="5" stroke-linecap="round"/>
${drive(van({ s: 0.82, cab: C.navy600 }), { y: 1062, t: 24, d: -8 })}
`;
  return svg("Energy Infrastructure: a solar-roofed EV charging station with wind turbines and battery storage", { body });
}

/* ---------------------------------------------------------------- 04 Niche Electrification */
const forklift = ({ s = 1 } = {}) => `<g transform="scale(${s})">
<ellipse cx="0" cy="5" rx="82" ry="6" fill="${C.navy900}" opacity=".16"/>
<rect x="-50" y="-72" width="104" height="48" rx="9" fill="${C.green500}"/><rect x="-60" y="-62" width="30" height="38" rx="6" fill="${C.navy800}"/>
<path d="M-30 -72 V-124 H22 V-72" fill="none" stroke="${C.navy800}" stroke-width="6" stroke-linejoin="round"/><rect x="-38" y="-130" width="66" height="9" rx="4" fill="${C.navy800}"/>
<circle cx="-4" cy="-96" r="11" fill="${C.skin}"/><path d="M-16 -98 Q-4 -116 10 -98 Z" fill="${C.amber}"/>
<rect x="58" y="-160" width="10" height="140" rx="3" fill="${C.navy800}"/><rect x="58" y="-24" width="68" height="9" rx="3" fill="${C.navy800}"/>
<rect x="70" y="-76" width="58" height="50" rx="4" fill="#fff"/><path d="M70 -50 H128 M99 -76 V-26" stroke="${C.lav300}" stroke-width="3"/>
${bolt(2, -48, 0.7, C.white)}
<circle cx="-28" cy="-18" r="18" fill="${C.navy900}"/><circle cx="-28" cy="-18" r="8" fill="${C.lav200}"/><circle cx="36" cy="-18" r="18" fill="${C.navy900}"/><circle cx="36" cy="-18" r="8" fill="${C.lav200}"/>
</g>`;

const ebus = ({ s = 1 } = {}) => `<g transform="scale(${s})">
<ellipse cx="0" cy="6" rx="210" ry="9" fill="${C.navy900}" opacity=".16"/>
<rect x="-90" y="-196" width="180" height="22" rx="8" fill="${C.green300}"/>
<rect x="-204" y="-178" width="408" height="148" rx="24" fill="#fff"/>
<rect x="-204" y="-84" width="408" height="20" fill="${C.green500}"/>
${Array.from({ length: 5 }, (_, i) => `<rect x="${-186 + i * 66}" y="-156" width="56" height="60" rx="8" fill="${C.lav100}"/>`).join("")}
<rect x="130" y="-156" width="60" height="96" rx="8" fill="${C.lav100}"/><rect x="-186" y="-60" width="372" height="30" fill="${C.lav200}"/>
<rect x="-204" y="-52" width="408" height="22" rx="8" fill="${C.navy800}"/>
<circle cx="-150" cy="-124" r="0" fill="none"/>
<circle cx="-150" cy="-26" r="30" fill="${C.navy900}"/><circle cx="-150" cy="-26" r="14" fill="${C.lav200}"/><circle cx="130" cy="-26" r="30" fill="${C.navy900}"/><circle cx="130" cy="-26" r="14" fill="${C.lav200}"/>
${bolt(-24, -122, 0.9, C.navy800)}
</g>`;

const tipper = ({ s = 1 } = {}) => `<g transform="scale(${s})">
<ellipse cx="0" cy="6" rx="150" ry="8" fill="${C.navy900}" opacity=".16"/>
<rect x="-150" y="-58" width="296" height="18" rx="5" fill="${C.navy800}"/>
<polygon points="-146,-62 -146,-128 26,-128 40,-62" fill="${C.navy600}"/><rect x="-146" y="-100" width="186" height="14" fill="${C.green500}"/>
<path d="M44 -62 V-126 H90 Q108 -126 116 -104 L128 -62 Z" fill="#fff"/><path d="M54 -116 H88 Q98 -116 104 -102 L108 -86 H54 Z" fill="${C.lav100}"/>
${bolt(-60, -112, 0.7, C.white)}
${[-100, -44, 94].map((x) => `<circle cx="${x}" cy="-26" r="26" fill="${C.navy900}"/><circle cx="${x}" cy="-26" r="12" fill="${C.lav200}"/>`).join("")}
</g>`;

function niche() {
  const teeth = [0, 1, 2, 3].map((i) => {
    const x = 780 + i * 165;
    return `<polygon points="${x},500 ${x},436 ${x + 165},500" fill="${C.navy700}"/><polygon points="${x + 6},452 ${x + 150},500 ${x + 6},500" fill="${C.green100}" opacity=".9"/>`;
  }).join("");
  const body = `
${sun(1180, 190, 76)}
${cloud(420, 160, 1.0, 130, -50)}${cloud(1640, 150, 0.85, 160, -100, 0.85)}${cloud(1780, 340, 0.8, 140, -30, 0.8)}
${skyline({ baseY: 790, fill: C.lav200, win: C.lav100, seed: 41, minH: 90, maxH: 250, lit: 0, wMin: 90, wMax: 190 })}
<rect x="1470" y="330" width="52" height="470" fill="${C.navy600}"/><rect x="1470" y="330" width="52" height="30" fill="${C.green500}"/>
<g transform="translate(1496 270)"><g class="bob" style="--t:3.6s"><path d="M0 24 C-34 6 -30 -26 0 -34 C30 -26 34 6 0 24 Z" fill="${C.green500}"/><path d="M0 24 V-20" stroke="${C.green100}" stroke-width="3.5" stroke-linecap="round"/></g></g>
<rect x="780" y="500" width="660" height="330" fill="#fff"/>${teeth}
<rect x="780" y="720" width="660" height="110" fill="${C.lav200}"/>
${Array.from({ length: 5 }, (_, i) => `<rect x="${816 + i * 56}" y="548" width="38" height="52" rx="5" fill="${C.green100}"/>`).join("")}
<rect x="1040" y="620" width="230" height="212" rx="8" fill="${C.navy800}"/>${Array.from({ length: 6 }, (_, i) => `<line x1="1040" y1="${652 + i * 30}" x2="1270" y2="${652 + i * 30}" stroke="${C.lav300}" stroke-width="3" opacity=".35"/>`).join("")}
<rect x="780" y="500" width="660" height="10" fill="${C.green500}"/>
${gear(1720, 520, 108, 14, C.navy600, { t: 26 })}${gear(1602, 650, 54, 8, C.green500, { t: 13, reverse: true })}
<rect x="0" y="832" width="1920" height="248" fill="${C.lav200}"/><rect x="0" y="832" width="1920" height="10" fill="${C.lav300}"/>
<rect x="0" y="986" width="1920" height="94" fill="${C.navy800}"/><line x1="0" y1="1034" x2="1920" y2="1034" stroke="#fff" stroke-width="6" opacity=".6" class="dash"/>
<rect x="722" y="560" width="20" height="272" fill="${C.navy600}"/><rect x="1196" y="560" width="20" height="272" fill="${C.navy600}"/>
<rect x="702" y="540" width="534" height="28" rx="7" fill="${C.green500}"/>
<rect x="900" y="568" width="64" height="20" rx="5" fill="${C.navy800}"/>
<g transform="translate(932 588)"><g class="swing"><line x1="0" y1="0" x2="0" y2="116" stroke="${C.navy800}" stroke-width="4"/><path d="M-14 116 Q0 142 14 116" fill="none" stroke="${C.navy800}" stroke-width="6" stroke-linecap="round"/><rect x="-36" y="132" width="72" height="54" rx="5" fill="#fff"/><path d="M-36 159 H36 M0 132 V186" stroke="${C.lav300}" stroke-width="3"/>${bolt(0, 159, 0.55, C.green500)}</g></g>
<g transform="translate(790 930)"><g class="shuttle" style="--dx:330px;--t:9s">${forklift({ s: 1 })}</g></g>
<g transform="translate(1600 962)">${tipper({ s: 0.78 })}</g>
${drive(ebus({ s: 0.8 }), { y: 1056, t: 26, d: -10 })}
`;
  return svg("Niche Electrification Projects: electric forklifts, tippers and buses at an industrial site", { body });
}

/* ---------------------------------------------------------------- 05 Mobility Technology */
function tech() {
  const streets = Array.from({ length: 7 }, (_, i) => `<line x1="${804 + i * 66}" y1="206" x2="${804 + i * 66}" y2="564" stroke="${C.navy400}" stroke-width="2" opacity=".35"/>`).join("") +
    Array.from({ length: 6 }, (_, i) => `<line x1="804" y1="${250 + i * 60}" x2="1204" y2="${250 + i * 60}" stroke="${C.navy400}" stroke-width="2" opacity=".35"/>`).join("");
  const chip = (x, y, d, icon) => `<g transform="translate(${x} ${y})"><g class="bob" style="--t:4s;--d:${d}s"><rect x="-70" y="-34" width="140" height="68" rx="18" fill="${C.navy900}" opacity=".12" transform="translate(6 8)"/><rect x="-70" y="-34" width="140" height="68" rx="18" fill="#fff"/><circle cx="-36" cy="0" r="22" fill="${C.green100}"/>${icon}<rect x="-6" y="-14" width="56" height="9" rx="4.5" fill="${C.navy800}"/><rect x="-6" y="4" width="40" height="8" rx="4" fill="${C.lav200}"/></g></g>`;
  const node = (x, y, d) => `<circle cx="${x}" cy="${y}" r="9" fill="${C.green500}"/><circle cx="${x}" cy="${y}" r="9" fill="none" stroke="${C.green500}" stroke-width="4" class="ring" style="--d:${d}s"/>`;
  const body = `
${sun(1680, 170, 64)}
${cloud(300, 170, 1.0, 140, -50)}${cloud(1300, 100, 0.7, 160, -80, 0.8)}${cloud(1760, 330, 0.75, 130, -20, 0.8)}
${skyline({ baseY: 780, fill: C.lav200, win: C.lav100, seed: 77, minH: 160, maxH: 420, lit: 0, wMin: 80, wMax: 170 })}
${skyline({ baseY: 850, fill: C.lav300, win: C.lav100, seed: 91, minH: 110, maxH: 290, lit: 0.2, litFill: "#fff", wMin: 70, wMax: 140 })}
<g transform="translate(1730 850)"><path d="M-30 0 L0 -430 L30 0 Z" fill="${C.navy600}"/><path d="M-16 -150 H16 M-12 -260 H12" stroke="${C.lav200}" stroke-width="4"/><circle cy="-440" r="12" fill="${C.green500}"/>${[0, 1.1, 2.2].map((d) => `<circle cy="-440" r="70" fill="none" stroke="${C.green500}" stroke-width="4" class="ring" style="--d:${d}s"/>`).join("")}</g>
<g fill="none" stroke="${C.green500}" stroke-width="3.5" stroke-linecap="round" class="flow" opacity=".9"><path d="M1010 590 Q 980 700 900 770"/><path d="M1180 590 Q 1230 700 1330 750"/><path d="M1300 590 Q 1520 640 1560 790"/></g>
${node(900, 770, 0)}${node(1330, 750, 0.8)}${node(1560, 790, 1.6)}
<g transform="translate(0 0)"><g class="bob" style="--t:6s">
<rect x="790" y="168" width="700" height="440" rx="32" fill="${C.navy900}" opacity=".14" transform="translate(10 14)"/>
<rect x="780" y="150" width="700" height="440" rx="32" fill="${C.navy800}"/>
<circle cx="812" cy="178" r="6" fill="${C.coral}"/><circle cx="834" cy="178" r="6" fill="${C.amber}"/><circle cx="856" cy="178" r="6" fill="${C.green500}"/>
<rect x="804" y="206" width="400" height="358" rx="18" fill="${C.navy700}"/>${streets}
<path d="M830 520 L900 470 L960 480 L1040 380 L1120 360 L1170 280" fill="none" stroke="${C.green500}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" class="dash"/>
<circle cx="900" cy="470" r="10" fill="#fff"/><circle cx="1040" cy="380" r="10" fill="#fff"/><circle cx="1040" cy="380" r="10" fill="none" stroke="#fff" stroke-width="4" class="ring"/>
<g transform="translate(1170 282) scale(.8)"><path d="M0 0 C-22 -22 -26 -34 -26 -44 A26 26 0 1 1 26 -44 C26 -34 22 -22 0 0 Z" fill="${C.green500}"/><circle cx="0" cy="-44" r="10" fill="#fff"/></g>
<rect x="1224" y="206" width="232" height="96" rx="16" fill="${C.navy700}"/><rect x="1244" y="228" width="84" height="12" rx="6" fill="${C.lav300}"/><rect x="1244" y="252" width="140" height="26" rx="8" fill="${C.green500}"/>
<rect x="1224" y="318" width="232" height="120" rx="16" fill="${C.navy700}"/>${[52, 84, 64, 98, 72, 90].map((h, i) => `<rect x="${1246 + i * 34}" y="${420 - h}" width="22" height="${h}" rx="6" fill="${i % 2 ? C.green300 : C.green500}" class="pulse" style="--d:${i * 0.25}s"/>`).join("")}
<rect x="1224" y="454" width="232" height="110" rx="16" fill="${C.navy700}"/>
<path d="M1244 536 L1286 500 L1324 520 L1368 478 L1436 494 V548 H1244 Z" fill="${C.green500}" opacity=".22"/><path d="M1244 536 L1286 500 L1324 520 L1368 478 L1436 494" fill="none" stroke="${C.green300}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
</g></g>
${chip(700, 330, 0, bolt(-36, 0, 0.7, C.green600))}${chip(1560, 330, 1.3, `<circle cx="-36" cy="0" r="9" fill="${C.green600}"/><circle cx="-36" cy="0" r="14" fill="none" stroke="${C.green600}" stroke-width="3"/>`)}${chip(1590, 500, 2.4, check(-36, 0, 0.9, C.green600))}
${road({ top: 920, lane: 1010 })}
${drive(`${van({ s: 0.62, flip: true, cab: C.navy600 })}${pin(0, -150, C.green500, 2.6, 0.4)}`, { y: 978, from: 2400, to: -700, t: 27, d: -10 })}
${drive(`${van({ s: 0.9 })}${pin(0, -210, C.coral, 2.4, 0)}`, { y: 1050, t: 20, d: -7 })}
${drive(`${scooter({ s: 0.95 })}${pin(0, -170, C.coral, 2.8, 0.8)}`, { y: 1030, t: 13, d: -3 })}
${drone(1010, 720, 3.8, -0.6, false)}
`;
  return svg("Mobility Technology: a fleet-management dashboard tracking connected electric vehicles across a city", { body });
}

const scenes = [
  ["01-ev-logistics.svg", evLogistics],
  ["02-strategic-asset-leasing.svg", assetLeasing],
  ["03-energy-infrastructure.svg", energy],
  ["04-niche-electrification.svg", niche],
  ["05-mobility-technology.svg", tech],
];
for (const [name, fn] of scenes) {
  const markup = fn();
  writeFileSync(join(out, name), markup, "utf8");
  console.log(name.padEnd(36), `${(markup.length / 1024).toFixed(1)} KB`);
}
