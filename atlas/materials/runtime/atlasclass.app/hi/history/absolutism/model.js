// Absolutism and constitutionalism, c. 1648–1815: every date, number and name the pages, plates, readouts and questions
// use, and the clock of each scene. Pure functions; every run is 30 s and every loop closes on it. Dates: Britannica
// throughout. Where historians' estimates differ (populations, the slave trade) the pages say "about" and name the source.
// The maps colour today's countries, so the historical states here are rules on a tile's country and position: a
// schematic of who held what, when, not a survey of the old borders.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
const span = (y0, y1) => c => y0 + (y1 - y0) * arc(frac(c / RUN));
const latest = (list, y) => { let e = null; for (const v of list) if (v.y <= y + 1e-6) e = v; return e; };
// a box in degrees: lon0, lon1, lat0, lat1
const bx = (t, a, b, c, d) => t.lon >= a && t.lon <= b && t.lat >= c && t.lat <= d;
const is = (t, ...cs) => cs.includes(t.country);

export const PERIOD = { from: 1648, to: 1815, examShare: '10–15%' };
export const RUN = 30;

// ---------- the cover: Europe's governments, 1610 → 1720. kind: abs an absolute monarchy (red), con a constitutional
// state or republic run by an assembly (blue), noble a monarchy the nobles' assembly ruled (dark) ----------
const BRANDENBURG = t => is(t, 'Germany', 'Poland') && bx(t, 11.2, 15.9, 51.6, 53.4);
const DUCAL = t => is(t, 'Poland', 'Russia', "लिथुआनिया") && bx(t, 19.5, 22.9, 53.4, 55.4);   // Ducal (East) Prussia
const CLEVES = t => t.country === 'Germany' && bx(t, 6.0, 8.0, 51.1, 51.9);
const POMERANIA = t => t.country === 'Poland' && bx(t, 14.9, 17.8, 53.4, 54.85);   // Farther Pomerania, Brandenburg's from 1648
const STETTIN = t => is(t, 'Germany', 'Poland') && bx(t, 13.3, 14.95, 53.2, 54.0);    // Swedish until 1720
const SILESIA = t => t.country === 'Poland' && bx(t, 14.8, 18.9, 49.9, 51.85);
const SMOLENSK = t => t.country === 'Russia' && bx(t, 30.7, 34.6, 53.2, 55.9);
const INGRIA = t => t.country === 'Russia' && t.lon >= 23 && t.lon < 33.5 && t.lat > 58.7;   // Swedish 1617–1721
const TRANSCARPATHIA = t => t.country === 'Ukraine' && t.lon < 24.5 && t.lat < 48.6;   // Hungarian, not Polish
const PRUSSIA0 = t => BRANDENBURG(t) || DUCAL(t) || CLEVES(t);
const MUSCOVY = t => (t.country === 'Russia' && t.lon >= 23 && !SMOLENSK(t) && !INGRIA(t)) || (t.country === 'Ukraine' && t.lon >= 35.5 && t.lat >= 48);
const POLAND0 = t => (t.country === 'Poland' && t.lon >= 15 && !PRUSSIA0(t) && !POMERANIA(t) && !STETTIN(t) && !SILESIA(t)) || is(t, "लिथुआनिया", 'Belarus')
  || (t.country === 'Ukraine' && t.lat >= 47.9 && t.lon < 35.5 && !TRANSCARPATHIA(t)) || (t.country === 'Latvia' && (t.lat < 56.85 || t.lon > 26.2)) || SMOLENSK(t);
