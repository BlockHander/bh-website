// Cold War and decolonization, c. 1900–present: every date, number and name the pages, plates, readouts and questions
// use, and the clock of each scene. Pure functions; every loop closes on its scene's run (30 s each). Dates are from
// Britannica and the UN unless noted; where historians disagree (death tolls, refugees, famine) the range is kept and
// the pages say "estimates vary". Countries are Natural Earth's names, as world/geo.js tags its tiles.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
// a date as a fractional year: ymd(1947, 8, 15) → 1947.62; dateOf turns one back into a date for the readouts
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

export const UNIT = { from: 1900, share: '8–10%' };

// ---------- the cover and 8.5: independence, state by state ----------
// from: who ruled it in 1945; how: 'neg' won by negotiation (often after mass protest), 'arm' by armed struggle.
// state: the state it became (Sudan and South Sudan are one state until 2011; Somaliland joined Somalia five days
// after its own independence; East Pakistan became Bangladesh in 1971). part: a test on [lon, lat] where a country's
// tiles split (Malaya 1957, Sabah and Sarawak 1963; Aden and the south of Yemen 1967).
export const RULER = { uk: "ब्रिटेन", fr: "फ़्रांस", nl: "नीदरलैंड्स", pt: "पुर्तगाल", be: "बेल्जियम", it: "इटली (पूर्व उपनिवेश)", es: "स्पेन", us: "संयुक्त राज्य", jp: "जापान (1945 तक)", au: "ऑस्ट्रेलिया", za: "दक्षिण अफ्रीका" };
const I = (c, y, from, how = 'neg', o = {}) => ({ c, y, from, how, state: o.state || c, ...o });
export const INDEP = [
  I("फ़िलीपींस", 1946, 'us'), I("जॉर्डन", 1946, 'uk'), I("सीरिया", 1946, 'fr'), I("लेबनान", 1943, 'fr'),
  I('India', 1947, 'uk'), I('Pakistan', 1947, 'uk'), I('Bangladesh', 1947, 'uk', 'neg', { state: 'Pakistan', note: "पूर्वी पाकिस्तान के रूप में; 1971 से बांग्लादेश" }),
  I('Myanmar', 1948, 'uk'), I('Sri Lanka', 1948, 'uk'), I("इज़राइल", 1948, 'uk'), I('North Korea', 1948, 'jp'), I('South Korea', 1948, 'jp'),
  I("इंडोनेशिया", 1949, 'nl', 'arm'), I("लीबिया", 1951, 'it'), I('Cambodia', 1953, 'fr'), I('Laos', 1953, 'fr'), I('Vietnam', 1954, 'fr', 'arm'),
  I("सूडान", 1956, 'uk'), I("दक्षिण सूडान", 1956, 'uk', 'neg', { state: "सूडान", note: "सूडान का हिस्सा; 2011 से दक्षिण सूडान" }), I("मोरक्को", 1956, 'fr'), I("ट्यूनीशिया", 1956, 'fr'),
  I('Ghana', 1957, 'uk'), I("मलेशिया", 1957, 'uk', 'neg', { label: "मलाया", part: ([lo]) => lo < 106 }), I("मलेशिया", 1963, 'uk', 'neg', { label: "सबा और सरावाक", part: ([lo]) => lo >= 106 }),
  I("गिनी", 1958, 'fr'),
  ...["कैमरून", "टोगो", "मेडागास्कर", "बेनिन", "नाइजर", "बुर्किना फ़ासो", "कोत द'इवोआर", "चाड", "मध्य अफ्रीकी गणराज्य", "कांगो", "गैबॉन", "सेनेगल", "माली", "मॉरीतानिया"].map(c => I(c, 1960, 'fr')),
  I("लोकतांत्रिक गणराज्य कांगो", 1960, 'be'), I("सोमालिया", 1960, 'it'), I("सोमालीलैंड", 1960, 'uk', 'neg', { state: "सोमालिया", note: "1 जुलाई 1960 को सोमालिया में मिल गया" }), I('Nigeria', 1960, 'uk'), I("साइप्रस", 1960, 'uk'),
  I("सिएरा लियोन", 1961, 'uk'), I("तंज़ानिया", 1961, 'uk', 'neg', { note: "तांगानिका के रूप में; 1964 में ज़ांज़ीबार के साथ जुड़ा" }), I("कुवैत", 1961, 'uk'),
  I("अल्जीरिया", 1962, 'fr', 'arm'), I("युगांडा", 1962, 'uk'), I("रवांडा", 1962, 'be'), I("बुरुंडी", 1962, 'be'),
  I("केन्या", 1963, 'uk'), I("मलावी", 1964, 'uk'), I("ज़ाम्बिया", 1964, 'uk'), I("गाम्बिया", 1965, 'uk'),
  I("बोत्सवाना", 1966, 'uk'), I("लेसोथो", 1966, 'uk'), I("गुयाना", 1966, 'uk'),
  I("यमन", 1967, 'uk', 'arm', { label: "दक्षिण यमन (अदन)", part: ([lo]) => lo >= 45.5 }),
  I("भूमध्यरेखीय गिनी", 1968, 'es'), I('eSwatini', 1968, 'uk'), I("क़तर", 1971, 'uk'), I("संयुक्त अरब अमीरात", 1971, 'uk'),
  I('Guinea-Bissau', 1974, 'pt', 'arm'), I("अंगोला", 1975, 'pt', 'arm'), I("मोज़ाम्बिक", 1975, 'pt', 'arm'), I("साओ तोमे और प्रिंसिपे", 1975, 'pt'),
  I("पापुआ न्यू गिनी", 1975, 'au'), I("सूरीनाम", 1975, 'nl'), I("जिबूती", 1977, 'fr'), I("सोलोमन द्वीप", 1978, 'uk'),
  I("ज़िम्बाब्वे", 1980, 'uk', 'arm', { note: "श्वेत अल्पसंख्यक रोडेशिया ने 1965 में खुद को स्वतंत्र घोषित किया" }), I("नामीबिया", 1990, 'za', 'arm'),
].filter(e => e.y >= 1945);
// still ruled from outside at the end of the run: Western Sahara (Spain left in 1976; Morocco holds most of it, its
// status disputed) and New Caledonia (France)
export const UNFREE = [{ c: 'W. Sahara', from: 'es', left: 1976 }, { c: "न्यू कैलेडोनिया", from: 'fr', left: Infinity }];
export const indepOf = (c, ll) => INDEP.find(e => e.c === c && (!e.part || e.part(ll)));
// states (not tiles) independent since 1945 by year y, among those in `list` (the world map leaves out the smallest)
export const newStates = (y, list = INDEP) => new Set(list.filter(e => e.y <= y + 1e-6).map(e => e.state)).size;
export const COVER = { y0: 1945, y1: 1990 };
export const coverYear = yearClock(COVER.y0, COVER.y1, 0.04, 0.82, 0.9);
// the cover readout's notes, by year
export const MILESTONES = [
  [1945, "51 सदस्यों के साथ संयुक्त राष्ट्र की स्थापना"], [1947, "भारत और पाकिस्तान स्वतंत्र"], [1949, "इंडोनेशिया को डचों से स्वतंत्रता मिली"],
  [1954, "दिएन बिएन फू में फ़्रांस की हार"], [1957, "घाना, उप-सहारा अफ्रीका में पहला"], [1960, "“अफ्रीका वर्ष”: 17 अफ्रीकी राज्य"],
  [1962, "अल्जीरिया ने फ़्रांस के विरुद्ध युद्ध जीता"], [1964, "मलावी और ज़ाम्बिया"], [1966, "बोत्सवाना और लेसोथो"], [1968, "eSwatini, इक्वेटोरियल गिनी"],
  [1971, "ब्रिटेन खाड़ी क्षेत्र छोड़ता है"], [1975, "पुर्तगाल का साम्राज्य समाप्त: अंगोला, मोज़ाम्बिक"], [1980, "ज़िम्बाब्वे"], [1990, "नामीबिया, अफ्रीका का अंतिम उपनिवेश"],
];

