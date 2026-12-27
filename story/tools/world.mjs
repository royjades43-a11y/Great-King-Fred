// PESABRAIN STORY WORLD — the "show what is said" library.
// If the voiceover says "a farmer", we see a farmer. If he goes to the hospital, we cut to a hospital.
// Everything is drawn in the house style: ledger-paper palette, flat colour, thick ink outlines.
//
// PLACES:   every set is a wide world, x -800..3200, ground line at y = 940 (same as EP07),
//           so the camera can travel inside it. Main action area is x 0..2400.
// PEOPLE:   person(role, o) = a bean in costume. Roles below. Other people are beans in other colours.
// PROPS:    story objects that the places do not already have (ambulance, tractor, newspaper...).
import { C, K, K3, at, txt, bean, car, house } from "../../moneybrain/tools/kit.mjs";

const INK = `stroke="${C.ink}" stroke-linecap="round" stroke-linejoin="round"`;
const SKY = "#DCE6E2", MINT = "#DCE9DF", BLUSH = "#F1DCCB";
const W0 = -800, WW = 4000; // world extent

/* ============================ shared pieces ============================ */
const ground = (col, line = true) => `<rect x="${W0}" y="940" width="${WW}" height="1000" fill="${col}"/>${line ? `<path d="M ${W0} 940 L ${W0 + WW} 940" ${INK} stroke-width="6"/>` : ""}`;
const wall = (col) => `<rect x="${W0}" y="-1000" width="${WW}" height="1940" fill="${col}"/>`;
const skirting = (col = "#E2CFA4") => `<rect x="${W0}" y="905" width="${WW}" height="36" fill="${col}" ${K3}/>`;
const clouds = (xs, y = 180) => xs.map((x, i) => `<path d="M ${x} ${y + (i % 2) * 50} q 60 -56 120 0 q 60 -56 120 0" fill="none" stroke="${C.white}" stroke-width="14" stroke-linecap="round"/>`).join("");
const sun = (x, y) => `<circle cx="${x}" cy="${y}" r="70" fill="${C.gold}" ${K3}/>`;
const windowBox = (x, y, w, h, inner = "", col = "#BFD9E6") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${col}" ${K}/>${inner}
  <path d="M ${x + w / 2} ${y} L ${x + w / 2} ${y + h} M ${x} ${y + h / 2} L ${x + w} ${y + h / 2}" ${INK} stroke-width="8"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="none" ${K}/>`;
const skyline = (x, y, w, h) => {
  let s = ""; const n = Math.floor(w / 70);
  for (let i = 0; i < n; i++) { const bh = 60 + ((i * 47) % 120); s += `<rect x="${x + i * 70}" y="${y + h - bh}" width="62" height="${bh}" fill="#9FB3BE"/>`; }
  return s;
};
const plant = (x) => `<rect x="${x - 40}" y="860" width="80" height="80" rx="10" fill="${C.terra}" ${K3}/>${[-30, 0, 30].map((d) => `<path d="M ${x} 860 Q ${x + d * 2} 780 ${x + d * 3} 740" fill="none" stroke="${C.oliveDk}" stroke-width="8" stroke-linecap="round"/><ellipse cx="${x + d * 3}" cy="740" rx="26" ry="14" fill="${C.olive}" ${K3} transform="rotate(${d} ${x + d * 3} 740)"/>`).join("")}`;
const wallClock = (x, y) => `<circle cx="${x}" cy="${y}" r="56" fill="${C.white}" ${K}/><path d="M ${x} ${y} L ${x} ${y - 34} M ${x} ${y} L ${x + 24} ${y + 10}" ${INK} stroke-width="6"/>`;
const frame = (x, y, w, h, inner) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C.woodDk}" ${K}/><rect x="${x + 14}" y="${y + 14}" width="${w - 28}" height="${h - 28}" fill="${C.paper}" ${K3}/>${inner}`;
const mountains = (y) => `<path d="M -800 ${y} L -300 ${y - 260} L 200 ${y - 60} L 700 ${y - 320} L 1300 ${y - 80} L 1900 ${y - 300} L 2500 ${y - 40} L 3200 ${y - 240} L 3200 ${y} Z" fill="#B9C7B4" opacity="0.8"/>`;