export const REGIMES = [
  { key: 'spain', kind: 'abs', y: 1610, name: 'Spain', text: "स्पेन के हैब्सबर्ग राजा, फ़िलिप तृतीय और फ़िलिप चतुर्थ", where: t => t.country === 'Spain' },
  { key: 'habsburg', kind: 'abs', y: 1620, name: "ऑस्ट्रियाई हैब्सबर्ग", text: "व्हाइट माउंटेन का युद्ध: हैब्सबर्ग बोहेमिया की सभाओं को कुचल देते हैं", where: t => is(t, "ऑस्ट्रिया", "चेकिया", "स्लोवेनिया", "स्लोवाकिया") || SILESIA(t) },
  { key: 'dutch', kind: 'con', y: 1648, name: "डच गणराज्य", text: "स्पेन डच गणराज्य को मान्यता देता है (मुंस्टर की शांति)", where: t => t.country === 'Netherlands' },
  { key: 'poland', kind: 'noble', y: 1652, name: "पोलैंड-लिथुआनिया", text: "पहला लिबरम वीटो: एक सामंत प्रतिनिधि सेइम को भंग कर देता है", where: POLAND0 },
  { key: 'prussia', kind: 'abs', y: 1653, name: "ब्रांडेनबर्ग-प्रशिया", text: "महान निर्वाचक अपनी सभाओं से स्थायी सेना के लिए कर जुटा लेता है", where: PRUSSIA0 },
  { key: 'denmark', kind: 'abs', y: 1660, name: "डेनमार्क-नॉर्वे", text: "फ़्रेडरिक तृतीय वंशानुगत निरंकुश राजा बन जाता है (शाही कानून, 1665)", where: t => is(t, "डेनमार्क", "नॉर्वे") },
  { key: 'france', kind: 'abs', y: 1661, name: 'France', text: "लुई चौदहवाँ अपना व्यक्तिगत शासन शुरू करता है", where: t => t.country === 'France' },
  { key: 'sweden', kind: 'abs', y: 1680, to: 1719, name: "स्वीडन", text: "रिक्सडाग चार्ल्स ग्यारहवें के निरंकुश शासन को स्वीकार करता है", where: t => is(t, "स्वीडन", 'Finland') },
  { key: 'russia', kind: 'abs', y: 1689, name: 'Russia', text: "पीटर प्रथम सत्ता सँभालता है", where: MUSCOVY },
  { key: 'england', kind: 'con', y: 1689, name: "इंग्लैंड (1707 से ग्रेट ब्रिटेन)", text: "अधिकार विधेयक: ताज संसद के अधीन", where: t => t.country === 'United Kingdom' },
];
export const SWEDEN_LIBERTY = 1719;   // the Age of Liberty: the Riksdag rules Sweden after Charles XII's death (1718)
export const GOV = { y0: 1610, y1: 1720 };
export const govYear = span(GOV.y0, GOV.y1);
export const regimeAt = y => latest(REGIMES, y);
// 3.1: challenges to the crowns, each pin rising in its year. kind: elite nobles and estates against a monarch (red),
// region a minority or regional identity against the dominant one (blue), treaty (dark)
export const CHALLENGES = [
  { key: 'prague', y: 1618, kind: 'region', name: "प्राग", lon: 14.42, lat: 50.09, text: "प्राग की खिड़की से फेंकने की घटना: बोहेमिया की प्रोटेस्टेंट सभाएँ हैब्सबर्गों की अवज्ञा करती हैं" },
  { key: 'rochelle', y: 1628, kind: 'elite', name: "ला रोशेल", lon: -1.15, lat: 46.16, text: "रिशलियू ह्यूगनॉट गढ़ पर कब्ज़ा कर लेता है" },
  { key: 'edinburgh', y: 1638, kind: 'region', name: "एडिनबरा", lon: -3.19, lat: 55.95, text: "स्कॉटलैंड की राष्ट्रीय प्रतिज्ञा-पत्र चार्ल्स प्रथम के चर्च की अवज्ञा करती है" },
  { key: 'barcelona', y: 1640, kind: 'elite', name: "बार्सिलोना", lon: 2.17, lat: 41.39, text: "कैटालानों का फ़िलिप चतुर्थ के विरुद्ध विद्रोह (1640–1652)" },
  { key: 'lisbon', y: 1640, kind: 'region', name: "लिस्बन", lon: -9.14, lat: 38.72, text: "पुर्तगाल स्पेनी ताज से अलग हो जाता है" },
  { key: 'dublin', y: 1641, kind: 'region', name: "डबलिन", lon: -6.26, lat: 53.35, text: "आयरलैंड का कैथोलिक विद्रोह" },
  { key: 'paris', y: 1648, kind: 'elite', name: "पेरिस", lon: 2.35, lat: 48.86, text: "फ़्रोंद: न्यायाधीश और सामंत संरक्षक शासन के विरुद्ध उठ खड़े होते हैं (1648–1653)" },
  { key: 'munster', y: 1648, kind: 'treaty', name: "मुंस्टर", lon: 7.63, lat: 51.96, text: "वेस्टफ़ालिया की शांति; डच स्वतंत्रता को मान्यता" },
  { key: 'warsaw', y: 1652, kind: 'elite', name: "वारसॉ", lon: 21.01, lat: 52.23, text: "पोलिश सेइम में पहला लिबरम वीटो" },
  { key: 'rennes', y: 1675, kind: 'region', name: "ब्रिटनी", lon: -2.8, lat: 48.1, text: "लुई चौदहवें के करों के विरुद्ध ब्रिटनी का स्टैम्प्ड पेपर विद्रोह" },
  { key: 'hungary', y: 1703, kind: 'elite', name: "हंगरी", lon: 21.0, lat: 47.9, text: "हंगरी के सामंत फ़्रांसिस द्वितीय राकोत्सी के नेतृत्व में उठ खड़े होते हैं (1703–1711)" },
];
export const challengeAt = y => latest(CHALLENGES, y);
export const WESTPHALIA = { y: 1648, war: [1618, 1648] };
export const RICHELIEU = { from: 1624, to: 1642 };
export const FRONDE = [1648, 1653];
export const HUS = 1415;

