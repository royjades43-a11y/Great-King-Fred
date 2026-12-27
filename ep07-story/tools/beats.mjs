// EP07 in the story style ("show what is said"): the first ~69 s as a style sample.
// Every line is acted out: two groups at a cinema, the lab, the fight at work, the rainy commute, the text,
// the headphones, the calendar, the Black Friday crowd, the shopkeeper watching.
import { C, K, K3, at, txt, bean, clipboard, phone, check, arrow, bubble, bill, wallet, stampSvg } from "../../moneybrain/tools/kit.mjs";
import { raincloud } from "../../ep06/tools/props6.mjs";
import { mallSet, personRow, mirror } from "../../ep07/tools/props7.mjs";
import { PLACES, person, FOLK, P } from "../../story/tools/world.mjs";

export const SETS = { hall: PLACES.hall(), cinema: PLACES.cinema(), office: PLACES.office(), suburb: PLACES.suburb(), living: PLACES.living(), market: PLACES.market(), mall: mallSet() };

const G = 940;
const SAD = C.slate, HAPPY = C.olive;
const who = (S, role, o, x, y = G, s = 1, opt = {}) => S.put(person(role, o), x, y, s, { idle: true, ...opt });
const BEAN = (S, o, x, y = G, s = 1, opt = {}) => who(S, "", o, x, y, s, opt);
const note = (t) => `<rect x="-300" y="-42" width="600" height="84" rx="10" fill="${C.white}" ${K3}/>${txt(0, 2, t, 26, C.ink, { font: "mono" })}`;
const mug = (label = "") => `<path d="M -50 -110 L 50 -110 L 44 0 L -44 0 Z" fill="${C.white}" ${K}/><path d="M 50 -84 Q 92 -80 88 -50 Q 84 -24 46 -26" fill="none" ${K}/>${label ? txt(0, -56, label, 30, C.terra, { font: "bold" }) : ""}`;
const priceTag = (t, col = C.gold) => `<path d="M 0 0 L 34 -40 L ${t.length * 30 + 80} -40 L ${t.length * 30 + 80} 40 L 34 40 Z" fill="${col}" ${K}/><circle cx="34" cy="0" r="9" fill="${C.paper}" ${K3}/>${txt(t.length * 15 + 60, 3, t, 48, C.ink, { font: "bold" })}`;
// the two groups in the hall: sad (blue) on the left, happy (green) on the right, the same mug in the middle
const groups = (S, o = {}) =>
  [200, 360, 520].map((x, i) => who(S, "", { color: SAD, face: o.sadFace || "sad", pose: o.sadPose || "down", item: o.sadItem, look: 4 }, x, G, 0.85, { anim: o.anim || "none", at: o.at, id: `s${i}` })).join("") +
  [1680, 1840, 2000].map((x, i) => who(S, "", { color: HAPPY, face: o.happyFace || "smile", pose: o.happyPose || "down", item: o.happyItem, look: -4 }, x, G, 0.85, { anim: o.anim || "none", at: o.at, id: `h${i}` })).join("");
const mugOnCounter = (S, o = {}) => S.put(mug(), 1100, 760, 1.1, { anim: o.anim || "none", id: "mug", at: o.at });
// cinema helpers: three people seated (seats drawn in front), the film on the screen
const audience = (S, xs, col, face, look) => xs.map((x, i) => who(S, "", { color: col, face, look, noShadow: true }, x, G, 0.8, { anim: "none", id: `a${i}` })).join("") + S.put(P.seats(3), xs[0], G, 1, { anim: "none" });
const film = (S, svg, x0, at0) => S.put(svg, x0, 140, 1, { anim: "fade", at: at0, d: 0.5, id: "film" });

