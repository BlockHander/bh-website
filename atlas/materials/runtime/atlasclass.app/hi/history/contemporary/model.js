// Cold War and contemporary Europe, c. 1914–present: every date, number and name the pages, plates, readouts and
// questions use, and the clock of each scene. Pure functions; every loop closes on its scene's run (30 s each). Dates
// are from Britannica unless noted; data series are cited where they are set. Where historians disagree (deaths,
// refugees) the range is kept and the pages say "estimates vary". Countries are Natural Earth's names, as
// european/geo.js tags its tiles; historical states are rules on a country and a [lon, lat] test.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
// a date as a fractional year: ymd(1989, 11, 9) → 1989.86; dateOf turns one back into a date for the readouts
const DAY = 864e5;
export const ymd = (y, m = 1, d = 1) => y + (Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 1)) / DAY / 365.25;
const MON = ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
const asDate = y => new Date(Date.UTC(Math.floor(y), 0, 1) + frac(y) * 365.25 * DAY);
export const monthOf = y => `${MON[asDate(y).getUTCMonth()]} ${Math.floor(y)}`;
export const dateOf = y => { const d = asDate(y); return `${d.getUTCDate()} ${MON[d.getUTCMonth()]} ${Math.floor(y)}`; };
export const RUN = 30;
const yearClock = (y0, y1, a, b, d) => c => y0 + (y1 - y0) * arc(frac(c / RUN), a, b, d);
// the latest of [[year, text], …] by y (or `none`)
export const latest = (list, y, none = '') => { let t = none; for (const [a, s] of list) if (a <= y + 1e-6) t = s; return t; };
export const interp = (t, y) => { if (y <= t[0][0]) return t[0][1]; for (let i = 1; i < t.length; i++) if (y <= t[i][0]) { const [a, p] = t[i - 1], [b, q] = t[i]; return p + (q - p) * (y - a) / (b - a); } return t[t.length - 1][1]; };

export const UNIT = { share: '10–15%', topics: 15 };
// Germany split along the inner-German border (roughly: east of 11.2° E and south of the Baltic coast's 50.3° N line
// is the Soviet zone, later East Germany), the same test on every map of the chapter
export const eastG = ([lo, la]) => lo >= 11.2 && la >= 50.3;
export const SOVIET = ['Russia', "यूक्रेन", "बेलारूस", "एस्टोनिया", "लातविया", "लिथुआनिया", "मोल्दोवा", "जॉर्जिया", "आर्मीनिया", "अज़रबैजान", "कज़ाख़स्तान"];
export const YUGO = ["स्लोवेनिया", "क्रोएशिया", 'Bosnia and Herz.', "सर्बिया", "मोंटेनेग्रो", "कोसोवो", "मैसेडोनिया"];

// ---------- the cover: Europe's two blocs, 1945–1990, and the Iron Curtain ----------
// side: w NATO, e communist rule, n neutral or non-aligned. A later step wins; part splits a country's tiles.
export const BLOC = [
  { y: 1945, side: 'e', c: SOVIET, why: "सोवियत संघ" }, { y: 1945, side: 'n', c: ["स्वीडन", "स्विट्ज़रलैंड", "आयरलैंड", 'Spain'], why: "युद्ध में तटस्थ: स्वीडन, स्विट्ज़रलैंड, आयरलैंड, फ़्रांको का स्पेन" },
  { y: 1945, side: 'e', c: YUGO, why: "तीतो का साम्यवादी यूगोस्लाविया" }, { y: 1946, side: 'e', c: ["अल्बानिया", "बुल्गारिया"], why: "अल्बानिया और बुल्गारिया: साम्यवादी शासन" },
  { y: 1947, side: 'e', c: ["पोलैंड", "रोमानिया"], why: "पोलैंड और रोमानिया: साम्यवादी शासन" }, { y: 1948, side: 'e', c: ["चेकिया", "स्लोवाकिया"], why: "चेकोस्लोवाकिया: साम्यवादी तख़्तापलट, फ़रवरी 1948" },
  { y: 1948, side: 'n', c: YUGO, why: "तीतो का स्तालिन से संबंध-विच्छेद (जून 1948)" }, { y: 1948, side: 'n', c: ["फ़िनलैंड"], why: "मॉस्को के साथ फ़िनलैंड की संधि: तटस्थ, साम्यवादी नहीं" },
  { y: 1949, side: 'e', c: ["हंगरी"], why: "हंगरी: जनवादी गणराज्य" }, { y: 1949, side: 'e', c: ['Germany'], part: eastG, why: "पूर्वी जर्मनी, अक्टूबर 1949" },
  { y: 1949, side: 'w', c: ['United Kingdom', "फ़्रांस", "बेल्जियम", "नीदरलैंड", "डेनमार्क", "नॉर्वे", "इटली", "पुर्तगाल"], why: "नाटो की स्थापना, अप्रैल 1949" },
  { y: 1952, side: 'w', c: ["यूनान", "तुर्की"], why: "यूनान और तुर्की NATO में शामिल" }, { y: 1955, side: 'w', c: ['Germany'], part: ll => !eastG(ll), why: "पश्चिम जर्मनी नाटो में शामिल; वारसॉ संधि उसका उत्तर" },
  { y: 1955, side: 'n', c: ["ऑस्ट्रिया"], why: "ऑस्ट्रिया: कब्ज़ा समाप्त, तटस्थ" }, { y: 1982, side: 'w', c: ['Spain'], why: "स्पेन, फिर से लोकतंत्र, नाटो में शामिल" },
];
export const BLOCS = { y0: 1945, y1: 1990 };
export const blocYear = yearClock(BLOCS.y0, BLOCS.y1, 0.04, 0.82, 0.9);
export const blocNote = y => latest(BLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "युद्धकालीन गठबंधन टूट जाता है");
// the Iron Curtain: the inner-German border from the Baltic, Bavaria's border with Czechoslovakia, Austria's with
// Czechoslovakia and Hungary ([lon, lat]); drawn from Churchill's speech (March 1946) to 1949
export const CURTAIN = { a: ymd(1946, 3, 5), b: 1950, pts: [[10.9, 54.0], [10.8, 53.1], [11.2, 52.4], [10.7, 51.8], [10.1, 51.0], [10.4, 50.4], [11.9, 50.4], [12.5, 50.2], [12.9, 49.6], [13.8, 48.8], [15.0, 48.9], [16.9, 48.6], [17.1, 48.0], [16.6, 47.4], [16.2, 46.9]] };
export const NATO = { founded: ymd(1949, 4, 4), founders: 12, pact: ymd(1955, 5, 14), pactMembers: 8, comecon: 1949 };

