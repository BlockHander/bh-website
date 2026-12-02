// Conflict, crisis and reaction, c. 1648–1815: every date, number and name the pages, plates, readouts and questions
// use, and the clock of each scene. Pure functions; every run is 30 s and every loop closes on it. Dates: Britannica
// throughout; where historians' estimates differ (the estates' shares, the Terror's victims, the Grande Armée) the pages
// say "about" and name the estimate. Historical states are drawn on today's countries (europe/world hex maps), split
// by [lon, lat] rules: a schematic of who held what when, not a survey of borders.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.78, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const lerpTable = (xs, ys, x) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return ys[i - 1] + (ys[i] - ys[i - 1]) * (x - xs[i - 1]) / (xs[i] - xs[i - 1]); return ys[ys.length - 1]; };
// a date as a decimal year (1 January = .0)
export const D = (y, m = 1, d = 1) => y + (m - 1) / 12 + (d - 1) / 365;
const last = (list, y) => { let e = null; for (const v of list) if (v.y <= y + 1e-6) e = v; return e; };

export const PERIOD = { from: 1648, to: 1815, examShare: '10–15%' };
export const RUN = 30;

// ---------- the map rules: which old state a tile of today's Europe belonged to ----------
// the Rhine's longitude by latitude, Basel to the Dutch border: west of it is the "left bank"
export const rhine = lat => lerpTable([47.6, 49.0, 49.5, 50.0, 50.36, 50.94, 51.23, 51.85], [7.6, 8.2, 8.45, 8.27, 7.6, 6.96, 6.77, 6.1], lat);
export function region(t) {
  const c = t.country, { lon, lat } = t;
  if (c === 'France') return (lon > 5.8 && lat > 45.05 && lat < 46.5) || (lon > 6.85 && lat < 44.4) ? 'savoy' : 'france';
  if (c === 'Belgium') return 'belgium';
  if (c === 'Netherlands') return 'holland';
  if (c === 'Switzerland') return 'swiss';
  if (c === 'Germany') {
    if (lat > 49.0 && lon < rhine(lat)) return 'leftbank';
    if (lat > 53.75 && lon < 11.2) return 'holstein';
    if (lat > 53.9 && lon > 12.4 && lon < 14.5) return 'swpom';
    if (lat > 52.6 && lon < 11.0) return 'hanse';
    if (lon > 11.6 && lat > 51.6) return 'prussia';
    if (lat > 50.15 && lat < 51.6 && lon > 11.8) return 'saxony';
    if (lat < 50.4) return 'south';
    return 'westphalia';
  }
  if (c === 'Poland') {
    if (lat > 53.25 || (lon < 18.6 && lat < 51.35)) return 'prussia';
    if (lat < 50.3 && lon > 19.0) return 'galicia';
    if (lat < 51.3 && lon > 19.3) return 'wgalicia';
    return lon < 18.6 ? 'posen' : 'warsaw';
  }
  if (c === 'Russia' && lon < 23 && lat < 56) return 'prussia';
  if (c === 'Austria') return lon < 12.9 ? 'tyrol' : lat < 47.0 ? 'illyria' : 'austria';
  if (c === 'Slovenia') return 'illyria';
  if (c === 'Croatia') return lat < 44.6 ? 'dalmatia' : lon < 15.8 ? 'illyria' : 'austria';
  if (["चेकिया", "स्लोवाकिया", "हंगरी"].includes(c)) return 'austria';
  if (c === 'Ukraine' && lon < 26.4 && lat > 47.8) return 'austria';
  if (c === 'Romania' && lat > 45.6 && lon < 26) return 'austria';
  if (c === 'Serbia' && lat > 44.85) return 'austria';
  if (c === 'Italy') {
    if (lat < 38.35 && lon > 12) return 'sicily';
    if (lon < 9.9 && lat < 41.4) return 'sardinia';
    if (lat < 44.45 && lat > 43.7 && lon > 7.5 && lon < 10.0) return 'liguria';
    if (lon < 8.7 && lat >= 44.0) return 'piedmont';
    if (lat > 44.75 && lon > 10.9) return 'venetia';
    if (lat > 44.45 || (lat > 43.9 && lon > 11.3)) return 'cisalpine';
    if (lat > 42.3 && lon < 11.9) return 'tuscany';
    if (lat > 42.75 && lon > 12.6) return 'marches';
    if (lat > 41.25 && lon < 13.5) return 'rome';
    return 'naples';
  }
  if (c === 'Spain') return lon > 0.3 && lat > 40.6 ? 'catalonia' : 'spain';
  if (c === 'Portugal') return 'portugal';
  if (c === 'Denmark' || c === 'Norway') return c === 'Norway' ? 'norway' : 'denmark';
  if (['United Kingdom', "आयरलैंड"].includes(c)) return 'britain';
  if (['Russia', "बेलारूस", "लिथुआनिया", "लातविया", "एस्टोनिया", "मोल्दोवा"].includes(c) || c === 'Ukraine') return 'russia';
  if (c === 'Finland') return 'finland';
  if (c === 'Sweden') return 'sweden';
  return null;
}