// ---------- 8.1 the empires in 1945, and their sea lanes ----------
export const EMPIRE = { run: RUN, laps: 2 };   // each ship sails its lane twice a run
// the lanes, [lon, lat] through the sea (London–Suez–Bombay–Singapore; Marseille–Algiers; Marseille–Dakar)
export const LANES = [
  { key: 'india', pal: 'red', name: "लंदन से बंबई और सिंगापुर, स्वेज़ के रास्ते", pts: [[-1, 50.6], [-6, 48.5], [-10.5, 43.5], [-10, 38], [-6.5, 35.9], [0, 37], [8, 37.6], [14.5, 35.6], [24, 33.6], [32.3, 31.6], [33.2, 28], [36.5, 23], [40.5, 16.5], [43.5, 12.4], [48, 12.2], [56, 14], [65, 17], [72.6, 18.8], [74, 11], [77.5, 6.5], [81, 5.5], [92, 6], [97.5, 6.5], [100.5, 3.4], [103.8, 1.2]] },
  { key: 'algiers', pal: 'blue', name: "मार्सेय से अल्जीयर्स", pts: [[5.4, 43.1], [5, 41], [4, 38.6], [3.1, 37]] },
  { key: 'dakar', pal: 'blue', name: "मार्सेय से दकार", pts: [[5.4, 43.1], [3, 40.5], [-1, 37.4], [-5.8, 35.9], [-10, 34.5], [-13.5, 28.8], [-17.5, 21.5], [-17.8, 14.7]] },
];
export const WW2 = { indianArmy: 2.5, ukLoan: 3.75, unFounding: 51, charter: 1945 };   // Indian Army: about 2.5 million (largest volunteer army); US loan to Britain, 1946: $3.75 billion