// ---------- 9.1 the armies of 1945: where each side stood when the war ended ----------
// Each region's tiles change from its seed outward between d0 and d1 (first match wins). s: r the Western Allies, b the
// Red Army, d Yugoslavia's and Albania's partisans, who liberated most of their own countries. A schematic: dates are
// those of the first and last big towns taken, not a front line.
const inC = (t, ...c) => c.includes(t.country);
export const WAR = { y0: ymd(1943, 7, 1), y1: ymd(1945, 6, 1) };
export const warYear = yearClock(WAR.y0, WAR.y1, 0.03, 0.82, 0.92);
export const FRONTS = [
  { s: 'r', name: "सिसिली से रोम तक", d0: ymd(1943, 7, 10), d1: ymd(1944, 6, 4), seed: [14.5, 37.4], where: t => inC(t, "इटली") && t.lat < 41.9 },
  { s: 'r', name: "उत्तरी इटली", d0: ymd(1944, 6, 4), d1: ymd(1945, 5, 2), seed: [12.5, 41.9], where: t => inC(t, "इटली") },
  { s: 'r', name: "फ़्रांस", d0: ymd(1944, 6, 6), d1: ymd(1944, 12, 1), seed: [-0.6, 49.3], where: t => inC(t, "फ़्रांस") },
  { s: 'r', name: "बेल्जियम", d0: ymd(1944, 9, 3), d1: ymd(1944, 10, 1), seed: [4.35, 50.85], where: t => inC(t, "बेल्जियम") },
  { s: 'r', name: "नीदरलैंड्स", d0: ymd(1944, 9, 14), d1: ymd(1945, 5, 5), seed: [5.7, 50.85], where: t => inC(t, "नीदरलैंड") },
  { s: 'b', name: "पूर्वी जर्मनी", d0: ymd(1945, 1, 31), d1: ymd(1945, 5, 2), seed: [14.6, 52.5], where: t => inC(t, 'Germany') && eastG([t.lon, t.lat]) },
  { s: 'r', name: "पश्चिमी जर्मनी", d0: ymd(1944, 10, 21), d1: ymd(1945, 5, 8), seed: [6.1, 50.8], where: t => inC(t, 'Germany') },
  { s: 'r', name: "पश्चिमी ऑस्ट्रिया", d0: ymd(1945, 4, 28), d1: ymd(1945, 5, 8), seed: [10.2, 47.4], where: t => inC(t, "ऑस्ट्रिया") && t.lon < 14.3 },
  { s: 'b', name: "पूर्वी ऑस्ट्रिया (वियना)", d0: ymd(1945, 3, 29), d1: ymd(1945, 4, 13), seed: [16.6, 47.5], where: t => inC(t, "ऑस्ट्रिया") },
  { s: 'r', name: "पश्चिमी बोहेमिया (प्लज़ेन)", d0: ymd(1945, 5, 4), d1: ymd(1945, 5, 8), seed: [12.6, 50.0], where: t => inC(t, "चेकिया") && t.lon < 13.5 },
  { s: 'b', name: "बोहेमिया और मोराविया (प्राग)", d0: ymd(1945, 4, 15), d1: ymd(1945, 5, 11), seed: [18.2, 49.8], where: t => inC(t, "चेकिया") },
  { s: 'r', name: "डेनमार्क", d0: ymd(1945, 5, 5), d1: ymd(1945, 5, 6), seed: [9.5, 55.5], where: t => inC(t, "डेनमार्क") },
  { s: 'r', name: "नॉर्वे (जर्मन आत्मसमर्पण)", d0: ymd(1945, 5, 8), d1: ymd(1945, 5, 9), seed: [10.7, 59.9], where: t => inC(t, "नॉर्वे") },
  { s: 'r', name: "यूनान", d0: ymd(1944, 10, 12), d1: ymd(1944, 11, 2), seed: [23.7, 38.0], where: t => inC(t, "यूनान") },
  { s: 'b', name: "यूक्रेन", d0: ymd(1943, 8, 23), d1: ymd(1944, 7, 27), seed: [37.0, 50.0], where: t => inC(t, "यूक्रेन") },
  { s: 'b', name: "बेलारूस (ऑपरेशन बाग्रेशन)", d0: ymd(1944, 6, 22), d1: ymd(1944, 8, 1), seed: [30.5, 55.0], where: t => inC(t, "बेलारूस") },
  { s: 'b', name: "मोल्दोवा", d0: ymd(1944, 3, 26), d1: ymd(1944, 8, 24), seed: [28.8, 48.2], where: t => inC(t, "मोल्दोवा") },
  { s: 'b', name: "एस्टोनिया", d0: ymd(1944, 7, 26), d1: ymd(1944, 11, 24), seed: [28.0, 59.3], where: t => inC(t, "एस्टोनिया") },
  { s: 'b', name: "लातविया", d0: ymd(1944, 7, 20), d1: ymd(1945, 5, 9), seed: [27.5, 56.4], where: t => inC(t, "लातविया") },
  { s: 'b', name: "लिथुआनिया", d0: ymd(1944, 7, 13), d1: ymd(1945, 1, 28), seed: [25.3, 54.7], where: t => inC(t, "लिथुआनिया") },
  { s: 'b', name: "पोलैंड", d0: ymd(1944, 7, 20), d1: ymd(1945, 3, 30), seed: [24.0, 51.1], where: t => inC(t, "पोलैंड") },
  { s: 'b', name: "रोमानिया", d0: ymd(1944, 8, 23), d1: ymd(1944, 9, 30), seed: [27.5, 47.2], where: t => inC(t, "रोमानिया") },
  { s: 'b', name: "बुल्गारिया", d0: ymd(1944, 9, 8), d1: ymd(1944, 9, 20), seed: [28.0, 43.6], where: t => inC(t, "बुल्गारिया") },
  { s: 'b', name: "हंगरी (बुडापेस्ट, फ़रवरी 1945)", d0: ymd(1944, 10, 6), d1: ymd(1945, 4, 4), seed: [21.5, 46.2], where: t => inC(t, "हंगरी") },
  { s: 'b', name: "स्लोवाकिया", d0: ymd(1944, 10, 6), d1: ymd(1945, 5, 1), seed: [22.2, 49.1], where: t => inC(t, "स्लोवाकिया") },
  { s: 'd', name: "यूगोस्लाविया (तीतो के छापामार, बेलग्रेड में लाल सेना के साथ)", d0: ymd(1944, 9, 6), d1: ymd(1945, 5, 15), seed: [20.5, 44.8], where: t => YUGO.includes(t.country) },
  { s: 'd', name: "अल्बानिया (वहाँ के छापामार)", d0: ymd(1944, 10, 1), d1: ymd(1944, 11, 29), seed: [20.0, 40.5], where: t => inC(t, "अल्बानिया") },
];
export const WAR_NOTES = [
  [WAR.y0, "लाल सेना स्तालिनग्राद और कुर्स्क में जीत चुकी है"], [ymd(1943, 7, 10), "मित्र राष्ट्र सिसिली में उतरते हैं"], [ymd(1944, 6, 4), "रोम पर कब्ज़ा"],
  [ymd(1944, 6, 6), "डी-डे: नॉरमैंडी में अवतरण"], [ymd(1944, 6, 22), "ऑपरेशन बाग्रेशन जर्मनी की आर्मी ग्रुप सेंटर को चूर-चूर कर देता है"], [ymd(1944, 8, 25), "पेरिस मुक्त हुआ"],
  [ymd(1944, 8, 23), "रोमानिया ने पक्ष बदला"], [ymd(1944, 10, 20), "बेलग्रेड पर कब्ज़ा"], [ymd(1945, 1, 17), "लाल सेना ने वारसॉ ले लिया"],
  [ymd(1945, 2, 4), "याल्टा: रूज़वेल्ट, चर्चिल और स्तालिन की भेंट"], [ymd(1945, 4, 13), "वियना लाल सेना के हाथ में"], [ymd(1945, 4, 25), "सेनाएँ एल्बे नदी पर टोरगाउ में मिलती हैं"],
  [ymd(1945, 5, 2), "बर्लिन का आत्मसमर्पण"], [ymd(1945, 5, 8), "जर्मनी का आत्मसमर्पण: VE डे"],
].sort((a, b) => a[0] - b[0]);
export const TORGAU = { y: ymd(1945, 4, 25), lon: 13.0, lat: 51.56 };
export const WW2 = { sovietDead: 27, unFounded: ymd(1945, 10, 24), yalta: ymd(1945, 2, 4), potsdam: ymd(1945, 7, 17) };   // Soviet war dead: about 27 million (most estimates)

// ---------- 9.2 the Marshall Plan: aid by country, $ millions, by fiscal year (1948/49, 1949/50, 1950/51) ----------
// Schain (ed.), The Marshall Plan: Fifty Years After (2001), as tabled on Wikipedia's "Marshall Plan"; scholars differ
// on exactly which American aid counts, so totals vary from about $12.4 to $13.3 billion. Belgium's row includes
// Luxembourg, Italy's Trieste. map: the country's tiles on the europe map (West Germany is Germany west of the line).
const A = (c, y1, y2, y3, o = {}) => ({ c, by: [y1, y2, y3], total: y1 + y2 + y3, ...o });
export const AID = [
  A('United Kingdom', 1316, 921, 1060), A("फ़्रांस", 1085, 691, 520), A("पश्चिम जर्मनी", 510, 438, 500, { map: 'Germany', part: ll => !eastG(ll) }),
  A("इटली", 594, 405, 205, { note: "ट्रीएस्ते सहित" }), A("नीदरलैंड", 471, 302, 355), A("बेल्जियम", 195, 222, 360, { note: "लक्ज़मबर्ग सहित" }),
  A("ऑस्ट्रिया", 232, 166, 70), A("डेनमार्क", 103, 87, 195), A("यूनान", 175, 156, 45), A("नॉर्वे", 82, 90, 200), A("स्वीडन", 39, 48, 260),
  A("तुर्की", 28, 59, 50), A("आयरलैंड", 88, 45, 0), A("पुर्तगाल", 0, 0, 70), A("आइसलैंड", 6, 22, 15, { off: true }),
];
// the rows add up to 12,481 (the table's printed column total, 12,731, does not match its own 1950/51 rows), so
// the chapter uses the sum of the rows
export const aidSum = () => AID.reduce((a, r) => a + r.total, 0);
export const AID_TOTAL = aidSum();
// cumulative aid by date: nothing at the plan's start (April 1948), each fiscal year's aid by its end (30 June)
export const PLAN = { a: ymd(1948, 4, 3), ends: [ymd(1949, 6, 30), ymd(1950, 6, 30), ymd(1951, 6, 30)], speech: ymd(1947, 6, 5) };
export const aidAt = (r, y) => { const t = [[PLAN.a, 0]]; let s = 0; r.by.forEach((v, i) => { s += v; t.push([PLAN.ends[i], s]); }); return interp(t, y); };
export const aidAll = y => AID.reduce((a, r) => a + aidAt(r, y), 0);
export const aidYear = yearClock(ymd(1948, 1, 1), ymd(1951, 9, 1), 0.04, 0.8, 0.9);
// refused under Soviet pressure (July 1947: Poland and Czechoslovakia had first accepted) or kept out (Franco's Spain)
export const REFUSED = ["पोलैंड", "चेकिया", "स्लोवाकिया", "हंगरी", "रोमानिया", "बुल्गारिया", "अल्बानिया", "फ़िनलैंड", ...SOVIET];
// GDP per capita, 2011 dollars (Maddison Project Database 2023, via Our World in Data): West Germany's "miracle"
export const MIRACLE = { de50: 6186, de60: 12282, fr50: 8266, fr60: 11792, it50: 5582, it60: 9430 };

