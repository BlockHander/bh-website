// Medieval Europe and Japan (World History 6–7, chapter 11): every date, place and number the pages, plates, readouts
// and figure use, and the clock of each scene. Pure functions of the clock (seconds); every loop closes on its scene's
// run. Regions are rules on a map tile's country and [lon, lat]: a schematic of who ruled where, not a survey.
// Sources (Britannica unless noted): Charlemagne (king of the Franks from 768, crowned emperor by Pope Leo III on
// Christmas Day 800, died 814); the Treaty of Verdun (843) splitting the empire among his three grandsons; the First
// Crusade (called by Pope Urban II at Clermont, 1095; Jerusalem taken in 1099; Saladin retook it in 1187); Magna Carta
// (sealed by King John at Runnymede, 1215); the Black Death (reached Sicily at Messina in October 1347, swept Europe
// to 1351, killing perhaps a third to a half of its people); Japan (Buddhism arrives from the Korean kingdom of Paekche
// in the mid-500s, 538 or 552; Prince Shotoku, 574–622, and his Seventeen-Article Constitution, 604, by tradition: some historians think the surviving text is later; Heian-kyo, now
// Kyoto, the capital from 794; Nara the capital from 710; The Tale of Genji by Murasaki Shikibu, early 1000s; Minamoto Yoritomo's shogunate at
// Kamakura from 1185, named shogun 1192; the Mongol invasions of 1274 and 1281). About three-quarters of Japan is
// mountainous (Britannica).
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const stepOf = (steps, u) => { let s = steps[0][1]; for (const [a, t] of steps) if (u >= a) s = t; return s; };
export const dist = (t, lon, lat) => Math.hypot((t.lon - lon) * Math.cos(t.lat * Math.PI / 180), t.lat - lat);

// ---------- 11.1 Charlemagne's empire, and its split at Verdun ----------
export const CHARLES = { king: 768, crowned: 800, died: 814, verdun: 843 };
// the empire at Charlemagne's death (schematic): the Franks' lands, northern Italy and the Spanish March
export const inEmpire = t => ['France', "बेल्जियम", "नीदरलैंड", "लक्ज़मबर्ग", "स्विट्ज़रलैंड"].includes(t.country)
  || (t.country === 'Germany' && t.lon < 12.5) || (t.country === 'Austria' && t.lon < 14) || (t.country === 'Czechia' && t.lon < 13)
  || (t.country === 'Italy' && t.lat > 41.6) || (t.country === 'Spain' && t.lon > 0.4 && t.lat > 41) || (t.country === 'Slovenia');
// the three kingdoms of 843: 0 West Francia, 1 Middle Francia (with Italy), 2 East Francia
export const third = t => t.country === 'Italy' || (t.country === 'France' && t.lon > 8.4) ? 1 : t.lon < 4.8 ? 0 : t.lon < 7.8 && t.lat > 43 ? 1 : t.lon < 6.5 ? 1 : 2;
export const VERDUN = [["पश्चिमी फ़्रांसिया", "चार्ल्स द बाल्ड", 'red'], ["मध्य फ़्रांसिया", "लोथेयर", 'dark'], ["पूर्वी फ़्रांसिया", "लुई द जर्मन", 'blue']];
export const SEED = [6.08, 50.78];   // Aachen, Charlemagne's capital
export const EMP = { run: 20, from: 760, to: 860 };
export const empU = c => frac(c / EMP.run);
export const empYear = c => EMP.from + (EMP.to - EMP.from) * clamp01((empU(c) - 0.04) / 0.76);
// a tile's height: the empire spreads out from Aachen between 768 and 800; everything sinks at the run's end
export const empOn = (t, c) => { const y = empYear(c), d0 = CHARLES.king + (CHARLES.crowned - CHARLES.king) * Math.min(dist(t, ...SEED) / 9, 1); return smooth(d0 - 4, d0 + 4, y) * (1 - smooth(0.93, 0.99, empU(c))); };
export const split = c => smooth(CHARLES.verdun - 3, CHARLES.verdun + 3, empYear(c));
export const EMP_EVENTS = [[768, "शार्लमेन फ़्रैंक लोगों का राजा बनता है"], [800, "रोम में पोप लियो तृतीय द्वारा सम्राट का ताज पहनाया गया"], [814, "शार्लमेन की मृत्यु"], [843, "वरदुन की संधि साम्राज्य को तीन भागों में बाँटती है"]];
export const empEvent = c => { const y = empYear(c); let e = null; for (const x of EMP_EVENTS) if (x[0] <= y) e = x; return e; };