// ---------- 8.2 the blocs, year by year (the alliances; communist states; the Non-Aligned founders) ----------
// side: w the United States and its allies, e the Soviet Union, its allies and other communist states, n non-aligned.
// Each step applies from its year (a later step wins); part splits a country's tiles (East and West Germany, North
// and South Vietnam). The non-aligned founders are the 25 states at Belgrade, 1961 (Cuba, also a founder, is drawn
// with the communist side).
export const SOVIET = ['Russia', "यूक्रेन", "बेलारूस", "कज़ाख़स्तान", "उज़्बेकिस्तान", "तुर्कमेनिस्तान", "किर्गिज़स्तान", "ताजिकिस्तान", "जॉर्जिया", "आर्मीनिया", "अज़रबैजान", "एस्टोनिया", "लातविया", "लिथुआनिया"];
const eastG = ([lo, la]) => lo >= 11.2 && la >= 50.3, westG = ll => !eastG(ll), northV = ([, la]) => la >= 17, southV = ll => !northV(ll);
export const BLOC = [
  { y: 1945, side: 'e', c: SOVIET, why: "सोवियत संघ" }, { y: 1945, side: 'e', c: ['Mongolia'], why: "1924 से साम्यवादी" },
  { y: 1946, side: 'e', c: ["अल्बानिया", "बुल्गारिया"], why: "साम्यवादी शासन" }, { y: 1947, side: 'e', c: ["पोलैंड", "रोमानिया"], why: "साम्यवादी शासन" },
  { y: 1948, side: 'e', c: ["स्लोवाकिया"], why: "चेकोस्लोवाकिया: साम्यवादी तख़्तापलट, फ़रवरी 1948" }, { y: 1949, side: 'e', c: ["हंगरी"], why: "साम्यवादी शासन" },
  { y: 1949, side: 'e', c: ["जर्मनी"], part: eastG, why: "पूर्वी जर्मनी, अक्टूबर 1949" },
  { y: 1948, side: 'e', c: ['North Korea'], why: 'North Korea' }, { y: 1949, side: 'e', c: ['China'], why: "जनवादी गणराज्य, 1 अक्टूबर 1949" },
  { y: 1954, side: 'e', c: ['Vietnam'], part: northV, why: "उत्तरी वियतनाम (जेनेवा, 1954)" }, { y: 1961, side: 'e', c: ["क्यूबा"], why: "कास्त्रो क्रांति को समाजवादी घोषित करते हैं" },
  { y: 1949, side: 'w', c: ['USA', "कनाडा", 'United Kingdom', "फ़्रांस", "बेल्जियम", "नीदरलैंड", "डेनमार्क", "नॉर्वे", "आइसलैंड", "इटली", "पुर्तगाल"], why: "नाटो, 1949" },
  { y: 1951, side: 'w', c: ["ऑस्ट्रेलिया", "न्यूज़ीलैंड"], why: "ANZUS, 1951" }, { y: 1951, side: 'w', c: ["जापान", "फ़िलीपींस"], why: "अमेरिका के साथ सुरक्षा संधियाँ, 1951" },
  { y: 1952, side: 'w', c: ["यूनान", "तुर्की"], why: "नाटो, 1952" }, { y: 1953, side: 'w', c: ['South Korea'], why: "अमेरिका के साथ रक्षा संधि, 1953" },
  { y: 1954, side: 'w', c: ["थाईलैंड", 'Pakistan', 'Bangladesh'], why: "SEATO, 1954" }, { y: 1954, side: 'w', c: ['Taiwan'], why: "अमेरिका के साथ रक्षा संधि, 1954" },
  { y: 1955, side: 'w', c: ["जर्मनी"], part: westG, why: "पश्चिमी जर्मनी नाटो में शामिल, 1955" }, { y: 1955, side: 'w', c: ['Iran', "इराक़"], why: "बग़दाद संधि (CENTO), 1955" },
  { y: 1955, side: 'w', c: ['Vietnam'], part: southV, why: "दक्षिणी वियतनाम, अमेरिका द्वारा समर्थित" },
  { y: 1961, side: 'n', c: ["अफ़ग़ानिस्तान", "अल्जीरिया", 'Myanmar', 'Cambodia', 'Sri Lanka', "लोकतांत्रिक गणराज्य कांगो", "इथियोपिया", 'Ghana', "गिनी", 'India', "इंडोनेशिया", "इराक़", "माली", "मोरक्को", "नेपाल", "सऊदी अरब", "सोमालिया", "सोमालीलैंड", "सूडान", "दक्षिण सूडान", "ट्यूनीशिया", "मिस्र", "यमन", "सर्बिया", "क्रोएशिया", "बोस्निया और हर्ज़े.", "मोंटेनेग्रो"], why: "गुटनिरपेक्ष आंदोलन के संस्थापकों में से एक, बेलग्रेड 1961" },
  { y: 1975, side: 'e', c: ['Vietnam', 'Laos', 'Cambodia'], why: "साम्यवादी विजय, 1975" }, { y: 1975, side: 'e', c: ["अंगोला", "मोज़ाम्बिक"], why: "मार्क्सवादी सरकारें, सोवियत और क्यूबाई सहायता" },
  { y: 1977, side: 'e', c: ["इथियोपिया"], why: "डर्ग सोवियत संघ की ओर मुड़ता है" }, { y: 1978, side: 'e', c: ["अफ़ग़ानिस्तान"], why: "साम्यवादी तख़्तापलट, 1978; सोवियत आक्रमण, 1979" },
  { y: 1979, side: 'n', c: ['Iran', 'Pakistan', 'Bangladesh'], why: "CENTO छोड़ता है, गुटनिरपेक्षों में शामिल" }, { y: 1979, side: 'e', c: ["निकारागुआ"], why: "सैंडिनिस्ता सत्ता में आते हैं" },
  { y: 1982, side: 'w', c: ["स्पेन"], why: "नाटो, 1982" },
];
export const NAM = { founders: 25, today: 120, bandung: 1955, belgrade: 1961, bandungStates: 29 };
// proxy wars and crises, pinned from their start (Britannica). lon, lat: where the pin stands
export const PROXY = [
  { name: "बर्लिन एयरलिफ़्ट", a: 1948, b: 1949, lon: 13.4, lat: 52.5 }, { name: "कोरियाई युद्ध", a: 1950, b: 1953, lon: 127.5, lat: 38.3 },
  { name: "वियतनाम युद्ध", a: 1955, b: 1975, lon: 106.5, lat: 15.5 }, { name: "कांगो संकट", a: 1960, b: 1965, lon: 24, lat: -2 },
  { name: "क्यूबा मिसाइल संकट", a: 1962, b: 1962, lon: -79.5, lat: 22 }, { name: "अंगोला का गृह युद्ध", a: 1975, b: 2002, lon: 17.5, lat: -12.5 },
  { name: "अफ़ग़ानिस्तान में सोवियत युद्ध", a: 1979, b: 1989, lon: 67, lat: 34 }, { name: "कॉन्ट्रा युद्ध, निकारागुआ", a: 1981, b: 1990, lon: -85.5, lat: 12.8 },
];
export const BLOCS = { y0: 1945, y1: 1990 };
export const blocYear = yearClock(BLOCS.y0, BLOCS.y1, 0.04, 0.82, 0.9);
export const blocNote = y => latest(BLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "युद्धकालीन गठबंधन टूट जाता है");

