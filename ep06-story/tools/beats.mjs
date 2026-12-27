// EP06 "How Much Money Should You Keep in the Bank?" re-made in the story style ("show what is said").
// Same voiceover. Every person, place and action in a line is acted out: the car noise, the mechanic, the survey,
// the swipe, the wall, the rose-tinted future, the sick bed, the lazy coins, the lab test, the stairs of levels,
// the two banks, the named accounts, the envelopes with the children's photo, Christmas, and the calm Tuesday.
import { C, K, K3, at, txt, bean, brain, calc, car, card, coin, coinStack, bill, wallet, phone, laptop, clipboard, jar, check, cross, arrow, bubble, cloudThought, stampSvg, sparkles, scissors, clock, seesaw, treadmill, conveyor, magnifier, envelope, sun, house } from "../../moneybrain/tools/kit.mjs";
import { cushion } from "../../ep02/tools/props2.mjs";
import { hill, snowball, hammock, personIcon } from "../../ep03/tools/props3.mjs";
import { taxBite, trap } from "../../ep04/tools/props4.mjs";
import { statement, debtBall } from "../../ep05/tools/props5.mjs";
import { umbrella, raincloud, brickWall, repairBill, wrench, roseGlasses, photoEnvelope, clunk, accountCard, padlock, iceCube } from "../../ep06/tools/props6.mjs";
import { PLACES, person, FOLK, P } from "../../story/tools/world.mjs";

export const SETS = {
  suburb: PLACES.suburb(), garage: PLACES.garage(), living: PLACES.living(), fed: PLACES.civic("FEDERAL RESERVE"), bank: PLACES.bank(), market: PLACES.market(),
  office: PLACES.office(), ward: PLACES.ward(), hall: PLACES.hall(), farm: PLACES.farm(), kitchen: PLACES.kitchen(), restaurant: PLACES.restaurant(),
  airport: PLACES.airport(), beach: PLACES.beach(), lib: PLACES.civic("PRINCETON"), rule: PLACES.civic("THE RULEBOOK"), street2: PLACES.oldtown(),
};

const G = 940;
// ---------- helpers ----------
const who = (S, role, o, x, y = G, s = 1, opt = {}) => S.put(person(role, o), x, y, s, { idle: true, ...opt });
const BEAN = (S, o, x, y = G, s = 1, opt = {}) => who(S, "", o, x, y, s, opt);
const BR = (S, o, x, y = G, s = 1, opt = {}) => S.put(brain(o), x, y, s, { idle: true, ...opt });
const PC = (S, o, x, y = G, s = 1, opt = {}) => S.put(calc(o), x, y, s, { idle: true, ...opt });
const MECH = (S, o, x, y = G, s = 1, opt = {}) => who(S, "mechanic", { color: FOLK.mo, ...o }, x, y, s, opt);
const note = (S, t, x, y, a) => S.put(`<rect x="-310" y="-40" width="620" height="80" rx="10" fill="${C.white}" ${K3}/>${txt(0, 2, t, 26, C.ink, { font: "mono" })}`, x, y, 1, { anim: "rise", at: a });
const ptag = (t, col = C.gold, fg = C.ink, size = 48) => { const w = t.length * size * 0.66 + 70; return `<path d="M 0 0 L 34 -44 L ${w} -44 L ${w} 44 L 34 44 Z" fill="${col}" ${K}/><circle cx="34" cy="0" r="9" fill="${C.paper}" ${K3}/>${txt(w / 2 + 22, 3, t, size, fg, { font: "bold" })}`; };
const notepad = (lines, w = 560) => { const h = 110 + lines.length * 76; return `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="${C.white}" ${K}/><rect x="${-w / 2}" y="${-h}" width="${w}" height="40" fill="${C.mustard}" ${K3}/>${lines.map((l, i) => txt(-w / 2 + 40, -h + 100 + i * 76, l, 46, C.ink, { font: "bold", anchor: "start" })).join("")}`; };
const cloud = (o = {}) => raincloud(o.label || "", { rain: o.rain ?? true, size: o.size });
// Bean driving: the car with Bean visible through the window (clip to the window shapes)
const carBean = (S, col = C.slateDk, face = "neutral") => {
  const id = S.id(`cw${Math.floor(Math.random() * 0) + S.dur.toFixed(0)}`);
  return `<defs><clipPath id="${id}"><path d="M -90 -134 L -50 -182 L 20 -182 L 20 -134 Z M 40 -134 L 40 -182 L 84 -182 Q 98 -182 108 -168 L 132 -134 Z"/></clipPath></defs>${car({ color: col })}<g clip-path="url(#${id})">${at(10, -40, 0.4, bean({ face, noShadow: true }))}</g>`;
};
// move a placed group across x over the scene
const travel = (S, id, dx, t0 = 0.1, d = null, bob = false) => S.js(`tl.fromTo("#${S.id(id)}", { x: 0 }, { x: ${dx}, duration: ${(d ?? Math.max(0.8, S.dur - t0 - 0.3)).toFixed(2)}, ease: "none" }, ${t0});` + (bob ? `tl.fromTo("#${S.id(id)}-i", { y: 0 }, { y: -12, duration: 0.22, yoyo: true, repeat: ${Math.max(1, Math.floor(S.dur / 0.22))}, ease: "sine.inOut" }, ${t0});` : ""));
const hide = (S, id, t) => S.js(`tl.to("#${S.id(id)}", { opacity: 0, duration: 0.15 }, ${t});`);
const tenPeople = (S, k, x0, y, gap, col, at0, item = "") => Array.from({ length: 10 }, (_, i) => S.put(personIcon(i < k ? col : C.grey) + (i < k && item ? at(0, -170, 0.5, item) : ""), x0 + i * gap, y, 1.4, { anim: "pop", at: at0 + i * 0.06 })).join("");
const tv = (inner) => `<rect x="-200" y="-150" width="400" height="260" rx="16" fill="${C.ink}" ${K}/><rect x="-180" y="-132" width="360" height="222" rx="8" fill="#CFE3EA"/>${inner}`;
const storm = () => raincloud("", { rain: true, dark: true, size: 1.6 });
const stairs = (S, a = "none") => S.put(P.stairs(), 700, G, 1, { anim: a, id: "stairs" });