// ---------- the cover and 5.6: France's Europe, 1789 → 1815, year by year ----------
// kind: emp France and the lands annexed to it (ruled from Paris), sat the dependent states (sister republics, kingdoms
// under Napoleon's family, the Confederation of the Rhine, the Duchy of Warsaw), ally states bound to France by defeat
// or treaty. Each region's course: [year from, kind] (null: not under France)
export const HOLD = {
  france: [[1789, 'emp']],
  savoy: [[D(1792, 11, 27), 'emp'], [D(1814, 5, 30), null]],
  belgium: [[D(1795, 10, 1), 'emp'], [D(1814, 2, 1), null]],
  leftbank: [[D(1797, 10, 17), 'emp'], [D(1814, 1, 15), null]],
  holland: [[D(1795, 1, 19), 'sat'], [D(1810, 7, 9), 'emp'], [D(1813, 11, 20), null]],
  swiss: [[D(1798, 4, 12), 'sat'], [D(1813, 12, 20), null]],
  piedmont: [[D(1798, 12, 9), 'sat'], [D(1799, 5, 26), null], [D(1800, 6, 14), 'sat'], [D(1802, 9, 11), 'emp'], [D(1814, 4, 20), null]],
  liguria: [[D(1797, 6, 14), 'sat'], [D(1805, 6, 4), 'emp'], [D(1814, 4, 20), null]],
  cisalpine: [[D(1797, 6, 29), 'sat'], [D(1799, 4, 28), null], [D(1800, 6, 14), 'sat'], [D(1814, 4, 20), null]],
  venetia: [[D(1805, 12, 26), 'sat'], [D(1814, 4, 20), null]],
  tuscany: [[D(1801, 3, 21), 'sat'], [D(1807, 12, 10), 'emp'], [D(1814, 4, 20), null]],
  marches: [[D(1808, 4, 2), 'sat'], [D(1814, 4, 20), null]],
  rome: [[D(1798, 2, 15), 'sat'], [D(1799, 9, 30), null], [D(1809, 5, 17), 'emp'], [D(1814, 4, 20), null]],
  naples: [[D(1799, 1, 23), 'sat'], [D(1799, 6, 13), null], [D(1806, 2, 15), 'sat'], [D(1815, 5, 20), null]],
  spain: [[D(1808, 6, 6), 'sat'], [D(1813, 6, 21), null]],
  catalonia: [[D(1808, 6, 6), 'sat'], [D(1812, 1, 26), 'emp'], [D(1814, 4, 20), null]],
  portugal: [[D(1807, 11, 30), 'sat'], [D(1808, 8, 30), null]],
  south: [[D(1805, 10, 1), 'ally'], [D(1806, 7, 12), 'sat'], [D(1813, 10, 19), null]],
  tyrol: [[D(1805, 12, 26), 'sat'], [D(1813, 10, 19), null]],
  westphalia: [[D(1806, 10, 27), 'sat'], [D(1813, 10, 19), null]],
  hanse: [[D(1806, 11, 19), 'sat'], [D(1810, 12, 13), 'emp'], [D(1814, 5, 30), null]],
  saxony: [[D(1806, 12, 11), 'sat'], [D(1813, 10, 19), null]],
  prussia: [[D(1807, 7, 9), 'ally'], [D(1813, 2, 28), null]],
  posen: [[D(1807, 7, 9), 'sat'], [D(1813, 2, 1), null]],
  warsaw: [[D(1807, 7, 9), 'sat'], [D(1813, 2, 1), null]],
  wgalicia: [[D(1809, 10, 14), 'sat'], [D(1813, 2, 1), null]],
  austria: [[D(1810, 3, 11), 'ally'], [D(1813, 8, 12), null]],
  illyria: [[D(1809, 10, 14), 'emp'], [D(1813, 10, 1), null]],
  dalmatia: [[D(1805, 12, 26), 'sat'], [D(1809, 10, 14), 'emp'], [D(1813, 12, 1), null]],
  denmark: [[D(1807, 10, 31), 'ally'], [D(1814, 1, 14), null]],
  norway: [[D(1807, 10, 31), 'ally'], [D(1814, 1, 14), null]],
  holstein: [[D(1807, 10, 31), 'ally'], [D(1814, 1, 14), null]],
};
export const holdAt = (key, y) => { const s = HOLD[key]; if (!s) return null; let k = null; for (const [a, v] of s) if (a <= y) k = v; return k; };
// the empire's clock: the years run fast to 1811, slow through 1812 (the march on Moscow), then on to Waterloo
const EMP_U = [0.04, 0.3, 0.42, 0.62, 0.8], EMP_Y = [1789, 1806, D(1812, 6, 1), D(1813, 1, 1), D(1815, 7, 1)];
export const EMP = { y0: 1789, y1: EMP_Y[4] };
export const empYear = c => { const u = frac(c / RUN); return u < 0.9 ? lerpTable(EMP_U, EMP_Y, u) : EMP.y1 + (EMP.y0 - EMP.y1) * smooth(0.9, 1, u); };
export const EMP_EVENTS = [
  { y: D(1789, 7, 14), text: "बास्तील का पतन; फ़्रांस में क्रांति" },
  { y: D(1792, 4, 20), text: "फ़्रांस ने ऑस्ट्रिया के विरुद्ध युद्ध की घोषणा की" },
  { y: D(1792, 9, 21), text: "राजतंत्र समाप्त: फ़्रांस गणराज्य बना" },
  { y: D(1795, 1, 19), text: "बटावियाई गणराज्य, पहला बहन गणराज्य" },
  { y: D(1797, 10, 17), text: "कैम्पो फ़ोर्मियो की संधि: ऑस्ट्रिया ने बेल्जियम सौंपा" },
  { y: D(1799, 11, 9), text: "ब्रूमेर: नेपोलियन प्रथम कौंसल के रूप में सत्ता हथियाता है" },
  { y: D(1801, 7, 15), text: "पोप पायस सप्तम के साथ कॉनकॉर्डेट" },
  { y: D(1804, 3, 21), text: "सिविल कोड जारी हुआ" },
  { y: D(1804, 12, 2), text: "नेपोलियन ने स्वयं को सम्राट का ताज पहनाया" },
  { y: D(1805, 10, 21), text: "ट्रफ़ाल्गर: ब्रिटेन ने समुद्र पर अपना नियंत्रण बनाए रखा" },
  { y: D(1805, 12, 2), text: "ऑस्टरलिट्ज़: ऑस्ट्रिया और रूस पराजित" },
  { y: D(1806, 7, 12), text: "राइन परिसंघ; पवित्र रोमन साम्राज्य का अंत (अगस्त)" },
  { y: D(1806, 11, 21), text: "बर्लिन आदेश: महाद्वीपीय प्रणाली" },
  { y: D(1807, 7, 7), text: "रूस और प्रशा के साथ तिल्सित की संधियाँ" },
  { y: D(1808, 5, 2), text: "मैड्रिड में विद्रोह; स्पेन में युद्ध" },
  { y: D(1809, 7, 6), text: "वाग्राम: ऑस्ट्रिया फिर पराजित" },
  { y: D(1810, 7, 9), text: "हॉलैंड मिला लिया गया: साम्राज्य अपने शिखर के निकट" },
  { y: D(1812, 6, 24), text: "ग्रांद आर्मे नीमन पार कर रूस में प्रवेश करती है" },
  { y: D(1812, 9, 14), text: "नेपोलियन मॉस्को में प्रवेश करता है" },
  { y: D(1812, 10, 19), text: "मॉस्को से वापसी शुरू" },
  { y: D(1812, 11, 26), text: "बेरेज़िना का पार करना" },
  { y: D(1813, 10, 16), text: "लाइपज़िग, राष्ट्रों का युद्ध" },
  { y: D(1814, 4, 6), text: "नेपोलियन का पदत्याग; एल्बा में निर्वासन" },
  { y: D(1815, 3, 1), text: "नेपोलियन लौटता है: सौ दिन" },
  { y: D(1815, 6, 18), text: "वाटरलू" },
];
export const empEvent = y => last(EMP_EVENTS, y);
// the battles, each pin rising in its year: red a French victory, blue a French defeat (or a rising against France)
export const BATTLES = [
  { key: 'marengo', name: "मारेंगो", y: D(1800, 6, 14), lon: 8.75, lat: 44.9, win: 1, text: "इटली में ऑस्ट्रिया पराजित" },
  { key: 'trafalgar', name: "ट्रफ़ाल्गर", y: D(1805, 10, 21), lon: -6.04, lat: 36.18, win: 0, text: "नेल्सन ने फ़्रांसीसी और स्पेनी बेड़ों को नष्ट किया" },
  { key: 'austerlitz', name: "ऑस्टरलिट्ज़", y: D(1805, 12, 2), lon: 16.76, lat: 49.13, win: 1, text: "ऑस्ट्रिया और रूस पराजित" },
  { key: 'jena', name: "येना", y: D(1806, 10, 14), lon: 11.59, lat: 50.93, win: 1, text: "प्रशा कुचला गया" },
  { key: 'friedland', name: "फ़्रीडलैंड", y: D(1807, 6, 14), lon: 21.0, lat: 54.45, win: 1, text: "रूस पराजित; तिल्सित में शांति" },
  { key: 'madrid', name: "मैड्रिड", y: D(1808, 5, 2), lon: -3.7, lat: 40.42, win: 0, text: "दोस मायो का विद्रोह; छापामार युद्ध" },
  { key: 'wagram', name: "वाग्राम", y: D(1809, 7, 6), lon: 16.56, lat: 48.3, win: 1, text: "ऑस्ट्रिया फिर पराजित" },
  { key: 'borodino', name: "बोरोदिनो", y: D(1812, 9, 7), lon: 35.82, lat: 55.52, win: 1, text: "मॉस्को के रास्ते पर एक महँगी जीत" },
  { key: 'leipzig', name: "लाइपज़िग", y: D(1813, 10, 16), lon: 12.37, lat: 51.34, win: 0, text: "राष्ट्रों का युद्ध" },
  { key: 'waterloo', name: "वाटरलू", y: D(1815, 6, 18), lon: 4.41, lat: 50.68, win: 0, text: "वेलिंग्टन और ब्लूशर ने सौ दिन समाप्त किए" },
];
// the march on Moscow and back, 1812, with the Grande Armée's strength as Charles Minard drew it (1869): about 422,000
// crossed the Niemen, about 100,000 reached Moscow, about 10,000 recrossed it
export const MARCH = { pts: [[23.9, 54.9], [25.3, 54.7], [28.0, 55.0], [30.2, 55.2], [32.05, 54.78], [35.8, 55.5], [37.6, 55.75]],
  go: [D(1812, 6, 24), D(1812, 9, 14)], back: [D(1812, 10, 19), D(1812, 12, 14)], out: 422000, moscow: 100000, home: 10000 };
