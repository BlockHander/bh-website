// Regions of the United States: every number and place the pages, figure, readouts and plates use. Pure functions of the
// clock. C3 indicators taught (not shown to students): D2.Geo.2.3-5 (places and regions), D2.Geo.3.3-5 (where
// resources and people are), D2.Geo.4.3-5 and 5.3-5 (how land and climate shape a region), D2.Civ.1.3-5 (a state's
// government). The five regions are National Geographic Education's grouping; schools use several, so a few border
// states (Delaware, Maryland, West Virginia) are placed differently elsewhere. Sources: USGS (rivers and mountains),
// EIA (Texas the top crude-oil state, Wyoming the top coal state since 1988), USDA NASS (Iowa a leading corn state,
// Washington the top apple state), NOAA Fisheries (Maine lobster). Capitals and largest cities: the US Census Bureau.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, u) => { const v = clamp01((u - a) / (b - a)); return v * v * (3 - 2 * v); };

export const RUN = 20;
export const STILL = 9;
export const U = c => frac(c / RUN);

// ---------- the five regions (and the 50 states) ----------
export const REGIONS = [
  { key: 'west', name: "पश्चिम", states: ['WA', 'OR', 'CA', 'NV', 'ID', 'MT', 'WY', 'UT', 'CO', 'AK', 'HI'] },
  { key: 'southwest', name: "दक्षिण-पश्चिम", states: ['AZ', 'NM', 'TX', 'OK'] },
  { key: 'midwest', name: "मध्य-पश्चिम", states: ['ND', 'SD', 'NE', 'KS', 'MN', 'IA', 'MO', 'WI', 'IL', 'MI', 'IN', 'OH'] },
  { key: 'southeast', name: "दक्षिण-पूर्व", states: ['AR', 'LA', 'MS', 'AL', 'TN', 'KY', 'WV', 'VA', 'NC', 'SC', 'GA', 'FL'] },
  { key: 'northeast', name: "उत्तर-पूर्व", states: ['PA', 'NY', 'NJ', 'DE', 'MD', 'CT', 'RI', 'MA', 'VT', 'NH', 'ME'] },
];
export const STATES = REGIONS.reduce((n, r) => n + r.states.length, 0);   // 50
export const regionOf = st => REGIONS.findIndex(r => r.states.includes(st));
export const regionAt = c => Math.floor(U(c) * REGIONS.length);
export const NAMES = { WA: "वॉशिंगटन", OR: "ओरेगन", CA: "कैलिफ़ोर्निया", NV: "नेवादा", ID: "आइडाहो", MT: "मोंटाना", WY: "वायोमिंग", UT: "यूटा", CO: "Colorado", AK: "अलास्का", HI: "हवाई",
  AZ: "एरिज़ोना", NM: "न्यू मेक्सिको", TX: "टेक्सस", OK: "ओक्लाहोमा", ND: "नॉर्थ डकोटा", SD: "साउथ डकोटा", NE: "नेब्रास्का", KS: "कैन्सस", MN: "मिनेसोटा", IA: "आयोवा", MO: "मिसौरी",
  WI: "विस्कॉन्सिन", IL: "इलिनॉय", MI: "मिशिगन", IN: "इंडियाना", OH: "ओहायो", AR: "आर्कन्सा", LA: "लुइज़ियाना", MS: "मिसिसिपी", AL: "अलबामा", TN: "टेनेसी", KY: "केंटकी",
  WV: "वेस्ट वर्जीनिया", VA: "वर्जीनिया", NC: "नॉर्थ कैरोलाइना", SC: "साउथ कैरोलाइना", GA: "जॉर्जिया", FL: "फ़्लोरिडा", PA: "पेंसिल्वेनिया", NY: "न्यूयॉर्क", NJ: "न्यू जर्सी", DE: "डेलावेयर",
  MD: "मैरीलैंड", CT: "कनेक्टिकट", RI: "रोड आइलैंड", MA: "मैसाचुसेट्स", VT: "वरमॉन्ट", NH: "न्यू हैम्पशायर", ME: "मेन" };