// ---------- 3.2 crown and Parliament, 1603 → 1721. tilt: −1 the crown has the upper hand, +1 Parliament. A schematic
// of who held power, not a measurement ----------
export const ENG = [
  { y: 1603, tilt: -0.5, short: "जेम्स प्रथम", text: "स्कॉटलैंड का जेम्स षष्ठम इंग्लैंड का जेम्स प्रथम बनता है और राजाओं के दैवी अधिकार का दावा करता है" },
  { y: 1625, tilt: -0.5, short: "चार्ल्स प्रथम", text: "चार्ल्स प्रथम राजा बनता है" },
  { y: 1628, tilt: -0.2, short: "अधिकार याचिका", text: "संसद की अधिकार याचिका: उसकी सहमति के बिना कोई कर नहीं, बिना कारण कोई कारावास नहीं" },
  { y: 1629, tilt: -0.85, short: "व्यक्तिगत शासन", text: "चार्ल्स प्रथम संसद भंग कर देता है और ग्यारह वर्ष उसके बिना शासन करता है" },
  { y: 1640, tilt: -0.2, short: "दीर्घ संसद", text: "स्कॉटों से युद्ध चार्ल्स को संसद बुलाने पर मजबूर करता है: दीर्घ संसद" },
  { y: 1642, tilt: 0, short: "गृहयुद्ध", text: "गृहयुद्ध: राजभक्त (कैवलियर) बनाम संसद-समर्थक (राउंडहेड)" },
  { y: 1645, tilt: 0.4, short: "नेज़बी", text: "संसद की न्यू मॉडल आर्मी नेज़बी में जीतती है" },
  { y: 1649, tilt: 0.85, short: "चार्ल्स को मृत्युदंड", text: "चार्ल्स प्रथम पर मुकदमा चलता है और उसका सिर कलम कर दिया जाता है (30 जनवरी); इंग्लैंड राष्ट्रमंडल (कॉमनवेल्थ) बन जाता है" },
  { y: 1653, tilt: 0.1, short: "संरक्षक शासन", text: "ऑलिवर क्रॉमवेल सेना के समर्थन से लॉर्ड प्रोटेक्टर के रूप में शासन करता है" },
  { y: 1660, tilt: -0.3, short: "राजतंत्र की पुनर्स्थापना", text: "पुनर्स्थापना: चार्ल्स द्वितीय राजा के रूप में लौटता है" },
  { y: 1679, tilt: -0.1, short: "बंदी प्रत्यक्षीकरण", text: "बंदी प्रत्यक्षीकरण अधिनियम: न्यायालय के सामने पेश किए बिना कोई कारावास नहीं" },
  { y: 1685, tilt: -0.6, short: "जेम्स द्वितीय", text: "कैथोलिक जेम्स द्वितीय राजा बनता है और स्थायी सेना खड़ी करता है" },
  { y: 1688, tilt: 0.3, short: "गौरवपूर्ण क्रांति", text: "गौरवपूर्ण क्रांति: जेम्स द्वितीय भाग जाता है; विलियम तृतीय और मैरी द्वितीय को शासन के लिए आमंत्रित किया जाता है" },
  { y: 1689, tilt: 0.7, short: "Bill of Rights", text: "अधिकार विधेयक: संसद के बिना कोई कर, कोई निलंबित कानून और शांतिकाल में कोई सेना नहीं" },
  { y: 1701, tilt: 0.8, short: "उत्तराधिकार अधिनियम", text: "उत्तराधिकार अधिनियम: संसद प्रोटेस्टेंट उत्तराधिकार तय करती है" },
  { y: 1707, tilt: 0.8, short: "यूनियन", text: "संघ अधिनियम इंग्लैंड और स्कॉटलैंड को ग्रेट ब्रिटेन के रूप में जोड़ देता है" },
  { y: 1721, tilt: 0.9, short: "वालपोल", text: "रॉबर्ट वालपोल सरकार का नेतृत्व करता है: पहला प्रधानमंत्री" },
];
export const CROWN = { y0: 1603, y1: 1721, gone: [1649, 1660], cromwell: [1653, 1658], personal: [1629, 1640], war: [1642, 1651] };
export const crownYear = span(CROWN.y0, CROWN.y1);
export const engAt = y => latest(ENG, y);
export const tiltAt = y => { let v = ENG[0].tilt; for (let i = 1; i < ENG.length; i++) v += (ENG[i].tilt - ENG[i - 1].tilt) * smooth(ENG[i].y - 0.5, ENG[i].y + 1, y); return v; };
export const STUART = { leviathan: 1651, twoTreatises: 1689, toleration: 1689, testAct: 1673, boe: 1694 };

