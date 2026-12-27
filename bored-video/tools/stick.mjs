// Stickman rig. viewBox 300x520: head centre (150,80), shoulders (150,160), hips (150,300).
// Each arm is upper + lower segment rotating about shoulder and elbow; 0° hangs straight down,
// positive rotates clockwise on screen. Poses are joint angles; the scene runtime eases between them.
export const POSES = {
  _org: { aLu: "150 160", aLl: "150 255", aRu: "150 160", aRl: "150 255", hd: "150 140" },
  idle:        { aLu: 14,  aLl: -4,   aRu: -14,  aRl: 4 },
  happy:       { aLu: 28,  aLl: 10,   aRu: -28,  aRl: -10, hd: 0 },
  headDown:    { aLu: 6,   aLl: 0,    aRu: -6,   aRl: 0,   hd: 0,  hy: 16 },
  point:       { aLu: 14,  aLl: -4,   aRu: -112, aRl: -8 },
  strain:      { aLu: 40,  aLl: -120, aRu: -40,  aRl: 120, hy: 6 },
  shrug:       { aLu: 62,  aLl: -112, aRu: -62,  aRl: 112, hd: 8 },
  holdHead:    { aLu: 150, aLl: -128, aRu: -150, aRl: 128, hy: 6 },
  armsCrossed: { aLu: 24,  aLl: -112, aRu: -24,  aRl: 112, hd: -4 },
  victory:     { aLu: 128, aLl: 22,   aRu: -128, aRl: -22 },
  proud:       { aLu: 44,  aLl: -84,  aRu: -44,  aRl: 84,  hd: 0 },
  sorry:       { aLu: 8,   aLl: 0,    aRu: -22,  aRl: 128, hy: 12 },
  give:        { aLu: 10,  aLl: 0,    aRu: -78,  aRl: -10, hd: 4 },
  explain:     { aLu: 40,  aLl: 78,   aRu: -40,  aRl: -78, hd: 0 },
  explainR:    { aLu: 12,  aLl: -4,   aRu: -40,  aRl: -72, hd: -4 },
  present:     { aLu: 14,  aLl: -4,   aRu: -96,  aRl: -34, hd: -6 },
  presentL:    { aLu: 96,  aLl: 34,   aRu: -14,  aRl: 4,   hd: 6 },
  chin:        { aLu: 24,  aLl: -104, aRu: -70,  aRl: 198, hd: 8 },
  ear:         { aLu: 14,  aLl: -4,   aRu: -100, aRl: 246, hd: 10 },
  wave:        { aLu: 14,  aLl: -4,   aRu: -150, aRl: -20, hd: -4 },
  count:       { aLu: 14,  aLl: -4,   aRu: -60,  aRl: -100 },
  lean:        { aLu: 20,  aLl: -10,  aRu: -20,  aRl: 10,  hd: 10, hy: 4 },
  tiltL:       { aLu: 14,  aLl: -4,   aRu: -14,  aRl: 4,   hd: -10 },
  handsHips:   { aLu: 40,  aLl: -100, aRu: -40,  aRl: 100, hd: 0 },
  embarrassed: { aLu: 6,   aLl: 0,    aRu: -30,  aRl: 150, hy: 10, hd: 6 },
  search:      { aLu: 30,  aLl: -30,  aRu: -30,  aRl: 30,  hd: -12 },
};