// how far along the road the army is (0 the Niemen, 1 Moscow), and how many are left
export const marchU = y => y < MARCH.back[0] ? smooth(MARCH.go[0], MARCH.go[1], y) : 1 - smooth(MARCH.back[0], MARCH.back[1], y);
export const marchMen = y => y < MARCH.go[0] ? MARCH.out : y < MARCH.back[0] ? MARCH.out + (MARCH.moscow - MARCH.out) * smooth(MARCH.go[0], MARCH.go[1], y) : MARCH.moscow + (MARCH.home - MARCH.moscow) * smooth(MARCH.back[0], MARCH.back[1], y);
export const marchOn = y => y >= MARCH.go[0] - 0.02 && y <= MARCH.back[1] + 0.04;
export const CAPITALS = { paris: [2.35, 48.86], moscow: [37.6, 55.75], elba: [10.3, 42.78] };

// ---------- 5.1 the society of orders: France's three estates on the eve of 1789 (estimates; historians' figures vary) ----------
export const FRANCE_POP = 28;   // million, about, 1789
export const ESTATES = [
  { key: 'clergy', name: "प्रथम एस्टेट", who: "पादरी वर्ग", pop: 0.5, land: 10, deputies: 300, pal: 'blue' },
  { key: 'nobles', name: "द्वितीय एस्टेट", who: "कुलीन वर्ग", pop: 1.5, land: 25, deputies: 300, pal: 'dark' },
  { key: 'third', name: "तृतीय एस्टेट", who: "बाकी सब: किसान, श्रमिक, पूँजीपति वर्ग", pop: 98, land: 65, deputies: 600, pal: 'red' },
];
export const EG = { opened: D(1789, 5, 5), doubled: D(1788, 12, 27), assembly: D(1789, 6, 17), oath: D(1789, 6, 20), perPawn: 50, peoplePawns: 200 };
// the estates' run: the people (0–.2), the land they own (.2–.35), their deputies seated (.35–.5), the vote by order
// (.5–.65), the Third Estate walking out to form the National Assembly (.65–.8); hold; then all back (.9–1)
export const ESTU = { people: [0.03, 0.2], land: [0.2, 0.35], seat: [0.35, 0.5], order: [0.5, 0.62], assembly: [0.65, 0.8] };
export const estPhase = c => { const u = frac(c / RUN); return u < ESTU.land[0] ? 'people' : u < ESTU.seat[0] ? 'land' : u < ESTU.order[0] ? 'seat' : u < ESTU.assembly[0] ? 'order' : u < 0.9 ? 'assembly' : 'back'; };
export const estBack = c => 1 - smooth(0.9, 0.99, frac(c / RUN));
export const CRISIS = { debtShare: "लगभग आधे", americanWar: "एक अरब लिव्र से अधिक", notables: 1787, breadPeak: D(1789, 7, 14) };

