// Islam, Africa and the Americas (World History 6–7, chapter 9): every date, place and number the pages, plates,
// readouts and figure use, and the clock of each scene. Pure functions of the clock (seconds); every loop closes on its
// scene's run. Regions are rules on a map tile's country and [lon, lat]: a schematic of who ruled where, not a survey.
// Sources (Britannica unless noted): Muhammad (born c. 570 in Mecca; first revelation c. 610; the Hijra to Medina 622,
// year 1 of the Islamic calendar; return to Mecca 630; died 632); the Umayyad caliphate (661–750, Damascus; Spain from
// 711, Sindh 711–712); the Abbasids (from 750; Baghdad founded 762); al-Khwarizmi (c. 780–c. 850); Ghana (the empire,
// its capital at Koumbi Saleh, gold for salt, at its height before c. 1076); Mali (Sundiata, c. 1235; Mansa Musa, r. c.
// 1312–1337, pilgrimage to Mecca 1324–25; Timbuktu's Djinguereber mosque, finished c. 1327); Taghaza's salt mines; the Maya (Classic
// period c. 250–900 CE, the southern lowland cities abandoned after); Tenochtitlan (founded c. 1325, the Triple Alliance
// 1428, taken by Cortés 1521); the Inca (Pachacuti from 1438, then his son Topa Inca and grandson Huayna Capac; the empire's greatest extent by c. 1527; Pizarro 1532–33;
// the road system, about 40,000 km; about 4,000 km from north to south).
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.92) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const yr = y => y < 0 ? `${-y} BCE` : `${y} CE`;