// ---------- 8.3 the arms race: nuclear warheads, thousands (Kristensen and Norris, Bulletin of the Atomic
// Scientists, rounded; every figure is an estimate). The US stockpile peaked at about 31,000 in 1967; the Soviet one at
// about 40,000 in 1986. ----------
export const WARHEADS = {
  us: [[1945, 0.002], [1950, 0.3], [1955, 2.4], [1960, 18.6], [1965, 31.1], [1967, 31.3], [1970, 26.0], [1975, 27.5], [1980, 24.1], [1985, 23.4], [1990, 21.4]],
  su: [[1945, 0], [1949, 0.001], [1950, 0.005], [1955, 0.2], [1960, 1.6], [1965, 6.1], [1970, 11.6], [1975, 19.1], [1980, 30.1], [1985, 39.2], [1986, 40.2], [1990, 37.0]],
};
export const PEAK = { us: [1967, 31.3], su: [1986, 40.2] };
export const interp = (t, y) => { if (y <= t[0][0]) return t[0][1]; for (let i = 1; i < t.length; i++) if (y <= t[i][0]) { const [a, p] = t[i - 1], [b, q] = t[i]; return p + (q - p) * (y - a) / (b - a); } return t[t.length - 1][1]; };
// the arms-control treaties, marked on the graph
export const TREATIES = [[1963, "सीमित परीक्षण प्रतिबंध", "परीक्षण प्रतिबंध"], [1968, 'Non-Proliferation', 'NPT'], [1972, "SALT I", "SALT I"], [1987, 'INF', 'INF'], [1991, "START I", "START I"]];   // [year, name, short label]
export const FIRSTS = [[1945, "अमेरिकी बम (हिरोशिमा, नागासाकी)"], [1949, "पहला सोवियत बम"], [1952, "पहला अमेरिकी हाइड्रोजन बम"], [1957, "स्पुतनिक"], [1962, "क्यूबा मिसाइल संकट"], [1969, "चंद्रमा पर उतरना"], [1983, "सामरिक रक्षा पहल"]];
export const ARMS = { y0: 1945, y1: 1990, per: 2 };   // the stacks: one missile per 2,000 warheads
export const armsYear = yearClock(ARMS.y0, ARMS.y1, 0.04, 0.84, 0.92);