// ---------- 5.2 and 5.3: the world of the sea powers, 1650 → 1815 ----------
// kind: brit Britain (red), fr France (blue), dutch the Dutch Republic (dark). Each region's course: [year, kind]
export const OVERSEAS = [
  { key: 'thirteen', name: "तेरह उपनिवेश", where: t => ['NH', 'MA', 'ME', 'RI', 'CT', 'PA', 'DE', 'MD', 'VA', 'VT'].includes(t.state), steps: [[1650, 'brit'], [D(1783, 9, 3), null]] },
  { key: 'newneth', name: "न्यू नीदरलैंड, फिर न्यूयॉर्क", where: t => ['NY', 'NJ'].includes(t.state), steps: [[1650, 'dutch'], [D(1664, 9, 8), 'brit'], [D(1783, 9, 3), null]] },
  { key: 'carolina', name: "कैरोलाइना और जॉर्जिया", where: t => ['NC', 'SC', 'GA'].includes(t.state), steps: [[1663, 'brit'], [D(1783, 9, 3), null]] },
  { key: 'ohio', name: "ओहायो क्षेत्र और महान झीलें", where: t => ['OH', 'IN', 'IL', 'MI', 'WI', 'KY', 'TN', 'WV', 'AL', 'MS'].includes(t.state), steps: [[1682, 'fr'], [D(1763, 2, 10), 'brit'], [D(1783, 9, 3), null]] },
  { key: 'louisiana', name: "लुइज़ियाना", where: t => ['LA', 'AR', 'MO', 'IA', 'MN', 'KS', 'NE', 'OK', 'SD', 'ND', 'MT', 'WY', 'CO'].includes(t.state), steps: [[1682, 'fr'], [D(1762, 11, 3), null], [D(1800, 10, 1), 'fr'], [D(1803, 4, 30), null]] },
  { key: 'florida', name: "फ़्लोरिडा", where: t => t.state === 'FL', steps: [[D(1763, 2, 10), 'brit'], [D(1783, 9, 3), null]] },
  { key: 'quebec', name: "कनाडा (न्यू फ़्रांस)", where: t => t.country === 'Canada' && t.lat < 52 && t.lon > -82 && t.lon < -62, steps: [[1650, 'fr'], [D(1763, 2, 10), 'brit']] },
  { key: 'acadia', name: "अकादिया (नोवा स्कोटिया)", where: t => t.country === 'Canada' && t.lon >= -67 && t.lon < -59 && t.lat < 47.5, steps: [[1650, 'fr'], [D(1713, 4, 11), 'brit']] },
  { key: 'newfoundland', name: "न्यूफ़ाउंडलैंड", where: t => t.country === 'Canada' && t.lon >= -59.5 && t.lat > 46.5 && t.lat < 52, steps: [[1650, 'brit']] },
  { key: 'hudson', name: "रूपर्ट्स लैंड (हडसन्स बे कंपनी)", where: t => t.country === 'Canada' && t.lat >= 52 && t.lat < 62 && t.lon > -105, steps: [[D(1670, 5, 2), 'brit']] },
  { key: 'guiana', name: "फ़्रांसीसी गुयाना", where: t => t.country === 'France' && t.lat < 10, steps: [[1664, 'fr']] },
  { key: 'suriname', name: 'Suriname', where: t => t.country === 'Suriname', steps: [[1667, 'dutch']] },
  { key: 'senegal', name: "सेनेगल (सेंट-लुइस)", where: t => t.country === 'Senegal', steps: [[1659, 'fr'], [D(1758, 5, 1), 'brit'], [D(1779, 1, 30), 'fr']] },
  { key: 'cape', name: "केप कॉलोनी", where: t => t.country === 'South Africa' && t.lat < -30 && t.lon < 26, steps: [[D(1652, 4, 6), 'dutch'], [D(1806, 1, 18), 'brit']] },
  { key: 'bengal', name: "बंगाल", where: t => (t.country === 'India' && t.lat > 21 && t.lon > 84.5) || t.country === 'Bangladesh', steps: [[D(1757, 6, 23), 'brit']] },
  { key: 'south', name: "दक्षिण भारत (कर्नाटक)", where: t => t.country === 'India' && t.lat < 15, steps: [[1749, 'fr'], [D(1761, 1, 15), null], [D(1799, 5, 4), 'brit']] },
  { key: 'india', name: "1805 तक शेष ब्रिटिश भारत", where: t => t.country === 'India' && t.lat >= 15 && !(t.lat > 21 && t.lon > 84.5) && !(t.lon < 75.5 && t.lat > 21) && t.lat < 30, steps: [[D(1803, 9, 11), 'brit']] },
  { key: 'ceylon', name: "सीलोन", where: t => t.country === 'Sri Lanka', steps: [[D(1658, 6, 1), 'dutch'], [D(1796, 2, 15), 'brit']] },
  { key: 'indies', name: "डच ईस्ट इंडीज़", where: t => t.country === 'Indonesia', steps: [[1650, 'dutch']] },
  { key: 'australia', name: "न्यू साउथ वेल्स", where: t => t.country === 'Australia' && t.lon > 141, steps: [[D(1788, 1, 26), 'brit']] },
];
export const overAt = (r, y) => { let k = null; for (const [a, v] of r.steps) if (a <= y) k = v; return k; };
export const GLOBE = { y0: 1650, y1: 1815 };
export const globeYear = c => GLOBE.y0 + (GLOBE.y1 - GLOBE.y0) * arc(frac(c / RUN), 0.04, 0.8, 0.9);
// 5.2: the trade routes, each its own power's colour (kind as above)
export const ROUTES = [
  { key: 'tri_brit', kind: 'brit', name: "ब्रिटेन का अटलांटिक त्रिकोण: निर्मित माल अफ़्रीका को, दास बनाए गए लोग जमैका को, चीनी घर को", short: "ब्रिटिश त्रिकोण", pts: [[-3, 53.4], [-10, 44], [-17, 21], [-8, 6], [2.5, 4.5], [-20, 6], [-45, 13], [-77, 17.5], [-74, 27], [-50, 41], [-20, 51], [-3, 53.4]] },
  { key: 'tri_fr', kind: 'fr', name: "फ़्रांस का अटलांटिक त्रिकोण: नांत से सेनेगल और ओइदा, सेंट-डोमिंग और फिर घर", short: "फ़्रांसीसी त्रिकोण", pts: [[-1.55, 47.2], [-14, 38], [-17.4, 14.7], [-6, 3], [2.1, 4.2], [-28, 8], [-60, 15], [-72.3, 19.8], [-58, 30], [-28, 43], [-1.55, 47.2]] },
  { key: 'voc', kind: 'dutch', name: "डच ईस्ट इंडिया कंपनी: एम्स्टर्डम, केप और बटाविया", short: "डच बटाविया की ओर", pts: [[4.9, 52.4], [-6, 47], [-17, 28], [-24, 2], [2, -30], [18.4, -35.5], [40, -39], [80, -36], [100, -20], [106.8, -6.1]] },
  { key: 'eic', kind: 'brit', name: "अंग्रेज़ी ईस्ट इंडिया कंपनी: लंदन से बंबई, मद्रास, कलकत्ता और कैंटन", short: "ब्रिटिश भारत और चीन की ओर", pts: [[0, 51.5], [-8, 46], [-21, 26], [-29, 0], [-5, -28], [18.4, -37], [48, -24], [60, 3], [72.8, 18.9], [78, 5.5], [80.3, 13.1], [88.3, 21.5], [93, 13], [98, 5], [104, 1.5], [110, 10], [113.3, 23.1]] },
];
// 5.2: the ports of the trade (pins; the sugar islands are too small for the map's tiles)
export const PORTS = [
  { name: "लिवरपूल", lon: -3, lat: 53.4, kind: 'brit' }, { name: "नांत", lon: -1.55, lat: 47.2, kind: 'fr' }, { name: "एम्स्टर्डम", lon: 4.9, lat: 52.4, kind: 'dutch' },
  { name: "ओइदा", lon: 2.1, lat: 6.35, kind: 'fr' }, { name: "जमैका", lon: -77.3, lat: 18.1, kind: 'brit' }, { name: "सेंट-डोमिंग", lon: -72.3, lat: 19.0, kind: 'fr' },
  { name: "बटाविया", lon: 106.8, lat: -6.1, kind: 'dutch' }, { name: "कलकत्ता", lon: 88.3, lat: 22.6, kind: 'brit' }, { name: "कैंटन", lon: 113.3, lat: 23.1, kind: 'brit' },
];
// 5.3: the battles of the rivalry, red a British victory, blue a French (or French-allied) one
export const RIVAL_PINS = [
  { key: 'plassey', name: "प्लासी", y: D(1757, 6, 23), lon: 88.25, lat: 23.8, win: 'brit', text: "रॉबर्ट क्लाइव ईस्ट इंडिया कंपनी के लिए बंगाल जीतता है" },
  { key: 'louisbourg', name: "लुईसबर्ग", y: D(1758, 7, 26), lon: -60.0, lat: 45.9, win: 'brit', text: "सेंट लॉरेंस की रक्षा करने वाला किला गिर गया" },
  { key: 'quebec', name: "क्यूबेक", y: D(1759, 9, 13), lon: -71.2, lat: 46.8, win: 'brit', text: "वोल्फ़ ने अब्राहम के मैदानों पर मोंकाल्म को हराया" },
  { key: 'pondicherry', name: "पांडिचेरी", y: D(1761, 1, 15), lon: 79.8, lat: 11.9, win: 'brit', text: "भारत में फ़्रांस का अड्डा आत्मसमर्पण करता है" },
  { key: 'yorktown', name: "यॉर्कटाउन", y: D(1781, 10, 19), lon: -76.5, lat: 37.2, win: 'fr', text: "वॉशिंगटन और रोशांबो, फ़्रांसीसी बेड़े के साथ, कॉर्नवालिस को आत्मसमर्पण पर विवश करते हैं" },
  { key: 'nile', name: "नील", y: D(1798, 8, 1), lon: 30.1, lat: 31.3, win: 'brit', text: "नेल्सन ने अबूकिर खाड़ी में नेपोलियन का बेड़ा डुबोया" },
  { key: 'trafalgar', name: "ट्रफ़ाल्गर", y: D(1805, 10, 21), lon: -6.04, lat: 36.18, win: 'brit', text: "नेल्सन ने फ़्रांसीसी और स्पेनी बेड़ों को नष्ट किया" },
];
// the wars of the "second Hundred Years' War" between Britain and France, and what each peace moved (Britannica)
export const WARS = [
  { a: 1688, b: 1697, name: "नौ वर्षीय युद्ध (राजा विलियम का युद्ध)", peace: "रिज़्विक, 1697", moved: "समुद्रपार बहुत कम; फ़्रांस विलियम तृतीय को मान्यता देता है" },
  { a: 1701, b: 1714, name: "स्पेनी उत्तराधिकार का युद्ध", peace: "यूट्रेख़्त, 1713", moved: "ब्रिटेन को जिब्राल्टर, मिनोर्का, नोवा स्कोटिया, न्यूफ़ाउंडलैंड, हडसन खाड़ी और असिएंतो मिले" },
  { a: 1740, b: 1748, name: "ऑस्ट्रियाई उत्तराधिकार का युद्ध", peace: "एक्स-ला-शापेल, 1748", moved: "जीते हुए प्रदेश लौटा दिए गए: मद्रास ब्रिटेन को, लूईबर्ग फ़्रांस को" },
  { a: 1756, b: 1763, name: "सात वर्षीय युद्ध", peace: "पेरिस, 1763", moved: "ब्रिटेन को कनाडा और मिसिसिपी के पूर्व की सारी भूमि मिली; फ़्रांस के पास भारत में केवल व्यापारिक चौकियाँ रहीं" },
  { a: 1778, b: 1783, name: "अमेरिकी स्वतंत्रता का युद्ध (1778 से फ़्रांस शामिल)", peace: "पेरिस और वर्साय, 1783", moved: "संयुक्त राज्य अमेरिका स्वतंत्र; फ़्रांस को थोड़ा मिला और उसका ऋण आसमान छू गया" },
  { a: 1793, b: 1815, name: "क्रांतिकारी और नेपोलियनी युद्ध (ब्रिटेन के साथ)", peace: "वियना और पेरिस, 1815", moved: "ब्रिटेन ने केप, सीलोन, माल्टा और अन्य अड्डे रखे" },
];
export const BRITAIN = { navAct: 1651, bank: 1694, union: 1707, union2: 1801, asientoYears: 30, hundredYears: [1689, 1815] };
// the Atlantic slave trade (the Slave Voyages database): about 12.5 million people embarked, 1501–1866
export const SLAVE_TRADE = { embarked: 12.5, from: 1501, to: 1866 };
export const rivalNow = y => last(RIVAL_PINS, y);
export const overNow = y => { let r = null, ry = -Infinity; for (const o of OVERSEAS) for (const [a] of o.steps) if (a <= y && a > ry && a > GLOBE.y0) { r = o; ry = a; } return r ? { o: r, y: ry, k: overAt(r, ry) } : null; };