// ---------- 9.3 the Cold War around the world, 1945–1990 (the world map) ----------
export const GBLOC = [
  { y: 1945, side: 'e', c: [...SOVIET, "उज़्बेकिस्तान", "तुर्कमेनिस्तान", "किर्गिज़स्तान", "ताजिकिस्तान", "मंगोलिया"], why: "सोवियत संघ और मंगोलिया" },
  { y: 1947, side: 'e', c: ["पोलैंड", "रोमानिया", "बुल्गारिया", "अल्बानिया"], why: "पूर्वी यूरोप में साम्यवादी शासन" }, { y: 1948, side: 'e', c: ["चेकिया", "स्लोवाकिया", "उत्तर कोरिया"], why: "चेकोस्लोवाकिया; उत्तर कोरिया" },
  { y: 1949, side: 'e', c: ["हंगरी", 'China'], why: "जनवादी चीन गणराज्य" }, { y: 1949, side: 'e', c: ['Germany'], part: eastG, why: "पूर्वी जर्मनी" },
  { y: 1949, side: 'w', c: ['USA', "कनाडा", 'United Kingdom', "फ़्रांस", "बेल्जियम", "नीदरलैंड", "डेनमार्क", "नॉर्वे", "आइसलैंड", "इटली", "पुर्तगाल"], why: "नाटो, अप्रैल 1949" },
  { y: 1951, side: 'w', c: ["ऑस्ट्रेलिया", "न्यूज़ीलैंड", "जापान", "फ़िलीपींस"], why: "ANZUS और अमेरिका–जापान संधि, 1951" }, { y: 1952, side: 'w', c: ["यूनान", "तुर्की"], why: "यूनान और तुर्की NATO में शामिल" },
  { y: 1953, side: 'w', c: ["दक्षिण कोरिया"], why: "कोरियाई युद्धविराम; दक्षिण के साथ एक अमेरिकी संधि" }, { y: 1954, side: 'e', c: ["वियतनाम"], part: ([, la]) => la >= 17, why: "उत्तरी वियतनाम (जेनेवा, 1954)" },
  { y: 1955, side: 'w', c: ['Germany'], part: ll => !eastG(ll), why: "नाटो में पश्चिम जर्मनी; वारसॉ संधि" },
  { y: 1961, side: 'n', c: ["भारत", "इंडोनेशिया", "मिस्र", "घाना", "सर्बिया", "क्रोएशिया", 'Bosnia and Herz.', "मोंटेनेग्रो", "अफ़ग़ानिस्तान", "म्यांमार", "श्रीलंका", "इथियोपिया", "अल्जीरिया", "मोरक्को", "ट्यूनीशिया", "माली", "गिनी", "सूडान", "सऊदी अरब", "इराक़", "यमन", "सोमालिया", "नेपाल", "कंबोडिया", "लोकतांत्रिक गणराज्य कांगो"], why: "गुटनिरपेक्ष आंदोलन, बेलग्रेड 1961" },
  { y: 1961, side: 'e', c: ["क्यूबा"], why: "कास्त्रो ने क्यूबा को समाजवादी घोषित किया" }, { y: 1975, side: 'e', c: ["वियतनाम", "लाओस", "अंगोला", "मोज़ाम्बिक"], why: "इंडोचीन में साम्यवादी विजयें; अंगोला, मोज़ाम्बिक" },
  { y: 1978, side: 'e', c: ["अफ़ग़ानिस्तान"], why: "अफ़ग़ानिस्तान: साम्यवादी तख़्तापलट; सोवियत आक्रमण, दिसंबर 1979" }, { y: 1982, side: 'w', c: ['Spain'], why: "स्पेन नाटो में शामिल" },
];
export const GLOBE = { y0: 1945, y1: 1990 };
export const globeYear = yearClock(GLOBE.y0, GLOBE.y1, 0.04, 0.82, 0.9);
export const globeNote = y => latest(GBLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "युद्धकालीन मित्रों में फूट");
// the "hot wars" in which the superpowers backed opposite sides, and the crises (pins from the start year)
export const HOT = [
  { name: "बर्लिन नाकाबंदी", a: ymd(1948, 6, 24), b: 1949, lon: 13.4, lat: 52.5 }, { name: "कोरियाई युद्ध", a: 1950, b: 1953, lon: 127.5, lat: 38.3 },
  { name: "स्वेज़ और हंगरी", a: 1956, b: 1956, lon: 32.4, lat: 30.6 }, { name: "क्यूबा मिसाइल संकट", a: ymd(1962, 10, 16), b: 1962, lon: -79.5, lat: 22 },
  { name: "वियतनाम युद्ध", a: 1965, b: 1975, lon: 106.5, lat: 15.5 }, { name: "योम किप्पूर युद्ध", a: ymd(1973, 10, 6), b: 1973, lon: 34.5, lat: 31.5 },
  { name: "अंगोला का गृह युद्ध", a: 1975, b: 2002, lon: 17.5, lat: -12.5 }, { name: "अफ़ग़ानिस्तान में सोवियत युद्ध", a: ymd(1979, 12, 24), b: 1989, lon: 67, lat: 34 },
];