// ---------- 8.4 communism in Asia, 1934–1976: the Long March, the civil war, then Korea and Indochina ----------
// The regions and their dates are approximate: a schematic of control, not a survey. side r communist, b their
// opponents (the Nationalists; South Korea; South Vietnam), d Japan's empire. Each region's tiles change from its seed
// outward between d0 and d1.
export const CHINA = { y0: 1934, y1: 1976 };
export const chinaYear = yearClock(CHINA.y0, CHINA.y1, 0.03, 0.84, 0.92);
const inChina = t => t.country === 'China';
export const CIVIL = [   // the communist advance (first match wins)
  { name: "तिब्बत", d0: ymd(1950, 10), d1: ymd(1951, 10), seed: [97.2, 31.1], where: t => inChina(t) && t.lon < 98.6 && t.lat < 36 && t.lat > 27.5 },
  { name: "शानशी का अड्डा (येनान)", d0: ymd(1935, 10), d1: ymd(1937, 1), seed: [108.6, 36.8], where: t => inChina(t) && Math.hypot(t.lon - 108.6, t.lat - 36.8) < 2.6 },
  { name: "मंचूरिया", d0: ymd(1946, 3), d1: ymd(1948, 11), seed: [126.6, 45.8], where: t => inChina(t) && t.lat >= 40.8 && t.lon >= 118 },
  { name: "उत्तरी चीन", d0: ymd(1945, 9), d1: ymd(1949, 2), seed: [108.6, 36.8], where: t => inChina(t) && t.lat >= 33.6 && t.lon >= 105 },
  { name: "यांग्त्से घाटी (नानजिंग, शंघाई)", d0: ymd(1949, 1), d1: ymd(1949, 8), seed: [117.5, 33.6], where: t => inChina(t) && t.lat >= 25.5 && t.lon >= 107 },
  { name: "उत्तर-पश्चिम और शिनजियांग", d0: ymd(1949, 8), d1: ymd(1949, 12), seed: [103.8, 36.1], where: t => inChina(t) && t.lat >= 33.6 },
  { name: "दक्षिण (क्वांगचो, हाइनान)", d0: ymd(1949, 8), d1: ymd(1950, 5), seed: [114, 25.5], where: t => inChina(t) && t.lon >= 107 },
  { name: "दक्षिण-पश्चिम (छोंगछिंग, छंगतू)", d0: ymd(1949, 11), d1: ymd(1950, 3), seed: [106.5, 29.6], where: inChina },
];
export const ASIA_REDS = [   // the other communist states on the map
  { name: 'Mongolia', y: 1924, where: t => t.country === 'Mongolia' },
  { name: 'North Korea', y: ymd(1948, 9, 9), where: t => t.country === 'North Korea' },
  { name: "उत्तरी वियतनाम", y: ymd(1954, 7, 21), where: t => t.country === 'Vietnam' && t.lat >= 17 },
  { name: 'Cambodia', y: ymd(1975, 4, 17), where: t => t.country === 'Cambodia' },
  { name: "दक्षिण वियतनाम", y: ymd(1975, 4, 30), where: t => t.country === 'Vietnam' && t.lat < 17 },
  { name: 'Laos', y: ymd(1975, 12, 2), where: t => t.country === 'Laos' },
];
export const ASIA_BLUES = [   // anti-communist governments: [from, until]
  { name: "ताइवान पर राष्ट्रवादी", a: ymd(1945, 10, 25), b: Infinity, where: t => t.country === 'Taiwan' },
  { name: 'South Korea', a: ymd(1948, 8, 15), b: Infinity, where: t => t.country === 'South Korea' },
  { name: "दक्षिण वियतनाम", a: ymd(1954, 7, 21), b: ymd(1975, 4, 30), where: t => t.country === 'Vietnam' && t.lat < 17 },
];
export const JAPAN = [   // Japan's empire: [from, until] (the surrender, 15 August 1945)
  { name: "ताइवान (1895 से)", a: 1900, b: ymd(1945, 8, 15), where: t => t.country === 'Taiwan' },
  { name: "कोरिया (1910 से)", a: 1910, b: ymd(1945, 8, 15), where: t => t.country === 'North Korea' || t.country === 'South Korea' },
  { name: "मंचूरिया (मंचुकुओ, 1932 से)", a: 1932, b: ymd(1945, 8, 15), where: t => inChina(t) && t.lat >= 40.8 && t.lon >= 118 },
  { name: "पूर्वी चीन (1937 से)", a: ymd(1937, 7, 7), b: ymd(1945, 8, 15), seed: [116.4, 39.9], spread: 1.3, where: t => inChina(t) && t.lon >= 110.5 && t.lat > 22 && t.lat < 40.8 },
  { name: "दक्षिण-पूर्व एशिया (1941–1942)", a: ymd(1941, 12, 8), b: ymd(1945, 8, 15), seed: [106, 15], spread: 0.45, where: t => ['Vietnam', 'Laos', 'Cambodia', "मलेशिया", "सिंगापुर", "इंडोनेशिया", "फ़िलीपींस", 'Myanmar', "ब्रुनेई", 'Timor-Leste'].includes(t.country) },
];
// the Long March, October 1934 – October 1935 (Ruijin, the Xiang River, Zunyi, the Jinsha, Luding Bridge, the
// grasslands, Wuqi); about 86,000 set out and fewer than 10,000 arrived (estimates vary)
export const MARCH = { a: ymd(1934, 10, 16), b: ymd(1935, 10, 19), out: 86000, pts: [[116.0, 25.9], [114.3, 25.4], [111.6, 25.5], [110.9, 25.7], [109.3, 26.4], [107.6, 26.9], [106.9, 27.7], [105.8, 28.1], [104.2, 26.6], [102.6, 26.1], [102.2, 29.9], [102.7, 30.9], [102.4, 32.0], [102.6, 33.3], [103.9, 34.1], [106.0, 35.6], [108.2, 36.9]] };
export const marchU = y => smooth(MARCH.a, MARCH.b, y);
export const CHINA_PINS = [
  { name: "येनान", y: ymd(1937, 1), lon: 109.5, lat: 36.6 }, { name: "बीजिंग", y: ymd(1949, 10, 1), lon: 116.4, lat: 39.9 },
  { name: 'Taipei', y: ymd(1949, 12, 7), lon: 121.5, lat: 25.0 }, { name: "प्योंगयांग", y: ymd(1948, 9, 9), lon: 125.8, lat: 39.0 },
  { name: "दीन बिएन फू", y: ymd(1954, 5, 7), lon: 103.0, lat: 21.4 }, { name: 'Saigon', y: ymd(1975, 4, 30), lon: 106.7, lat: 10.8 },
];
export const CHINA_NOTES = [
  [CHINA.y0, "साम्यवादी जियांग्शी में घिर जाते हैं"], [MARCH.a, "लॉन्ग मार्च शुरू होता है"], [MARCH.b, "मार्च करने वाले शानशी पहुँचते हैं"],
  [ymd(1937, 7, 7), "जापान का चीन पर आक्रमण; गृह युद्ध में युद्धविराम"], [ymd(1941, 12, 8), "जापान दक्षिण-पूर्व एशिया पर कब्ज़ा करता है"], [ymd(1945, 8, 15), "जापान आत्मसमर्पण करता है; गृह युद्ध फिर शुरू"],
  [ymd(1948, 11), "साम्यवादी मंचूरिया पर कब्ज़ा करते हैं"], [ymd(1949, 10, 1), "माओ जनवादी गणराज्य की घोषणा करते हैं"], [ymd(1949, 12, 7), "राष्ट्रवादी ताइवान चले जाते हैं"],
  [ymd(1950, 6, 25), "कोरियाई युद्ध (1950–1953)"], [ymd(1951, 10), "ल्हासा में जन मुक्ति सेना"], [ymd(1954, 5, 7), "दिएन बिएन फू: फ़्रांस इंडोचीन छोड़ता है"],
  [1958, "महान अग्रगामी छलाँग (1958–1962)"], [1966, "सांस्कृतिक क्रांति (1966–1976)"], [ymd(1975, 4, 30), "सैगॉन का पतन; लाओस और कंबोडिया साम्यवादी"],
];
export const LEAP = { deaths: [15, 45], from: 1958, to: 1962 };   // famine deaths, millions: estimates range from about 15 to 45