// ---------- 2.1 landforms: mountain ranges as ridges along their spines [lon, lat], for the figure (schematic) ----------
export const RANGES = [
  { name: "रॉकी पर्वत", spine: [[-105.8, 32.5], [-105.6, 37], [-106.5, 40], [-109.5, 43.5], [-113, 47], [-114.5, 49]], w: 2.4, h: 1 },
  { name: "सिएरा नेवादा और कैस्केड", spine: [[-118.2, 35.5], [-120, 38.5], [-121.5, 41.5], [-121.8, 45], [-121.3, 49]], w: 0.9, h: 0.8 },
  { name: "एपलाचियन पर्वत", spine: [[-86, 33.8], [-83.5, 35.6], [-80.5, 37.6], [-78, 39.8], [-75.5, 41.6], [-73.2, 43.2], [-71.2, 44.5], [-69.5, 45.6]], w: 1.2, h: 0.45 },
];
const segDist = (p, a, b) => { const k = Math.cos(p[1] * Math.PI / 180), ax = (b[0] - a[0]) * k, ay = b[1] - a[1], px = (p[0] - a[0]) * k, py = p[1] - a[1], t = clamp01((px * ax + py * ay) / (ax * ax + ay * ay)); return Math.hypot(px - t * ax, py - t * ay); };
// a tile's height, 0 (plains) to 1 (the high Rockies)
export function elev(lon, lat) {
  let e = 0;
  for (const r of RANGES) { let d = Infinity; for (let i = 1; i < r.spine.length; i++) d = Math.min(d, segDist([lon, lat], r.spine[i - 1], r.spine[i])); e = Math.max(e, r.h * Math.exp(-((d / r.w) ** 2))); }
  return e;
}
// the Mississippi, from Lake Itasca (Minnesota) to the Gulf of Mexico
export const MISSISSIPPI = [[-95.21, 47.24], [-94.2, 46.4], [-93.27, 44.98], [-91.8, 44.1], [-91.2, 43.0], [-90.6, 41.5], [-91.1, 40.4], [-90.2, 38.63], [-89.4, 37.0], [-90.05, 35.15], [-91.1, 33.6], [-90.88, 32.35], [-91.19, 30.45], [-90.07, 29.95], [-89.25, 29.15]];
export const flow = c => smooth(0.05, 0.7, U(c)) * (1 - smooth(0.9, 0.99, U(c)));   // how much of the river is drawn
export const LAKES = [["ऊर्ध्व", -87.5, 47.7], ["मिशिगन", -87.1, 43.9], ["ह्यूरन", -82.3, 44.9], ["एरी", -81.2, 42.2], ["ओंटारियो", -77.9, 43.6]];

// ---------- 2.3 natural resources: [what, kind, region key, lon, lat, state] ----------
export const RESOURCES = [
  ['Oil', 'nonrenewable', 'southwest', -101.5, 31.8, 'TX'],
  ['Coal', 'nonrenewable', 'west', -105.5, 44.0, 'WY'],
  ['Corn', 'renewable', 'midwest', -93.5, 42.0, 'IA'],
  ['Apples', 'renewable', 'west', -120.5, 47.3, 'WA'],
  ['Forests', 'renewable', 'west', -122.5, 44.0, 'OR'],
  ["मछली और झींगा-मछली (लॉबस्टर)", 'renewable', 'northeast', -68.8, 44.6, 'ME'],
];
export const RENEW = RESOURCES.filter(r => r[1] === 'renewable').length;
export const pump = c => Math.sin(TAU * 4 * U(c));          // the oil pump nods four times a run
export const sway = c => Math.sin(TAU * 2 * U(c));

// ---------- 2.4 states and capitals: [state, capital, lon, lat, largest city, lon, lat] ----------
export const CAPITALS = [
  ['NY', "ऑलबनी", -73.76, 42.65, "न्यूयॉर्क शहर", -74.01, 40.71],
  ['CA', "सैक्रामेंटो", -121.49, 38.58, "लॉस एंजिल्स", -118.24, 34.05],
  ['TX', "ऑस्टिन", -97.74, 30.27, "ह्यूस्टन", -95.37, 29.76],
  ['FL', "टैलाहासी", -84.28, 30.44, "जैक्सनविल", -81.66, 30.33],
  ['IL', "स्प्रिंगफ़ील्ड", -89.65, 39.8, "शिकागो", -87.63, 41.88],
  ['OH', "कोलंबस", -83.0, 39.96, "कोलंबस", -83.0, 39.96],
];
export const capAt = c => Math.floor(U(c) * CAPITALS.length);