// ---------- 9.4 the Berlin Wall, 1949–1990 (a diorama) ----------
// Berlin Wall: around West Berlin 155 km, 43 km of it between East and West Berlin; the concrete wall 3.6 m high;
// 302 watchtowers. Flight: around 3.6 million left the Soviet zone and East Germany, 1945–1961 (Berlin Senate);
// over 5,000 escaped over the Wall; those killed at it: estimates from 136 to more than 200.
export const WALL = { up: ymd(1961, 8, 13), open: ymd(1989, 11, 9), unity: ymd(1990, 10, 3), km: 155, cityKm: 43, towers: 302, fled: 3.6, over: 5000, dead: [136, 200], kennedy: ymd(1963, 6, 26), reagan: ymd(1987, 6, 12) };
export const BERLIN = { y0: 1949, y1: 1991 };
export const wallYear = yearClock(BERLIN.y0, BERLIN.y1, 0.03, 0.84, 0.92);
export const WALL_NOTES = [
  [BERLIN.y0, "दो जर्मन राज्य: हर सप्ताह हज़ारों लोग पश्चिम की ओर पार करते हैं"], [ymd(1953, 6, 17), "पूर्वी जर्मन विद्रोह कुचल दिया गया"], [ymd(1958, 11, 10), "ख्रुश्चेव माँग करता है कि पश्चिम बर्लिन छोड़ दे"],
  [WALL.up, "13 अगस्त 1961: पश्चिम बर्लिन के चारों ओर पहले तार, फिर कंक्रीट"], [ymd(1961, 10, 27), "चेकपॉइंट चार्ली पर अमेरिकी और सोवियत टैंक आमने-सामने"], [WALL.kennedy, "पश्चिम बर्लिन में कैनेडी: “Ich bin ein Berliner” (“मैं एक बर्लिनवासी हूँ”)"],
  [ymd(1972, 12, 21), "दोनों जर्मनी एक-दूसरे को मान्यता देते हैं (बुनियादी संधि)"], [WALL.reagan, "ब्रैंडेनबर्ग गेट पर रीगन"], [ymd(1989, 9, 11), "हंगरी ने ऑस्ट्रिया के लिए अपनी सीमा खोल दी"],
  [WALL.open, "9 नवंबर 1989: दीवार खुलती है"], [WALL.unity, "जर्मनी का एकीकरण"],
];
// how many walk west a second: many before the Wall, none while it stands, a crowd when it opens
export const flow = y => y < WALL.up ? 1 : y < WALL.open ? 0 : 1.6 * (1 - smooth(WALL.unity - 0.2, WALL.unity + 0.4, y)) + 0.4;
// the revolts against Soviet control (the table on 9.4)
export const REVOLTS = [
  { where: "पूर्वी जर्मनी", when: "जून 1953", what: "काम के कोटे को लेकर हड़तालें और विद्रोह", end: "सोवियत टैंकों द्वारा कुचला गया" },
  { where: "पोलैंड (पोज़नान)", when: "जून–अक्तूबर 1956", what: "श्रमिकों का विद्रोह; गोमुल्का की वापसी", end: "गुट के भीतर सुधार" },
  { where: "हंगरी", when: "अक्तूबर–नवंबर 1956", what: "इमरे नैज वारसॉ संधि छोड़ते हैं", end: "सोवियत आक्रमण; नैज को 1958 में फाँसी" },
  { where: "चेकोस्लोवाकिया", when: "जनवरी–अगस्त 1968", what: "दुबचेक का “मानवीय चेहरे वाला समाजवाद”", end: "वारसॉ संधि का आक्रमण, 20–21 अगस्त" },
  { where: "पोलैंड", when: '1980–1981', what: "सॉलिडैरिटी, एक स्वतंत्र मज़दूर संघ", end: "मार्शल लॉ, दिसंबर 1981" },
];
export const HUNGARY = { fled: 200000, killed: 2500 };   // about 200,000 fled abroad; about 2,500 Hungarians killed (estimates)

// ---------- 9.5 Yugoslavia breaks apart, 1991–2008 (the Balkans, drawn large) ----------
// when each republic declared independence (Macedonia: the referendum; Kosovo under UN rule from June 1999)
export const YU = [
  { c: "स्लोवेनिया", y: ymd(1991, 6, 25), how: "दस दिन का युद्ध" }, { c: "क्रोएशिया", y: ymd(1991, 6, 25), how: "सर्ब विद्रोहियों और यूगोस्लाव सेना से युद्ध, 1995 तक" },
  { c: "मैसेडोनिया", y: ymd(1991, 9, 8), how: "एक शांतिपूर्ण मतदान" }, { c: 'Bosnia and Herz.', y: ymd(1992, 3, 3), how: "युद्ध, 1992–1995" },
  { c: "मोंटेनेग्रो", y: ymd(2006, 6, 3), how: "एक जनमत-संग्रह" }, { c: "कोसोवो", y: ymd(2008, 2, 17), how: "युद्ध (1998–1999) और संयुक्त राष्ट्र शासन के बाद", un: ymd(1999, 6, 10) },
];
export const YUGO_CLOCK = { y0: 1990, y1: 2009 };
export const yuYear = yearClock(YUGO_CLOCK.y0, YUGO_CLOCK.y1, 0.03, 0.84, 0.92);
export const YU_PINS = [
  { name: "वुकोवार", y: ymd(1991, 11, 18), lon: 19.0, lat: 45.35, note: "87 दिन की घेराबंदी के बाद गिरा" },
  { name: "साराजेवो", y: ymd(1992, 4, 5), lon: 18.4, lat: 43.86, note: "अप्रैल 1992 से फ़रवरी 1996 तक घिरा रहा" },
  { name: "स्रेब्रेनित्सा", y: ymd(1995, 7, 11), lon: 19.3, lat: 44.1, note: "लगभग 8,000 बोस्नियाक पुरुषों और लड़कों की हत्या" },
  { name: "बेलग्रेड", y: ymd(1999, 3, 24), lon: 20.46, lat: 44.8, note: "नाटो की यूगोस्लाविया पर बमबारी, मार्च–जून 1999" },
  { name: "प्रिश्तिना", y: ymd(1999, 6, 10), lon: 21.17, lat: 42.66, note: "नाटो और संयुक्त राष्ट्र ने कोसोवो का नियंत्रण सँभाला" },
];
export const BOSNIA = { dead: 100000, displaced: 2.2, srebrenica: 8000, dayton: ymd(1995, 12, 14), kosovoFled: 850000, bombingDays: 78 };   // about 100,000 dead (estimates); about 2.2 million displaced
export const YU_NOTES = [
  [YUGO_CLOCK.y0, "कम्युनिस्टों का संघ टूटता है; गणराज्यों में स्वतंत्र चुनाव"], ...YU.map(e => [e.y, `${e.c === 'Bosnia and Herz.' ? "बोस्निया और हर्ज़ेगोविना" : e.c} स्वतंत्रता की घोषणा करता है`]),
  ...YU_PINS.map(p => [p.y, `${p.name}: ${p.note}`]), [BOSNIA.dayton, "डेटन समझौता बोस्नियाई युद्ध समाप्त करता है"], [ymd(2001, 4, 1), "मिलोशेविच गिरफ़्तार; द हेग भेजा गया"],
].sort((a, b) => a[0] - b[0]);
// separatist and nationalist violence elsewhere (the table on 9.5)
export const SEPARATISTS = [
  { where: "उत्तरी आयरलैंड", who: "IRA और वफ़ादारपंथी अर्धसैनिक संगठन", when: '1968–1998', end: "गुड फ़्राइडे समझौता, 1998", dead: "लगभग 3,500" },
  { where: "बास्क क्षेत्र", who: 'ETA', when: '1959–2018', end: "ETA ने 2011 में सशस्त्र अभियान समाप्त किया, 2018 में भंग हुआ", dead: "800 से अधिक" },
  { where: "चेचन्या", who: "रूस के विरुद्ध चेचेन अलगाववादी", when: '1994–1996, 1999–2009', end: "ग्रोज़नी नष्ट; रूसी नियंत्रण बहाल", dead: "हज़ारों" },
  { where: "बेल्जियम", who: "फ़्लेमिश और वालून दल", when: "1960 के दशक से", end: "एक संघीय राज्य (1993), शांतिपूर्वक", dead: '—' },
];

// ---------- 9.6 western democracies: the boom and its end (graph paper) ----------
// GDP per person, 2011 dollars: Maddison Project Database 2023 (Bolt and van Zanden), via Our World in Data; its
// "Western Europe" and "Eastern Europe" (the Soviet bloc without the USSR) regional series, every ten years.
export const GDP = {
  west: [[1950, 7240], [1960, 10929], [1970, 16097], [1980, 20870], [1990, 25367], [2000, 32593], [2010, 37420], [2020, 38163]],
  east: [[1950, 4133], [1960, 5866], [1970, 8330], [1980, 9784], [1990, 10091], [2000, 8834], [2010, 16320], [2020, 19579]],
};
export const gdpAt = (k, y) => interp(GDP[k], y);
// average yearly growth between two decades, %
export const growth = (k, a, b) => 100 * (Math.pow(gdpAt(k, b) / gdpAt(k, a), 1 / (b - a)) - 1);
export const GROW = { y0: 1950, y1: 2020 };
export const growYear = yearClock(GROW.y0, GROW.y1, 0.03, 0.84, 0.92);
export const GROW_MARKS = [[1957, "रोम"], [1973, "तेल संकट"], [1979, "थैचर"], [1989, '1989'], [2008, 'crash']];   // [year, short label]
export const OIL = { y: ymd(1973, 10, 17), from: 3, to: 12 };   // the OPEC embargo: the price of a barrel roughly quadrupled, about $3 to $12
export const WELFARE = [
  { what: "ब्रिटेन: बेवरिज रिपोर्ट", when: 1942 }, { what: "फ़्रांस: सामाजिक सुरक्षा (Sécurité sociale)", when: 1945 }, { what: "ब्रिटेन: राष्ट्रीय स्वास्थ्य सेवा (NHS)", when: 1948 },
  { what: "पश्चिम जर्मनी: “सामाजिक बाज़ार अर्थव्यवस्था”", when: 1949 }, { what: "स्वीडन: “जनता का घर” (folkhemmet)", when: "1932 से" },
];