// ---------- 8.5 Africa's independence, and the UN's growth ----------
export const AFRICA = { y0: 1945, y1: 1992 };
export const afYear = yearClock(AFRICA.y0, AFRICA.y1, 0.03, 0.84, 0.92);
export const AF_OLD = ["मिस्र", "इथियोपिया", "इरीट्रिया", "लाइबेरिया", "दक्षिण अफ्रीका"];   // independent before 1945 (Eritrea: federated with Ethiopia, 1952)
export const AF_ISLANDS = [["मॉरीशस", 1968], ["केप वर्डे", 1975], ["कोमोरोस", 1975], ["सेशेल्स", 1976]];   // states the map's tiles are too coarse to draw
export const AF_LANDS = new Set(["अल्जीरिया", "ट्यूनीशिया", "मोरक्को", "लीबिया", "मिस्र", 'W. Sahara', "मॉरीतानिया", "माली", "नाइजर", "चाड", "सूडान", "दक्षिण सूडान", "इरीट्रिया", "सेनेगल", "बुर्किना फ़ासो", "इथियोपिया", "गाम्बिया", 'Nigeria', "कैमरून", 'Guinea-Bissau', "गिनी", "जिबूती", "बेनिन", "सोमालिया", 'Ghana', "टोगो", "सोमालीलैंड", "कोत द'इवोआर", "मध्य अफ्रीकी गणराज्य", "सिएरा लियोन", "लाइबेरिया", "केन्या", "लोकतांत्रिक गणराज्य कांगो", "युगांडा", "कांगो", "भूमध्यरेखीय गिनी", "गैबॉन", "साओ तोमे और प्रिंसिपे", "रवांडा", "तंज़ानिया", "बुरुंडी", "अंगोला", "ज़ाम्बिया", "मलावी", "मोज़ाम्बिक", "मेडागास्कर", "ज़िम्बाब्वे", "नामीबिया", "बोत्सवाना", "दक्षिण अफ्रीका", 'eSwatini', "लेसोथो"]);
export const AF = INDEP.filter(e => AF_LANDS.has(e.c));
// African states independent by y: the four already independent in 1945 (Egypt, Ethiopia, Liberia, South Africa),
// the mainland and Madagascar, and the island states
export const afStates = y => 4 + new Set(AF.filter(e => e.y <= y + 1e-6).map(e => e.state)).size + AF_ISLANDS.filter(([, a]) => a <= y + 1e-6).length;
export const AF_TODAY = 54;   // with Eritrea (1993) and South Sudan (2011)
export const YEAR_OF_AFRICA = AF.filter(e => e.y === 1960 && e.state === e.c).length;   // 17
export const afNow = y => { const e = AF.filter(x => x.y <= y + 1e-6 && x.state === x.c); return e.length ? e[e.length - 1] : null; };
// UN member states (UN, “Growth in United Nations membership”), every five years
export const UN = [[1945, 51], [1950, 60], [1955, 76], [1960, 99], [1965, 117], [1970, 127], [1975, 144], [1980, 154], [1985, 159], [1990, 159]];
export const unAt = y => latest(UN, y, UN[0][1]);
export const ALGERIA = { from: 1954, to: 1962, deaths: "सैकड़ों हज़ार (अल्जीरिया की सरकार के अनुसार 1.5 मिलियन)", pieds: "लगभग 900,000" };   // pieds-noirs who left for France, 1962 (estimates vary)

// ---------- 8.6 partition, 1947: two states and the refugees between them ----------
export const PART = { y0: ymd(1947, 3), y1: ymd(1948, 3), line: ymd(1947, 8, 17), pk: ymd(1947, 8, 14), in: ymd(1947, 8, 15), displaced: [10, 20], mid: 15, dead: [0.2, 2] };   // millions; the Radcliffe line published 17 August
export const partYear = yearClock(PART.y0, PART.y1, 0.04, 0.84, 0.92);
// the refugee streams: red Muslims going to Pakistan, blue Hindus and Sikhs going to India ([lon, lat], start → end)
export const STREAMS = [
  { key: 'w-pk', pal: 'red', name: "मुसलमान पश्चिमी पाकिस्तान की ओर", pts: [[77.2, 28.6], [76.0, 30.3], [74.9, 31.6], [74.3, 31.5], [73.1, 31.4]] },
  { key: 'w-in', pal: 'blue', name: "हिंदू और सिख भारत की ओर", pts: [[73.0, 33.6], [73.6, 32.4], [74.3, 31.6], [74.9, 31.6], [76.4, 30.4]] },
  { key: 'e-pk', pal: 'red', name: "मुसलमान पूर्वी पाकिस्तान की ओर", pts: [[88.4, 22.6], [88.9, 23.2], [89.6, 23.6], [90.4, 23.8]] },
  { key: 'e-in', pal: 'blue', name: "हिंदू पश्चिम बंगाल की ओर", pts: [[91.0, 24.6], [90.2, 24.4], [89.2, 23.6], [88.5, 22.9]] },
];
export const PART_NOTES = [
  [PART.y0, "माउंटबेटन अंतिम वायसराय के रूप में पहुँचते हैं"], [ymd(1947, 6, 3), "विभाजन योजना की घोषणा"], [PART.pk, "पाकिस्तान स्वतंत्र"],
  [PART.in, "भारत स्वतंत्र"], [PART.line, "रैडक्लिफ़ रेखा प्रकाशित; पलायन शुरू"], [ymd(1947, 10, 22), "कश्मीर को लेकर युद्ध (जनवरी 1949 तक)"],
  [ymd(1948, 1, 30), "दिल्ली में गांधी जी की हत्या"],
];
export const flowU = y => smooth(PART.line, PART.line + 0.12, y) * (1 - smooth(ymd(1947, 12), ymd(1948, 2), y));
export const NAKBA = { y: 1948, refugees: [700, 750] };   // thousands of Palestinians who fled or were expelled (estimates)