// ---------- 5.4 the Revolution on one strip, 1789–1799, and the guillotine ----------
// phase: lib the liberal phase (blue), rad the radical republic and the Terror (red), dir Thermidor and the Directory (dark)
export const PHASES = [
  { key: 'lib', a: D(1789, 5, 5), b: D(1792, 8, 10), name: "उदार चरण: एक संवैधानिक राजतंत्र" },
  { key: 'rad', a: D(1792, 8, 10), b: D(1794, 7, 27), name: "उग्र गणराज्य और आतंक का राज" },
  { key: 'dir', a: D(1794, 7, 27), b: D(1799, 11, 9), name: "थर्मिडोर और निदेशक मंडल" },
];
export const phaseAt = y => PHASES.find(p => y >= p.a && y < p.b) || (y < PHASES[0].a ? null : PHASES[2]);
// up: acts of the assemblies and governments; down: the crowds, the women and the war
export const REV = [
  { y: D(1789, 5, 5), short: 'Estates-General', up: 1, text: "एस्टेट्स-जनरल वर्साय में खुलती है (5 मई)" },
  { y: D(1789, 6, 20), short: "टेनिस कोर्ट की शपथ", up: 1, text: "राष्ट्रीय सभा शपथ लेती है कि जब तक फ़्रांस को संविधान नहीं मिलता वह भंग नहीं होगी (20 जून)" },
  { y: D(1789, 7, 14), short: "बास्तील", up: -1, text: "पेरिस की भीड़ बास्तील पर धावा बोलती है (14 जुलाई)" },
  { y: D(1789, 8, 4), short: "4 अगस्त", up: 1, text: "सभा सामंती विशेषाधिकार समाप्त करती है (4 अगस्त की रात)" },
  { y: D(1789, 8, 26), short: "मनुष्य के अधिकार", up: 1, text: "मनुष्य और नागरिक के अधिकारों की घोषणा (26 अगस्त)" },
  { y: D(1789, 10, 5), short: "वर्साय की ओर कूच", up: -1, text: "पेरिस की महिलाएँ वर्साय की ओर कूच करती हैं और राजा को पेरिस ले आती हैं (5–6 अक्तूबर)" },
  { y: D(1790, 7, 12), short: "पादरी वर्ग का नागरिक संविधान", up: 1, text: "पादरी वर्ग का नागरिक संविधान (12 जुलाई)" },
  { y: D(1791, 6, 20), short: "वारेन", up: -1, text: "राजपरिवार भाग निकलता है और वारेन में पकड़ा जाता है (20–21 जून)" },
  { y: D(1791, 9, 3), short: "संविधान", up: 1, text: "1791 का संविधान: एक संवैधानिक राजतंत्र" },
  { y: D(1791, 9, 15), short: "दे गुज", up: -1, text: "ओलिम्प दे गूज़, स्त्री और महिला नागरिक के अधिकारों की घोषणा" },
  { y: D(1792, 4, 20), short: 'war', up: -1, text: "फ़्रांस ऑस्ट्रिया के विरुद्ध युद्ध की घोषणा करता है (20 अप्रैल)" },
  { y: D(1792, 9, 21), short: "गणराज्य", up: 1, text: "कन्वेंशन राजतंत्र समाप्त करता है (21 सितंबर)" },
  { y: D(1793, 1, 21), short: "लुई सोलहवाँ", up: 1, text: "लुई सोलहवें को गिलोटिन पर चढ़ाया गया (21 जनवरी)", blade: 1 },
  { y: D(1793, 4, 6), short: "समिति", up: 1, text: "लोक सुरक्षा समिति बनी (6 अप्रैल)" },
  { y: D(1793, 5, 10), short: "महिला समाज", up: -1, text: "क्रांतिकारी गणतंत्रवादी महिलाओं का समाज स्थापित हुआ (10 मई)" },
  { y: D(1793, 8, 23), short: "सामूहिक भर्ती (levée en masse)", up: -1, text: "सामूहिक भर्ती (levée en masse): 18 से 25 वर्ष का हर अविवाहित पुरुष बुलाया गया (23 अगस्त)" },
  { y: D(1793, 9, 17), short: "संदिग्ध", up: 1, text: "संदिग्धों का कानून (17 सितंबर); सामान्य अधिकतम कीमतें और मज़दूरी तय करता है (29 सितंबर)" },
  { y: D(1793, 10, 16), short: 'Marie-Antoinette', up: 1, text: "मैरी एंत्वानेत को गिलोटिन पर चढ़ाया गया (16 अक्तूबर)", blade: 1 },
  { y: D(1793, 10, 30), short: "क्लब प्रतिबंधित", up: -1, text: "कन्वेंशन महिलाओं के राजनीतिक क्लबों पर प्रतिबंध लगाता है (30 अक्तूबर)" },
  { y: D(1793, 11, 10), short: "तर्क", up: -1, text: "नोत्र-दाम में तर्क का उत्सव: ईसाइयत-विरोधी अभियान (10 नवंबर)" },
  { y: D(1794, 2, 4), short: "दासता समाप्त", up: 1, text: "कन्वेंशन उपनिवेशों में दासता समाप्त करता है (4 फ़रवरी)" },
  { y: D(1794, 4, 5), short: "दांतों", up: 1, text: "जॉर्ज दांतों को गिलोटिन पर चढ़ाया गया (5 अप्रैल)", blade: 1 },
  { y: D(1794, 7, 28), short: "रोबेस्पियर", up: 1, text: "थर्मिडोर: रोबेस्पियर का पतन (27 जुलाई) और उसे गिलोटिन पर चढ़ाया गया (28 जुलाई)", blade: 1 },
  { y: D(1795, 11, 2), short: "निदेशक मंडल", up: 1, text: "तृतीय वर्ष के संविधान के अंतर्गत निदेशक मंडल सत्ता सँभालता है" },
  { y: D(1799, 11, 9), short: "ब्रूमेर", up: 1, text: "18 ब्रूमेर: नेपोलियन का तख़्तापलट" },
];
export const TERROR = { y0: 1789, y1: 1800 };
export const terrorYear = c => TERROR.y0 + (TERROR.y1 - TERROR.y0) * arc(frac(c / RUN), 0.03, 0.85, 0.9);
export const revNow = y => last(REV, y);
// the blade falls in the half-year after each of the four executions marked, then is hauled back up
export const bladeDown = y => { let d = 0; for (const e of REV) if (e.blade) d = Math.max(d, smooth(e.y, e.y + 0.04, y) * (1 - smooth(e.y + 0.12, e.y + 0.3, y))); return d; };
// the Terror's death sentences carried out, by class (Donald Greer, The Incidence of the Terror, 1935, Table VI;
// summary executions and most of the Vendée's dead are not counted; the rest of the 100% are of unknown class)
export const GREER = { total: 16594, rows: [["श्रमिक वर्ग", 31.25], ['peasants', 28], ["उच्च मध्यम वर्ग", 14], ["निम्न मध्यम वर्ग", 10.5], ['nobility', 8.25], ['clergy', 6.5]] };
export const DEPARTMENTS = 83;
export const LEVEE = { ages: [18, 25] };