// even–odd point in polygon on [lon, lat] pairs, and the distance in degrees (east–west shrunk by latitude)
export function inPoly(poly, lon, lat) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++)
    if ((poly[i][1] > lat) !== (poly[j][1] > lat) && lon < (poly[j][0] - poly[i][0]) * (lat - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c;
  return c;
}
export const dist = (t, lon, lat) => Math.hypot((t.lon - lon) * Math.cos(t.lat * Math.PI / 180), t.lat - lat);
const has = (...cs) => t => cs.includes(t.country);

// ---------- 9.1 the rise of Islam ----------
export const MUHAMMAD = { born: 570, first: 610, hijra: 622, mecca: 630, died: 632 };
export const PILLARS = [
  ['shahada', "pengakuan iman: tiada tuhan selain Allah, dan Muhammad ialah utusan-Nya"],
  ['salat', "solat lima kali sehari, menghadap Mekah"],
  ['zakat', "memberikan sebahagian harta kepada orang miskin"],
  ['sawm', "berpuasa dari fajar hingga matahari terbenam pada bulan Ramadan"],
  ['hajj', "ibadah haji ke Mekah, sekali seumur hidup bagi mereka yang mampu"],
];
export const PL = { mecca: [39.83, 21.42], medina: [39.61, 24.47], damascus: [36.29, 33.51], baghdad: [44.36, 33.31], cordoba: [-4.78, 37.89], cairo: [31.24, 30.04],
  koumbi: [-7.96, 15.76], timbuktu: [-3.0, 16.77], gao: [-0.04, 16.27], niani: [-8.4, 11.4], taghaza: [-4.98, 23.6], sijilmasa: [-4.27, 31.28],
  tenochtitlan: [-99.13, 19.43], tikal: [-89.62, 17.22], cuzco: [-71.97, -13.53] };

// ---------- 9.2 the caliphates: Muslim rule spreads (dates the tiles turn) ----------
export const SPREAD = [
  { y: 632, where: has('Saudi Arabia', 'Yemen', 'Oman', 'United Arab Emirates', 'Qatar', 'Kuwait'), what: "Semenanjung Tanah Arab, pada waktu Nabi Muhammad wafat" },
  { y: 661, where: t => has('Syria', 'Lebanon', 'Israel', 'Palestine', 'Jordan', 'Iraq', 'Egypt', 'Iran')(t) || (t.country === 'Libya' && t.lon > 19), what: "Syria, Iraq, Mesir dan Parsi, di bawah khalifah pertama" },
  { y: 750, where: t => has('Tunisia', 'Algeria', 'Morocco', 'Portugal', 'Turkmenistan', 'Uzbekistan', 'Tajikistan', 'Azerbaijan', 'Armenia', 'Afghanistan', 'Libya')(t)
      || (t.country === 'Spain' && t.lat < 42.6) || (t.country === 'Pakistan' && t.lat < 28.5), what: "Afrika Utara, Sepanyol, Asia Tengah dan Sindh, di bawah Bani Umayyah" },
];
export const ISLAM = { run: 20, from: 600, to: 760 };
export const islU = c => frac(c / ISLAM.run);
export const islYear = c => ISLAM.from + (ISLAM.to - ISLAM.from) * clamp01((islU(c) - 0.04) / 0.7);
// how far a region has risen: up over 12 years after its date, all down at the run's end
export const islOn = (y, c) => smooth(y - 14, y, islYear(c)) * (1 - smooth(0.93, 0.99, islU(c)));
export const ISL_EVENTS = [[610, "wahyu pertama Nabi Muhammad, menurut kepercayaan umat Islam, berhampiran Mekah", 'c. '], [622, "Hijrah: Nabi Muhammad berpindah ke Madinah"], [630, "Nabi Muhammad kembali ke Mekah"], [632, "Nabi Muhammad wafat; khalifah pertama, Abu Bakar"],
  [661, "khalifah Bani Umayyah memerintah dari Damsyik"], [711, "tentera Muslim memasuki Sepanyol dan Sindh"], [750, "Bani Abbasiyah mengambil alih kuasa"], [762, "Baghdad diasaskan"]];
export const islEvent = c => { const y = islYear(c); let e = ISL_EVENTS[0]; for (const x of ISL_EVENTS) if (x[0] <= y) e = x; return y < ISL_EVENTS[0][0] ? null : e; };
export const HIJRA_RUN = 10;   // the Hijra route drawn over and over on the cover and 9.1
export const hijraU = c => smooth(0.05, 0.6, frac(c / HIJRA_RUN)) * (1 - smooth(0.9, 0.99, frac(c / HIJRA_RUN)));
export const ABBASID = { from: 750, baghdad: 762 };
export const KHWARIZMI = 'al-Khwarizmi';

// ---------- 9.3, 9.4 gold and salt, Ghana and Mali ----------
export const GHANA = { poly: [[-12, 14], [-12, 17.5], [-8, 18.5], [-4, 17], [-4, 14.5], [-8, 13.5]], height: 1000 };   // its height, before c. 1076
export const MALI = { seed: [-8.4, 11.4], far: 11, from: 1235, to: 1330, poly: [[-17.5, 12], [-17, 16], [-12, 17], [-6, 19.5], [1, 19], [1.5, 15], [-2, 12], [-8, 10.5], [-12, 11.5]] };
export const MUSA = { reign: [1312, 1337], hajj: 1324, mosque: 1327 };
export const MUSA_ROUTE = [[-8.4, 11.4], [-5, 14.5], [-3, 16.8], [2, 17.5], [10, 19], [20, 21], [28, 26], [31.24, 30.04], [34, 28.5], [37, 25], [39.83, 21.42]];
export const TRADE = { run: 16, route: [[-4.27, 31.28], [-5, 27.5], [-4.98, 23.6], [-4, 20], [-3, 16.77]], gold: "emas, dari lombong di selatan", salt: "garam, dipotong menjadi papak di Taghaza" };
export const tradeU = (c, j) => frac(c / TRADE.run + j / 2);
// the Mali clock (9.4): years 1200 → 1360, held, then reset
export const MALI_RUN = 20;
export const maliU = c => frac(c / MALI_RUN);
export const maliYear = c => 1200 + 160 * clamp01((maliU(c) - 0.04) / 0.72);
export const maliOn = (t, c) => { const y = maliYear(c), d0 = MALI.from + (MALI.to - MALI.from) * Math.min(dist(t, ...MALI.seed) / MALI.far, 1); return smooth(d0 - 6, d0 + 6, y) * (1 - smooth(0.93, 0.99, maliU(c))); };
export const musaU = c => clamp01((maliYear(c) - MUSA.hajj) / 4) * (1 - smooth(0.93, 0.99, maliU(c)));

// ---------- 9.5–9.7 the Americas: Maya, Aztec, Inca ----------
export const MAYA = { from: 250, classicEnd: 900, poly: [[-92.5, 14.5], [-92.5, 17.8], [-91, 18.8], [-90.5, 21.3], [-87, 21.6], [-86.8, 18.5], [-88.2, 15.8], [-89.5, 14.2]] };
export const AZTEC = { founded: 1325, alliance: 1428, height: 1519, fall: 1521, seed: [-99.13, 19.43], far: 6, poly: [[-101.5, 17], [-101.5, 21.5], [-97, 22], [-94, 19], [-92.5, 15.5], [-96, 15.5], [-99, 16.4]] };
export const INCA = { pachacuti: 1438, height: 1527, fall: 1533, seed: [-71.97, -13.53], far: 22, roadKm: 40000,
  poly: [[-81.3, -4], [-80.5, 1.6], [-77, 1.6], [-75.5, -5], [-73, -12], [-68.5, -16.5], [-65, -21], [-65.5, -28], [-69, -35.5], [-72.3, -35.5], [-71.5, -26], [-70.6, -18], [-75.5, -15], [-79, -8]] };
export const AM = { run: 24, from: 200, to: 1560 };
export const amU = c => frac(c / AM.run);
export const amYear = c => AM.from + (AM.to - AM.from) * clamp01((amU(c) - 0.04) / 0.8);
const end = c => 1 - smooth(0.94, 0.99, amU(c));
// each tile's height for each people at the clock
export const mayaOn = (t, c) => { const y = amYear(c); return smooth(MAYA.from - 40, MAYA.from + 40, y) * (t.lat < 18.3 ? 1 - smooth(MAYA.classicEnd - 20, MAYA.classicEnd + 60, y) : 1) * end(c); };
const spreadOn = (S, from, to, t, c) => { const y = amYear(c), d0 = from + (to - from) * Math.min(dist(t, ...S.seed) / S.far, 1); return smooth(d0 - 5, d0 + 5, y) * (1 - smooth(S.fall - 1, S.fall + 4, y)) * end(c); };
export const aztecOn = (t, c) => spreadOn(AZTEC, AZTEC.alliance, AZTEC.height, t, c);
export const incaOn = (t, c) => spreadOn(INCA, INCA.pachacuti, INCA.height, t, c);
export const AM_EVENTS = [[250, "bandar Maya Klasik berkembang", 'c. '], [900, "bandar Maya di selatan ditinggalkan", 'c. '], [1325, "orang Mexica mengasaskan Tenochtitlan", 'c. '], [1428, "Perikatan Tiga Aztec"],
  [1438, "Pachacuti memulakan penaklukan Inca"], [1519, "Cortés sampai ke Aztec"], [1521, "Tenochtitlan jatuh kepada Sepanyol"], [1533, "Inca jatuh kepada Pizarro"]];
export const amEvent = c => { const y = amYear(c); let e = null; for (const x of AM_EVENTS) if (x[0] <= y) e = x; return e; };

// ---------- 9.6 Tenochtitlan: an island city in a lake, ringed by chinampas (a schematic, not a plan) ----------
export const CITY = { run: 18, plots: 36 };
export const cityU = c => frac(c / CITY.run);
// how many chinampa plots have been built (0 … plots), then the crops on them grow; all cleared at the run's end
export const plotsBuilt = c => CITY.plots * smooth(0.04, 0.55, cityU(c)) * (1 - smooth(0.94, 0.99, cityU(c)));
export const crops = c => smooth(0.5, 0.85, cityU(c)) * (1 - smooth(0.92, 0.97, cityU(c)));
export const CITY_STEPS = [[0, "lumpur dari dasar tasik ditimbun di dalam pagar anyaman"], [0.5, "jagung, kacang dan labu tumbuh di petak baharu"], [0.92, 'harvest']];
export const cityStep = c => { let s = CITY_STEPS[0][1]; for (const [a, t] of CITY_STEPS) if (cityU(c) >= a) s = t; return s; };