// ---------- 9.7 communist rule ends, 1989–1992 (the europe map) ----------
export const FALL = { y0: ymd(1988, 9, 1), y1: ymd(1992, 6, 1), soviet: ymd(1991, 12, 26) };
export const fallYear = yearClock(FALL.y0, FALL.y1, 0.04, 0.84, 0.92);
export const LEFT = [
  { c: ["पोलैंड"], y: ymd(1989, 6, 4), what: "पोलैंड: सॉलिडैरिटी स्वतंत्र सीटों पर छा जाती है" }, { c: ["हंगरी"], y: ymd(1989, 10, 23), what: "हंगरी गणराज्य घोषित करता है" },
  { c: ['Germany'], part: eastG, y: ymd(1989, 11, 9), what: "पूर्वी जर्मनी: बर्लिन की दीवार खुलती है" }, { c: ["बुल्गारिया"], y: ymd(1989, 11, 10), what: "बुल्गारिया: ज़िवकोव का पदच्युत होना" },
  { c: ["चेकिया", "स्लोवाकिया"], y: ymd(1989, 11, 17), what: "चेकोस्लोवाकिया: मखमली क्रांति" }, { c: ["रोमानिया"], y: ymd(1989, 12, 22), what: "रोमानिया: चाउशेस्कू का तख़्तापलट" },
  { c: ["लिथुआनिया"], y: ymd(1990, 3, 11), what: "लिथुआनिया स्वतंत्रता की घोषणा करता है" }, { c: ["जॉर्जिया"], y: ymd(1991, 4, 9), what: "जॉर्जिया स्वतंत्रता की घोषणा करता है" },
  { c: ["एस्टोनिया"], y: ymd(1991, 8, 20), what: "असफल तख़्तापलट के बाद: एस्टोनिया" }, { c: ["लातविया"], y: ymd(1991, 8, 21), what: "लातविया" },
  { c: ["यूक्रेन"], y: ymd(1991, 8, 24), what: "यूक्रेन स्वतंत्रता की घोषणा करता है" }, { c: ["बेलारूस"], y: ymd(1991, 8, 25), what: "बेलारूस स्वतंत्रता की घोषणा करता है" },
  { c: ["मोल्दोवा"], y: ymd(1991, 8, 27), what: "मोल्दोवा ने स्वतंत्रता की घोषणा की" }, { c: ["अज़रबैजान"], y: ymd(1991, 8, 30), what: "अज़रबैजान ने स्वतंत्रता की घोषणा की" },
  { c: ["आर्मीनिया"], y: ymd(1991, 9, 21), what: "आर्मेनिया स्वतंत्रता की घोषणा करता है" }, { c: ["कज़ाख़स्तान"], y: ymd(1991, 12, 16), what: "कज़ाख़स्तान स्वतंत्रता की घोषणा करता है" },
  { c: ["अल्बानिया"], y: ymd(1992, 3, 22), what: "अल्बानिया: कम्युनिस्ट चुनाव हार गए" },
];
export const FALL_PINS = [
  { name: "ग्दान्स्क", y: ymd(1980, 8, 31), lon: 18.6, lat: 54.4, note: "सॉलिडैरिटी, 1980" }, { name: "बर्लिन", y: ymd(1989, 11, 9), lon: 13.4, lat: 52.5, note: "दीवार खुलती है" },
  { name: "प्राग", y: ymd(1989, 11, 17), lon: 14.4, lat: 50.1, note: "मखमली क्रांति" }, { name: "तिमिशोआरा", y: ymd(1989, 12, 16), lon: 21.2, lat: 45.75, note: "रोमानियाई विद्रोह आरंभ" },
  { name: "विल्नियस", y: ymd(1991, 1, 13), lon: 25.3, lat: 54.7, note: "सोवियत सैनिकों ने 14 लोगों को मार डाला" }, { name: "मॉस्को", y: ymd(1991, 8, 19), lon: 37.6, lat: 55.75, note: "अगस्त का तख़्तापलट विफल" },
];
export const FALL_NOTES = [
  [FALL.y0, "गोर्बाचेव के सुधार; पोलैंड में हड़तालें"], [ymd(1989, 2, 6), "पोलैंड की गोलमेज़ वार्ताएँ"], [ymd(1989, 9, 11), "हंगरी ने ऑस्ट्रिया के लिए अपनी सीमा खोल दी"],
  [ymd(1989, 10, 9), "लाइपज़िग में 70,000 लोगों का मार्च"], ...LEFT.map(l => [l.y, l.what]), [ymd(1990, 10, 3), "जर्मनी का एकीकरण"], [FALL.soviet, "सोवियत संघ भंग"],
].sort((a, b) => a[0] - b[0]);
export const SUCCESSORS = 15;
export const SPLIT = { czsk: ymd(1993, 1, 1) };

// ---------- 9.8 votes for women (the europe map, 1900–1980) ----------
// the year of the law giving women the national vote. part: a first, limited vote (by age, education or property)
// before the equal one (Britain: women over 30 in 1918, equal 1928; Ireland, with Britain in 1918, equal in the Free
// State, 1922; Portugal: limited 1931, equal 1976). Russia's 1917 law held in Ukraine and Belarus, then Russian.
const V1 = (c, y, part = null) => ({ c: [].concat(c), y, part });
export const VOTE = [
  V1("फ़िनलैंड", 1906), V1("नॉर्वे", 1913), V1("डेनमार्क", 1915), V1(['Russia', "यूक्रेन", "बेलारूस"], 1917), V1(["एस्टोनिया", "लातविया", "लिथुआनिया"], 1918),
  V1("पोलैंड", 1918), V1('Germany', 1918), V1("ऑस्ट्रिया", 1918), V1('United Kingdom', 1928, 1918), V1("आयरलैंड", 1922, 1918),
  V1("नीदरलैंड", 1919), V1("स्वीडन", 1919), V1(["चेकिया", "स्लोवाकिया"], 1920), V1('Spain', 1931), V1("तुर्की", 1934),
  V1("फ़्रांस", 1944), V1("इटली", 1945), V1("बेल्जियम", 1948), V1("यूनान", 1952), V1("स्विट्ज़रलैंड", 1971), V1("पुर्तगाल", 1976, 1931),
];
export const VOTES = { y0: 1900, y1: 1980 };
export const voteYear = yearClock(VOTES.y0, VOTES.y1, 0.03, 0.84, 0.92);
export const voteOf = c => VOTE.find(v => v.c.includes(c));
export const votedBy = y => VOTE.filter(v => v.y <= y + 1e-6).length;
export const voteNote = y => latest([...VOTE.map(v => [v.y, `${v.c[0]}${v.c.length > 1 ? " और अन्य" : ''}: समान मताधिकार`]), ...VOTE.filter(v => v.part).map(v => [v.part, `${v.c[0]}: पहला, सीमित मतदान`])].sort((a, b) => a[0] - b[0]), y, "किसी भी यूरोपीय महिला को राष्ट्रीय चुनावों में मत देने का अधिकार नहीं");
export const WOMEN = [
  { who: "मार्गरेट थैचर", what: "यूनाइटेड किंगडम की प्रधानमंत्री", when: '1979–1990' },
  { who: "मेरी रॉबिन्सन", what: "आयरलैंड की राष्ट्रपति", when: '1990–1997' },
  { who: "एदित क्रेसों", what: "फ़्रांस की प्रधानमंत्री", when: '1991–1992' },
  { who: "आंगेला मर्केल", what: "जर्मनी की चांसलर", when: '2005–2021' },
];