export const BEATS = [
  // 1 · "Two groups of people are offered the exact same thing."
  { at: "Here's a question", set: "hall", cam: [1100, 600, 0.82], tag: "A QUESTION",
    draw: (S) => groups(S, { anim: "rise", at: "Two groups" }) + mugOnCounter(S, { anim: "drop", at: "same thing" }) + S.put(priceTag("$?"), 1170, 640, 1, { anim: "pop", at: "same thing" }) },
  // 2 · "One group just watched a sad movie scene."
  { at: "One group just watched a sad", set: "cinema", cam: [600, 520, 0.92], tag: "A SAD MOVIE...", tagColor: "slate",
    draw: (S) => film(S, P.filmSad(), 100, "sad") + audience(S, [400, 570, 740], SAD, "sad", -6) },
  // 3 · "The other watched a nature documentary."
  { at: "The other watched a nature", set: "cinema", cam: [1900, 520, 0.92], tag: "...OR A NATURE SHOW", tagColor: "olive",
    draw: (S) => S.put(P.filmSad(), 100, 140, 1, { anim: "none" }) + audience(S, [400, 570, 740], SAD, "sad", -6) +
      film(S, P.filmNature(), 1500, "nature") + [1800, 1970, 2140].map((x, i) => who(S, "", { color: HAPPY, face: "content", look: -6, noShadow: true }, x, G, 0.8, { anim: "none", id: `b${i}` })).join("") + S.put(P.seats(3), 1800, G, 1, { anim: "none" }) },
  // 4 · "Which group pays more?"
  { at: "Which group pays more", set: "hall", cam: [1100, 600, 0.82], tag: "WHO PAYS MORE?", tagColor: "mustard",
    draw: (S) => groups(S) + mugOnCounter(S) + S.put(priceTag("$?"), 1170, 640, 1, { anim: "none", id: "tg" }) + S.js(`tl.fromTo("#${S.id("tg")}-i", { rotation: -14, transformOrigin: "0% 50%" }, { rotation: 14, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 3 }, 0.3);`) },
  // 5 · "Most people guess the happy ones. Good mood, open wallet."
  { at: "Most people guess the happy", set: "hall", cam: [1650, 600, 1.0], tag: "THE HAPPY ONES?", tagColor: "olive",
    draw: (S) => groups(S, { happyFace: "happy", happyPose: "hold", happyItem: wallet() }) + mugOnCounter(S) +
      [1680, 1840, 2000].map((x, i) => S.put(bill(), x + 20, 640 - i * 30, 0.5, { anim: "rise", at: "open wallet", rot: -10 + i * 10 })).join("") + S.sfx("pop", S.t("open wallet"), 0.25) },
  // 6 · "It's the sad ones."
  { at: "It's the sad ones", set: "hall", cam: [560, 600, 1.0], tag: "IT'S THE SAD ONES", tagColor: "red",
    draw: (S) => groups(S, { sadPose: "cheer", sadItem: bill(), sadFace: "sad" }) + mugOnCounter(S) + S.put(priceTag("$$$$", C.red), 760, 560, 1.2, { anim: "slam", at: 0.35 }) + S.shake(0.55, 14) + S.sfx("impact-bass-1", 0.5, 0.45) },
  // 7 · "In a study published in 2004, a short, sad film clip made people willing to pay more for the very same item."
  { at: "In a study published in 2004", set: "office", cam: [800, 600, 1.0], tag: "PROOF · 2004", tagColor: "slate",
    draw: (S) => who(S, "doctor", { color: FOLK.dee, face: "smile", pose: "hold", item: clipboard([["SAD CLIP", ""], ["PAY: ↑", ""]], { w: 220 }), itemScale: 0.7 }, 1150, G, 1) +
      BEAN(S, { color: SAD, face: "sad", pose: "hold", item: bill() }, 500, G, 1, { anim: "none" }) + S.put(mug(), 640, 740, 0.8, { anim: "none" }) +
      S.put(priceTag("$", C.gold), 700, 480, 1, { id: "pt", anim: "pop", at: "pay more" }) + S.js(`tl.to("#${S.id("pt")}-i", { y: -120, duration: 1.0, ease: "power2.out" }, ${S.t("pay more") + 0.3});`) +
      S.put(arrow(160, C.red, 50), 860, 470, 1, { rot: -90, anim: "wipe", at: "pay more" }) + S.put(note("Lerner, Small & Loewenstein (2004)"), 960, 1040, 1, { anim: "rise", at: "study" }) },
  // 8 · "And in a follow-up, sad people who were focused on themselves paid even more."
  { at: "And in a follow", set: "office", cam: [800, 600, 1.0], tag: "SELF-FOCUSED = EVEN MORE", tagColor: "slate",
    draw: (S) => S.put(mirror(), 260, G, 0.55, { anim: "pop", at: "focused" }) + BEAN(S, { color: SAD, face: "sad", pose: "hold", item: bill(), look: -6 }, 500, G, 1, { anim: "none" }) + S.put(mug(), 640, 740, 0.8, { anim: "none" }) +
      S.put(priceTag("$$", C.gold), 700, 360, 1, { id: "pt", anim: "none" }) + S.js(`tl.to("#${S.id("pt")}-i", { y: -140, duration: 0.9, ease: "power2.out" }, ${S.t("even more")});`) +
      who(S, "doctor", { color: FOLK.dee, face: "happy", pose: "point" }, 1150, G, 1, { anim: "none" }) + S.put(note("Cryder et al. (2008)"), 960, 1040, 1, { anim: "rise" }) },
  // 9 · "Nothing about the product changed. Only their mood."
  { at: "Nothing about the product changed", set: "hall", cam: [1100, 620, 1.45], tag: "ONLY THE MOOD",
    draw: (S) => mugOnCounter(S) + S.put(check(1.1), 1100, 520, 1, { anim: "grow", at: "product" }) + S.put(raincloud("", { rain: true }), 820, 360, 0.7, { anim: "drop", at: "mood", idle: true }) + S.put(`<circle r="60" fill="${C.gold}" ${K}/>`, 1400, 340, 1, { anim: "grow", at: "mood" }) },
  // 10 · "Psychologists call this a carryover effect. A feeling ... spills into a decision that has nothing to do with it."
  { at: "Psychologists call this a carryover", set: "suburb", cam: [1200, 600, 0.82], tag: "CARRYOVER EFFECT", tagColor: "slate",
    draw: (S) => S.put(bean({ face: "sad" }) + at(0, -520, 0.8, raincloud("", { rain: true })), 300, G, 1, { anim: "none", id: "walker" }) +
      S.js(`tl.fromTo("#${S.id("walker")}", { x: 0 }, { x: 1100, duration: ${Math.max(1, S.dur - 1).toFixed(2)}, ease: "none" }, 0.2); tl.fromTo("#${S.id("walker")}-i", { y: 0 }, { y: -14, duration: 0.25, yoyo: true, repeat: ${Math.floor(S.dur / 0.25)}, ease: "sine.inOut" }, 0.2);`) +
      S.put(`<rect x="-150" y="-260" width="300" height="260" rx="14" fill="${C.white}" ${K}/>` + txt(0, -130, "BUY", 80, C.red, { font: "bold" }), 2050, 900, 0.9, { anim: "pop", at: "decision" }) },
  // 11 · "A fight at work."
  { at: "A fight at work", set: "office", cam: [1250, 600, 1.05], tag: "A FIGHT AT WORK", tagColor: "red",
    draw: (S) => who(S, "boss", { color: C.grey, face: "determined", pose: "point" }, 1050, G, 1.1, { anim: "slideL", at: 0.05, d: 0.35 }) + S.put(bubble("!!!", { size: 60, w: 160, h: 100, dy: -120 }), 1180, 560, 1, { anim: "pop", at: "fight" }) +
      BEAN(S, { face: "worried" }, 1450, G, 1, { anim: "none" }) + S.sfx("impact-bass-1", S.t("fight"), 0.3) },
  // 12 · "A rainy commute."
  { at: "A rainy commute", set: "suburb", cam: [1500, 600, 0.9], tag: "A RAINY COMMUTE", tagColor: "slate",
    draw: (S) => S.put(P.busStop(), 1500, G, 1, { anim: "none" }) + BEAN(S, { face: "sad", pose: "down" }, 1440, G, 0.9, { anim: "none" }) +
      S.put(`<g opacity="0.85">${P.rain(2200, 1100, 120)}</g>`, 400, 0, 1, { anim: "fade", at: 0.05, id: "rain" }) + S.js(`tl.fromTo("#${S.id("rain")}-i", { y: -60 }, { y: 0, duration: 0.3, ease: "none", repeat: ${Math.floor(S.dur / 0.3)} }, 0);`) +
      S.put(at(0, 0, 0.9, `<path d="M -200 -40 L -200 -100 Q -196 -120 -170 -124 L -110 -130 L -60 -190 Q -46 -204 -20 -204 L 80 -204 Q 104 -204 120 -186 L 160 -130 L 196 -124 Q 214 -118 214 -96 L 214 -40 Z" fill="${C.red}" ${K}/><circle cx="-120" cy="-36" r="40" fill="${C.ink}"/><circle cx="130" cy="-36" r="40" fill="${C.ink}"/>`), 400, 1010, 1, { anim: "none", id: "car" }) +
      S.js(`tl.fromTo("#${S.id("car")}", { x: -900 }, { x: 2600, duration: 1.6, ease: "none" }, 0.15);`) + S.put(P.splash(), 1400, G + 20, 1.4, { anim: "grow", at: 0.75, d: 0.2 }) + S.sfx("whoosh", 0.5, 0.35) },
  // 13 · "A text you didn't want to read."
  { at: "A text you didn't want", set: "living", cam: [960, 620, 1.1], tag: "A TEXT YOU DIDN'T WANT",
    draw: (S) => BEAN(S, { face: "shocked", pose: "phone", item: phone([""], { w: 140, h: 240 }), itemScale: 0.6 }, 940, 900, 1, { anim: "none" }) +
      S.put(phone(["NEW TEXT", "\"we need", "to talk\""], { size: 30, head: C.red }), 1380, 640, 0.9, { anim: "pop", at: "text" }) + S.sfx("click", S.t("text"), 0.4) },
  // 14 · "And 20 minutes later, you're paying more for headphones."
  { at: "And 20 minutes later", set: "market", cam: [2000, 680, 1.2], tag: "...AND YOU PAY MORE", tagColor: "red",
    draw: (S) => S.put(stampSvg("20 MIN LATER", C.ink, 50, -6), 2080, 1010, 1, { anim: "slam", at: 0.05 }) +
      who(S, "cashier", { color: FOLK.pip, face: "smile" }, 2120, 760, 0.8, { anim: "none" }) +
      BEAN(S, { face: "sad", pose: "hold", item: wallet() }, 1700, G, 1, { anim: "slideL", at: 0.2 }) + S.put(at(0, -520, 0.7, raincloud("", { rain: true })), 1700, G, 1, { anim: "slideL", at: 0.2 }) +
      S.put(P.headphones(), 1980, 720, 0.9, { anim: "drop", at: "headphones" }) + S.put(priceTag("$199", C.red), 2100, 560, 0.9, { anim: "pop", at: "headphones" }) + S.sfx("chime", S.t("headphones") + 0.2, 0.3) },
  // 15 · "And next week, that matters more than ever. Because next week is Black Friday."
  { at: "And next week, that matters", set: "living", cam: [1150, 560, 1.0], tag: "NEXT WEEK...",
    draw: (S) => S.put(P.calendarPage("NOV", "21"), 1300, 420, 0.9, { anim: "pop", id: "cal1" }) + S.js(`tl.to("#${S.id("cal1")}", { opacity: 0, rotationX: 90, duration: 0.25 }, ${S.t("Black Friday") - 0.1});`) +
      S.put(P.calendarPage("NOV", "BLACK", C.ink, "FRIDAY"), 1300, 420, 0.9, { anim: "drop", at: "Black Friday" }) + BEAN(S, { face: "worried", look: 8 }, 940, 900, 1, { anim: "none" }) + S.sfx("riser", Math.max(0, S.t("Black Friday") - 0.6), 0.25, 0.8) },
  // 16 · "Last year, a record 203 million Americans shopped over Thanksgiving weekend."
  { at: "Last year, a record", set: "mall", cam: [1800, 560, 0.78], tag: "A RECORD", tagColor: "red",
    draw: (S) => [0, 1, 2, 3].map((r) => S.put(personRow(9, [C.slate, C.terra, C.olive, C.pink][r], 90), 1800 + (r % 2 ? 300 : -300), G + 40 + r * 60, 1.7, { anim: r % 2 ? "slideR" : "slideL", at: 0.2 + r * 0.25 })).join("") +
      S.put(`<rect x="-420" y="-90" width="840" height="180" rx="16" fill="${C.ink}" ${K}/>` + S.countText(0, -14, 0, 203000000, { at: "203", size: 76, color: C.gold, prefix: "", d: 1.4 }) + txt(0, 58, "SHOPPERS · THANKSGIVING WEEKEND", 28, C.white, { font: "bold" }), 1800, 300, 1, { anim: "pop", at: "record" }) },
  // 17 · "And stores know exactly how to reach the version of you that's had a long, bad week."
  { at: "And stores know exactly", set: "mall", cam: [2550, 600, 0.95], tag: "THEY KNOW", tagColor: "ink",
    draw: (S) => who(S, "boss", { color: C.grey, face: "smug", pose: "hold", item: P.binoculars(), itemScale: 0.9 }, 2450, 760, 0.85, { anim: "rise", at: "stores" }) +
      S.put(bean({ face: "sad" }) + at(0, -520, 0.8, raincloud("", { rain: true })), 2950, G, 0.9, { anim: "slideR", at: "version", d: 0.8 }) +
      S.put(bubble("Bad week?|SALE!", { size: 40, w: 280, h: 140, dy: -140 }), 2700, 560, 1, { anim: "pop", at: "bad week" }) },
];