// ---------- 3.3 farming and the putting-out system ----------
// the Norfolk four-course rotation: each field turns to the next crop each year, so nothing lies fallow
export const ROTATION = [
  { key: 'wheat', name: 'wheat', role: "रोटी के लिए अनाज, बाज़ार में बिकता है" },
  { key: 'turnips', name: 'turnips', role: "सर्दियों का चारा: पशुओं को सर्दी भर जीवित रखता है, और उनकी खाद" },
  { key: 'barley', name: 'barley', role: "शराब (एल) और चारे के लिए अनाज" },
  { key: 'clover', name: 'clover', role: "चराई और घास; इसकी जड़ें मिट्टी में नाइट्रोजन स्थिर करती हैं" },
];
export const FARMYEAR = RUN / ROTATION.length;   // one farming year a quarter-run: the four-year cycle closes on the run
export const farmYear = c => Math.floor(frac(c / RUN) * ROTATION.length);
export const cropOf = (field, c) => ROTATION[(field + farmYear(c)) % ROTATION.length];
export const growth = c => { const u = frac(c / FARMYEAR); return smooth(0.03, 0.4, u) * (1 - smooth(0.92, 0.99, u)); };
// England's population, millions (Wrigley, Davies, Oeppen and Schofield, English Population History, 1997; 1801 the census year)
export const ENGLAND_POP = [[1701, 5.21], [1751, 5.92], [1801, 8.67]];
export const AGRI = { tull: 1701, townshend: 1730, bakewell: 1760, potatoPrussia: 1756 };
export const FINANCE = { wisselbank: 1609, voc: 1602, boe: 1694, lloyds: 1688, bubbles: 1720 };
// the merchant's round: two a run, three cottages, then the market
export const PUT = { per: RUN / 2, cottages: 3 };
export const putU = c => frac(c / PUT.per);

// ---------- 3.4 the Atlantic economy: the triangle trade ----------
// people embarked from Africa in the transatlantic slave trade, and landed alive in the Americas (SlaveVoyages,
// Trans-Atlantic Slave Trade Database estimates, 1501–1866)
export const SLAVE_CENTURY = [['1501–1600', 277506], ['1601–1700', 1875631], ['1701–1800', 6494619], ['1801–1866', 3873580]];
export const EMBARKED = 12521336, LANDED = 10702656;
export const SLAVE_FLAG = [["पुर्तगाल और ब्राज़ील", 5848266], ["ब्रिटेन", 3259441], ['France', 1381404], ["स्पेन और उरुग्वे", 1061524], ["नीदरलैंड्स", 554336], ["संयुक्त राज्य", 305326], ["डेनमार्क और बाल्टिक", 111040]];
export const LEGS = [
  { key: 'out', name: "यूरोप से अफ़्रीका", cargo: "कपड़ा, बंदूकें, लोहा, ब्रांडी", pal: 'dark', pts: [[-3, 53.4], [-6, 48], [-12, 40], [-17, 28], [-18.5, 20], [-18, 14], [-14, 8], [-8, 4], [-1.2, 4.4], [2.1, 5.9]] },
  { key: 'middle', name: "मध्य मार्ग", cargo: "ग़ुलाम बनाए गए अफ़्रीकी", pal: 'red', pts: [[2.1, 5.9], [-5, 3], [-20, 5], [-40, 10], [-55, 13.5], [-65, 16.5], [-76.8, 17.6]] },
  { key: 'home', name: "अमेरिका से यूरोप", cargo: "चीनी, तंबाकू, कॉफ़ी, रम, कपास", pal: 'blue', pts: [[-76.8, 17.6], [-79.5, 23.5], [-78, 30], [-72, 36], [-55, 42], [-35, 47], [-15, 51], [-6, 51.8], [-3, 53.4]] },
];
export const BRAZIL_LEG = { key: 'south', name: "लुआंडा से बाहिया", cargo: "ग़ुलाम बनाए गए अफ़्रीकी", pts: [[13.2, -8.8], [5, -10], [-15, -13], [-30, -14], [-38.5, -13]] };
export const legAt = u => LEGS[Math.min(Math.floor(u * 3), 2)];
export const PLANTATIONS = t => is(t, "क्यूबा", "हैती", "डोमिनिकन गणराज्य", "जमैका", "प्यूर्टो रिको", "गुयाना", "सूरीनाम") || (t.country === 'Brazil' && t.lat > -25 && t.lon > -50) || (t.country === 'USA' && ['VA', 'MD', 'NC', 'SC', 'GA'].includes(t.state));
export const POWERS = ['United Kingdom', 'France', 'Spain', "पुर्तगाल", 'Netherlands'];
export const MERC = { navigation: 1651, colbert: [1665, 1683], eic: 1600, voc: 1602, frEic: 1664, asiento: 1713, coffeeLondon: 1652, calico: 1700 };