// ---------- 5.5 the debate: the Revolution's friends and critics in print; Haiti ----------
export const DEBATE = [
  { key: 'sieyes', who: "आबे सीएस", title: "तृतीय एस्टेट क्या है?", y: D(1789, 1, 15), side: 1, idea: "तृतीय एस्टेट ही राष्ट्र है" },
  { key: 'burke', who: "एडमंड बर्क", title: "फ़्रांस में क्रांति पर चिंतन", y: D(1790, 11, 1), side: 0, idea: "समाज को परंपरा थामे रखती है, अमूर्त अधिकार नहीं" },
  { key: 'wollmen', who: "मैरी वॉलस्टोनक्राफ़्ट", title: "मनुष्यों के अधिकारों का समर्थन", y: D(1790, 11, 29), side: 1, idea: "बर्क को उत्तर: अधिकार तर्क पर टिके हैं" },
  { key: 'paine', who: "थॉमस पेन", title: "मनुष्य के अधिकार", y: D(1791, 3, 13), side: 1, idea: "हर पीढ़ी अपनी सरकार को नए सिरे से गढ़ सकती है" },
  { key: 'gouges', who: "ओलांप दे गुज", title: "महिला और महिला नागरिक के अधिकारों की घोषणा", y: D(1791, 9, 15), side: 1, idea: "महिलाएँ स्वतंत्र पैदा होती हैं और अधिकारों में समान हैं" },
  { key: 'wollwoman', who: "मैरी वॉलस्टोनक्राफ़्ट", title: "स्त्री अधिकारों का प्रमाणन (A Vindication of the Rights of Woman)", y: D(1792, 1, 15), side: 1, idea: "स्त्रियों के लिए शिक्षा और समान अधिकार" },
  { key: 'regicide', who: "एडमंड बर्क", title: "राजहंता शांति पर पत्र", y: D(1796, 10, 20), side: 0, idea: "राजहंता गणराज्य के साथ कोई शांति नहीं" },
  { key: 'maistre', who: "जोसेफ़ दे मेस्त्र", title: "फ़्रांस पर विचार", y: D(1796, 12, 1), side: 0, idea: "क्रांति एक दैवी दंड है; सिंहासन और वेदी को लौटना होगा" },
  { key: 'barruel', who: "ऑगस्तिन बारुएल", title: "जैकोबिनवाद के इतिहास को स्पष्ट करने वाले संस्मरण", y: D(1797, 6, 1), side: 0, idea: "क्रांति एक षड्यंत्र थी" },
];
export const DEB = { y0: 1788.5, y1: 1805 };
export const debYear = c => DEB.y0 + (DEB.y1 - DEB.y0) * arc(frac(c / RUN), 0.03, 0.82, 0.9);
export const debNow = y => last(DEBATE, y);
// Saint-Domingue in 1789 (Britannica; estimates vary), and the revolution there
export const SAINT_DOMINGUE = { enslaved: 500000, white: 30000, free: 28000 };
export const HAITI = { revolt: D(1791, 8, 22), abolition: D(1794, 2, 4), leclerc: D(1802, 2, 1), toussaintDied: D(1803, 4, 7), flag: D(1803, 5, 18), independence: D(1804, 1, 1) };