// ---------- 9.9 decolonization: Europe's colonies independent, 1945–1980 (the world map) ----------
// from: who ruled it in 1945 (uk Britain, fr France, nl the Netherlands, be Belgium, pt Portugal, it Italy, es
// Spain); how: 'neg' by negotiation (often after mass protest), 'arm' by armed struggle. part splits a country's tiles.
export const RULER = { uk: "ब्रिटेन", fr: "फ़्रांस", nl: "नीदरलैंड्स", be: "बेल्जियम", pt: "पुर्तगाल", it: "इटली", es: 'Spain' };
const I = (c, y, from, how = 'neg', o = {}) => ({ c, y, from, how, ...o });
export const INDEP = [
  I("जॉर्डन", 1946, 'uk'), I("सीरिया", 1946, 'fr'), I("भारत", 1947, 'uk'), I("पाकिस्तान", 1947, 'uk'), I("बांग्लादेश", 1947, 'uk', 'neg', { note: "पूर्वी पाकिस्तान के रूप में" }),
  I("म्यांमार", 1948, 'uk'), I("श्रीलंका", 1948, 'uk'), I("इंडोनेशिया", 1949, 'nl', 'arm'), I("लीबिया", 1951, 'it'), I("कंबोडिया", 1953, 'fr'), I("लाओस", 1953, 'fr'),
  I("वियतनाम", 1954, 'fr', 'arm'), I("सूडान", 1956, 'uk'), I("दक्षिण सूडान", 1956, 'uk'), I("मोरक्को", 1956, 'fr'), I("ट्यूनीशिया", 1956, 'fr'), I("घाना", 1957, 'uk'),
  I("मलेशिया", 1957, 'uk'), I("गिनी", 1958, 'fr'),
  ...["कैमरून", "टोगो", "मेडागास्कर", "बेनिन", "नाइजर", "बुर्किना फ़ासो", "कोत द'इवोआर", "चाड", "मध्य अफ्रीकी गणराज्य", "कांगो", "गैबॉन", "सेनेगल", "माली", "मॉरीतानिया"].map(c => I(c, 1960, 'fr')),
  I("लोकतांत्रिक गणराज्य कांगो", 1960, 'be'), I("सोमालिया", 1960, 'it'), I("सोमालीलैंड", 1960, 'uk'), I('Nigeria', 1960, 'uk'), I("सिएरा लियोन", 1961, 'uk'), I("तंज़ानिया", 1961, 'uk'),
  I("अल्जीरिया", 1962, 'fr', 'arm'), I("युगांडा", 1962, 'uk'), I("बुरुंडी", 1962, 'be'), I("केन्या", 1963, 'uk'), I("मलावी", 1964, 'uk'), I("ज़ाम्बिया", 1964, 'uk'), I("गाम्बिया", 1965, 'uk'),
  I("बोत्सवाना", 1966, 'uk'), I("लेसोथो", 1966, 'uk'), I("गुयाना", 1966, 'uk'), I("यमन", 1967, 'uk', 'arm', { part: ([lo]) => lo >= 45.5, note: "दक्षिण यमन (अदन)" }),
  I("भूमध्यरेखीय गिनी", 1968, 'es'), I('eSwatini', 1968, 'uk'), I("क़तर", 1971, 'uk'), I("संयुक्त अरब अमीरात", 1971, 'uk'),
  I('Guinea-Bissau', 1974, 'pt', 'arm'), I("अंगोला", 1975, 'pt', 'arm'), I("मोज़ाम्बिक", 1975, 'pt', 'arm'), I("सूरीनाम", 1975, 'nl'), I("जिबूती", 1977, 'fr'), I("सोलोमन द्वीप", 1978, 'uk'),
  I("ज़िम्बाब्वे", 1980, 'uk', 'arm', { note: "श्वेत अल्पसंख्यक शासित रोडेशिया के युद्ध के बाद" }),
];
export const indepOf = (c, ll) => INDEP.find(e => e.c === c && (!e.part || e.part(ll)));
export const DECOL = { y0: 1945, y1: 1981 };
export const decolYear = yearClock(DECOL.y0, DECOL.y1, 0.04, 0.82, 0.9);
// states independent by y among those drawn (Bangladesh and South Sudan count with Pakistan and Sudan; Somaliland with Somalia)
const MERGED = { Bangladesh: "पाकिस्तान", 'S. Sudan': "सूडान", Somaliland: "सोमालिया" };
export const newStates = (y, list = INDEP) => new Set(list.filter(e => e.y <= y + 1e-6).map(e => MERGED[e.c] || e.c)).size;
export const DECOL_NOTES = [
  [1945, "साम्राज्य अपने सबसे विस्तृत रूप में, उनके शासक युद्ध से थके हुए"], [1947, "भारत और पाकिस्तान स्वतंत्र"], [1949, "इंडोनेशिया ने डचों के विरुद्ध अपना युद्ध जीता"],
  [1954, "दियेन बियेन फू में फ़्रांस की हार; अल्जीरियाई युद्ध आरंभ"], [1956, "स्वेज़: ब्रिटेन और फ़्रांस पीछे हटने को विवश"], [1957, "घाना, उप-सहारा अफ्रीका में पहला"],
  [1960, "“अफ़्रीका वर्ष”"], [1962, "अल्जीरिया ने फ़्रांस के विरुद्ध युद्ध जीता"], [1967, "ब्रिटेन ने अदन छोड़ा"], [1971, "ब्रिटेन खाड़ी क्षेत्र छोड़ता है"],
  [1975, "पुर्तगाल का साम्राज्य समाप्त: अंगोला, मोज़ाम्बिक"], [1980, "ज़िम्बाब्वे"],
];
export const ALGERIA = { from: 1954, to: 1962, evian: ymd(1962, 3, 18), pieds: "लगभग 800,000", settlers: "लगभग दस लाख" };   // pieds-noirs who left for France, 1962 (estimates vary)
export const SUEZ = { y: 1956, nationalized: ymd(1956, 7, 26) };

// ---------- 9.10 the European Union, member by member (the europe map, 1950–2025) ----------
// members by the year they joined (the six of 1952 founded the Coal and Steel Community, then the EEC, 1958). Off the
// map: Luxembourg (1952) and Malta (2004). East Germany joined with Germany's reunification (1990). The UK left on 31
// January 2020.
export const EU = [
  { y: 1952, c: ["फ़्रांस", 'Germany', "इटली", "बेल्जियम", "नीदरलैंड"], off: ["लक्ज़मबर्ग"], part: { Germany: ll => !eastG(ll) }, what: "छह देशों ने कोयला और इस्पात समुदाय की स्थापना की" },
  { y: 1973, c: ['United Kingdom', "आयरलैंड", "डेनमार्क"], what: "यूके, आयरलैंड और डेनमार्क शामिल हुए" }, { y: 1981, c: ["यूनान"], what: "यूनान शामिल हुआ" },
  { y: 1986, c: ['Spain', "पुर्तगाल"], what: "स्पेन और पुर्तगाल शामिल हुए" }, { y: ymd(1990, 10, 3), c: ['Germany'], part: { Germany: eastG }, what: "पूर्वी जर्मनी पुनर्मिलन के माध्यम से शामिल हुआ", noCount: true },
  { y: 1995, c: ["ऑस्ट्रिया", "फ़िनलैंड", "स्वीडन"], what: "ऑस्ट्रिया, फ़िनलैंड और स्वीडन शामिल हुए" },
  { y: ymd(2004, 5, 1), c: ["पोलैंड", "चेकिया", "स्लोवाकिया", "हंगरी", "स्लोवेनिया", "एस्टोनिया", "लातविया", "लिथुआनिया", "साइप्रस"], off: ["माल्टा"], what: "दस शामिल हुए, उनमें से आठ पहले साम्यवादी थे" },
  { y: 2007, c: ["रोमानिया", "बुल्गारिया"], what: "रोमानिया और बुल्गारिया शामिल हुए" }, { y: ymd(2013, 7, 1), c: ["क्रोएशिया"], what: "क्रोएशिया शामिल हुआ" },
];
export const BREXIT = { vote: ymd(2016, 6, 23), leave: 51.9, left: ymd(2020, 1, 31) };
export const euOf = (c, ll) => EU.find(e => e.c.includes(c) && (!e.part || !e.part[c] || e.part[c](ll)));
export const members = y => EU.filter(e => e.y <= y + 1e-6 && !e.noCount).reduce((a, e) => a + e.c.length + (e.off || []).length, 0) - (y >= BREXIT.left ? 1 : 0);
export const EUC = { y0: 1950, y1: 2025 };
export const euYear = yearClock(EUC.y0, EUC.y1, 0.03, 0.84, 0.92);
export const EU_NOTES = [
  [EUC.y0, "शूमान घोषणा, 9 मई 1950"], ...EU.map(e => [e.y, e.what]), [ymd(1957, 3, 25), "रोम की संधि: साझा बाज़ार"], [ymd(1993, 11, 1), "मास्त्रिख्त संधि: यूरोपीय संघ"],
  [1995, "शेंगेन क्षेत्र ने अपनी सीमाएँ खोलीं"], [1999, "यूरो, बैंकों के लिए (सिक्के और नोट 2002)"], [BREXIT.vote, `ब्रिटेन ने छोड़ने के पक्ष में मत दिया, ${BREXIT.leave}%`], [BREXIT.left, "ब्रिटेन ने छोड़ा"],
].sort((a, b) => a[0] - b[0]);
export const EU_TABLE = [[1952, 6], [1973, 9], [1981, 10], [1986, 12], [1995, 15], [2004, 25], [2007, 27], [2013, 28], [2020, 27]];   // [year, members after it]