// ---------- 11.2, 11.7 the feudal pyramid: who owed what to whom ----------
export const RANKS = [
  { key: 'king', eu: 'king', euWhat: "सिद्धांत में सारी भूमि का मालिक; सामंतों को जागीरें देता था", jp: "सम्राट और शोगुन", jpWhat: "सम्राट राज करता था; शोगुन, सबसे बड़ा सेनापति, शासन चलाता था" },
  { key: 'lords', eu: "सामंत (कुलीन और बिशप)", euWhat: "जागीरें रखते थे; राजा को सैनिक और सलाह देने के ऋणी थे", jp: 'daimyo', jpWhat: "बड़े ज़मींदार; शोगुन को सैनिक देने के लिए बाध्य" },
  { key: 'knights', eu: 'knights', euWhat: "घुड़सवार योद्धा; ज़मीन के बदले अपने स्वामी की ओर से लड़ते थे", jp: 'samurai', jpWhat: "योद्धा, जिन्होंने अपने स्वामी की सेवा की शपथ ली थी" },
  { key: 'peasants', eu: "किसान और भूदास", euWhat: "ज़मीन जोतते थे; अपने स्वामी को श्रम और फ़सल देने के लिए बाध्य", jp: "किसान, कारीगर और व्यापारी", jpWhat: "खेती करते और सामान बनाते थे; स्वामी को चावल देते थे" },
];
export const FEUD = { run: 12 };
export const feudU = c => frac(c / FEUD.run);
// land (fiefs) passes down the pyramid in the first half of the run; service and loyalty go back up in the second
export const landDown = c => smooth(0.05, 0.45, feudU(c));
export const serviceUp = c => smooth(0.5, 0.9, feudU(c));
export const FEUD_STEPS = [[0, "ज़मीन नीचे दी जाती है: हर सामंत के लिए एक जागीर"], [0.48, "निष्ठा, सैनिक और फ़सल ऊपर लौटती हैं"]];
export const feudStep = c => stepOf(FEUD_STEPS, feudU(c));

// ---------- 11.3 the manor: a year of the three-field system ----------
export const MANOR = { run: 24, years: 3 };
export const FIELDS = ["गेहूँ या राई, जो शरद ऋतु में बोई जाती है", "जई, मटर या सेम, जो वसंत में बोई जाती है", "परती: विश्राम करती हुई"];
export const manorU = c => frac(c / MANOR.run);
export const manorYear = c => Math.min(MANOR.years - 1, Math.floor(manorU(c) * MANOR.years));
// which crop each of the three fields carries in a year: the roles turn by one each year, so each field rests every third year
export const fieldRole = (field, year) => (field + year) % 3;
export const seasonU = c => frac(manorU(c) * MANOR.years);
export const growth = c => smooth(0.08, 0.6, seasonU(c)) * (1 - smooth(0.78, 0.9, seasonU(c)));
export const TITHE = 0.1;   // a tenth of the harvest owed to the Church

// ---------- 11.4 the First Crusade ----------
export const CRUSADE = { called: 1095, jerusalem: 1099, saladin: 1187, run: 16,
  route: [[3.08, 45.78], [6, 48], [11, 48.5], [16.4, 48.2], [21, 45.5], [26, 42.5], [28.98, 41.01], [30.5, 39.8], [33, 37.5], [36.16, 36.2], [35.5, 34], [35.21, 31.77]] };