// Costumes (Dec 2026): characters dressed for their role. Drawn in rig coordinates.
// el.look: ["labcoat", "glasses", ...] any mix of HEAD/BACK/BODY items; el.prop / el.propL: a prop in the right/left hand.
const HAIR_BACK = {
  long: `<path class="f" d="M90 96 Q80 18 150 20 Q220 18 210 96 L218 168 Q190 150 188 110 L112 110 Q110 150 82 168 Z"/>`,
  bun: `<circle class="f" cx="150" cy="16" r="22"/>`,
};
const HEAD = {
  cap: `<path class="c" d="M96 62 Q98 16 150 16 Q202 16 204 62 Z"/><path class="c" d="M198 56 L246 64 L244 74 L198 68 Z"/>`,
  straw: `<path class="c" d="M108 40 Q112 2 150 2 Q188 2 192 40 Z"/><path class="a" d="M108 32 L192 32 L192 42 L108 42 Z"/><ellipse class="c" cx="150" cy="42" rx="100" ry="14"/>`,
  chef: `<path class="c" d="M106 40 Q90 0 124 -6 Q138 -30 162 -12 Q196 -20 196 14 Q214 30 194 44 Z"/><path class="c" d="M108 36 L192 36 L192 50 L108 50 Z"/>`,
  grey: `<path class="c" d="M94 70 Q86 40 104 34 Q112 18 128 26 M206 70 Q214 40 196 34 Q188 18 172 26"/>`,
  short: `<path class="f" d="M96 66 Q92 20 150 20 Q208 20 204 66 Q190 42 150 40 Q110 42 96 66 Z"/>`,
  glasses: `<circle class="t" cx="131" cy="74" r="15"/><circle class="t" cx="169" cy="74" r="15"/><path class="t" d="M146 74 L154 74"/>`,
  headphones: `<path class="t" d="M96 84 Q92 16 150 16 Q208 16 204 84"/><rect class="a" x="84" y="70" width="18" height="34" rx="8"/><rect class="a" x="198" y="70" width="18" height="34" rx="8"/>`,
};
const BACK = {
  backpack: `<rect class="c" x="160" y="168" width="44" height="86" rx="12"/><path class="t" d="M168 186 L196 186"/>`,
};
const BODY = {
  labcoat: `<path class="c" d="M124 150 L176 150 L198 334 L102 334 Z"/><path class="t" d="M136 150 L150 206 L164 150"/>`,
  coat: `<path class="c" d="M126 150 L174 150 L190 318 L110 318 Z"/>`,
  apron: `<path class="c" d="M130 196 L170 196 L182 322 L118 322 Z"/><path class="t" d="M130 196 L120 168 M170 196 L180 168"/>`,
  dress: `<path class="a" d="M132 150 L168 150 L176 250 L204 360 L96 360 L124 250 Z"/>`,
  tie: `<path class="a" d="M150 150 L141 168 L150 236 L159 168 Z"/>`,
  stethoscope: `<path class="t" d="M134 152 Q128 204 150 214 Q172 204 166 152"/><circle class="f" cx="150" cy="218" r="7"/>`,
};
const HAND = {
  phone: `<rect class="f" x="134" y="326" width="32" height="56" rx="7"/><rect class="a" x="139" y="334" width="22" height="34" rx="3"/>`,
  clipboard: `<rect class="c" x="118" y="318" width="64" height="84" rx="6"/><path class="t" d="M130 342 L170 342 M130 360 L170 360 M130 378 L158 378"/><rect class="f" x="138" y="312" width="24" height="12" rx="3"/>`,
  money: `<rect class="c" x="122" y="326" width="56" height="32" rx="4"/><circle class="t" cx="150" cy="342" r="8"/>`,
  cup: `<path class="c" d="M132 318 L168 318 L162 372 L138 372 Z"/>`,
  briefcase: `<rect class="f" x="118" y="352" width="64" height="48" rx="6"/><path class="t" d="M138 352 L138 340 L162 340 L162 352"/>`,
  basket: `<path class="c" d="M110 352 L190 352 L178 404 L122 404 Z"/><path class="t" d="M124 352 Q150 312 176 352"/>`,
  umbrella: `<path class="t" d="M150 340 L150 150"/><path class="c" d="M70 160 Q150 70 230 160 Q210 146 190 160 Q170 146 150 160 Q130 146 110 160 Q90 146 70 160 Z"/>`,
  book: `<rect class="a" x="124" y="324" width="52" height="64" rx="4"/><path class="t" d="M134 324 L134 388"/>`,
  pen: `<path class="t" d="M150 300 L150 360"/>`,
  cane: `<path class="t" d="M150 340 L150 488 M150 340 Q150 318 172 318"/>`,
  dish: `<ellipse class="c" cx="150" cy="350" rx="34" ry="12"/>`,
};
const pick = (lib, list) => list.map((k) => lib[k] || "").join("");

export const MOUTHS = ["neutral", "smile", "frown", "o", "tight", "open", "grin"];

const mouthPaths = {
  neutral: `<path class="s" d="M132 102 L168 102"/>`,
  smile: `<path class="s" d="M128 96 Q150 120 172 96"/>`,
  frown: `<path class="s" d="M130 110 Q150 92 170 110"/>`,
  o: `<ellipse class="s" cx="150" cy="104" rx="9" ry="11"/>`,
  tight: `<path class="s" d="M136 104 L164 100"/>`,
  open: `<path class="s" d="M134 100 Q150 116 166 100 Z"/>`,
  grin: `<path class="s" d="M126 94 Q150 124 174 94 Z"/>`,
};

export function stickSvg(pid, el) {
  const s = el.scale ?? 1;
  const flip = el.flip ? ` transform="translate(300,0) scale(-1,1)"` : "";
  const bow = el.variant === "bow"
    ? `<path class="bow" d="M178 34 L206 18 L204 50 Z"/><path class="bow" d="M178 34 L196 6 L210 28 Z"/><circle class="f" cx="182" cy="34" r="7"/>`
    : "";
  const look = [].concat(el.look || []);
  const hairBack = pick(HAIR_BACK, look), head = pick(HEAD, look), back = pick(BACK, look), body = pick(BODY, look);
  const holdR = el.prop ? HAND[el.prop] || "" : "", holdL = el.propL ? HAND[el.propL] || "" : "";
  const hat = el.hat ? `<path class="f" d="M92 38 Q150 2 208 38 L214 52 L86 52 Z"/><path class="s" d="M84 54 L216 54"/>` : "";
  return `<svg class="stick" id="${pid}-svg" width="${300 * s}" height="${520 * s}" viewBox="0 0 300 520">
  ${el.sit ? "" : `<ellipse class="ground" cx="150" cy="496" rx="92" ry="12"/>`}
  <g${flip}>
    ${back}
    ${body}
    <path class="s" d="M150 140 L150 300"/>
    ${el.sit ? `<path class="s" d="M150 300 L104 332 L100 424"/><path class="s" d="M150 300 L196 332 L200 424"/>` : `<path class="s" d="M150 300 L106 492"/><path class="s" d="M150 300 L194 492"/>`}
    <g id="${pid}-aLu"><path class="s" d="M150 160 L150 255"/><g id="${pid}-aLl"><path class="s" d="M150 255 L150 340"/>${holdL}</g></g>
    <g id="${pid}-aRu"><path class="s" d="M150 160 L150 255"/>${el.tattoo ? `<path class="tat" d="M150 196 C138 182 124 196 150 222 C176 196 162 182 150 196 Z"/>` : ""}<g id="${pid}-aRl"><path class="s" d="M150 255 L150 340"/>${holdR}</g></g>
    <g id="${pid}-hd">
      ${hairBack}<circle class="s face" cx="150" cy="80" r="56"/>${bow}${hat}${head}
      <g class="eye"><circle class="f" cx="131" cy="74" r="7"/><circle class="f" cx="169" cy="74" r="7"/></g>
      ${MOUTHS.map((m) => `<g id="${pid}-m-${m}">${mouthPaths[m]}</g>`).join("")}
    </g>
  </g>
</svg>`;
}