// ---------- 9.11 migration into Europe (routes on the europe map) ----------
// red: the labour migration of the boom, 1950s–1973; blue: the asylum route of 2015 through Turkey and the Balkans
export const ROUTES = [
  { key: 'tr', pal: 'red', name: "तुर्की से पश्चिम जर्मनी (1961 का समझौता)", pts: [[29.0, 41.0], [26.5, 41.7], [23.3, 42.7], [20.5, 44.8], [16.0, 45.8], [14.5, 46.05], [11.6, 48.1], [8.7, 50.1], [6.96, 50.94]] },
  { key: 'dz', pal: 'red', name: "अल्जीरिया से फ़्रांस", pts: [[3.05, 36.75], [4.2, 39.5], [5.4, 43.3], [4.8, 45.75], [3.5, 47.3], [2.35, 48.85]] },
  { key: 'ma', pal: 'red', name: "मोरक्को से फ़्रांस, बेल्जियम और नीदरलैंड", pts: [[-5.8, 35.8], [-4.4, 38.2], [-3.7, 40.4], [-2.0, 43.2], [-0.6, 44.8], [1.0, 47.0], [2.35, 48.85], [4.35, 50.85], [4.9, 52.37]] },
  { key: 'pt', pal: 'red', name: "पुर्तगाल से फ़्रांस", pts: [[-9.1, 38.7], [-8.0, 40.2], [-5.7, 41.0], [-3.7, 42.3], [-1.5, 43.4], [0.3, 46.6], [2.35, 48.85]] },
  { key: 'it', pal: 'red', name: "दक्षिणी इटली से स्विट्ज़रलैंड और पश्चिम जर्मनी", pts: [[15.6, 38.2], [16.2, 39.5], [14.25, 40.85], [12.5, 41.9], [11.25, 43.77], [9.2, 45.47], [8.55, 47.37], [9.18, 48.78]] },
  { key: 'ca', pal: 'red', name: "कैरिबियन से ब्रिटेन (1948 से)", pts: [[-12.0, 47.5], [-8.0, 49.0], [-4.0, 50.0], [-1.5, 50.6], [0.37, 51.46]] },
  { key: 'sy', pal: 'blue', name: "सीरिया से जर्मनी, बाल्कन मार्ग से, 2015", pts: [[37.2, 36.2], [33.0, 37.8], [29.5, 38.6], [27.2, 38.4], [26.4, 39.1], [23.6, 37.95], [22.9, 40.64], [21.43, 42.0], [20.46, 44.8], [19.04, 47.5], [16.37, 48.21], [13.0, 47.8], [11.58, 48.14]] },
];
export const MIG = { run: RUN, cross: 6 };   // each walker crosses its route in 6 s (6 divides the run)
// the eras of the scene's loop: the labour migration fills the first half, the asylum route the second
export const migEra = c => frac(c / RUN) < 0.5 ? 'boom' : 'asylum';
export const migW = c => { const u = frac(c / RUN); return { boom: smooth(0, 0.06, u) * (1 - smooth(0.44, 0.5, u)), asylum: smooth(0.5, 0.56, u) * (1 - smooth(0.94, 1, u)) }; };
export const RECRUIT = [["इटली", 1955], ['Spain', 1960], ["यूनान", 1960], ["तुर्की", 1961], ["मोरक्को", 1963], ["पुर्तगाल", 1964], ["ट्यूनीशिया", 1965], ["यूगोस्लाविया", 1968]];   // West Germany's recruitment agreements
export const GUEST = { stop: ymd(1973, 11, 23), workers: 2.6 };   // the recruitment stop; about 2.6 million foreign workers in West Germany in 1973
export const WINDRUSH = { y: ymd(1948, 6, 22), passengers: 1027 };   // The National Archives: 1,027 passengers, most from the Caribbean
export const ASYLUM = { y: 2015, eu: 1255600, de: 441800, deArrivals: 890000 };   // Eurostat first-time asylum applicants, EU 2015 and Germany; about 890,000 arrivals registered in Germany
export const RIGHT = [
  { party: "नेशनल फ़्रंट (फ़्रांस)", founded: 1972, mark: "ज़ाँ-मारी ले पेन राष्ट्रपति पद के अंतिम चरण में पहुँचे, 2002" },
  { party: "फ़्रीडम पार्टी (ऑस्ट्रिया)", founded: 1956, mark: "योर्ग हायडर के प्रभाव में सरकार में शामिल, 2000" },
];

// ---------- 9.12 medicine: life expectancy at birth, France and Russia (graph paper) ----------
// years (Riley 2005 to 1950, then the UN World Population Prospects 2024; via Our World in Data). Russia's dip after
// 1990 is the collapse of the Soviet economy and health care.
export const LIFE = {
  fr: [[1900, 45.1], [1913, 51.4], [1920, 51.8], [1938, 58.9], [1950, 66.4], [1960, 70.4], [1970, 72.1], [1980, 74.2], [1990, 76.8], [2000, 79.0], [2010, 81.4], [2019, 82.7], [2023, 83.3]],
  ru: [[1900, 30.5], [1920, 20.5], [1938, 41.4], [1950, 55.5], [1960, 68.3], [1970, 68.7], [1980, 67.5], [1990, 69.3], [2000, 65.0], [2010, 68.2], [2019, 73.1], [2023, 73.2]],
};
export const lifeAt = (k, y) => interp(LIFE[k], y);
export const LIFEC = { y0: 1900, y1: 2023 };
export const lifeYear = yearClock(LIFEC.y0, LIFEC.y1, 0.03, 0.84, 0.92);
export const MED = [
  [1928, 'penicillin', "अलेक्ज़ेंडर फ़्लेमिंग को पेनिसिलिन मिली (1940 के दशक से बड़े पैमाने पर उत्पादन)"], [1948, 'NHS', "ब्रिटेन की राष्ट्रीय स्वास्थ्य सेवा: सभी के लिए निःशुल्क देखभाल"],
  [1961, "गोली", "गर्भनिरोधक गोली पश्चिम जर्मनी और ब्रिटेन में बिक्री पर"], [1967, "गर्भपात कानून", "ब्रिटेन का गर्भपात अधिनियम; फ़्रांस ने गर्भनिरोध की अनुमति दी"],
  [1978, 'IVF', "लुइज़ ब्राउन, IVF से गर्भ में आई पहली शिशु, का इंग्लैंड में जन्म"], [1996, "डॉली", "डॉली भेड़, वयस्क कोशिका से क्लोन किया गया पहला स्तनधारी"],
  [2003, 'genome', "मानव जीनोम का अनुक्रमण हुआ"],
];
export const IVF = { y: ymd(1978, 7, 25) };
export const LAWS = [   // abortion made legal (on broad grounds)
  ["यूनाइटेड किंगडम (उत्तरी आयरलैंड नहीं)", 1967], ["फ़्रांस (वेल कानून)", 1975], ["पश्चिम जर्मनी", 1976], ["इटली", 1978], ["आयरलैंड (जनमत-संग्रह)", 2018],
];