export const PL = { clermont: [3.08, 45.78], constantinople: [28.98, 41.01], antioch: [36.16, 36.2], jerusalem: [35.21, 31.77], rome: [12.5, 41.9], aachen: [6.08, 50.78],
  runnymede: [-0.56, 51.44], messina: [15.55, 38.19], kyoto: [135.77, 35.01], kamakura: [139.55, 35.32], nara: [135.8, 34.69], paekche: [127.0, 36.5] };
export const crusU = c => frac(c / CRUSADE.run);
export const crusYear = c => CRUSADE.called + (CRUSADE.jerusalem + 0.6 - CRUSADE.called) * clamp01((crusU(c) - 0.04) / 0.8);
export const crusAlong = c => smooth(0.04, 0.84, crusU(c)) * (1 - smooth(0.93, 0.99, crusU(c)));

// ---------- 11.5 Magna Carta and the Black Death ----------
export const MAGNA = 1215;
export const PLAGUE = { from: 1346.5, to: 1352, run: 22, share: [1 / 3, 1 / 2],
  // where it came ashore, and when (years, as decimals): the spread runs about 7 degrees a year from each (schematic)
  seeds: [[15.55, 38.19, 1347.8], [5.37, 43.3, 1348.0], [-2.45, 50.6, 1348.5], [5.32, 60.39, 1349.4]], speed: 7 };
export const plagueU = c => frac(c / PLAGUE.run);
export const plagueYear = c => PLAGUE.from + (PLAGUE.to - PLAGUE.from) * clamp01((plagueU(c) - 0.04) / 0.78);
export const arrival = t => Math.min(...PLAGUE.seeds.map(([lo, la, y]) => y + dist(t, lo, la) / PLAGUE.speed));
export const plagueOn = (a, c) => smooth(a - 0.15, a + 0.15, plagueYear(c)) * (1 - smooth(0.93, 0.99, plagueU(c)));

// ---------- 11.6, 11.7 Japan ----------
export const JAPAN = { buddhism: 552, shotoku: [574, 622], constitution: 604, heian: 794, genji: 1000, kamakura: 1185, shogun: 1192, mongols: [1274, 1281], mountains: 0.75 };
export const JP = { run: 20, from: 500, to: 1300 };
export const jpU = c => frac(c / JP.run);
export const jpYear = c => JP.from + (JP.to - JP.from) * clamp01((jpU(c) - 0.04) / 0.8);
export const JP_EVENTS = [[552, "बौद्ध धर्म कोरिया से आता है (कुछ अभिलेखों के अनुसार 538)"], [604, "परंपरा के अनुसार, राजकुमार शोतोकु का सत्रह-अनुच्छेदों वाला संविधान"], [794, "राजधानी हेयान-क्यो (क्योटो) चली जाती है"],
  [1000, "लगभग इसी समय मुरासाकी शिकिबु 'द टेल ऑफ़ गेंजी' लिखती हैं"], [1185, "मिनामोतो योरितोमो की सरकार कामाकुरा में"], [1192, "योरितोमो को शोगुन घोषित किया जाता है"], [1274, "पहला मंगोल आक्रमण विफल रहता है"]];
export const jpEvent = c => { const y = jpYear(c); let e = null; for (const x of JP_EVENTS) if (x[0] <= y) e = x; return e; };
// the capital the figure lights: Nara, then Heian-kyo, then Kamakura
export const capital = c => { const y = jpYear(c); return y < 794 ? 'nara' : y < 1185 ? 'kyoto' : 'kamakura'; };
// Buddhism's crossing from Korea: drawn over the years 540–600
export const crossing = c => smooth(540, 600, jpYear(c)) * (1 - smooth(0.93, 0.99, jpU(c)));
