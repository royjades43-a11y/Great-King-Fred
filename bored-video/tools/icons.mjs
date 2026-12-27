// Line icons, viewBox 0 0 200 200 (balance: 600x420). Class "s" = ink stroke, "f" = ink fill.
// pathLength="1" lets the "draw" entrance stroke them on.
const P = (d, cls = "s") => `<path class="${cls}" pathLength="1" d="${d}"/>`;

const G = (d, w = 5) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>`;
const FLOOR = G("M-20 137.5 L220 137.5", 7);

const ICONS = {
  question: `${P("M62 66 Q62 24 102 24 Q142 24 142 62 Q142 88 104 102 L104 128", "s alm-s")}<circle class="alm-f" cx="104" cy="166" r="11"/>`,
  halo: `<ellipse class="s a2" pathLength="1" cx="100" cy="100" rx="78" ry="20"/>`,
  crown: `${P("M28 150 L28 70 L68 108 L100 46 L132 108 L172 70 L172 150 Z", "s a2")}`,
  split: `${P("M100 40 L100 160")}${P("M80 100 L20 100 M44 76 L20 100 L44 124", "s acc-s")}${P("M120 100 L180 100 M156 76 L180 100 L156 124", "s acc-s")}`,
  hourglass: `${P("M50 20 L150 20 M50 180 L150 180 M60 20 Q60 80 100 100 Q140 120 140 180 M140 20 Q140 80 100 100 Q60 120 60 180")}`,
  stone: `${P("M20 50 Q20 30 40 30 L160 30 Q180 30 180 50 L180 170 Q180 186 164 186 L36 186 Q20 186 20 170 Z")}`
    + `${P("M100 62 m-14 0 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0 M100 76 L100 124 M100 124 L84 156 M100 124 L116 156 M100 90 L80 112 M100 90 L120 112", "s")}`
    + `${P("M150 36 L138 64 L152 80")}`,
  arrowDown: `${P("M100 20 L100 170 M50 120 L100 172 L150 120")}`,
  checklist: `${P("M36 20 L164 20 Q176 20 176 32 L176 176 Q176 186 164 186 L36 186 Q24 186 24 176 L24 32 Q24 20 36 20 Z")}`
    + `${P("M48 66 L60 78 L82 54", "s acc-s")}${P("M100 66 L150 66")}`
    + `${P("M48 112 L60 124 L82 100", "s acc-s")}${P("M100 112 L150 112")}`
    + `${P("M48 158 L60 170 L82 146", "s acc-s")}${P("M100 158 L150 158")}`,
  wall: `${P("M14 40 L186 40 L186 180 L14 180 Z")}${P("M14 87 L186 87 M14 134 L186 134 M70 40 L70 87 M130 40 L130 87 M44 87 L44 134 M100 87 L100 134 M156 87 L156 134 M70 134 L70 180 M130 134 L130 180")}`,
  heartbeat: `${P("M10 110 L60 110 L76 70 L96 160 L116 40 L134 130 L146 110 L190 110", "s alm-s")}`,
  calm: `${P("M10 110 L60 110 Q80 96 100 110 Q120 124 140 110 L190 110", "s acc-s")}`,
  bolt: `${P("M118 14 L52 112 L100 112 L82 186 L150 82 L102 82 Z", "s alm-s")}`,
  wave: `${P("M10 120 Q35 90 60 120 Q85 150 110 120 Q135 90 160 120 Q178 140 190 128")}${P("M10 160 Q35 130 60 160 Q85 190 110 160 Q135 130 160 160 Q178 180 190 168")}${P("M10 80 Q35 50 60 80 Q85 110 110 80 Q135 50 160 80 Q178 100 190 88")}`,
  house: `${P("M24 96 L100 30 L176 96 M44 80 L44 178 L156 178 L156 80")}`,
  shield: `${P("M100 18 L168 44 Q170 124 100 184 Q30 124 32 44 Z", "s acc-s")}${P("M70 100 L92 122 L134 78", "s acc-s")}`,
  alarm: `${P("M100 30 Q150 30 150 96 L150 136 L168 156 L32 156 L50 136 L50 96 Q50 30 100 30 Z", "s alm-s")}${P("M84 172 Q100 188 116 172", "s alm-s")}${P("M24 46 L10 34 M176 46 L190 34 M16 92 L2 92 M184 92 L198 92", "s alm-s")}`,
  pause: `<rect class="f" style="fill:var(--accent)" x="52" y="36" width="34" height="128" rx="10"/><rect class="f" style="fill:var(--accent)" x="114" y="36" width="34" height="128" rx="10"/>`,
  thumbsUp: `${P("M56 92 L56 180 L22 180 L22 92 Z", "s acc-s")}${P("M56 92 L92 30 Q112 30 110 56 L104 84 L164 84 Q184 86 178 108 L164 164 Q158 180 140 180 L56 180", "s acc-s")}`,
  loop: `${P("M150 70 A60 60 0 1 0 160 120", "s alm-s")}${P("M128 64 L152 70 L150 44", "s alm-s")}`,
  breath: `${P("M20 70 L120 70 Q150 70 150 46 Q150 26 130 26 Q112 26 112 44")}${P("M20 110 L160 110 Q186 110 186 136 Q186 160 162 160 Q140 160 140 140")}${P("M20 150 L90 150")}`,
  door: `${P("M50 20 L150 20 L150 186 L50 186 Z")}${P("M126 104 L126 112")}`,
  scribble: `${P("M20 100 Q40 40 60 100 Q80 160 100 100 Q120 40 140 100 Q160 160 180 100", "s alm-s")}${P("M30 60 L60 30 M170 60 L140 30 M100 30 L100 10", "s alm-s")}`,
  check: `${P("M30 104 L80 154 L172 50", "s acc-s")}`,
  cross: `${P("M40 40 L160 160 M160 40 L40 160", "s alm-s")}`,
  quiet: `${P("M100 20 Q160 20 160 80 Q160 140 100 140 L70 140 L40 176 L48 136 Q40 126 40 80 Q40 20 100 20 Z")}${P("M76 80 L124 80")}`,
  brain: `${P("M100 40 Q70 18 50 44 Q22 50 28 84 Q12 108 34 130 Q36 162 70 162 Q88 182 100 160 Q112 182 130 162 Q164 162 166 130 Q188 108 172 84 Q178 50 150 44 Q130 18 100 40 Z")}${P("M100 40 L100 160 M60 80 Q80 90 70 110 M140 80 Q120 90 130 110")}`,
  needle: `${P("M60 150 L132 78 L152 98 L80 170 Z")}${P("M132 78 L150 60 Q160 50 170 60 Q180 70 170 80 L152 98")}${P("M60 150 L36 174", "s alm-s")}${P("M88 122 L108 142 M104 106 L124 126")}`,
  contract: `${P("M46 20 L134 20 L164 50 L164 184 L46 184 Z")}${P("M134 20 L134 50 L164 50")}${P("M70 70 L140 70 M70 96 L140 96 M70 122 L120 122")}${P("M70 160 Q84 140 96 158 Q106 172 120 150 L144 150", "s alm-s")}`,
  briefcase: `${P("M24 70 L176 70 L176 172 L24 172 Z")}${P("M74 70 L74 46 L126 46 L126 70")}${P("M24 112 L176 112")}`,
  rings: `${P("M84 120 m-46 0 a46 46 0 1 0 92 0 a46 46 0 1 0 -92 0")}${P("M126 96 m-46 0 a46 46 0 1 0 92 0 a46 46 0 1 0 -92 0", "s alm-s")}`,
  lock: `${P("M44 92 L156 92 L156 182 L44 182 Z")}${P("M66 92 L66 62 Q66 24 100 24 Q134 24 134 62 L134 92")}${P("M100 126 L100 150")}`,
  ink: `<path class="alm-f" d="M100 22 Q150 92 150 126 Q150 176 100 176 Q50 176 50 126 Q50 92 100 22 Z"/>`,
  heart: `<path class="f" d="M100 176 C40 130 16 100 16 66 C16 38 38 20 62 20 C80 20 94 30 100 46 C106 30 120 20 138 20 C162 20 184 38 184 66 C184 100 160 130 100 176 Z"/>`,
  bubble: `<svg viewBox="0 0 280 200" preserveAspectRatio="none"><path class="s card-f" pathLength="1" d="M40 14 L240 14 Q266 14 266 40 L266 130 Q266 156 240 156 L110 156 L66 190 L74 156 L40 156 Q14 156 14 130 L14 40 Q14 14 40 14 Z"/></svg>`,
  tv: `${P("M24 50 L176 50 Q186 50 186 60 L186 146 Q186 156 176 156 L24 156 Q14 156 14 146 L14 60 Q14 50 24 50 Z")}${P("M70 14 L100 46 L130 14")}${P("M60 156 L48 184 M140 156 L152 184")}`,
  tvReplay: `${P("M24 50 L176 50 Q186 50 186 60 L186 146 Q186 156 176 156 L24 156 Q14 156 14 146 L14 60 Q14 50 24 50 Z")}${P("M70 14 L100 46 L130 14")}${P("M60 156 L48 184 M140 156 L152 184")}${P("M128 84 A30 30 0 1 0 130 120", "s alm-s")}${P("M110 80 L130 84 L128 64", "s alm-s")}`,
  tvOff: `${P("M24 50 L176 50 Q186 50 186 60 L186 146 Q186 156 176 156 L24 156 Q14 156 14 146 L14 60 Q14 50 24 50 Z")}${P("M70 14 L100 46 L130 14")}${P("M60 156 L48 184 M140 156 L152 184")}${P("M72 76 L128 130 M128 76 L72 130", "s alm-s")}`,
  couch: `${P("M30 104 L30 78 Q30 64 44 64 L156 64 Q170 64 170 78 L170 104")}${P("M14 112 Q14 96 28 96 Q42 96 42 112 L42 128 L158 128 L158 112 Q158 96 172 96 Q186 96 186 112 L186 160 L14 160 Z")}${P("M30 160 L30 178 M170 160 L170 178")}`,
  camera: `${P("M24 92 L130 92 L130 162 L24 162 Z")}${P("M56 62 m-26 0 a26 26 0 1 0 52 0 a26 26 0 1 0 -52 0")}${P("M108 62 m-22 0 a22 22 0 1 0 44 0 a22 22 0 1 0 -44 0")}${P("M130 112 L178 92 L178 162 L130 142", "s acc-s")}`,
  reel: `${P("M100 100 m-80 0 a80 80 0 1 0 160 0 a80 80 0 1 0 -160 0")}${P("M100 100 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0", "s acc-s")}${P("M100 52 m-18 0 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0 M100 148 m-18 0 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0 M52 100 m-18 0 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0 M148 100 m-18 0 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0")}`,
  baby: `${P("M100 62 m-34 0 a34 34 0 1 0 68 0 a34 34 0 1 0 -68 0")}${P("M86 62 L88 62 M112 62 L114 62")}${P("M88 76 Q100 86 112 76")}${P("M54 116 Q100 92 146 116 L134 184 L66 184 Z", "s acc-s")}${P("M66 140 L134 140", "s acc-s")}`,
  mountain: `${P("M8 172 L72 64 L106 118 L138 76 L192 172 Z")}${P("M56 92 L72 64 L88 92 L78 86 L66 94 Z")}`,
  bell: `${P("M100 24 L100 40")}${P("M68 40 L132 40 L152 150 L48 150 Z")}${P("M100 150 L100 170")}<circle class="f" cx="100" cy="176" r="10"/>${P("M26 70 Q14 100 26 130 M174 70 Q186 100 174 130", "s alm-s")}`,
  leech: `${P("M24 128 Q44 84 86 104 Q126 124 156 92 Q182 76 180 110 Q176 144 132 144 Q92 144 62 156 Q24 168 24 128 Z")}<circle class="f" cx="160" cy="104" r="6"/>`,
  bottle: `${P("M84 20 L116 20 L116 52 Q150 68 150 102 L150 170 Q150 184 136 184 L64 184 Q50 184 50 170 L50 102 Q50 68 84 52 Z")}${P("M64 116 L136 116 L136 156 L64 156 Z", "s acc-s")}`,
  ticket: `${P("M16 62 L184 62 L184 88 Q166 100 184 112 L184 138 L16 138 L16 112 Q34 100 16 88 Z")}${P("M132 70 L132 82 M132 94 L132 106 M132 118 L132 130", "s acc-s")}`,
  note: `${P("M78 152 m-24 0 a24 18 0 1 0 48 0 a24 18 0 1 0 -48 0")}${P("M102 152 L102 42 L164 28 L164 128")}${P("M140 128 m-24 0 a24 18 0 1 0 48 0 a24 18 0 1 0 -48 0")}${P("M102 70 L164 56", "s acc-s")}`,
  money: `${P("M14 64 L186 64 L186 150 L14 150 Z")}${P("M24 160 L196 160 M34 172 L196 172", "s")}${P("M118 86 Q100 76 86 86 Q76 98 100 107 Q124 115 114 128 Q100 138 80 128 M100 72 L100 142", "s acc-s")}`,
  coffee: `${P("M40 72 L150 72 L140 172 Q138 182 128 182 L62 182 Q52 182 50 172 Z")}${P("M148 92 Q182 92 178 122 Q174 146 144 142")}${P("M78 54 Q66 38 78 22 M110 54 Q98 38 110 22", "s acc-s")}`,
  jar: `${P("M62 30 L138 30 L138 58 L62 58 Z", "s acc-s")}${P("M56 58 L144 58 Q166 58 166 86 L166 168 Q166 184 150 184 L50 184 Q34 184 34 168 L34 86 Q34 58 56 58 Z")}${P("M58 104 L142 104 L142 148 L58 148 Z", "s acc-s")}`,
  grid: `${P("M20 30 L70 30 L70 70 L20 70 Z M80 30 L130 30 L130 70 L80 70 Z M140 30 L190 30 L190 70 L140 70 Z M20 82 L70 82 L70 122 L20 122 Z M80 82 L130 82 L130 122 L80 122 Z M140 82 L190 82 L190 122 L140 122 Z M20 134 L70 134 L70 174 L20 174 Z M80 134 L130 134 L130 174 L80 174 Z M140 134 L190 134 L190 174 L140 174 Z")}`,
  calendar: `${P("M24 42 L176 42 L176 182 L24 182 Z")}${P("M24 78 L176 78 M62 24 L62 56 M138 24 L138 56")}${P("M50 110 L70 110 M90 110 L110 110 M130 110 L150 110 M50 146 L70 146 M90 146 L110 146", "s acc-s")}`,
  globe: `${P("M100 100 m-80 0 a80 80 0 1 0 160 0 a80 80 0 1 0 -160 0")}${P("M100 20 Q50 100 100 180 Q150 100 100 20")}${P("M24 74 L176 74 M24 126 L176 126")}`,
  news: `${P("M20 40 L156 40 L156 168 Q156 182 170 182 L36 182 Q20 182 20 166 Z")}${P("M156 78 L182 78 L182 168 Q182 182 170 182")}${P("M42 66 L134 66", "s alm-s")}${P("M42 98 L134 98 M42 128 L134 128 M42 156 L106 156")}`,
  mirror: `${P("M40 98 A60 78 0 1 0 160 98 A60 78 0 1 0 40 98")}${P("M70 64 Q80 48 98 42", "s acc-s")}${P("M100 176 L100 194 M68 196 L132 196")}`,
  book: `${P("M100 52 Q60 32 18 46 L18 168 Q60 154 100 174 Q140 154 182 168 L182 46 Q140 32 100 52 Z")}${P("M100 52 L100 174")}${P("M40 80 L80 86 M40 108 L80 114 M120 86 L160 80 M120 114 L160 108", "s acc-s")}`,
  moon: `${P("M128 26 A78 78 0 1 0 174 142 A62 62 0 1 1 128 26 Z")}${P("M150 50 L150 66 M142 58 L158 58", "s acc-s")}`,
  puzzle: `${P("M40 62 L80 62 Q78 34 100 34 Q122 34 120 62 L160 62 L160 100 Q188 98 188 120 Q188 142 160 140 L160 180 L40 180 L40 140 Q66 142 66 120 Q66 98 40 100 Z")}`,
  paw: `<ellipse class="f" cx="100" cy="132" rx="44" ry="38"/><circle class="f" cx="48" cy="82" r="17"/><circle class="f" cx="80" cy="52" r="17"/><circle class="f" cx="120" cy="52" r="17"/><circle class="f" cx="152" cy="82" r="17"/>`,
  paper: `${P("M64 20 L150 20 L176 46 L176 168 L64 168 Z")}${P("M150 20 L150 46 L176 46")}${P("M44 40 L44 184 L156 184", "s")}${P("M24 60 L24 198 L136 198", "s")}${P("M88 76 L152 76 M88 104 L152 104 M88 132 L132 132", "s acc-s")}`,
  flask: `${P("M78 20 L122 20 M88 20 L88 82 L38 168 Q32 184 50 184 L150 184 Q168 184 162 168 L112 82 L112 20")}${P("M58 140 L142 140", "s acc-s")}<circle class="alm-f" cx="96" cy="160" r="8"/><circle class="alm-f" cx="120" cy="154" r="6"/>`,
  people: `${P("M60 70 m-22 0 a22 22 0 1 0 44 0 a22 22 0 1 0 -44 0 M140 70 m-22 0 a22 22 0 1 0 44 0 a22 22 0 1 0 -44 0")}${P("M22 176 Q22 112 60 112 Q98 112 98 176 M102 176 Q102 112 140 112 Q178 112 178 176")}`,
  train: `${P("M14 40 L186 40 Q196 40 196 52 L196 150 Q196 162 184 162 L16 162 Q4 162 4 150 L4 52 Q4 40 14 40 Z")}${P("M22 62 L62 62 L62 102 L22 102 Z M80 62 L120 62 L120 102 L80 102 Z M138 62 L178 62 L178 102 L138 102 Z")}${P("M4 124 L196 124", "s acc-s")}${P("M40 162 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0 M160 162 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0")}${P("M0 186 L200 186")}`,
  phone: `${P("M64 20 L136 20 Q148 20 148 32 L148 168 Q148 180 136 180 L64 180 Q52 180 52 168 L52 32 Q52 20 64 20 Z")}${P("M64 44 L136 44 L136 150 L64 150 Z", "s acc-s")}<circle class="f" cx="100" cy="165" r="6"/>`,
  palm: `${P("M96 186 Q90 130 104 72")}${P("M104 72 Q70 50 30 70 M104 72 Q92 34 60 22 M104 72 Q122 36 156 30 M104 72 Q150 60 176 88", "s acc-s")}${P("M20 186 Q100 162 180 186")}`,
  notebook: `${P("M44 20 L156 20 L156 184 L44 184 Z")}${P("M44 20 L44 184 M60 20 L60 184")}${P("M76 60 L140 60 M76 90 L140 90 M76 120 L124 120", "s acc-s")}`,
  mic: `${P("M76 30 Q76 14 100 14 Q124 14 124 30 L124 100 Q124 118 100 118 Q76 118 76 100 Z")}${P("M52 92 Q52 142 100 142 Q148 142 148 92 M100 142 L100 180 M70 182 L130 182")}<circle class="alm-f" cx="100" cy="56" r="8"/>`,
  shirt: `${P("M70 24 L40 34 L10 70 L38 92 L52 78 L52 184 L148 184 L148 78 L162 92 L190 70 L160 34 L130 24 Q100 52 70 24 Z")}<circle class="alm-f" cx="100" cy="118" r="30"/>`,
  network: `${P("M100 100 L40 50 M100 100 L160 46 M100 100 L170 140 M100 100 L44 156 M100 100 L100 180", "s")}${P("M100 100 m-18 0 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0", "s acc-s")}${P("M40 50 m-14 0 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0 M160 46 m-14 0 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0 M170 140 m-14 0 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0 M44 156 m-14 0 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0 M100 180 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0")}`,
  sun: `${P("M100 100 m-38 0 a38 38 0 1 0 76 0 a38 38 0 1 0 -76 0", "s acc-s")}${P("M100 18 L100 40 M100 160 L100 182 M18 100 L40 100 M160 100 L182 100 M42 42 L58 58 M142 142 L158 158 M158 42 L142 58 M58 142 L42 158")}`,
  chat: `${P("M20 30 L120 30 Q134 30 134 44 L134 96 Q134 110 120 110 L60 110 L36 132 L40 110 L34 110 Q20 110 20 96 L20 44 Q20 30 34 30 Z")}${P("M80 128 L80 120 Q80 106 94 106 L166 106 Q180 106 180 120 L180 160 Q180 174 166 174 L160 174 L164 194 L140 174 L94 174 Q80 174 80 160 Z", "s acc-s")}`,
  opera: `${P("M10 160 L190 160")}${P("M30 160 Q40 90 92 70 Q74 110 78 160")}${P("M70 160 Q84 70 140 40 Q118 100 124 160", "s acc-s")}${P("M118 160 Q132 96 178 82 Q160 120 166 160")}${P("M4 180 Q50 170 100 180 Q150 190 196 180")}`,
  clock: `${P("M100 100 m-80 0 a80 80 0 1 0 160 0 a80 80 0 1 0 -160 0")}${P("M100 100 L100 50", "s")}${P("M100 100 L140 120", "s alm-s")}<circle class="f" cx="100" cy="100" r="8"/>`,
  stopwatch: `${P("M100 116 m-68 0 a68 68 0 1 0 136 0 a68 68 0 1 0 -136 0")}${P("M84 24 L116 24 M100 24 L100 48 M152 52 L166 38")}${P("M100 116 L100 74", "s alm-s")}<circle class="f" cx="100" cy="116" r="7"/>`,
  table: `${P("M14 96 L186 96")}${P("M40 96 L28 182 M160 96 L172 182")}${P("M76 96 L76 70 Q76 60 86 60 L114 60 Q124 60 124 70 L124 96", "s acc-s")}${P("M30 76 Q30 46 50 46 M150 50 L150 96 M140 50 L140 66 Q140 74 150 74 Q160 74 160 66 L160 50")}`,
  keys: `${P("M64 70 m-40 0 a40 40 0 1 0 80 0 a40 40 0 1 0 -80 0")}${P("M64 70 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0", "s acc-s")}${P("M94 98 L176 180 M150 154 L132 172 M166 170 L150 186")}`,
  laptop: `${P("M36 40 L164 40 Q172 40 172 48 L172 136 L28 136 L28 48 Q28 40 36 40 Z")}${P("M46 58 L154 58 L154 120 L46 120 Z", "s acc-s")}${P("M8 146 L192 146 Q192 162 176 162 L24 162 Q8 162 8 146 Z")}`,
  plane: `${P("M18 112 L84 102 L130 32 L150 32 L124 100 L170 94 L184 72 L196 72 L188 112 L196 152 L184 152 L170 130 L124 124 L150 192 L130 192 L84 122 L18 112 Z")}`,
  tunnel: `${P("M10 180 L10 100 Q10 30 100 30 Q190 30 190 100 L190 180")}${P("M50 180 L50 110 Q50 70 100 70 Q150 70 150 110 L150 180", "s acc-s")}${P("M100 180 L100 160 M100 140 L100 120")}`,
  medal: `${P("M60 14 L84 76 M140 14 L116 76", "s acc-s")}${P("M100 130 m-50 0 a50 50 0 1 0 100 0 a50 50 0 1 0 -100 0")}${P("M100 104 L108 122 L128 124 L113 137 L118 156 L100 146 L82 156 L87 137 L72 124 L92 122 Z", "s alm-s")}`,
  gift: `${P("M30 92 L170 92 L170 182 L30 182 Z")}${P("M20 64 L180 64 L180 92 L20 92 Z")}${P("M100 64 L100 182", "s acc-s")}${P("M100 64 Q66 26 56 48 Q52 66 100 64 Q148 66 144 48 Q134 26 100 64", "s acc-s")}`,
  letter: `${P("M20 50 L180 50 L180 160 L20 160 Z")}${P("M20 50 L100 112 L180 50")}<path class="alm-f" d="M100 150 C78 134 80 116 92 116 Q98 116 100 124 Q102 116 108 116 C120 116 122 134 100 150 Z"/>`,
  cookie: `${P("M100 100 m-78 0 a78 78 0 1 0 156 0 a78 78 0 1 0 -156 0")}<circle class="f" cx="72" cy="78" r="9"/><circle class="f" cx="122" cy="66" r="8"/><circle class="f" cx="130" cy="118" r="9"/><circle class="f" cx="84" cy="130" r="8"/><circle class="f" cx="104" cy="100" r="6"/>`,
  cigarette: `${P("M14 112 L186 112 L186 140 L14 140 Z")}${P("M142 112 L142 140", "s acc-s")}${P("M30 96 Q18 76 34 58 Q50 42 36 20")}`,
  circles: `${P("M100 100 m-86 0 a86 86 0 1 0 172 0 a86 86 0 1 0 -172 0")}${P("M100 100 m-58 0 a58 58 0 1 0 116 0 a58 58 0 1 0 -116 0")}${P("M100 100 m-30 0 a30 30 0 1 0 60 0 a30 30 0 1 0 -60 0", "s acc-s")}`,
  map: `${P("M20 40 L74 22 L126 40 L180 22 L180 160 L126 178 L74 160 L20 178 Z")}${P("M74 22 L74 160 M126 40 L126 178")}${P("M44 120 Q70 80 100 110 Q128 136 156 70", "s acc-s")}<circle class="alm-f" cx="156" cy="70" r="9"/>`,
  pen: `${P("M150 24 L176 50 L76 150 L42 160 L52 126 Z")}${P("M136 38 L162 64")}${P("M52 126 L76 150", "s acc-s")}`,
  bridge: `${P("M0 92 L22 92 L34 168 L0 168", "s mid")}${P("M200 92 L178 92 L166 168 L200 168", "s mid")}${P("M22 92 Q100 118 178 92", "s mid")}${P("M22 70 Q100 100 178 70", "s thin")}${P("M22 92 L22 64 M178 92 L178 64", "s mid")}${P("M38 77 L38 97 M54 83 L54 102 M70 87 L70 106 M86 90 L86 108 M100 91 L100 109 M114 90 L114 108 M130 87 L130 106 M146 83 L146 102 M162 77 L162 97", "s thin")}${P("M40 156 Q52 150 64 156 T88 156 T112 156 T136 156 T160 156", "s thin acc-s")}`,
  bridgeLow: `${P("M10 120 L190 120", "s mid")}${P("M30 120 L30 150 M170 120 L170 150 M100 120 L100 150", "s mid")}${P("M10 106 L190 106", "s thin")}${P("M40 106 L40 120 M70 106 L70 120 M100 106 L100 120 M130 106 L130 120 M160 106 L160 120", "s thin")}${P("M20 162 Q40 156 60 162 T100 162 T140 162 T180 162", "s thin acc-s")}`,
  dog: `${P("M48 104 Q50 80 76 80 L130 80 Q150 80 152 100 L152 122 Q150 136 132 136 L72 136 Q50 136 48 120 Z")}${P("M140 82 Q138 52 160 48 Q182 46 186 66 Q188 84 168 88 L150 88")}${P("M160 52 Q154 34 146 50", "s acc-s")}<circle class="f" cx="168" cy="64" r="5"/>${P("M48 100 Q30 92 26 74")}${P("M68 136 L64 166 M88 136 L88 166 M120 136 L120 166 M140 136 L144 166")}`,
  thought: `<path class="s card-f" pathLength="1" d="M40 112 Q14 108 18 84 Q14 58 44 56 Q50 28 86 32 Q110 14 136 32 Q170 28 174 58 Q196 70 184 96 Q190 124 160 124 Q148 144 116 134 Q90 148 70 130 Q42 136 40 112 Z"/>${P("M52 152 m-9 0 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 M34 176 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0")}`,
  scrap: `<path class="s card-f" pathLength="1" d="M40 50 L64 42 L86 52 L110 40 L134 50 L160 44 L160 160 L40 160 Z"/>${P("M58 84 L142 84 M58 108 L124 108", "s")}${P("M58 134 L82 134 M92 134 L116 134 M126 134 L140 134", "s acc-s")}`,
  cloud: `${P("M44 128 Q18 126 22 100 Q20 74 50 74 Q58 44 92 48 Q118 30 142 52 Q178 50 178 84 Q196 98 182 118 Q176 130 156 128 Z")}`,
  rain: `${P("M44 108 Q18 106 22 80 Q20 54 50 54 Q58 24 92 28 Q118 10 142 32 Q178 30 178 64 Q196 78 182 98 Q176 110 156 108 Z")}${P("M60 132 L52 156 M100 132 L92 156 M140 132 L132 156 M80 164 L74 182 M120 164 L114 182", "s acc-s")}`,
  snow: `${P("M100 24 L100 176 M34 62 L166 138 M34 138 L166 62")}${P("M100 24 L86 40 M100 24 L114 40 M100 176 L86 160 M100 176 L114 160", "s acc-s")}`,
  plate: `${P("M100 100 m-62 0 a62 62 0 1 0 124 0 a62 62 0 1 0 -124 0")}${P("M100 100 m-36 0 a36 36 0 1 0 72 0 a36 36 0 1 0 -72 0", "s")}${P("M18 40 L18 80 M10 40 L10 62 Q10 72 18 74 Q26 72 26 62 L26 40 M18 80 L18 170 M182 40 Q168 70 182 100 L182 170", "s")}`,
  glow: `<circle class="alm-f" cx="100" cy="100" r="34" opacity="0.9"/>${P("M100 100 m-56 0 a56 56 0 1 0 112 0 a56 56 0 1 0 -112 0", "s acc-s")}`,
  bird: `${P("M36 112 Q42 78 92 80 Q98 50 128 50 Q154 50 154 78 Q154 100 140 112 Q122 150 80 150 Q46 150 36 112 Z")}${P("M154 68 L184 80 L152 90 Z", "s acc-s")}${P("M38 110 L10 92 M38 116 L12 124")}<path class="alm-f" d="M58 108 Q90 92 120 112 Q94 136 58 108 Z"/><circle class="f" cx="136" cy="70" r="7"/>${P("M84 150 L78 180 M106 148 L110 180")}`,
  bed: `${P("M14 70 L14 172 M186 120 L186 172")}${P("M14 120 L186 120 M14 150 L186 150")}${P("M26 102 Q26 88 40 88 L72 88 Q86 88 86 102 Q86 116 72 116 L40 116 Q26 116 26 102 Z")}${P("M96 120 Q96 100 116 100 L186 100 L186 120", "s acc-s")}`,
  film: `${P("M6 54 L194 54 L194 146 L6 146 Z")}${P("M6 70 L194 70 M6 130 L194 130", "s thin")}${P("M70 70 L70 130 M130 70 L130 130", "s thin")}${P("M18 58 L28 58 M48 58 L58 58 M78 58 L88 58 M108 58 L118 58 M138 58 L148 58 M168 58 L178 58 M18 140 L28 140 M48 140 L58 140 M78 140 L88 140 M108 140 L118 140 M138 140 L148 140 M168 140 L178 140", "s thin")}`,
  scissors: `${P("M62 150 m-24 0 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 M138 150 m-24 0 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0")}${P("M78 132 L152 22 M122 132 L48 22", "s acc-s")}`,
  car: `${P("M18 132 L18 106 Q18 96 30 94 L56 90 L80 62 Q86 56 96 56 L136 56 Q146 56 152 64 L172 92 Q184 96 184 108 L184 132 Z")}${P("M88 70 L82 90 L118 90 L118 70 Z M130 70 L130 90 L160 90 L148 70 Z", "s acc-s")}${P("M58 136 m-18 0 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0 M146 136 m-18 0 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0")}`,
  eye: `${P("M14 100 Q100 24 186 100 Q100 176 14 100 Z")}${P("M100 100 m-30 0 a30 30 0 1 0 60 0 a30 30 0 1 0 -60 0", "s acc-s")}<circle class="f" cx="100" cy="100" r="11"/>`,
  mute: `${P("M28 78 L64 78 L110 38 L110 162 L64 122 L28 122 Z")}${P("M140 72 L188 128 M188 72 L140 128", "s alm-s")}`,
  box: `${P("M30 76 L170 76 L170 182 L30 182 Z")}${P("M30 76 L56 44 L144 44 L170 76")}${P("M80 76 L120 76 M100 76 L100 118", "s acc-s")}`,
  bandage: `${P("M44 148 L148 44 Q166 28 182 44 Q196 60 180 76 L76 180 Q58 196 44 182 Q28 166 44 148 Z")}${P("M86 98 L102 114 L114 102 L98 86 Z", "s acc-s")}`,
  chair: `${P("M62 18 L62 186 M62 110 L148 110 L148 186")}${P("M62 50 L84 50 M62 80 L84 80", "s thin")}`,
  bench: `${P("M8 112 L192 112 M8 84 L192 84")}${P("M28 112 L28 172 M172 112 L172 172 M28 84 L28 112 M172 84 L172 112")}${P("M8 60 L192 60", "s thin")}`,
  signpost: `${P("M100 24 L100 188 M70 188 L130 188")}${P("M100 44 L168 44 L188 62 L168 80 L100 80", "s acc-s")}${P("M100 100 L32 100 L12 118 L32 136 L100 136")}`,
  scanner: `${P("M100 96 m-80 0 a80 80 0 1 0 160 0 a80 80 0 1 0 -160 0")}${P("M100 96 m-48 0 a48 48 0 1 0 96 0 a48 48 0 1 0 -96 0", "s acc-s")}${P("M24 186 L176 186 M62 168 L62 186 M138 168 L138 186")}`,
  probe: `${P("M26 172 L112 86")}${P("M112 86 L142 56", "s alm-s")}${P("M156 30 Q168 42 156 54 M176 48 Q188 60 176 72", "s alm-s")}`,
  broken: `<path class="alm-f" d="M100 176 C40 130 16 100 16 66 C16 38 38 20 62 20 C80 20 94 30 100 46 C106 30 120 20 138 20 C162 20 184 38 184 66 C184 100 160 130 100 176 Z"/><path class="s" style="stroke:var(--paper)" d="M100 48 L86 84 L112 106 L92 146"/>`,
  window: `${P("M24 16 L176 16 L176 184 L24 184 Z")}${P("M100 16 L100 184 M24 100 L176 100")}${P("M10 192 L190 192")}`,
  copier: `${P("M26 84 L174 84 L174 178 L26 178 Z")}${P("M18 66 L182 66 L182 84 L18 84 Z")}${P("M62 66 L62 26 L138 26 L138 66", "s acc-s")}${P("M48 120 L152 120 M48 146 L110 146")}<circle class="alm-f" cx="148" cy="148" r="8"/>`,
  chef: `${P("M62 122 Q22 112 32 76 Q40 50 68 58 Q78 22 108 28 Q138 20 146 58 Q176 50 172 88 Q168 116 138 122 Z")}${P("M62 122 L62 164 L138 164 L138 122")}${P("M62 144 L138 144", "s acc-s")}`,
  frame: `${P("M26 34 L174 34 L174 172 L26 172 Z")}${P("M46 54 L154 54 L154 152 L46 152 Z")}${P("M50 148 L84 104 L108 130 L126 110 L150 148", "s acc-s")}<circle class="alm-f" cx="78" cy="78" r="9"/>`,
  choc: `<path class="f" d="M44 44 L156 44 L156 168 L44 168 Z"/><path class="s" style="stroke:var(--paper);stroke-width:6" d="M50 85 L150 85 M50 126 L150 126 M100 50 L100 162"/>`,
  granola: `${P("M38 70 L162 70 Q176 70 176 84 L176 116 Q176 130 162 130 L38 130 Q24 130 24 116 L24 84 Q24 70 38 70 Z")}${P("M58 92 L66 98 M88 110 L98 104 M118 90 L126 98 M146 110 L154 102 M72 116 L80 112 M132 118 L140 114", "s acc-s")}`,
  clipboard: `${P("M44 36 L156 36 L156 186 L44 186 Z")}${P("M76 22 L124 22 L124 50 L76 50 Z")}${P("M66 88 L134 88 M66 118 L134 118 M66 148 L110 148", "s acc-s")}`,
  partyhat: `${P("M100 28 L150 170 L50 170 Z")}${P("M76 100 L124 100 M62 136 L138 136", "s acc-s")}<circle class="alm-f" cx="100" cy="24" r="12"/>`,
  doorway: `${P("M40 16 L160 16 L160 188 M40 16 L40 188")}${P("M8 188 L192 188")}${P("M40 16 L86 34 L86 172 L40 188 Z")}${P("M74 98 L74 110", "s acc-s")}${P("M104 60 L140 60 M104 84 L132 84", "s thin")}`,
  hand: `${P("M62 112 L62 150 Q62 190 106 190 Q150 190 152 150 L152 108")}${P("M72 112 L72 46 M97 106 L97 30 M122 106 L122 36 M147 112 L147 60")}${P("M62 132 L34 98")}${P("M84 160 Q106 172 130 160", "s acc-s")}`,
  bear: `<circle class="card-f" cx="58" cy="52" r="22"/><circle class="card-f" cx="142" cy="52" r="22"/>${P("M58 52 m-22 0 a22 22 0 1 0 44 0 a22 22 0 1 0 -44 0 M142 52 m-22 0 a22 22 0 1 0 44 0 a22 22 0 1 0 -44 0")}<circle class="card-f" cx="100" cy="106" r="70"/>${P("M100 106 m-70 0 a70 70 0 1 0 140 0 a70 70 0 1 0 -140 0")}<ellipse class="card-f" cx="100" cy="134" rx="34" ry="26"/>${P("M100 134 m-34 0 a34 26 0 1 0 68 0 a34 26 0 1 0 -68 0", "s thin")}<circle class="f" cx="76" cy="96" r="8"/><circle class="f" cx="124" cy="96" r="8"/><ellipse class="f" cx="100" cy="124" rx="12" ry="9"/>${P("M100 133 L100 142 M88 148 Q100 156 112 148", "s mid")}`,
  nosign: `${P("M100 100 m-78 0 a78 78 0 1 0 156 0 a78 78 0 1 0 -156 0", "s alm-s")}${P("M45 45 L155 155", "s alm-s")}`,
  bulb: `${P("M100 24 C56 24 40 62 50 94 C58 118 74 126 76 150 L124 150 C126 126 142 118 150 94 C160 62 144 24 100 24 Z")}${P("M80 164 L120 164 M86 180 L114 180")}${P("M86 112 L100 90 L114 112", "s acc-s")}${P("M24 40 L10 30 M176 40 L190 30 M16 96 L0 96 M184 96 L200 96", "s acc-s")}`,
  bgPlayroom: `<path d="M-20 137.5 L220 137.5" fill="none" stroke="currentColor" stroke-width="7" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 70 L52 70 L52 106 L18 106 Z M35 70 L35 106 M18 88 L52 88" fill="none" stroke="currentColor" stroke-width="6" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="M100 134 m-46 0 a46 6 0 1 0 92 0 a46 6 0 1 0 -92 0" fill="currentColor" opacity="0.12"/><path d="M100 134 m-46 0 a46 6 0 1 0 92 0 a46 6 0 1 0 -92 0" fill="none" stroke="currentColor" stroke-width="4" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="M160 96 L194 96 M160 116 L194 116 M162 96 L162 137.5 M192 96 L192 137.5" fill="none" stroke="currentColor" stroke-width="5" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="M166 90 L172 90 L172 96 L166 96 Z M176 88 L184 88 L184 96 L176 96 Z M168 110 L176 110 L176 116 L168 116 Z" fill="none" stroke="currentColor" stroke-width="4" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="M70 74 L86 74 L86 86 L70 86 Z" fill="none" stroke="currentColor" stroke-width="4" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>`,
  bgKitchen: `<path d="M-20 137.5 L220 137.5" fill="none" stroke="currentColor" stroke-width="7" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 70 L56 70 L56 102 L22 102 Z M39 70 L39 102 M22 86 L56 86" fill="none" stroke="currentColor" stroke-width="6" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><circle cx="48" cy="77" r="3.2" fill="currentColor" opacity="0.5"/><path d="M118 110 L204 110 M122 110 L122 137.5 M150 110 L150 137.5 M178 110 L178 137.5 M200 110 L200 137.5 M134 122 L138 122 M162 122 L166 122 M188 122 L192 122" fill="none" stroke="currentColor" stroke-width="5" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="M126 66 L198 66 L198 86 L126 86 Z M150 66 L150 86 M174 66 L174 86" fill="none" stroke="currentColor" stroke-width="5" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="M90 40 L90 62 M82 66 L98 66 L94 62 L86 62 Z" fill="none" stroke="currentColor" stroke-width="5" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="M136 110 L136 102 L144 102 L144 110 M140 102 L142 98" fill="none" stroke="currentColor" stroke-width="4" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>`,
  bgStudy: `<path d="M-20 137.5 L220 137.5" fill="none" stroke="currentColor" stroke-width="7" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="M120 110 L196 110 M126 110 L126 137.5 M190 110 L190 137.5" fill="none" stroke="currentColor" stroke-width="6" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="M176 110 L176 94 L170 88 M164 88 L178 88 L174 82 L168 82 Z" fill="none" stroke="currentColor" stroke-width="5" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="M132 110 L132 98 L140 98 L140 110 M142 110 L142 100 L148 100 L148 110 M150 110 L150 96 L156 96 L156 110" fill="none" stroke="currentColor" stroke-width="4" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 66 L58 66 L58 100 L24 100 Z M41 66 L41 100" fill="none" stroke="currentColor" stroke-width="5" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>`,
  bgCourt: `<path d="M-20 137.5 L220 137.5" fill="none" stroke="currentColor" stroke-width="7" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="M100 108 L100 137.5" fill="none" stroke="currentColor" stroke-width="6" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 112 L160 112 M40 112 L40 137.5 M160 112 L160 137.5" fill="none" stroke="currentColor" stroke-width="5" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 112 L50 137.5 M60 112 L60 137.5 M70 112 L70 137.5 M80 112 L80 137.5 M90 112 L90 137.5 M110 112 L110 137.5 M120 112 L120 137.5 M130 112 L130 137.5 M140 112 L140 137.5 M150 112 L150 137.5 M40 120 L160 120 M40 128 L160 128" fill="none" stroke="currentColor" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>`,
  bgStage: `<path d="M-20 137.5 L220 137.5" fill="none" stroke="currentColor" stroke-width="7" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="M-20 56 Q25 74 50 58 Q75 74 100 58 Q125 74 150 58 Q175 74 220 56" fill="none" stroke="currentColor" stroke-width="6" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 56 L8 137.5 M16 60 L14 137.5 M192 60 L194 137.5 M200 56 L200 137.5" fill="none" stroke="currentColor" stroke-width="4" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="M-20 52 L220 52" fill="none" stroke="currentColor" stroke-width="7" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>`,
  bgDesk: `<path d="M-20 137.5 L220 137.5" fill="none" stroke="currentColor" stroke-width="7" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 112 L200 112 M66 112 L66 137.5 M194 112 L194 137.5" fill="none" stroke="currentColor" stroke-width="6" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="M150 112 L150 96 L176 96 L176 112 M144 96 L182 96" fill="none" stroke="currentColor" stroke-width="5" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 64 L56 64 L56 98 L22 98 Z M39 64 L39 98 M22 81 L56 81" fill="none" stroke="currentColor" stroke-width="5" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>`,
  banana: `<path d="M30 60 C40 130 110 170 176 132 C150 136 92 124 62 70 Z" fill="#E9C84A"/>${P("M30 60 C40 130 110 170 176 132 C150 136 92 124 62 70 Z")}${P("M30 60 L22 44 L34 40 L40 56")}${P("M176 132 L186 136", "s acc-s")}`,
  pager: `${P("M40 60 L160 60 Q172 60 172 72 L172 150 Q172 162 160 162 L40 162 Q28 162 28 150 L28 72 Q28 60 40 60 Z")}${P("M48 78 L152 78 L152 118 L48 118 Z", "s acc-s")}${P("M60 98 L76 98 M86 98 L120 98", "s thin")}<circle class="f" cx="70" cy="140" r="8"/><circle class="f" cx="100" cy="140" r="8"/><circle class="f" cx="130" cy="140" r="8"/>${P("M150 40 L162 26 M164 48 L182 42 M172 62 L190 64", "s acc-s")}`,
  sock: `${P("M70 20 L130 20 L130 120 Q130 132 140 140 L170 160 Q186 172 174 186 Q164 196 148 186 L96 156 Q70 140 70 112 Z")}${P("M70 44 L130 44", "s acc-s")}${P("M140 140 Q150 160 166 172", "s thin")}`,
  racket: `${P("M100 92 m-52 -62 a52 62 0 1 0 104 0 a52 62 0 1 0 -104 0")}${P("M100 92 L100 180", "s")}${P("M70 10 L70 152 M100 4 L100 154 M130 10 L130 152 M50 50 L150 50 M48 80 L152 80 M54 110 L146 110", "s thin")}${P("M92 156 L108 156 L108 190 L92 190 Z", "s acc-s")}`,
  flag: `${P("M80 186 L80 20")}${P("M80 24 L150 46 L80 68 Z", "s acc-s")}${P("M30 186 Q100 170 170 186")}<circle class="f" cx="120" cy="178" r="7"/>`,
  nametag: `${P("M16 50 L184 50 Q194 50 194 60 L194 150 Q194 160 184 160 L16 160 Q6 160 6 150 L6 60 Q6 50 16 50 Z")}<path class="alm-f" d="M6 60 Q6 50 16 50 L184 50 Q194 50 194 60 L194 86 L6 86 Z"/>${P("M40 124 L160 124", "s thin")}`,
  robot: `${P("M36 112 L104 112 L104 176 L36 176 Z")}${P("M50 112 L50 86 L90 86 L90 112")}${P("M58 98 L58 100 M82 98 L82 100")}${P("M70 86 L70 64")}<circle class="alm-f" cx="70" cy="58" r="8"/>${P("M44 186 m-10 0 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 M96 186 m-10 0 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0")}${P("M104 130 L140 112 L162 136")}${P("M150 140 Q164 124 180 138 Q190 150 174 158 Q160 164 150 152 Z", "s acc-s")}${P("M56 140 L84 140 M56 156 L76 156", "s thin")}`,
  lever: `${P("M40 170 L160 170 L160 190 L40 190 Z")}${P("M100 170 L130 60")}<circle class="alm-f" cx="133" cy="50" r="18"/>`,
  knob: `${P("M100 112 m-54 0 a54 54 0 1 0 108 0 a54 54 0 1 0 -108 0")}${P("M100 112 L70 76", "s acc-s")}${P("M38 168 L28 178 M24 112 L10 112 M38 56 L28 46 M100 34 L100 20 M162 56 L172 46 M176 112 L190 112 M162 168 L172 178")}`,
  cow: `${P("M40 70 Q40 58 54 58 L136 58 Q150 58 150 72 L150 118 Q150 130 136 130 L54 130 Q40 130 40 118 Z")}${P("M56 130 L56 172 M80 130 L80 172 M116 130 L116 172 M138 130 L138 172")}${P("M150 46 L184 46 Q196 46 196 58 L196 92 Q196 104 184 104 L162 104 Q150 104 150 92 Z")}${P("M156 46 L148 28 M190 46 L198 28")}${P("M40 74 Q22 84 28 108")}<ellipse class="f" cx="78" cy="86" rx="16" ry="12"/><ellipse class="f" cx="118" cy="106" rx="12" ry="9"/><circle class="f" cx="176" cy="66" r="5"/>${P("M166 90 L186 90", "s acc-s")}`,
  spot: `${P("M84 12 L116 12 L122 40 L78 40 Z")}${P("M82 44 L28 176 M118 44 L172 176", "s acc-s")}${P("M100 178 m-72 0 a72 12 0 1 0 144 0 a72 12 0 1 0 -144 0", "s acc-s")}`,
  receipt: `${P("M50 16 L150 16 L150 172 L138 186 L126 172 L113 186 L100 172 L87 186 L74 172 L62 186 L50 172 Z")}${P("M70 48 L130 48 M70 76 L130 76 M70 104 L110 104")}${P("M106 124 L136 154 M136 124 L106 154", "s acc-s")}`,
  // video 14 · rooms (muted line drawings behind the host)
  bgCampus: `${FLOOR}${G("M78 46 L176 46 L176 92 L78 92 Z", 6)}${G("M86 60 L120 60 M86 70 L140 70 M86 80 L110 80 M150 58 Q160 70 150 82", 3)}${G("M82 96 L172 96", 4)}`
    + `${G("M24 52 m-10 0 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 M24 46 L24 52 L28 55", 4)}`
    + `${G("M96 120 L124 120 M100 120 L100 137.5 M120 120 L120 137.5 M146 120 L174 120 M150 120 L150 137.5 M170 120 L170 137.5", 5)}`,
  bgBedroom: `${FLOOR}${G("M112 110 L198 110 L198 128 L112 128 Z M112 128 L112 137.5 M198 128 L198 137.5 M190 110 L190 92 L204 92", 6)}${G("M118 110 Q124 100 140 102 Q150 104 150 110", 4)}`
    + `${G("M60 56 L96 56 L96 92 L60 92 Z M60 64 L96 64 M69 64 L69 92 M78 64 L78 92 M87 64 L87 92 M60 73 L96 73 M60 82 L96 82", 4)}${G("M70 52 L70 58 M86 52 L86 58", 4)}`
    + `${G("M22 64 L48 64 L48 96 L22 96 Z M35 64 L35 96", 5)}`,
  bgExam: `${FLOOR}${G("M100 46 m-9 0 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 M100 41 L100 46 L104 49", 4)}`
    + `${G("M70 118 L94 118 M74 118 L74 137.5 M90 118 L90 137.5 M110 118 L134 118 M114 118 L114 137.5 M130 118 L130 137.5 M150 118 L174 118 M154 118 L154 137.5 M170 118 L170 137.5", 5)}`
    + `${G("M60 66 L190 66", 3)}${G("M22 60 L48 60 L48 96 L22 96 Z M35 60 L35 96", 5)}`,
  bgLiving: `${FLOOR}${G("M118 106 L190 106 Q196 106 196 112 L196 130 L112 130 L112 112 Q112 106 118 106 Z M116 118 L192 118 M118 130 L118 137.5 M190 130 L190 137.5", 6)}`
    + `${G("M100 137.5 L100 82 M92 82 L108 82 L104 70 L96 70 Z", 5)}${G("M136 60 L170 60 L170 84 L136 84 Z M142 78 L150 68 L156 74 L162 66", 4)}`
    + `${G("M22 62 L50 62 L50 98 L22 98 Z M36 62 L36 98 M22 80 L50 80", 5)}`,
  // video 14 · props
  drawer: `${P("M24 96 L176 96 L176 170 L24 170 Z")}${P("M24 96 L44 62 L188 62 L176 96")}${P("M84 134 L116 134", "s acc-s")}`
    + `${P("M62 62 L76 30 M100 62 L104 40 L118 46 L112 62 M140 62 Q140 44 156 44 Q170 46 164 62")}<circle class="f" cx="76" cy="30" r="5"/>`,
  octopus: `${P("M54 116 Q50 40 100 36 Q150 40 146 116 Z")}${P("M74 86 Q82 92 90 86 M110 86 Q118 92 126 86")}`
    + `${P("M60 116 Q48 150 30 156 M82 116 Q76 156 62 176 M100 116 L100 180 M118 116 Q124 156 138 176 M140 116 Q152 150 170 156")}`
    + `${P("M150 30 L166 30 L150 46 L166 46 M172 12 L182 12 L172 22 L182 22", "s acc-s")}`,
  thermo: `${P("M86 30 Q86 16 100 16 Q114 16 114 30 L114 128 Q132 140 130 160 Q126 186 100 186 Q74 186 70 160 Q68 140 86 128 Z")}`
    + `<circle class="alm-f" cx="100" cy="158" r="17"/>${P("M100 150 L100 60", "s acc-s")}${P("M118 50 L130 50 M118 74 L130 74 M118 98 L130 98", "s thin")}`,
  oldme: `<path d="M44 66 Q40 30 70 30 Q84 14 100 26 Q118 12 132 30 Q162 30 156 66" fill="#E3E3E3" stroke="#000" stroke-width="6" stroke-linejoin="round"/>`
    + `${P("M100 112 m-58 0 a58 62 0 1 0 116 0 a58 62 0 1 0 -116 0")}${P("M64 102 m-14 0 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0 M136 102 m-14 0 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0 M78 102 L122 102")}`
    + `<circle class="f" cx="64" cy="104" r="4"/><circle class="f" cx="136" cy="104" r="4"/>${P("M78 146 Q100 160 122 146")}${P("M60 76 L84 72 M116 72 L140 76 M56 126 L66 130 M144 126 L134 130", "s thin")}`,
  star: `<path class="alm-f" d="M100 18 L122 74 L182 76 L134 112 L152 172 L100 136 L48 172 L66 112 L18 76 L78 74 Z"/>${P("M100 18 L122 74 L182 76 L134 112 L152 172 L100 136 L48 172 L66 112 L18 76 L78 74 Z")}`,
  ketchup: `<path class="alm-f" d="M74 72 L126 72 Q144 90 142 130 L140 178 Q140 186 132 186 L68 186 Q60 186 60 178 L58 130 Q56 90 74 72 Z"/>${P("M74 72 L126 72 Q144 90 142 130 L140 178 Q140 186 132 186 L68 186 Q60 186 60 178 L58 130 Q56 90 74 72 Z")}`
    + `${P("M80 72 L80 46 L120 46 L120 72 M90 46 L92 22 L108 22 L110 46")}<rect x="70" y="112" width="60" height="38" rx="6" fill="#F1F5EF"/>${P("M80 131 L120 131", "s thin")}`,
  soy: `<path class="f" d="M80 92 Q66 106 66 132 L66 178 Q66 186 74 186 L126 186 Q134 186 134 178 L134 132 Q134 106 120 92 Z"/>${P("M80 92 L80 58 L120 58 L120 92")}`
    + `<path d="M84 58 L84 36 L116 36 L116 58 Z" fill="#B00E1B" stroke="#000" stroke-width="6"/><rect x="76" y="128" width="48" height="30" rx="5" fill="#F1F5EF"/>`,
  cup: `<path d="M50 84 L150 84 L136 182 L64 182 Z" fill="#6B4A2E"/>${P("M40 40 L160 40 L138 184 L62 184 Z")}${P("M50 84 L150 84", "s thin")}${P("M76 60 Q84 52 92 60 M108 56 Q116 48 124 56", "s thin")}`,
  dumbbell: `${P("M56 100 L144 100")}${P("M24 70 L44 70 L44 130 L24 130 Z M44 80 L56 80 L56 120 L44 120 Z M156 70 L176 70 L176 130 L156 130 Z M144 80 L156 80 L156 120 L144 120 Z")}`,
  // video 15 · rooms and props
  bgLab: `${FLOOR}${G("M120 112 L120 137.5 M150 112 L150 137.5 M114 112 L156 112 M150 112 L150 82", 6)}`
    + `${G("M60 50 m-9 0 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 M60 45 L60 50 L64 53", 4)}${G("M-20 40 L220 40", 3)}${G("M178 60 L200 60 L200 137.5 M178 60 L178 137.5 M182 100 L184 100", 5)}`,
  bgOutdoor: `${FLOOR}${G("M150 137.5 L150 92 M150 100 L140 90 M150 96 L162 86", 6)}${G("M150 70 m-26 0 a26 22 0 1 0 52 0 a26 22 0 1 0 -52 0", 5)}`
    + `${G("M80 122 L118 122 M84 122 L84 137.5 M114 122 L114 137.5 M80 114 L118 114", 5)}${G("M36 46 m-9 0 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 M36 30 L36 34 M36 58 L36 62 M20 46 L24 46 M48 46 L52 46", 4)}`
    + `${G("M-20 137.5 Q60 120 220 128", 3)}`,
  kettle: `${P("M50 176 L150 176 Q164 176 160 160 L150 92 Q146 70 120 66 L80 66 Q54 70 50 92 L40 160 Q36 176 50 176 Z")}${P("M76 66 Q76 40 100 40 Q124 40 124 66")}`
    + `${P("M150 112 L184 82 L190 92 L158 128")}${P("M184 66 Q174 52 186 40 Q198 28 188 14 M168 54 Q158 42 168 30", "s thin")}<circle class="alm-f" cx="100" cy="128" r="12"/>`,
  button: `${P("M30 150 L170 150 L170 182 L30 182 Z")}<path class="alm-f" d="M48 150 Q48 96 100 96 Q152 96 152 150 Z"/>${P("M48 150 Q48 96 100 96 Q152 96 152 150 Z")}${P("M76 116 Q88 106 104 106", "s thin")}`,
  shower: `${P("M40 186 L40 30 Q40 18 52 18 L110 18 Q122 18 122 30 L122 44")}${P("M100 44 L144 44 L136 64 L108 64 Z")}`
    + `${P("M110 78 L104 100 M122 78 L122 102 M134 78 L140 100 M114 116 L110 136 M130 116 L134 136", "s thin")}`,
  sink: `${P("M20 100 L180 100 L166 160 Q162 174 148 174 L52 174 Q38 174 34 160 Z")}${P("M140 100 L140 50 Q140 34 124 34 L104 34 M104 34 L104 52")}`
    + `${P("M52 100 Q50 72 76 66 Q100 62 104 86 M84 100 Q86 80 108 78 Q128 78 128 100")}<circle class="f" cx="160" cy="60" r="0"/>${P("M64 120 L136 120", "s thin")}`,
  pcup: `<path d="M50 40 L150 40 L134 184 L66 184 Z" fill="#FFFFFF"/>${P("M50 40 L150 40 L134 184 L66 184 Z")}${P("M54 62 L146 62", "s thin")}`,
  // video 15 rebuild (literal storytelling) · sets and props
  bgPlainRoom: `${FLOOR}${G("M-20 128 L220 128", 3)}${G("M178 62 L200 62 L200 137.5 M178 62 L178 137.5 M182 100 L184 100", 5)}${G("M20 70 L40 70 L40 84 L20 84 Z", 3)}`,
  shockbox: `${P("M40 90 L160 90 L160 170 L40 170 Z")}${P("M70 130 m-18 0 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0")}${P("M70 130 L80 116", "s acc-s")}<circle class="alm-f" cx="128" cy="118" r="10"/>${P("M110 150 L146 150", "s thin")}${P("M40 150 Q10 150 10 186", "s thin")}`,
  roomframe: `${P("M10 14 L190 14 L190 186 L10 186 Z", "s thin")}`,
  whiteboard: `${P("M14 30 L186 30 L186 140 L14 140 Z")}${P("M40 160 L60 140 M160 160 L140 140", "s thin")}${P("M30 150 L170 150", "s thin")}`,
};

export function iconSvg(name, pid = "", labels = ["YOU", "THEM"]) {
  if (name === "balance") {
    // pivot at (300,120); pans hang from the beam ends at (90,120) and (510,120)
    const pan = (id, x, label) => `<g id="${pid}-${id}"><path class="s" d="M${x} 120 L${x - 70} 250 M${x} 120 L${x + 70} 250"/><path class="s card-f" d="M${x - 92} 250 L${x + 92} 250 Q${x + 80} 300 ${x} 300 Q${x - 80} 300 ${x - 92} 250 Z"/><text class="t" x="${x}" y="286">${label}</text></g>`;
    return `<svg viewBox="0 0 600 420"><path class="s" d="M300 120 L300 396 M220 400 L380 400"/>`
      + `<g id="${pid}-beam"><path class="s" d="M70 120 L530 120"/>${pan("panL", 90, labels[0])}${pan("panR", 510, labels[1])}</g>`
      + `<circle class="f" cx="300" cy="120" r="16"/></svg>`;
  }
  if (name === "bubble") return ICONS.bubble;
  const body = ICONS[name];
  if (!body) throw new Error(`unknown icon ${name}`);
  return `<svg viewBox="0 0 200 200">${body}</svg>`;
}