// ---------- 3.5 the Dutch Golden Age, 1595 → 1700 ----------
export const DUTCH = { utrecht: 1579, abjuration: 1581, voc: 1602, wic: 1621, wisselbank: 1609, truce: [1609, 1621], munster: 1648, rampjaar: 1672, mareLiberum: 1609, nightWatch: 1642, tulips: 1637, ethics: 1677, newAmsterdam: [1625, 1664], angloDutch: [[1652, 1654], [1665, 1667], [1672, 1674]], houtman: 1595 };
export const POSTS = [
  { key: 'ambon', y: 1605, name: "अंबोन", lon: 128.18, lat: -3.7, text: "VOC का पहला किला, पुर्तगालियों से छीना हुआ: लौंग" },
  { key: 'batavia', y: 1619, name: "बटाविया", lon: 106.83, lat: -6.13, text: "यान पीटरसून कून VOC का एशियाई मुख्यालय स्थापित करता है" },
  { key: 'zeelandia', y: 1624, name: "फ़ोर्ट ज़ीलैंडिया", lon: 120.16, lat: 23.0, text: "ताइवान में डचों का एक अड्डा (1662 में खो गया)" },
  { key: 'dejima', y: 1641, name: "देजिमा", lon: 129.87, lat: 32.74, text: "जापान से व्यापार करने की अनुमति पाने वाले एकमात्र यूरोपीय" },
  { key: 'malacca', y: 1641, name: "मलक्का ", lon: 102.25, lat: 2.19, text: "पुर्तगालियों से छीना हुआ: चीन की ओर जाने वाली जलडमरूमध्य" },
  { key: 'cape', y: 1652, name: "केप टाउन", lon: 18.42, lat: -33.92, text: "यान फ़ान रीबेक का बेड़ों को रसद पहुँचाने वाला केंद्र" },
  { key: 'colombo', y: 1656, name: "कोलंबो", lon: 79.86, lat: 6.93, text: "पुर्तगालियों से छीना हुआ: सीलोन की दालचीनी" },
];
export const NL_ROUTES = [
  { key: 'baltic', y: 1595, name: "बाल्टिक व्यापार", short: "दानज़िग से अनाज और लकड़ी", pal: 'blue', pts: [[4.9, 52.4], [5.5, 53.6], [8.2, 56.5], [10.6, 57.9], [12.0, 56.6], [12.7, 55.6], [14.5, 55.0], [18.65, 54.4]] },
  { key: 'cape', y: 1595, name: "एम्स्टर्डम से केप", short: "केप की ओर बाहर", pal: 'red', pts: [[4.9, 52.4], [3, 51.6], [-1, 50.2], [-6, 48.5], [-12, 40], [-17, 28], [-19.5, 18], [-19, 8], [-12, 0], [0, -15], [10, -28], [18.4, -34]] },
  { key: 'east', y: 1611, name: "बटाविया के लिए ब्रौवर मार्ग", short: "पछुआ हवाओं पर पूर्व की ओर", pal: 'red', pts: [[18.4, -34], [35, -35.3], [60, -35.5], [85, -35], [104, -28], [108, -15], [106.8, -6.1]] },
  { key: 'japan', y: 1641, name: "बटाविया से देजिमा", short: "जापान की ओर", pal: 'red', pts: [[106.8, -6.1], [108, 2], [112, 9], [117, 17], [123, 25], [129.87, 32.74]] },
  { key: 'ceylon', y: 1656, name: "बटाविया से मलक्का और सीलोन", short: "सीलोन की ओर", pal: 'red', pts: [[106.8, -6.1], [104, 1], [102.3, 2.2], [97, 5.5], [88, 6], [79.9, 6.9]] },
];
export const NL = { y0: 1595, y1: 1700 };
export const nlYear = span(NL.y0, NL.y1);
export const routeU = (r, y) => smooth(r.y - 1, r.y + 1.5, y);
export const nlAt = y => latest([...POSTS, { y: DUTCH.voc, name: "एम्स्टर्डम", text: "डच ईस्ट इंडिया कंपनी (VOC) को चार्टर मिलता है" }, { y: DUTCH.munster, name: "मुंस्टर", text: "स्पेन डच गणराज्य को मान्यता देता है" }].sort((a, b) => a.y - b.y), y);

