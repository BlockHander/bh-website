// Ancient Rome (World History 6–7, chapter 8): every date and number the pages, plates, readouts and figure use, and
// the clock of each scene. Pure functions of the clock (seconds); every loop closes on its scene's run. Negative years
// are BCE. Sources (Britannica unless noted): Rome's legendary founding 753 BCE; the Republic from 509 BCE; tribunes of
// the plebs from 494 BCE; the Twelve Tables c. 451–450 BCE; two consuls a year; a Senate of about 300; the Punic Wars
// 264–241, 218–201 and 149–146 BCE, Cannae 216 BCE, Zama 202 BCE; Caesar crossed the Rubicon 49 BCE, killed 15 March 44
// BCE; Actium 31 BCE; Augustus 27 BCE–14 CE; the Pax Romana 27 BCE–180 CE; the empire's greatest extent under Trajan,
// 117 CE; some 80,000 km of main roads; 11 aqueducts to the city of Rome; the Colosseum opened 80 CE; the Pantheon's
// dome, about 43 m across (c. 125 CE); Paul's journeys c. 46–57 CE; the Edict of Milan 313 CE; Christianity the state
// religion 380 CE; Constantinople dedicated 330 CE; the lasting split 395 CE; Rome sacked 410 CE (Visigoths) and 455 CE
// (Vandals); Carthage taken by the Vandals 439 CE; the last western emperor deposed 476 CE; Justinian r. 527–565 CE;
// Constantinople's fall 1453 CE. Territories are drawn by country and simple lon/lat rules: a schematic, not a survey.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const k = x => Math.round(x).toLocaleString('en-US');
export const yr = y => `${Math.abs(Math.round(y))} ${y < 0 ? 'BCE' : 'CE'}`;
export const span = (a, b) => b < 0 ? `${-a}–${-b} ईसा पूर्व` : a < 0 ? `${-a} ई.पू.–${b} ई.` : `${a}–${b} ईस्वी`;
const near = (t, lon, lat, r) => Math.hypot((t.lon - lon) * Math.cos(t.lat * Math.PI / 180), t.lat - lat) < r;

export const ROME = [12.5, 41.9], CONST = [28.98, 41.01];
export const FOUNDED = -753, REPUBLIC = -509, TRIBUNES = -494, TABLES = -450, SENATE = 300;

// ---------- the empire grows: the year Rome took each tile (cover, 8.2) ----------
// [year, test] in order: a tile takes the first rule it passes. Mesopotamia and Armenia were held only 114–117 CE.
export const RULES = [
  [-509, t => near(t, ...ROME, 1.2)],
  [-264, t => t.country === 'Italy' && t.lat < 44],
  [-200, t => t.country === 'Italy'],
  [-197, t => (t.country === 'Spain' && t.lon > -4.5) || (t.country === 'Spain' && t.lat < 37.6)],
  [-146, t => ['Tunisia', "यूनान", "मैसेडोनिया", "अल्बानिया"].includes(t.country)],
  [-133, t => t.country === 'Turkey' && t.lon < 31],
  [-74, t => t.country === 'Libya' && t.lon > 18.5],
  [-63, t => ['Turkey', "सीरिया", "लेबनान", "इज़राइल", "फ़िलिस्तीन"].includes(t.country)],
  [-58, t => t.country === 'Cyprus'],
  [-50, t => ["फ़्रांस", "बेल्जियम", "स्विट्ज़रलैंड", "लक्ज़मबर्ग"].includes(t.country)],
  [-46, t => (t.country === 'Libya') || (t.country === 'Algeria' && t.lat > 34.5)],
  [-30, t => t.country === 'Egypt' && t.lat > 24],
  [-19, t => ['Spain', "पुर्तगाल"].includes(t.country)],
  [-12, t => (t.country === 'Germany' && t.lon < 7.6 && t.lat < 51.5) || (t.country === 'Netherlands' && t.lat < 52.1)],
  [9, t => ["क्रोएशिया", "स्लोवेनिया", "बोस्निया और हर्ज़े.", 'Serbia', 'Montenegro', "कोसोवो"].includes(t.country) || (t.country === 'Austria' && t.lat < 48.2) || (t.country === 'Hungary' && t.lon < 19)],
  [43, t => t.country === 'United Kingdom' && t.lat < 55],
  [44, t => t.country === 'Morocco' && t.lat > 33.5],
  [46, t => t.country === 'Bulgaria'],
  [106, t => (t.country === 'Romania' && t.lon < 26.5 && t.lat > 44.3) || (t.country === 'Jordan')],
  [114, t => t.country === 'Armenia'],
  [116, t => t.country === 'Iraq' && t.lat > 31],
];
export const takenIn = t => { for (const [y, f] of RULES) if (f(t)) return y; return Infinity; };
export const GROW = { run: 30, from: -560, to: 117 };
export const growU = c => frac(c / GROW.run);
export const growYear = c => GROW.from + (GROW.to - GROW.from) * clamp01((growU(c) - 0.04) / 0.8);
export const growFade = c => 1 - smooth(0.93, 0.99, growU(c));
export const eraOf = y => y < REPUBLIC ? 'kings' : y < -27 ? "गणराज्य" : "साम्राज्य";