// ---------- 9.13 globalization: the technologies of connection, and the response (a strip, 1920–2020) ----------
// k: tc communications technology (red), us American goods and culture (dark), gr the Greens and the critics (blue)
export const TECH = { from: 1920, to: 2020, step: 10 };
export const techYear = yearClock(TECH.from, TECH.to, 0.03, 0.86, 0.92);
export const TECH_EVENTS = [
  { y: 1922, k: 'tc', short: "BBC रेडियो", text: "ब्रिटिश ब्रॉडकास्टिंग कंपनी का प्रसारण आरंभ" },
  { y: 1936, k: 'tc', short: "BBC टेलीविज़न", text: "BBC ने नियमित टेलीविज़न शुरू किया" },
  { y: 1950, k: 'us', short: 'Coca-Cola', text: "कोका-कोला के फैलाव पर फ़्रांसीसी आलोचक “कोका-उपनिवेशीकरण” पर हमला करते हैं" },
  { y: 1956, k: 'tc', short: "यूरोविज़न", text: "पहली यूरोविज़न गीत प्रतियोगिता, पश्चिमी यूरोप भर में प्रसारित" },
  { y: 1962, k: 'tc', short: "टेलस्टार", text: "उपग्रह द्वारा अटलांटिक के आर-पार पहला सीधा टेलीविज़न प्रसारण" },
  { y: 1972, k: 'gr', short: "विकास की सीमाएँ", text: "क्लब ऑफ़ रोम की रिपोर्ट पृथ्वी के संसाधन चुक जाने की चेतावनी देती है" },
  { y: 1983, k: 'gr', short: "ग्रीन्स", text: "पश्चिम जर्मनी के ग्रीन्स बुंडेस्टाग में पहुँचे (5.6%, 27 सीटें)" },
  { y: 1989, k: 'tc', short: "वेब", text: "टिम बर्नर्स-ली ने CERN में वर्ल्ड वाइड वेब का प्रस्ताव रखा" },
  { y: 1990, k: 'us', short: "मॉस्को में मैकडॉनल्ड्स", text: "मॉस्को में मैकडॉनल्ड्स खुला" },
  { y: 1991, k: 'tc', short: 'GSM', text: "पहली GSM मोबाइल कॉल, फ़िनलैंड में" },
  { y: 1992, k: 'us', short: "यूरो डिज़्नी", text: "यूरो डिज़्नी पेरिस के बाहर खुला" },
  { y: 1995, k: 'tc', short: 'WTO', text: "विश्व व्यापार संगठन ने GATT का स्थान लिया" },
  { y: 1997, k: 'gr', short: "क्योटो", text: "ग्रीनहाउस गैसों पर क्योटो प्रोटोकॉल" },
  { y: 1999, k: 'gr', short: "मीयो", text: "फ़्रांसीसी किसानों ने मीयो में एक मैकडॉनल्ड्स को तोड़ दिया" },
  { y: 2007, k: 'tc', short: 'smartphone', text: "स्मार्टफ़ोन: हर जेब में इंटरनेट" },
  { y: 2015, k: 'gr', short: "पेरिस", text: "पेरिस जलवायु समझौता" },
];
export const techAt = y => { let e = null; for (const v of TECH_EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const GREENS = { y: 1983, share: 5.6, seats: 27, government: 1998 };

// ---------- 9.14 births: the baby boom and after (total fertility rate, children per woman) ----------
// UN World Population Prospects 2024, via Our World in Data (rounded to two places). Replacement is about 2.1.
export const TFR = {
  fr: [[1950, 2.97], [1955, 2.70], [1960, 2.74], [1964, 2.88], [1970, 2.48], [1975, 1.94], [1980, 1.95], [1985, 1.82], [1990, 1.78], [1995, 1.72], [2000, 1.88], [2005, 1.92], [2010, 2.02], [2015, 1.93], [2020, 1.79], [2023, 1.64]],
  it: [[1950, 2.52], [1955, 2.34], [1960, 2.38], [1964, 2.66], [1970, 2.40], [1975, 2.18], [1980, 1.65], [1985, 1.42], [1990, 1.33], [1995, 1.19], [2000, 1.25], [2005, 1.33], [2010, 1.44], [2015, 1.34], [2020, 1.24], [2023, 1.20]],
  de: [[1950, 2.19], [1955, 2.16], [1960, 2.38], [1964, 2.53], [1970, 2.02], [1975, 1.48], [1980, 1.56], [1985, 1.38], [1990, 1.46], [1995, 1.26], [2000, 1.39], [2005, 1.34], [2010, 1.40], [2015, 1.50], [2020, 1.53], [2023, 1.44]],
};
export const tfrAt = (k, y) => interp(TFR[k], y);
export const REPLACE = 2.1;
export const ROMANIA = { y0: 1966, tfr0: 1.87, tfr1: 3.59, decree: ymd(1966, 10, 1) };   // Decree 770 bans abortion; the rate nearly doubles in 1967
export const BIRTHS = { y0: 1950, y1: 2023 };
export const birthYear = yearClock(BIRTHS.y0, BIRTHS.y1, 0.03, 0.84, 0.92);
export const ARTS = [
  { k: "दृश्य कलाएँ", items: "घनवाद (पिकासो, ब्राक, 1907 से), भविष्यवाद (1909), दादावाद (ज़्यूरिख़, 1916), अतियथार्थवाद (1924), अमूर्त अभिव्यक्तिवाद, पॉप आर्ट" },
  { k: 'architecture', items: "बाउहाउस (वाइमर, 1919), आधुनिकतावाद (ले कॉर्बूज़िए), उत्तर-आधुनिकतावाद" },
  { k: 'music', items: "स्ट्राविंस्की की द राइट ऑफ़ स्प्रिंग (पेरिस, 1913), शोएनबर्ग की बारह-स्वर पद्धति, रिचर्ड श्ट्राउस" },
  { k: 'writers', items: "काफ़्का, जॉयस (यूलिसिस, 1922), वुल्फ़, रेमार्क (पश्चिमी मोर्चे पर सब शांत, 1929), सार्त्र" },
];
export const VATICAN2 = { a: ymd(1962, 10, 11), b: ymd(1965, 12, 8) };
export const JP2 = { elected: ymd(1978, 10, 16), poland: 1979 };

// ---------- 9.15 the unit on one strip, 1914–2025 ----------
// k: cw the Cold War and the division (blue), eu integration and the new Europe (red), so society and culture (dark)
export const TIME = { from: 1910, to: 2030, step: 10 };
export const timeYear = yearClock(TIME.from, TIME.to, 0.03, 0.86, 0.92);
export const EVENTS = [
  { y: 1917, k: 'cw', short: "क्रांति", text: "रूस में बोल्शेविक सत्ता में आते हैं" },
  { y: 1945, k: 'cw', short: "याल्टा", text: "याल्टा; यूरोप वहीं बँटा जहाँ सेनाएँ मिलीं" },
  { y: 1948, k: 'eu', short: "मार्शल", text: "मार्शल योजना आरंभ" },
  { y: 1949, k: 'cw', short: 'NATO', text: "नाटो; दो जर्मन राज्य" },
  { y: 1949, k: 'so', short: "द्वितीय लिंग", text: "बोवुआर की द सेकंड सेक्स" },
  { y: 1956, k: 'cw', short: "हंगरी", text: "हंगरी का विद्रोह कुचला गया" },
  { y: 1957, k: 'eu', short: "रोम", text: "रोम की संधि" },
  { y: 1961, k: 'cw', short: "दीवार", text: "बर्लिन की दीवार" },
  { y: 1962, k: 'so', short: "वेटिकन द्वितीय", text: "द्वितीय वेटिकन परिषद आरंभ" },
  { y: 1962, k: 'eu', short: "अल्जीरिया", text: "अल्जीरिया स्वतंत्र" },
  { y: 1968, k: 'so', short: '1968', text: "पेरिस में मई 1968; प्राग वसंत" },
  { y: 1973, k: 'eu', short: "तेल संकट", text: "तेल संकट ने तेज़ी का दौर समाप्त किया" },
  { y: 1979, k: 'so', short: "थैचर", text: "थैचर, ब्रिटेन की पहली महिला प्रधानमंत्री" },
  { y: 1989, k: 'cw', short: '1989', text: "पूर्वी यूरोप में साम्यवादी शासन समाप्त" },
  { y: 1991, k: 'cw', short: "USSR का अंत", text: "सोवियत संघ का विघटन; यूगोस्लाविया के युद्ध" },
  { y: 1993, k: 'eu', short: "मास्त्रिख्त", text: "यूरोपीय संघ" },
  { y: 2004, k: 'eu', short: "विस्तार", text: "दस नए सदस्य, आठ पहले साम्यवादी" },
  { y: 2015, k: 'so', short: "शरण", text: "दस लाख से अधिक शरणार्थी" },
  { y: 2020, k: 'eu', short: "ब्रेक्ज़िट", text: "ब्रिटेन ने यूरोपीय संघ छोड़ा" },
  { y: 2022, k: 'cw', short: "यूक्रेन", text: "रूस का यूक्रेन पर आक्रमण" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const SPANS = [
  { a: 1914, b: 1918, k: 'ink', name: "प्रथम विश्वयुद्ध" }, { a: 1939, b: 1945, k: 'ink', name: "द्वितीय विश्वयुद्ध" },
  { a: 1947, b: 1991, k: 'cw', name: "शीत युद्ध" }, { a: 1950, b: 1973, k: 'so', name: "तेज़ी का दौर" }, { a: 1993, b: 2025, k: 'eu', name: "यूरोपीय संघ" },
];
export const UKRAINE = { crimea: 2014, invasion: ymd(2022, 2, 24) };
