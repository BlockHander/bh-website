// 20th-Century Global Conflicts, c. 1914–present: every date, number and name the pages, plates, readouts and
// questions use, and the clock of each scene. Pure functions; every run is 30 s and every loop closes on it. Dates are
// fractional years (D). Borders are drawn on modern countries' tiles, so every map is a schematic of who held what, not
// a survey; where historians' estimates differ (death tolls above all) the range is kept and the pages say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.78, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
// a date as a fractional year, and back
export const D = (y, m = 1, d = 1) => y + (Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 1)) / (Date.UTC(y + 1, 0, 1) - Date.UTC(y, 0, 1));
const MONTHS = ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
const ymd = t => { const y = Math.floor(t), ms = Date.UTC(y, 0, 1) + (t - y) * (Date.UTC(y + 1, 0, 1) - Date.UTC(y, 0, 1)), d = new Date(ms); return [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()]; };
export const dayText = t => { const [y, m, d] = ymd(t); return `${d} ${MONTHS[m]} ${y}`; };
export const monthText = t => { const [y, m] = ymd(t); return `${MONTHS[m]} ${y}`; };
export const RUN = 30;
// the moment a reader with reduced motion sees (and the still): 0.85 of every run, when every scene is fully drawn
export const STILL = 0.85 * RUN;
export const last = (list, t) => { let e = null; for (const v of list) if (v.t <= t + 1e-6) e = v; return e; };
// even–odd point in polygon on [lon, lat] pairs (maps.js has the same; this file must not load three.js)
export function inPoly(poly, lon, lat) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++)
    if ((poly[i][1] > lat) !== (poly[j][1] > lat) && lon < (poly[j][0] - poly[i][0]) * (lat - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c;
  return c;
}
const isIn = (...names) => t => names.includes(t.country);
// a status (a palette name or null) from dated steps [[date, status], …], eased over w years: how much of `s` at t
export const status = (steps, s, t, w = 0.05) => { let v = 0, prev = 0; for (const [d, st] of steps) { const now = st === s ? 1 : 0; v += (now - prev) * smooth(d, d + w, t); prev = now; } return v; };

export const UNIT = { share: '10–15%', from: 1914 };
const AH_LANDS = ["ऑस्ट्रिया", "हंगरी", 'Czechia', "स्लोवाकिया", "स्लोवेनिया", 'Croatia', "बोस्निया और हर्ज़े."];
const RU_LANDS = ['Russia', "फ़िनलैंड", "एस्टोनिया", 'Latvia', 'Lithuania', 'Belarus', 'Ukraine', "मोल्दोवा", "जॉर्जिया", "आर्मीनिया", "अज़रबैजान", "कज़ाख़स्तान"];
const YUGO = ["स्लोवेनिया", 'Croatia', "बोस्निया और हर्ज़े.", 'Serbia', 'Montenegro', 'Kosovo', 'Macedonia'];
const BALTIC = ["एस्टोनिया", 'Latvia', 'Lithuania'];
const USSR = ['Russia', 'Ukraine', 'Belarus', "कज़ाख़स्तान", "जॉर्जिया", "आर्मीनिया", "अज़रबैजान"];

// ---------- 8.1 Europe goes to war: the blocs, the July crisis, the Western Front, 1914–1918 ----------
// the clock: the first part of the arc runs Sarajevo to the front's setting (late November 1914), the rest the war
export const FRONTCLOCK = { a0: D(1914, 6, 28), a1: D(1914, 11, 22), b1: D(1918, 11, 11), split: 0.42 };
export const frontDate = c => { const k = arc(frac(c / RUN), 0.03, 0.8, 0.9), s = FRONTCLOCK.split; return k < s ? FRONTCLOCK.a0 + (FRONTCLOCK.a1 - FRONTCLOCK.a0) * k / s : FRONTCLOCK.a1 + (FRONTCLOCK.b1 - FRONTCLOCK.a1) * (k - s) / (1 - s); };
// which state held a tile in 1914 (modern countries split where 1914's borders ran; approximate)
export function polity1914(t) {
  const c = t.country, { lon, lat } = t;
  if (c === 'Germany' || (c === 'Russia' && lon < 23 && lat < 56)) return 'de';
  if (c === 'Poland') return (lat > 53.2 && lon < 22.8) || lon < 17.8 || (lat < 51.3 && lon < 19.2) ? 'de' : lat < 50.4 && lon >= 19.2 ? 'ah' : 'ru';
  if (c === 'Lithuania' && lon < 21.6 && lat > 55.3) return 'de';   // Memel
  if (AH_LANDS.includes(c)) return 'ah';
  if (c === 'Ukraine') return (lon < 26.4 && lat > 47.8) || (lon < 24.2 && lat < 48.8) ? 'ah' : 'ru';
  if (c === 'Romania') return (lat > 45.6 && lon < 26) || lon < 22.4 ? 'ah' : 'ro';
  if (c === 'Serbia') return lat > 44.85 ? 'ah' : 'rs';
  if (c === 'Kosovo' || c === 'Macedonia') return 'rs';
  if (c === 'Montenegro') return 'me';
  if (c === 'Italy') return (lat > 45.75 && lon > 10.5 && lon < 12.3) || (lon > 13.3 && lat > 45.5) ? 'ah' : 'it';
  if (c === 'France') return lon > 5.9 && lat > 47.4 && lat < 49.6 ? 'de' : 'fr';
  if (c === 'Denmark') return lat < 55.5 && lon < 10 ? 'de' : 'dk';
  if (c === 'Turkey') return lon > 41.6 && lat > 40.2 ? 'ru' : 'ot';
  if (["सीरिया", "इराक़", "जॉर्डन", "लेबनान"].includes(c)) return 'ot';
  if (c === 'Greece') return lon > 24.6 && lat > 40.75 && lat < 41.8 ? 'bg' : 'gr';
  if (c === 'Bulgaria') return lat > 43.4 && lon > 26.8 ? 'ro' : 'bg';
  if (RU_LANDS.includes(c)) return 'ru';
  if (['United Kingdom', "आयरलैंड"].includes(c)) return 'uk';
  return { Belgium: 'be', Portugal: 'pt' }[c] || null;
}
// each state's course: [date, side, level] (red: the Central Powers' bloc; blue: the Entente's; 0.4 allied in peace,
// 1 at war). Italy, in the Triple Alliance, stays out in 1914 and joins the Allies in 1915; Russia leaves in 1918. The
// defeated stay red to the armistice, so the end of the run shows both blocs.
export const SIDES = {
  de: { name: 'Germany', cap: [13.4, 52.5], steps: [[1914, 'red', 0.4], [D(1914, 8, 1), 'red', 1]] },
  ah: { name: "ऑस्ट्रिया-हंगरी", cap: [16.4, 48.2], steps: [[1914, 'red', 0.4], [D(1914, 7, 28), 'red', 1]] },
  it: { name: 'Italy', cap: [12.5, 41.9], steps: [[1914, 'red', 0.4], [D(1914, 8, 3), null, 0], [D(1915, 5, 23), 'blue', 1]] },
  ot: { name: "उस्मानी साम्राज्य", cap: [28.97, 41.0], steps: [[D(1914, 8, 2), 'red', 0.4], [D(1914, 10, 29), 'red', 1]] },
  bg: { name: 'Bulgaria', cap: [23.3, 42.7], steps: [[D(1915, 10, 14), 'red', 1]] },
  fr: { name: 'France', cap: [2.35, 48.86], steps: [[1914, 'blue', 0.4], [D(1914, 8, 3), 'blue', 1]] },
  ru: { name: 'Russia', cap: [30.3, 59.9], steps: [[1914, 'blue', 0.4], [D(1914, 8, 1), 'blue', 1], [D(1918, 3, 3), null, 0]] },
  uk: { name: "ब्रिटेन", cap: [-0.13, 51.5], steps: [[1914, 'blue', 0.4], [D(1914, 8, 4), 'blue', 1]] },
  rs: { name: 'Serbia', cap: [20.46, 44.8], steps: [[D(1914, 7, 28), 'blue', 1]] },
  me: { name: 'Montenegro', cap: [18.9, 42.4], steps: [[D(1914, 8, 6), 'blue', 1]] },
  be: { name: "बेल्जियम", cap: [4.35, 50.85], steps: [[D(1914, 8, 4), 'blue', 1]] },
  pt: { name: "पुर्तगाल", cap: [-9.1, 38.7], steps: [[D(1916, 3, 9), 'blue', 1]] },
  ro: { name: 'Romania', cap: [26.1, 44.4], steps: [[D(1916, 8, 27), 'blue', 1], [D(1918, 5, 7), null, 0], [D(1918, 11, 10), 'blue', 1]] },
  gr: { name: 'Greece', cap: [23.7, 37.98], steps: [[D(1917, 6, 30), 'blue', 1]] },
};
// a side's level for a state at date t: each step eases in over w years from its date
export function sideLevel(steps, side, t, w = 0.012) {
  let v = 0, prev = 0;
  for (const [d, s, l] of steps) { const now = s === side ? l : 0; v += (now - prev) * smooth(d, d + w, t); prev = now; }
  return v;
}
// the alliances behind the blocs (Britannica)
export const ALLIANCES = [
  { year: 1879, name: "द्वि-संधि (ड्यूअल अलायंस)", who: "जर्मनी और ऑस्ट्रिया-हंगरी" },
  { year: 1882, name: "त्रिपक्षीय गठबंधन", who: "इटली जर्मनी और ऑस्ट्रिया-हंगरी के साथ जुड़ता है" },
  { year: 1894, name: "फ़्रांस-रूस संधि", who: "फ़्रांस और रूस" },
  { year: 1904, name: "सौहार्दपूर्ण समझौता (आंतां कोर्द्याल)", who: "ब्रिटेन और फ़्रांस औपनिवेशिक विवाद सुलझाते हैं" },
  { year: 1907, name: "ब्रिटिश-रूसी समझौता", who: "त्रिपक्षीय आंतात (ट्रिपल आंतात) पूरी करता है" },
];
export const FRONT_EVENTS = [
  { t: D(1914, 6, 28), text: "आर्कड्यूक फ़्रांज़ फ़र्डिनेंड की साराजेवो में हत्या" },
  { t: D(1914, 7, 5), text: "जर्मनी ऑस्ट्रिया-हंगरी को अपने समर्थन का वचन देता है (“कोरा चेक”)" },
  { t: D(1914, 7, 23), text: "ऑस्ट्रिया-हंगरी का सर्बिया को अल्टीमेटम" },
  { t: D(1914, 7, 28), text: "ऑस्ट्रिया-हंगरी सर्बिया के विरुद्ध युद्ध की घोषणा करता है" },
  { t: D(1914, 7, 30), text: "रूस सामान्य लामबंदी का आदेश देता है" },
  { t: D(1914, 8, 1), text: "जर्मनी रूस के विरुद्ध युद्ध की घोषणा करता है" },
  { t: D(1914, 8, 3), text: "जर्मनी फ़्रांस के विरुद्ध युद्ध की घोषणा करता है; इटली तटस्थ रहता है" },
  { t: D(1914, 8, 4), text: "जर्मनी बेल्जियम पर आक्रमण करता है; ब्रिटेन जर्मनी के विरुद्ध युद्ध की घोषणा करता है" },
  { t: D(1914, 8, 26), text: "टैनेनबर्ग: जर्मनी पूर्वी प्रशिया में एक रूसी सेना को नष्ट कर देता है" },
  { t: D(1914, 9, 6), text: "मार्न की पहली लड़ाई जर्मनों को पेरिस के सामने रोक देती है" },
  { t: D(1914, 10, 29), text: "उस्मानी साम्राज्य युद्ध में उतरता है" },
  { t: D(1914, 11, 22), text: "खाइयाँ इंग्लिश चैनल से स्विट्ज़रलैंड तक फैल जाती हैं" },
  { t: D(1915, 4, 22), text: "जर्मनी इप्रेस में क्लोरीन गैस छोड़ता है" },
  { t: D(1915, 4, 25), text: "गैलीपोली में मित्र राष्ट्रों की लैंडिंग (जनवरी 1916 तक)" },
  { t: D(1915, 5, 23), text: "इटली ऑस्ट्रिया-हंगरी के विरुद्ध युद्ध की घोषणा करता है" },
  { t: D(1915, 10, 14), text: "बुल्गारिया केंद्रीय शक्तियों में शामिल होता है" },
  { t: D(1916, 2, 21), text: "वर्दुन (दिसंबर 1916 तक)" },
  { t: D(1916, 4, 24), text: "डबलिन में ईस्टर विद्रोह" },
  { t: D(1916, 7, 1), text: "सोम (नवंबर 1916 तक)" },
  { t: D(1916, 8, 27), text: "रोमानिया मित्र राष्ट्रों में शामिल होता है" },
  { t: D(1917, 3, 15), text: "निकोलस द्वितीय गद्दी छोड़ देता है" },
  { t: D(1917, 4, 6), text: "संयुक्त राज्य अमेरिका जर्मनी के विरुद्ध युद्ध की घोषणा करता है" },
  { t: D(1917, 5, 1), text: "फ़्रांसीसी सेना में विद्रोह फैलते हैं" },
  { t: D(1917, 10, 24), text: "कैपोरेत्तो: इतालवी मोर्चा टूट जाता है" },
  { t: D(1917, 11, 7), text: "रूस में बोल्शेविक सत्ता में आते हैं" },
  { t: D(1918, 3, 3), text: "ब्रेस्ट-लितोव्स्क की संधि: रूस युद्ध से बाहर" },
  { t: D(1918, 3, 21), text: "जर्मनी का वसंत आक्रमण: मोर्चा फिर खिसकता है" },
  { t: D(1918, 7, 15), text: "मार्न की दूसरी लड़ाई: आख़िरी जर्मन हमला विफल होता है" },
  { t: D(1918, 8, 8), text: "अमियां: मित्र राष्ट्रों के सौ दिन शुरू होते हैं" },
  { t: D(1918, 9, 29), text: "बुल्गारिया युद्धविराम पर हस्ताक्षर करता है" },
  { t: D(1918, 11, 3), text: "ऑस्ट्रिया-हंगरी युद्धविराम पर हस्ताक्षर करता है; कील में नाविकों का विद्रोह" },
  { t: D(1918, 11, 9), text: "विल्हेल्म द्वितीय गद्दी छोड़ता है; जर्मन गणराज्य की घोषणा" },
  { t: D(1918, 11, 11), text: "युद्धविराम" },
];
export const frontEvent = t => last(FRONT_EVENTS, t);
export const SARAJEVO = { lon: 18.41, lat: 43.86, t: D(1914, 6, 28) };
// Germany's sweep through Belgium (the Schlieffen Plan, as carried out), 4 August to 5 September 1914
export const SWEEP = { t0: D(1914, 8, 4), t1: D(1914, 9, 5), pts: [[6.9, 50.9], [5.6, 50.65], [4.4, 50.6], [3.4, 50.1], [2.9, 49.4], [2.6, 48.95]] };
// the Western Front, approximate: as it set in late 1914; at the Germans' deepest, mid-July 1918; at the armistice.
// The same nine points each, so the line can move from one to the next
export const FRONT = {
  set: [D(1914, 9, 15), D(1914, 11, 22)],
  spring: [D(1918, 3, 21), D(1918, 7, 15)],
  hundred: [D(1918, 8, 8), D(1918, 11, 11)],
  l1914: [[2.75, 51.13], [2.88, 50.85], [2.78, 50.29], [2.95, 49.58], [4.03, 49.25], [5.38, 49.16], [5.6, 48.85], [6.6, 48.4], [7.15, 47.55]],
  l1918: [[2.75, 51.13], [2.75, 50.68], [2.5, 49.85], [2.95, 49.45], [3.4, 49.05], [4.3, 49.12], [5.6, 48.85], [6.6, 48.4], [7.15, 47.55]],
  lArm: [[3.7, 51.2], [3.8, 50.8], [3.95, 50.45], [4.3, 50.1], [4.85, 49.75], [5.4, 49.5], [5.8, 48.95], [6.6, 48.4], [7.15, 47.55]],
};
// the front's points at date t (null before it starts to set), and how much of it is drawn
export function frontAt(t) {
  if (t < FRONT.set[0]) return null;
  const a = smooth(...FRONT.spring, t), b = smooth(...FRONT.hundred, t);
  const pts = FRONT.l1914.map((p, i) => { const q = FRONT.l1918[i], r = FRONT.lArm[i]; return [p[0] + (q[0] - p[0]) * a + (r[0] - q[0]) * b, p[1] + (q[1] - p[1]) * a + (r[1] - q[1]) * b]; });
  return { pts, grown: smooth(...FRONT.set, t) };
}
export const FRONT_PINS = [
  { key: 'tannenberg', name: "टैनेनबर्ग", t: D(1914, 8, 26), lon: 20.1, lat: 53.5 },
  { key: 'marne', name: "मार्न", t: D(1914, 9, 6), lon: 3.3, lat: 48.95 },
  { key: 'gallipoli', name: "गैलीपोली", t: D(1915, 4, 25), end: D(1916, 1, 9), lon: 26.3, lat: 40.2 },
  { key: 'verdun', name: "वर्दुन", t: D(1916, 2, 21), lon: 5.39, lat: 49.16 },
  { key: 'dublin', name: "डबलिन", t: D(1916, 4, 24), lon: -6.26, lat: 53.35 },
  { key: 'somme', name: "सोम", t: D(1916, 7, 1), lon: 2.7, lat: 50.0 },
  { key: 'caporetto', name: "कैपोरेत्तो", t: D(1917, 10, 24), lon: 13.55, lat: 46.25 },
  { key: 'petrograd', name: "पेत्रोग्राद", t: D(1917, 3, 12), lon: 30.3, lat: 59.9 },
];
// the armed forces mobilized and killed, 1914–1918 (Britannica's table; later estimates differ, notably higher for the
// Ottoman Empire, and the civilian dead are not counted)
export const WW1_TABLE = [
  { name: 'Russia', mob: 12000000, killed: 1700000 },
  { name: 'Germany', mob: 11000000, killed: 1773700 },
  { name: 'France', mob: 8410000, killed: 1357800 },
  { name: "ब्रिटिश साम्राज्य", mob: 8904467, killed: 908371 },
  { name: "ऑस्ट्रिया-हंगरी", mob: 7800000, killed: 1200000 },
  { name: 'Italy', mob: 5615000, killed: 650000 },
  { name: "संयुक्त राज्य अमेरिका", mob: 4355000, killed: 116516 },
  { name: "उस्मानी साम्राज्य", mob: 2850000, killed: 325000 },
];
export const WW1_DEAD = { military: 8.5, mobilized: 65 };   // millions, rounded (Britannica: 8,528,831 killed of 65,038,810 mobilized)

// ---------- 8.2 the trench, in cross-section: the defender's war and the weapons meant to break it ----------
// x along the section (m, west to east), y up; the ground's top, west to east: the Allied trench, craters in no man's
// land, the German trench. A schematic: real lines were hundreds of metres apart, with support and reserve trenches behind.
export const TRENCH = {
  top: [[-9, 0], [-6.5, 0], [-6.5, -1.5], [-5.9, -1.5], [-5.9, -0.9], [-5.6, -0.9], [-5.6, 0], [-2.8, 0], [-2.3, -0.35], [-1.6, -0.45], [-1.0, 0],
    [1.3, 0], [1.8, -0.4], [2.5, -0.35], [3.0, 0], [5.6, 0], [5.6, -0.9], [5.9, -0.9], [5.9, -1.5], [6.5, -1.5], [6.5, 0], [9, 0]],
  depth: 2.6, width: 3,
  gas: [0.08, 0.55],      // the cloud drifts west over the run's first half
  tank: [0.42, 0.96], tankX: [-8.4, 4.4],
  shell: 5, mg: 1.5, plane: 15,   // s: a shell every 5 s, a burst every 1.5 s, the aircraft circles twice a run
};
export const groundY = x => { const T = TRENCH.top; if (x <= T[0][0]) return 0; for (let i = 1; i < T.length; i++) { const [a, ya] = T[i - 1], [b, yb] = T[i]; if (x <= b) return b - a < 1e-9 ? Math.max(ya, yb) : ya + (yb - ya) * (x - a) / (b - a); } return 0; };
// what the readout says while each weapon is in play (dates: Britannica)
export const WEAPONS = [
  { key: 'mg', name: "मशीन गन", text: "मशीन गनों, तारों और तोपख़ाने ने रक्षक को बढ़त दी" },
  { key: 'gas', name: "ज़हरीली गैस", text: "क्लोरीन गैस, जिसे जर्मनी ने पहली बार इप्रेस में छोड़ा, 22 अप्रैल 1915" },
  { key: 'tank', name: 'tank', text: "टैंक, पहली बार युद्ध में फ़्लेयर-कूरसेलेत (सोम) में, 15 सितंबर 1916" },
];
export const trenchPhase = c => { const u = frac(c / RUN); return u >= TRENCH.tank[0] + 0.04 && u < TRENCH.tank[1] ? WEAPONS[2] : u >= TRENCH.gas[0] && u < TRENCH.gas[1] ? WEAPONS[1] : WEAPONS[0]; };
// the battles the page's table gives (Britannica; casualties are killed, wounded, missing and captured, rounded)
export const BATTLES = [
  { name: "वर्दुन", when: "फ़रवरी–दिसंबर 1916", cas: "लगभग 700,000 फ़्रांसीसी और जर्मन" },
  { name: "सोम", when: "जुलाई–नवंबर 1916", cas: "दोनों ओर मिलाकर 1 million से अधिक" },
  { name: "सोम, पहला दिन", when: "1 जुलाई 1916", cas: "लगभग 57,000 ब्रिटिश (लगभग 19,000 मृत)" },
  { name: "पासेंडेल (तृतीय इप्रेस)", when: "जुलाई–नवंबर 1917", cas: "दोनों ओर मिलाकर लगभग 500,000 (अनुमान अलग-अलग हैं)" },
];

// ---------- 8.3 the Russian Revolution and civil war, 1917–1921 (the European map, east) ----------
export const RUSSIA = { y0: D(1917, 3, 1), y1: D(1921, 4, 1) };
export const russiaYear = c => RUSSIA.y0 + (RUSSIA.y1 - RUSSIA.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
export const R17 = { feb: D(1917, 3, 8), abdic: D(1917, 3, 15), oct: D(1917, 11, 7), brest: D(1918, 3, 3), armistice: D(1918, 11, 11), nep: D(1921, 3, 21), kronstadt: D(1921, 3, 1), riga: D(1921, 3, 18), ussr: D(1922, 12, 30), lenin: D(1924, 1, 21) };
// who held each region, step by step: red the Bolsheviks; blue the Whites and the Allied interventions; dark the
// Central Powers' occupation; base the Provisional Government (1917) and the new independent states. First match wins.
// Approximate: the civil war's fronts moved constantly; these are the main swings.
export const RU_REGIONS = [
  { key: 'finland', name: "फ़िनलैंड", where: isIn("फ़िनलैंड"), steps: [[1917, 'base'], [D(1917, 12, 6), 'base']] },
  { key: 'baltic-w', name: "लिथुआनिया और कूरलैंड", where: t => t.country === 'Lithuania' || (t.country === 'Latvia' && t.lon < 24.3), steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'baltic-e', name: "लिवोनिया और एस्टोनिया", where: isIn('Latvia', "एस्टोनिया"), steps: [[1917, 'base'], [D(1918, 2, 25), 'dark'], [R17.armistice, 'base']] },
  { key: 'poland', name: 'Poland', where: t => t.country === 'Poland' && !(t.lon > 21.5 && t.lat > 51), steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'poland-e', name: "पूर्वी पोलैंड", where: isIn('Poland'), steps: [[1917, 'dark'], [R17.armistice, 'base'], [D(1920, 7, 25), 'red'], [D(1920, 8, 25), 'base']] },
  { key: 'belarus-w', name: "पश्चिमी बेलारूस", where: t => t.country === 'Belarus' && t.lon < 28.6, steps: [[1917, 'base'], [R17.oct, 'red'], [R17.brest, 'dark'], [D(1918, 12, 15), 'red'], [D(1919, 8, 8), 'base'], [D(1920, 7, 11), 'red'], [D(1920, 10, 12), 'base']] },
  { key: 'belarus', name: "पूर्वी बेलारूस", where: isIn('Belarus'), steps: [[1917, 'base'], [R17.oct, 'red'], [R17.brest, 'dark'], [D(1918, 12, 15), 'red']] },
  { key: 'crimea', name: "क्रीमिया", where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4, steps: [[1917, 'base'], [R17.brest, 'dark'], [R17.armistice, 'blue'], [D(1920, 11, 16), 'red']] },
  { key: 'ukraine-se', name: "दक्षिणी और पूर्वी यूक्रेन", where: t => t.country === 'Ukraine' && (t.lon > 33 || t.lat < 47.5), steps: [[1917, 'base'], [D(1918, 1, 20), 'red'], [R17.brest, 'dark'], [D(1919, 2, 5), 'red'], [D(1919, 6, 25), 'blue'], [D(1920, 1, 5), 'red']] },
  { key: 'ukraine-w', name: "पश्चिमी यूक्रेन", where: t => t.country === 'Ukraine' && t.lon < 26.4, steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'ukraine', name: 'Ukraine', where: isIn('Ukraine'), steps: [[1917, 'base'], [D(1918, 2, 8), 'red'], [R17.brest, 'dark'], [D(1919, 2, 5), 'red'], [D(1919, 8, 31), 'blue'], [D(1919, 12, 16), 'red'], [D(1920, 5, 7), 'base'], [D(1920, 6, 12), 'red']] },
  { key: 'north', name: "उत्तर (आर्कएंजेल)", where: t => t.country === 'Russia' && t.lat > 61.5 && t.lon > 33, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1918, 8, 2), 'blue'], [D(1920, 2, 21), 'red']] },
  { key: 'yudenich', name: "पेत्रोग्राद के निकटवर्ती मार्ग", where: t => t.country === 'Russia' && t.lon < 30.8 && t.lat > 57.6 && t.lat < 59.8, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1919, 10, 12), 'blue'], [D(1919, 11, 14), 'red']] },
  { key: 'moscow-drive', name: "देनिकिन का मॉस्को की ओर कूच", where: t => t.country === 'Russia' && t.lat >= 51.4 && t.lat < 53.2 && t.lon > 34 && t.lon < 41, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1919, 9, 20), 'blue'], [D(1919, 11, 15), 'red']] },
  { key: 'south', name: "दोन और कुबान", where: t => (t.country === 'Russia' && t.lat < 51.4 && t.lon > 36) || ["जॉर्जिया", "आर्मीनिया", "अज़रबैजान"].includes(t.country), steps: [[1917, 'base'], [D(1918, 1, 1), 'blue'], [D(1920, 3, 27), 'red']] },
  { key: 'russia', name: "सोवियत रूस", where: t => t.country === 'Russia' && !(t.lon < 23 && t.lat < 56), steps: [[1917, 'base'], [R17.oct, 'red']] },
];
export const RU_PINS = [
  { key: 'petrograd', name: "पेत्रोग्राद", t: R17.feb, lon: 30.3, lat: 59.9, pal: 'red', what: "फ़रवरी और अक्टूबर क्रांतियाँ (1917)" },
  { key: 'brest', name: "ब्रेस्त-लितोव्स्क", t: R17.brest, lon: 23.7, lat: 52.1, pal: 'dark', what: "केंद्रीय शक्तियों के साथ रूस की शांति (3 मार्च 1918)" },
  { key: 'moscow', name: "मॉस्को", t: D(1918, 3, 12), lon: 37.6, lat: 55.75, pal: 'red', what: "मार्च 1918 से बोल्शेविक राजधानी" },
  { key: 'archangel', name: "आर्कएंजेल की ओर", t: D(1918, 8, 2), lon: 40.5, lat: 63.4, pal: 'blue', what: "ब्रिटिश, फ़्रांसीसी और अमेरिकी सैनिक उतरते हैं (अगस्त 1918)" },
  { key: 'odessa', name: "ओडेसा", t: D(1918, 12, 18), lon: 30.7, lat: 46.5, pal: 'blue', what: "फ़्रांसीसी सैनिक उतरते हैं (दिसंबर 1918 – अप्रैल 1919)" },
  { key: 'warsaw', name: "वारसॉ", t: D(1920, 8, 13), lon: 21.0, lat: 52.2, pal: 'ink', what: "पोलैंड लाल सेना को रोक देता है (अगस्त 1920)" },
  { key: 'kronstadt', name: "क्रोनश्टाट", t: R17.kronstadt, lon: 29.77, lat: 60.0, pal: 'ink', what: "नाविकों का विद्रोह, कुचला गया (मार्च 1921)" },
];
export const RU_EVENTS = [
  { t: R17.feb, text: "पेत्रोग्राद: रोटी के दंगे, हड़तालें, छावनी में विद्रोह" },
  { t: D(1917, 3, 12), text: "पेत्रोग्राद सोवियत और अस्थायी सरकार, दोनों सत्ता का दावा करती हैं" },
  { t: R17.abdic, text: "निकोलस द्वितीय गद्दी छोड़ देता है" },
  { t: D(1917, 4, 16), text: "लेनिन लौटता है: अप्रैल थीसिस" },
  { t: D(1917, 7, 1), text: "अस्थायी सरकार का आक्रमण विफल होता है" },
  { t: D(1917, 9, 9), text: "कोर्निलोव का तख़्तापलट का प्रयास; बोल्शेविक हथियारबंद होते हैं" },
  { t: R17.oct, text: "बोल्शेविक सत्ता छीन लेते हैं (अक्टूबर क्रांति)" },
  { t: D(1917, 12, 20), text: "गुप्त पुलिस चेका की स्थापना होती है" },
  { t: D(1918, 1, 19), text: "बोल्शेविक निर्वाचित संविधान सभा को बंद कर देते हैं" },
  { t: R17.brest, text: "ब्रेस्त-लितोव्स्क की संधि: रूस पोलैंड, बाल्टिक और यूक्रेन छोड़ देता है" },
  { t: D(1918, 7, 17), text: "येकातेरिनबर्ग में ज़ार और उसके परिवार को गोली मार दी जाती है" },
  { t: D(1918, 8, 2), text: "मित्र राष्ट्रों के सैनिक आर्कएंजेल में उतरते हैं" },
  { t: R17.armistice, text: "जर्मनी की हार: ब्रेस्त-लितोव्स्क अमान्य; नए राज्य उभरते हैं" },
  { t: D(1919, 2, 5), text: "लाल सेना कीव ले लेती है" },
  { t: D(1919, 7, 3), text: "देनिकिन अपनी श्वेत सेना को मॉस्को की ओर कूच का आदेश देता है" },
  { t: D(1919, 10, 14), text: "देनिकिन की श्वेत सेना ओर्योल ले लेती है, मॉस्को से 400 km से भी कम दूर" },
  { t: D(1919, 10, 21), text: "युदेनिच पेत्रोग्राद की सीमा तक पहुँच जाता है" },
  { t: D(1920, 5, 7), text: "पोलिश सेना कीव ले लेती है" },
  { t: D(1920, 8, 13), text: "वारसॉ की लड़ाई लाल सेना को पीछे मोड़ देती है" },
  { t: D(1920, 11, 16), text: "रैंगल की आख़िरी श्वेत सेना क्रीमिया खाली कर देती है" },
  { t: R17.kronstadt, text: "क्रोनश्टाट के नाविक विद्रोह करते हैं" },
  { t: R17.riga, text: "पोलैंड के साथ रीगा की शांति; नई आर्थिक नीति (21 मार्च)" },
].sort((a, b) => a.t - b.t);
export const russiaEvent = t => last(RU_EVENTS, t);
// what Brest-Litovsk cost the old empire (Britannica): shares of its population, farmland and coal mines, %
export const BREST = { pop: 34, farmland: 32, coal: 89 };
// the Constituent Assembly election, November 1917 (Britannica; percent of the vote, rounded)
export const ASSEMBLY = { sr: 40, bolshevik: 24, seats: 707, bolSeats: 175 };

