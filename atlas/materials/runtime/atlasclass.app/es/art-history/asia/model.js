// South, East, and Southeast Asia, 300 BCE–1980 CE: every number the pages quote and the figure draws. Works, dates and
// media are the CED's (works.js); sizes, counts and dates are the published ones cited beside each; plans and
// arrangements the figure needs but no source gives are schematic and the text says so. Each scene reads one clock
// (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, crown: 16, vases: 16, sukju: 16, korin: 16, wave: 16, sanchi: 20, warriors: 16, dai: 16, todaiji: 16,
  lakshmana: 16, fankuan: 20, nataraja: 16, sanjo: 24, forbidden: 20, mao: 16, longmen: 16, borobudur: 30, angkor: 18, jahangir: 16, taj: 18, ryoanji: 24 };
export const STILL = { map: 23, crown: 2, vases: 2, sukju: 13, korin: 12, wave: 12, sanchi: 9, warriors: 13, dai: 9, todaiji: 8,
  lakshmana: 12, fankuan: 15, nataraja: 4, sanjo: 11, forbidden: 9, mao: 13, longmen: 13, borobudur: 20, angkor: 14, jahangir: 12, taj: 11, ryoanji: 3 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
// the cover's clock starts late in its run, so the page opens (and its card picture is taken) with every work up
const PHASE = { map: 17 };
export const U = (s, key) => frac((clk(s, key) + (s.reduced ? 0 : PHASE[key] || 0)) / RUN[key]);
export const turn = (s, key) => 2 * Math.PI * U(s, key);
export const fmtYear = y => y < 0 ? `${Math.abs(Math.round(y))} BCE` : `${Math.round(y)} CE`;
export const n0 = n => n.toLocaleString('en-US');

// ---------- the unit ----------
export const UNIT = { share: '~8%', works: 21, from: 192, to: 212 };
// each work's site, [lon, lat]; a portable work sits where it was made or found
export const SITE = {
  192: [77.74, 23.48],   // Sanchi, Madhya Pradesh
  193: [109.27, 34.38],  // the mausoleum, Lintong, near Xi'an
  194: [113.0, 28.2],    // Mawangdui, Changsha (found there)
  195: [112.47, 34.56],  // Longmen, south of Luoyang
  196: [129.21, 35.84],  // Hwangnam Daechong, Gyeongju
  197: [135.84, 34.69],  // Nara
  198: [110.2, -7.61],   // Borobudur, Central Java
  199: [103.87, 13.41],  // Angkor
  200: [79.92, 24.85],   // Khajuraho
  201: [108.9, 34.6],    // Fan Kuan's Shaanxi mountains (the painting has no place)
  202: [79.13, 10.79],   // Chola heartland, Thanjavur, Tamil Nadu
  203: [135.76, 35.01],  // Kyoto, the site of the attack
  204: [117.2, 29.3],    // Jingdezhen, where porcelain like it was fired
  205: [126.98, 37.57],  // Hanseong (Seoul), the Joseon capital
  206: [116.39, 39.92],  // Beijing
  207: [135.72, 35.03],  // Kyoto
  208: [78.0, 27.18],    // the Mughal court (Agra)
  209: [78.04, 27.17],   // Agra
  210: [135.6, 34.9],    // Kyoto, Korin's city (placed apart from Ryoan-ji so the pins don't touch)
  211: [139.69, 35.69],  // Edo (Tokyo)
  212: [113.85, 27.6],   // Anyuan, Jiangxi, the scene shown
};
export const MAP = { from: -300, to: 1980 };
export const mapYear = u => MAP.from + (MAP.to - MAP.from) * smooth(0.04, 0.86, u);

// ---------- 8.1 the gold crown of Silla ----------
// from the north mound of Hwangnam Daechong, Gyeongju (National Museum of Korea, National Treasure 191): 27.3 cm high (the Met and Smarthistory)
export const CROWN = { cm: 27.3, trees: 3, antlers: 2 };

// ---------- 8.1 the David Vases ----------
// British Museum PDF,B.613 and 614: about 63.5 cm high (sources give 63.5–63.8); inscribed with a date equal to 1351
export const VASES = { cm: 63.5, year: 1351 };

// ---------- 8.1 the portrait of Sin Sukju ----------
export const SUKJU = { born: 1417, died: 1475 };
export const sukjuDraw = u => [smooth(0.06, 0.3, u), smooth(0.32, 0.56, u), smooth(0.58, 0.72, u)].map(v => v * (1 - smooth(0.9, 1, u)));   // triangle, axis, badge

// ---------- 8.1 Korin's plum screens ----------
// a pair of two-panel screens (MOA Museum of Art): each screen 156 × 172.2 cm
export const KORIN = { h: 156, w: 172.2 };
export const foldU = u => smooth(0.1, 0.4, u) * (1 - smooth(0.7, 0.95, u));   // 0 folded (zigzag) → 1 flat

// ---------- 8.1 the Great Wave ----------
// the Metropolitan Museum's impression: 25.7 × 37.9 cm (oban); the series had 36 prints, then 10 more
export const WAVE = { h: 25.7, w: 37.9, series: 36, added: 10 };
export const waveDraw = u => smooth(0.05, 0.55, u) * (1 - smooth(0.9, 1, u));

// ---------- 8.2 the Great Stupa ----------
// 36.6 m across and 16.46 m high; four gateways (toranas) at the cardinal points
export const SANCHI = { d: 36.6, h: 16.46, gates: 4 };
// the pilgrim enters at the east gate and walks once round, clockwise (the stupa on the right hand)
export const walkBearing = u => 90 + 360 * smooth(0.08, 0.92, u);   // degrees east of north

// ---------- 8.2 the terra cotta army ----------
// pit 1: about 230 × 62 m; about 8,000 figures in the three pits; life-size, about 1.8–2 m; pit 1 an estimated 6,000
export const ARMY = { figures: 8000, pit: [230, 62], m: '1.8–2', pit1: 6000, found: 1974, rows: 9, cols: 26 };
export const PARTS = ["Plinto y pies", "Piernas", "Torso", "Brazos", "Manos", "Cabeza"];
export const buildU = u => PARTS.map((_, i) => smooth(0.06 + 0.1 * i, 0.14 + 0.1 * i, u) * (1 - smooth(0.9, 1, u)));

// ---------- 8.2 the banner of Lady Dai ----------
// 205 cm long (Hunan Museum); T-shaped; laid on the innermost coffin; Lady Dai died about 168 BCE
export const DAI = { cm: 205, died: -168, found: 1972 };
export const REALMS = [{ key: 'under', name: "El inframundo", v: [0, 0.22] }, { key: 'earth', name: "El mundo de los vivos: el funeral", v: [0.22, 0.46] },
  { key: 'lady', name: "La dama Dai con sus asistentes", v: [0.5, 0.78] }, { key: 'heaven', name: "El cielo: el sol, la luna, una deidad con cuerpo de serpiente", v: [0.78, 1] }];
export const soulU = u => smooth(0.12, 0.8, u);

// ---------- 8.2 Todai-ji ----------
// Shomu's edict 743; the Buddha's eye-opening 752, about 15 m seated; the hall rebuilt 1709, about 57 m wide where the
// first was about 86 m; the Nio (1203) about 8.4 m tall, carved in about 70 days by Unkei, Kaikei and their workshop
export const TODAI = { edict: 743, eye: 752, buddha: 15, rebuilt: 1709, wide: 57, wideOld: 86, nio: 8.4, nioYear: 1203, days: 70 };
export const ghostU = u => smooth(0.15, 0.35, u) * (1 - smooth(0.7, 0.9, u));

// ---------- 8.2 the Lakshmana temple ----------
// dedicated 954 CE (inscription); the roofs rise in steps from the porch to the tower over the sanctum
export const LAK = { year: 954, roofs: ["Pórtico de entrada", "Salón (mandapa)", "Gran salón (maha-mandapa)", "Vestíbulo (antarala)", "Torre sobre el santuario (shikhara)"] };
export const riseU = u => LAK.roofs.map((_, i) => smooth(0.05 + 0.12 * i, 0.17 + 0.12 * i, u) * (1 - smooth(0.9, 1, u)));

// ---------- 8.2 Fan Kuan ----------
// National Palace Museum, Taipei: 206.3 × 103.3 cm
export const FAN = { h: 206.3, w: 103.3, found: 1958 };
export const muleU = u => smooth(0.05, 0.9, u);

// ---------- 8.2 Nataraja ----------
export const NATA = { arms: 4 };
export const swayU = u => Math.sin(2 * Math.PI * u);

// ---------- 8.2 the Night Attack on the Sanjo Palace ----------
// Museum of Fine Arts, Boston: the painting 41.3 × 700.3 cm; the attack of 1160 (Heiji 1, twelfth month: January 1160)
export const SANJO = { h: 41.3, w: 700.3, attack: 1160 };
export const ARM = 60;   // cm of scroll a reader opens at a time, about the span of the arms (a rule of thumb)
export const scrollU = u => smooth(0.04, 0.92, u);   // 0: the right end open → 1: the left end

// ---------- 8.2 the Forbidden City ----------
// 961 × 753 m inside a moat 52 m wide and a wall 9.3 m high (China Daily, 2018); built 1406–1420. The places on the
// axis (z, a fraction of the length, south −0.5 to north +0.5) are read off published plans, to about ±2%
export const FORB = { long: 961, wide: 753, moat: 52, wall: 9.3, from: 1406, to: 1420, emperors: 24 };
export const AXIS = [
  { key: 'wumen', name: "Puerta del Meridiano", z: -0.49, court: "la entrada" },
  { key: 'gate', name: "Puerta de la Armonía Suprema", z: -0.28, court: "patio exterior" },
  { key: 'taihe', name: "Salón de la Armonía Suprema", z: -0.11, court: "patio exterior" },
  { key: 'zhonghe', name: "Salón de la Armonía Central", z: -0.06, court: "patio exterior" },
  { key: 'baohe', name: "Salón de la Armonía Conservada", z: -0.02, court: "patio exterior" },
  { key: 'qianqing', name: "Palacio de la Pureza Celestial", z: 0.08, court: "patio interior" },
  { key: 'kunning', name: "Palacio de la Tranquilidad Terrenal", z: 0.15, court: "patio interior" },
  { key: 'garden', name: "Jardín Imperial", z: 0.36, court: "patio interior" },
];
export const walkZ = u => -0.56 + 1.0 * smooth(0.05, 0.9, u);   // fraction of the length, south (−) to north (+)
export const placeOn = z => [...AXIS].reverse().find(a => a.z <= z + 0.02) || { name: "fuera de la Puerta del Meridiano", court: "la entrada" };

// ---------- 8.2 Chairman Mao en Route to Anyuan ----------
// Liu Chunhua's oil, 1967; about 900 million copies of the image printed
export const MAO = { year: 1967, walk: 1921, copies: 900e6 };
export const copiesU = u => smooth(0.25, 0.9, u);

// ---------- 8.3 Longmen ----------
// UNESCO: 2,345 caves and niches, 100,000 statues, 2,800 inscriptions; the Vairocana of the Fengxian temple
// 17.14 m, finished 675–676
export const LONG = { caves: 2345, statues: 100000, inscriptions: 2800, vairocana: 17.14, done: '675–676' };
// the nine figures of the Fengxian group, centre outward, and their relative heights (schematic, by rank)
export const NINE = [{ name: "Buda Vairocana", h: 1 }, { name: "Discípulos (Kasyapa y Ananda)", h: 0.62 }, { name: "Bodisatvas", h: 0.7 }, { name: "Reyes celestiales", h: 0.6 }, { name: "Guardianes", h: 0.55 }];
export const riseNine = u => NINE.map((_, i) => smooth(0.05 + 0.1 * i, 0.15 + 0.1 * i, u) * (1 - smooth(0.9, 1, u)));

// ---------- 8.3 Borobudur ----------
// six square terraces, three round ones carrying 32, 24 and 16 perforated stupas (72), the great stupa at the top;
// 504 Buddhas; 2,672 relief panels; about 123 m square at the base
export const BORO = { square: 6, round: [32, 24, 16], buddhas: 504, panels: 2672, base: 123 };
export const STUPAS = BORO.round.reduce((a, b) => a + b, 0);
export const REALM3 = ["Kamadhatu, el mundo del deseo", "Rupadhatu, el mundo de las formas", "Arupadhatu, el mundo sin forma"];
// the pilgrim's climb: once round each of levels 2–6 (the galleries) and 7–9 (the round terraces), then up to the top
export const LEVELS = 8;
export const climb = u => { const v = smooth(0.03, 0.95, u) * LEVELS; return { lvl: Math.min(Math.floor(v), LEVELS - 1), a: frac(Math.min(v, LEVELS - 1e-6)) }; };
export const realmOf = lvl => lvl < 5 ? 1 : 2;

// ---------- 8.3 Angkor Wat ----------
// Suryavarman II, first half of the 12th century; a moat 190 m wide whose outer edge is about 1.5 × 1.3 km; the outer wall 1,024 × 802 m;
// the central tower about 65 m high
export const ANGKOR = { moat: 190, site: [1.5, 1.3], wall: [1024, 802], tower: 65, towers: 5 };
export const STAGES = ["Foso (el océano)", "Muro exterior", "Primera galería", "Segunda galería", "Tercera galería", "Cinco torres (las cumbres del Meru)"];
export const stageU = u => STAGES.map((_, i) => smooth(0.04 + 0.12 * i, 0.15 + 0.12 * i, u) * (1 - smooth(0.92, 1, u)));

// ---------- 8.3 Jahangir Preferring a Sufi Shaikh to Kings ----------
// Freer Gallery of Art: 25.3 × 18 cm (the painting)
export const JAH = { h: 25.3, w: 18, year: 1620 };
export const SITTERS = ["El shaij Husain, un sufí", "Un sultán otomano", "El rey Jacobo I de Inglaterra", "El propio Bichitr"];
export const bookU = u => smooth(0.3, 0.6, u) * (1 - smooth(0.9, 1, u));

// ---------- 8.3 the Taj Mahal ----------
// Mumtaz Mahal died 1631; built 1632–1653; the tomb about 73 m to the top of the finial
export const TAJ = { died: 1631, from: 1632, to: 1653, h: 73 };
export const tajWalk = u => smooth(0.06, 0.82, u);

// ---------- 8.4 Ryoan-ji ----------
// 15 rocks in five groups (5, 2, 3, 2, 3) on raked white gravel, about 25 × 10 m. From the veranda at most 14 can be
// seen at once. The positions below are schematic (not a survey), chosen so that holds here too: [x, z, r] in metres,
// x along the veranda (west at −x), z away from it.
export const RYO = { w: 25, d: 10, rocks: 15, groups: [5, 2, 3, 2, 3], veranda: -6.2 };
export const ROCKS = [[-11.26, -0.02, 0.72], [-9.89, 1.91, 0.23], [-7.66, 1.57, 0.37], [-10.86, 1.42, 0.4], [-8.75, 1.97, 0.34], [-2.6, 1.04, 0.69],
  [-5.76, 1.3, 0.45], [-0.6, 1.19, 0.5], [3.3, -0.14, 0.3], [2.04, 0.28, 0.35], [4.96, 3.72, 0.74], [3.94, 1.8, 0.34], [10.15, -1.65, 0.62], [7.65, 0.54, 0.24], [8.81, -0.65, 0.26]];
export const viewX = u => -RYO.w / 2 + RYO.w * (0.5 - 0.5 * Math.cos(2 * Math.PI * u));
// the rocks hidden from a seat at x: a rock is hidden when a nearer rock stands across the line of sight to it
export function hiddenFrom(vx, z0 = RYO.veranda) {
  const out = [];
  ROCKS.forEach((p, j) => {
    const dx = p[0] - vx, dz = p[1] - z0, L = Math.hypot(dx, dz);
    if (ROCKS.some((q, k) => { if (k === j) return false; const ex = q[0] - vx, ez = q[1] - z0, t = (ex * dx + ez * dz) / (L * L); return t > 0 && t < 1 && Math.abs(ex * dz - ez * dx) / L < q[2] * 0.9 && Math.hypot(ex, ez) < L - p[2]; })) out.push(j);
  });
  return out;
}