// ---------- 5.6 Napoleon's France ----------
export const NAPOLEON = { born: 1769, brumaire: D(1799, 11, 9), concordat: D(1801, 7, 15), code: D(1804, 3, 21), emperor: D(1804, 12, 2), berlin: D(1806, 11, 21), hre: D(1806, 8, 6), tilsit: D(1807, 7, 7), abdicate: D(1814, 4, 6), waterloo: D(1815, 6, 18), died: 1821, plebiscite: 1802 };

// ---------- 5.7 the Congress of Vienna: the 1815 map, gain by gain (Britannica) ----------
// who: the power that gained, what: the lands, where(t): its tiles; at: when its tiles rise in the run (fraction)
export const GAINS = [
  { key: 'russia', who: 'Russia', what: "वारसॉ की डची का अधिकांश भाग, ज़ार के अधीन पोलैंड के राज्य के रूप में; फ़िनलैंड (1809 में लिया गया)", at: 0.08,
    where: t => t.country === 'Finland' || (t.country === 'Poland' && ['warsaw', 'wgalicia'].includes(region(t))) },
  { key: 'prussia', who: "प्रशिया", what: "राइनलैंड और वेस्टफ़ालिया, सैक्सनी के दो-पाँचवें भाग, पोज़ेन और स्वीडिश पोमेरानिया", at: 0.17,
    where: t => { const r = region(t); return r === 'posen' || r === 'swpom' || (r === 'leftbank' && (t.lat > 49.6 || t.lon < 7.3)) || (r === 'westphalia' && t.lat > 50.3 && t.lat < 52.4 && t.lon < 9.5) || (r === 'saxony' && t.lat > 51.15); } },
  { key: 'austria', who: 'Austria', what: "लोम्बार्डी और वेनेशिया, इलीरिया और डालमेशिया, टायरोल और ज़ाल्ज़बुर्ग", at: 0.26,
    where: t => { const r = region(t); return r === 'venetia' || (r === 'cisalpine' && t.lat > 44.95 && t.lon > 8.7) || r === 'illyria' || r === 'dalmatia' || r === 'tyrol'; } },
  { key: 'netherlands', who: "नीदरलैंड", what: "ऑस्ट्रियाई नीदरलैंड (बेल्जियम): फ़्रांस का उत्तर का रास्ता रोकने के लिए एक राज्य", at: 0.35, where: t => region(t) === 'belgium' },
  { key: 'sardinia', who: 'Piedmont-Sardinia', what: "जेनोआ, और सेवॉय व नीस वापस: फ़्रांस के दक्षिण-पूर्व में एक अवरोध", at: 0.44, where: t => ['liguria', 'savoy'].includes(region(t)) },
  { key: 'sweden', who: 'Sweden', what: "नॉर्वे, डेनमार्क से (कील की संधि, 1814)", at: 0.53, where: t => t.country === 'Norway' },
];
// Britain took no land in Europe but bases at sea: pins (the Cape and Ceylon are off this map)
export const BRIT_BASES = [{ name: "माल्टा", lon: 14.4, lat: 35.9 }, { name: "आयोनियाई द्वीप", lon: 19.9, lat: 39.6 }, { name: "हेलिगोलैंड", lon: 7.9, lat: 54.18 }];
export const BRIT_AT = 0.62;
// legitimacy: the dynasties restored, pins rising last
export const RESTORED = [
  { name: "पेरिस", who: "लुई अठारहवाँ", lon: 2.35, lat: 48.86 },
  { name: "मैड्रिड", who: "फ़र्डिनेंड सप्तम", lon: -3.7, lat: 40.42 },
  { name: 'Naples', who: "फ़र्डिनेंड चतुर्थ (दो सिसिलियों के फ़र्डिनेंड प्रथम)", lon: 14.27, lat: 40.85 },
  { name: "तूरिन", who: "विक्टर इमैनुएल प्रथम", lon: 7.69, lat: 45.07 },
  { name: 'Rome', who: "पोप पायस सप्तम", lon: 12.5, lat: 41.9 },
];
export const REST_AT = 0.7;
// the great powers' own lands (dark): Britain, Russia, Austria, Prussia
export const powerOf = t => { const r = region(t); return r === 'britain' ? "ब्रिटेन" : r === 'russia' ? 'Russia' : ['austria', 'galicia'].includes(r) ? 'Austria' : r === 'prussia' ? "प्रशिया" : null; };
export const vienU = (c, at) => { const u = frac(c / RUN); return smooth(at, at + 0.07, u) * (1 - smooth(0.9, 0.98, u)); };
export const VIENNA = { open: D(1814, 9, 1), finalAct: D(1815, 6, 9), paris1: D(1814, 5, 30), paris2: D(1815, 11, 20), holy: D(1815, 9, 26), quadruple: D(1815, 11, 20), indemnity: 700, occupationYears: 5, confed: 39, carlsbad: 1819, aixla: 1818 };
export const vienNow = c => { const u = frac(c / RUN); let g = null; for (const x of GAINS) if (u >= x.at + 0.03 && u < 0.9) g = x; if (u >= BRIT_AT + 0.03 && u < 0.9) g = { who: "ब्रिटेन", what: "माल्टा, आयोनियाई द्वीप, हेलिगोलैंड, केप और सीलोन" }; if (u >= REST_AT + 0.03 && u < 0.9) g = { who: "वैधता", what: "पुराने राजवंश बहाल" }; return g; };