// ---------- 8.4 the peace of Paris, 1919–1923 (the European map) ----------
export const PEACE = { y0: D(1918, 10, 1), y1: D(1923, 11, 15) };
export const peaceYear = c => PEACE.y0 + (PEACE.y1 - PEACE.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
export const TREATIES = [
  { key: 'versailles', name: "वर्साय", with: 'Germany', t: D(1919, 6, 28) },
  { key: 'stgermain', name: "सां-जेरमां", with: "ऑस्ट्रिया", t: D(1919, 9, 10) },
  { key: 'neuilly', name: "न्यूयी", with: 'Bulgaria', t: D(1919, 11, 27) },
  { key: 'trianon', name: "त्रियानों", with: "हंगरी", t: D(1920, 6, 4) },
  { key: 'sevres', name: "सेव्र", with: "उस्मानी साम्राज्य (कभी अनुसमर्थित नहीं हुई)", t: D(1920, 8, 10) },
  { key: 'lausanne', name: "लोज़ान", with: "तुर्की (सेव्र की जगह)", t: D(1923, 7, 24) },
];
const T = Object.fromEntries(TREATIES.map(x => [x.key, x.t]));
// each region's steps: blue a new (successor) state; red land taken from the defeated (by a neighbour, a plebiscite,
// the League, or as a mandate); dark the defeated states; first match wins (Britannica, by treaty)
export const PEACE_REGIONS = [
  { key: 'alsace', name: "अल्सास-लोरेन, फ़्रांस को", where: t => t.country === 'France' && t.lon > 5.9 && t.lat > 47.4 && t.lat < 49.6, steps: [[1918, null], [D(1918, 11, 22), 'red']] },
  { key: 'schleswig', name: "उत्तरी श्लेस्विग, जनमत संग्रह से डेनमार्क को", where: t => t.country === 'Denmark' && t.lat < 55.5 && t.lon < 10, steps: [[1918, null], [D(1920, 2, 10), 'red']] },
  { key: 'silesia', name: "पूर्वी ऊपरी सिलेसिया, पोलैंड को", where: t => t.country === 'Poland' && t.lat < 50.8 && t.lon > 18 && t.lon < 19.2, steps: [[1918, null], [D(1922, 6, 20), 'red']] },
  { key: 'corridor', name: "पोज़ेन और पश्चिमी प्रशिया (“पोलिश गलियारा”), पोलैंड को", where: t => t.country === 'Poland' && polity1914(t) === 'de', steps: [[1918, null], [T.versailles, 'red']] },
  { key: 'memel', name: "मेमेल, लीग के अधीन, 1923 में लिथुआनिया ने छीना", where: t => t.country === 'Lithuania' && t.lon < 21.6 && t.lat > 55.3, steps: [[1918, null], [D(1920, 2, 15), 'red']] },
  { key: 'saar', name: "सार, 1935 तक लीग के अधीन", where: t => t.country === 'Germany' && t.lon < 7.4 && t.lat < 49.65 && t.lat > 49.1, steps: [[1918, 'dark'], [D(1920, 1, 10), 'red']] },
  { key: 'rhineland', name: "राइनलैंड, विसैन्यीकृत और क़ब्ज़े में", where: t => t.country === 'Germany' && t.lon < 7.9 && t.lat > 49.0 && t.lat < 51.8, steps: [[1918, 'dark'], [D(1918, 12, 1), 'base']] },
  { key: 'germany', name: "जर्मनी (वाइमार गणराज्य)", where: isIn('Germany'), steps: [[1918, 'dark']] },
  { key: 'tyrol', name: "दक्षिण टिरोल, त्रिएस्ते और इस्त्रिया, इटली को", where: t => t.country === 'Italy' && polity1914(t) === 'ah', steps: [[1918, null], [T.stgermain, 'red']] },
  { key: 'istria', name: "इस्त्रिया, इटली को", where: t => t.country === 'Croatia' && t.lon < 14.3 && t.lat < 45.5, steps: [[1918, null], [T.stgermain, 'red']] },
  { key: 'transylvania', name: "ट्रांसिल्वेनिया, रोमानिया को", where: t => t.country === 'Romania' && polity1914(t) === 'ah', steps: [[1918, null], [T.trianon, 'red']] },
  { key: 'bessarabia', name: "बेसराबिया, रोमानिया को", where: isIn("मोल्दोवा"), steps: [[1918, null], [D(1918, 4, 9), 'red']] },
  { key: 'thrace', name: "पश्चिमी थ्रेस, यूनान को", where: t => t.country === 'Greece' && t.lon > 24.6 && t.lat > 40.75 && t.lat < 41.8, steps: [[1918, 'dark'], [T.neuilly, 'red']] },
  { key: 'bulgaria', name: 'Bulgaria', where: isIn('Bulgaria'), steps: [[1918, 'dark']] },
  { key: 'syria', name: "सीरिया और लेबनान, फ़्रांसीसी जनादेश", where: isIn("सीरिया", "लेबनान"), steps: [[1918, 'dark'], [D(1920, 4, 25), 'red']] },
  { key: 'iraq', name: "इराक़ और ट्रांसजॉर्डन, ब्रिटिश जनादेश", where: isIn("इराक़", "जॉर्डन"), steps: [[1918, 'dark'], [D(1920, 4, 25), 'red']] },
  { key: 'turkey', name: "तुर्की, जिसकी सीमाओं को लोज़ान में मान्यता मिली", where: isIn('Turkey'), steps: [[1918, 'dark'], [T.lausanne, 'blue']] },
  { key: 'czech', name: "चेकोस्लोवाकिया", where: isIn('Czechia', "स्लोवाकिया"), steps: [[1918, null], [D(1918, 10, 28), 'blue']] },
  { key: 'austria', name: "ऑस्ट्रिया", where: isIn("ऑस्ट्रिया"), steps: [[1918, null], [D(1918, 11, 12), 'blue']] },
  { key: 'hungary', name: "हंगरी", where: isIn("हंगरी"), steps: [[1918, null], [D(1918, 11, 16), 'blue']] },
  { key: 'poland', name: 'Poland', where: isIn('Poland'), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'yugo', name: "यूगोस्लाविया (सर्बों, क्रोएटों और स्लोवेनों का राज्य)", where: t => YUGO.includes(t.country), steps: [[1918, null], [D(1918, 12, 1), 'blue']] },
  { key: 'finland', name: "फ़िनलैंड", where: isIn("फ़िनलैंड"), steps: [[1918, 'blue']] },
  { key: 'estonia', name: "एस्टोनिया", where: isIn("एस्टोनिया"), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'latvia', name: 'Latvia', where: isIn('Latvia'), steps: [[1918, null], [D(1918, 11, 18), 'blue']] },
  { key: 'lithuania', name: 'Lithuania', where: isIn('Lithuania'), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'ireland', name: "आयरिश फ़्री स्टेट", where: isIn("आयरलैंड"), steps: [[1918, null], [D(1922, 12, 6), 'blue']] },
];
export const PEACE_PINS = [
  { key: 'versailles', name: "वर्साय", t: T.versailles, lon: 2.13, lat: 48.8, what: "जर्मनी संधि पर हस्ताक्षर करता है (28 जून 1919)" },
  { key: 'geneva', name: "जिनेवा", t: D(1920, 11, 15), lon: 6.14, lat: 46.2, what: "राष्ट्र संघ की पहली सभा (नवंबर 1920)" },
  { key: 'fiume', name: "फ़्यूमे", t: D(1919, 9, 12), lon: 14.44, lat: 45.33, what: "दन्नुंत्सियो इटली के लिए शहर पर क़ब्ज़ा कर लेता है (सितंबर 1919)" },
  { key: 'ruhr', name: "रूर", t: D(1923, 1, 11), lon: 7.1, lat: 51.45, what: "अदा न किए गए युद्ध-हर्जाने पर फ़्रांस और बेल्जियम उस पर क़ब्ज़ा कर लेते हैं (जनवरी 1923)" },
];
export const PEACE_EVENTS = [
  { t: D(1918, 10, 28), text: "चेकोस्लोवाकिया स्वतंत्रता की घोषणा करता है" },
  { t: D(1918, 11, 11), text: "युद्धविराम; पोलैंड का पुनर्जन्म" },
  { t: D(1918, 12, 1), text: "सर्बों, क्रोएटों और स्लोवेनों के राज्य की घोषणा होती है" },
  { t: D(1919, 1, 18), text: "पेरिस शांति सम्मेलन शुरू होता है" },
  { t: T.versailles, text: "वर्साय की संधि" },
  { t: T.stgermain, text: "सां-जेरमां: ऑस्ट्रिया जर्मनी से नहीं मिल सकता" },
  { t: D(1919, 11, 19), text: "अमेरिकी सीनेट संधि और राष्ट्र संघ को अस्वीकार कर देती है" },
  { t: T.neuilly, text: "न्यूयी: बुल्गारिया अपना ईजियन तट खो देता है" },
  { t: D(1920, 1, 10), text: "राष्ट्र संघ अस्तित्व में आता है" },
  { t: D(1920, 4, 25), text: "सान रेमो: सीरिया और लेबनान फ़्रांस को; इराक़ और फ़िलिस्तीन ब्रिटेन को" },
  { t: T.trianon, text: "त्रियानों: हंगरी अपनी लगभग तीन-चौथाई भूमि खो देता है" },
  { t: D(1921, 5, 5), text: "लंदन अनुसूची: 132 अरब स्वर्ण मार्क का युद्ध-हर्जाना" },
  { t: D(1922, 12, 6), text: "आयरिश फ़्री स्टेट" },
  { t: D(1923, 1, 11), text: "फ़्रांस और बेल्जियम रूर पर क़ब्ज़ा कर लेते हैं" },
  { t: T.lausanne, text: "लोज़ान: तुर्की की सीमाओं को मान्यता" },
  { t: D(1923, 10, 29), text: "तुर्की गणराज्य की घोषणा होती है" },
  { t: D(1923, 11, 15), text: "जर्मन अति-मुद्रास्फीति चरम पर: एक डॉलर की कीमत 4.2 ट्रिलियन मार्क" },
].sort((a, b) => a.t - b.t);
export const peaceEvent = t => last(PEACE_EVENTS, t);
// the Treaty of Versailles (Britannica): land and people lost, the army capped, Article 231
export const VERSAILLES = { signed: T.versailles, landLost: 13, popLost: 10, army: 100000, article: 231 };   // %, %, men
// Trianon: the share of the prewar kingdom (with Croatia) that Hungary lost, land and people (Britannica; figures vary
// with what is counted)
export const TRIANON = { land: 72, pop: 64 };   // % lost
// reparations, billions of gold marks (London Schedule 1921; Young Plan 1929, about 112 billion over 59 years;
// Lausanne 1932: a final 3 billion, never paid). Germany paid in all roughly 20 billion (estimates vary).
export const REPARATIONS = [
  { year: 1921, plan: "भुगतान की लंदन अनुसूची", what: "कुल राशि 132 अरब स्वर्ण मार्क तय", total: 132 },
  { year: 1924, plan: "डॉवेस योजना", what: "भुगतान की नई समय-सारणी, प्रति वर्ष 1 से 2.5 अरब तक बढ़ती हुई; जर्मनी को अमेरिकी ऋण", total: null },
  { year: 1929, plan: "यंग योजना", what: "कुल राशि घटाकर लगभग 112 अरब, 59 वर्षों में चुकानी", total: 112 },
  { year: 1931, plan: "हूवर स्थगन", what: "सभी युद्ध-ऋणों और हर्जानों पर एक वर्ष का विराम", total: null },
  { year: 1932, plan: "लोज़ान सम्मेलन", what: "अंतिम 3 अरब, जो कभी नहीं चुकाए गए", total: 3 },
];
export const PAID = 20;   // billion gold marks, roughly
export const HYPER = { t: D(1923, 11, 15), marks: 4.2e12, prewar: 4.2 };   // marks to the dollar: November 1923, and 1914

// ---------- 8.5 the slump: unemployment, 1929–1933 ----------
// Germany: trade-union members unemployed; Britain: insured workers unemployed; United States: the civilian labor force
// (Eichengreen and Hatton, Interwar Unemployment in International Perspective, 1988, table 1.1, from Galenson and
// Zellner; US: Lebergott). Measured differently, so compare each country's rise, not the levels across countries.
export const UNEMP = {
  years: [1929, 1930, 1931, 1932, 1933],
  series: [
    { key: 'de', name: 'Germany', pal: 'red', v: [13.3, 22.7, 34.3, 43.8, 36.2], of: "ट्रेड-यूनियन सदस्य" },
    { key: 'uk', name: "ब्रिटेन", pal: 'blue', v: [10.4, 16.1, 21.3, 22.1, 19.9], of: "बीमाकृत कामगार" },
    { key: 'us', name: "संयुक्त राज्य अमेरिका", pal: 'dark', v: [3.2, 8.7, 15.9, 23.6, 24.9], of: "श्रम-बल" },
  ],
};
// Germany's registered unemployed, annual averages, millions (Statistisches Jahrbuch)
export const DE_REGISTERED = [1.9, 3.1, 4.5, 5.6, 4.8];
export const slumpYear = c => 1929 + 4.999 * arc(frac(c / RUN), 0.04, 0.8, 0.9);   // runs 1929 → the end of 1933
export const unempAt = (s, y) => { const i = UNEMP.years.indexOf(y); return s.v[i]; };
export const DEP = { crash: D(1929, 10, 24), creditAnstalt: D(1931, 5, 11), hoover: D(1931, 6, 20), ukGold: D(1931, 9, 21), nationalGov: D(1931, 8, 24), popFront: D(1936, 6, 4), keynes: 1936, smoot: D(1930, 6, 17) };
export const SLUMP_EVENTS = [
  { t: 1929, text: "न्यूयॉर्क का धराशायी होना, अक्टूबर 1929; जर्मनी को अमेरिकी ऋण सूख जाते हैं" },
  { t: 1930, text: "अमेरिकी स्मूट–हॉली शुल्क (जून 1930); अन्य देश जवाबी कार्रवाई करते हैं" },
  { t: 1931, text: "ऑस्ट्रिया का क्रेडिट-आन्स्टाल्ट विफल (मई 1931); ब्रिटेन स्वर्ण-मान छोड़ता है (सितंबर)" },
  { t: 1932, text: "जर्मन बेरोज़गारी चरम पर; नाज़ी सबसे बड़ी पार्टी बन जाते हैं (जुलाई 1932)" },
  { t: 1933, text: "हिटलर चांसलर बनता है (जनवरी 1933); रूज़वेल्ट की न्यू डील" },
];

// ---------- 8.6 the retreat of democracy, 1919–1939 (the European map) ----------
export const DICT = { y0: D(1919, 1, 1), y1: D(1939, 4, 15) };
export const dictYear = c => DICT.y0 + (DICT.y1 - DICT.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
// each state's turn from a parliamentary government (blue) to a dictatorship (red): who and when (Britannica). The
// Soviet Union (dark) was a one-party communist dictatorship throughout. Spain is red under Primo de Rivera, blue in the
// Second Republic, and red again as Franco's Nationalists spread from 1936.
export const DICTS = [
  { key: 'hungary', name: "हंगरी", t: D(1920, 3, 1), who: "एडमिरल होर्थी, रीजेंट", lon: 19.2, lat: 47.1 },
  { key: 'italy', name: 'Italy', t: D(1922, 10, 31), who: "रोम पर कूच के बाद मुसोलिनी; 1926 तक एकदलीय राज्य", lon: 13, lat: 42.6 },
  { key: 'albania', name: "अल्बानिया", t: D(1925, 1, 31), who: "अहमद ज़ोगू (1928 से राजा ज़ोग)", lon: 20.1, lat: 41.1 },
  { key: 'poland', name: 'Poland', t: D(1926, 5, 12), who: "पिल्सुद्स्की का तख़्तापलट", lon: 19.5, lat: 52.2 },
  { key: 'portugal', name: "पुर्तगाल", t: D(1926, 5, 28), who: "सैनिक तख़्तापलट; 1933 से सालाज़ार का एस्तादो नोवो", lon: -8.2, lat: 39.6 },
  { key: 'lithuania', name: 'Lithuania', t: D(1926, 12, 17), who: "स्मेतोना का तख़्तापलट", lon: 23.9, lat: 55.3 },
  { key: 'yugo', name: "यूगोस्लाविया", t: D(1929, 1, 6), who: "राजा अलेक्ज़ेंडर की शाही तानाशाही", lon: 19.5, lat: 44.2 },
  { key: 'germany', name: 'Germany', t: D(1933, 1, 30), who: "हिटलर, चांसलर; सक्षमकारी अधिनियम, मार्च 1933", lon: 10.3, lat: 51.2 },
  { key: 'austria', name: "ऑस्ट्रिया", t: D(1933, 3, 4), who: "डॉलफ़ुस बिना संसद के शासन करता है", lon: 14.2, lat: 47.4 },
  { key: 'estonia', name: "एस्टोनिया", t: D(1934, 3, 12), who: "पेट्स", lon: 25.8, lat: 58.7 },
  { key: 'latvia', name: 'Latvia', t: D(1934, 5, 15), who: "उल्मानिस", lon: 25, lat: 56.9 },
  { key: 'bulgaria', name: 'Bulgaria', t: D(1934, 5, 19), who: "सैनिक तख़्तापलट; फिर राजा बोरिस तृतीय", lon: 25.2, lat: 42.6 },
  { key: 'greece', name: 'Greece', t: D(1936, 8, 4), who: "मेटाक्सास", lon: 22.2, lat: 39.4 },
  { key: 'romania', name: 'Romania', t: D(1938, 2, 10), who: "राजा कैरोल द्वितीय की शाही तानाशाही", lon: 25, lat: 45.9 },
  { key: 'czech', name: "चेकोस्लोवाकिया", t: D(1939, 3, 15), who: "जर्मनी द्वारा क़ब्ज़े में और बाँटा गया", lon: 16.5, lat: 49.6 },
];
export const SPAIN = { primo: D(1923, 9, 13), republic: D(1931, 4, 14), war: D(1936, 7, 17), franco: D(1939, 4, 1), seed: [-3.7, 42.3] };
export const DICT_STATES = { hungary: ["हंगरी"], italy: ['Italy'], albania: ["अल्बानिया"], poland: ['Poland'], portugal: ["पुर्तगाल"], lithuania: ['Lithuania'], yugo: YUGO, germany: ['Germany'], austria: ["ऑस्ट्रिया"], estonia: ["एस्टोनिया"], latvia: ['Latvia'], bulgaria: ['Bulgaria'], greece: ['Greece'], romania: ['Romania', "मोल्दोवा"], czech: ['Czechia', "स्लोवाकिया"] };
// the democracies that lasted to 1939
export const STAYED = ['United Kingdom', "आयरलैंड", 'France', "बेल्जियम", "नीदरलैंड", "स्विट्ज़रलैंड", 'Denmark', "नॉर्वे", "स्वीडन", "फ़िनलैंड"];
export const SOVIET = USSR;
export const dictNow = y => last(DICTS.map(d => ({ ...d })), y);
// the Soviet state in numbers the page quotes (Britannica; estimates)
export const STALIN = { plan1: 1928, collectives: [D(1929, 12, 27), 1937], purge: [1936, 1938], purgeShot: 0.68, gulag1939: 1.3, holodomor: [3.5, 5] };   // millions: shot in 1937–1938 (NKVD records, about 680,000); gulag population about 1.3 million in 1939; Ukrainian famine dead, most estimates

// ---------- 8.7, 8.8 and the cover: the Axis rise and fall in Europe, 1936–1945 ----------
export const AXIS = { a0: D(1936, 3, 1), a1: D(1939, 10, 6), b0: D(1939, 8, 25), b1: D(1945, 5, 9) };
// the cover (peak) runs from the Rhineland to the height of conquest; 8.7 to the outbreak and the partition of Poland; 8.8 the war
export const axisWindow = look => look.pre > 0.5 ? [AXIS.a0, AXIS.a1] : look.war > 0.5 ? [AXIS.b0, AXIS.b1] : look.peak > 0.5 ? [AXIS.a0, AXIS_PEAK] : [AXIS.a0, AXIS.b1];
// the date the map last drew (set by world.js each frame), for the plates, which see only the clock
export const NOW = { axis: AXIS.a0 };
export const axisDate = (c, look = {}) => { const [a, b] = axisWindow(look); return a + (b - a) * arc(frac(c / RUN), 0.03, 0.82, 0.9); };
// unoccupied (Vichy) France, July 1940 to November 1942 (approximate demarcation line)
const VICHY = [[0.2, 47.1], [2.5, 46.9], [6.1, 46.4], [7.7, 43.8], [3.2, 42.4], [-0.2, 42.7], [-0.4, 44.6], [0.1, 46.4]];
// what the Axis held by December 1941 in the Soviet Union, and the 1942 drive to Stalingrad and the Caucasus
const EAST41 = [[20, 60], [30.6, 60.2], [33, 58], [35, 56.6], [36.4, 55.6], [36, 54], [36.2, 52.5], [37.6, 50.6], [39, 48.5], [39.8, 47.1], [38, 45], [33, 44], [28, 45], [20, 45]];
const EAST42 = [[37.6, 50.6], [39.3, 51.8], [41.5, 50], [44.6, 48.8], [46.5, 46], [46.6, 43.3], [44.5, 43], [40, 43.3], [37.5, 44.6], [38, 45], [39.8, 47.1], [39, 48.5]];
const BIALYSTOK = t => t.country === 'Poland' && t.lon > 22.3 && t.lat > 52.6;
const KRESY = t => BIALYSTOK(t) || (t.country === 'Belarus' && t.lon < 27.6) || (t.country === 'Ukraine' && t.lon < 26.4 && t.lat > 48.3);
// the Allied and neutral ground (blue the Allies and the liberated; dark the Soviet Union while it was Germany's partner,
// with what it annexed, and Vichy France): a status from each date, first match wins
export const AXIS_BASE = [
  { name: "ब्रिटेन", where: isIn('United Kingdom'), steps: [[1936, 'blue']] },
  { name: "अनधिकृत (विशी) फ़्रांस", where: t => t.country === 'France' && inPoly(VICHY, t.lon, t.lat), steps: [[1936, 'blue'], [D(1940, 6, 22), 'dark'], [D(1944, 8, 20), 'blue']] },
  { name: 'France', where: isIn('France'), steps: [[1936, 'blue']] },
  { name: "फ़्रांसीसी उत्तरी अफ्रीका", where: isIn("अल्जीरिया", "मोरक्को", "ट्यूनीशिया"), steps: [[1936, 'blue'], [D(1940, 6, 22), 'dark'], [D(1942, 11, 8), 'blue']] },
  { name: "पूर्वी पोलैंड, सितंबर 1939 से सोवियत", where: KRESY, steps: [[1936, null], [D(1939, 9, 17), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "सोवियत संघ", where: t => USSR.includes(t.country), steps: [[1936, 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "बाल्टिक राज्य, जिनका सोवियत संघ ने विलय किया", where: t => BALTIC.includes(t.country), steps: [[1936, null], [D(1940, 6, 15), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "बेस्सारबिया, जिसका सोवियत संघ ने विलय किया", where: isIn("मोल्दोवा"), steps: [[1936, null], [D(1940, 6, 28), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: 'Poland', where: isIn('Poland'), steps: [[1936, null], [D(1939, 9, 1), 'blue']] },
  { name: "नॉर्वे और डेनमार्क", where: isIn("नॉर्वे", 'Denmark'), steps: [[1936, null], [D(1940, 4, 9), 'blue']] },
  { name: "निचले देश", where: isIn("नीदरलैंड", "बेल्जियम"), steps: [[1936, null], [D(1940, 5, 10), 'blue']] },
  { name: 'Greece', where: isIn('Greece'), steps: [[1936, null], [D(1940, 10, 28), 'blue']] },
  { name: "यूगोस्लाविया", where: t => YUGO.includes(t.country), steps: [[1936, null], [D(1941, 4, 6), 'blue']] },
  { name: "चेकोस्लोवाकिया", where: isIn('Czechia', "स्लोवाकिया"), steps: [[1936, null], [D(1945, 1, 1), 'blue']] },
  { name: "इटली, पाला बदला", where: isIn('Italy'), steps: [[1936, null], [D(1943, 10, 13), 'blue']] },
  { name: "रोमानिया, पाला बदला", where: isIn('Romania'), steps: [[1936, null], [D(1944, 8, 23), 'blue']] },
  { name: "बुल्गारिया, पाला बदला", where: isIn('Bulgaria'), steps: [[1936, null], [D(1944, 9, 9), 'blue']] },
  { name: "अल्बानिया", where: isIn("अल्बानिया"), steps: [[1936, null], [D(1944, 11, 29), 'blue']] },
  { name: "जर्मनी और ऑस्ट्रिया, क़ब्ज़े में", where: isIn('Germany', "ऑस्ट्रिया"), steps: [[1936, null], [D(1945, 3, 25), 'blue']] },
];
// Axis rule (red): each region taken from `seed` over `on` and lost over `off` (from `back`, or toward `seed` when
// `inward`). The aggressors' homelands are red from the start. Dates: Britannica, by campaign.
export const AXIS_RULE = [
  { key: 'germany', name: 'Germany', where: isIn('Germany'), on: [1933, 1933], off: [D(1945, 1, 12), D(1945, 5, 8)], seed: [13.4, 52.5], inward: true },
  { key: 'italy-s', name: "दक्षिणी इटली", where: t => t.country === 'Italy' && t.lat < 41.5, on: [1936, 1936], off: [D(1943, 7, 10), D(1943, 10, 1)], back: [14.5, 37.3] },
  { key: 'italy-c', name: "मध्य इटली", where: t => t.country === 'Italy' && t.lat < 44, on: [1936, 1936], off: [D(1944, 6, 4), D(1944, 9, 1)], back: [12.5, 41.9] },
  { key: 'italy-n', name: "उत्तरी इटली", where: isIn('Italy'), on: [1936, 1936], off: [D(1945, 4, 9), D(1945, 5, 2)], back: [11, 44] },
  { key: 'austria', name: "ऑस्ट्रिया", where: isIn("ऑस्ट्रिया"), on: [D(1938, 3, 12), D(1938, 3, 13)], seed: [13, 48], off: [D(1945, 3, 29), D(1945, 5, 8)], back: [17, 48] },
  { key: 'sudeten', name: "सुडेटनलैंड", where: t => t.country === 'Czechia' && (t.lat > 50.3 || t.lon < 13.7 || (t.lat < 49 && t.lon < 15)), on: [D(1938, 10, 1), D(1938, 10, 10)], seed: [14, 50.6], off: [D(1945, 4, 15), D(1945, 5, 9)], back: [17, 49.5] },
  { key: 'czech', name: "बोहेमिया, मोराविया और स्लोवाकिया", where: isIn('Czechia', "स्लोवाकिया"), on: [D(1939, 3, 15), D(1939, 3, 16)], seed: [14.4, 50.1], off: [D(1944, 12, 1), D(1945, 5, 9)], back: [21, 48.7] },
  { key: 'memel', name: "मेमेल", where: t => t.country === 'Lithuania' && t.lon < 21.6 && t.lat > 55.3, on: [D(1939, 3, 23), D(1939, 3, 24)], seed: [21.1, 55.7], off: [D(1945, 1, 20), D(1945, 1, 28)], back: [22, 55.5] },
  { key: 'albania', name: "अल्बानिया", where: isIn("अल्बानिया"), on: [D(1939, 4, 7), D(1939, 4, 12)], seed: [19.4, 41.3], off: [D(1944, 10, 1), D(1944, 11, 29)], back: [20, 40] },
  { key: 'poland', name: "पश्चिमी और मध्य पोलैंड", where: t => t.country === 'Poland' && !BIALYSTOK(t), on: [D(1939, 9, 1), D(1939, 10, 6)], seed: [15.5, 52.5], off: [D(1944, 7, 20), D(1945, 2, 1)], back: [24, 51.5] },
  { key: 'kresy', name: "पूर्वी पोलैंड (सितंबर 1939 से सोवियत)", where: KRESY, on: [D(1941, 6, 22), D(1941, 7, 10)], seed: [23.5, 52], off: [D(1944, 3, 20), D(1944, 7, 28)], back: [28, 50] },
  { key: 'denmark', name: 'Denmark', where: isIn('Denmark'), on: [D(1940, 4, 9), D(1940, 4, 10)], seed: [9.5, 55], off: [D(1945, 5, 4), D(1945, 5, 6)], back: [12, 56] },
  { key: 'norway', name: "नॉर्वे", where: isIn("नॉर्वे"), on: [D(1940, 4, 9), D(1940, 6, 10)], seed: [10.7, 59.9], off: [D(1945, 5, 7), D(1945, 5, 9)], back: [10.7, 59.9] },
  { key: 'lowc', name: "नीदरलैंड और बेल्जियम", where: isIn("नीदरलैंड", "बेल्जियम"), on: [D(1940, 5, 10), D(1940, 5, 28)], seed: [6.2, 50.8], off: [D(1944, 9, 3), D(1945, 5, 5)], back: [3.2, 50.6] },
  { key: 'france', name: "अधिकृत फ़्रांस", where: t => t.country === 'France' && !inPoly(VICHY, t.lon, t.lat), on: [D(1940, 5, 13), D(1940, 6, 22)], seed: [4.95, 49.7], off: [D(1944, 6, 6), D(1944, 9, 15)], back: [-0.6, 49.3] },
  { key: 'vichy', name: "विशी फ़्रांस, अधिकृत", where: t => t.country === 'France', on: [D(1942, 11, 11), D(1942, 11, 12)], seed: [3, 46], off: [D(1944, 8, 15), D(1944, 9, 10)], back: [6.5, 43.2] },
  { key: 'tunisia', name: "ट्यूनीशिया", where: isIn("ट्यूनीशिया"), on: [D(1942, 11, 9), D(1942, 11, 25)], seed: [10.2, 36.8], off: [D(1943, 3, 20), D(1943, 5, 13)], back: [10, 33] },
  { key: 'hungary', name: "हंगरी", where: isIn("हंगरी"), on: [D(1940, 11, 20), D(1940, 11, 21)], seed: [19, 47.5], off: [D(1944, 10, 1), D(1945, 4, 4)], back: [22, 47] },
  { key: 'romania', name: 'Romania', where: isIn('Romania'), on: [D(1940, 11, 23), D(1940, 11, 24)], seed: [26.1, 44.4], off: [D(1944, 8, 20), D(1944, 9, 5)], back: [28, 47] },
  { key: 'bulgaria', name: 'Bulgaria', where: isIn('Bulgaria'), on: [D(1941, 3, 1), D(1941, 3, 2)], seed: [23.3, 42.7], off: [D(1944, 9, 5), D(1944, 9, 16)], back: [28, 43.5] },
  { key: 'yugo', name: "यूगोस्लाविया", where: t => YUGO.includes(t.country), on: [D(1941, 4, 6), D(1941, 4, 17)], seed: [15, 46], off: [D(1944, 9, 20), D(1945, 5, 15)], back: [22.5, 44] },
  { key: 'greece', name: 'Greece', where: isIn('Greece'), on: [D(1941, 4, 6), D(1941, 6, 1)], seed: [22.5, 41.3], off: [D(1944, 9, 20), D(1944, 11, 4)], back: [23.7, 38] },
  { key: 'crimea', name: "क्रीमिया", where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4, on: [D(1941, 9, 26), D(1942, 7, 4)], seed: [33.5, 46.1], off: [D(1944, 4, 8), D(1944, 5, 12)], back: [34.5, 46.1] },
  { key: 'baltic', name: "बाल्टिक राज्य", where: t => BALTIC.includes(t.country), on: [D(1941, 6, 22), D(1941, 8, 28)], seed: [21.5, 55.5], off: [D(1944, 7, 13), D(1944, 10, 15)], back: [28, 56] },
  { key: 'moldova', name: "बेस्सारबिया", where: isIn("मोल्दोवा"), on: [D(1941, 7, 2), D(1941, 7, 26)], seed: [27.5, 47.5], off: [D(1944, 4, 1), D(1944, 8, 24)], back: [30, 47] },
  { key: 'east41w', name: "बेलारूस और पश्चिमी यूक्रेन", where: t => ['Russia', 'Ukraine', 'Belarus'].includes(t.country) && inPoly(EAST41, t.lon, t.lat) && t.lon < 30.6, on: [D(1941, 6, 22), D(1941, 9, 19)], seed: [24, 52], off: [D(1943, 12, 24), D(1944, 7, 28)], back: [31, 51] },
  { key: 'east41e', name: "पश्चिमी रूस और पूर्वी यूक्रेन", where: t => ['Russia', 'Ukraine', 'Belarus'].includes(t.country) && inPoly(EAST41, t.lon, t.lat), on: [D(1941, 7, 10), D(1941, 12, 5)], seed: [30.5, 52], off: [D(1943, 2, 16), D(1943, 12, 1)], back: [39, 50] },
  { key: 'east42', name: "स्तालिनग्राद और काकेशस की ओर", where: t => ['Russia', 'Ukraine'].includes(t.country) && inPoly(EAST42, t.lon, t.lat), on: [D(1942, 6, 28), D(1942, 9, 13)], seed: [38.5, 49.5], off: [D(1942, 11, 19), D(1943, 3, 1)], back: [45, 48] },
  { key: 'finland', name: "फ़िनलैंड (सोवियत संघ से युद्धरत)", where: isIn("फ़िनलैंड"), on: [D(1941, 6, 25), D(1941, 6, 26)], seed: [25, 61], off: [D(1944, 9, 19), D(1944, 9, 20)], back: [30, 62] },
];
// the Axis's greatest extent in Europe: November 1942 (the front at Stalingrad and in the Caucasus; Vichy occupied)
export const AXIS_PEAK = D(1942, 11, 19);   // the day the Soviet counteroffensive at Stalingrad began
export const AXIS_PINS = [
  { key: 'rhine', name: "राइनलैंड", t: D(1936, 3, 7), lon: 7.0, lat: 50.6, pal: 'red', what: "हिटलर राइनलैंड का पुनः सैन्यीकरण करता है" },
  { key: 'guernica', name: "गेर्निका", t: D(1937, 4, 26), lon: -2.68, lat: 43.31, pal: 'ink', what: "जर्मन और इतालवी बमवर्षक फ़्रांको के लिए नगर को नष्ट कर देते हैं" },
  { key: 'munich', name: "म्यूनिख", t: D(1938, 9, 30), lon: 11.6, lat: 48.1, pal: 'ink', what: "म्यूनिख समझौता: सुडेटनलैंड जर्मनी को" },
  { key: 'pact', name: "मॉस्को", t: D(1939, 8, 23), lon: 37.6, lat: 55.75, pal: 'dark', what: "नाज़ी-सोवियत समझौता" },
  { key: 'dunkirk', name: "दनकर्क", t: D(1940, 5, 26), lon: 2.37, lat: 51.03, pal: 'blue', what: "लगभग 338,000 मित्र सैनिक ब्रिटेन निकाले गए" },
  { key: 'london', name: "लंदन", t: D(1940, 9, 7), lon: -0.13, lat: 51.5, pal: 'blue', what: "ब्लिट्ज़ (सितंबर 1940 – मई 1941)" },
  { key: 'stalingrad', name: "स्टालिनग्राद", t: D(1943, 2, 2), lon: 44.5, lat: 48.7, pal: 'blue', what: "जर्मन छठी सेना आत्मसमर्पण करती है" },
  { key: 'kursk', name: "कुर्स्क", t: D(1943, 7, 5), lon: 36.2, lat: 51.7, pal: 'blue', what: "पूर्व में आख़िरी जर्मन आक्रमण विफल" },
  { key: 'normandy', name: "नॉरमैंडी", t: D(1944, 6, 6), lon: -0.6, lat: 49.3, pal: 'blue', what: "डी-डे: मित्र राष्ट्र फ़्रांस में उतरते हैं" },
  { key: 'berlin', name: "बर्लिन", t: D(1945, 4, 16), lon: 13.4, lat: 52.5, pal: 'blue', what: "सोवियत सेना बर्लिन ले लेती है; हिटलर की आत्महत्या (30 अप्रैल)" },
];
export const AXIS_EVENTS = [
  ...AXIS_PINS.map(p => ({ t: p.t, text: p.what })),
  { t: D(1935, 10, 3), text: "इटली इथियोपिया पर आक्रमण करता है; संघ के प्रतिबंध विफल" },
  { t: D(1936, 7, 17), text: "स्पेनी गृहयुद्ध शुरू होता है; जर्मनी और इटली फ़्रांको का साथ देते हैं" },
  { t: D(1936, 10, 25), text: "रोम–बर्लिन धुरी" },
  { t: D(1938, 3, 12), text: "जर्मनी ऑस्ट्रिया का विलय करता है (एंशलुस)" },
  { t: D(1939, 3, 15), text: "जर्मनी प्राग पर क़ब्ज़ा कर लेता है: म्यूनिख समझौता टूटता है" },
  { t: D(1939, 3, 31), text: "ब्रिटेन और फ़्रांस पोलैंड की गारंटी देते हैं" },
  { t: D(1939, 4, 7), text: "इटली अल्बानिया पर आक्रमण करता है" },
  { t: D(1939, 9, 1), text: "जर्मनी पोलैंड पर आक्रमण करता है; ब्रिटेन और फ़्रांस युद्ध की घोषणा करते हैं (3 सितंबर)" },
  { t: D(1939, 9, 17), text: "सोवियत संघ पूर्वी पोलैंड पर आक्रमण करता है" },
  { t: D(1940, 4, 9), text: "जर्मनी डेनमार्क और नॉर्वे पर आक्रमण करता है" },
  { t: D(1940, 5, 10), text: "जर्मनी निचले देशों और फ़्रांस पर हमला करता है; चर्चिल प्रधानमंत्री" },
  { t: D(1940, 6, 22), text: "फ़्रांस युद्धविराम पर हस्ताक्षर करता है; विशी दक्षिण पर शासन करता है" },
  { t: D(1940, 7, 10), text: "ब्रिटेन की लड़ाई शुरू होती है" },
  { t: D(1941, 4, 6), text: "जर्मनी यूगोस्लाविया और यूनान पर आक्रमण करता है" },
  { t: D(1941, 6, 22), text: "ऑपरेशन बारबारोसा: जर्मनी सोवियत संघ पर आक्रमण करता है" },
  { t: D(1941, 12, 5), text: "मॉस्को के सामने सोवियत जवाबी हमला" },
  { t: D(1941, 12, 11), text: "जर्मनी संयुक्त राज्य अमेरिका के विरुद्ध युद्ध की घोषणा करता है" },
  { t: D(1942, 11, 8), text: "उत्तरी अफ़्रीका में मित्र राष्ट्रों का उतरना; जर्मनी विशी फ़्रांस पर क़ब्ज़ा कर लेता है" },
  { t: D(1943, 7, 10), text: "मित्र राष्ट्र सिसिली में उतरते हैं" },
  { t: D(1943, 9, 8), text: "इटली आत्मसमर्पण करता है; जर्मनी उत्तर पर क़ब्ज़ा कर लेता है" },
  { t: D(1944, 6, 22), text: "ऑपरेशन बैग्रेशन जर्मन आर्मी ग्रुप सेंटर को नष्ट कर देता है" },
  { t: D(1944, 8, 25), text: "पेरिस मुक्त होता है" },
  { t: D(1945, 5, 8), text: "जर्मनी बिना शर्त आत्मसमर्पण करता है" },
].sort((a, b) => a.t - b.t);
export const axisEvent = t => last(AXIS_EVENTS, t);
// the war's toll, rounded; every figure is an estimate and the ranges are wide (Britannica; USHMM; Our World in Data)
export const WW2 = { dead: [70, 85], ussr: [24, 27], germany: [6.6, 8.8], poland: [5.6, 5.8], yugo: [1.0, 1.7], uk: [0.45, 0.45], france: [0.55, 0.6], italy: [0.45, 0.5], dunkirk: 338000, blitz: 43000 };   // millions; Dunkirk men; Blitz dead (about 43,000 civilians)

// ---------- 8.9 the Holocaust, 1933–1945 (the European map, centre and east) ----------
export const HOLO = { y0: D(1933, 1, 1), y1: D(1945, 5, 9) };
export const holoYear = c => HOLO.y0 + (HOLO.y1 - HOLO.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
// the five killing centers in occupied Poland, with the USHMM's estimates of the Jews murdered in each; when the
// killing began. (USHMM: about 2.7 million Jews were murdered at the killing centers.)
export const CENTERS = [
  { key: 'chelmno', name: "हेल्मनो", t: D(1941, 12, 8), when: "दिसंबर 1941", lon: 18.73, lat: 52.15, n: "कम से कम 152,000" },
  { key: 'belzec', name: "बेल्जेत्स", t: D(1942, 3, 17), when: "मार्च 1942", lon: 23.46, lat: 50.37, n: "लगभग 435,000" },
  { key: 'sobibor', name: "सोबिबोर", t: D(1942, 5, 1), when: "मई 1942", lon: 23.59, lat: 51.45, n: "कम से कम 167,000" },
  { key: 'treblinka', name: "ट्रेब्लिंका", t: D(1942, 7, 23), when: "जुलाई 1942", lon: 22.05, lat: 52.63, n: "लगभग 925,000" },
  { key: 'auschwitz', name: "ऑशविट्ज़-बिरकेनाऊ", t: D(1942, 3, 1), when: "1942 की शुरुआत", lon: 19.18, lat: 50.03, n: "लगभग 1 million" },
];
export const CENTERS_TOTAL = 2.7;   // million (USHMM)
// the steps the page traces, and where they happened (USHMM; Britannica)
export const HOLO_PINS = [
  { key: 'nuremberg', name: "नूर्नबर्ग", t: D(1935, 9, 15), lon: 11.08, lat: 49.45, pal: 'ink', what: "नूर्नबर्ग कानून यहूदियों की नागरिकता छीन लेते हैं" },
  { key: 'vienna', name: "वियना", t: D(1938, 11, 9), lon: 16.37, lat: 48.21, pal: 'ink', what: "क्रिस्टलनाख़्त: जर्मनी और ऑस्ट्रिया भर में आराधनालय जलाए गए" },
  { key: 'lodz', name: "वुच", t: D(1940, 4, 30), lon: 19.46, lat: 51.76, pal: 'ink', what: "वुच की यहूदी बस्ती (घेटो) बंद कर दी जाती है" },
  { key: 'warsaw', name: "वारसॉ", t: D(1940, 11, 15), lon: 21.0, lat: 52.23, pal: 'ink', what: "वारसॉ की यहूदी बस्ती बंद कर दी जाती है; उसका विद्रोह, अप्रैल 1943" },
  { key: 'babyn', name: "बाबिन यार", t: D(1941, 9, 29), lon: 30.45, lat: 50.47, pal: 'ink', what: "जर्मन टुकड़ियाँ दो दिनों में कीव के 33,771 यहूदियों को गोली मार देती हैं" },
  { key: 'wannsee', name: "वानसी", t: D(1942, 1, 20), lon: 13.17, lat: 52.43, pal: 'ink', what: "अधिकारी “अंतिम समाधान” का समन्वय करते हैं" },
  { key: 'copenhagen', name: "कोपेनहेगन", t: D(1943, 10, 1), lon: 12.57, lat: 55.68, pal: 'blue', what: "डेनमार्क के लोग लगभग 7,200 यहूदियों को नावों से सुरक्षित स्वीडन पहुँचा देते हैं" },
];
export const HOLO_EVENTS = [
  { t: D(1933, 1, 30), text: "हिटलर चांसलर बनता है" },
  { t: D(1933, 4, 1), text: "यहूदी दुकानों का राष्ट्रव्यापी बहिष्कार; यहूदियों को सरकारी सेवा से निकाल दिया जाता है" },
  { t: D(1935, 9, 15), text: "नूर्नबर्ग कानून" },
  { t: D(1938, 11, 9), text: "क्रिस्टलनाख़्त; लगभग 30,000 यहूदी पुरुष यातना शिविरों में भेजे गए" },
  { t: D(1939, 9, 1), text: "जर्मनी पोलैंड पर आक्रमण करता है: लगभग 2 million यहूदी जर्मन शासन के अधीन" },
  { t: D(1939, 10, 1), text: "“अक्टियोन T4”: विकलांग लोगों की हत्या शुरू होती है" },
  { t: D(1940, 4, 30), text: "वुच की यहूदी बस्ती (घेटो) बंद कर दी जाती है" },
  { t: D(1940, 11, 15), text: "वारसॉ की यहूदी बस्ती बंद कर दी जाती है" },
  { t: D(1941, 6, 22), text: "सोवियत संघ पर आक्रमण: आइन्ज़ात्ज़ग्रुपेन मोर्चे के पीछे यहूदियों को गोली मारते हैं" },
  { t: D(1941, 9, 29), text: "बाबिन यार" },
  { t: D(1941, 12, 8), text: "हेल्मनो में गैस से हत्या शुरू होती है" },
  { t: D(1942, 1, 20), text: "वानसी सम्मेलन" },
  { t: D(1942, 3, 17), text: "ऑपरेशन राइनहार्ड: बेल्जेत्स, फिर सोबिबोर और ट्रेब्लिंका" },
  { t: D(1942, 7, 22), text: "वारसॉ की यहूदी बस्ती से ट्रेब्लिंका के लिए निर्वासन शुरू होते हैं" },
  { t: D(1943, 4, 19), text: "वारसॉ की यहूदी बस्ती का विद्रोह" },
  { t: D(1943, 10, 1), text: "डेनमार्क के यहूदियों की रक्षा" },
  { t: D(1944, 5, 15), text: "हंगरी से लगभग 437,000 यहूदी निर्वासित किए गए, अधिकतर ऑशविट्ज़ को" },
  { t: D(1944, 7, 23), text: "सोवियत सैनिक मायदानेक पहुँचते हैं" },
  { t: D(1945, 1, 27), text: "सोवियत सैनिक ऑशविट्ज़ को मुक्त कराते हैं" },
  { t: D(1945, 4, 15), text: "ब्रिटिश सैनिक बेर्गेन-बेल्सेन में प्रवेश करते हैं" },
  { t: D(1945, 5, 8), text: "जर्मनी आत्मसमर्पण करता है" },
];
export const holoEvent = t => last(HOLO_EVENTS, t);
// the Holocaust's toll (USHMM): about 6 million Jews, about two of every three of the 9 million Jews of prewar Europe;
// the Nazis' other victims, estimates (millions)
export const HOLOCAUST = { jews: 6, prewar: 9, roma: [0.25, 0.5], disabled: 0.25, sovietPOW: 3, poles: 1.8, hungary: 437000, danes: 7200, babyn: 33771 };

// ---------- 8.10 the new physics, the arts, and women's lives, 1895–1950 (a timeline) ----------
export const TL = { from: 1895, to: 1950 };
export const tlYear = c => TL.from + (TL.to - TL.from) * arc(frac(c / RUN), 0.04, 0.8, 0.9);
// row 0 science (red), 1 thought and the arts (blue), 2 society (dark) (Britannica)
export const CULTURE = [
  { row: 0, y: 1900, name: "प्लांक: ऊर्जा क्वांटा के रूप में आती है" },
  { row: 0, y: 1905, name: "आइंस्टाइन: विशेष सापेक्षता" },
  { row: 0, y: 1911, name: "रदरफ़ोर्ड: परमाणु का नाभिक" },
  { row: 0, y: 1913, name: "बोर का परमाणु मॉडल" },
  { row: 0, y: 1915, name: "आइंस्टाइन: सामान्य सापेक्षता" },
  { row: 0, y: 1926, name: "श्रोडिंगर का तरंग समीकरण" },
  { row: 0, y: 1927, name: "हाइज़नबर्ग: अनिश्चितता सिद्धांत" },
  { row: 0, y: 1938, name: "हान और स्ट्रासमान यूरेनियम के नाभिक को विखंडित करते हैं" },
  { row: 0, y: 1942, name: "फ़र्मी का रिएक्टर: पहली शृंखला अभिक्रिया" },
  { row: 0, y: 1945, name: "परमाणु बम" },
  { row: 1, y: 1900, name: "फ़्रायड, स्वप्नों की व्याख्या" },
  { row: 1, y: 1907, name: "पिकासो, Les Demoiselles d’Avignon: घनवाद" },
  { row: 1, y: 1916, name: "दादावाद, कैबरे वोल्तेयर, ज्यूरिख़ में" },
  { row: 1, y: 1919, name: "बाउहाउस, वाइमार" },
  { row: 1, y: 1922, name: "जॉयस की यूलिसीज़; एलियट की द वेस्ट लैंड" },
  { row: 1, y: 1924, name: "ब्रेतों का अतियथार्थवादी घोषणापत्र" },
  { row: 1, y: 1929, name: "रेमार्क, पश्चिमी मोर्चे पर सब शांत" },
  { row: 1, y: 1937, name: "पिकासो, गेर्निका" },
  { row: 1, y: 1943, name: "सार्त्र, अस्तित्व और शून्यता" },
  { row: 2, y: 1906, name: "फ़िनलैंड: महिलाओं को मताधिकार, यूरोप में सबसे पहले" },
  { row: 2, y: 1913, name: "नॉर्वे: महिलाओं को मताधिकार" },
  { row: 2, y: 1918, name: "ब्रिटेन (30 से अधिक आयु की महिलाएँ), जर्मनी: महिलाओं को मताधिकार" },
  { row: 2, y: 1928, name: "ब्रिटेन: महिलाओं को समान शर्तों पर मताधिकार" },
  { row: 2, y: 1944, name: "फ़्रांस: महिलाओं को मताधिकार मिलता है" },
];
export const ROWS = ['science', "विचार और कलाएँ", "महिलाएँ और समाज"];
export const cultureNow = (y, row) => { let e = null; for (const x of CULTURE) if (x.row === row && x.y <= y + 1e-6) e = x; return e; };
// women's work in the First World War (Britannica; Imperial War Museums): Britain's munitions workers
export const WOMEN = { munitions: "लगभग दस लाख" };

// ---------- 8.11 one conflict causing the next: the chain, built a link at a time ----------
// col: column left to right; kind: war (red), economic (blue), political (dark), result (paper)
export const CHAIN = [
  { key: 'imperial', name: "साम्राज्यों की प्रतिद्वंद्विता", col: 0, row: 0, kind: 'political' },
  { key: 'alliances', name: "गठबंधन प्रणाली", col: 0, row: 1, kind: 'political' },
  { key: 'militarism', name: "सैन्यवाद और युद्ध-योजनाएँ", col: 0, row: 2, kind: 'political' },
  { key: 'nationalism', name: 'nationalism', col: 0, row: 3, kind: 'political' },
  { key: 'ww1', name: "प्रथम विश्वयुद्ध", col: 1, row: 1.5, kind: 'war' },
  { key: 'russia', name: "रूसी क्रांति", col: 2, row: 0, kind: 'political' },
  { key: 'versailles', name: "वर्साय का समझौता", col: 2, row: 1.5, kind: 'political' },
  { key: 'debts', name: "युद्ध-ऋण और हर्जाने", col: 2, row: 3, kind: 'economic' },
  { key: 'appease', name: "तुष्टीकरण", col: 3, row: 0, kind: 'political' },
  { key: 'fascism', name: "फ़ासीवाद और नाज़ीवाद", col: 3, row: 1.5, kind: 'political' },
  { key: 'depression', name: "महामंदी", col: 3, row: 3, kind: 'economic' },
  { key: 'ww2', name: "द्वितीय विश्वयुद्ध", col: 4, row: 1.5, kind: 'war' },
  { key: 'holocaust', name: "होलोकॉस्ट", col: 5, row: 0.5, kind: 'result' },
  { key: 'coldwar', name: "एक बँटा हुआ यूरोप", col: 5, row: 2.5, kind: 'result' },
];
export const LINKS = [
  ['imperial', 'ww1'], ['alliances', 'ww1'], ['militarism', 'ww1'], ['nationalism', 'ww1'],
  ['ww1', 'russia'], ['ww1', 'versailles'], ['ww1', 'debts'],
  ['russia', 'appease'], ['versailles', 'appease'], ['russia', 'fascism'], ['versailles', 'fascism'], ['debts', 'depression'],
  ['depression', 'fascism'], ['fascism', 'ww2'], ['appease', 'ww2'], ['ww2', 'holocaust'], ['ww2', 'coldwar'],
];
const STEP = 0.045;   // each link grows in its own slot; the chain stands by 0.82, then sinks away (0.9–0.98)
export const linkU = (c, i) => { const u = frac(c / RUN), s = 0.04 + STEP * i; return smooth(s, s + 0.05, u) * (1 - smooth(0.9, 0.98, u)); };
// a box stands from the start (a first cause) or rises as the first arrow into it arrives
export const nodeU = (c, key) => { const i = LINKS.findIndex(l => l[1] === key), u = frac(c / RUN), s = i < 0 ? 0.01 : 0.04 + STEP * i + 0.045; return smooth(s, s + 0.03, u) * (1 - smooth(0.9, 0.98, u)); };
export const linkNow = c => { const u = frac(c / RUN); let k = -1; LINKS.forEach((_, i) => { if (u >= 0.04 + STEP * i) k = i; }); return k; };
export const nodeOf = key => CHAIN.find(n => n.key === key);