// ---------- 8.7 the Salt March, 12 March – 6 April 1930 (Sabarmati Ashram to Dandi, about 385 km, 78 marchers set
// out with Gandhi; tens of thousands joined along the way; more than 60,000 were jailed in the campaign that followed) ----------
export const SALT = { start: ymd(1930, 3, 12), arrive: ymd(1930, 4, 5), salt: ymd(1930, 4, 6), km: 385, marchers: 78, jailed: 60000,
  pts: [[72.58, 23.06], [72.78, 22.74], [72.95, 22.50], [72.82, 22.22], [72.75, 22.02], [72.97, 21.66], [72.80, 21.25], [72.92, 20.97], [72.80, 20.89]] };   // by Nadiad, Anand, Jambusar, Ankleshwar, Surat, Navsari
export const saltDay = c => SALT.start + (SALT.salt + 2 / 365 - SALT.start) * arc(frac(c / RUN), 0.04, 0.82, 0.92);
export const saltU = y => smooth(SALT.start, SALT.arrive, y);
export const RESIST = [
  { who: "मोहनदास गांधी", where: 'India', how: "सत्याग्रह: अहिंसक सविनय अवज्ञा", when: "नमक सत्याग्रह 1930; भारत छोड़ो 1942" },
  { who: "मार्टिन लूथर किंग जूनियर", where: "संयुक्त राज्य", how: "अहिंसक बहिष्कार, मार्च और धरने", when: "मोंटगोमरी 1955–1956; वाशिंगटन 1963" },
  { who: "नेल्सन मंडेला", where: "दक्षिण अफ्रीका", how: "अहिंसक अवज्ञा, फिर तोड़फोड़ (1961 से)", when: "1962–1990 तक जेल में; 1994 में राष्ट्रपति" },
];
export const MANDELA = { jailed: 1962, freed: ymd(1990, 2, 11), years: 27, president: 1994, sharpeville: ymd(1960, 3, 21), killed: 69, apartheid: 1948 };

// ---------- 8.8 the end of the Cold War: communist rule ends, 1989–1991 ----------
export const END = { y0: 1985, y1: ymd(1992, 6), soviet: ymd(1991, 12, 26) };
export const endYear = yearClock(END.y0, END.y1, 0.04, 0.84, 0.92);
// when each left communist rule or the Soviet Union (the republics: independence declared after the August coup,
// except Lithuania, March 1990, and Georgia, April 1991; Albania: the Democratic Party's election win, March 1992)
export const LEFT = [
  { c: ["पोलैंड"], y: ymd(1989, 6, 4), what: "पोलैंड: सॉलिडैरिटी स्वतंत्र सीटों पर छा जाती है" }, { c: ["हंगरी"], y: ymd(1989, 10, 23), what: "हंगरी गणराज्य घोषित करता है" },
  { c: ["जर्मनी"], part: eastG, y: ymd(1989, 11, 9), what: "पूर्वी जर्मनी: बर्लिन की दीवार खुलती है" }, { c: ["बुल्गारिया"], y: ymd(1989, 11, 10), what: "बुल्गारिया: ज़िवकोव का पदच्युत होना" },
  { c: ["स्लोवाकिया"], y: ymd(1989, 11, 17), what: "चेकोस्लोवाकिया: मखमली क्रांति" }, { c: ["रोमानिया"], y: ymd(1989, 12, 22), what: "रोमानिया: चाउशेस्कू का तख़्तापलट" },
  { c: ['Mongolia'], y: ymd(1990, 3, 9), what: "मंगोलिया: पोलित ब्यूरो इस्तीफ़ा देता है" }, { c: ["लिथुआनिया"], y: ymd(1990, 3, 11), what: "लिथुआनिया स्वतंत्रता की घोषणा करता है" },
  { c: ["जॉर्जिया"], y: ymd(1991, 4, 9), what: "जॉर्जिया स्वतंत्रता की घोषणा करता है" }, { c: ["एस्टोनिया", "लातविया"], y: ymd(1991, 8, 20), what: "विफल तख़्तापलट के बाद: एस्तोनिया और लातविया" },
  { c: ["यूक्रेन"], y: ymd(1991, 8, 24), what: "यूक्रेन स्वतंत्रता की घोषणा करता है" }, { c: ["बेलारूस"], y: ymd(1991, 8, 25), what: "बेलारूस स्वतंत्रता की घोषणा करता है" },
  { c: ["अज़रबैजान", "उज़्बेकिस्तान", "किर्गिज़स्तान"], y: ymd(1991, 8, 30), what: "अज़रबैजान, उज़्बेकिस्तान, किर्गिज़स्तान" }, { c: ["ताजिकिस्तान"], y: ymd(1991, 9, 9), what: "ताजिकिस्तान स्वतंत्रता की घोषणा करता है" },
  { c: ["आर्मीनिया"], y: ymd(1991, 9, 21), what: "आर्मेनिया स्वतंत्रता की घोषणा करता है" }, { c: ["तुर्कमेनिस्तान"], y: ymd(1991, 10, 27), what: "तुर्कमेनिस्तान स्वतंत्रता की घोषणा करता है" },
  { c: ["कज़ाख़स्तान"], y: ymd(1991, 12, 16), what: "कज़ाख़स्तान स्वतंत्रता की घोषणा करता है" }, { c: ["अल्बानिया"], y: ymd(1992, 3, 22), what: "अल्बानिया: साम्यवादी चुनाव हारते हैं" },
];
export const STILL = ['China', 'North Korea', 'Vietnam', 'Laos', "क्यूबा"];   // communist rule went on
export const END_PINS = [
  { name: "ग्दान्स्क: सॉलिडैरिटी", y: ymd(1980, 8, 31), lon: 18.6, lat: 54.4 }, { name: "काबुल: सोवियत सैनिक लौटते हैं", y: ymd(1989, 2, 15), lon: 69.2, lat: 34.5 },
  { name: "थ्येनआनमन चौक", y: ymd(1989, 6, 4), lon: 116.4, lat: 39.9, pal: 'blue' }, { name: "बर्लिन की दीवार खुलती है", y: ymd(1989, 11, 9), lon: 13.4, lat: 52.5 },
  { name: "मॉस्को: अगस्त का तख़्तापलट विफल", y: ymd(1991, 8, 21), lon: 37.6, lat: 55.75 },
];
export const END_NOTES = [
  [END.y0, "गोर्बाचेव सोवियत नेता बनते हैं (मार्च)"], [ymd(1986, 4, 26), "चेरनोबिल"], [ymd(1987, 12, 8), "INF संधि"], [ymd(1989, 2, 15), "अंतिम सोवियत सैनिक अफ़ग़ानिस्तान छोड़ते हैं"],
  ...LEFT.map(l => [l.y, l.what]).slice(0, 6), [ymd(1990, 10, 3), "जर्मनी का एकीकरण"], ...LEFT.map(l => [l.y, l.what]).slice(6),
  [END.soviet, "सोवियत संघ भंग"],
].sort((a, b) => a[0] - b[0]);
export const SUCCESSORS = 15;