// ---------- 3.6 Louis XIV's wars and the balance of power, 1648 → 1715 ----------
// France's gains, each French tile in its box taken in the treaty's year; the rest of today's France came later
export const GAINS = [
  { key: 'roussillon', y: 1659, name: "रूसिलों", treaty: "पिरेनीज़ की संधि", box: [1.6, 3.3, 42.2, 42.95] },
  { key: 'artois', y: 1659, name: "आर्त्वा", treaty: "पिरेनीज़ की संधि", box: [1.5, 2.3, 50.2, 50.9] },
  { key: 'flanders', y: 1668, name: "लिल और फ़्रांसीसी फ़्लैंडर्स", treaty: "एक्स-ला-शापेल की संधि", box: [2.3, 4.4, 50.2, 51.2] },
  { key: 'hainaut', y: 1678, name: "काम्ब्रे और वालांसिएन", treaty: "निमेगेन की संधि", box: [2.45, 4.4, 49.85, 50.2] },
  { key: 'comte', y: 1678, name: "फ़्रांश-कोंते", treaty: "निमेगेन की संधि", box: [5.2, 7.1, 46.25, 48.0] },
];
export const LATER = [   // French only after Louis XIV
  { name: "लोरेन", y: 1766, box: [5.0, 7.0, 48.1, 49.6] }, { name: "कोर्सिका", y: 1768, box: [8.3, 9.8, 41.2, 43.2] },
  { name: "सवॉय", y: 1860, box: [5.8, 7.8, 45.05, 46.45] }, { name: "नीस", y: 1860, box: [6.85, 7.8, 43.6, 44.4] },
];
const inBox = (t, b) => bx(t, ...b);
export const gainOf = t => t.country === 'France' ? GAINS.find(g => inBox(t, g.box)) || null : null;
export const laterOf = t => t.country === 'France' ? LATER.find(g => inBox(t, g.box)) || null : null;
// the wars, and who stood against France (blue) and with it (dark)
export const WARS = [
  { key: 'devolution', a: 1667, b: 1668, name: "हस्तांतरण का युद्ध", treaty: "एक्स-ला-शापेल, 1668", foes: ['Spain', "बेल्जियम"], allies: [] },
  { key: 'dutchwar', a: 1672, b: 1678, name: "डच युद्ध", treaty: "निमेगेन, 1678", foes: ['Netherlands', 'Spain', "बेल्जियम", "ऑस्ट्रिया", "चेकिया"], allies: [] },
  { key: 'nineyears', a: 1688, b: 1697, name: "नौ वर्षीय युद्ध", treaty: "रिज़्विक, 1697", foes: ['Netherlands', 'United Kingdom', 'Spain', "बेल्जियम", "ऑस्ट्रिया", "चेकिया"], allies: [] },
  { key: 'succession', a: 1701, b: 1714, name: "स्पेनी उत्तराधिकार का युद्ध", treaty: "उट्रेक्ट, 1713, और रास्टाट, 1714", foes: ['Netherlands', 'United Kingdom', "ऑस्ट्रिया", "चेकिया", "पुर्तगाल"], allies: ['Spain'] },
];
export const STRASBOURG = { y: 1681, lon: 7.75, lat: 48.58 };
export const VIENNA = { y: 1683, day: "12 सितंबर", lon: 16.37, lat: 48.21, karlowitz: 1699 };
export const UTRECHT = { y: 1713, rastatt: 1714 };
export const LOUIS = { born: 1638, king: 1643, personal: 1661, court: 1682, nantes: 1685, died: 1715, colbert: [1665, 1683] };
export const BAL = { y0: 1648, y1: 1715 };
export const balYear = span(BAL.y0, BAL.y1);
export const warAt = y => WARS.find(w => y >= w.a && y < w.b + 1) || null;
export const warOn = (w, y) => smooth(w.a, w.a + 0.6, y) * (1 - smooth(w.b + 0.4, w.b + 1, y));
const BAL_EVENTS = [...GAINS.map(g => ({ y: g.y, text: `${g.treaty}: ${g.name} फ़्रांस को` })), { y: STRASBOURG.y, text: "फ़्रांस स्ट्रासबर्ग पर कब्ज़ा कर लेता है" },
  { y: VIENNA.y, text: "वियना में उस्मानियों की हार होती है" }, { y: 1697, text: "रिज़्विक की संधि: फ़्रांस स्ट्रासबर्ग अपने पास रखता है" }, { y: UTRECHT.y, text: "उट्रेक्ट की शांति: फ़िलिप पंचम स्पेन अपने पास रखता है, पर उसे कभी फ़्रांस से नहीं मिलाएगा" }].sort((a, b) => a.y - b.y);
