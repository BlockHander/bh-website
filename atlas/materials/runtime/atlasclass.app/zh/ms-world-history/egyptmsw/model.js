// Ancient Egypt and Kush (World History 6–7, chapter 3): every date, place and number the pages, plates, readouts and
// figure use, and the clock of each scene. Pure functions of the clock (seconds); every loop closes on its scene's run.
// Sources: Britannica (the Nile, about 6,650 km, flowing north; the yearly flood, June to September; Herodotus calling
// Egypt "the gift of the river", Histories 2.5; unification under Narmer c. 3100 BCE; the Great Pyramid of Khufu, c. 2560
// BCE, originally about 146.6 m tall on a base about 230.3 m a side, of about 2.3 million blocks; Djoser's step pyramid
// c. 2650 BCE; mummification about 70 days (Herodotus); the Rosetta Stone, a decree of 196 BCE, found in 1799,
// deciphered by Champollion in 1822; Hatshepsut, r. c. 1479–1458 BCE; Ramses II, r. 1279–1213 BCE; Kush: Piye's
// conquest of Egypt about 730 BCE, the Kushite 25th Dynasty, Meroë and its iron-working, the kingdom's end about 350 CE).
// Kingdom dates follow Ian Shaw, The Oxford History of Ancient Egypt (2000). Workers' numbers: Mark Lehner's estimate.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
const stepOf = (steps, u) => { let s = steps[0][1]; for (const [a, t] of steps) if (u >= a) s = t; return s; };
export const bce = y => `${Math.abs(Math.round(y))} ${y < 0 ? 'BCE' : 'CE'}`;
export const k = x => Math.round(x).toLocaleString('en-US');

// ---------- the map: the Nile from Khartoum to the sea ([lon, lat]), and its places ----------
export const NILE = [[32.5, 15.6], [33.5, 16.6], [33.9, 17.7], [33.6, 19.0], [33.3, 19.5], [32.2, 18.9], [31.6, 18.1], [30.8, 18.8], [30.4, 19.6], [30.6, 20.6], [31.35, 21.8], [32.3, 23.0],
  [32.9, 24.1], [32.6, 25.7], [32.7, 26.15], [31.9, 26.6], [31.2, 27.2], [30.9, 28.5], [31.2, 30.0], [30.9, 30.8], [30.4, 31.4]];
export const NILE_KM = 6650;
export const ASWAN = 24.1, MEMPHIS_LAT = 29.85;
// the distance in degrees (east–west shrunk by latitude) from a point to the river's line
export function toNile(lon, lat) {
  let d = Infinity; const cs = Math.cos(lat * Math.PI / 180);
  for (let i = 0; i < NILE.length - 1; i++) {
    const [ax, ay] = NILE[i], [bx, by] = NILE[i + 1], dx = (bx - ax) * cs, dy = by - ay, px = (lon - ax) * cs, py = lat - ay;
    const t = clamp01((px * dx + py * dy) / (dx * dx + dy * dy)); d = Math.min(d, Math.hypot(px - t * dx, py - t * dy));
  }
  return d;
}
// Upper Egypt: the narrow valley from the first cataract (Aswan) to Memphis; Lower Egypt: the delta
export const isUpper = (lon, lat) => lat >= ASWAN - 0.2 && lat < MEMPHIS_LAT && toNile(lon, lat) < 0.75;
export const isLower = (lon, lat) => lat >= MEMPHIS_LAT && lat <= 31.6 && lon > 29.6 && lon < 32.4 && (lat > 30.3 || toNile(lon, lat) < 0.9);
export const isKush = (lon, lat) => lat >= 16 && lat < ASWAN - 0.2 && toNile(lon, lat) < 0.8;
export const PLACES = [
  { key: 'giza', name: "吉萨", lon: 31.13, lat: 29.98, what: "大金字塔" },
  { key: 'memphis', name: "孟菲斯", lon: 31.25, lat: 29.85, what: "统一后的埃及的第一个都城" },
  { key: 'thebes', name: "底比斯", lon: 32.64, lat: 25.7, what: "新王国的都城；帝王谷" },
  { key: 'abusimbel', name: "阿布辛拜勒", lon: 31.63, lat: 22.34, what: "拉美西斯二世的神庙" },
  { key: 'kerma', name: "克尔迈", lon: 30.4, lat: 19.6, what: "库施早期的都城" },
  { key: 'napata', name: "纳帕塔", lon: 31.82, lat: 18.53, what: "库施征服埃及时的都城" },
  { key: 'meroe', name: "麦罗埃", lon: 33.75, lat: 16.94, what: "库施后来的都城，冶铁中心" },
];
export const UNITE = -3100;
// 3.2: Upper and Lower Egypt apart, then joined under one king (the loop)
export const UNI = { run: 12 };
export const united = c => { const u = frac(c / UNI.run); return smooth(0.35, 0.55, u) * (1 - smooth(0.9, 1, u)); };
// 3.6: Kush's army goes north to take Egypt, and back
export const KUSH = { run: 14, piye: -730, from: -747, to: -656, end: 350 };
export const kushU = c => frac(c / KUSH.run);
export const marchU = c => smooth(0.15, 0.6, kushU(c)) * (1 - smooth(0.88, 0.98, kushU(c)));

