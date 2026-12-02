// Global conflict, c. 1900–present: every date, number and name the pages, plates, readouts and questions use, and the
// clock of each scene. Pure functions; every run is 30 s and every loop closes on it. Dates are fractional years (D).
// Borders are drawn on modern countries' tiles, so every map is a schematic of who held what, not a survey; where
// historians' estimates differ (death tolls above all) the range is kept and the pages say so.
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
const last = (list, t) => { let e = null; for (const v of list) if (v.t <= t + 1e-6) e = v; return e; };

// even–odd point in polygon on [lon, lat] pairs (maps.js has the same; this file must not load three.js)
export function inPoly(poly, lon, lat) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++)
    if ((poly[i][1] > lat) !== (poly[j][1] > lat) && lon < (poly[j][0] - poly[i][0]) * (lat - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c;
  return c;
}
const isIn = (...names) => t => names.includes(t.country);

export const UNIT = { from: 1900, share: '8–10%' };

// ---------- 7.1 the old regimes fall (Britannica, by country). The world map, 1900–1924 ----------
export const FALL = { y0: 1900, y1: 1924 };
export const fallYear = c => FALL.y0 + (FALL.y1 - FALL.y0) * arc(frac(c / RUN));
const RU_LANDS = ['Russia', "फ़िनलैंड", "एस्टोनिया", "लातविया", "लिथुआनिया", 'Belarus', 'Ukraine', "मोल्दोवा", "जॉर्जिया", "आर्मीनिया", "अज़रबैजान", "कज़ाख़स्तान", "उज़्बेकिस्तान", "तुर्कमेनिस्तान", "किर्गिज़स्तान", "ताजिकिस्तान"];
const AH_LANDS = ["ऑस्ट्रिया", "हंगरी", 'Czechia', "स्लोवाकिया", "स्लोवेनिया", "क्रोएशिया", "बोस्निया और हर्ज़े."];
const OT_ARAB = ["सीरिया", "इराक़", "जॉर्डन", "लेबनान", "इज़राइल", "फ़िलिस्तीन"];
// where each old regime stood, and when it fell: tiles turn red from `seed` between fell[0] and fell[1]
export const REGIMES = [
  { key: 'mexico', name: "पोर्फिरियो दीआस का मेक्सिको", after: 'Mexico', fell: [D(1910, 11, 20), D(1911, 5, 25)], seed: [-106.1, 28.6], where: isIn('Mexico'),
    text: "मादेरो विद्रोह का आह्वान करते हैं (20 नवंबर 1910); दीआस इस्तीफ़ा देते हैं (25 मई 1911)" },
  { key: 'qing', name: "चिंग चीन", after: "चीन गणराज्य", fell: [D(1911, 10, 10), D(1912, 2, 12)], seed: [114.3, 30.6], where: isIn('China', "मंगोलिया"),
    text: "वूचांग विद्रोह (10 अक्टूबर 1911); अंतिम सम्राट पूयी पद त्यागते हैं (12 फ़रवरी 1912)" },
  { key: 'libya', name: "उस्मानी लीबिया", after: "इतालवी लीबिया", fell: [D(1911, 9, 29), D(1912, 10, 18)], seed: [13.2, 32.9], where: isIn("लीबिया"),
    text: "इटली उस्मानियों से लीबिया छीन लेता है (1911–1912)" },
  { key: 'russia', name: "रूसी साम्राज्य", after: "सोवियत रूस", fell: [D(1917, 3, 8), D(1917, 11, 7)], seed: [30.3, 59.9],
    where: t => RU_LANDS.includes(t.country) || (t.country === 'Poland' && t.lon > 18.5 && t.lat > 50.3 && t.lat < 53.3),
    text: "फ़रवरी क्रांति: ज़ार निकोलस द्वितीय पद त्यागते हैं (मार्च 1917); बोल्शेविक सत्ता हथियाते हैं (7 नवंबर 1917)" },
  { key: 'arab', name: "उस्मानी अरब प्रांत", after: "ब्रिटिश और फ़्रांसीसी शासन", fell: [D(1917, 3, 11), D(1918, 10, 30)], seed: [47.8, 30.5],
    where: t => OT_ARAB.includes(t.country) || (t.country === 'Saudi Arabia' && t.lon < 41) || t.country === 'Yemen',
    text: "ब्रिटिश और अरब सेनाएँ बग़दाद (मार्च 1917), यरुशलम (दिसंबर 1917) और दमिश्क (अक्टूबर 1918) पर कब्ज़ा करती हैं" },
  { key: 'austria', name: "ऑस्ट्रिया-हंगरी", after: "नए राष्ट्र-राज्य", fell: [D(1918, 10, 28), D(1918, 11, 13)], seed: [16.4, 48.2],
    where: t => AH_LANDS.includes(t.country) || (t.country === 'Poland' && t.lat <= 50.3 && t.lon > 19) || (t.country === 'Ukraine' && t.lon < 26 && t.lat > 47.8) || (t.country === 'Romania' && t.lat > 45.6 && t.lon < 26),
    text: "चेकोस्लोवाकिया स्वतंत्रता घोषित करता है (28 अक्टूबर 1918); अंतिम हैब्सबर्ग सम्राट हट जाते हैं (11 नवंबर 1918)" },
  { key: 'germany', name: "जर्मन साम्राज्य", after: "वाइमर गणराज्य", fell: [D(1918, 11, 3), D(1918, 11, 9)], seed: [10.1, 54.3],
    where: t => t.country === 'Germany' || (t.country === 'Poland' && (t.lon <= 18.5 || t.lat >= 53.3)),
    text: "कील में नाविक विद्रोह करते हैं (3 नवंबर 1918); कैसर विल्हेल्म द्वितीय पद त्यागते हैं (9 नवंबर 1918)" },
  { key: 'turkey', name: "उस्मानी सल्तनत", after: "तुर्की गणराज्य", fell: [D(1922, 11, 1), D(1923, 10, 29)], seed: [32.9, 39.9], where: isIn('Turkey'),
    text: "सल्तनत समाप्त (1 नवंबर 1922); मुस्तफ़ा कमाल तुर्की गणराज्य की घोषणा करते हैं (29 अक्टूबर 1923)" },
];
export const regimeKeys = ['mexico', 'qing', 'russia', 'turkey'];   // the four the page follows; the others are context
// Japan's empire (blue): Taiwan from 1895; Korea a protectorate from November 1905, annexed 22 August 1910
export const JAPAN = { taiwan: 1895, korea: [D(1905, 11, 17), D(1910, 8, 22)], tsushima: D(1905, 5, 27), portsmouth: D(1905, 9, 5) };
// the empires that held on (dark): Western Europe's, with their colonies (Britannica, 1914 holdings)
export const HELD = {
  uk: ['United Kingdom', "आयरलैंड", "कनाडा", "ऑस्ट्रेलिया", "न्यूज़ीलैंड", "दक्षिण अफ्रीका", "लेसोथो", 'eSwatini', "बोत्सवाना", "ज़िम्बाब्वे", "ज़ाम्बिया", "मलावी", "केन्या", "युगांडा", "सूडान", "दक्षिण सूडान", 'Egypt',
    'Nigeria', "घाना", "सिएरा लियोन", "गाम्बिया", "भारत", "पाकिस्तान", "बांग्लादेश", "म्यांमार", "श्रीलंका", "मलेशिया", "सोमालीलैंड", "गुयाना", "साइप्रस", "कुवैत", "क़तर", "संयुक्त अरब अमीरात"],
  fr: ['France', "अल्जीरिया", "ट्यूनीशिया", 'Morocco', "मॉरीतानिया", "सेनेगल", "माली", "गिनी", "कोत द'इवोआर", "बुर्किना फ़ासो", "नाइजर", "बेनिन", "चाड", "मध्य अफ्रीकी गणराज्य", "कांगो", "गैबॉन",
    "मेडागास्कर", "वियतनाम", "लाओस", "कंबोडिया", "जिबूती"],
  other: ["नीदरलैंड", "इंडोनेशिया", "सूरीनाम", "बेल्जियम", "लोकतांत्रिक गणराज्य कांगो", "पुर्तगाल", "अंगोला", "मोज़ाम्बिक"],
};
// the places that rise as the year reaches them. pal: red revolution, blue Japan, ink foreign intervention
export const FALL_PINS = [
  { key: 'beijing', name: "बीजिंग", y: D(1900, 6, 20), lon: 116.4, lat: 39.9, pal: 'ink', what: "बॉक्सर विद्रोह; आठ विदेशी शक्तियाँ सेनाएँ भेजती हैं (1900)" },
  { key: 'tsushima', name: "त्सुशिमा", y: JAPAN.tsushima, lon: 129.5, lat: 34.3, pal: 'blue', what: "जापान रूस का बेड़ा डुबो देता है (27–28 मई 1905)" },
  { key: 'mexico', name: 'Mexico', y: D(1910, 11, 20), lon: -102, lat: 23.5, pal: 'red', what: "मेक्सिको की क्रांति शुरू होती है (1910)" },
  { key: 'wuchang', name: "वूचांग", y: D(1911, 10, 10), lon: 114.3, lat: 30.6, pal: 'red', what: "1911 की क्रांति शुरू होती है" },
  { key: 'petrograd', name: "पेत्रोग्राद", y: D(1917, 3, 8), lon: 30.3, lat: 59.9, pal: 'red', what: "रूसी क्रांतियाँ (1917)" },
  { key: 'ankara', name: "अंकारा", y: D(1923, 10, 29), lon: 32.9, lat: 39.9, pal: 'red', what: "तुर्की गणराज्य (1923)" },
];
export const FALL_EVENTS = [
  { t: D(1900, 6, 20), text: "बॉक्सर विद्रोह बीजिंग के विदेशी दूतावासों की घेराबंदी करता है" },
  { t: D(1904, 2, 8), text: "रूस-जापान युद्ध शुरू होता है" },
  { t: D(1905, 1, 22), text: "ख़ूनी रविवार: रूस में क्रांति; ज़ार ड्यूमा की अनुमति देता है" },
  { t: JAPAN.tsushima, text: "जापान त्सुशिमा में रूसी बेड़ा नष्ट कर देता है" },
  { t: D(1908, 7, 24), text: "यंग टर्क्स उस्मानी सुल्तान को संविधान बहाल करने पर मजबूर करते हैं" },
  { t: JAPAN.korea[1], text: "जापान कोरिया का विलय करता है" },
  ...REGIMES.map(r => ({ t: r.fell[0], text: r.text })),
  { t: D(1917, 2, 5), text: "मेक्सिको का नया संविधान: भूमि सुधार, श्रम अधिकार, राष्ट्र की भूमिगत संपदा" },
  { t: D(1920, 5, 21), text: "मेक्सिको की क्रांति की लड़ाई अधिकांशतः समाप्त" },
  { t: D(1921, 7, 1), text: "शंघाई में चीनी साम्यवादी पार्टी की स्थापना" },
  { t: D(1922, 12, 30), text: "सोवियत समाजवादी गणराज्य संघ (USSR) का गठन" },
].sort((a, b) => a.t - b.t);
export const fallEvent = y => last(FALL_EVENTS, y);
export const regimeFallen = (r, y) => y >= r.fell[1];

// ---------- 7.2 the July crisis and the war's spread, on the map of Europe ----------
// the clock: the first half of the arc runs the crisis day by day (Sarajevo to the Marne), the second the war's spread
export const JULY = { a0: D(1914, 6, 28), a1: D(1914, 9, 12), b1: D(1917, 7, 15), split: 0.55 };
export const julyDate = c => { const k = arc(frac(c / RUN), 0.03, 0.8, 0.9), s = JULY.split; return k < s ? JULY.a0 + (JULY.a1 - JULY.a0) * k / s : JULY.a1 + (JULY.b1 - JULY.a1) * (k - s) / (1 - s); };
// which state held a tile in 1914 (modern countries split where 1914's borders ran; approximate)
export function polity1914(t) {
  const c = t.country, { lon, lat } = t;
  if (c === 'Germany' || (c === 'Russia' && lon < 23 && lat < 56)) return 'de';
  if (c === 'Poland') return (lat > 53.2 && lon < 22.8) || lon < 17.8 || (lat < 51.3 && lon < 19.2) ? 'de' : lat < 50.4 && lon >= 19.2 ? 'ah' : 'ru';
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
  if (OT_ARAB.includes(c)) return 'ot';
  if (c === 'Greece') return lon > 24.6 && lat > 40.75 && lat < 41.8 ? 'bg' : 'gr';
  if (c === 'Bulgaria') return lat > 43.4 && lon > 26.8 ? 'ro' : 'bg';
  if (RU_LANDS.includes(c)) return 'ru';
  if (['United Kingdom', "आयरलैंड", "साइप्रस", "उत्तरी साइप्रस"].includes(c)) return 'uk';
  if (c === 'Morocco' && lat > 34.9 && lon < -2) return 'es';
  if (["अल्जीरिया", "ट्यूनीशिया", 'Morocco'].includes(c)) return 'fr';
  return { Belgium: 'be', Netherlands: 'nl', Portugal: 'pt', Spain: 'es', Switzerland: 'ch', Norway: 'no', Sweden: 'se', Albania: 'al', Iran: 'ir' }[c] || null;
}
// each state's course: [date, side, level] from that date (side red: the Central Powers' bloc; blue: the Entente's;
// level 0.4 allied in peace, 1 at war). Italy, in the Triple Alliance, stays out in 1914 and joins the Allies in 1915.
export const SIDES = {
  de: { name: 'Germany', steps: [[1914, 'red', 0.4], [D(1914, 8, 1), 'red', 1]] },
  ah: { name: "ऑस्ट्रिया-हंगरी", steps: [[1914, 'red', 0.4], [D(1914, 7, 28), 'red', 1]] },
  it: { name: 'Italy', steps: [[1914, 'red', 0.4], [D(1914, 8, 3), null, 0], [D(1915, 5, 23), 'blue', 1]] },
  ot: { name: "उस्मानी साम्राज्य", steps: [[D(1914, 8, 2), 'red', 0.4], [D(1914, 10, 29), 'red', 1]] },
  bg: { name: 'Bulgaria', steps: [[D(1915, 10, 14), 'red', 1]] },
  fr: { name: 'France', steps: [[1914, 'blue', 0.4], [D(1914, 8, 3), 'blue', 1]] },
  ru: { name: 'Russia', steps: [[1914, 'blue', 0.4], [D(1914, 8, 1), 'blue', 1]] },
  uk: { name: "ब्रिटेन", steps: [[1914, 'blue', 0.4], [D(1914, 8, 4), 'blue', 1]] },
  rs: { name: 'Serbia', steps: [[D(1914, 7, 28), 'blue', 1]] },
  me: { name: 'Montenegro', steps: [[D(1914, 8, 6), 'blue', 1]] },
  be: { name: "बेल्जियम", steps: [[D(1914, 8, 4), 'blue', 1]] },
  pt: { name: "पुर्तगाल", steps: [[D(1916, 3, 9), 'blue', 1]] },
  ro: { name: 'Romania', steps: [[D(1916, 8, 27), 'blue', 1]] },
  gr: { name: 'Greece', steps: [[D(1917, 6, 30), 'blue', 1]] },
};
// a side's level for a state at date t: each step eases in over w years from its date
export function sideLevel(steps, side, t, w = 0.012) {
  let v = 0, prev = 0;
  for (const [d, s, l] of steps) { const now = s === side ? l : 0; v += (now - prev) * smooth(d, d + w, t); prev = now; }
  return v;
}
export const JULY_EVENTS = [
  { t: D(1914, 6, 28), text: "आर्कड्यूक फ़्रांज़ फ़र्डिनेंड की साराजेवो में हत्या" },
  { t: D(1914, 7, 5), text: "जर्मनी ऑस्ट्रिया-हंगरी को समर्थन का वचन देता है (“खुला चेक”)" },
  { t: D(1914, 7, 23), text: "ऑस्ट्रिया-हंगरी का सर्बिया को अल्टीमेटम" },
  { t: D(1914, 7, 28), text: "ऑस्ट्रिया-हंगरी सर्बिया के विरुद्ध युद्ध की घोषणा करता है" },
  { t: D(1914, 7, 30), text: "रूस सामान्य लामबंदी का आदेश देता है" },
  { t: D(1914, 8, 1), text: "जर्मनी रूस के विरुद्ध युद्ध की घोषणा करता है" },
  { t: D(1914, 8, 3), text: "जर्मनी फ़्रांस के विरुद्ध युद्ध की घोषणा करता है; इटली तटस्थ रहता है" },
  { t: D(1914, 8, 4), text: "जर्मनी बेल्जियम पर आक्रमण करता है; ब्रिटेन जर्मनी के विरुद्ध युद्ध की घोषणा करता है" },
  { t: D(1914, 9, 6), text: "मार्न की पहली लड़ाई जर्मनों को पेरिस से पहले रोक देती है" },
  { t: D(1914, 10, 29), text: "उस्मानी साम्राज्य युद्ध में उतरता है" },
  { t: D(1915, 5, 23), text: "इटली ऑस्ट्रिया-हंगरी के विरुद्ध युद्ध की घोषणा करता है" },
  { t: D(1915, 10, 14), text: "बुल्गारिया केंद्रीय शक्तियों में शामिल होता है" },
  { t: D(1916, 3, 9), text: "जर्मनी पुर्तगाल के विरुद्ध युद्ध की घोषणा करता है" },
  { t: D(1916, 8, 27), text: "रोमानिया मित्र राष्ट्रों में शामिल होता है" },
  { t: D(1917, 4, 6), text: "संयुक्त राज्य अमेरिका जर्मनी के विरुद्ध युद्ध की घोषणा करता है" },
  { t: D(1917, 6, 30), text: "यूनान मित्र राष्ट्रों में शामिल होता है" },
];
export const julyEvent = t => last(JULY_EVENTS, t);
export const SARAJEVO = { lon: 18.41, lat: 43.86, t: D(1914, 6, 28) };
// Germany's sweep through Belgium toward Paris (the Schlieffen Plan, as carried out), 4 August to 5 September 1914
export const SWEEP = { t0: D(1914, 8, 4), t1: D(1914, 9, 5), pts: [[6.9, 50.9], [5.6, 50.65], [4.4, 50.6], [3.4, 50.1], [2.9, 49.4], [2.6, 48.95]] };
// the Western Front as it set in late 1914, from the Channel to Switzerland (trench line, approximate)
export const FRONT = { t0: D(1914, 9, 15), t1: D(1914, 11, 22), pts: [[2.75, 51.13], [2.88, 50.85], [2.78, 50.29], [2.95, 49.58], [4.03, 49.25], [5.38, 49.16], [5.6, 48.85], [6.6, 48.4], [7.15, 47.55]] };

// ---------- 7.3 the world at war, 1914–1918, and the men brought from the colonies ----------
export const WW1 = { t0: D(1914, 7, 28), t1: D(1918, 11, 11) };
export const ww1Date = c => WW1.t0 + (WW1.t1 - WW1.t0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
// who was in the war where, by modern country (colonies with their rulers; Britannica). steps as in SIDES.
const CP = (...s) => ({ steps: s });
export const WORLD14 = [
  { key: 'de', name: 'Germany', where: t => t.country === 'Germany' || (t.country === 'Poland' && (t.lon <= 18.5 || t.lat >= 53.3)), ...CP([1914, 'red', 1]) },
  { key: 'ah', name: "ऑस्ट्रिया-हंगरी", where: t => AH_LANDS.includes(t.country) || (t.country === 'Poland' && t.lat <= 50.3 && t.lon > 19) || (t.country === 'Ukraine' && t.lon < 26 && t.lat > 47.8) || (t.country === 'Romania' && t.lat > 45.6 && t.lon < 26), ...CP([1914, 'red', 1]) },
  { key: 'ot', name: "उस्मानी साम्राज्य", where: t => t.country === 'Turkey' || OT_ARAB.includes(t.country) || (t.country === 'Saudi Arabia' && t.lon < 41) || t.country === 'Yemen', ...CP([D(1914, 10, 29), 'red', 1]) },
  { key: 'bg', name: 'Bulgaria', where: isIn('Bulgaria'), ...CP([D(1915, 10, 14), 'red', 1]) },
  // Germany's colonies: Central Powers' ground until taken
  { key: 'togo', name: "टोगोलैंड", where: isIn("टोगो"), ...CP([1914, 'red', 1], [D(1914, 8, 26), 'blue', 1]) },
  { key: 'newguinea', name: "जर्मन न्यू गिनी", where: t => t.country === 'Papua New Guinea' && t.lat > -6, ...CP([1914, 'red', 1], [D(1914, 9, 17), 'blue', 1]) },
  { key: 'swa', name: "जर्मन दक्षिण-पश्चिम अफ्रीका", where: isIn("नामीबिया"), ...CP([1914, 'red', 1], [D(1915, 7, 9), 'blue', 1]) },
  { key: 'kamerun', name: "कामेरुन", where: isIn("कैमरून"), ...CP([1914, 'red', 1], [D(1916, 2, 18), 'blue', 1]) },
  { key: 'gea', name: "जर्मन पूर्वी अफ्रीका", where: isIn("तंज़ानिया", "रवांडा", "बुरुंडी"), ...CP([1914, 'red', 1]) },   // Lettow-Vorbeck surrendered on 25 November 1918, after the armistice
  { key: 'ru', name: 'Russia', where: t => RU_LANDS.includes(t.country) || (t.country === 'Poland' && t.lon > 18.5 && t.lat > 50.3 && t.lat < 53.3), ...CP([D(1914, 8, 1), 'blue', 1], [D(1918, 3, 3), null, 0]) },
  { key: 'rs', name: "सर्बिया और मोंटेनेग्रो", where: isIn('Serbia', 'Montenegro', 'Kosovo', 'Macedonia'), ...CP([D(1914, 7, 28), 'blue', 1]) },
  { key: 'fr', name: "फ़्रांस और उसका साम्राज्य", where: t => HELD.fr.includes(t.country), ...CP([D(1914, 8, 3), 'blue', 1]) },
  { key: 'uk', name: "ब्रिटेन और उसका साम्राज्य", where: t => HELD.uk.includes(t.country) || (t.country === 'Papua New Guinea' && t.lat <= -6), ...CP([D(1914, 8, 4), 'blue', 1]) },
  { key: 'be', name: "बेल्जियम और कांगो", where: isIn("बेल्जियम", "लोकतांत्रिक गणराज्य कांगो"), ...CP([D(1914, 8, 4), 'blue', 1]) },
  { key: 'jp', name: "जापान और उसका साम्राज्य", where: isIn("जापान", 'North Korea', 'South Korea', "ताइवान"), ...CP([D(1914, 8, 23), 'blue', 1]) },
  { key: 'it', name: "इटली और उसके उपनिवेश", where: isIn('Italy', "लीबिया", "इरीट्रिया", "सोमालिया"), ...CP([D(1915, 5, 23), 'blue', 1]) },
  { key: 'pt', name: "पुर्तगाल और उसके उपनिवेश", where: isIn("पुर्तगाल", "अंगोला", "मोज़ाम्बिक", 'Guinea-Bissau', 'Timor-Leste'), ...CP([D(1916, 3, 9), 'blue', 1]) },
  { key: 'ro', name: 'Romania', where: isIn('Romania', "मोल्दोवा"), ...CP([D(1916, 8, 27), 'blue', 1], [D(1918, 5, 7), null, 0], [D(1918, 11, 10), 'blue', 1]) },
  { key: 'us', name: "संयुक्त राज्य", where: isIn('USA', "फ़िलीपींस", "क्यूबा", "पनामा"), ...CP([D(1917, 4, 6), 'blue', 1]) },
  { key: 'gr', name: 'Greece', where: isIn('Greece'), ...CP([D(1917, 6, 30), 'blue', 1]) },
  { key: 'th', name: "स्याम", where: isIn("थाईलैंड"), ...CP([D(1917, 7, 22), 'blue', 1]) },
  { key: 'lr', name: "लाइबेरिया", where: isIn("लाइबेरिया"), ...CP([D(1917, 8, 4), 'blue', 1]) },
  { key: 'cn', name: 'China', where: isIn('China'), ...CP([D(1917, 8, 14), 'blue', 1]) },
  { key: 'br', name: "ब्राज़ील", where: isIn("ब्राज़ील"), ...CP([D(1917, 10, 26), 'blue', 1]) },
];
// the men brought to the war by sea: a route each, a ship sailing it from the year it began. Numbers are rounded and
// approximate (Britannica; Commonwealth War Graves Commission; estimates vary).
const SUEZ = [[51, 12.3], [43.5, 12.6], [38.5, 20], [34, 27.5], [32.5, 31.2]];
export const ROUTES = [
  { key: 'india', name: "भारत", from: D(1914, 8, 24), who: "भारतीय सैनिक और मज़दूर", n: "1 मिलियन से अधिक ने विदेश में सेवा की", pts: [[72.8, 18.9], [62, 14], ...SUEZ, [25, 33.8], [15, 36.6], [8.5, 40.5], [5.4, 43.3]] },
  { key: 'wafrica', name: "पश्चिम अफ़्रीका", from: D(1914, 9, 1), who: "टिराइयर सेनेगले, फ़्रांसीसी पश्चिमी अफ्रीका से", n: "लगभग 200,000 की भर्ती हुई", pts: [[-17.4, 14.7], [-19, 22], [-12, 31], [-7.5, 35.6], [-2, 36.3], [3, 39], [5.4, 43.3]] },
  { key: 'anzac', name: "ऑस्ट्रेलिया और न्यूज़ीलैंड", from: D(1914, 11, 1), who: "ऑस्ट्रेलियाई और न्यूज़ीलैंड के सैनिक (ANZAC)", n: "गैलीपोली, 1915; फिर पश्चिमी मोर्चा", pts: [[117.9, -35.0], [100, -22], [80, -6], [62, 9], ...SUEZ, [28, 35.5], [26.3, 40.1]] },
  { key: 'canada', name: "कनाडा", from: D(1914, 10, 3), who: "कनाडाई सैनिक", n: "लगभग 620,000 भर्ती हुए", pts: [[-63.6, 44.6], [-48, 47.5], [-28, 50.6], [-10, 50.4], [-1.4, 50.6]] },
  { key: 'china', name: 'China', from: D(1917, 1, 1), who: "चीनी श्रमिक दल", n: "फ़्रांस में लगभग 140,000 मज़दूर", pts: [[122.1, 37.5], [124, 30], [117.5, 20], [109, 10], [103.8, 1.6], [95, 5.6], [80, 5.8], [62, 12], ...SUEZ, [20, 34.3], [9, 38.6], [5.4, 43.3]] },
  { key: 'usa', name: "संयुक्त राज्य", from: D(1917, 6, 1), who: "अमेरिकी अभियान बल", n: "लगभग 2 मिलियन फ़्रांस पहुँचे", pts: [[-74, 40.5], [-52, 42.5], [-26, 46.5], [-4.5, 48.4]] },
];
export const ROUTE_TRIP = 7.5;   // s per crossing: four a run
export const WW1_EVENTS = [
  { t: WW1.t0, text: "ऑस्ट्रिया-हंगरी सर्बिया के विरुद्ध युद्ध की घोषणा करता है" },
  { t: D(1914, 8, 23), text: "जापान जर्मनी के विरुद्ध युद्ध की घोषणा करता है" },
  { t: D(1914, 9, 6), text: "मार्न: जर्मन बढ़त रुकती है; खंदक युद्ध शुरू होता है" },
  { t: D(1914, 10, 29), text: "उस्मानी साम्राज्य युद्ध में उतरता है" },
  { t: D(1915, 4, 22), text: "जर्मनी इप्रेस में विषैली गैस (क्लोरीन) छोड़ता है" },
  { t: D(1915, 4, 25), text: "गैलीपोली में मित्र राष्ट्रों की लैंडिंग (जनवरी 1916 तक)" },
  { t: D(1915, 5, 7), text: "एक जर्मन पनडुब्बी लूसिटानिया को डुबो देती है" },
  { t: D(1916, 2, 21), text: "वर्दुन (दिसंबर 1916 तक)" },
  { t: D(1916, 7, 1), text: "सोम (नवंबर 1916 तक); सितंबर में पहली बार टैंकों का प्रयोग" },
  { t: D(1917, 4, 6), text: "संयुक्त राज्य अमेरिका जर्मनी के विरुद्ध युद्ध की घोषणा करता है" },
  { t: D(1917, 11, 7), text: "रूस में बोल्शेविक सत्ता में आते हैं" },
  { t: D(1918, 3, 3), text: "ब्रेस्ट-लितोव्स्क की संधि: रूस युद्ध से बाहर" },
  { t: D(1918, 3, 21), text: "जर्मनी का वसंत आक्रमण, उसका अंतिम" },
  { t: D(1918, 11, 11), text: "युद्धविराम" },
];
export const ww1Event = t => last(WW1_EVENTS, t);
export const WW1_PINS = [
  { name: "पश्चिमी मोर्चा", lon: 3.5, lat: 49.8, t: D(1914, 9, 15) },
  { name: 'Gallipoli', lon: 26.3, lat: 40.2, t: D(1915, 4, 25), end: D(1916, 1, 9) },
];
// the war's toll, rounded (Britannica: about 8.5 million military dead; civilian estimates vary widely)
export const WW1_DEAD = { military: 8.5, mobilized: 65 };   // millions

// ---------- 7.4 the contracting spiral of world trade (Kindleberger, The World in Depression, 1973, from the League
// of Nations): total imports of 75 countries in January of each year, millions of US gold dollars a month ----------
export const SPIRAL = [[1929, 2997.7], [1930, 2738.9], [1931, 1838.9], [1932, 1206.0], [1933, 992.4]];
export const TRADE_FALL = 1 - SPIRAL[4][1] / SPIRAL[0][1];
// between the Januaries the curve is joined log-linearly (the months in between are not drawn from data)
export const tradeAt = y => {
  if (y <= SPIRAL[0][0]) return SPIRAL[0][1];
  for (let i = 1; i < SPIRAL.length; i++) if (y <= SPIRAL[i][0]) { const [a, pa] = SPIRAL[i - 1], [b, pb] = SPIRAL[i]; return pa * (pb / pa) ** ((y - a) / (b - a)); }
  return SPIRAL[SPIRAL.length - 1][1];
};
export const spiralYear = c => SPIRAL[0][0] + (SPIRAL[4][0] - SPIRAL[0][0]) * arc(frac(c / RUN), 0.05, 0.8, 0.9);
// the depression in numbers the page quotes (US: BLS/Lebergott; Germany: registered unemployed; Dow Jones)
export const DEP = { usUnemp1933: 24.9, germanyUnemp1932: 6, dowPeak: 381.17, dowLow: 41.22, smoot: D(1930, 6, 17), creditAnstalt: D(1931, 5, 11), ukGold: D(1931, 9, 21) };
export const DOW_FALL = 1 - DEP.dowLow / DEP.dowPeak;
// what governments did: the page's table and the figure's ring of responses
export const RESPONSES = [
  { key: 'newdeal', who: "संयुक्त राज्य अमेरिका", what: "न्यू डील (1933 से): राहत रोज़गार, बैंक और शेयर बाज़ार का नियमन, सामाजिक सुरक्षा" },
  { key: 'soviet', who: "सोवियत संघ", what: "पंचवर्षीय योजनाएँ (1928 से) और खेतों का जबरन सामूहिकीकरण" },
  { key: 'fascist', who: "इटली, जर्मनी", what: "राज्य-निर्देशित निगमवादी अर्थव्यवस्थाएँ, सार्वजनिक निर्माण और पुनःशस्त्रीकरण" },
  { key: 'latin', who: "ब्राज़ील, मेक्सिको", what: "वर्गास का एस्तादो नोवो (1937); कार्देनास मेक्सिको के तेल का राष्ट्रीयकरण करते हैं (1938)" },
  { key: 'japan', who: "जापान", what: "घाटे का खर्च, सस्ता येन, सैन्य खर्च और विस्तार" },
];

// ---------- 7.5 the peace settlement and what it left unresolved, 1918–1932 (the Afro-Eurasian map) ----------
export const PEACE = { y0: D(1917, 11, 1), y1: D(1932, 12, 1) };
export const peaceYear = c => PEACE.y0 + (PEACE.y1 - PEACE.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
// new nation-states (blue), each from its declaration (Britannica)
export const NEWSTATES = [
  { name: "फ़िनलैंड", y: D(1917, 12, 6), seed: [24.9, 60.2], where: isIn("फ़िनलैंड") },
  { name: "लिथुआनिया", y: D(1918, 2, 16), seed: [25.3, 54.7], where: isIn("लिथुआनिया") },
  { name: "एस्टोनिया", y: D(1918, 2, 24), seed: [24.7, 59.4], where: isIn("एस्टोनिया") },
  { name: "चेकोस्लोवाकिया", y: D(1918, 10, 28), seed: [14.4, 50.1], where: isIn('Czechia', "स्लोवाकिया") },
  { name: 'Poland', y: D(1918, 11, 11), seed: [21.0, 52.2], where: isIn('Poland') },
  { name: "ऑस्ट्रिया", y: D(1918, 11, 12), seed: [16.4, 48.2], where: isIn("ऑस्ट्रिया") },
  { name: "हंगरी", y: D(1918, 11, 16), seed: [19.0, 47.5], where: isIn("हंगरी") },
  { name: "लातविया", y: D(1918, 11, 18), seed: [24.1, 56.9], where: isIn("लातविया") },
  { name: "यूगोस्लाविया (सर्बों, क्रोएटों और स्लोवेनों का राज्य)", short: "यूगोस्लाविया", y: D(1918, 12, 1), seed: [20.5, 44.8], where: isIn("स्लोवेनिया", "क्रोएशिया", "बोस्निया और हर्ज़े.", 'Serbia', 'Montenegro', 'Kosovo', 'Macedonia') },
  { name: "अफ़ग़ानिस्तान (पूर्ण स्वतंत्रता)", short: "अफ़ग़ानिस्तान", y: D(1919, 8, 8), seed: [69.2, 34.5], where: isIn("अफ़ग़ानिस्तान") },
  { name: "मिस्र (नाममात्र की स्वतंत्रता)", short: 'Egypt', y: D(1922, 2, 28), seed: [31.2, 30.0], where: isIn('Egypt'), level: 0.5 },
  { name: "आयरिश फ़्री स्टेट", short: "आयरिश फ़्री स्टेट", y: D(1922, 12, 6), seed: [-6.3, 53.3], where: isIn("आयरलैंड") },
  { name: 'Turkey', y: D(1923, 10, 29), seed: [32.9, 39.9], where: isIn('Turkey') },
  { name: "इराक़ (जनादेश समाप्त)", short: "इराक़", y: D(1932, 10, 3), seed: [44.4, 33.3], where: isIn("इराक़") },
];
// League of Nations mandates (red): territory taken from Germany and the Ottoman Empire, governed by the victors
// "until such time as they are able to stand alone". Middle East: San Remo, April 1920; Africa: allotted May 1919
export const MANDATES = [
  { key: 'syria', name: "सीरिया और लेबनान", power: 'France', y: D(1920, 4, 25), seed: [36.3, 33.5], where: isIn("सीरिया", "लेबनान") },
  { key: 'iraq', name: "इराक़", power: "ब्रिटेन", y: D(1920, 4, 25), end: D(1932, 10, 3), seed: [44.4, 33.3], where: isIn("इराक़") },
  { key: 'palestine', name: "फ़िलिस्तीन और ट्रांसजॉर्डन", power: "ब्रिटेन", y: D(1920, 4, 25), seed: [35.2, 31.8], where: isIn("इज़राइल", "फ़िलिस्तीन", "जॉर्डन") },
  { key: 'tanganyika', name: "तांगानिका", power: "ब्रिटेन", y: D(1919, 6, 28), seed: [39.3, -6.8], where: isIn("तंज़ानिया") },
  { key: 'rwanda', name: "रुआंडा-उरुंडी", power: "बेल्जियम", y: D(1919, 6, 28), seed: [29.9, -2.0], where: isIn("रवांडा", "बुरुंडी") },
  { key: 'cameroon', name: "कैमरून और टोगोलैंड", power: "फ़्रांस और ब्रिटेन", y: D(1919, 6, 28), seed: [11.5, 3.9], where: isIn("कैमरून", "टोगो") },
  { key: 'swa', name: "दक्षिण-पश्चिम अफ्रीका", power: "दक्षिण अफ्रीका", y: D(1919, 6, 28), seed: [17.1, -22.6], where: isIn("नामीबिया") },
  { key: 'newguinea', name: "न्यू गिनी", power: "ऑस्ट्रेलिया", y: D(1919, 6, 28), seed: [145.8, -5.2], where: t => t.country === 'Papua New Guinea' && t.lat > -6 },
];
// Japan's empire (dark): Korea and Taiwan; Germany's rights in Shandong, given to Japan at Versailles and handed back
// under the Shandong treaty (4 February 1922); Manchuria, seized from September 1931 (Manchukuo, 18 February 1932)
export const JAPAN_EMPIRE = [
  { name: "जापान, कोरिया और ताइवान", y: 1900, where: isIn("जापान", 'North Korea', 'South Korea', "ताइवान"), seed: [139.7, 35.7] },
  { name: "शानदोंग (जर्मनी के पूर्व अधिकार)", y: D(1919, 6, 28), end: D(1922, 2, 4), seed: [120.3, 36.1], near: 2.4 },
  { name: "मंचूरिया (मंचुकुओ)", y: D(1931, 9, 18), y1: D(1932, 2, 18), seed: [123.4, 41.8], where: t => t.country === 'China' && t.lon >= 119.5 && t.lat >= 41 },
];
// where people rose against empire, each in the year it happened (Britannica)
export const PROTESTS = [
  { key: 'cairo', name: "काहिरा", y: D(1919, 3, 9), lon: 31.24, lat: 30.04, what: "ब्रिटिश शासन के विरुद्ध मिस्र की 1919 की क्रांति" },
  { key: 'seoul', name: "सियोल", y: D(1919, 3, 1), lon: 126.98, lat: 37.57, what: "कोरियाई स्वतंत्रता के लिए 1 मार्च का आंदोलन" },
  { key: 'amritsar', name: "अमृतसर", y: D(1919, 4, 13), lon: 74.87, lat: 31.63, what: "ब्रिटिश सैनिक अमृतसर में भीड़ पर गोली चलाते हैं: सैकड़ों मारे गए" },
  { key: 'beijing', name: "बीजिंग", y: D(1919, 5, 4), lon: 116.4, lat: 39.9, what: "शानदोंग निर्णय के विरुद्ध चार मई आंदोलन" },
  { key: 'versailles', name: 'Versailles', y: D(1919, 6, 28), lon: 2.13, lat: 48.8, what: "जर्मनी वर्साय की संधि पर हस्ताक्षर करता है", pal: 'dark' },
  { key: 'dandi', name: "दांडी", y: D(1930, 4, 6), lon: 72.8, lat: 20.9, what: "गांधी जी का नमक सत्याग्रह समुद्र तक पहुँचता है" },
];
export const PEACE_EVENTS = [
  { t: D(1918, 1, 8), text: "विल्सन के चौदह सूत्र: खुली कूटनीति, आत्मनिर्णय, राष्ट्रों का एक संघ" },
  { t: D(1918, 11, 11), text: "युद्धविराम; पतित साम्राज्यों से नए राज्य उठते हैं" },
  ...PROTESTS.map(p => ({ t: p.y, text: p.what })),
  { t: D(1920, 1, 10), text: "राष्ट्र संघ अस्तित्व में आता है" },
  { t: D(1920, 4, 25), text: "सैन रेमो: उस्मानी अरब भूमि ब्रिटिश और फ़्रांसीसी जनादेश बन जाती है" },
  { t: D(1922, 2, 4), text: "जापान शानदोंग चीन को लौटाने पर सहमत होता है" },
  { t: D(1922, 10, 30), text: "रोम पर मार्च के बाद मुसोलिनी इटली के प्रधानमंत्री बनते हैं" },
  { t: D(1923, 7, 24), text: "लोज़ान की संधि: तुर्की की सीमाओं को मान्यता" },
  { t: D(1931, 9, 18), text: "मुकदेन घटना: जापान मंचूरिया पर कब्ज़ा करता है" },
  { t: D(1932, 10, 3), text: "इराक़, स्वतंत्र होने वाला पहला जनादेश, राष्ट्र संघ में शामिल होता है" },
].sort((a, b) => a.t - b.t);
export const peaceEvent = t => last(PEACE_EVENTS, t);
// the Treaty of Versailles, 28 June 1919 (Britannica): land and people lost, the army capped, reparations set in 1921
export const VERSAILLES = { signed: D(1919, 6, 28), landLost: 13, popLost: 10, army: 100000, reparations: 132, article: 231 };   // %, %, men, billion gold marks (London Schedule, May 1921)

// ---------- 7.6, 7.7 the Axis rise and fall, 1931–1945 (the Afro-Eurasian map, east to Japan) ----------
// a page picks its window of the clock by look: 7.6 to the outbreak, 7.7 the war, the cover the whole
export const AXIS = { a0: D(1931, 9, 1), a1: D(1939, 10, 1), b0: D(1939, 8, 25), b1: D(1945, 9, 2) };
export const axisWindow = look => look.pre > 0.5 ? [AXIS.a0, AXIS.a1] : look.war > 0.5 ? [AXIS.b0, AXIS.b1] : [AXIS.a0, AXIS.b1];
// the date the map last drew (set by world.js each frame), for the plates, which see only the clock
export const NOW = { axis: AXIS.a0 };
export const axisDate = (c, look = {}) => { const [a, b] = axisWindow(look); return a + (b - a) * arc(frac(c / RUN), 0.03, 0.82, 0.9); };
const USSR = ['Russia', 'Ukraine', 'Belarus', "कज़ाख़स्तान", "जॉर्जिया", "आर्मीनिया", "अज़रबैजान", "उज़्बेकिस्तान", "तुर्कमेनिस्तान", "किर्गिज़स्तान", "ताजिकिस्तान"];
const YUGO = ["स्लोवेनिया", "क्रोएशिया", "बोस्निया और हर्ज़े.", 'Serbia', 'Montenegro', 'Kosovo', 'Macedonia'];
const BALTIC = ["एस्टोनिया", "लातविया", "लिथुआनिया"];
// unoccupied (Vichy) France, July 1940 to November 1942 (approximate demarcation line)
const VICHY = [[0.2, 47.1], [2.5, 46.9], [6.1, 46.4], [7.7, 43.8], [3.2, 42.4], [-0.2, 42.7], [-0.4, 44.6], [0.1, 46.4]];
// what the Axis held by December 1941 in the Soviet Union, and the 1942 drive to Stalingrad and the Caucasus
const EAST41 = [[20, 60], [30.6, 60.2], [33, 58], [35, 56.6], [36.4, 55.6], [36, 54], [36.2, 52.5], [37.6, 50.6], [39, 48.5], [39.8, 47.1], [38, 45], [33, 44], [28, 45], [20, 45]];
const EAST42 = [[37.6, 50.6], [39.3, 51.8], [41.5, 50], [44.6, 48.8], [46.5, 46], [46.6, 43.3], [44.5, 43], [40, 43.3], [37.5, 44.6], [38, 45], [39.8, 47.1], [39, 48.5]];
// Japan's China: the northeast and the coast and rivers, taken 1937–1938; Canton (October 1938)
const CHINA38 = [[110, 42.5], [118, 42.5], [119.5, 41], [125, 39], [123, 36], [122.5, 30], [121.5, 28.8], [118, 29], [116, 29.2], [114, 29.6], [113, 30.8], [112.6, 32], [113.6, 34.6], [111.8, 35.2], [110.8, 37.2], [110.2, 39.5]];
const CANTON = [[112.3, 21.5], [115.5, 21.5], [115, 23.8], [112.8, 24], [112.3, 23]];
// the Allied and neutral ground (blue the Allies and their Asian empires, dark the Soviet Union while it was Germany's
// partner and Vichy France): a status from each date, first match wins
export const AXIS_BASE = [
  { name: "ब्रिटेन", where: isIn('United Kingdom'), steps: [[1931, 'blue']] },
  { name: "एशिया में ब्रिटेन का साम्राज्य, और मिस्र", where: isIn("भारत", "पाकिस्तान", "बांग्लादेश", "म्यांमार", "श्रीलंका", "मलेशिया", 'Egypt'), steps: [[1931, 'blue']] },
  { name: "अनधिकृत (विशी) फ़्रांस", where: t => t.country === 'France' && inPoly(VICHY, t.lon, t.lat), steps: [[1931, 'blue'], [D(1940, 6, 22), 'dark'], [D(1944, 8, 20), 'blue']] },
  { name: 'France', where: isIn('France'), steps: [[1931, 'blue']] },
  { name: "फ़्रांसीसी उत्तरी अफ्रीका", where: isIn("अल्जीरिया", 'Morocco', "ट्यूनीशिया"), steps: [[1931, 'blue'], [D(1940, 6, 22), 'dark'], [D(1942, 11, 8), 'blue']] },
  { name: "फ़्रांसीसी इंडोचीन", where: isIn("वियतनाम", "लाओस", "कंबोडिया"), steps: [[1931, 'blue'], [D(1940, 6, 22), 'dark']] },
  { name: "सोवियत संघ", where: t => USSR.includes(t.country), steps: [[1931, 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "मंगोलिया", where: isIn("मंगोलिया"), steps: [[1931, 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "बाल्टिक राज्य, जिनका सोवियत संघ ने विलय किया", where: t => BALTIC.includes(t.country), steps: [[D(1940, 6, 15), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "बेस्सारबिया, जिसका सोवियत संघ ने विलय किया", where: isIn("मोल्दोवा"), steps: [[D(1940, 6, 28), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: 'China', where: isIn('China', "ताइवान"), steps: [[1931, 'blue']] },
  { name: 'Poland', where: isIn('Poland'), steps: [[D(1939, 9, 1), 'blue']] },
  { name: "नॉर्वे और डेनमार्क", where: isIn("नॉर्वे", 'Denmark'), steps: [[D(1940, 4, 9), 'blue']] },
  { name: "निचले देश", where: isIn("नीदरलैंड", "बेल्जियम", "लक्ज़मबर्ग"), steps: [[D(1940, 5, 10), 'blue']] },
  { name: 'Greece', where: isIn('Greece'), steps: [[D(1940, 10, 28), 'blue']] },
  { name: "यूगोस्लाविया", where: t => YUGO.includes(t.country), steps: [[D(1941, 4, 6), 'blue']] },
  { name: "इथियोपिया", where: isIn("इथियोपिया"), steps: [[D(1935, 10, 3), 'blue']] },
  { name: "चेकोस्लोवाकिया", where: isIn('Czechia', "स्लोवाकिया"), steps: [[1931, null], [D(1945, 5, 8), 'blue']] },
  { name: "डच ईस्ट इंडीज़", where: isIn("इंडोनेशिया", 'Timor-Leste'), steps: [[D(1941, 12, 8), 'blue']] },
  { name: "फ़िलीपींस", where: isIn("फ़िलीपींस"), steps: [[D(1941, 12, 8), 'blue']] },
  { name: "पापुआ और न्यू गिनी", where: isIn('Papua New Guinea'), steps: [[D(1941, 12, 8), 'blue']] },
  { name: "जर्मनी, अधिकृत", where: isIn('Germany', "ऑस्ट्रिया"), steps: [[D(1945, 5, 8), 'blue']] },
  { name: "जापान, अधिकृत", where: isIn("जापान"), steps: [[D(1945, 8, 28), 'blue']] },
];
// Axis rule (red): each region taken from `seed` over [on0, on1] and lost over [off0, off1] (from `back`, or toward
// `seed` when `inward`). The aggressors' homelands are red from the start. Dates: Britannica, by campaign.
export const AXIS_RULE = [
  { key: 'germany', name: 'Germany', where: isIn('Germany'), on: [1931, 1931], off: [D(1945, 1, 12), D(1945, 5, 8)], seed: [13.4, 52.5], inward: true },
  { key: 'italy-s', name: "दक्षिणी इटली", where: t => t.country === 'Italy' && t.lat < 41.5, on: [1931, 1931], off: [D(1943, 7, 10), D(1943, 10, 1)], back: [14.5, 37.3] },
  { key: 'italy-c', name: "मध्य इटली", where: t => t.country === 'Italy' && t.lat < 44, on: [1931, 1931], off: [D(1944, 6, 4), D(1944, 9, 1)], back: [12.5, 41.9] },
  { key: 'italy-n', name: "उत्तरी इटली", where: isIn('Italy'), on: [1931, 1931], off: [D(1945, 4, 9), D(1945, 5, 2)], back: [11, 44] },
  { key: 'libya', name: "इतालवी लीबिया", where: isIn("लीबिया"), on: [1931, 1931], off: [D(1942, 11, 4), D(1943, 1, 23)], back: [25, 31.5] },
  { key: 'ieast', name: "इतालवी पूर्वी अफ्रीका", where: isIn("इरीट्रिया", "सोमालिया"), on: [1931, 1931], off: [D(1941, 1, 19), D(1941, 5, 19)], back: [38, 16] },
  { key: 'japan', name: "जापान", where: isIn("जापान"), on: [1931, 1931], off: [D(1945, 8, 15), D(1945, 8, 28)], seed: [139.7, 35.7] },
  { key: 'korea', name: "कोरिया और ताइवान", where: isIn('North Korea', 'South Korea', "ताइवान"), on: [1931, 1931], off: [D(1945, 8, 9), D(1945, 9, 2)], back: [129, 42.5] },
  { key: 'manchuria', name: "मंचूरिया (मंचुकुओ)", where: t => t.country === 'China' && t.lon >= 119.5 && t.lat >= 41, on: [D(1931, 9, 18), D(1932, 2, 18)], seed: [123.4, 41.8], off: [D(1945, 8, 9), D(1945, 8, 20)], back: [131, 46] },
  { key: 'jehol', name: "जेहोल", where: t => t.country === 'China' && t.lon >= 116.5 && t.lat >= 40.4 && !inPoly(CHINA38, t.lon, t.lat), on: [D(1933, 2, 23), D(1933, 3, 10)], seed: [119.5, 41.5], off: [D(1945, 8, 9), D(1945, 8, 20)], back: [131, 46] },
  { key: 'ethiopia', name: "इथियोपिया", where: isIn("इथियोपिया"), on: [D(1935, 10, 3), D(1936, 5, 5)], seed: [39.5, 14.4], off: [D(1941, 1, 19), D(1941, 5, 5)], back: [36, 13] },
  { key: 'china', name: "अधिकृत चीन", where: t => t.country === 'China' && (inPoly(CHINA38, t.lon, t.lat) || inPoly(CANTON, t.lon, t.lat)), on: [D(1937, 7, 7), D(1938, 10, 27)], seed: [116.2, 39.85], off: [D(1945, 8, 15), D(1945, 9, 2)], back: [106.5, 29.6] },
  { key: 'austria', name: "ऑस्ट्रिया", where: isIn("ऑस्ट्रिया"), on: [D(1938, 3, 12), D(1938, 3, 13)], seed: [13, 48], off: [D(1945, 3, 29), D(1945, 5, 8)], back: [17, 48] },
  { key: 'sudeten', name: "सुडेटनलैंड", where: t => t.country === 'Czechia' && (t.lat > 50.3 || t.lon < 13.7 || (t.lat < 49 && t.lon < 15)), on: [D(1938, 10, 1), D(1938, 10, 10)], seed: [14, 50.6], off: [D(1945, 4, 15), D(1945, 5, 9)], back: [17, 49.5] },
  { key: 'czech', name: "बोहेमिया, मोराविया और स्लोवाकिया", where: isIn('Czechia', "स्लोवाकिया"), on: [D(1939, 3, 15), D(1939, 3, 16)], seed: [14.4, 50.1], off: [D(1944, 12, 1), D(1945, 5, 9)], back: [21, 48.7] },
  { key: 'albania', name: "अल्बानिया", where: isIn("अल्बानिया"), on: [D(1939, 4, 7), D(1939, 4, 12)], seed: [19.4, 41.3], off: [D(1944, 10, 1), D(1944, 11, 29)], back: [20, 40] },
  { key: 'poland', name: 'Poland', where: isIn('Poland'), on: [D(1939, 9, 1), D(1939, 10, 6)], seed: [15.5, 52.5], off: [D(1944, 7, 20), D(1945, 2, 1)], back: [24, 51.5] },
  { key: 'kresy', name: "पूर्वी पोलैंड (सितंबर 1939 से सोवियत)", where: t => (t.country === 'Belarus' && t.lon < 27.6) || (t.country === 'Ukraine' && t.lon < 26.4 && t.lat > 48.3), on: [D(1941, 6, 22), D(1941, 7, 10)], seed: [23.5, 52], off: [D(1944, 3, 20), D(1944, 7, 28)], back: [28, 50] },
  { key: 'denmark', name: 'Denmark', where: isIn('Denmark'), on: [D(1940, 4, 9), D(1940, 4, 10)], seed: [9.5, 55], off: [D(1945, 5, 4), D(1945, 5, 6)], back: [12, 56] },
  { key: 'norway', name: "नॉर्वे", where: isIn("नॉर्वे"), on: [D(1940, 4, 9), D(1940, 6, 10)], seed: [10.7, 59.9], off: [D(1945, 5, 7), D(1945, 5, 9)], back: [10.7, 59.9] },
  { key: 'lowc', name: "नीदरलैंड, बेल्जियम और लक्ज़मबर्ग", where: isIn("नीदरलैंड", "बेल्जियम", "लक्ज़मबर्ग"), on: [D(1940, 5, 10), D(1940, 5, 28)], seed: [6.2, 50.8], off: [D(1944, 9, 3), D(1945, 5, 5)], back: [3.2, 50.6] },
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
  { key: 'egypt', name: "पश्चिमी मिस्र", where: t => t.country === 'Egypt' && t.lon < 29.2, on: [D(1942, 6, 21), D(1942, 7, 1)], seed: [25, 31.5], off: [D(1942, 10, 23), D(1942, 11, 11)], back: [29, 30.8] },
  { key: 'indochina-n', name: "उत्तरी इंडोचीन", where: t => ["वियतनाम", "लाओस"].includes(t.country) && t.lat > 19, on: [D(1940, 9, 22), D(1940, 9, 26)], seed: [106, 22], off: [D(1945, 8, 15), D(1945, 9, 2)], back: [106, 21] },
  { key: 'indochina', name: "दक्षिणी इंडोचीन", where: isIn("वियतनाम", "लाओस", "कंबोडिया"), on: [D(1941, 7, 28), D(1941, 7, 31)], seed: [106.7, 10.8], off: [D(1945, 8, 15), D(1945, 9, 2)], back: [106.7, 10.8] },
  { key: 'thailand', name: "थाईलैंड (जापान का सहयोगी)", where: isIn("थाईलैंड"), on: [D(1941, 12, 8), D(1941, 12, 21)], seed: [100.5, 13.75], off: [D(1945, 8, 15), D(1945, 8, 20)], back: [100.5, 13.75] },
  { key: 'malaya', name: "मलाया और सिंगापुर", where: isIn("मलेशिया"), on: [D(1941, 12, 8), D(1942, 2, 15)], seed: [102.2, 6.1], off: [D(1945, 8, 15), D(1945, 9, 12)], back: [103.8, 1.35] },
  { key: 'philippines', name: "फ़िलीपींस", where: isIn("फ़िलीपींस"), on: [D(1941, 12, 8), D(1942, 5, 6)], seed: [120.6, 16.4], off: [D(1944, 10, 20), D(1945, 7, 5)], back: [125, 11] },
  { key: 'indies', name: "डच ईस्ट इंडीज़", where: isIn("इंडोनेशिया", 'Timor-Leste'), on: [D(1942, 1, 11), D(1942, 3, 9)], seed: [117.6, 3.3], off: [D(1945, 8, 15), D(1945, 9, 2)], back: [106.8, -6.2] },
  { key: 'burma', name: "बर्मा", where: isIn("म्यांमार"), on: [D(1942, 1, 15), D(1942, 5, 20)], seed: [98.6, 12.5], off: [D(1944, 12, 1), D(1945, 5, 3)], back: [96, 25] },
  { key: 'guinea', name: "उत्तरी न्यू गिनी", where: t => t.country === 'Papua New Guinea' && t.lat > -7, on: [D(1942, 1, 23), D(1942, 7, 21)], seed: [152, -4.2], off: [D(1943, 1, 22), D(1944, 9, 1)], back: [147.2, -9.4] },
];
// the turning points the map pins, each rising at its date. pal: red Axis, blue Allied, ink the rest
export const AXIS_PINS = [
  { key: 'mukden', name: "मुकदेन", t: D(1931, 9, 18), lon: 123.4, lat: 41.8, pal: 'red', what: "जापान मंचूरिया पर कब्ज़ा करता है" },
  { key: 'addis', name: "अदीस अबाबा", t: D(1936, 5, 5), lon: 38.7, lat: 9.0, pal: 'red', what: "इटली इथियोपिया की राजधानी पर कब्ज़ा करता है" },
  { key: 'rhine', name: "राइनलैंड", t: D(1936, 3, 7), lon: 7.0, lat: 50.6, pal: 'red', what: "हिटलर राइनलैंड का पुनः सैन्यीकरण करता है" },
  { key: 'madrid', name: "स्पेन", t: D(1936, 7, 17), lon: -3.7, lat: 40.4, pal: 'ink', what: "स्पेन का गृह युद्ध; जर्मनी और इटली फ्रांको का समर्थन करते हैं (1936–1939)" },
  { key: 'nanjing', name: "नानजिंग", t: D(1937, 12, 13), lon: 118.8, lat: 32.06, pal: 'red', what: "जापान नानजिंग पर कब्ज़ा करता है; उसके बाद हुआ नरसंहार" },
  { key: 'munich', name: "म्यूनिख", t: D(1938, 9, 30), lon: 11.6, lat: 48.1, pal: 'ink', what: "म्यूनिख समझौता: ब्रिटेन और फ़्रांस सुडेटनलैंड छोड़ देते हैं" },
  { key: 'pact', name: "मॉस्को (समझौता)", t: D(1939, 8, 23), lon: 37.6, lat: 55.75, pal: 'dark', what: "नाज़ी-सोवियत समझौता" },
  { key: 'alamein', name: "अल अलामेन", t: D(1942, 11, 4), lon: 28.95, lat: 30.83, pal: 'blue', what: "ब्रिटिश मिस्र में धुरी शक्तियों को पीछे धकेलते हैं" },
  { key: 'stalingrad', name: "स्टालिनग्राद", t: D(1943, 2, 2), lon: 44.5, lat: 48.7, pal: 'blue', what: "जर्मन छठी सेना आत्मसमर्पण करती है" },
  { key: 'normandy', name: "नॉरमैंडी", t: D(1944, 6, 6), lon: -0.6, lat: 49.3, pal: 'blue', what: "डी-डे: मित्र राष्ट्र फ़्रांस में उतरते हैं" },
  { key: 'hiroshima', name: "हिरोशिमा", t: D(1945, 8, 6), lon: 132.45, lat: 34.39, pal: 'ink', what: "संयुक्त राज्य अमेरिका हिरोशिमा (6 अगस्त) और नागासाकी (9 अगस्त) पर परमाणु बम गिराता है" },
];
export const AXIS_EVENTS = [
  ...AXIS_PINS.map(p => ({ t: p.t, text: p.what })),
  { t: D(1933, 1, 30), text: "हिटलर जर्मनी का चांसलर बनता है" },
  { t: D(1933, 3, 27), text: "जापान राष्ट्र संघ छोड़ता है" },
  { t: D(1935, 10, 3), text: "इटली इथियोपिया पर आक्रमण करता है; संघ के प्रतिबंध विफल" },
  { t: D(1937, 7, 7), text: "मार्को पोलो पुल: जापान और चीन के बीच पूर्ण युद्ध" },
  { t: D(1938, 3, 12), text: "जर्मनी ऑस्ट्रिया का विलय करता है (एंशलुस)" },
  { t: D(1939, 3, 15), text: "जर्मनी चेकोस्लोवाकिया के शेष हिस्से पर कब्ज़ा करता है" },
  { t: D(1939, 9, 1), text: "जर्मनी पोलैंड पर आक्रमण करता है; ब्रिटेन और फ़्रांस युद्ध की घोषणा करते हैं (3 सितंबर)" },
  { t: D(1939, 9, 17), text: "सोवियत संघ पूर्वी पोलैंड पर आक्रमण करता है" },
  { t: D(1940, 4, 9), text: "जर्मनी डेनमार्क और नॉर्वे पर आक्रमण करता है" },
  { t: D(1940, 5, 10), text: "जर्मनी निचले देशों और फ़्रांस पर आक्रमण करता है" },
  { t: D(1940, 6, 22), text: "फ़्रांस युद्धविराम पर हस्ताक्षर करता है; विशी दक्षिण पर शासन करता है" },
  { t: D(1940, 9, 27), text: "त्रिपक्षीय संधि: जर्मनी, इटली और जापान" },
  { t: D(1941, 4, 6), text: "जर्मनी यूगोस्लाविया और यूनान पर आक्रमण करता है" },
  { t: D(1941, 6, 22), text: "ऑपरेशन बारबारोसा: जर्मनी सोवियत संघ पर आक्रमण करता है" },
  { t: D(1941, 12, 7), text: "जापान पर्ल हार्बर, मलाया और फ़िलीपींस पर हमला करता है" },
  { t: D(1942, 2, 15), text: "सिंगापुर जापान के सामने आत्मसमर्पण करता है" },
  { t: D(1942, 6, 4), text: "मिडवे: अमेरिकी नौसेना चार जापानी विमानवाहक पोत डुबो देती है" },
  { t: D(1943, 7, 10), text: "मित्र राष्ट्र सिसिली में उतरते हैं; कुर्स्क, पूर्व में जर्मनी का अंतिम आक्रमण" },
  { t: D(1944, 6, 22), text: "ऑपरेशन बैग्रेशन जर्मन आर्मी ग्रुप सेंटर को नष्ट कर देता है" },
  { t: D(1945, 5, 8), text: "जर्मनी आत्मसमर्पण करता है" },
  { t: D(1945, 9, 2), text: "जापान आत्मसमर्पण पर हस्ताक्षर करता है" },
].sort((a, b) => a.t - b.t);
export const axisEvent = t => last(AXIS_EVENTS, t);
// the war's toll, rounded; every figure is an estimate and the ranges are wide (Britannica; USHMM; Our World in Data)
export const WW2 = { dead: [70, 85], ussr: [24, 27], china: [15, 20], germany: [6.6, 8.8], japan: [2.5, 3.1], poland: [5.6, 5.8], indiaVolunteers: 2.5, hiroshima: [70, 140], nagasaki: [40, 74], tokyoRaid: 100 };   // millions, except the cities: thousands

// ---------- 7.8 mass atrocities: estimates of the dead, millions, with the range historians give ----------
// Armenian genocide: 600,000 to 1.5 million (Britannica; Armenian sources the higher); Holodomor: most estimates 3.5–5
// million, a 2015 demographic study 3.9 million; the Holocaust: about 6 million Jews (USHMM; Hilberg 5.1 million);
// Cambodia: 1.5–2 million (Yale Cambodian Genocide Program, about 1.7 million); Rwanda: 500,000–1,000,000 (UN about
// 800,000) in about 100 days.
export const ATROCITIES = [
  { key: 'armenian', name: "आर्मेनियाई नरसंहार", short: "आर्मेनियाई नरसंहार", who: "उस्मानी आर्मेनियाई", by: "उस्मानी (यंग टर्क) सरकार", a: 1915.3, b: 1916.95, mid: 1.0, lo: 0.6, hi: 1.5 },
  { key: 'holodomor', name: "होलोडोमोर", short: "होलोडोमोर", who: "यूक्रेनी", by: "स्टालिन की सोवियत सरकार", a: 1932.4, b: 1933.95, mid: 3.9, lo: 3.5, hi: 5.0 },
  { key: 'holocaust', name: "होलोकॉस्ट", short: "होलोकॉस्ट", who: "यूरोपीय यहूदी", by: "नाज़ी जर्मनी और उसके सहयोगी", a: 1941.5, b: 1945.35, mid: 6.0, lo: 5.1, hi: 6.0 },
  { key: 'cambodia', name: "कंबोडियाई नरसंहार", short: "कंबोडिया", who: "कंबोडियाई", by: "ख़मेर रूज़", a: 1975.3, b: 1979.02, mid: 1.7, lo: 1.5, hi: 2.0 },
  { key: 'rwanda', name: "रवांडा नरसंहार", short: "रवांडा", who: "तुत्सी, और वे हुतु जिन्होंने हत्याओं का विरोध किया", by: "रवांडा की सरकार और मिलिशिया में हुतु चरमपंथी", a: 1994.26, b: 1994.54, mid: 0.8, lo: 0.5, hi: 1.0 },
];
export const yearsOf = a => Math.floor(a.b) > Math.floor(a.a) ? `${Math.floor(a.a)}–${Math.floor(a.b)}` : `${Math.floor(a.a)}`;
export const ATRO = { y0: 1900, y1: 2000 };
export const atroYear = c => ATRO.y0 + (ATRO.y1 - ATRO.y0) * arc(frac(c / RUN), 0.04, 0.8, 0.9);
export const atroNow = y => { let a = null; for (const x of ATROCITIES) if (x.a <= y + 1e-6) a = x; return a; };
// the Holocaust's other victims, and shares (USHMM): two of every three of Europe's Jews
export const HOLOCAUST = { jewsShare: 2 / 3, roma: [0.25, 0.5], disabled: 0.25, sovietPOW: 3, polish: 1.8, wannsee: D(1942, 1, 20), kristallnacht: D(1938, 11, 9), nuremberg: 1935 };
export const RWANDA = { start: D(1994, 4, 7), days: 100 };
export const CAMBODIA = { from: D(1975, 4, 17), to: D(1979, 1, 7), share: [0.2, 0.25] };

// ---------- 7.9 causation: the chain of causes, built a link at a time ----------
// col: column left to right; kind: war (red), economic (blue), political (dark), result (paper)
export const CHAIN = [
  { key: 'imperial', name: "साम्राज्यों की प्रतिद्वंद्विता", col: 0, row: 0, kind: 'political' },
  { key: 'alliances', name: "गठबंधन प्रणाली", col: 0, row: 1, kind: 'political' },
  { key: 'militarism', name: 'militarism', col: 0, row: 2, kind: 'political' },
  { key: 'nationalism', name: 'nationalism', col: 0, row: 3, kind: 'political' },
  { key: 'ww1', name: "प्रथम विश्वयुद्ध", col: 1, row: 1.5, kind: 'war' },
  { key: 'collapse', name: "साम्राज्यों का पतन", col: 2, row: 0, kind: 'result' },
  { key: 'versailles', name: "वर्साय और जनादेश", col: 2, row: 1.5, kind: 'political' },
  { key: 'depression', name: "महामंदी", col: 2, row: 3, kind: 'economic' },
  { key: 'fascism', name: "फ़ासीवाद और सैन्यवाद", col: 3, row: 1.5, kind: 'political' },
  { key: 'ww2', name: "द्वितीय विश्वयुद्ध", col: 4, row: 1.5, kind: 'war' },
  { key: 'coldwar', name: "शीत युद्ध", col: 5, row: 0.75, kind: 'result' },
  { key: 'decol', name: "उपनिवेशवाद का अंत", col: 5, row: 2.25, kind: 'result' },
];
export const LINKS = [
  ['imperial', 'ww1'], ['alliances', 'ww1'], ['militarism', 'ww1'], ['nationalism', 'ww1'],
  ['ww1', 'collapse'], ['ww1', 'versailles'], ['ww1', 'depression'],
  ['versailles', 'fascism'], ['depression', 'fascism'], ['collapse', 'fascism'],
  ['fascism', 'ww2'], ['depression', 'ww2'], ['ww2', 'coldwar'], ['ww2', 'decol'],
];
// each link grows in its own slot; the chain stands by 0.8, then sinks away (0.9–0.98)
export const linkU = (c, i) => { const u = frac(c / RUN), s = 0.04 + 0.052 * i; return smooth(s, s + 0.06, u) * (1 - smooth(0.9, 0.98, u)); };
// a box stands from the start (a first cause) or rises as the first arrow into it arrives
export const nodeU = (c, key) => { const i = LINKS.findIndex(l => l[1] === key), u = frac(c / RUN), s = i < 0 ? 0.01 : 0.04 + 0.052 * i + 0.05; return smooth(s, s + 0.03, u) * (1 - smooth(0.9, 0.98, u)); };
export const linkNow = c => { const u = frac(c / RUN); let k = -1; LINKS.forEach((_, i) => { if (u >= 0.04 + 0.052 * i) k = i; }); return k; };
export const nodeOf = key => CHAIN.find(n => n.key === key);