// ---------- 8.2 the Punic Wars: Hannibal's march, 218–216 BCE ----------
export const PUNIC = [[-264, -241], [-218, -201], [-149, -146]];
export const HANNIBAL = { pts: [[-0.98, 37.6], [0.8, 40.7], [2.5, 42.3], [4.6, 43.9], [6.4, 44.9], [7.3, 45.3], [8.6, 45.1], [9.6, 45.0], [11.0, 44.2], [12.1, 43.2], [14.2, 42.0], [16.15, 41.3]], from: -218, to: -216, run: 16 };
export const PUNIC_PLACES = [["कार्थेज", 10.32, 36.85], ["कैने", 16.15, 41.3], ["ज़ामा", 9.3, 36.2], ["नया कार्थेज", -0.98, 37.6]];
export const hanU = c => smooth(0.06, 0.8, frac(c / HANNIBAL.run)) * (1 - smooth(0.93, 0.99, frac(c / HANNIBAL.run)));

// ---------- 8.5 Christianity: Paul's journeys, c. 46–57 CE, and his last voyage to Rome ----------
export const PAUL = { pts: [[35.23, 31.78], [36.2, 36.2], [34.9, 36.9], [30.5, 37.8], [27.34, 37.94], [26.2, 39.75], [24.3, 41.0], [22.94, 40.64], [23.73, 37.98], [22.88, 37.91], [24.5, 35.0], [19.5, 35.5], [14.4, 35.9], [15.3, 38.2], [12.5, 41.9]], years: [46, 57], run: 18 };
export const paulU = c => smooth(0.05, 0.82, frac(c / PAUL.run)) * (1 - smooth(0.93, 0.99, frac(c / PAUL.run)));
export const FAITH = { jesus: [-4, 30], milan: 313, official: 380, nero: 64, constantine: 312 };
export const PAUL_PLACES = [["येरुशलम ", 35.23, 31.78], ["अन्ताकिया", 36.2, 36.2], ["इफ़ेसुस", 27.34, 37.94], ["कोरिंथ", 22.88, 37.91], ['Rome', 12.5, 41.9]];

// ---------- 8.1, 8.3 the government: consuls each year, the Senate, the tribunes; then an emperor ----------
export const GOV = { consuls: 2, term: 1, tribunes: 2, run: 12, caesar: -44, rubicon: -49, actium: -31, augustus: [-27, 14] };
export const govU = c => frac(c / GOV.run);
// the consuls step down and two new ones step up at the end of each loop (a year)
export const consulUp = c => 1 - smooth(0.82, 0.88, govU(c)) + smooth(0.9, 0.97, govU(c));
export const TABLET = c => Math.floor(govU(c) * 12) % 12;            // the tablet of the Twelve Tables lit now