export const balAt = y => latest(BAL_EVENTS, y);
export const MILITARY = { gustavus: [1611, 1632], breitenfeld: 1631, vauban: [1633, 1707] };

// ---------- 3.7 Versailles: the king's court, his intendants and his army ----------
export const VERSAILLES = { court: 1682, mirrors: 357, hall: [1678, 1684] };
export const HUGUENOTS = 200000;   // who left France after 1685: estimates run from about 150,000 to over 200,000
export const PETER = { born: 1672, tsar: 1682, sole: 1696, embassy: [1697, 1698], beards: 1698, stPete: 1703, poltava: 1709, capital: 1712, senate: 1711, synod: 1721, nystad: 1721, emperor: 1721, ranks: 1722, ranksN: 14, academy: 1724, died: 1725 };
export const CATHERINE = { from: 1762, to: 1796, pugachev: [1773, 1775], charter: 1785 };
export const HOHENZOLLERN = { elector: [1640, 1688], recess: 1653, kingdom: 1701, soldier: [1713, 1740], fred2: [1740, 1786], army1740: 80000 };
export const HABSBURG = { pragmatic: 1713, theresa: [1740, 1780], aix: 1748, sevenYears: [1756, 1763], diplomatic: 1756 };
// the court's round, in fractions of a run: nobles come in, intendants ride out and taxes come back
export const COURT = { provinces: 4, nobles: 10 };