// ---------- 5.8 Romanticism and revival ----------
export const ROMANTIC = [
  { y: 1738, who: "जॉन वेस्ली", what: "एल्डर्सगेट में उसका मन-परिवर्तन (24 मई); उससे मेथोडिज़्म बढ़ा" },
  { y: 1761, who: "ज्याँ-जाक रूसो", what: "जूली, या नई हेलोईस, भावनाओं का एक उपन्यास" },
  { y: 1762, who: "ज्याँ-जाक रूसो", what: "एमील: बच्चे को प्रकृति और भावना के द्वारा शिक्षित करो" },
  { y: 1774, who: "योहान वोल्फ़गांग फ़ॉन गेटे", what: "युवा वेर्थर के दुख" },
  { y: 1798, who: "विलियम वर्ड्सवर्थ और सैमुएल टेलर कोलरिज", what: "लिरिकल बैलेड्स" },
  { y: 1802, who: "फ़्रांस्वा-रेने दे शातोब्रियां", what: "ईसाइयत की प्रतिभा" },
  { y: 1804, who: "लुडविग फ़ान बीथोवेन", what: "एरोइका सिम्फ़नी (क्र. 3), पहले नेपोलियन के लिए सोची गई" },
  { y: 1814, who: "फ़्रांसिस्को गोया", what: "3 मई 1808: मैड्रिड के विद्रोहियों को गोली मारते फ़्रांसीसी सैनिक" },
  { y: 1818, who: "काज़्पार डाविड फ़्रीडरिष", what: "कोहरे के सागर के ऊपर पथिक (लगभग 1818)" },
];
export const WESLEY = { born: 1703, aldersgate: 1738, fieldPreaching: 1739, died: 1791 };
export const ROMAN = { fog: RUN / 3, sway: RUN / 10 };   // the fog crosses three times a run; the crowd sways ten

// ---------- 5.9 the period on one strip, 1648–1815 ----------
export const LONG = { from: 1640, to: 1820 };
export const longYear = c => LONG.from + (LONG.to - LONG.from) * arc(frac(c / RUN), 0.03, 0.85, 0.9);
// kind: war wars and revolutions (red, above), order treaties, settlements and reforms (blue, below)
export const LONG_EVENTS = [
  { y: 1648, kind: 'order', short: "वेस्टफ़ालिया", text: "वेस्टफ़ालिया की शांति: संप्रभु राज्य और शक्ति-संतुलन" },
  { y: 1651, kind: 'order', short: "नौवहन अधिनियम", text: "इंग्लैंड का नौवहन अधिनियम: औपनिवेशिक व्यापार अंग्रेज़ी जहाज़ों में" },
  { y: 1652, kind: 'war', short: "ऐंग्लो-डच युद्ध", text: "पहला ऐंग्लो-डच युद्ध (1652–1654)" },
  { y: 1688, kind: 'war', short: "गौरवपूर्ण क्रांति", text: "गौरवपूर्ण क्रांति: ताज के ऊपर संसद" },
  { y: 1713, kind: 'order', short: "उट्रेक्ट", text: "यूट्रेख़्त की शांति" },
  { y: 1740, kind: 'war', short: "ऑस्ट्रियाई उत्तराधिकार", text: "प्रशा का फ़्रेडरिक द्वितीय सिलेसिया हथिया लेता है" },
  { y: 1756, kind: 'war', short: "सात वर्षीय युद्ध", text: "सप्तवर्षीय युद्ध आरंभ" },
  { y: 1763, kind: 'order', short: "पेरिस", text: "पेरिस की संधि: ब्रिटेन को कनाडा मिला" },
  { y: 1772, kind: 'war', short: "पोलैंड का विभाजन", text: "पोलैंड का प्रथम विभाजन (1772; फिर 1793, 1795)" },
  { y: 1776, kind: 'war', short: "अमेरिकी स्वतंत्रता", text: "अमेरिकी स्वतंत्रता की घोषणा" },
  { y: 1789, kind: 'war', short: "फ़्रांसीसी क्रांति", text: "फ़्रांसीसी क्रांति" },
  { y: 1793, kind: 'war', short: "आतंक का राज", text: "लुई सोलहवें को फाँसी; आतंक का राज" },
  { y: 1801, kind: 'order', short: "कॉनकॉर्डेट", text: "पोप के साथ नेपोलियन का कॉनकॉर्डेट" },
  { y: 1804, kind: 'order', short: "सिविल कोड", text: "नेपोलियनी संहिता" },
  { y: 1804, kind: 'war', short: "हैती", text: "हैती स्वतंत्र" },
  { y: 1812, kind: 'war', short: 'Russia', text: "रूस पर आक्रमण" },
  { y: 1815, kind: 'order', short: "वियना", text: "वियना कांग्रेस का अंतिम अधिनियम" },
];
export const longNow = y => last(LONG_EVENTS, y);
export const LONG_SPANS = [
  { a: 1701, b: 1714, name: "स्पेनी उत्तराधिकार का युद्ध", kind: 'war' }, { a: 1756, b: 1763, name: "सात वर्षीय युद्ध", kind: 'war' },
  { a: 1789, b: 1799, name: "फ़्रांसीसी क्रांति", kind: 'war' }, { a: 1799, b: 1815, name: "नेपोलियन", kind: 'war' },
];
export const PRACTICE = {};   // the paid questions are in problems/crisis.mjs