// ---------- 8.4 engineering: an arch built stone by stone, an aqueduct running ----------
export const ENG = { roads: 80000, aqueducts: 11, colosseum: 80, crowd: 50000, pantheon: 43, pax: [-27, 180], run: 16, stones: 9 };
export const engU = c => frac(c / ENG.run);
// stone i of the arch (from the two ends inward; the keystone, the middle one, last)
export const stoneOrder = i => Math.min(i, ENG.stones - 1 - i);
export const stoneUp = (i, c) => { const o = stoneOrder(i), n = (ENG.stones - 1) / 2; return smooth(0.05 + 0.5 * o / (n + 1), 0.05 + 0.5 * (o + 0.8) / (n + 1), engU(c)) * (1 - smooth(0.93, 0.99, engU(c))); };
export const centering = c => 1 - smooth(0.62, 0.7, engU(c)) + smooth(0.97, 1, engU(c));   // the wooden frame, taken away once the keystone is in
export const archStep = c => { const u = engU(c); return u < 0.48 ? "पत्थर दोनों ओर से लगाए गए" : u < 0.6 ? "कीस्टोन मेहराब को जकड़ लेता है" : u < 0.72 ? "लकड़ी का ढाँचा हटा लिया जाता है" : "मेहराब अपने बल पर खड़ा है"; };

// ---------- 8.6 the fall of the West and the eastern empire ----------
export const EAST = ["यूनान", "मैसेडोनिया", "अल्बानिया", 'Bulgaria', 'Turkey', "सीरिया", "लेबनान", "इज़राइल", "फ़िलिस्तीन", 'Jordan', 'Egypt', 'Cyprus', 'Romania', "कोसोवो"];
export const isEast = t => EAST.includes(t.country) || (t.country === 'Serbia') || (t.country === 'Montenegro') || (t.country === 'Libya' && t.lon > 19.5);
// the year each western tile was lost, and the year Justinian's armies took some back
export const lostIn = t => t.country === 'United Kingdom' ? 410 : ['Spain', "पुर्तगाल"].includes(t.country) ? 418 : ['Tunisia', 'Algeria', 'Morocco', 'Libya'].includes(t.country) ? 439
  : ["फ़्रांस", "बेल्जियम", "स्विट्ज़रलैंड", "लक्ज़मबर्ग", 'Netherlands', 'Germany'].includes(t.country) ? 460 : t.country === 'Italy' ? 476 : 450;
export const regainIn = t => (t.country === 'Tunisia' || (t.country === 'Algeria' && t.lon > 5) || (t.country === 'Libya')) ? 534 : t.country === 'Italy' ? 554 : (t.country === 'Spain' && t.lat < 38.4 && t.lon > -6) ? 554 : Infinity;
export const FALL = { run: 26, from: 380, to: 565, split: 395, sacks: [410, 455], end: 476, justinian: [527, 565], constantinople: 330, last: 1453, crisis: [235, 284] };
export const fallU = c => frac(c / FALL.run);
export const fallYear = c => FALL.from + (FALL.to - FALL.from) * clamp01((fallU(c) - 0.04) / 0.8);
export const fallFade = c => 1 - smooth(0.93, 0.99, fallU(c));
export const FALL_EVENTS = [[395, "साम्राज्य हमेशा के लिए बँट गया"], [410, "विसिगोथों ने रोम को लूटा"], [439, "वैंडलों ने कार्थेज पर कब्ज़ा किया"], [455, "वैंडलों ने रोम को लूटा"], [476, "अंतिम पश्चिमी सम्राट को पदच्युत किया गया"], [534, "जस्टिनियन की सेनाओं ने उत्तरी अफ़्रीका फिर जीता"], [554, "और इटली"]];
export const fallEvent = y => [...FALL_EVENTS].reverse().find(([a]) => a <= y)?.[1] ?? "दो साम्राज्य, पश्चिमी और पूर्वी";