// ---------- 8.9 the unit on one strip: decolonization above, the Cold War below ----------
// k: dc decolonization and new states (red), rs resistance (dark), cw the Cold War and communism (blue)
export const TIME = { from: 1910, to: 2000, step: 10 };
export const timeYear = yearClock(TIME.from, TIME.to, 0.03, 0.86, 0.92);
export const EVENTS = [
  { y: 1917, k: 'cw', short: "रूसी क्रांति", text: "रूस में बोल्शेविक सत्ता में आते हैं" },
  { y: 1930, k: 'rs', short: "नमक यात्रा", text: "गांधी जी का नमक सत्याग्रह (दांडी मार्च)" },
  { y: 1934, k: 'cw', short: "लॉन्ग मार्च", text: "लॉन्ग मार्च (1934–1935)" },
  { y: 1947, k: 'dc', short: 'India', text: "भारत और पाकिस्तान स्वतंत्र; विभाजन" },
  { y: 1948, k: 'rs', short: "रंगभेद", text: "दक्षिण अफ्रीका की नेशनल पार्टी रंगभेद शुरू करती है" },
  { y: 1949, k: 'cw', short: "PRC, नाटो", text: "जनवादी गणराज्य चीन; नाटो" },
  { y: 1950, k: 'cw', short: "कोरिया", text: "कोरियाई युद्ध (1950–1953)" },
  { y: 1955, k: 'dc', short: "बांडुंग", text: "बांडुंग सम्मेलन" },
  { y: 1957, k: 'dc', short: 'Ghana', text: "घाना स्वतंत्र" },
  { y: 1960, k: 'dc', short: "अफ्रीका वर्ष", text: "17 अफ्रीकी राज्य स्वतंत्र" },
  { y: 1962, k: 'cw', short: "मिसाइल संकट", text: "क्यूबा मिसाइल संकट" },
  { y: 1962, k: 'dc', short: "अल्जीरिया", text: "अल्जीरिया स्वतंत्र" },
  { y: 1968, k: 'rs', short: "विरोध-प्रदर्शन", text: "पेरिस से प्राग और मेक्सिको सिटी तक विरोध-प्रदर्शन" },
  { y: 1975, k: 'dc', short: "अंगोला", text: "पुर्तगाल का साम्राज्य समाप्त: अंगोला, मोज़ाम्बिक" },
  { y: 1975, k: 'cw', short: 'Saigon', text: "सैगॉन का पतन; साम्यवादी शासन में वियतनाम एकीकृत" },
  { y: 1979, k: 'cw', short: "अफ़ग़ानिस्तान", text: "अफ़ग़ानिस्तान पर सोवियत आक्रमण" },
  { y: 1989, k: 'cw', short: "दीवार", text: "बर्लिन की दीवार खुलती है" },
  { y: 1990, k: 'rs', short: "मंडेला", text: "27 वर्ष बाद मंडेला रिहा" },
  { y: 1991, k: 'cw', short: "USSR का अंत", text: "सोवियत संघ का विघटन" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const SPANS = [
  { a: 1914, b: 1918, k: 'ink', name: "प्रथम विश्वयुद्ध" }, { a: 1939, b: 1945, k: 'ink', name: "द्वितीय विश्वयुद्ध" },
  { a: 1947, b: 1991, k: 'cw', name: "शीत युद्ध" }, { a: 1945, b: 1975, k: 'dc', name: "स्वतंत्रता की महान लहर" },
];