/* ================================ PLACES ================================ */
export const PLACES = {
  // a farm: barn x 150..750, field rows x 1100..2300, fence, sun
  farm() {
    const rows = Array.from({ length: 9 }, (_, i) => `<path d="M ${1100 + i * 140} 945 L ${960 + i * 175} 1500" stroke="${C.oliveDk}" stroke-width="22" stroke-linecap="round" opacity="0.55"/>`).join("");
    const crops = Array.from({ length: 9 }, (_, i) => `<path d="M ${1100 + i * 140} 940 l -16 -40 m 16 40 l 16 -46 m -16 46 l 0 -54" fill="none" stroke="${C.oliveDk}" stroke-width="6" stroke-linecap="round"/>`).join("");
    const fence = Array.from({ length: 12 }, (_, i) => `<rect x="${-700 + i * 70}" y="820" width="22" height="120" fill="${C.white}" ${K3}/>`).join("");
    return `${wall(SKY)}${sun(2500, 170)}${clouds([0, 900, 1700, 2700])}${mountains(940)}
      ${ground("#C9B98A")}<rect x="${W0}" y="940" width="${WW}" height="60" fill="#B7C58F"/>${rows}${crops}
      <path d="M -720 860 L 120 860 M -720 905 L 120 905" ${INK} stroke-width="8"/>${fence}
      <path d="M 150 940 L 150 520 L 450 330 L 750 520 L 750 940 Z" fill="${C.red}" ${K}/><path d="M 120 540 L 450 300 L 780 540" fill="none" ${INK} stroke-width="14"/>
      <rect x="330" y="680" width="240" height="260" fill="${C.white}" ${K}/><path d="M 330 680 L 570 940 M 570 680 L 330 940" ${INK} stroke-width="8"/>
      <rect x="390" y="450" width="120" height="100" fill="${C.white}" ${K3}/><path d="M 450 450 L 450 550 M 390 500 L 510 500" ${K3}/>
      <rect x="820" y="560" width="160" height="380" rx="70" fill="${C.grey}" ${K}/><path d="M 820 640 L 980 640 M 820 720 L 980 720" ${K3}/><path d="M 820 600 Q 900 520 980 600" fill="${C.slateDk}" ${K3}/>`;
  },
  // hospital, outside: building x 400..2000 with a red cross, glass doors at x 1200
  hospital() {
    let win = "";
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { if (r === 2 && (c === 2 || c === 3)) continue; win += `<rect x="${480 + c * 250}" y="${260 + r * 190}" width="150" height="120" rx="6" fill="#BFD9E6" ${K3}/>`; }
    return `${wall(SKY)}${clouds([-400, 600, 2300])}${sun(2700, 160)}${ground(C.grey)}<path d="M ${W0} 1000 L ${W0 + WW} 1000" stroke="#B5AE9F" stroke-width="4"/>
      <rect x="400" y="200" width="1600" height="740" fill="${C.white}" ${K}/><rect x="380" y="170" width="1640" height="50" fill="${C.slateDk}" ${K}/>
      ${win}
      <rect x="1080" y="10" width="240" height="160" rx="16" fill="${C.white}" ${K}/><path d="M 1170 40 L 1230 40 L 1230 70 L 1260 70 L 1260 110 L 1230 110 L 1230 140 L 1170 140 L 1170 110 L 1140 110 L 1140 70 L 1170 70 Z" fill="${C.red}" ${K3}/>
      <rect x="1040" y="700" width="320" height="240" fill="#BFD9E6" ${K}/><path d="M 1200 700 L 1200 940" ${INK} stroke-width="6"/><rect x="1000" y="660" width="400" height="44" fill="${C.red}" ${K3}/>
      ${txt(1200, 684, "HOSPITAL", 30, C.white, { font: "bold" })}${plant(900)}${plant(1500)}`;
  },
  // hospital ward, inside: bed x 600..1300, monitor at 1450, window at 300, IV pole at 1380
  ward() {
    return `${wall(MINT)}${skirting("#C7D9CC")}${ground("#D4D9D2")}
      ${windowBox(150, 220, 380, 380, `<rect x="150" y="220" width="380" height="380" fill="#BFD9E6"/>${clouds([200], 330)}`)}
      <path d="M 560 160 L 1500 160" ${INK} stroke-width="8"/>${[600, 680, 760].map((x) => `<path d="M ${x} 160 Q ${x + 30} 500 ${x} 860" fill="none" stroke="#A9C3B2" stroke-width="30"/>`).join("")}
      <rect x="620" y="560" width="40" height="380" rx="10" fill="${C.grey}" ${K}/><rect x="1260" y="680" width="40" height="260" rx="10" fill="${C.grey}" ${K}/>
      <rect x="640" y="720" width="640" height="90" rx="20" fill="${C.white}" ${K}/><rect x="660" y="810" width="600" height="40" fill="${C.grey}" ${K3}/>
      <rect x="700" y="660" width="180" height="70" rx="30" fill="${C.white}" ${K3}/>
      <path d="M 1380 940 L 1380 400 M 1340 400 L 1420 400" ${INK} stroke-width="8"/><rect x="1395" y="410" width="60" height="100" rx="14" fill="#D7EEF5" ${K3}/><path d="M 1425 510 Q 1420 640 1300 700" fill="none" ${INK} stroke-width="3"/>
      <rect x="1520" y="430" width="280" height="200" rx="18" fill="${C.ink}" ${K}/><polyline points="1545,540 1600,540 1625,480 1650,600 1675,540 1775,540" fill="none" stroke="#7FD49A" stroke-width="8" stroke-linejoin="round"/>
      <path d="M 1660 630 L 1660 940" ${INK} stroke-width="10"/><path d="M 1600 940 L 1720 940" ${INK} stroke-width="10"/>${wallClock(2100, 300)}`;
  },
  // office: desks at x 500 and 1500, city window 900..1500, water cooler 2100
  office() {
    const desk = (x) => `<rect x="${x - 260}" y="740" width="520" height="34" fill="${C.wood}" ${K}/><path d="M ${x - 230} 774 L ${x - 230} 940 M ${x + 230} 774 L ${x + 230} 940" ${INK} stroke-width="10"/>
      <rect x="${x - 110}" y="560" width="220" height="150" rx="10" fill="${C.ink}" ${K}/><rect x="${x - 96}" y="574" width="192" height="122" rx="6" fill="${C.screen}"/><path d="M ${x} 710 L ${x} 740 M ${x - 40} 740 L ${x + 40} 740" ${INK} stroke-width="8"/>
      <rect x="${x + 140}" y="690" width="60" height="50" rx="6" fill="${C.white}" ${K3}/>`;
    return `${wall("#E8E1CF")}${skirting()}${ground("#B9AE98")}
      ${windowBox(880, 180, 640, 420, `<rect x="880" y="180" width="640" height="420" fill="#CFE3EA"/>${skyline(890, 300, 620, 300)}`)}
      ${desk(500)}${desk(1900)}${wallClock(1200, 90)}${plant(1250)}
      <rect x="2380" y="560" width="120" height="380" rx="10" fill="${C.white}" ${K}/><rect x="2390" y="420" width="100" height="150" rx="30" fill="#BFD9E6" ${K}/>
      ${frame(-300, 300, 300, 220, `<polyline points="-260,480 -200,440 -140,460 -80,380 -40,400" fill="none" stroke="${C.olive}" stroke-width="10"/>`)}`;
  },
  // bank: columns, counter with three teller windows x 300..1500, vault door at 2000
  bank() {
    const cols = [-300, 1700].map((x) => `<rect x="${x}" y="150" width="90" height="790" fill="${C.white}" ${K}/><rect x="${x - 20}" y="130" width="130" height="40" fill="${C.white}" ${K3}/><rect x="${x - 20}" y="900" width="130" height="40" fill="${C.white}" ${K3}/>`).join("");
    const tellers = [400, 800, 1200].map((x) => `<rect x="${x - 150}" y="400" width="300" height="260" fill="#CFE3EA" ${K}/><path d="M ${x - 150} 470 L ${x + 150} 470" ${K3}/><rect x="${x - 60}" y="620" width="120" height="40" fill="${C.ink}" opacity="0.3"/>`).join("");
    return `${wall("#EADFC8")}${ground("#CFC4AC")}${cols}
      <rect x="200" y="300" width="1200" height="60" fill="${C.oliveDk}" ${K}/>${txt(800, 330, "BANK", 44, C.white, { font: "bold" })}
      ${tellers}<rect x="200" y="660" width="1200" height="280" fill="${C.wood}" ${K}/><rect x="180" y="650" width="1240" height="30" fill="${C.woodDk}" ${K3}/>
      <circle cx="2250" cy="560" r="300" fill="${C.grey}" ${K}/><circle cx="2250" cy="560" r="230" fill="#B8B2A5" ${K}/>
      ${[0, 60, 120].map((a) => `<path d="M 2250 560 L ${2250 + Math.cos((a * Math.PI) / 180) * 110} ${560 + Math.sin((a * Math.PI) / 180) * 110} M 2250 560 L ${2250 - Math.cos((a * Math.PI) / 180) * 110} ${560 - Math.sin((a * Math.PI) / 180) * 110}" ${INK} stroke-width="14"/>`).join("")}
      <circle cx="2250" cy="560" r="40" fill="${C.gold}" ${K}/>`;
  },
  // supermarket: shelves x 100..1600, checkout at 2100
  market() {
    const goods = (x, y) => Array.from({ length: 7 }, (_, i) => { const c = [C.red, C.olive, C.mustard, C.slateDk, C.terra, C.pink, C.white][(i + x / 100) % 7 | 0]; const h = 50 + ((i * 13) % 30); return `<rect x="${x + i * 62}" y="${y - h}" width="52" height="${h}" rx="6" fill="${c}" ${K3}/>`; }).join("");
    const shelf = (x) => `<rect x="${x}" y="300" width="460" height="640" fill="${C.paper2}" ${K}/>${[480, 660, 840].map((y) => `<rect x="${x}" y="${y}" width="460" height="20" fill="${C.woodDk}" ${K3}/>${goods(x + 10, y)}`).join("")}`;
    return `${wall("#EFE6CF")}${ground("#D8D0BC")}${Array.from({ length: 26 }, (_, i) => `<path d="M ${i * 160 - 800} 940 L ${i * 160 - 920} 1500" stroke="#C4BBA6" stroke-width="3"/>`).join("")}
      ${shelf(80)}${shelf(620)}${shelf(1160)}
      <rect x="1850" y="740" width="520" height="200" fill="${C.slateDk}" ${K}/><rect x="1840" y="720" width="540" height="30" fill="${C.ink}"/>
      <rect x="2200" y="600" width="150" height="120" rx="10" fill="${C.grey}" ${K}/><rect x="2215" y="615" width="120" height="50" fill="${C.screen}" ${K3}/>
      <rect x="1900" y="160" width="420" height="90" rx="14" fill="${C.red}" ${K}/>${txt(2110, 205, "CHECKOUT", 40, C.white, { font: "bold" })}`;
  },
  // kitchen: fridge x 300, counter + stove x 700..1500, window 900, table at 2000
  kitchen() {
    return `${wall(BLUSH)}${Array.from({ length: 22 }, (_, i) => `<path d="M ${i * 180 - 800} 560 L ${i * 180 - 800} 740" stroke="#E6CBB5" stroke-width="6"/>`).join("")}${skirting("#E2C4A9")}${ground(C.wood)}
      <rect x="160" y="420" width="280" height="520" rx="24" fill="#DCEFF7" ${K}/><path d="M 160 600 L 440 600" ${INK} stroke-width="6"/><path d="M 400 470 L 400 560 M 400 640 L 400 760" ${INK} stroke-width="10"/>
      <rect x="620" y="740" width="900" height="200" fill="${C.white}" ${K}/><rect x="600" y="720" width="940" height="30" fill="${C.woodDk}" ${K3}/>
      ${[720, 900, 1080, 1260].map((x) => `<rect x="${x}" y="780" width="140" height="130" rx="8" fill="none" ${K3}/>`).join("")}
      <rect x="1180" y="690" width="260" height="34" fill="${C.ink}"/>${[1240, 1380].map((x) => `<ellipse cx="${x}" cy="690" rx="44" ry="10" fill="none" stroke="${C.red}" stroke-width="5"/>`).join("")}
      ${windowBox(780, 260, 340, 300, `<rect x="780" y="260" width="340" height="300" fill="#BFD9E6"/>${sun(1040, 330)}`)}
      <rect x="1800" y="740" width="460" height="34" fill="${C.woodDk}" ${K}/><path d="M 1840 774 L 1840 940 M 2220 774 L 2220 940" ${INK} stroke-width="12"/>`;
  },
  // restaurant: round table centred at x 1200 (top at y 760), lamps, framed art, kitchen door at 2300
  restaurant() {
    const lamp = (x) => `<path d="M ${x} -400 L ${x} 250" ${INK} stroke-width="4"/><path d="M ${x - 70} 320 L ${x + 70} 320 L ${x + 40} 250 L ${x - 40} 250 Z" fill="${C.mustard}" ${K3}/><ellipse cx="${x}" cy="330" rx="40" ry="12" fill="${C.gold}" opacity="0.8"/>`;
    const stripes = Array.from({ length: 40 }, (_, i) => `<rect x="${i * 100 - 800}" y="-400" width="50" height="1340" fill="#8E4A3B" opacity="0.14"/>`).join("");
    return `${wall("#E9CDB0")}${stripes}<rect x="${W0}" y="560" width="${WW}" height="380" fill="#7A4A35"/><path d="M ${W0} 560 L ${W0 + WW} 560" ${INK} stroke-width="8"/>${ground("#5E3A2B")}
      ${frame(100, 220, 260, 200, `<path d="M 130 390 L 190 310 L 240 360 L 280 300 L 330 390 Z" fill="${C.olive}" ${K3}/>`)}${frame(1950, 200, 220, 260, `<circle cx="2060" cy="330" r="50" fill="${C.red}" ${K3}/>`)}
      ${lamp(800)}${lamp(1200)}${lamp(1600)}
      <rect x="2260" y="420" width="300" height="520" rx="6" fill="${C.woodDk}" ${K}/><circle cx="2410" cy="560" r="50" fill="#BFD9E6" ${K3}/>
      <ellipse cx="1200" cy="770" rx="520" ry="54" fill="${C.white}" ${K}/><path d="M 700 780 Q 760 900 760 930 M 1700 780 Q 1640 900 1640 930" fill="none" stroke="${C.white}" stroke-width="10"/>
      <path d="M 1200 820 L 1200 940 M 1110 940 L 1290 940" ${INK} stroke-width="14"/>
      <rect x="1184" y="680" width="32" height="70" rx="6" fill="${C.white}" ${K3}/><path d="M 1200 680 Q 1188 660 1200 640 Q 1212 660 1200 680 Z" fill="${C.gold}" ${K3}/>`;
  },
  // suburban street: three houses at x 300, 1200, 2100 with lawns and driveways, fences; sky
  suburb() {
    const hs = [[300, C.terra], [1200, C.slateDk], [2100, C.olive]].map(([x, col]) => `${at(x, 860, 2.2, house({ color: col }))}<rect x="${x + 330}" y="860" width="230" height="80" fill="${C.grey}" ${K3}/>`).join("");
    const pickets = (x0, n) => Array.from({ length: n }, (_, i) => `<path d="M ${x0 + i * 46} 940 L ${x0 + i * 46} 860 L ${x0 + i * 46 + 14} 846 L ${x0 + i * 46 + 28} 860 L ${x0 + i * 46 + 28} 940 Z" fill="${C.white}" ${K3}/>`).join("");
    return `${wall(SKY)}${sun(-400, 170)}${clouds([200, 1300, 2500])}<rect x="${W0}" y="840" width="${WW}" height="100" fill="#B7C58F"/>${hs}
      ${pickets(-760, 12)}${pickets(2700, 12)}${ground(C.grey)}<path d="M ${W0} 1040 L ${W0 + WW} 1040" stroke="${C.white}" stroke-width="10" stroke-dasharray="60 50"/>`;
  },
  // town square, 1913: brick shopfronts, gas lamps, a newsstand at 1700
  oldtown() {
    const front = (x, col, sign) => `<rect x="${x}" y="260" width="560" height="680" fill="${col}" ${K}/>${Array.from({ length: 6 }, (_, r) => `<path d="M ${x} ${330 + r * 110} L ${x + 560} ${330 + r * 110}" stroke="${C.ink}" stroke-width="2" opacity="0.15"/>`).join("")}
      <rect x="${x + 40}" y="300" width="480" height="80" fill="${C.ink}" ${K3}/>${txt(x + 280, 342, sign, 36, C.gold, { font: "bold" })}
      <rect x="${x + 60}" y="520" width="200" height="300" fill="#CFE3EA" ${K}/><rect x="${x + 320}" y="560" width="160" height="380" fill="${C.woodDk}" ${K}/>`;
    const gas = (x) => `<path d="M ${x} 940 L ${x} 500" ${INK} stroke-width="12"/><path d="M ${x - 40} 500 L ${x + 40} 500 L ${x + 26} 430 L ${x - 26} 430 Z" fill="${C.gold}" ${K3}/>`;
    return `${wall("#E4D5B5")}${front(-400, "#B9785E", "GROCER")}${front(300, "#A8836A", "TAILOR")}${front(1000, "#9C6B57", "MOTORS")}${front(2200, "#B9785E", "BAKERY")}
      ${gas(200)}${gas(1660)}${ground("#C4B79A")}${Array.from({ length: 30 }, (_, i) => `<path d="M ${i * 140 - 800} 980 L ${i * 140 - 740} 980" ${INK} stroke-width="3" opacity="0.3"/>`).join("")}
      <rect x="1720" y="700" width="380" height="240" fill="${C.oliveDk}" ${K}/><path d="M 1700 700 L 1910 600 L 2120 700 Z" fill="${C.red}" ${K}/>
      ${[1760, 1860, 1960].map((x) => `<rect x="${x}" y="740" width="80" height="100" fill="${C.white}" ${K3}/>`).join("")}`;
  },
  // courthouse (or any civic building): pediment, columns, steps. label on the frieze
  civic(label = "COURT") {
    return `${wall(SKY)}${clouds([-300, 2400])}${ground(C.grey)}
      <path d="M 300 330 L 1200 90 L 2100 330 Z" fill="${C.white}" ${K}/><rect x="300" y="330" width="1800" height="90" fill="${C.white}" ${K}/>${txt(1200, 378, label, 54, C.ink, { font: "bold" })}
      ${Array.from({ length: 7 }, (_, i) => `<rect x="${380 + i * 260}" y="420" width="90" height="400" fill="${C.white}" ${K}/>`).join("")}
      ${[0, 1, 2].map((i) => `<rect x="${260 - i * 40}" y="${820 + i * 40}" width="${1880 + i * 80}" height="40" fill="${C.paper2}" ${K3}/>`).join("")}`;
  },
  // hall with booths and bunting (a fair, a meeting, a workplace event): booths at x 300, 1100, 1900
  hall() {
    const bunting = Array.from({ length: 30 }, (_, i) => `<path d="M ${i * 120 - 800} 60 l 60 0 l -30 60 Z" fill="${[C.red, C.mustard, C.olive, C.slateDk][i % 4]}" ${K3}/>`).join("");
    const booth = (x, col) => `<rect x="${x - 300}" y="420" width="600" height="80" fill="${col}" ${K}/>${Array.from({ length: 6 }, (_, i) => `<path d="M ${x - 300 + i * 100} 500 q 50 40 100 0" fill="${i % 2 ? C.white : col}" ${K3}/>`).join("")}
      <path d="M ${x - 280} 500 L ${x - 280} 940 M ${x + 280} 500 L ${x + 280} 940" ${INK} stroke-width="10"/><rect x="${x - 280}" y="760" width="560" height="180" fill="${C.white}" ${K}/>`;
    return `${wall("#EBE2CC")}<path d="M -800 60 L 3200 60" ${INK} stroke-width="4"/>${bunting}${skirting()}${ground("#CDBF9E")}${booth(300, C.slateDk)}${booth(1100, C.terra)}${booth(1900, C.oliveDk)}`;
  },
  // beach: sea from y 620, sand, palm at 300, umbrella at 1800
  beach() {
    return `${wall("#CFE6EE")}${sun(2200, 200)}${clouds([100, 1100])}<rect x="${W0}" y="620" width="${WW}" height="320" fill="#7FB3C6"/>
      ${Array.from({ length: 12 }, (_, i) => `<path d="M ${i * 340 - 800} ${700 + (i % 3) * 60} q 40 -24 80 0" fill="none" stroke="${C.white}" stroke-width="8" stroke-linecap="round"/>`).join("")}
      ${ground("#EFD9A4")}<path d="M 300 940 Q 330 700 280 440" fill="none" stroke="${C.woodDk}" stroke-width="36" stroke-linecap="round"/>
      ${[-60, -20, 30, 70].map((a) => `<path d="M 280 440 q ${a * 3} -60 ${a * 5} 60" fill="none" stroke="${C.oliveDk}" stroke-width="30" stroke-linecap="round"/>`).join("")}
      <path d="M 1800 940 L 1800 600" ${INK} stroke-width="10"/><path d="M 1560 620 Q 1800 420 2040 620 Z" fill="${C.red}" ${K}/><path d="M 1720 620 Q 1800 470 1880 620" fill="${C.white}" ${K3}/>`;
  },
  // living room (a friend's flat, a party): sofa 600..1300, TV wall 1600, window 200
  living() {
    return `${wall("#EFE3C6")}${Array.from({ length: 40 }, (_, i) => `<path d="M ${i * 100 - 800} -400 L ${i * 100 - 800} 940" stroke="#E6D9BA" stroke-width="14"/>`).join("")}${skirting()}${ground(C.wood)}
      ${windowBox(120, 230, 360, 340, `<rect x="120" y="230" width="360" height="340" fill="#BFD9E6"/>${clouds([150], 330)}`)}
      <rect x="560" y="700" width="760" height="150" rx="40" fill="${C.terra}" ${K}/><rect x="520" y="760" width="110" height="180" rx="40" fill="${C.terra}" ${K}/><rect x="1250" y="760" width="110" height="180" rx="40" fill="${C.terra}" ${K}/>
      <rect x="610" y="800" width="660" height="90" rx="26" fill="#D58E6C" ${K}/>
      <rect x="1560" y="380" width="520" height="320" rx="18" fill="${C.ink}" ${K}/><rect x="1580" y="400" width="480" height="280" rx="8" fill="#CFE3EA"/>
      <rect x="1600" y="760" width="440" height="180" fill="${C.woodDk}" ${K}/>${plant(2300)}`;
  },
  // cinema: two screening rooms. Room A screen x 100..900 (y 140..560), room B screen x 1500..2300; divider wall at x 1200.
  // The audience faces the camera and looks up at the screen; beats draw the film on the screen and P.seats() in front of the people.
  cinema() {
    const room = (x0, x1) => `<rect x="${x0}" y="-1000" width="${x1 - x0}" height="1940" fill="#4A4152"/>${Array.from({ length: Math.floor((x1 - x0) / 120) }, (_, i) => `<rect x="${x0 + 20 + i * 120}" y="60" width="70" height="840" rx="30" fill="#544A5E"/>`).join("")}`;
    return `${room(W0, 1200)}${room(1200, W0 + WW)}<rect x="1170" y="-1000" width="60" height="1940" fill="#2E2833"/>
      <rect x="80" y="120" width="840" height="460" fill="${C.ink}"/><rect x="100" y="140" width="800" height="420" fill="#DDE3E6"/>
      <rect x="1480" y="120" width="840" height="460" fill="${C.ink}"/><rect x="1500" y="140" width="800" height="420" fill="#DDE3E6"/>
      <path d="M 60 120 L 940 120 M 1460 120 L 2340 120" stroke="#8E2F2A" stroke-width="40"/>
      <rect x="${W0}" y="940" width="${WW}" height="1000" fill="#5A3A3A"/><path d="M ${W0} 940 L ${W0 + WW} 940" ${INK} stroke-width="6"/>
      `;
  },
  // mechanic's garage: tool wall x 100..800, car lift at x 1300 (posts 1000 / 1600), roll-up door x 1900..2500 open to the street
  garage() {
    const tools = Array.from({ length: 6 }, (_, i) => { const x = 160 + i * 110; return i % 2 ? `<path d="M ${x} 330 L ${x} 470" ${INK} stroke-width="14"/><circle cx="${x}" cy="320" r="22" fill="none" ${INK} stroke-width="10"/>` : `<rect x="${x - 16}" y="320" width="32" height="150" rx="8" fill="${C.red}" ${K3}/>`; }).join("");
    return `${wall("#C9D2D6")}<rect x="${W0}" y="-1000" width="${WW}" height="1180" fill="#B9C4C9"/><path d="M ${W0} 180 L ${W0 + WW} 180" ${INK} stroke-width="5"/>
      <rect x="100" y="280" width="700" height="240" fill="#D9B07A" ${K}/>${Array.from({ length: 40 }, (_, i) => `<circle cx="${130 + (i % 10) * 70}" cy="${300 + Math.floor(i / 10) * 60}" r="4" fill="${C.woodDk}"/>`).join("")}${tools}
      <rect x="140" y="700" width="300" height="240" fill="${C.red}" ${K}/>${[740, 820, 880].map((y) => `<path d="M 140 ${y} L 440 ${y}" ${K3}/>`).join("")}
      <rect x="980" y="380" width="40" height="560" fill="${C.mustard}" ${K}/><rect x="1580" y="380" width="40" height="560" fill="${C.mustard}" ${K}/>
      <rect x="1880" y="200" width="640" height="740" fill="${SKY}" ${K}/><rect x="1880" y="200" width="640" height="120" fill="#9FB0B8" ${K3}/>${[230, 260, 290].map((y) => `<path d="M 1880 ${y} L 2520 ${y}" ${K3}/>`).join("")}
      ${at(2200, 940, 1.6, house({ color: C.olive }))}
      ${ground("#9A9C98")}${Array.from({ length: 10 }, (_, i) => `<ellipse cx="${-300 + i * 400}" cy="${1000 + (i % 3) * 40}" rx="70" ry="14" fill="${C.ink}" opacity="0.12"/>`).join("")}
      <rect x="150" y="170" width="600" height="80" rx="10" fill="${C.ink}" ${K3}/>${txt(450, 212, "AUTO REPAIR", 44, C.gold, { font: "bold" })}`;
  },
  // airport gate: big window with a plane x 200..1900, departures board at 2200, seats row at 1000
  airport() {
    return `${wall("#E4E1D8")}<rect x="200" y="140" width="1700" height="640" fill="#CFE6EE" ${K}/>${clouds([350, 1200], 260)}
      <g transform="translate(1050 470)"><path d="M -520 0 Q -520 -60 -440 -60 L 420 -60 Q 520 -40 540 0 Q 520 40 420 50 L -440 50 Q -520 50 -520 0 Z" fill="${C.white}" ${K}/>
      <path d="M -60 -50 L 140 -260 L 220 -260 L 120 -50 Z M -60 40 L 120 230 L 200 230 L 100 40 Z" fill="${C.slateDk}" ${K}/><path d="M -480 -50 L -540 -200 L -460 -200 L -400 -60 Z" fill="${C.red}" ${K}/>
      ${Array.from({ length: 9 }, (_, i) => `<circle cx="${-340 + i * 80}" cy="-10" r="14" fill="#9FB8C6" ${K3}/>`).join("")}</g>
      ${[600, 1050, 1500].map((x) => `<path d="M ${x} 140 L ${x} 780" ${INK} stroke-width="8"/>`).join("")}
      <rect x="2000" y="180" width="560" height="380" rx="12" fill="${C.ink}" ${K}/>${txt(2280, 230, "DEPARTURES", 36, C.gold, { font: "bold" })}
      ${["HOME   14:05", "NYC    15:30", "LA     16:10", "MIAMI  17:45"].map((t, i) => txt(2050, 300 + i * 66, t, 32, C.white, { font: "mono", anchor: "start" })).join("")}
      ${ground("#BDB7A8")}`;
  },
};
export const placeNames = Object.keys(PLACES);