// ---------- 3.8 the east, 1640 → 1795: Prussia (red), Russia (blue) and Austria (dark) grow; Poland-Lithuania is partitioned ----------
export const EAST_BASE = t => PRUSSIA0(t) ? 'prussia' : MUSCOVY(t) ? 'russia' : (is(t, "ऑस्ट्रिया", "चेकिया", "स्लोवेनिया", "स्लोवाकिया") || SILESIA(t)) ? 'austria' : POLAND0(t) ? 'poland' : null;
// each step hands the tiles it holds to `to`; a partition (from: 'poland') takes only what Poland still holds
export const STEPS = [
  { y: 1648, to: 'prussia', text: "वेस्टफ़ालिया की शांति: पिछला पोमेरेनिया ब्रांडेनबर्ग को", where: POMERANIA },
  { y: 1667, to: 'russia', text: "आंद्रूसोवो की संधि: स्मोलेंस्क, कीव और नीपर के पूर्व का यूक्रेन रूस को", where: t => SMOLENSK(t) || (t.country === 'Ukraine' && t.lon >= 30.4 && t.lon < 35.5 && t.lat >= 48) },
  { y: 1699, to: 'austria', text: "कार्लोविट्ज़ की संधि: उस्मानी हंगरी और ट्रांसिल्वेनिया छोड़ देते हैं", where: t => is(t, "हंगरी", "क्रोएशिया") || (t.country === 'Romania' && t.lat > 45.6 && t.lon < 26.5) },
  { y: 1720, to: 'prussia', text: "स्टॉकहोम की संधि: स्टेटिन और दक्षिणी स्वीडिश पोमेरेनिया प्रशिया को", where: STETTIN },
  { y: 1721, to: 'russia', text: "न्यस्टाड की संधि: एस्टोनिया, लिवोनिया, इंग्रिया और करेलिया का एक भाग रूस को", where: t => t.country === 'Estonia' || (t.country === 'Latvia' && t.lat >= 56.85 && t.lon <= 26.2) || INGRIA(t) || (t.country === 'Finland' && t.lon > 27.3 && t.lat < 61.8) },
  { y: 1742, to: 'prussia', text: "बर्लिन की संधि: फ़्रेडरिक द्वितीय सिलेसिया अपने पास रखता है", where: SILESIA },
  { y: 1772, to: 'prussia', from: 'poland', text: "पहला विभाजन: पश्चिमी प्रशिया, प्रशिया को", where: t => bx(t, 15.0, 19.7, 52.75, 54.95) },
  { y: 1772, to: 'russia', from: 'poland', text: "पहला विभाजन: पूर्वी बेलारूस और लातगाले रूस को", where: t => (t.country === 'Belarus' && t.lon >= 28) || (t.country === 'Latvia' && t.lon > 26.2) },
  { y: 1772, to: 'austria', from: 'poland', text: "पहला विभाजन: गैलिसिया ऑस्ट्रिया को", where: t => (t.country === 'Poland' && bx(t, 19.0, 24.3, 49.0, 50.45)) || (t.country === 'Ukraine' && bx(t, 22.0, 26.3, 48.3, 50.6)) },
  { y: 1783, to: 'russia', text: "रूस काला सागर का तट और क्रीमिया ले लेता है (1774–1792)", where: t => t.country === 'Ukraine' && t.lat < 47.9 },
  { y: 1793, to: 'prussia', from: 'poland', text: "दूसरा विभाजन: दानज़िग, थॉर्न और ग्रेटर पोलैंड प्रशिया को", where: t => t.country === 'Poland' && bx(t, 15.0, 20.1, 50.8, 52.75) },
  { y: 1793, to: 'russia', from: 'poland', text: "दूसरा विभाजन: मध्य बेलारूस और नीपर के दाएँ तट का यूक्रेन रूस को", where: t => (t.country === 'Belarus' && t.lon >= 25.6) || (t.country === 'Ukraine' && t.lon >= 26.2) },
  { y: 1795, to: 'prussia', from: 'poland', text: "तीसरा विभाजन: वारसॉ प्रशिया को", where: t => t.country === 'Poland' && bx(t, 19.7, 23.9, 52.3, 54.5) },
  { y: 1795, to: 'austria', from: 'poland', text: "तीसरा विभाजन: क्राकोव और लुब्लिन ऑस्ट्रिया को", where: t => t.country === 'Poland' && bx(t, 19.0, 24.3, 49.0, 52.3) },
  { y: 1795, to: 'russia', from: 'poland', text: "तीसरा विभाजन: लिथुआनिया, कूरलैंड और बाकी रूस को; पोलैंड मिट जाता है", where: () => true },
];
// a tile's owners through time: [[year, owner], …], the first from the base
export function history(t) {
  const h = [[-Infinity, EAST_BASE(t)]];
  for (const s of STEPS) { const now = h[h.length - 1][1]; if (s.where(t) && (!s.from || now === s.from) && now !== s.to) h.push([s.y, s.to]); }
  return h;
}
export const POWERS3 = { prussia: { name: "प्रशिया", pal: 'red' }, russia: { name: 'Russia', pal: 'blue' }, austria: { name: "ऑस्ट्रिया", pal: 'dark' }, poland: { name: "पोलैंड-लिथुआनिया", pal: 'paper' } };
export const PARTITIONS = [1772, 1793, 1795];
export const EAST = { y0: 1640, y1: 1795 };
export const eastYear = span(EAST.y0, EAST.y1);
const EAST_EVENTS = [{ y: 1640, text: "फ़्रेडरिक विलियम, महान निर्वाचक, ब्रांडेनबर्ग-प्रशिया पर शासन करता है" }, { y: PETER.tsar, text: "पीटर प्रथम ज़ार बनता है" },
  { y: HOHENZOLLERN.kingdom, text: "फ़्रेडरिक प्रथम प्रशिया में राजा के रूप में ताजपोशी पाता है" }, { y: PETER.stPete, text: "पीटर सेंट पीटर्सबर्ग की स्थापना करता है" }, { y: PETER.poltava, text: "पीटर पोल्टावा में स्वीडन के चार्ल्स द्वादश को हराता है" },
  { y: 1740, text: "फ़्रेडरिक द्वितीय सिलेसिया पर आक्रमण करता है; मारिया थेरेसा का उत्तराधिकार युद्ध" }, { y: CATHERINE.from, text: "कैथरीन द्वितीय, महान, साम्राज्ञी बनती है" },
  ...STEPS.filter((s, i) => STEPS.findIndex(q => q.y === s.y) === i).map(s => ({ y: s.y, text: s.y === 1772 ? "पोलैंड का पहला विभाजन" : s.y === 1793 ? "पोलैंड का दूसरा विभाजन" : s.y === 1795 ? "तीसरा विभाजन: पोलैंड लुप्त हो जाता है" : s.text }))].sort((a, b) => a.y - b.y);
export const eastAt = y => latest(EAST_EVENTS, y);
export const EAST_PINS = [
  { key: 'stpete', y: PETER.stPete, name: "सेंट पीटर्सबर्ग", lon: 30.32, lat: 59.94, pal: 'blue' },
  { key: 'poltava', y: PETER.poltava, name: "पोल्टावा", lon: 34.55, lat: 49.59, pal: 'blue' },
  { key: 'konigsberg', y: HOHENZOLLERN.kingdom, name: "कोनिग्सबर्ग", lon: 20.51, lat: 54.71, pal: 'red' },
];