export const BEATS = [
  /* ============================ PART 1 · the noise ============================ */
  { at: "Your car makes a noise", set: "suburb", cam: [1200, 620, 0.85], tag: "A NEW NOISE",
    draw: (S) => S.put(carBean(S), 0, 1010, 1, { anim: "none", id: "car" }) + travel(S, "car", 1500, 0.1, 3.4) + S.put(clunk("clunk!"), 1400, 760, 1, { anim: "pop", at: "small" }) + S.sfx("click", S.t("small"), 0.4) + S.put(clunk("tik"), 1700, 700, 0.8, { anim: "pop", at: "new noise" }) },
  { at: "And your stomach drops", set: "suburb", cam: [1500, 650, 1.5], tag: "...UH OH", tagColor: "red",
    draw: (S) => S.put(car({ color: C.slateDk }), 1700, 1010, 1, { anim: "none" }) + BEAN(S, { face: "shocked" }, 1380, G, 1, { anim: "none", id: "b" }) + S.js(`tl.to("#${S.id("b")}", { y: 40, scaleY: 0.92, transformOrigin: "50% 100%", duration: 0.25, ease: "power2.in" }, ${S.t("drops")});`) + S.put(arrow(140, C.red, 50), 1520, 700, 1, { rot: 90, anim: "wipe", at: "drops" }) },
  { at: "A mechanic a clipboard", set: "garage", cam: [1300, 600, 0.9], tag: "A MECHANIC...",
    draw: (S) => S.put(`<rect x="-340" y="-20" width="680" height="30" fill="${C.grey}" ${K}/>` + car({ color: C.slateDk }), 1300, 700, 1, { anim: "none" }) + S.put(clunk("..."), 1450, 520, 0.8, { anim: "none" }) +
      MECH(S, { face: "neutral", pose: "hold", item: clipboard([["BRAKES", ""], ["BELT", ""]], { w: 240 }), itemScale: 0.7 }, 1750, G, 1, { anim: "slideR", at: "mechanic" }) +
      S.put(repairBill("$1,200"), 900, 900, 1, { anim: "rise", at: "number" }) + S.put(S.countText(0, 0, 0, 1200, { at: "200", size: 90, color: C.red }), 900, 360, 1, { anim: "slam", at: "200" }) + S.shake(S.t("200") + 0.2, 10) },
  { at: "Here's the real question", set: "garage", cam: [1100, 600, 1.1], tag: "WHERE FROM?", tagColor: "mustard",
    draw: (S) => S.put(repairBill("$1,200"), 800, 900, 1, { anim: "none" }) + BEAN(S, { face: "worried", pose: "think" }, 1250, G, 1, { anim: "rise" }) + S.put(cloudThought(txt(0, 6, "$1,200 = ?", 46, C.ink, { font: "bold" }), 140), 1450, 450, 1, { anim: "grow", at: "Where" }) },
  { at: "For a lot of people", set: "living", cam: [960, 620, 1.05], tag: "FROM NOWHERE",
    draw: (S) => BEAN(S, { face: "sad", pose: "shrug" }, 940, 900, 1, { anim: "none" }) + S.put(wallet(), 1300, 640, 1.2, { anim: "pop", at: "anywhere" }) + S.put(`<path d="M -20 0 q -30 -30 0 -50 q 30 -20 0 -50" fill="none" stroke="${C.grey}" stroke-width="8"/>` + `<ellipse cx="40" cy="-110" rx="26" ry="14" fill="${C.grey}" ${K3}/>`, 1320, 560, 1, { anim: "rise", at: "anywhere" }) },
  { at: "In the Federal Reserve's latest", set: "fed", cam: [1200, 620, 0.8], tag: "6 IN 10 COULD COVER $400",
    draw: (S) => tenPeople(S, 6, 400, 1010, 180, C.olive, S.t("63"), bill()) + note(S, "Federal Reserve, SHED (2025): 63%", 1200, 1130, S.t("63")) },
  { at: "And in a 2026 survey by Bankrate", set: "bank", cam: [900, 620, 0.85], tag: "ONLY 30% FROM SAVINGS", tagColor: "red",
    draw: (S) => tenPeople(S, 3, 180, 1010, 160, C.olive, S.t("30"), P.piggyBank()) + S.put(ptag("$1,000", C.red, C.white), 1500, 500, 1, { anim: "pop", at: "1 000" }) + note(S, "Bankrate (2026): 30%", 900, 1130, S.t("30")) },
  { at: "So what does everybody else do", set: "market", cam: [2050, 620, 1.05], tag: "THEY SWIPE", tagColor: "red", tagAt: "swipe",
    draw: (S) => who(S, "cashier", { color: FOLK.pip, face: "smile" }, 2120, 760, 0.8, { anim: "none" }) + BEAN(S, { face: "worried", pose: "push", item: card({ color: C.red }), itemScale: 0.5 }, 1700, G, 1, { anim: "slideL" }) + S.sfx("click", S.t("swipe"), 0.5) + S.put(`<path d="M -60 0 L 60 0" stroke="${C.gold}" stroke-width="10" stroke-dasharray="14 10"/>`, 2000, 620, 1, { anim: "wipe", at: "swipe" }) },
  { at: "And if you watched our last video", set: "living", cam: [1820, 560, 1.1], tag: "LAST VIDEO",
    draw: (S) => S.put(at(0, 0, 1, debtBall("22%", 1)) + `<path d="M -240 60 L 240 60" stroke="${C.grey}" stroke-width="14" stroke-dasharray="20 14"/>`, 1820, 560, 0.9, { anim: "fade" }) + BEAN(S, { face: "worried", look: 8 }, 1300, 900, 0.9, { anim: "none" }) },
  { at: "A 1 200 repair at 22", set: "suburb", cam: [1200, 620, 0.8], tag: "A TRAP FOR YEARS", tagColor: "red",
    draw: (S) => S.put(bean({ face: "sad" }) + `<path d="M 30 -90 Q 160 -40 260 -60" fill="none" stroke="${C.grey}" stroke-width="12" stroke-dasharray="18 12"/>` + at(330, -80, 0.8, debtBall("$1,200", 1)), 300, G, 1, { anim: "none", id: "w" }) + travel(S, "w", 1000, 0.2, null, true) +
      ["2026", "2027", "2028", "2029"].map((y, i) => S.put(P.calendarPage("YEAR", y, C.red), 700 + i * 380, 420, 0.6, { anim: "drop", at: 1.6 + i * 1.6 })).join("") },
  { at: "An emergency fund is the wall", set: "suburb", cam: [1200, 620, 0.82], tag: "THE WALL",
    draw: (S) => BEAN(S, { face: "content", pose: "hold" }, 600, G, 1, { anim: "none" }) + S.put(brickWall(560, 420, "EMERGENCY FUND"), 1200, G, 1, { anim: "rise", at: "wall", d: 0.7 }) + S.put(trap(), 1800, G, 1, { anim: "none" }) + S.put(debtBall("22%"), 2100, 840, 0.9, { anim: "none" }) + S.sfx("impact-bass-1", S.t("wall") + 0.5, 0.35) },
  { at: "By the end of this video", set: "hall", cam: [1100, 600, 0.82], tag: "IN THIS VIDEO", tagColor: "mustard",
    draw: (S) => S.put(txt(0, 0, "HOW MUCH", 44, C.ink, { font: "bold" }), 300, 840, 1, { anim: "pop", at: "how much" }) + S.put(jar("", 0.6), 300, 760, 0.8, { anim: "pop", at: "how much" }) +
      S.put(txt(0, 0, "WHERE", 44, C.ink, { font: "bold" }), 1100, 840, 1, { anim: "pop", at: "where" }) + S.put(padlock(), 1100, 760, 0.8, { anim: "pop", at: "where" }) +
      S.put(txt(0, 0, "HOW TO BUILD", 44, C.ink, { font: "bold" }), 1900, 840, 1, { anim: "pop", at: "simple" }) + S.put(coinStack(4), 1900, 760, 1, { anim: "pop", at: "simple" }) + BEAN(S, { face: "happy", pose: "point" }, 700, G, 0.8, { anim: "none" }) },

  /* ============================ why nobody has one ============================ */
  { at: "But first let's talk", set: "living", cam: [1000, 600, 0.95], tag: "NOT LAZY",
    draw: (S) => S.put(hammock(), 1000, G, 0.9, { anim: "none" }) + S.put(bean({ face: "sleep", pose: "down" }), 1000, 790, 0.6, { anim: "none", rot: 80 }) + S.put(cross(1.6), 1000, 560, 1, { anim: "slam", at: "lazy" }) },
  { at: "Your brain is working against", set: "living", cam: [1000, 600, 0.95], tag: "YOUR BRAIN VS YOU", tagColor: "red",
    draw: (S) => BEAN(S, { face: "determined", pose: "push" }, 700, 900, 0.95, { anim: "none" }) + S.put(`<path d="M -300 -180 L 300 -180" stroke="${C.wood}" stroke-width="14"/>` + at(0, -120, 0.8, P.piggyBank()), 1000, 900, 1, { anim: "pop" }) + BR(S, { face: "sly", pose: "reach" }, 1350, 900, 0.95, { anim: "slideR" }) },
  { at: "The first reason is something", set: "suburb", cam: [1200, 600, 0.9], tag: "OPTIMISM BIAS", tagColor: "olive",
    draw: (S) => S.put(sun(), 1700, 260, 1, { anim: "grow" }) + BR(S, { face: "happy", pose: "cheer", front: at(0, -200, 1, roseGlasses(1)) }, 1200, G, 1, { anim: "rise" }) },
  { at: "When we imagine the future", set: "suburb", cam: [1200, 600, 0.85], tag: "THE GOOD VERSION", tagColor: "olive",
    draw: (S) => BEAN(S, { face: "content", pose: "think", front: at(0, -290, 1, roseGlasses(0.9)) }, 600, G, 1, { anim: "none" }) + S.put(cloudThought("", 330), 1400, 450, 1, { anim: "grow", at: "future" }) +
      S.put(car({ color: C.slateDk }) + at(150, -230, 0.8, check(1)), 1150, 560, 0.55, { anim: "pop", at: "car keeps" }) + S.put(PLACES ? `<rect x="-90" y="-240" width="180" height="240" fill="${C.slate}" ${K}/>${[0, 1, 2].map((r) => `<rect x="-60" y="${-210 + r * 70}" width="40" height="40" fill="${C.white}" ${K3}/><rect x="20" y="${-210 + r * 70}" width="40" height="40" fill="${C.white}" ${K3}/>`).join("")}` + at(110, -240, 0.8, check(1)) : "", 1420, 560, 0.7, { anim: "pop", at: "job" }) +
      S.put(`<path d="M -60 -160 Q -80 -200 -40 -205 Q 0 -190 40 -205 Q 80 -200 60 -160 Q 50 -60 30 -10 Q 15 10 5 -40 Q 0 -60 -5 -40 Q -15 10 -30 -10 Q -50 -60 -60 -160 Z" fill="${C.white}" ${K}/>` + at(90, -200, 0.8, check(1)), 1680, 560, 0.7, { anim: "pop", at: "teeth" }) },
  { at: "Bad things happen sure", set: "suburb", cam: [1200, 600, 0.8], tag: "...TO OTHER PEOPLE",
    draw: (S) => S.put(cloud(), 2100, 400, 1, { anim: "drop", at: "other" }) + who(S, "", { color: C.grey, face: "sad" }, 2100, G, 0.9, { anim: "none" }) + BEAN(S, { face: "content", pose: "shrug", front: at(0, -290, 1, roseGlasses(0.9)) }, 700, G, 1, { anim: "none" }) + S.put(sun(), 700, 280, 0.8, { anim: "grow" }) },
  { at: "Here's the problem", set: "suburb", cam: [1200, 600, 0.6], tag: "ALMOST GUARANTEED", tagColor: "red", tagAt: "guaranteed",
    draw: (S) => S.put(bean({ face: "worried" }), 0, G, 0.8, { anim: "none", id: "w" }) + travel(S, "w", 2200, 0.2, null, true) + [400, 1100, 1800, 2500].map((x, i) => S.put(cloud(), x, 320 + (i % 2) * 60, 0.8, { anim: "drop", at: 1.6 + i * 0.7 })).join("") },
  { at: "The car will break", set: "garage", cam: [1300, 620, 1.0],
    draw: (S) => S.put(car({ color: C.slateDk, used: true }), 1300, G, 1, { anim: "pop" }) + S.put(`${[0, 1, 2].map((i) => `<circle cx="${i * 30}" cy="${-i * 50}" r="${30 + i * 10}" fill="${C.grey}" opacity="0.8"/>`).join("")}`, 1500, 760, 1, { anim: "rise", at: 0.3 }) },
  { at: "Someone will get sick", set: "ward", cam: [1000, 620, 1.0],
    draw: (S) => S.put(person("patient", { face: "sad", color: FOLK.pip, noShadow: true }), 800, 720, 0.7, { anim: "fade", rot: -82 }) + S.put(`<rect x="-300" y="-30" width="600" height="70" rx="20" fill="${C.white}" ${K}/>`, 960, 760, 1, { anim: "none" }) + BEAN(S, { face: "worried" }, 1250, G, 0.9, { anim: "slideR" }) },
  { at: "A job will end", set: "office", cam: [1200, 620, 0.95],
    draw: (S) => BEAN(S, { face: "sad", pose: "carry", item: P.box("DESK"), itemScale: 0.7 }, 1000, G, 1, { anim: "none", id: "b" }) + travel(S, "b", 700, 0.3, 1.2) + who(S, "boss", { color: C.grey, face: "neutral", pose: "pointL" }, 1500, G, 1, { anim: "none" }) },
  { at: "The only thing you don't know", set: "living", cam: [1250, 560, 1.0], tag: "THE DATE?",
    draw: (S) => S.put(P.calendarPage("????", "?", C.slateDk), 1300, 460, 1.1, { anim: "pop" }) + BEAN(S, { face: "thinking", look: 8 }, 940, 900, 1, { anim: "none" }) },
  { at: "An emergency isn't a question", set: "living", cam: [1250, 560, 1.0], tag: "NOT IF. WHEN.", tagColor: "red", tagAt: "when",
    draw: (S) => S.put(P.calendarPage("SOMEDAY", "!", C.red), 1300, 460, 1.1, { anim: "none" }) + S.put(cloud({ size: 1 }), 1300, 220, 0.7, { anim: "grow", at: "surprise" }) + BEAN(S, { face: "shocked", look: 8 }, 940, 900, 1, { anim: "none" }) },
  { at: "And there's a second reason", set: "bank", cam: [1000, 600, 0.9], tag: "A SNEAKIER ONE",
    draw: (S) => BR(S, { face: "sly", pose: "point" }, 700, G, 1, { anim: "slideL" }) },
  { at: "Because to your brain an emergency", set: "bank", cam: [1800, 620, 0.85], tag: "MONEY DOING NOTHING?",
    draw: (S) => S.put(hammock(), 1700, G, 0.7, { anim: "pop", at: "nothing" }) + [1580, 1700, 1820].map((x, i) => S.put(coin(40), x, 840 + (i === 1 ? 20 : 0), 1, { anim: "drop", at: S.t("nothing") + i * 0.1 })).join("") + S.put(P.zzz(), 1900, 700, 1, { anim: "fade", at: "nothing" }) + BR(S, { face: "meh", pose: "point" }, 1100, G, 0.9, { anim: "none" }) },
  { at: "If you've watched our Boring Way", set: "farm", cam: [1200, 560, 0.7], tag: "THE SNOWBALL", tagColor: "slate",
    draw: (S) => S.put(hill(2400), -100, -40, 1, { anim: "fade" }) + S.put(snowball("$"), 200, 300, 0.6, { anim: "none", id: "sb" }) + S.js(`tl.fromTo("#${S.id("sb")}", { x: 0, y: 0, scale: 0.6, rotation: 0 }, { x: 1600, y: 560, scale: 2, rotation: 540, duration: ${Math.max(1, S.dur - 0.6).toFixed(2)}, ease: "power1.in" }, ${S.t("snowball") - 0.6});`) },
  { at: "So money just sitting in the bank", set: "bank", cam: [1800, 620, 0.85], tag: "LAZY MONEY",
    draw: (S) => S.put(hammock(), 1700, G, 0.7, { anim: "none" }) + [1580, 1700, 1820].map((x, i) => S.put(coin(40), x, 840 + (i === 1 ? 20 : 0), 1, { anim: "none" })).join("") + S.put(P.zzz(), 1900, 700, 1, { anim: "none" }) + S.put(`<rect x="-80" y="-20" width="160" height="40" rx="10" fill="${C.mustard}" ${K3}/>` + txt(0, 2, "WORK?", 28, C.ink, { font: "bold" }), 1400, 520, 1, { anim: "pop", at: "working" }) },
  { at: "So your brain says", set: "bank", cam: [1500, 600, 0.9], tag: "WHY KEEP IT?", tagColor: "mustard",
    draw: (S) => BR(S, { face: "shout", pose: "point" }, 1100, G, 1, { anim: "none" }) + S.put(bubble("Why keep|thousands there?", { size: 40, w: 380, h: 140, dy: -120 }), 1260, 520, 1, { anim: "pop", at: "why keep" }) + S.put(hammock(), 1700, G, 0.7, { anim: "none" }) + [1580, 1700, 1820].map((x) => S.put(coin(40), x, 840, 1, { anim: "none" })).join("") },
  { at: "Here's the twist", set: "suburb", cam: [1200, 620, 0.85], tag: "IT'S INSURANCE", tagColor: "olive", tagAt: "insurance",
    draw: (S) => S.put(cross(1.2), 1500, 380, 1, { anim: "slam", at: "investment" }) + S.put(`<path d="M -120 0 L 0 -160 L 120 0" fill="none" stroke="${C.olive}" stroke-width="16"/>`, 1500, 480, 0.8, { anim: "fade", at: "investment" }) +
      S.put(cloud(), 1050, 300, 1, { anim: "drop", at: "insurance" }) + S.put(umbrella("INSURANCE", { size: 1.1 }), 1080, G - 50, 1, { anim: "grow", at: "insurance" }) + BEAN(S, { face: "content", pose: "hold" }, 1050, G, 0.9, { anim: "none" }) },
  { at: "And its return isn't", set: "suburb", cam: [1200, 620, 0.85], tag: "IT STOPS THINGS", tagColor: "olive",
    draw: (S) => S.put(cloud({ size: 1.3 }), 1050, 260, 1, { anim: "none" }) + S.put(umbrella("FUND", { size: 1.2 }), 1080, G - 50, 1, { anim: "none" }) + BEAN(S, { face: "happy", pose: "hold" }, 1050, G, 0.9, { anim: "none" }) + S.put(ptag("+0.1%", C.white), 1500, 560, 0.8, { anim: "pop", at: "interest" }) + S.put(cross(0.9), 1590, 560, 1, { anim: "grow", at: "everything" }) },
  { at: "It stops a 1 200 repair", set: "garage", cam: [1200, 620, 0.9], tag: "NO CARD DEBT", tagColor: "olive",
    draw: (S) => S.put(repairBill("$1,200"), 800, 900, 1, { anim: "none" }) + S.put(brickWall(260, 360, "FUND"), 1200, G, 1, { anim: "rise" }) + S.put(card({ color: C.red }) + txt(0, 0, "22%", 40, C.white, { font: "bold" }), 1700, 560, 0.8, { anim: "none", id: "c" }) +
      S.js(`tl.fromTo("#${S.id("c")}", { x: 300, rotation: 0 }, { x: -380, rotation: -20, duration: 0.6, ease: "power2.in" }, 0.6); tl.to("#${S.id("c")}", { x: 200, y: 300, rotation: 40, duration: 0.6, ease: "power2.out" }, 1.2);`) + S.sfx("impact-bass-1", 1.2, 0.3) },
  { at: "It stops you from raiding", set: "office", cam: [1200, 620, 0.9], tag: "NO RAIDING THE 401(k)", tagColor: "olive",
    draw: (S) => S.put(`<rect x="-200" y="-260" width="400" height="260" rx="20" fill="${C.olive}" ${K}/>` + txt(0, -130, "401(k)", 70, C.ink, { font: "bold" }), 1300, G, 1, { anim: "pop" }) + S.put(padlock(), 1300, 720, 0.6, { anim: "drop", at: "raiding" }) + S.put(taxBite("TAX"), 1650, 560, 0.8, { anim: "pop", at: "taxes" }) + S.put(taxBite("10%"), 1650, 800, 0.8, { anim: "pop", at: "penalties" }) + BEAN(S, { face: "determined", pose: "stop" }, 800, G, 1, { anim: "none" }) },
  { at: "And it stops something", set: "living", cam: [1000, 580, 1.0], tag: "YOUR BRAIN", tagColor: "red", tagAt: "Your brain",
    draw: (S) => S.put(statement(), 1000, 900, 0.8, { anim: "rise" }) + BR(S, { face: "happy", pose: "cheer" }, 1000, 950, 0.9, { anim: "rise", at: "Your brain" }) },
  { at: "In 2013 researchers published", set: "office", cam: [1000, 620, 0.9], tag: "SCIENCE · 2013", tagColor: "slate",
    draw: (S) => who(S, "scientist", { color: FOLK.dee, face: "smile", pose: "hold", item: clipboard([["TEST", ""]], { w: 200 }), itemScale: 0.7 }, 1250, G, 1) + BEAN(S, { face: "neutral", pose: "hold", item: P.newspaper("TEST", ""), itemScale: 0.5 }, 500, G, 1, { anim: "none" }) + note(S, "Mani, Mullainathan, Shafir & Zhao (2013)", 1000, 1080, "Science") },
  { at: "They found that when people", set: "office", cam: [700, 620, 1.1], tag: "WORRY = WORSE THINKING", tagColor: "red",
    draw: (S) => BEAN(S, { face: "worried", pose: "hold", item: P.newspaper("TEST", ""), itemScale: 0.5 }, 500, G, 1, { anim: "none" }) + S.put(cloud({ label: "BILLS" }), 500, 340, 0.8, { anim: "drop", at: "problems" }) + [0, 1, 2].map((i) => S.put(cross(0.5), 760 + i * 70, 760, 1, { anim: "grow", at: S.t("worse") + i * 0.2 })).join("") },
  { at: "Princeton described", set: "lib", cam: [1200, 600, 0.8], tag: "−13 IQ POINTS", tagColor: "red", tagAt: "13",
    draw: (S) => BR(S, { face: "yawn", pose: "down" }, 900, 820, 1, { anim: "pop", at: "13" }) + S.put(`<rect x="-180" y="-60" width="360" height="90" rx="40" fill="${C.white}" ${K}/><path d="M -150 -20 Q 0 -70 150 -20" fill="none" ${K3}/>`, 1500, 820, 1, { anim: "pop", at: "sleep" }) + S.put(P.zzz(), 1560, 620, 1, { anim: "fade", at: "sleep" }) },
  { at: "Money worry takes up space", set: "living", cam: [960, 580, 1.05], tag: "SPACE IN YOUR HEAD",
    draw: (S) => BEAN(S, { face: "worried" }, 940, 900, 1, { anim: "none" }) + S.put(cloudThought("", 220), 1250, 380, 1, { anim: "grow" }) + [0, 1, 2, 3, 4].map((i) => S.put(bill(), 1150 + (i % 3) * 90, 360 + Math.floor(i / 3) * 70, 0.45, { anim: "pop", at: 0.6 + i * 0.25, rot: -20 + i * 10 })).join("") },
  { at: "It follows you to work", set: "office", cam: [500, 620, 1.1],
    draw: (S) => BEAN(S, { face: "worried" }, 500, G, 1, { anim: "none" }) + S.put(cloud(), 500, 360, 0.8, { anim: "drop", at: 0.1 }) },
  { at: "to dinner", set: "restaurant", cam: [1100, 620, 1.1],
    draw: (S) => BEAN(S, { face: "sad" }, 1100, 900, 0.8, { anim: "none" }) + S.put(`<ellipse cx="0" cy="0" rx="300" ry="40" fill="${C.white}" ${K}/>`, 1200, 780, 1, { anim: "none" }) + S.put(P.plate("steak"), 1150, 790, 0.8, { anim: "none" }) + S.put(cloud(), 1100, 420, 0.7, { anim: "drop", at: 0.05 }) },
  { at: "to bed", set: "ward", cam: [960, 620, 1.05],
    draw: (S) => `<rect x="-800" y="-1000" width="4000" height="2000" fill="#2E3A49" opacity="0.55"/>` + S.put(bean({ face: "worried", noShadow: true }), 900, 730, 0.6, { anim: "none", rot: -82 }) + S.put(`<rect x="-300" y="-30" width="600" height="70" rx="20" fill="${C.slate}" ${K}/>`, 960, 760, 1, { anim: "none" }) + S.put(cloud(), 900, 420, 0.7, { anim: "drop", at: 0.05 }) },
  { at: "And a brain that's busy", set: "living", cam: [1000, 600, 1.0], tag: "WORSE DECISIONS", tagColor: "red",
    draw: (S) => BR(S, { face: "foiled", pose: "shrug" }, 1000, 900, 1, { anim: "none" }) + [0, 1, 2, 3].map((i) => S.put(cloud({ rain: false }), 700 + i * 200, 260 + (i % 2) * 70, 0.5, { anim: "drop", at: 0.3 + i * 0.3 })).join("") + S.put(card({ color: C.red }), 1400, 700, 0.6, { anim: "pop", at: "money" }) },
  { at: "Now look at the other side", set: "suburb", cam: [1200, 600, 0.85], tag: "THE OTHER SIDE", tagColor: "olive",
    draw: (S) => S.put(sun(), 1200, 300, 1.4, { anim: "grow" }) + S.put(sparkles(8, 260), 1200, 300, 1, { anim: "fade" }) },
  { at: "In 2025 Vanguard surveyed", set: "hall", cam: [1100, 620, 0.75], tag: "12,000 INVESTORS", tagColor: "slate",
    draw: (S) => [300, 1100, 1900].map((x, i) => who(S, "worker", { color: [FOLK.mo, FOLK.kit, FOLK.jules][i], face: "smile", pose: "hold", item: clipboard([["?", ""]], { w: 160 }), itemScale: 0.6 }, x, G, 0.9, { anim: "rise", at: 0.2 + i * 0.2 })).join("") + note(S, "Vanguard (2025)", 1100, 1110, "Vanguard") },
  { at: "People with at least 2 000", set: "suburb", cam: [1200, 620, 0.8], tag: "+21% WELL-BEING", tagColor: "olive", tagAt: "21",
    draw: (S) => S.put(umbrella("$2,000", { size: 0.9 }), 820, G - 50, 1, { anim: "pop" }) + BEAN(S, { face: "happy", pose: "hold" }, 800, G, 0.9, { anim: "none" }) + S.put(cloud(), 1600, 380, 0.9, { anim: "drop" }) + who(S, "", { color: C.grey, face: "sad" }, 1600, G, 0.9, { anim: "none" }) },
  { at: "Even after accounting", set: "suburb", cam: [1200, 620, 0.8], tag: "SAME INCOME",
    draw: (S) => S.put(umbrella("$2,000", { size: 0.9 }), 820, G - 50, 1, { anim: "none" }) + BEAN(S, { face: "happy", pose: "hold" }, 800, G, 0.9, { anim: "none" }) + S.put(cloud(), 1600, 380, 0.9, { anim: "none" }) + who(S, "", { color: C.grey, face: "sad" }, 1600, G, 0.9, { anim: "none" }) + PC(S, { pose: "point", mouth: "smile" }, 1200, G, 0.8, { anim: "rise" }) },
  { at: "And people with no emergency savings said", set: "kitchen", cam: [1900, 620, 1.0], tag: "7 HOURS A WEEK", tagColor: "red", tagAt: "7",
    draw: (S) => S.put(`${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${-120 + (i % 3) * 70}" y="${-60 - Math.floor(i / 3) * 40}" width="110" height="60" fill="${C.white}" ${K3} transform="rotate(${-10 + i * 6})"/>`).join("")}`, 2030, 740, 1, { anim: "drop" }) + BEAN(S, { face: "worried" }, 1800, G, 0.9, { anim: "none" }) + S.put(clock(), 2300, 420, 1, { anim: "pop", at: "7", id: "ck" }) + S.js(`tl.fromTo("#${S.id("ck")}-i", { rotation: 0 }, { rotation: 720, transformOrigin: "50% 50%", duration: 2, ease: "none" }, ${S.t("7")});`) },
  { at: "People with a cushion", set: "kitchen", cam: [1900, 620, 1.0], tag: "LESS THAN 4", tagColor: "olive", tagAt: "Less",
    draw: (S) => S.put(cushion("CUSHION"), 1950, 900, 0.9, { anim: "pop" }) + BEAN(S, { face: "content" }, 1950, 860, 0.9, { anim: "none" }) + S.put(clock(), 2300, 420, 1, { anim: "pop", at: "Less" }) },
  { at: "So that money isn't doing nothing", set: "bank", cam: [1800, 620, 0.85], tag: "IT'S WORKING",
    draw: (S) => [1580, 1700, 1820].map((x, i) => S.put(coin(40) + `<path d="M -36 -36 Q 0 -70 36 -36 Z" fill="${C.slateDk}" ${K3}/>`, x, 840, 1, { anim: "rise", at: 0.2 + i * 0.15 })).join("") + S.put(umbrella("", { size: 0.9 }), 1700, 800, 1, { anim: "grow", at: "buying" }) },
  { at: "Peace of mind", set: "beach", cam: [1100, 640, 1.0], tag: "PEACE OF MIND", tagColor: "olive",
    draw: (S) => S.put(hammock(), 1100, G, 0.9, { anim: "none" }) + S.put(bean({ face: "content" }), 1100, 790, 0.6, { anim: "none", rot: 78 }) + BR(S, { face: "happy", pose: "cheer" }, 1600, G, 0.8, { anim: "rise", at: "brain" }) + S.put(`<circle r="40" fill="${C.gold}" ${K3}/><path d="M -14 50 L 14 50" ${K3}/>`, 1720, 520, 1, { anim: "grow", at: "properly" }) },

  /* ============================ how much ============================ */
  { at: "Okay so you need one", set: "living", cam: [1000, 600, 1.0], tag: "HOW MUCH?", tagColor: "mustard", tagAt: "how much",
    draw: (S) => BEAN(S, { face: "thinking", pose: "think" }, 940, 900, 1, { anim: "none" }) + S.put(txt(0, 0, "?", 200, C.red, { font: "bold" }), 1350, 520, 1, { anim: "slam", at: "how much" }) + S.put(bubble("6 months!|no, a year!", { size: 34, w: 300, h: 130, dy: -100 }), 1800, 700, 1, { anim: "pop", at: "heard" }) },
  { at: "You've probably heard the classic rule", set: "rule", cam: [1200, 620, 0.8], tag: "THE CLASSIC RULE",
    draw: (S) => S.put(P.tablet(["KEEP", "3–6 MONTHS", "OF EXPENSES"]), 1200, G, 1, { anim: "rise", d: 0.8 }) + BEAN(S, { face: "smile" }, 700, G, 0.9, { anim: "none" }) },
  { at: "But most people get one word wrong", set: "rule", cam: [1200, 720, 1.0], tag: "EXPENSES, NOT INCOME", tagColor: "red", tagAt: "Expenses",
    draw: (S) => S.put(P.tablet(["KEEP", "3–6 MONTHS", "OF EXPENSES"]), 1200, G, 1, { anim: "none" }) + S.put(`<rect x="-230" y="-40" width="460" height="80" fill="none" stroke="${C.red}" stroke-width="10" rx="20"/>`, 1200, 840, 1, { anim: "grow", at: "Expenses" }) + S.put(txt(0, 0, "INCOME", 60, C.grey, { font: "bold" }) + `<path d="M -140 0 L 140 0" stroke="${C.red}" stroke-width="10"/>`, 1700, 560, 1, { anim: "pop", at: "income" }) },
  { at: "And not all your expenses", set: "suburb", cam: [1200, 620, 0.85], tag: "JUST THE ESSENTIALS",
    draw: (S) => BEAN(S, { face: "smile", pose: "point" }, 900, G, 1, { anim: "none" }) + S.put(`<path d="M -100 0 L -40 0 L -20 -50 L 10 50 L 30 0 L 100 0" fill="none" stroke="${C.red}" stroke-width="12" stroke-linejoin="round"/>`, 1250, 560, 1.2, { anim: "wipe", at: "running" }) },
  { at: "Rent or mortgage", set: "suburb", cam: [1200, 620, 0.78], tag: "ESSENTIALS", tagColor: "olive",
    draw: (S) => [["Rent", ptag("RENT", C.white), 1200, 520], ["Food", `<path d="M -80 -160 L 80 -160 L 100 0 L -100 0 Z" fill="${C.wood}" ${K}/><circle cx="-30" cy="-180" r="30" fill="${C.red}" ${K3}/><circle cx="30" cy="-190" r="26" fill="${C.olive}" ${K3}/>`, 500, 900], ["utilities", `<circle cx="0" cy="-130" r="70" fill="${C.gold}" ${K}/><rect x="-30" y="-70" width="60" height="50" fill="${C.grey}" ${K3}/>`, 750, 900], ["insurance", umbrella("", { size: 0.5 }), 1650, 960], ["transport", car({ color: C.slateDk }), 2000, 960], ["debt", card({ color: C.red }), 1900, 560]].map(([w, svg, x, y]) => S.put(svg, x, y, w === "transport" ? 0.6 : 0.9, { anim: "pop", at: w })).join("") + BEAN(S, { face: "smile" }, 1200, G, 0.8, { anim: "none" }) },
  { at: "Not streaming", set: "living", cam: [1500, 600, 0.95], tag: "NOT THESE", tagColor: "red",
    draw: (S) => S.put(`<path d="M -40 -50 L 50 0 L -40 50 Z" fill="${C.red}" ${K}/>`, 1820, 540, 1.3, { anim: "pop", at: 0.1 }) + S.put(cross(1), 1820, 540, 1, { anim: "grow", at: "streaming" }) +
      S.put(P.plate("steak"), 1150, 480, 1.2, { anim: "pop", at: "eating" }) + S.put(cross(1), 1150, 460, 1, { anim: "grow", at: "out" }) +
      S.put(`<rect x="-120" y="-14" width="240" height="28" fill="${C.grey}" ${K3}/><rect x="-140" y="-50" width="40" height="100" rx="8" fill="${C.ink}"/><rect x="100" y="-50" width="40" height="100" rx="8" fill="${C.ink}"/>`, 1450, 820, 1, { anim: "pop", at: "gym" }) + S.put(cross(1), 1450, 820, 1, { anim: "grow", at: "go" }) },
  { at: "If you lost your income tomorrow", set: "living", cam: [1000, 600, 1.0], tag: "CUT FIRST",
    draw: (S) => BEAN(S, { face: "determined", pose: "hold", item: scissors(), itemScale: 0.8 }, 940, 900, 1, { anim: "none" }) + S.put(notepad(["STREAMING", "EATING OUT", "GYM"], 460), 1450, 760, 0.8, { anim: "pop" }) + S.put(`<path d="M -200 0 L 200 0" stroke="${C.red}" stroke-width="10"/>`, 1450, 560, 1, { anim: "wipe", at: "cut", d: 0.4 }) },
  { at: "Let's do it for Bean", set: "kitchen", cam: [1900, 600, 1.0], tag: "BEAN'S NUMBERS", tagColor: "mustard",
    draw: (S) => BEAN(S, { face: "smile", pose: "point" }, 1650, G, 0.9, { anim: "none" }) + PC(S, { pose: "pointL", screen: "2,800" }, 2350, G, 0.8, { anim: "rise", at: "2 800" }) +
      S.put(notepad(["$2,800 / month"]), 2000, 720, 0.8, { anim: "pop", at: "2 800" }) + S.put(txt(0, 0, "×3 = $8,400", 50, C.ink, { font: "bold" }), 2000, 360, 1, { anim: "pop", at: "8 400" }) + S.put(txt(0, 0, "×6 = $16,800", 50, C.red, { font: "bold" }), 2000, 270, 1, { anim: "pop", at: "16 800" }) },
  { at: "And this is where most people quit", set: "farm", cam: [1200, 520, 0.6], tag: "TERRIFYING", tagColor: "red",
    draw: (S) => S.put(`<path d="M -700 0 L 0 -1100 L 700 0 Z" fill="#9AA6A0" ${K}/><path d="M -160 -840 L 0 -1100 L 160 -840 L 80 -880 L 0 -820 L -80 -880 Z" fill="${C.white}" ${K3}/>`, 1500, G, 1, { anim: "rise", d: 0.7 }) + S.put(`<path d="M 0 0 L 0 -140" ${K}/><path d="M 0 -140 L 120 -110 L 0 -80 Z" fill="${C.red}" ${K3}/>`, 1500, -160, 1, { anim: "pop", at: "16 800" }) + S.put(txt(0, 0, "$16,800", 60, C.red, { font: "bold" }), 1640, -330, 1, { anim: "pop", at: "16 800" }) + BEAN(S, { face: "shocked" }, 500, G, 1, { anim: "none" }) },
  { at: "And your brain hates goals", set: "farm", cam: [900, 560, 0.7], tag: "TOO FAR = GIVE UP",
    draw: (S) => S.put(`<path d="M -700 0 L 0 -1100 L 700 0 Z" fill="#9AA6A0" ${K}/>`, 1500, G, 1, { anim: "none" }) + BR(S, { face: "meh", pose: "shrug" }, 600, G, 1, { anim: "none" }) + S.put(bean({ face: "sad" }), 300, G, 0.9, { anim: "none" }) },
  { at: "Psychologists call this the goal gradient", set: "suburb", cam: [1600, 640, 0.9], tag: "GOAL-GRADIENT EFFECT", tagColor: "slate",
    draw: (S) => S.put(P.finishLine("GOAL"), 2000, 1020, 1, { anim: "pop" }) + S.put(bean({ face: "determined", pose: "cheer" }) + `<path d="M -180 -200 L -100 -200 M -200 -150 L -110 -150 M -180 -100 L -100 -100" stroke="${C.ink}" stroke-width="6"/>`, 1200, 1020, 0.9, { anim: "none", id: "r" }) + S.js(`tl.fromTo("#${S.id("r")}", { x: 0 }, { x: 650, duration: ${Math.max(1, S.dur - 0.4).toFixed(2)}, ease: "power2.in" }, 0.2);`) },
  { at: "And we barely try", set: "suburb", cam: [1200, 640, 0.45], tag: "...MILES AWAY",
    draw: (S) => S.put(P.finishLine("GOAL"), 3000, 1020, 0.5, { anim: "none" }) + S.put(bean({ face: "sleep" }), -200, 1020, 0.9, { anim: "none", id: "r" }) + travel(S, "r", 200, 0.1, null, true) },
  { at: "So don't build one big fund", set: "farm", cam: [1200, 560, 0.7], tag: "3 LEVELS", tagColor: "olive", tagAt: "three levels",
    draw: (S) => S.put(`<path d="M -700 0 L 0 -1100 L 700 0 Z" fill="#9AA6A0" ${K}/>`, 1500, G, 1, { anim: "none", id: "mt" }) + hide(S, "mt", S.t("three levels")) + stairs(S, "rise") + BEAN(S, { face: "smile" }, 500, G, 0.9, { anim: "none" }) },
  { at: "Level one 1 000", set: "farm", cam: [1000, 560, 0.85], tag: "LEVEL 1 · $1,000", tagColor: "olive",
    draw: (S) => stairs(S) + S.put(bean({ face: "happy", pose: "cheer" }), 500, G, 0.9, { anim: "none", id: "b" }) + S.js(`tl.to("#${S.id("b")}", { x: 400, y: -160, duration: 0.6, ease: "power2.out" }, 0.4);`) + S.put(umbrella("$1,000", { size: 0.6 }), 950, 560, 1, { anim: "grow", at: "starter" }) },
  { at: "The car repair the vet bill", set: "garage", cam: [1300, 620, 0.95],
    draw: (S) => S.put(car({ color: C.slateDk, used: true }), 1300, G, 1, { anim: "none" }) + MECH(S, { face: "smile", pose: "point" }, 1750, G, 1, { anim: "none" }) + S.put(umbrella("$1,000", { size: 0.6 }), 920, G - 40, 1, { anim: "pop" }) + BEAN(S, { face: "content", pose: "hold" }, 900, G, 0.85, { anim: "none" }) },
  { at: "the vet bill", set: "ward", cam: [1000, 620, 1.0],
    draw: (S) => S.put(P.dog() + `<rect x="60" y="-170" width="70" height="20" fill="${C.white}" ${K3}/>`, 950, 720, 1, { anim: "pop" }) + who(S, "doctor", { color: FOLK.dee, face: "smile" }, 1350, G, 0.9, { anim: "none" }) },
  { at: "the flight home", set: "airport", cam: [1500, 620, 0.85],
    draw: (S) => BEAN(S, { face: "worried", pose: "carry", item: P.suitcase(), itemScale: 0.7 }, 1300, G, 1, { anim: "slideL" }) + S.put(umbrella("$1,000", { size: 0.55 }), 1700, G - 40, 1, { anim: "pop", at: "plan" }) },
  { at: "Level two one month", set: "farm", cam: [1250, 520, 0.8], tag: "LEVEL 2 · 1 MONTH", tagColor: "mustard",
    draw: (S) => stairs(S) + S.put(bean({ face: "happy", pose: "cheer" }), 900, 780, 0.9, { anim: "none", id: "b" }) + S.js(`tl.to("#${S.id("b")}", { x: 420, y: -160, duration: 0.6, ease: "power2.out" }, 0.4);`) + S.put(ptag("$2,800", C.mustard), 1500, 380, 1, { anim: "pop", at: "2 800" }) },
  { at: "Now a surprise doesn't just", set: "suburb", cam: [1200, 620, 0.85], tag: "DOESN'T EVEN HURT", tagColor: "olive", tagAt: "hurt",
    draw: (S) => S.put(cloud({ size: 1.2 }), 1150, 280, 1, { anim: "drop" }) + S.put(umbrella("1 MONTH", { size: 1.0 }), 1180, G - 50, 1, { anim: "grow", at: "covered" }) + BEAN(S, { face: "happy", pose: "hold" }, 1150, G, 0.9, { anim: "none" }) },
  { at: "Level three three to six", set: "farm", cam: [1400, 460, 0.72], tag: "LEVEL 3 · 3–6 MONTHS", tagColor: "terra",
    draw: (S) => stairs(S) + S.put(bean({ face: "joy", pose: "cheer" }), 1320, 620, 0.9, { anim: "none", id: "b" }) + S.js(`tl.to("#${S.id("b")}", { x: 400, y: -160, duration: 0.6, ease: "power2.out" }, 0.4);`) + S.put(storm(), 2000, 120, 1, { anim: "drop", at: "big one" }) },
  { at: "A layoff an illness", set: "suburb", cam: [1200, 600, 0.8], tag: "THE BIG ONES", tagColor: "red",
    draw: (S) => S.put(cloud({ size: 1.8 }), 1200, 200, 1, { anim: "none" }) + S.put(umbrella("3–6 MONTHS", { size: 1.6 }), 1240, G - 50, 1, { anim: "none" }) + BEAN(S, { face: "content", pose: "hold" }, 1200, G, 0.9, { anim: "none" }) +
      S.put(P.box("DESK"), 600, 520, 0.8, { anim: "drop", at: "layoff", rot: -10 }) + S.put(`<rect x="-60" y="-140" width="120" height="140" rx="20" fill="${C.terra}" ${K}/><rect x="-70" y="-170" width="140" height="34" rx="8" fill="${C.white}" ${K3}/>`, 1850, 520, 0.8, { anim: "drop", at: "illness" }) + S.put(P.movingVan(), 2300, 1010, 0.7, { anim: "slideR", at: "move" }) },
  { at: "So three or six", set: "suburb", cam: [1200, 640, 0.95], tag: "3 OR 6?", tagColor: "mustard",
    draw: (S) => S.put(seesaw(0, txt(0, -30, "3", 80, C.ink, { font: "bold" }), txt(0, -30, "6", 80, C.ink, { font: "bold" })), 1200, G, 1.2, { anim: "pop" }) },
  { at: "Lean toward three months", set: "office", cam: [1200, 620, 0.9], tag: "STEADY JOB → 3", tagColor: "olive",
    draw: (S) => S.put(seesaw(-12, txt(0, -30, "3", 80, C.ink, { font: "bold" }), txt(0, -30, "6", 80, C.ink, { font: "bold" })), 1200, G, 0.9, { anim: "none" }) + BEAN(S, { face: "content", pose: "hold", item: P.bigCheck("PAYDAY"), itemScale: 0.35 }, 700, G, 0.9, { anim: "pop", at: "steady" }) + who(S, "worker", { color: FOLK.pip, face: "happy", pose: "hold", item: P.bigCheck("PAYDAY"), itemScale: 0.35 }, 1700, G, 0.9, { anim: "pop", at: "second" }) },
  { at: "Lean towards six", set: "suburb", cam: [1200, 620, 0.78], tag: "MORE RISK → 6+", tagColor: "terra",
    draw: (S) => [["self", "", { pose: "hold", item: laptop([""]), itemScale: 0.35 }, 400], ["commission", "worker", { pose: "point" }, 950], ["only", "", { pose: "carry", item: P.box("BILLS"), itemScale: 0.6 }, 1500], ["kids", "", {}, 2050]].map(([w, role, o, x], i) =>
      who(S, role, { color: [FOLK.mo, FOLK.kit, FOLK.sam, FOLK.jules][i], face: "worried", ...o }, x, G, 0.85, { anim: "pop", at: w })).join("") + S.put(person("", { color: FOLK.pip, face: "happy" }), 2170, G, 0.45, { anim: "pop", at: "kids" }) + S.put(person("", { color: C.gold, face: "happy" }), 2270, G, 0.4, { anim: "pop", at: "kids" }) + S.put(ptag("COMMISSION", C.white, C.ink, 32), 1030, 540, 1, { anim: "pop", at: "commission" }) },
  { at: "And yes there is such a thing", set: "bank", cam: [2200, 600, 0.8], tag: "TOO MUCH?",
    draw: (S) => S.put(coinStack(6), 2050, 900, 1.3, { anim: "drop" }) + S.put(coinStack(5), 2250, 900, 1.3, { anim: "drop", at: 0.3 }) + S.put(coinStack(7), 2450, 900, 1.3, { anim: "drop", at: 0.5 }) },
  { at: "Once you're past about six", set: "bank", cam: [1800, 620, 0.95], tag: "INFLATION MELTS IT", tagColor: "red", tagAt: "inflation",
    draw: (S) => S.put(sun(), 2200, 300, 1, { anim: "grow", at: "inflation" }) + S.put(iceCube("$"), 1700, G, 1.3, { anim: "none", id: "ice" }) + S.js(`tl.to("#${S.id("ice")}-i", { scaleY: 0.45, transformOrigin: "50% 100%", duration: 2.2, ease: "power1.in" }, ${S.t("loses")});`) },
  { at: "That's when the extra should", set: "farm", cam: [1200, 560, 0.7], tag: "→ YOUR SNOWBALL", tagColor: "slate",
    draw: (S) => S.put(hill(2400), -100, -40, 1, { anim: "none" }) + S.put(snowball("$"), 200, 300, 0.6, { anim: "none", id: "sb" }) + S.js(`tl.fromTo("#${S.id("sb")}", { x: 0, y: 0, scale: 0.6, rotation: 0 }, { x: 1400, y: 520, scale: 1.6, rotation: 400, duration: ${Math.max(1, S.dur - 0.4).toFixed(2)}, ease: "power1.in" }, 0.3);`) },

  /* ============================ where to keep it ============================ */
  { at: "But how much you keep", set: "living", cam: [1000, 600, 1.0], tag: "WHERE?", tagColor: "mustard", tagAt: "Where",
    draw: (S) => BEAN(S, { face: "smile", pose: "point" }, 800, 900, 1, { anim: "none" }) + S.put(jar("FUND", 0.7), 1080, 900, 0.9, { anim: "pop" }) + BR(S, { face: "sly", pose: "hold", item: magnifier(), itemScale: 0.8 }, 1400, 900, 0.9, { anim: "slideR", at: "brain" }) },
  { at: "Most people keep their emergency money", set: "bank", cam: [800, 620, 0.9], tag: "CHECKING = BIG MISTAKE", tagColor: "red", tagAt: "Big mistake",
    draw: (S) => who(S, "", { color: FOLK.dee, face: "smile" }, 800, 620, 0.6, { anim: "none" }) + BEAN(S, { face: "smile", pose: "hold", item: accountCard("CHECKING", "$4,800", C.slateDk), itemScale: 0.6 }, 600, G, 1, { anim: "none" }) + S.put(stampSvg("BIG MISTAKE", C.red, 50, -8), 1150, 700, 1, { anim: "slam", at: "Big mistake" }) },
  { at: "Money you can see", set: "living", cam: [1000, 600, 1.0], tag: "SEE IT = SPEND IT", tagColor: "red",
    draw: (S) => BEAN(S, { face: "neutral", pose: "phone", item: phone(["BALANCE", "$4,800"], { size: 30 }), itemScale: 0.7 }, 940, 900, 1, { anim: "none" }) + BR(S, { face: "love", pose: "point" }, 1400, 900, 0.9, { anim: "rise", at: "spend" }) },
  { at: "If your emergency fund sits next", set: "living", cam: [1000, 600, 1.0], tag: "SIDE BY SIDE",
    draw: (S) => S.put(jar("FUN", 0.6), 820, 900, 1, { anim: "pop" }) + S.put(jar("FUND", 0.8), 1180, 900, 1, { anim: "pop", at: "fund" }) },
  { at: "a vacation", set: "beach", cam: [1100, 640, 1.0],
    draw: (S) => BEAN(S, { face: "joy", pose: "cheer" }, 1100, G, 1, { anim: "pop" }) + S.put(P.suitcase(), 1450, G, 0.8, { anim: "pop" }) },
  { at: "a new phone", set: "market", cam: [2050, 640, 1.1],
    draw: (S) => BEAN(S, { face: "happy", pose: "phone", item: phone([""], { w: 140, h: 240 }), itemScale: 0.6 }, 1800, G, 1, { anim: "pop" }) + S.put(sparkles(5, 120), 1880, 600, 1, { anim: "fade" }) },
  { at: "a weekend out", set: "restaurant", cam: [1200, 620, 1.0],
    draw: (S) => [1000, 1200, 1400].map((x, i) => who(S, "partygoer", { color: [FOLK.pip, C.bean, FOLK.mo][i], face: "joy" }, x, 900, 0.75, { anim: "pop", at: i * 0.1 })).join("") + S.put(`<ellipse cx="0" cy="0" rx="320" ry="40" fill="${C.white}" ${K}/>`, 1200, 770, 1, { anim: "none" }) },
  { at: "Not all at once", set: "living", cam: [1000, 600, 1.1], tag: "A LITTLE AT A TIME",
    draw: (S) => S.put(jar("FUND", 0.8), 1000, 900, 1.1, { anim: "none", id: "j" }) + S.put(jar("FUND", 0.15), 1000, 900, 1.1, { anim: "fade", at: "time", d: 1.0 }) + hide(S, "j", S.t("time") + 0.4) + [0, 1, 2].map((i) => S.put(coin(22), 1100, 900, 1, { anim: "rise", at: 0.4 + i * 0.5 })).join("") },
  { at: "So move it out of sight", set: "suburb", cam: [1200, 620, 0.85], tag: "OUT OF SIGHT", tagColor: "olive",
    draw: (S) => S.put(bean({ face: "determined", pose: "carry", item: jar("FUND", 0.8), itemScale: 0.5 }), 600, G, 1, { anim: "none", id: "b" }) + travel(S, "b", 1100, 0.2, null, true) },
  { at: "Put it in a separate high", set: "suburb", cam: [1300, 620, 0.68], tag: "A DIFFERENT BANK", tagColor: "olive",
    draw: (S) => S.put(P.bankFront("EVERYDAY BANK", C.slateDk), 500, G, 1, { anim: "pop" }) + S.put(P.bankFront("HIGH-YIELD", C.olive), 2200, G, 1, { anim: "pop", at: "different" }) + S.put(bean({ face: "happy", pose: "carry", item: jar("", 0.8), itemScale: 0.5 }), 800, G, 0.9, { anim: "none", id: "b" }) + travel(S, "b", 1100, 0.3, null, true) },
  { at: "Three things happen", set: "living", cam: [1000, 600, 1.0], tag: "1 · OUT OF SIGHT", tagColor: "olive", tagAt: "see",
    draw: (S) => BEAN(S, { face: "content", pose: "phone", item: phone(["CHECKING", "$900"], { size: 30 }), itemScale: 0.7 }, 940, 900, 1, { anim: "none" }) + S.put(phone(["CHECKING", "$900", "", "(that's all)"], { size: 30 }), 1400, 700, 1, { anim: "pop", at: "banking app" }) },
  { at: "Moving it takes a day", set: "living", cam: [1000, 600, 1.0], tag: "2 · A LITTLE FRICTION", tagColor: "olive",
    draw: (S) => BR(S, { face: "foiled", pose: "reach" }, 900, 900, 1, { anim: "none", id: "br" }) + S.js(`tl.to("#${S.id("br")}", { x: 80, duration: 2.5, ease: "power4.out" }, 0.3);`) + S.put(P.calendarPage("WAIT", "1–2", C.slateDk, "DAYS"), 1400, 500, 0.9, { anim: "pop", at: "day" }) },
  { at: "And it earns interest", set: "bank", cam: [1800, 620, 0.85], tag: "3 · IT EARNS MORE", tagColor: "olive",
    draw: (S) => [0, 1, 2, 3].map((i) => S.put(coinStack(2 + i * 2), 1500 + i * 200, 900, 1.2, { anim: "rise", at: 0.3 + i * 0.4 })).join("") },
  { at: "Then give it a name", set: "living", cam: [1000, 600, 1.0], tag: "GIVE IT A NAME",
    draw: (S) => S.put(accountCard("SAVINGS", "$4,800", C.slateDk), 1300, 640, 1, { anim: "pop" }) + S.put(cross(1.2), 1300, 600, 1, { anim: "grow", at: "savings" }) + BEAN(S, { face: "thinking" }, 800, 900, 1, { anim: "none" }) },
  { at: "Call it emergency only", set: "living", cam: [1000, 600, 1.0], tag: "EMERGENCY ONLY",
    draw: (S) => [["emergency", "EMERGENCY ONLY", C.red], ["car", "CAR BREAKS", C.slateDk], ["touch", "DO NOT TOUCH", C.ink]].map(([w, t, col], i) => S.put(accountCard(t, "", col), 1350, 400 + i * 200, 0.8, { anim: "slideR", at: w })).join("") + BEAN(S, { face: "happy", pose: "point" }, 800, 900, 1, { anim: "none" }) },
  { at: "That sounds silly", set: "kitchen", cam: [1900, 600, 0.95], tag: "EARMARKING", tagColor: "slate", tagAt: "earmarking",
    draw: (S) => BEAN(S, { face: "smile", pose: "shrug" }, 1400, G, 0.9, { anim: "none" }) + [["CAR", 1700], ["RENT", 1950], ["FUN", 2200]].map(([l, x], i) => S.put(jar(l, 0.3 + i * 0.2), x, 740, 0.8, { anim: "pop", at: "earmarking" })).join("") },
  { at: "Your brain sorts money", set: "kitchen", cam: [1900, 600, 0.95], tag: "MONEY WITH A JOB", tagColor: "slate",
    draw: (S) => [["CAR", 1700], ["RENT", 1950], ["FUN", 2200]].map(([l, x], i) => S.put(jar(l, 0.3 + i * 0.2), x, 740, 0.8, { anim: "none" })).join("") + BR(S, { face: "happy", pose: "hold", item: coin(30) }, 1400, G, 0.9, { anim: "none" }) + [0, 1, 2].map((i) => S.put(coin(24), 1700 + i * 250, 420, 1, { anim: "drop", at: 0.6 + i * 0.4 })).join("") },
  { at: "In one study in India", set: "kitchen", cam: [1950, 600, 0.95], tag: "LABELLED ENVELOPES", tagColor: "slate",
    draw: (S) => S.put(`<rect x="-260" y="-17" width="520" height="34" fill="${C.woodDk}" ${K}/>`, 2030, 757, 1, { anim: "none" }) + [[1700, FOLK.sam, 1], [1880, FOLK.kit, 1], [2160, FOLK.pip, 0.6], [2320, FOLK.jules, 0.6]].map(([x, col, s]) => who(S, s < 1 ? "friendBun" : "", { color: col, face: "smile" }, x, G, s, { anim: "rise" })).join("") +
      S.put(photoEnvelope("SAVINGS", false), 2030, 730, 0.5, { anim: "pop", at: "envelopes" }) + note(S, "Soman & Cheema (2011)", 1950, 1080, "India") },
  { at: "And when the envelopes had", set: "kitchen", cam: [2030, 620, 1.2], tag: "+ THE KIDS' PHOTO = MORE", tagColor: "olive",
    draw: (S) => [[2160, FOLK.pip], [2320, FOLK.jules]].map(([x, col]) => who(S, "friendBun", { color: col, face: "happy" }, x, G, 0.6, { anim: "none" })).join("") + S.put(photoEnvelope("SAVINGS", true), 1900, 730, 0.7, { anim: "pop", at: "picture" }) + S.put(coinStack(6), 1700, 760, 1, { anim: "rise", at: "even more" }) },
  { at: "Now build it without feeling", set: "office", cam: [1200, 620, 0.85], tag: "AUTOMATE IT", tagColor: "olive", tagAt: "automatic",
    draw: (S) => S.put(conveyor(1100), 1250, 860, 0.9, { anim: "fade", at: "automatic" }) + S.put(jar("FUND", 0.4), 1900, 840, 0.8, { anim: "pop", at: "automatic" }) + S.put(wallet(), 700, 840, 1, { anim: "pop" }) +
      S.put(bill() + txt(0, -80, "$50", 40, C.ink, { font: "bold" }), 800, 780, 0.6, { anim: "none", id: "b50" }) + S.js(`tl.fromTo("#${S.id("b50")}", { x: 0, opacity: 0 }, { x: 1050, opacity: 1, duration: 2.2, ease: "none" }, ${S.t("50")});`) + BEAN(S, { face: "content" }, 400, G, 0.8, { anim: "none" }) },
  { at: "And when extra money shows up", set: "office", cam: [1200, 620, 0.85], tag: "EXTRA → THE FUND", tagColor: "olive",
    draw: (S) => S.put(jar("FUND", 0.6), 1900, 840, 0.8, { anim: "none" }) + S.put(envelope("TAX REFUND"), 900, 500, 0.8, { anim: "drop", at: "refund" }) + S.put(envelope("BONUS"), 1300, 500, 0.8, { anim: "drop", at: "bonus" }) + S.put(arrow(300, C.olive, 50), 1550, 600, 1, { anim: "wipe", at: "straight", rot: 20 }) },
  { at: "One more rule", set: "living", cam: [1000, 600, 1.0], tag: "WHAT COUNTS?", tagColor: "mustard",
    draw: (S) => BEAN(S, { face: "thinking", pose: "think" }, 900, 900, 1, { anim: "none" }) + S.put(clipboard([["UNEXPECTED", ""], ["NECESSARY", ""], ["URGENT", ""]], { w: 480 }), 1450, 860, 0.9, { anim: "rise", at: "Decide" }) +
      ["unexpected", "necessary", "urgent"].map((w, i) => S.put(check(0.7), 1650, 520 + i * 64 * 0.9, 1, { anim: "grow", at: w })).join("") },
  { at: "Christmas is not an emergency", set: "living", cam: [1100, 600, 0.95], tag: "CHRISTMAS: NOT AN EMERGENCY", tagColor: "red",
    draw: (S) => S.put(P.xmasTree(), 1300, 900, 1, { anim: "pop" }) + S.put(P.gift(C.red), 1150, 900, 0.8, { anim: "pop" }) + S.put(P.gift(C.slateDk), 1450, 900, 0.7, { anim: "pop" }) + S.put(cross(1.6), 1300, 560, 1, { anim: "slam", at: "not" }) + S.put(P.calendarPage("DEC", "25", C.red, "EVERY YEAR"), 700, 460, 0.8, { anim: "pop", at: "every year" }) },
  { at: "A vacation is not an emergency", set: "beach", cam: [1100, 640, 1.0], tag: "VACATION: NOT AN EMERGENCY", tagColor: "red",
    draw: (S) => BEAN(S, { face: "smile", pose: "wave" }, 850, G, 1, { anim: "none" }) + S.put(P.suitcase(), 1300, G, 0.9, { anim: "pop" }) + S.put(cross(1.6), 1300, 760, 1, { anim: "slam", at: "not" }) },
  { at: "And when you do use the fund", set: "living", cam: [1000, 600, 1.1], tag: "REFILL IT NEXT", tagColor: "olive",
    draw: (S) => S.put(jar("FUND", 0.2), 1000, 900, 1.1, { anim: "none", id: "j" }) + S.put(jar("FUND", 0.85), 1000, 900, 1.1, { anim: "fade", at: "refill", d: 1.2 }) + hide(S, "j", S.t("refill") + 0.6) + [0, 1, 2].map((i) => S.put(coin(24), 1000, 520, 1, { anim: "drop", at: S.t("refill") + i * 0.25 })).join("") },

  /* ============================ Bean, two years later ============================ */
  { at: "Let's go back to Bean", set: "suburb", cam: [1200, 620, 0.85], tag: "2 YEARS LATER",
    draw: (S) => S.put(carBean(S, C.slateDk, "neutral"), 0, 1010, 1, { anim: "none", id: "car" }) + travel(S, "car", 1500, 0.1, 3.0) + S.put(clunk("clunk!"), 1600, 760, 1, { anim: "pop", at: "noise" }) + S.sfx("click", S.t("noise"), 0.4) },
  { at: "Same mechanic same clipboard", set: "garage", cam: [1300, 600, 0.9], tag: "SAME BILL",
    draw: (S) => S.put(`<rect x="-340" y="-20" width="680" height="30" fill="${C.grey}" ${K}/>` + car({ color: C.slateDk }), 1300, 700, 1, { anim: "none" }) + MECH(S, { face: "neutral", pose: "hold", item: clipboard([["BRAKES", ""], ["BELT", ""]], { w: 240 }), itemScale: 0.7 }, 1750, G, 1, { anim: "pop", at: "mechanic" }) + S.put(repairBill("$1,200"), 900, 900, 1, { anim: "rise", at: "200" }) },
  { at: "But this time Bean's stomach", set: "garage", cam: [1050, 620, 1.2], tag: "...NO PANIC", tagColor: "olive",
    draw: (S) => S.put(repairBill("$1,200"), 800, 900, 1, { anim: "none" }) + BEAN(S, { face: "content" }, 1150, G, 1, { anim: "none" }) },
  { at: "Bean moves the money", set: "garage", cam: [1300, 620, 0.95], tag: "FROM \"CAR BREAKS\"", tagColor: "olive",
    draw: (S) => BEAN(S, { face: "smile", pose: "phone", item: phone([""], { w: 140, h: 240 }), itemScale: 0.6 }, 900, G, 1, { anim: "none" }) + S.put(accountCard("CAR BREAKS", "$1,200", C.slateDk), 1300, 500, 0.8, { anim: "pop", at: "car breaks" }) + MECH(S, { face: "happy", pose: "cheer" }, 1750, G, 1, { anim: "none" }) +
      S.put(coin(30), 1300, 560, 1, { anim: "none", id: "cn" }) + S.js(`tl.fromTo("#${S.id("cn")}", { x: 0, opacity: 0 }, { x: 420, y: 200, opacity: 1, duration: 0.8, ease: "power2.inOut" }, ${S.t("car breaks") + 0.4});`) },
  { at: "No card no interest", set: "garage", cam: [1300, 620, 0.95], tag: "NO TRAP", tagColor: "olive",
    draw: (S) => [["card", card({ color: C.red }), 900], ["interest", txt(0, 0, "22%", 90, C.red, { font: "bold" }), 1300], ["trap", trap(), 1700]].map(([w, svg, x]) => S.put(svg, x, w === "trap" ? 700 : 600, w === "trap" ? 0.6 : 1, { anim: "pop", at: w }) + S.put(cross(1.2), x, 600, 1, { anim: "grow", at: w })).join("") },
  { at: "And four months later", set: "living", cam: [1000, 600, 1.05], tag: "FULL AGAIN", tagColor: "olive",
    draw: (S) => S.put(jar("CAR BREAKS", 0.2), 1100, 900, 1.1, { anim: "none", id: "j" }) + S.put(jar("CAR BREAKS", 0.9), 1100, 900, 1.1, { anim: "fade", at: "full", d: 0.8 }) + hide(S, "j", S.t("full") + 0.4) + ["MAY", "JUN", "JUL", "AUG"].map((m, i) => S.put(P.calendarPage(m, "1", C.slateDk), 650, 440, 0.6, { anim: "drop", at: 0.3 + i * 0.45 })).join("") },
  { at: "Remember what we learned", set: "living", cam: [1820, 560, 1.1], tag: "WHY YOU'LL NEVER FEEL RICH",
    draw: (S) => S.put(at(0, 0, 0.55, treadmill()), 1820, 600, 1, { anim: "fade" }) + S.put(bean({ face: "worried", pose: "push" }), 1820, 560, 0.3, { anim: "fade" }) },
  { at: "It's not your salary", set: "bank", cam: [1800, 600, 0.85], tag: "SECURITY = MONEY IN THE BANK", tagColor: "olive", tagAt: "bank",
    draw: (S) => S.put(P.bigCheck("SALARY"), 1500, 700, 0.8, { anim: "pop", at: "salary" }) + S.put(cross(1), 1500, 640, 1, { anim: "grow", at: "secure" }) + S.put(coinStack(7), 2200, 900, 1.3, { anim: "rise", at: "money in" }) + BEAN(S, { face: "content" }, 1900, G, 0.9, { anim: "none" }) },
  { at: "This is what that feels like", set: "beach", cam: [1100, 640, 1.0], tag: "NOT LUXURY. CALM.", tagColor: "olive", tagAt: "calm",
    draw: (S) => S.put(hammock(), 1100, G, 0.9, { anim: "none" }) + S.put(bean({ face: "content" }), 1100, 790, 0.6, { anim: "none", rot: 78 }) + S.put(umbrella("", { size: 0.7 }), 1550, G - 20, 1, { anim: "grow", at: "calm" }) },
  { at: "So here's your plan", set: "farm", cam: [1250, 520, 0.72], tag: "YOUR PLAN", tagColor: "mustard",
    draw: (S) => stairs(S) + S.put(notepad(["ESSENTIALS: $____"], 520), 300, 600, 0.8, { anim: "pop", at: "essentials" }) + S.put(bean({ face: "happy", pose: "cheer" }), 500, G, 0.9, { anim: "none", id: "b" }) +
      S.js(`tl.to("#${S.id("b")}", { x: 400, y: -160, duration: 0.5 }, ${S.t("1 000")}); tl.to("#${S.id("b")}", { x: 820, y: -320, duration: 0.5 }, ${S.t("one month")}); tl.to("#${S.id("b")}", { x: 1240, y: -480, duration: 0.5 }, ${S.t("three to six")});`) },
  { at: "Keep it out of sight give it", set: "living", cam: [1000, 600, 0.95], tag: "HIDE · NAME · AUTOMATE", tagColor: "olive",
    draw: (S) => S.put(padlock(), 600, 700, 0.8, { anim: "pop", at: "sight" }) + S.put(accountCard("CAR BREAKS", "", C.slateDk), 1000, 560, 0.7, { anim: "pop", at: "name" }) + S.put(conveyor(400), 1450, 700, 0.6, { anim: "pop", at: "automate" }) },
  { at: "Because the emergency is coming", set: "suburb", cam: [1200, 620, 0.8], tag: "IT'S COMING",
    draw: (S) => S.put(storm(), 2200, 200, 1, { anim: "slideR", d: 1.2 }) + BEAN(S, { face: "content", pose: "hold" }, 900, G, 1, { anim: "none" }) + S.put(umbrella("FUND", { size: 1.0 }), 930, G - 50, 1, { anim: "grow", at: "decide" }) },
  { at: "You just get to decide", set: "kitchen", cam: [1900, 600, 1.0], tag: "JUST A TUESDAY", tagColor: "olive", tagAt: "Tuesday",
    draw: (S) => S.put(P.calendarPage("TODAY", "TUE", C.olive), 2250, 460, 0.9, { anim: "pop", at: "Tuesday" }) + BEAN(S, { face: "content", pose: "sip", item: `<path d="M -26 -60 L 26 -60 L 22 0 L -22 0 Z" fill="${C.white}" ${K3}/>`, itemScale: 1 }, 1800, G, 1, { anim: "none" }) + S.put(cloud(), 1800, 380, 0.6, { anim: "fade", at: "disaster", id: "cl" }) + hide(S, "cl", S.t("Tuesday")) },
  { at: "And speaking of bad days", set: "living", cam: [1000, 600, 1.0], tag: "NEXT VIDEO", tagColor: "mustard",
    draw: (S) => BEAN(S, { face: "sad", pose: "phone", item: phone(["BUY NOW"], { size: 30 }), itemScale: 0.7 }, 940, 900, 1, { anim: "none" }) + S.put(cloud(), 940, 380, 0.7, { anim: "drop" }) + S.put(P.box("📦".length ? "" : ""), 1450, 900, 1, { anim: "drop", at: "package" }) + S.put(`<rect x="-40" y="-20" width="80" height="40" fill="${C.ink}"/>`, 1450, 820, 0, { anim: "none" }) },
];