/* ================================ PEOPLE ================================ */
// hats sit on the head (drawn last), clothes sit on the body (drawn under the arms, via bean's `wear` slot)
const HAT = {
  straw: `<ellipse cx="4" cy="-370" rx="128" ry="24" fill="${C.gold}" ${K}/><path d="M -62 -372 Q -58 -446 4 -448 Q 66 -446 70 -372 Z" fill="${C.gold}" ${K}/><path d="M -62 -392 Q 4 -378 70 -392" fill="none" stroke="${C.red}" stroke-width="12"/>`,
  bowler: `<ellipse cx="4" cy="-366" rx="104" ry="18" fill="${C.ink}"/><path d="M -60 -368 Q -60 -450 4 -452 Q 68 -450 68 -368 Z" fill="${C.ink}"/><path d="M -60 -384 Q 4 -372 68 -384" fill="none" stroke="${C.terra}" stroke-width="8"/>`,
  toque: `<rect x="-52" y="-420" width="112" height="56" fill="${C.white}" ${K}/><path d="M -56 -418 C -110 -440 -80 -520 -20 -496 C 0 -540 60 -530 66 -494 C 120 -508 120 -430 64 -418 Z" fill="${C.white}" ${K}/>`,
  hardhat: `<path d="M -84 -360 Q -80 -460 4 -462 Q 88 -460 92 -360 Z" fill="${C.mustard}" ${K}/><rect x="-104" y="-372" width="216" height="22" rx="10" fill="${C.mustard}" ${K}/><path d="M 4 -462 L 4 -372" ${K3}/>`,
  grad: `<path d="M -96 -400 L 4 -440 L 104 -400 L 4 -360 Z" fill="${C.ink}" ${K3}/><path d="M -50 -384 L -50 -350 Q 4 -334 58 -350 L 58 -384" fill="${C.ink}"/><path d="M 4 -400 L 90 -380 L 92 -320" fill="none" stroke="${C.gold}" stroke-width="6"/><circle cx="92" cy="-316" r="9" fill="${C.gold}"/>`,
  nurse: `<path d="M -54 -376 L -44 -424 L 52 -424 L 62 -376 Q 4 -390 -54 -376 Z" fill="${C.white}" ${K}/><path d="M -2 -414 L 10 -414 L 10 -404 L 20 -404 L 20 -392 L 10 -392 L 10 -382 L -2 -382 L -2 -392 L -12 -392 L -12 -404 L -2 -404 Z" fill="${C.red}"/>`,
  mirror: `<path d="M -70 -330 Q 4 -360 78 -330" fill="none" ${INK} stroke-width="8"/><circle cx="4" cy="-352" r="28" fill="#DCEFF7" ${K3}/><circle cx="4" cy="-352" r="8" fill="${C.ink}"/>`,
  cap: `<path d="M -70 -352 Q -66 -430 4 -432 Q 74 -430 78 -352 Z" fill="${C.red}" ${K}/><path d="M 70 -356 Q 130 -360 150 -340 L 74 -340 Z" fill="${C.red}" ${K3}/>`,
  party: `<path d="M -30 -366 L 6 -480 L 44 -366 Z" fill="${C.pink}" ${K}/><path d="M -16 -404 L 30 -420 M -6 -440 L 20 -450" stroke="${C.gold}" stroke-width="8"/><circle cx="6" cy="-484" r="12" fill="${C.gold}" ${K3}/>`,
  crown: `<path d="M -60 -360 L -66 -440 L -30 -400 L 4 -456 L 38 -400 L 74 -440 L 68 -360 Z" fill="${C.gold}" ${K}/><circle cx="4" cy="-386" r="10" fill="${C.red}" ${K3}/>`,
  beanie: `<path d="M -76 -340 Q -76 -440 4 -444 Q 84 -440 84 -340 Z" fill="${C.slateDk}" ${K}/><rect x="-84" y="-350" width="176" height="30" rx="12" fill="${C.slate}" ${K3}/><circle cx="4" cy="-450" r="18" fill="${C.slate}" ${K3}/>`,
  bun: `<circle cx="4" cy="-392" r="34" fill="${C.woodDk}" ${K}/><path d="M -76 -290 Q -84 -372 4 -376 Q 90 -372 84 -290 Q 60 -340 4 -344 Q -50 -340 -76 -290 Z" fill="${C.woodDk}" ${K3}/>`,
  curls: [[-60, -340], [-30, -370], [8, -380], [44, -370], [72, -340]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="30" fill="${C.ink}"/>`).join(""),
};
const coatPanels = (col, lap = C.white) => `<path d="M -80 -236 L -14 -234 L -6 -70 Q -52 -74 -74 -110 Q -82 -140 -80 -170 Z" fill="${col}" ${K3}/><path d="M 82 -236 L 18 -234 L 10 -70 Q 56 -74 78 -110 Q 84 -140 82 -170 Z" fill="${col}" ${K3}/>`;
const WEAR = {
  overalls: `<path d="M -78 -150 C -80 -96 -50 -70 0 -70 C 50 -70 82 -96 80 -150 Z" fill="${C.slateDk}" ${K3}/><rect x="-46" y="-212" width="96" height="66" rx="6" fill="${C.slateDk}" ${K3}/>
    <path d="M -40 -210 L -66 -250 M 44 -210 L 70 -250" ${INK} stroke-width="10"/><circle cx="-34" cy="-200" r="7" fill="${C.gold}" ${K3}/><circle cx="38" cy="-200" r="7" fill="${C.gold}" ${K3}/>`,
  labcoat: `${coatPanels(C.white)}<path d="M -40 -236 Q -44 -170 0 -160 Q 44 -170 40 -236" fill="none" ${INK} stroke-width="5"/><circle cx="0" cy="-156" r="12" fill="${C.grey}" ${K3}/><rect x="40" y="-200" width="34" height="8" fill="${C.slateDk}"/>`,
  scrubs: `<path d="M -80 -236 L 82 -236 L 80 -150 C 82 -95 50 -70 0 -70 C -50 -70 -80 -95 -78 -150 Z" fill="#8FC2B4" ${K3}/><path d="M -24 -236 L 2 -200 L 28 -236" fill="none" ${K3}/>`,
  apron: `<path d="M -50 -224 L 54 -224 L 60 -110 Q 2 -84 -56 -110 Z" fill="${C.olive}" ${K3}/><rect x="-26" y="-170" width="56" height="34" rx="4" fill="none" ${K3}/><path d="M -46 -222 Q 2 -260 50 -222" fill="none" ${INK} stroke-width="5"/>`,
  suit: `${coatPanels(C.slateDk)}<path d="M -14 -234 L 2 -196 L 18 -234 Z" fill="${C.white}" ${K3}/><path d="M -4 -204 L 8 -204 L 14 -150 L 2 -132 L -10 -150 Z" fill="${C.red}" ${K3}/>`,
  oldsuit: `${coatPanels("#6B5A4E")}<path d="M -14 -234 L 2 -196 L 18 -234 Z" fill="${C.white}" ${K3}/><path d="M -16 -230 L 2 -218 L 20 -230 L 20 -214 L 2 -222 L -16 -214 Z" fill="${C.ink}"/>`,
  waiter: `<path d="M -80 -170 L 82 -170 L 80 -150 C 82 -95 50 -70 0 -70 C -50 -70 -80 -95 -78 -150 Z" fill="${C.ink}" ${K3}/><path d="M -20 -236 L 2 -226 L 24 -236 L 24 -216 L 2 -226 L -20 -216 Z" fill="${C.ink}" ${K3}/>`,
  vest: `<path d="M -80 -236 L -20 -236 L 0 -150 L 22 -236 L 82 -236 L 80 -150 L -78 -150 Z" fill="${C.mustard}" ${K3}/><path d="M -78 -190 L 80 -190" stroke="${C.white}" stroke-width="10"/>`,
  gown: `<path d="M -80 -236 L 82 -236 L 80 -150 C 82 -95 50 -70 0 -70 C -50 -70 -80 -95 -78 -150 Z" fill="#CFE3EA" ${K3}/>${[[-40, -200], [20, -180], [-10, -130], [46, -120], [-50, -110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${C.slate}"/>`).join("")}`,
  scarf: `<path d="M -70 -238 Q 4 -212 78 -238 L 76 -214 Q 4 -190 -68 -214 Z" fill="${C.red}" ${K3}/><rect x="30" y="-216" width="30" height="80" rx="6" fill="${C.red}" ${K3}/>`,
};
const MUSTACHE = `<path d="M 2 -262 Q -26 -270 -40 -250 Q -20 -254 2 -250 Q 26 -254 46 -250 Q 32 -270 2 -262 Z" fill="${C.ink}"/>`;
// role -> costume. Extra people (friends, neighbours, strangers) take a colour from FOLK.
export const ROLES = {
  farmer: { hat: "straw", wear: "overalls" },
  mechanic: { hat: "cap", wear: "overalls" },
  scientist: { wear: "labcoat" },
  doctor: { hat: "mirror", wear: "labcoat" },
  nurse: { hat: "nurse", wear: "scrubs" },
  patient: { wear: "gown" },
  chef: { hat: "toque", wear: "apron" },
  cashier: { hat: "cap", wear: "apron" },
  waiter: { wear: "waiter" },
  boss: { wear: "suit" },
  worker: { wear: "suit" },
  builder: { hat: "hardhat", wear: "vest" },
  student: { hat: "grad" },
  gent1913: { hat: "bowler", wear: "oldsuit", mustache: true },
  partygoer: { hat: "party" },
  winner: { hat: "crown" },
  winter: { hat: "beanie", wear: "scarf" },
  friendBun: { hat: "bun" },
  friendCurls: { hat: "curls" },
};
export const FOLK = { pip: C.pink, mo: C.slate, jules: C.olive, sam: C.terra, kit: "#B9A6D6", dee: "#9CC9B9" };
export function person(role = "", o = {}) {
  const r = ROLES[role] || {};
  return bean({
    ...o,
    wear: (r.wear ? WEAR[r.wear] : "") + (o.wear || ""),
    front: (r.mustache ? MUSTACHE : "") + (r.hat ? HAT[r.hat] : "") + (o.front || ""),
  });
}
export { HAT, WEAR };

/* ================================ PROPS ================================ */
export const P = {
  ambulance() {
    return `<ellipse cx="0" cy="0" rx="300" ry="18" fill="${C.ink}" opacity="0.12"/><path d="M -280 -40 L -280 -300 L 120 -300 L 120 -40 Z" fill="${C.white}" ${K}/><path d="M 120 -40 L 120 -230 L 220 -230 L 290 -140 L 290 -40 Z" fill="${C.white}" ${K}/>
      <path d="M 140 -210 L 210 -210 L 260 -150 L 140 -150 Z" fill="${C.slate}" ${K3}/><rect x="-280" y="-150" width="570" height="30" fill="${C.red}"/>
      <path d="M -110 -260 L -70 -260 L -70 -230 L -40 -230 L -40 -190 L -70 -190 L -70 -160 L -110 -160 L -110 -190 L -140 -190 L -140 -230 L -110 -230 Z" fill="${C.red}" ${K3}/>
      <rect x="40" y="-330" width="60" height="30" rx="8" fill="${C.red}" ${K3}/><circle cx="-170" cy="-40" r="44" fill="${C.ink}"/><circle cx="-170" cy="-40" r="18" fill="${C.grey}"/><circle cx="180" cy="-40" r="44" fill="${C.ink}"/><circle cx="180" cy="-40" r="18" fill="${C.grey}"/>`;
  },
  tractor() {
    return `<circle cx="-110" cy="-110" r="110" fill="${C.ink}"/><circle cx="-110" cy="-110" r="50" fill="${C.mustard}" ${K}/><circle cx="160" cy="-60" r="60" fill="${C.ink}"/><circle cx="160" cy="-60" r="24" fill="${C.mustard}" ${K3}/>
      <path d="M -160 -170 L -160 -340 L 20 -340 L 40 -170 Z" fill="${C.red}" ${K}/><path d="M -130 -320 L -130 -200 L 10 -200 L 0 -320 Z" fill="#BFD9E6" ${K3}/><path d="M 30 -170 L 30 -250 L 230 -250 L 240 -110 L 40 -110 Z" fill="${C.red}" ${K}/>
      <path d="M 180 -250 L 180 -330" ${INK} stroke-width="14"/>`;
  },
  newspaper(head = "NEWS", sub = "") {
    return `<rect x="-200" y="-260" width="400" height="260" fill="${C.white}" ${K}/>${txt(0, -222, head, 40, C.ink, { font: "bold" })}<path d="M -180 -196 L 180 -196" ${K3}/>
      ${sub ? txt(0, -168, sub, 26, C.ink, { font: "mono" }) : ""}<rect x="-180" y="-146" width="160" height="120" fill="${C.grey}" ${K3}/>${[-136, -112, -88, -64, -40].map((y) => `<path d="M 0 ${y} L 180 ${y}" stroke="${C.ink}" stroke-width="5" opacity="0.4"/>`).join("")}`;
  },
  // a comic strip page: three panels, each takes an svg string drawn in a 300x240 box
  comicStrip(title, panels = ["", "", ""]) {
    return `<rect x="-520" y="-420" width="1040" height="420" fill="${C.white}" ${K}/>${txt(0, -376, title, 40, C.ink, { font: "bold" })}
      ${panels.map((p, i) => `<rect x="${-490 + i * 330}" y="-340" width="310" height="310" fill="${C.paper}" ${K3}/><g transform="translate(${-335 + i * 330} -40)">${p}</g>`).join("")}`;
  },
  lotteryTicket(n = "07 21 33") {
    return `<rect x="-160" y="-110" width="320" height="180" rx="10" fill="${C.gold}" ${K}/><path d="M -160 -60 L 160 -60" stroke="${C.ink}" stroke-width="3" stroke-dasharray="10 8"/>${txt(0, -84, "LOTTERY", 30, C.ink, { font: "bold" })}${txt(0, 4, n, 40, C.ink, { font: "mono" })}`;
  },
  bigCheck(amount = "$100,000") {
    return `<rect x="-300" y="-160" width="600" height="220" rx="12" fill="${C.white}" ${K}/><rect x="-300" y="-160" width="600" height="50" rx="12" fill="${C.olive}" ${K3}/>${txt(0, -24, amount, 64, C.ink, { font: "bold" })}<path d="M 40 30 Q 120 0 200 30" fill="none" ${K3}/>`;
  },
  newCar(col = C.red) { return car({ color: col, shiny: true }); },
  plate(food = "steak") {
    const f = { steak: `<ellipse cx="0" cy="-26" rx="44" ry="18" fill="${C.woodDk}" ${K3}/>`, salad: `<circle cx="-14" cy="-28" r="16" fill="${C.olive}" ${K3}/><circle cx="12" cy="-30" r="14" fill="${C.oliveDk}" ${K3}/><circle cx="0" cy="-20" r="10" fill="${C.red}"/>`, lobster: `<path d="M -50 -24 Q 0 -60 50 -24 Q 0 -6 -50 -24 Z" fill="${C.red}" ${K3}/><path d="M 40 -34 l 26 -20 m -26 20 l 30 0" ${K3}/>`, cake: `<path d="M -30 -20 L -30 -54 L 30 -54 L 30 -20 Z" fill="${C.pink}" ${K3}/><circle cx="0" cy="-62" r="8" fill="${C.red}"/>` }[food];
    return `<ellipse cx="0" cy="-16" rx="74" ry="20" fill="${C.white}" ${K3}/>${f || ""}`;
  },
  glass(col = C.red) { return `<path d="M -22 -90 L 22 -90 Q 22 -40 0 -36 Q -22 -40 -22 -90 Z" fill="${col}" ${K3}/><path d="M 0 -36 L 0 0 M -18 0 L 18 0" ${K3}/>`; },
  bill(lines = [], total = "") {
    const h = 120 + lines.length * 46;
    return `<path d="M -150 ${-h} L 150 ${-h} L 150 0 L 125 -16 L 100 0 L 75 -16 L 50 0 L 25 -16 L 0 0 L -25 -16 L -50 0 L -75 -16 L -100 0 L -125 -16 L -150 0 Z" fill="${C.white}" ${K}/>
      ${lines.map(([a, b], i) => txt(-126, -h + 48 + i * 46, a, 26, C.ink, { font: "mono", anchor: "start" }) + txt(126, -h + 48 + i * 46, b, 26, C.ink, { font: "mono", anchor: "end" })).join("")}
      ${total ? `<path d="M -126 ${-60} L 126 ${-60}" ${K3}/>${txt(0, -36, total, 34, C.red, { font: "bold" })}` : ""}`;
  },
  // a phone held up, showing a social post with a picture (svg inside a 200x200 box centred at 0,-210)
  feedPhone(pic = "", likes = "♥ 2.4k") {
    return `<rect x="-130" y="-400" width="260" height="420" rx="30" fill="${C.ink}" ${K}/><rect x="-112" y="-372" width="224" height="364" rx="14" fill="${C.white}"/>
      <circle cx="-84" cy="-346" r="14" fill="${C.pink}" ${K3}/><path d="M -60 -346 L 20 -346" stroke="${C.ink}" stroke-width="6" opacity="0.5"/>
      <rect x="-104" y="-322" width="208" height="210" fill="#CFE3EA"/><g transform="translate(0 -217)">${pic}</g>${txt(-96, -84, likes, 26, C.red, { font: "bold", anchor: "start" })}
      <path d="M -96 -50 L 80 -50 M -96 -26 L 40 -26" stroke="${C.ink}" stroke-width="6" opacity="0.4"/>`;
  },
  suitcase(col = C.terra) { return `<rect x="-90" y="-180" width="180" height="180" rx="16" fill="${col}" ${K}/><path d="M -36 -180 L -36 -214 L 36 -214 L 36 -180" fill="none" ${INK} stroke-width="10"/><path d="M -90 -100 L 90 -100" ${K3}/>`; },
  forSale() { return `<path d="M 0 0 L 0 -260" ${INK} stroke-width="12"/><rect x="-130" y="-260" width="260" height="140" rx="10" fill="${C.white}" ${K}/>${txt(0, -214, "FOR", 40, C.red, { font: "bold" })}${txt(0, -164, "SALE", 40, C.red, { font: "bold" })}`; },
  paintCan(col = C.olive) { return `<rect x="-60" y="-120" width="120" height="120" rx="10" fill="${C.grey}" ${K}/><path d="M -60 -120 Q 0 -60 60 -120" fill="${col}"/><path d="M -60 -120 Q 0 -160 60 -120" fill="none" ${K3}/>`; },
  piggyBank(col = C.pink) { return `<ellipse cx="0" cy="-90" rx="110" ry="80" fill="${col}" ${K}/><circle cx="96" cy="-100" r="26" fill="${col}" ${K}/><circle cx="40" cy="-120" r="8" fill="${C.ink}"/><rect x="-20" y="-176" width="60" height="10" rx="5" fill="${C.ink}"/><path d="M -60 -20 L -60 0 M 50 -20 L 50 0" ${INK} stroke-width="16"/>`; },
  ruler(len = 400) { return `<rect x="0" y="-30" width="${len}" height="60" rx="6" fill="${C.mustard}" ${K}/>${Array.from({ length: Math.floor(len / 40) }, (_, i) => `<path d="M ${20 + i * 40} -30 L ${20 + i * 40} ${i % 2 ? -10 : 0}" ${K3}/>`).join("")}`; },
  // a row of cinema seats (draw AFTER the people sitting in them). n seats, gap 170
  seats(n = 4, col = "#8E2F2A") { return Array.from({ length: n }, (_, i) => `<rect x="${i * 170 - 75}" y="-150" width="150" height="150" rx="24" fill="${col}" ${K}/><rect x="${i * 170 - 85}" y="-40" width="170" height="40" rx="10" fill="#6E2421" ${K3}/>`).join(""); },
  // film frames, drawn to fill a screen (800 x 420, origin at the screen's top-left)
  filmSad() { return `<rect width="800" height="420" fill="#9AA6B2"/>${Array.from({ length: 30 }, (_, i) => `<path d="M ${(i * 71) % 800} ${(i * 37) % 360} l -14 40" stroke="#E6EEF2" stroke-width="5" stroke-linecap="round"/>`).join("")}<path d="M 0 360 L 800 360 L 800 420 L 0 420 Z" fill="#6F7C86"/>${at(400, 380, 0.6, bean({ face: "sad", color: C.slate, noShadow: true }))}<path d="M 380 140 Q 376 156 380 162 Q 386 156 380 140 Z" fill="#CFE3EA" stroke="${C.ink}" stroke-width="2"/>`; },
  filmNature() { return `<rect width="800" height="420" fill="#7FB3C6"/><rect y="300" width="800" height="120" fill="#5E95A8"/>${at(300, 200, 2.2, `<path d="M -50 -10 Q -10 -50 40 -10 Q -10 30 -50 -10 Z" fill="${C.mustard}" ${K3}/><path d="M 40 -10 L 70 -30 L 70 10 Z" fill="${C.mustard}" ${K3}/><circle cx="-26" cy="-14" r="5" fill="${C.ink}"/>`)}${at(560, 300, 1.4, `<path d="M -50 -10 Q -10 -50 40 -10 Q -10 30 -50 -10 Z" fill="${C.terra}" ${K3}/><path d="M 40 -10 L 70 -30 L 70 10 Z" fill="${C.terra}" ${K3}/><circle cx="-26" cy="-14" r="5" fill="${C.ink}"/>`)}${[[120, 400], [700, 410], [640, 380]].map(([x, y]) => `<path d="M ${x} ${y} q -20 -60 0 -120 q 20 -60 0 -100" fill="none" stroke="${C.olive}" stroke-width="12" stroke-linecap="round"/>`).join("")}<circle cx="200" cy="80" r="10" fill="none" stroke="${C.white}" stroke-width="4"/><circle cx="230" cy="40" r="14" fill="none" stroke="${C.white}" stroke-width="4"/>`; },
  headphones(col = C.red) { return `<path d="M -80 -20 Q -80 -130 0 -130 Q 80 -130 80 -20" fill="none" ${INK} stroke-width="18"/><rect x="-104" y="-50" width="48" height="84" rx="16" fill="${col}" ${K}/><rect x="56" y="-50" width="48" height="84" rx="16" fill="${col}" ${K}/>`; },
  busStop() { return `<path d="M -160 0 L -160 -380 M 160 0 L 160 -380" ${INK} stroke-width="12"/><rect x="-190" y="-410" width="380" height="50" rx="10" fill="${C.slateDk}" ${K}/><rect x="-150" y="-360" width="300" height="250" fill="#BFD9E6" opacity="0.6" ${K3}/><rect x="-140" y="-110" width="280" height="24" rx="8" fill="${C.wood}" ${K3}/>
    <path d="M 230 0 L 230 -330" ${INK} stroke-width="10"/><circle cx="230" cy="-360" r="44" fill="${C.white}" ${K}/>${txt(230, -358, "BUS", 26, C.slateDk, { font: "bold" })}`; },
  rain(w = 1600, h = 900, n = 90) { return Array.from({ length: n }, (_, i) => `<path d="M ${(i * 137) % w} ${(i * 211) % h} l -16 48" stroke="#9FB8C6" stroke-width="6" stroke-linecap="round"/>`).join(""); },
  splash() { return [-60, -30, 0, 30, 60].map((a) => `<path d="M 0 0 Q ${a * 2} -120 ${a * 4} -60" fill="none" stroke="#9FB8C6" stroke-width="12" stroke-linecap="round"/>`).join(""); },
  calendarPage(top = "NOV", big = "27", col = C.red, sub = "") { return `<rect x="-150" y="-200" width="300" height="300" rx="14" fill="${C.white}" ${K}/><rect x="-150" y="-200" width="300" height="80" rx="14" fill="${col}" ${K}/>${txt(0, -158, top, 40, C.white, { font: "bold" })}${txt(0, -10, big, big.length > 3 ? 46 : 120, C.ink, { font: "bold" })}${sub ? txt(0, 66, sub, 30, col, { font: "bold" }) : ""}`; },
  binoculars() { return `<circle cx="-34" cy="0" r="30" fill="${C.ink}"/><circle cx="34" cy="0" r="30" fill="${C.ink}"/><circle cx="-34" cy="0" r="16" fill="#BFD9E6"/><circle cx="34" cy="0" r="16" fill="#BFD9E6"/><rect x="-12" y="-14" width="24" height="20" fill="${C.ink}"/>`; },
  dog() { return `<ellipse cx="0" cy="-70" rx="90" ry="50" fill="${C.wood}" ${K}/><circle cx="90" cy="-120" r="44" fill="${C.wood}" ${K}/><path d="M 70 -150 Q 50 -190 80 -170 Z M 110 -160 Q 140 -190 126 -150 Z" fill="${C.woodDk}" ${K3}/><circle cx="104" cy="-126" r="6" fill="${C.ink}"/><circle cx="130" cy="-110" r="8" fill="${C.ink}"/>
    <path d="M -60 -30 L -60 0 M -20 -30 L -20 0 M 30 -30 L 30 0 M 60 -30 L 60 0" ${INK} stroke-width="12"/><path d="M -90 -80 Q -130 -110 -120 -140" fill="none" ${INK} stroke-width="10"/>`; },
  xmasTree() { return `<rect x="-24" y="-60" width="48" height="60" fill="${C.woodDk}" ${K3}/>${[[-170, -60, -300], [-140, -220, -420], [-100, -360, -520]].map(([w, b, t]) => `<path d="M ${w} ${b} L 0 ${t} L ${-w} ${b} Z" fill="${C.oliveDk}" ${K}/>`).join("")}${[[-60, -120, C.red], [70, -160, C.gold], [-40, -290, C.slate], [50, -330, C.red], [0, -440, C.gold]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="16" fill="${c}" ${K3}/>`).join("")}<path d="M 0 -560 l 14 30 l 32 4 l -24 22 l 6 32 l -28 -16 l -28 16 l 6 -32 l -24 -22 l 32 -4 Z" fill="${C.gold}" ${K3}/>`; },
  gift(col = C.red) { return `<rect x="-60" y="-100" width="120" height="100" fill="${col}" ${K}/><rect x="-70" y="-120" width="140" height="30" fill="${col}" ${K3}/><path d="M 0 -120 L 0 0" stroke="${C.gold}" stroke-width="14"/><path d="M 0 -120 q -40 -40 -50 -10 q 20 10 50 10 q 40 -40 50 -10 q -20 10 -50 10" fill="none" ${INK} stroke-width="6"/>`; },
  tablet(lines = []) { const h = 140 + lines.length * 70; return `<path d="M -260 0 L -260 ${-h + 80} Q -260 ${-h} -180 ${-h} L 180 ${-h} Q 260 ${-h} 260 ${-h + 80} L 260 0 Z" fill="#C9C3B6" ${K}/>${lines.map((l, i) => txt(0, -h + 110 + i * 70, l, 52, C.ink, { font: "bold" })).join("")}`; },
  stairs(labels = ["$1,000", "1 MONTH", "3–6 MONTHS"], w = 420, h = 160) { return labels.map((l, i) => `<rect x="${i * w}" y="${-(i + 1) * h}" width="${w}" height="${(i + 1) * h}" fill="${[C.olive, C.mustard, C.terra][i]}" ${K}/>${txt(i * w + w / 2, -(i + 1) * h + 60, l, 50, C.ink, { font: "bold" })}`).join(""); },
  bankFront(name = "BANK", col = C.oliveDk) { return `<path d="M -260 -460 L 0 -560 L 260 -460 Z" fill="${C.white}" ${K}/><rect x="-260" y="-460" width="520" height="70" fill="${col}" ${K}/>${txt(0, -424, name, 40, C.white, { font: "bold" })}${[-200, -80, 40, 160].map((x) => `<rect x="${x}" y="-390" width="40" height="350" fill="${C.white}" ${K3}/>`).join("")}<rect x="-280" y="-40" width="560" height="40" fill="${C.paper2}" ${K3}/>`; },
  movingVan() { return `<ellipse cx="0" cy="0" rx="280" ry="16" fill="${C.ink}" opacity="0.12"/><rect x="-280" y="-320" width="380" height="280" fill="${C.white}" ${K}/><path d="M 100 -40 L 100 -220 L 200 -220 L 270 -130 L 270 -40 Z" fill="${C.mustard}" ${K}/>${txt(-90, -180, "MOVING", 44, C.terra, { font: "bold" })}<circle cx="-170" cy="-40" r="40" fill="${C.ink}"/><circle cx="170" cy="-40" r="40" fill="${C.ink}"/>`; },
  box(label = "") { return `<rect x="-90" y="-130" width="180" height="130" fill="#D9B07A" ${K}/><path d="M -90 -130 L -60 -160 L 60 -160 L 90 -130" fill="#C99C66" ${K3}/>${label ? txt(0, -64, label, 30, C.ink, { font: "bold" }) : ""}`; },
  finishLine(label = "GOAL") { return `<path d="M -200 0 L -200 -420 M 200 0 L 200 -420" ${INK} stroke-width="12"/><rect x="-200" y="-420" width="400" height="90" fill="${C.white}" ${K}/>${Array.from({ length: 10 }, (_, i) => `<rect x="${-200 + i * 40}" y="${-420 + (i % 2) * 45}" width="40" height="45" fill="${C.ink}"/>`).join("")}${txt(0, -470, label, 50, C.ink, { font: "bold" })}`; },
  zzz() { return txt(0, 0, "z", 40, C.ink, { font: "bold" }) + txt(30, -40, "z", 54, C.ink, { font: "bold" }) + txt(70, -90, "Z", 70, C.ink, { font: "bold" }); },
  thoughtCompare(left = "", right = "") { return `<circle cx="-40" cy="20" r="14" fill="${C.white}" ${K3}/><circle cx="-80" cy="-20" r="20" fill="${C.white}" ${K3}/><ellipse cx="-280" cy="-160" rx="260" ry="140" fill="${C.white}" ${K}/><g transform="translate(-380 -100)">${left}</g><g transform="translate(-180 -100)">${right}</g>`; },
};
