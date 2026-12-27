// Library check sheet: every place, plus the cast in costume.   node story/tools/gallery.mjs
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { board } from "./board.mjs";
import { PLACES, ROLES, FOLK, person, P } from "./world.mjs";
import { at, txt, C } from "../../moneybrain/tools/kit.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const wide = [1200, 560, 0.48];
const frames = Object.keys(PLACES).map((k) => ({ place: k === "civic" ? ["civic", "COURT"] : k, cam: wide, label: k, line: `PLACES.${k}()` }));
// cast lineups on a plain wall
const roles = Object.keys(ROLES);
const lineup = (list, y0 = 940) => list.map((r, i) => at(-500 + i * 300, y0, 0.9, person(r, { face: "smile", color: Object.values(FOLK)[i % 6] })) + txt(-500 + i * 300, y0 + 60, r, 40, C.ink, { font: "bold" })).join("");
frames.push({ place: "hall", cam: [1100, 700, 0.5], draw: lineup(roles.slice(0, 9)), label: "people 1", line: roles.slice(0, 9).join(", ") });
frames.push({ place: "hall", cam: [1100, 700, 0.5], draw: lineup(roles.slice(9)), label: "people 2", line: roles.slice(9).join(", ") });
const props = [P.ambulance(), P.tractor(), P.newspaper("THE WORLD", "1913"), P.lotteryTicket(), P.bigCheck(), P.newCar(), P.plate("lobster"), P.bill([["STEAK", "$38"], ["SALAD", "$14"]], "$52"), P.feedPhone(), P.suitcase(), P.forSale(), P.piggyBank()];
frames.push({ place: "living", cam: [1200, 600, 0.48], draw: props.map((p, i) => at(-200 + (i % 6) * 560, 520 + Math.floor(i / 6) * 520, 0.75, p)).join(""), label: "props", line: "ambulance, tractor, newspaper, ticket, check, car, plate, bill, feed phone, suitcase, for sale, piggy bank" });
console.log(await board(frames, join(HERE, "../out/library.jpg"), "PesaBrain story world: places, people, props"));