// ---------- 3.1 the year of the Nile: three seasons ----------
export const SEASONS = [[0, "阿赫特：泛滥季（6 月到 9 月）"], [0.36, "佩雷特：播种和生长季"], [0.7, "舍姆：收获季；河水水位低"]];
export const NILE_YEAR = { run: 15 };
export const nileU = c => frac(c / NILE_YEAR.run);
export const season = c => stepOf(SEASONS, nileU(c));
export const flood = c => { const u = nileU(c); return smooth(0.02, 0.16, u) * (1 - smooth(0.26, 0.38, u)); };
export const crops = c => { const u = nileU(c); return smooth(0.4, 0.68, u) * (1 - smooth(0.76, 0.86, u)); };
export const silt = c => smooth(0.12, 0.34, nileU(c)) * (1 - smooth(0.94, 1, nileU(c)));
// the shaduf (a bucket on a pivoting pole) lifts water in the dry seasons: one dip every SHADUF seconds
export const SHADUF = 2.5;
export const dip = c => { const u = nileU(c), on = smooth(0.4, 0.45, u) * (1 - smooth(0.92, 0.97, u)); return on * (0.5 - 0.5 * Math.cos(TAU * c / SHADUF)); };

// ---------- 3.3, 3.4 the pyramid, course by course; the weighing of the heart ----------
export const KHUFU = { y: -2560, h: 146.6, base: 230.3, blocks: 2.3e6, workers: [20000, 30000] };
export const DJOSER = -2650;
export const BUILD = { courses: 10, run: 24 };
export const buildU = c => frac(c / BUILD.run);
// courses laid so far (0 … courses), the casing that smooths the steps, and everything cleared at the end of the run
export const laid = c => BUILD.courses * smooth(0.04, 0.7, buildU(c));
export const casing = c => smooth(0.72, 0.84, buildU(c)) * (1 - smooth(0.93, 0.99, buildU(c)));
export const shown = c => 1 - smooth(0.93, 0.99, buildU(c));
export const HAUL = 3;                 // seconds for a block to go up the ramp
export const MUMMY_DAYS = 70;
export const SCALE = { run: 10 };
// the beam rocks, then comes to rest level: the heart weighs no more than the feather (the swing's period divides the run)
export const tilt = c => { const u = frac(c / SCALE.run); return 0.25 * Math.sin(TAU * c / 2.5) * smooth(0, 0.1, u) * (1 - smooth(0.45, 0.8, u)); };
export const CLASSES = [
  ["法老", "作为神王统治"],
  ["祭司和贵族", "侍奉神灵；管理政府和土地"],
  ['scribes', "记录，计算税收和收成"],
  ["工匠和商人", "建造、雕刻、绘画和做买卖"],
  ['farmers', "大多数人：种粮食，用粮食纳税，为王室工程干活"],
  ["被奴役的人", "常常是战俘"],
];
export const GODS = [["拉", "太阳神"], ["奥西里斯", "死者和来世之神"], ["伊西斯", "医药和魔法女神，奥西里斯的妻子"], ["阿努比斯", "木乃伊制作之神，长着豺头"]];

// ---------- 3.5 the kingdoms on a timeline, and the Rosetta Stone ----------
export const KINGDOMS = [
  { name: "古王国", from: -2686, to: -2160, what: "大金字塔的时代" },
  { name: "中王国", from: -2055, to: -1650, what: "埃及重新统一；贸易和建筑兴盛" },
  { name: "新王国", from: -1550, to: -1069, what: "一个帝国；哈特谢普苏特、拉美西斯二世" },
];
export const EVENTS = [
  { y: -3100, c: true, text: "纳尔迈统一上埃及和下埃及" },
  { y: -2560, c: true, text: "胡夫大金字塔" },
  { y: -1479, c: true, text: "哈特谢普苏特执政（至约公元前 1458 年）" },
  { y: -1279, text: "拉美西斯二世执政（至公元前 1213 年）" },
  { y: -730, c: true, text: "库施征服埃及" },
  { y: -332, text: "亚历山大大帝征服埃及" },
  { y: -196, text: "罗塞塔石碑上的法令" },
];
export const TL = { from: -3200, to: -100, run: 20 };
export const tlYear = c => TL.from + (TL.to - TL.from) * clamp01((frac(c / TL.run) - 0.04) / 0.86);
export const kingdomAt = y => KINGDOMS.find(K => y >= K.from && y < K.to);
export const eventAt = y => [...EVENTS].reverse().find(e => e.y <= y);
export const ROSETTA = { decree: -196, found: 1799, read: 1822, scripts: ['hieroglyphs', "世俗体", "希腊语"] };
export const HATSHEPSUT = { from: -1479, to: -1458 }, RAMSES = { from: -1279, to: -1213 };
