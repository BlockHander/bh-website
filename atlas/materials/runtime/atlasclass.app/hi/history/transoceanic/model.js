// Transoceanic interconnections, c. 1450–1750: every date, number and name the pages, plates, readouts and questions
// use, and the clock of each scene. Pure functions; every loop closes on its scene's run (40 s each). Sources are noted
// line by line (Britannica unless said); where historians disagree the page says "about" or "estimates vary".
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const RUN = 40;
export const PERIOD = { from: 1450, to: 1750 };
export const EXAM = '12–15%';

// ---------- the cover: who held what, year by year, on the world map ----------
// pow: pt Portugal, es Spain (red: the Iberian maritime empires); nl the Dutch, en England, fr France (blue: the
// northern Europeans and their companies); land: the great land-based states (dark). Each region spreads from its seed
// between d0 and d1; `lost: [year, pow]` hands it on. near: tiles within that many degrees of the seed (a post).
// Regions and dates are approximate: a schematic of control and claims, not a survey.
export const COVER = { run: RUN };
export const coverYear = c => PERIOD.from + (PERIOD.to - PERIOD.from) * arc(frac(c / COVER.run));
const US = (...s) => t => s.includes(t.state) && t.lon > -81.5;
export const RULE = [
  // Iberia and its posts
  { pow: 'pt', name: 'Portugal', d0: 1400, d1: 1400, seed: [-9.1, 38.7], where: t => t.country === 'Portugal' },
  { pow: 'es', name: "कास्तील और अरागोन", d0: 1400, d1: 1400, seed: [-3.7, 40.4], where: t => t.country === 'Spain' },
  { pow: 'pt', name: "एल्मिना", d0: 1482, d1: 1482, seed: [-1.35, 5.1], near: 2.6, lost: [1637, 'nl'] },   // Dutch take it, 1637
  { pow: 'pt', name: "सोफ़ाला और मोज़ाम्बिक", d0: 1505, d1: 1510, seed: [40.7, -15.0], near: 4 },          // Sofala 1505, Mozambique Island 1507
  { pow: 'pt', name: "गोवा", d0: 1510, d1: 1510, seed: [73.8, 15.5], near: 2.4 },                           // Albuquerque, 1510
  { pow: 'pt', name: "मलक्का ", d0: 1511, d1: 1511, seed: [102.25, 2.2], near: 2.4, lost: [1641, 'nl'] },
  { pow: 'pt', name: "होर्मुज़ ", d0: 1515, d1: 1515, seed: [56.3, 27.1], near: 2.4, lost: [1622, 'land'] },  // to Safavid Persia with English ships
  { pow: 'pt', name: "सीलोन तट", d0: 1517, d1: 1530, seed: [79.9, 6.9], near: 2.6, lost: [1658, 'nl'] },
  { pow: 'pt', name: "मकाऊ", d0: 1557, d1: 1557, seed: [113.5, 22.2], near: 1.8 },
  { pow: 'pt', name: 'Angola', d0: 1576, d1: 1620, seed: [13.2, -8.8], near: 4.5 },                       // Luanda, 1576
  { pow: 'pt', name: "ब्राज़ील (तट)", d0: 1500, d1: 1600, seed: [-39.1, -16.4], where: t => t.country === 'Brazil' && t.lon > -46.5 },
  { pow: 'pt', name: "ब्राज़ील (भीतरी भाग)", d0: 1600, d1: 1750, seed: [-46.6, -23.5], where: t => t.country === 'Brazil' },   // bandeirantes; Treaty of Madrid, 1750
  { pow: 'es', name: 'Cuba', d0: 1511, d1: 1514, seed: [-77.9, 21.4], where: t => t.country === 'Cuba' },
  { pow: 'es', name: 'Panama', d0: 1510, d1: 1519, seed: [-79.5, 9], where: t => t.country === 'Panama' || t.country === 'Costa Rica' },
  { pow: 'es', name: "मध्य मेक्सिको", d0: 1519, d1: 1525, seed: [-96.1, 19.2], where: t => t.country === 'Mexico' && t.lat < 22.5 },
  { pow: 'es', name: "मध्य अमेरिका", d0: 1523, d1: 1530, seed: [-90.5, 14.6], where: t => ["ग्वाटेमाला", "अल सल्वाडोर", "होंडुरास", "निकारागुआ"].includes(t.country) },
  { pow: 'es', name: "उत्तरी न्यू स्पेन", d0: 1530, d1: 1600, seed: [-102.6, 22.8], where: t => t.country === 'Mexico' },
  { pow: 'es', name: "पेरू और एंडीज़", d0: 1532, d1: 1545, seed: [-78.5, -7.2], where: t => ["पेरू", "इक्वाडोर", "बोलीविया"].includes(t.country) },
  { pow: 'es', name: "न्यू ग्रेनाडा और वेनेज़ुएला", d0: 1525, d1: 1570, seed: [-74.2, 11.2], where: t => t.country === 'Colombia' || t.country === 'Venezuela' },
  { pow: 'es', name: 'Chile', d0: 1541, d1: 1560, seed: [-70.65, -33.45], where: t => t.country === 'Chile' && t.lat > -38 },
  { pow: 'es', name: "रियो दे ला प्लाता", d0: 1537, d1: 1580, seed: [-57.6, -25.3], where: t => t.country === 'Paraguay' || (t.country === 'Argentina' && t.lat > -35) },
  { pow: 'es', name: "फ़्लोरिडा", d0: 1565, d1: 1570, seed: [-81.3, 29.9], where: t => t.state === 'FL' },
  { pow: 'es', name: "न्यू मेक्सिको", d0: 1598, d1: 1610, seed: [-106.3, 35.5], where: t => t.state === 'NM' },
  { pow: 'es', name: "टेक्सस", d0: 1690, d1: 1720, seed: [-98.5, 29.4], where: t => t.state === 'TX' },
  { pow: 'es', name: "फ़िलीपींस", d0: 1565, d1: 1600, seed: [123.9, 10.3], where: t => t.country === 'Philippines' },   // Cebu 1565, Manila 1571
  // the northern Europeans: homes, then colonies and company posts
  { pow: 'en', name: "इंग्लैंड", d0: 1400, d1: 1400, seed: [-0.1, 51.5], where: t => t.country === 'United Kingdom' },
  { pow: 'nl', name: "नीदरलैंड", d0: 1400, d1: 1400, seed: [4.9, 52.4], where: t => t.country === 'Netherlands' },
  { pow: 'fr', name: 'France', d0: 1400, d1: 1400, seed: [2.35, 48.85], where: t => t.country === 'France' && t.lat > 40 },
  { pow: 'en', name: "वर्जीनिया और मैरीलैंड", d0: 1607, d1: 1640, seed: [-76.8, 37.2], where: US('VA', 'MD') },
  { pow: 'en', name: "न्यू इंग्लैंड", d0: 1620, d1: 1640, seed: [-70.7, 42], where: US('MA', 'CT', 'RI', 'NH', 'ME', 'VT') },
  { pow: 'nl', name: "न्यू नीदरलैंड", d0: 1624, d1: 1630, seed: [-74, 40.7], where: US('NY', 'NJ', 'DE'), lost: [1664, 'en'] },
  { pow: 'en', name: "पेंसिल्वेनिया", d0: 1681, d1: 1690, seed: [-75.2, 40], where: US('PA') },
  { pow: 'en', name: "कैरोलाइनाज़", d0: 1663, d1: 1700, seed: [-79.9, 32.8], where: US('NC', 'SC') },
  { pow: 'en', name: "जॉर्जिया", d0: 1733, d1: 1740, seed: [-81.1, 32.1], where: US('GA') },
  { pow: 'en', name: "हडसन्स बे कंपनी", d0: 1670, d1: 1690, seed: [-80, 51.3], where: t => t.country === 'Canada' && t.lon > -96 && t.lon < -76 && t.lat > 50 && t.lat < 61 },
  { pow: 'fr', name: "न्यू फ़्रांस", d0: 1608, d1: 1670, seed: [-71.2, 46.8], where: t => t.country === 'Canada' && t.lon > -82 && t.lon < -60 && t.lat > 43 && t.lat <= 50 },
  { pow: 'fr', name: "लुइज़ियाना", d0: 1699, d1: 1720, seed: [-90.1, 30], where: t => t.state === 'LA' || t.state === 'MS' },
  { pow: 'nl', name: "गुयाना और सूरीनाम", d0: 1616, d1: 1670, seed: [-58.2, 6.8], where: t => t.country === 'Guyana' || t.country === 'Suriname' },
  { pow: 'fr', name: "फ़्रांसीसी गुयाना", d0: 1664, d1: 1670, seed: [-52.3, 4.9], where: t => t.country === 'France' && t.lat < 10 },
  { pow: 'nl', name: "मोलुक्का", d0: 1605, d1: 1621, seed: [128.2, -3.7], near: 4 },                  // Ambon 1605, Banda 1621
  { pow: 'nl', name: "जावा", d0: 1619, d1: 1750, seed: [106.8, -6.2], where: t => t.country === 'Indonesia' && t.lat < -5.5 && t.lon < 115 },   // Batavia, 1619
  { pow: 'nl', name: 'Taiwan', d0: 1624, d1: 1630, seed: [120.2, 23], where: t => t.country === 'Taiwan', lost: [1662, 'land'] },   // Koxinga, 1662
  { pow: 'nl', name: "केप", d0: 1652, d1: 1750, seed: [18.4, -33.9], where: t => t.country === 'South Africa' && t.lon < 23 && t.lat < -30 },
  { pow: 'en', name: "मद्रास, बंबई, कलकत्ता", d0: 1639, d1: 1690, seed: [80.3, 13.1], where: t => [[80.3, 13.1], [72.9, 19.1], [88.4, 22.6]].some(([lo, la]) => Math.hypot(t.lon - lo, t.lat - la) < 1.8) },
  { pow: 'fr', name: "पांडिचेरी", d0: 1674, d1: 1674, seed: [79.8, 11.9], near: 1.4 },
  // the land-based states
  { pow: 'land', name: "उस्मानी साम्राज्य", d0: 1400, d1: 1400, seed: [28.98, 41.0], where: t => ["तुर्की", "यूनान", "बुल्गारिया", "सर्बिया", "बोस्निया और हर्ज़े.", "अल्बानिया", "मोंटेनेग्रो"].includes(t.country) },
  { pow: 'land', name: "उस्मानी सीरिया, मिस्र और अरब", d0: 1516, d1: 1520, seed: [36.3, 33.5], where: t => ["सीरिया", "जॉर्डन", "मिस्र"].includes(t.country) || (t.country === 'Saudi Arabia' && t.lon < 41 && t.lat > 19) },
  { pow: 'land', name: "उस्मानी इराक़", d0: 1534, d1: 1536, seed: [44.4, 33.3], where: t => t.country === 'Iraq' },
  { pow: 'land', name: "उस्मानी हंगरी", d0: 1526, d1: 1541, seed: [19, 47.5], where: t => t.country === 'Hungary' },
  { pow: 'land', name: "उस्मानी उत्तरी अफ़्रीका", d0: 1516, d1: 1574, seed: [3, 36.7], where: t => ["अल्जीरिया", "ट्यूनीशिया", "लीबिया"].includes(t.country) && t.lat > 31 },
  { pow: 'land', name: "सफ़ावी फ़ारस", d0: 1501, d1: 1510, seed: [46.3, 38.1], where: t => ['Iran', "अज़रबैजान", "आर्मीनिया"].includes(t.country) },
  { pow: 'land', name: "मुग़ल उत्तर", d0: 1526, d1: 1576, seed: [77, 29.4], where: t => ["पाकिस्तान", "बांग्लादेश"].includes(t.country) || (t.country === 'India' && t.lat > 22) },   // Panipat 1526; Bengal 1576
  { pow: 'land', name: "मुग़ल दक्कन", d0: 1595, d1: 1690, seed: [75.3, 19.9], where: t => t.country === 'India' && t.lat > 11 },   // Golconda falls 1687
  { pow: 'land', name: "मिंग, फिर चिंग, चीन", d0: 1400, d1: 1400, seed: [116.4, 39.9], where: t => t.country === 'China' },
  { pow: 'land', name: 'Japan', d0: 1400, d1: 1400, seed: [139.7, 35.7], where: t => t.country === 'Japan' },
  { pow: 'land', name: "मस्कोवी", d0: 1400, d1: 1400, seed: [37.6, 55.75], where: t => t.country === 'Russia' && t.lon < 45 },
  { pow: 'land', name: "कज़ान और अस्त्राखान", d0: 1552, d1: 1556, seed: [49.1, 55.8], where: t => t.country === 'Russia' && t.lon < 62 },
  { pow: 'land', name: "साइबेरिया", d0: 1582, d1: 1649, seed: [65.5, 58], where: t => t.country === 'Russia' },   // Yermak 1582; Okhotsk, on the Pacific, 1647
];
export const POW = { pt: 'Portugal', es: 'Spain', nl: "डच", en: "इंग्लैंड", fr: 'France', land: "एक भूमि-साम्राज्य" };
export const HUE = { pt: 'red', es: 'red', nl: 'blue', en: 'blue', fr: 'blue', land: 'dark' };
// the cover's moments (the readout): year → what happened
export const EVENTS = [
  { y: 1453, text: "उस्मानियों ने कुस्तुंतुनिया लिया" },
  { y: 1482, text: "पुर्तगाल ने गोल्ड कोस्ट पर एल्मिना बनाया" },
  { y: 1488, text: "दियास ने उत्तमाशा अंतरीप का चक्कर लगाया" },
  { y: 1492, text: "कोलंबस ने कास्तील के लिए अटलांटिक पार किया" },
  { y: 1498, text: "वास्को द गामा समुद्र के रास्ते कालीकट पहुँचा" },
  { y: 1510, text: "अल्बुकर्क ने गोवा लिया" },
  { y: 1521, text: "तेनोच्तितलान का पतन; मैगलन फ़िलीपींस में मारा गया" },
  { y: 1526, text: "बाबर ने पानीपत में मुग़ल साम्राज्य की नींव रखी" },
  { y: 1545, text: "पोतोसी में चाँदी मिली" },
  { y: 1571, text: "स्पेन ने मनीला बसाया; गैलियन अकापुल्को और एशिया को जोड़ते हैं" },
  { y: 1582, text: "यरमाक के कज़्ज़ाक उराल पार करके साइबेरिया में घुसे" },
  { y: 1600, text: "अंग्रेज़ी ईस्ट इंडिया कंपनी को चार्टर मिला" },
  { y: 1602, text: "डच ईस्ट इंडिया कंपनी (VOC) की स्थापना हुई" },
  { y: 1619, text: "VOC ने जावा में बटाविया बसाया" },
  { y: 1639, text: "जापान ने पुर्तगालियों को निकाल दिया" },
  { y: 1644, text: "मांचू चिंग ने बीजिंग ले लिया" },
  { y: 1652, text: "VOC ने केप में बस्ती बसाई" },
  { y: 1664, text: "इंग्लैंड ने न्यू नीदरलैंड ले लिया" },
  { y: 1701, text: "ओसेई तूतू ने असांते राज्य की नींव रखी" },
  { y: 1736, text: "सफ़ावी राजवंश का अंत" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
// pins on the cover: the hubs of the new world economy, rising in their founding years
export const HUBS = [
  { key: 'elmina', name: "एल्मिना", y: 1482, lon: -1.35, lat: 5.1, pow: 'pt' },
  { key: 'goa', name: "गोवा", y: 1510, lon: 73.8, lat: 15.5, pow: 'pt' },
  { key: 'potosi', name: "पोटोसी", y: 1545, lon: -65.75, lat: -19.6, pow: 'es' },
  { key: 'macau', name: "मकाऊ", y: 1557, lon: 113.5, lat: 22.2, pow: 'pt' },
  { key: 'manila', name: 'Manila', y: 1571, lon: 121, lat: 14.6, pow: 'es' },
  { key: 'batavia', name: "बटाविया", y: 1619, lon: 106.8, lat: -6.2, pow: 'nl' },
  { key: 'jamestown', name: "जेम्सटाउन", y: 1607, lon: -76.8, lat: 37.2, pow: 'en' },
  { key: 'quebec', name: "क्यूबेक", y: 1608, lon: -71.2, lat: 46.8, pow: 'fr' },
  { key: 'cape-town', name: "केप टाउन", y: 1652, lon: 18.4, lat: -33.9, pow: 'nl' },
];

// ---------- 4.1 technology: a caravel running south, its astrolabe finding the latitude ----------
// At an equinox the noon sun stands at the zenith over the equator, so its altitude is 90° − |latitude|: a navigator
// who measured the noon sun with an astrolabe (and a table of the sun's declination on other days) knew his latitude.
export const TECH = { run: RUN, lat0: 38.7, lat1: -34.4 };   // Lisbon to the Cape of Good Hope (34.4° S)
export const techLat = c => sweep(c, TECH.lat0, TECH.lat1, TECH.run);
export const sunAlt = lat => 90 - Math.abs(lat);
export const latText = lat => `${Math.abs(lat).toFixed(1)}° ${lat >= 0 ? 'N' : 'S'}`;
export const SHIPS = [
  { key: 'caravel', name: "कैरावेल", when: '1400s', text: "छोटा और तेज़; लैटीन (तिकोने) पाल उसे हवा के विपरीत टेढ़े-मेढ़े चलने देते थे" },
  { key: 'carrack', name: "कैरक", when: '1400s–1500s', text: "बड़ा, आगे और पीछे मीनारनुमा ढाँचों और चौकोर पालों वाला: लंबी यात्राओं के लिए एक मालवाहक जहाज़" },
  { key: 'fluyt', name: "फ्लाइट", when: "लगभग 1595", text: "डच: लंबा, संकरा और कम चालक-दल वाला सस्ता, भारी माल ढोने के लिए बना" },
];
// where the tools came from
export const ORIGINS = [
  { key: 'compass', name: "चुंबकीय कंपास", from: "चीन (लगभग 1100 तक समुद्र में प्रयोग)" },
  { key: 'astrolabe', name: 'astrolabe', from: "यूनानी, फिर इस्लामी, खगोल विज्ञान; 1400 के दशक के उत्तरार्ध तक एक सरल समुद्री रूप" },
  { key: 'lateen', name: "लैटीन पाल", from: "हिंद महासागर और भूमध्य सागर" },
];

// ---------- 4.2 voyages, on the world map (lon may run past −180: the drawing splits a route at the map's edge) ----------
export const VOY = [
  { key: 'dias', who: "बार्टोलोमेउ दियास", pow: 'Portugal', pal: 'red', years: '1487–1488', y: 1488, what: "केप ऑफ़ गुड होप का चक्कर लगाता है", u: [0.02, 0.12],
    pts: [[-9.1, 38.7], [-17, 28], [-19, 15], [-13, 5], [0, 2.5], [8, -2], [11, -15], [13.5, -26], [16.5, -34], [20, -36.5], [26.5, -34.5]] },
  { key: 'columbus', who: "क्रिस्टोफ़र कोलंबस", pow: "कास्तील", pal: 'blue', years: '1492', y: 1492, what: "कैरिबियन पार करता है", u: [0.12, 0.22],
    pts: [[-6.9, 37.2], [-15.5, 28.1], [-35, 27], [-55, 25.5], [-74.5, 24], [-76, 21.5]] },
  { key: 'cabot', who: "जॉन काबोट", pow: "इंग्लैंड", pal: 'dark', years: '1497', y: 1497, what: "न्यूफ़ाउंडलैंड या केप ब्रेटन पहुँचता है", u: [0.22, 0.3],
    pts: [[-2.6, 51.4], [-12, 52], [-30, 53], [-45, 52], [-55.5, 49.5]] },
  { key: 'gama', who: "वास्को दा गामा", pow: 'Portugal', pal: 'red', years: '1497–1499', y: 1498, what: "अफ़्रीका का चक्कर लगाकर भारत के कालीकट पहुँचता है", u: [0.3, 0.44],
    pts: [[-9.1, 38.7], [-21, 16], [-26, -5], [-22, -27], [0, -38], [18, -37], [33, -30], [41, -15], [40.5, -3.2], [55, 6], [75.8, 11.25]] },
  { key: 'magellan', who: "फ़र्डिनेंड मैगलन और ख़ुआन सेबास्तियान एल्कानो", pow: 'Spain', pal: 'blue', years: '1519–1522', y: 1519, what: "विश्व की पहली परिक्रमा", u: [0.44, 0.7],
    pts: [[-6.35, 36.8], [-16, 28], [-26, 5], [-35, -8], [-43.2, -22.9], [-57, -36], [-67.7, -49.3], [-70, -52.6], [-77, -51], [-80, -35], [-100, -20], [-140, -12], [-180, 5],
      [-215.3, 13.4], [-236.1, 10.3], [-232.6, 0.8], [-235, -9], [-270, -22], [-310, -35], [-340, -36.5], [-352, -22], [-368, 8], [-372, 25], [-366.35, 36.8]] },
  { key: 'hudson', who: "हेनरी हडसन", pow: "डच ईस्ट इंडिया कंपनी", pal: 'dark', years: '1609', y: 1609, what: "एशिया का मार्ग खोजता है; हडसन नदी में ऊपर तक जाता है", u: [0.7, 0.8],
    pts: [[4.9, 52.4], [-4, 58.5], [-25, 57], [-45, 50], [-62, 43.5], [-74, 40.6], [-73.9, 42.6]] },
];
export const VOY_WIPE = [0.9, 0.98];
export const voyU = (c, i) => { const [a, b] = VOY[i].u; return smooth(a, b, frac(c / RUN)); };
export const voyWipe = c => smooth(...VOY_WIPE, frac(c / RUN));
export const voyNow = c => { const u = frac(c / RUN); let k = 0; VOY.forEach((v, i) => { if (u >= v.u[0]) k = i; }); return VOY[k]; };
export const MAGELLAN = { crew0: 270, ships0: 5, crew1: 18, mactan: 1521 };   // about 270 sailed in five ships; Victoria brought 18 home, 1522

// ---------- 4.3 the Columbian Exchange, worldwide: out of the Americas (red) and into them (blue) ----------
// when: the first sure date or the usual textbook dating (approximate)
export const EXCH = [
  { key: 'pox', name: "चेचक", to: 'am', when: "मेक्सिको में 1520", pts: [[-6, 37], [-40, 28], [-75, 22], [-96.1, 19.2]] },
  { key: 'potato', name: "आलू", to: 'ow', when: "1570 के दशक तक स्पेन", pts: [[-72, -13.5], [-79, -5], [-79.5, 9], [-60, 25], [-30, 36], [-6, 37]] },
  { key: 'horse', name: "घोड़े", to: 'am', when: "मेक्सिको 1519; 1700 के आसपास तक मैदान", pts: [[-6, 37], [-45, 27], [-96.1, 19.2], [-104, 30], [-100, 40]] },
  { key: 'maize', name: 'maize', to: 'ow', when: "1500 के दशक में पश्चिम अफ़्रीका", pts: [[-38.5, -13], [-25, -3], [-10, 3], [-1.35, 5.1]] },
  { key: 'cane', name: "गन्ना", to: 'am', when: "1530 के दशक तक ब्राज़ील", pts: [[6.7, 0.3], [-10, -5], [-25, -8], [-35, -8]] },
  { key: 'cassava', name: 'cassava', to: 'ow', when: "1500 के दशक के उत्तरार्ध में कोंगो और अंगोला", pts: [[-38.5, -13], [-15, -12], [5, -9], [13.2, -8.8]] },
  { key: 'rice', name: "चावल (अफ़्रीकी जानकारी)", to: 'am', when: "1690 के दशक तक कैरोलाइना", pts: [[-16, 13], [-35, 20], [-60, 28], [-79.9, 32.8]] },
  { key: 'chili', name: "मिर्च", to: 'ow', when: "1500 के दशक में भारत और एशिया", pts: [[-38.5, -13], [-15, -30], [18, -38], [45, -20], [65, 5], [73.8, 15.5]] },
  { key: 'fever', name: "पीला बुख़ार और मलेरिया", to: 'am', when: "बारबाडोस में पीले बुख़ार की महामारी, 1647", pts: [[-1.35, 5.1], [-30, 10], [-59.6, 13.1]] },
  { key: 'sweet', name: "शकरकंद", to: 'ow', when: "1590 के दशक में फ़ूच्येन, चीन", pts: [[-99.9, 16.8], [-150, 13], [-210, 13], [-239, 14.6], [-240.7, 24.5]] },
  { key: 'coffee', name: 'coffee', to: 'am', when: "सूरीनाम 1718; ब्राज़ील 1727", pts: [[4.9, 52.4], [-10, 40], [-35, 18], [-55.2, 5.8]] },
];
export const EX_T = { first: 0.03, step: 0.066, fly: 0.1 };
export const exU = (c, i) => { const s = EX_T.first + EX_T.step * i; return smooth(s, s + EX_T.fly, frac(c / RUN)); };
export const exNow = c => { const u = frac(c / RUN); let k = -1; EXCH.forEach((_, i) => { if (u >= EX_T.first + EX_T.step * i) k = i; }); return k < 0 ? null : EXCH[k]; };
export const exWipe = c => smooth(0.9, 0.98, frac(c / RUN));
export const YELLOW_FEVER = 1647;

// ---------- 4.4 maritime empires established: trading posts on the Afro-Eurasian map ----------
// pow as on the cover; end/to: lost to whom (Britannica)
export const POSTS = [
  { key: 'elmina', name: "एल्मिना", pow: 'pt', y: 1482, lon: -1.35, lat: 5.1, end: 1637, to: "डच" },
  { key: 'sofala', name: "सोफ़ाला", pow: 'pt', y: 1505, lon: 34.8, lat: -20.2 },
  { key: 'mozambique', name: "मोज़ाम्बिक", pow: 'pt', y: 1507, lon: 40.7, lat: -15.0 },
  { key: 'goa', name: "गोवा", pow: 'pt', y: 1510, lon: 73.8, lat: 15.5 },
  { key: 'malacca', name: "मलक्का ", pow: 'pt', y: 1511, lon: 102.25, lat: 2.2, end: 1641, to: "डच" },
  { key: 'hormuz', name: "होर्मुज़ ", pow: 'pt', y: 1515, lon: 56.3, lat: 27.1, end: 1622, to: "सफ़ावी फ़ारस" },
  { key: 'colombo', name: "कोलंबो", pow: 'pt', y: 1517, lon: 79.9, lat: 6.9, end: 1656, to: "डच" },
  { key: 'diu', name: "दीव", pow: 'pt', y: 1535, lon: 71, lat: 20.7 },
  { key: 'macau', name: "मकाऊ", pow: 'pt', y: 1557, lon: 113.5, lat: 22.2 },
  { key: 'manila', name: 'Manila', pow: 'es', y: 1571, lon: 121, lat: 14.6 },
  { key: 'luanda', name: "लुआंडा", pow: 'pt', y: 1576, lon: 13.2, lat: -8.8 },
  { key: 'mombasa', name: "मोम्बासा ", pow: 'pt', y: 1593, lon: 39.7, lat: -4.05, end: 1698, to: "ओमान" },   // Fort Jesus
  { key: 'ambon', name: "अंबोन", pow: 'nl', y: 1605, lon: 128.2, lat: -3.7 },
  { key: 'surat', name: "सूरत", pow: 'en', y: 1613, lon: 72.8, lat: 21.2 },      // the English factory, by the Mughal emperor's leave
  { key: 'batavia', name: "बटाविया", pow: 'nl', y: 1619, lon: 106.8, lat: -6.2 },
  { key: 'zeelandia-taiwan', name: "ज़ीलैंडिया (ताइवान)", pow: 'nl', y: 1624, lon: 120.2, lat: 23, end: 1662, to: "झेंग छेंगगोंग (कोक्सिंगा)" },
  { key: 'madras', name: "मद्रास", pow: 'en', y: 1639, lon: 80.3, lat: 13.1 },
  { key: 'dejima', name: "देजिमा", pow: 'nl', y: 1641, lon: 129.87, lat: 32.74 },  // the one Dutch post Japan allowed
  { key: 'cape-town', name: "केप टाउन", pow: 'nl', y: 1652, lon: 18.4, lat: -33.9 },
  { key: 'bombay', name: "बंबई", pow: 'en', y: 1668, lon: 72.9, lat: 19.1 },     // Portuguese dowry to Charles II, 1661; to the company, 1668
  { key: 'pondicherry', name: "पांडिचेरी", pow: 'fr', y: 1674, lon: 79.8, lat: 11.9 },
  { key: 'calcutta', name: "कलकत्ता", pow: 'en', y: 1690, lon: 88.4, lat: 22.6 },
];
export const POSTS_T = { run: RUN, from: 1480, to: 1750 };
export const postYear = c => POSTS_T.from + (POSTS_T.to - POSTS_T.from) * arc(frac(c / POSTS_T.run), 0.03, 0.82, 0.9);
export const postNow = y => { let p = null; for (const v of POSTS) if (v.y <= y + 1e-6) p = v; return p; };
export const postsHeld = (y, pow) => POSTS.filter(p => (pow.includes(p.pow)) && p.y <= y && !(p.end && p.end <= y)).length;
// the African and Asian states that set the terms (dark)
export const STATES = [
  { key: 'kongo', name: "कोंगो राज्य", d0: 1400, sub: "उसके राजा न्ज़िंगा अ न्कुवु का बपतिस्मा 1491; अफ़ोंसो प्रथम (शासनकाल लगभग 1506–1543) एक कैथोलिक शासक", seed: [14.3, -5.9],
    where: t => (t.country === 'Angola' && t.lat > -9.5 && t.lon < 17) || (t.country === 'Dem. Rep. Congo' && t.lat < -4 && t.lon < 16.5) },
  { key: 'asante', name: "असांते", d0: 1701, sub: "लगभग 1701 में ओसेई तूतू द्वारा स्थापित; सोने और ग़ुलाम व्यापार से समृद्ध हुआ", seed: [-1.6, 6.7],
    where: t => t.country === 'Ghana' && t.lat > 5.5 && t.lat < 9 },
  { key: 'japan', name: "तोकुगावा जापान", d0: 1633, sub: "अलगाव के आदेश, 1633–1639: ईसाई धर्म प्रतिबंधित, पुर्तगाली निष्कासित", seed: [139.7, 35.7], where: t => t.country === 'Japan' },
  { key: 'china', name: "मिंग और चिंग चीन", d0: 1400, sub: "व्यापार केवल राज्य की शर्तों पर अनुमत; चाँदी की बाढ़ आई", seed: [116.4, 39.9], where: t => t.country === 'China' },
];
export const JAPAN = { christianBan: 1614, edicts: [1633, 1639], portugueseOut: 1639, dejima: 1641 };
export const CHINA = { haijinLifted: 1567, qing: 1644, kangxiOpen: 1684, canton: 1757 };   // Ming eased the sea ban 1567; Kangxi reopened trade 1684; the Canton system 1757
// the two fleets on the map: the Portuguese Carreira da Índia and a VOC ship to Batavia
export const LANES = {
  pt: [[-9.4, 38.6], [-18, 20], [-16, 0], [-5, -25], [15, -38], [32, -32], [40.7, -15.0], [55, -3], [73.8, 15.5]],
  nl: [[4.5, 53], [-8, 47], [-18, 20], [-14, -10], [10, -36], [18.4, -33.9], [40, -38], [80, -38], [100, -20], [106.8, -6.2]],
};
export const LANE_PERIOD = 20;   // s, out and back: two a run

// ---------- 4.5 maintained and developed: the trade routes of the world economy ----------
export const ROUTES = [
  { key: 'galleon', name: "मनीला गैलियन", pal: 'red', from: "अकापुल्को", to: 'Manila', period: 20, years: '1565–1815',
    pts: [[-99.9, 16.8], [-130, 13], [-180, 12.5], [-215, 13.4], [-239, 14.6], [-226, 26], [-215, 36], [-180, 41], [-140, 40], [-122, 36], [-110, 24], [-99.9, 16.8]] },
  { key: 'fleet', name: "ख़ज़ाना बेड़ा", pal: 'red', from: "वेराक्रूज़", to: 'Seville', period: 20, years: '1560s–1700s',
    pts: [[-96.1, 19.2], [-88, 22.5], [-82.4, 23.4], [-79, 27], [-60, 35], [-30, 38.5], [-6.3, 36.6], [-20, 28], [-45, 18], [-63, 15.5], [-80, 17], [-96.1, 19.2]] },
  { key: 'triangle', name: "अटलांटिक त्रिकोण", pal: 'blue', from: "यूरोप", to: "पश्चिम अफ़्रीकी तट और कैरिबियन", period: 20, years: '1600s–1700s',
    pts: [[-3, 51], [-12, 40], [-20, 20], [-10, 5], [2.1, 6.0], [-20, 8], [-45, 14], [-76.8, 17.6], [-70, 30], [-45, 42], [-20, 49], [-3, 51]] },
  { key: 'southatl', name: "दक्षिण अटलांटिक मार्ग", pal: 'blue', from: "लुआंडा", to: "साल्वाडोर और रियो", period: 20, years: '1570s–1800s',
    pts: [[13.2, -8.8], [0, -14], [-20, -16], [-38.5, -13], [-30, -22], [-10, -22], [5, -15], [13.2, -8.8]] },
  { key: 'voc', name: "VOC जहाज़", pal: 'dark', from: "एम्स्टर्डम", to: "बटाविया", period: 40, years: '1602–1799',
    pts: [[4.9, 52.4], [-8, 47], [-20, 20], [-15, -10], [10, -36], [18.4, -33.9], [40, -38], [80, -38], [100, -20], [106.8, -6.2], [95, 0], [75, -10], [50, -28], [25, -37], [5, -20], [-14, 5], [-25, 30], [-8, 47], [4.9, 52.4]] },
];
// silver on the last legs: Manila's Chinese junks to Fujian, and the Potosí mule trains to the Pacific
// a route's legs: [point index where the leg ends, what it carried]; legOf finds the leg at u (by length, in degrees)
export const LEGS = {
  galleon: [[4, "अकापुल्को → मनीला: अमेरिकी चाँदी पश्चिम को"], [11, "मनीला → अकापुल्को: चीनी रेशम और चीनी मिट्टी पूर्व को"]],
  fleet: [[6, "वेराक्रूज़ → हवाना → सेविल: चाँदी स्पेन को"], [11, "सेविल → वेराक्रूज़: यूरोपीय माल और लोग"]],
  triangle: [[4, "यूरोप → पश्चिम अफ़्रीका: कपड़ा, बंदूकें, लोहा, शराब"], [7, "मिडिल पैसेज: ग़ुलाम बनाए गए अफ़्रीकी कैरिबियन को"], [11, "वापसी: चीनी, रम, तंबाकू"]],
  southatl: [[3, "लुआंडा → साल्वाडोर: ग़ुलाम बनाए गए अफ़्रीकी ब्राज़ील को"], [7, "ब्राज़ील → लुआंडा: तंबाकू, रम (कचासा), सोना"]],
  voc: [[9, "एम्सटर्डम → केप → बटाविया: चाँदी पूर्व को"], [18, "बटाविया → एम्सटर्डम: काली मिर्च, जायफल, लौंग, वस्त्र"]],
};
const cumOf = pts => pts.reduce((a, p, i) => (a.push(i ? a[i - 1] + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), a), []);
export const routeU = (key, c) => { const r = ROUTES.find(q => q.key === key); return frac(c / r.period + (key === 'southatl' ? 0.5 : 0)); };
export const legOf = (key, c) => {
  const r = ROUTES.find(q => q.key === key), cum = cumOf(r.pts), d = routeU(key, c) * cum[cum.length - 1];
  return LEGS[key].find(([i]) => d <= cum[i] + 1e-9)[1];
};
export const SILVER = { china: [[121, 14.6], [119.5, 19], [118, 24.4]], potosi: [[-65.75, -19.6], [-70.3, -18.5], [-77, -12], [-79.5, 8.9]] };
export const SILVER_T = { period: 10 };
// the global numbers (estimates vary widely)
export const SILVER_FACTS = { potosi: 1545, zacatecas: 1546, singleWhip: 1581, americasShare: "लगभग 80 प्रतिशत", manilaFounded: 1571 };
export const COMPANIES = [
  { key: 'eic', name: "अंग्रेज़ी ईस्ट इंडिया कंपनी", chartered: 1600, date: "31 दिसंबर 1600", end: 1874 },
  { key: 'voc', name: "डच ईस्ट इंडिया कंपनी (VOC)", chartered: 1602, date: "20 मार्च 1602", end: 1799, capital: "6.4 मिलियन गिल्डर" },
  { key: 'hbc', name: "हडसन्स बे कंपनी", chartered: 1670, date: "2 मई 1670", end: null },
  { key: 'cif', name: "फ़्रांसीसी ईस्ट इंडिया कंपनी", chartered: 1664, date: '1664', end: 1769 },
];
// the period's coerced labor systems (4.5)
export const LABOR = [
  { key: 'chattel', name: "संपत्ति-दासता", where: "ब्राज़ील, कैरिबियन, अमेरिकी दक्षिण", who: "ग़ुलाम बनाए गए अफ़्रीकी और उनके बच्चे, संपत्ति के रूप में स्वामित्व में" },
  { key: 'mita', name: "मिता", where: "एंडीज़ (पोतोसी), 1573 से", who: "बारी-बारी से भर्ती किए गए मूल निवासी पुरुष; इंका श्रम-कर से अपनाई गई प्रथा" },
  { key: 'encomienda', name: 'encomienda', where: "स्पेनी अमेरिका, 1500 के दशक", who: "मूल निवासी जो किसी अनुदानग्राही को कर और श्रम देने को बाध्य थे" },
  { key: 'hacienda', name: 'hacienda', where: "स्पेनी अमेरिका, 1600 के दशक से आगे", who: "बड़ी जागीरें; मूल निवासी और मिश्रित मज़दूर, जो अक्सर क़र्ज़ से बँधे थे" },
  { key: 'indenture', name: "अनुबंधित सेवा", where: "अंग्रेज़ी उपनिवेश", who: "यूरोपीय जिन्होंने अपनी यात्रा के बदले चार से सात वर्ष काम किया" },
];

// ---------- 4.6 challenges to state power: a chart of years, revolts above the line, wars between states below ----------
export const CHAL = { run: RUN, from: 1500, to: 1750 };   // nothing on the chart starts before 1514
export const chalYear = c => CHAL.from + (CHAL.to - CHAL.from) * arc(frac(c / CHAL.run), 0.03, 0.85, 0.9);
// internal: a = start, b = end (Britannica). against: the state challenged
export const REVOLTS = [
  { key: 'palmares', a: 1605, b: 1694, name: "पाल्मारेस", against: "पुर्तगाली ब्राज़ील", text: "ब्राज़ील में भागे हुए ग़ुलामों का एक मरून राज्य, 1694 में नष्ट" },
  { key: 'nzinga', a: 1624, b: 1663, name: "रानी न्ज़िंगा", against: 'Portugal', text: "न्दोंगो और मातांबा की न्ज़िंगा अंगोला में पुर्तगाल का प्रतिरोध करती है, 1620 के दशक–1663" },
  { key: 'lizicheng', a: 1630, b: 1645, name: "ली ज़िचेंग", against: "मिंग", text: "किसान विद्रोही ली ज़िचेंग ने बीजिंग ले लिया, 1644; अंतिम मिंग सम्राट ने फाँसी लगा ली" },
  { key: 'shimabara', a: 1637, b: 1638, name: "शिमाबारा", against: "तोकुगावा", text: "जापान में मुख्यतः ईसाई किसानों का विद्रोह, 1638 में कुचला गया" },
  { key: 'fronde', a: 1648, b: 1653, name: "फ्रोंड", against: "फ़्रांसीसी राजसत्ता", text: "कुलीन और पेरिस की पार्लमां तरुण लुई चौदहवें की सरकार के विरुद्ध" },
  { key: 'khmel', a: 1648, b: 1657, name: "ख़्मेलनित्स्की", against: 'Poland–Lithuania', text: "यूक्रेन में बोहदान ख़्मेलनित्स्की का कज़्ज़ाक विद्रोह" },
  { key: 'razin', a: 1670, b: 1671, name: "स्तेंका रज़िन", against: "ज़ार", text: "कज़्ज़ाक और किसान वोल्गा के किनारे उठ खड़े हुए; रज़िन को 1671 में फाँसी" },
  { key: 'metacom', a: 1675, b: 1676, name: "मेटाकॉम का युद्ध", against: "न्यू इंग्लैंड", text: "वाम्पानोआग नेता मेटाकॉम (किंग फ़िलिप) अंग्रेज़ी उपनिवेशों के विरुद्ध" },
  { key: 'pueblo', a: 1680, b: 1692, name: "पुएब्लो विद्रोह", against: "स्पेनी न्यू मेक्सिको", text: "पोपे के नेतृत्व में पुएब्लो लोगों ने स्पेनियों को खदेड़ दिया, जो 1692 में लौट आए" },
  { key: 'maratha', a: 1674, b: 1707, name: "मराठे", against: "मुग़ल", text: "शिवाजी का राज्याभिषेक 1674; औरंगज़ेब के दक्कन युद्ध 1707 तक साम्राज्य को खोखला करते रहे" },
  { key: 'maroon', a: 1728, b: 1739, name: "जमैका के मरून", against: "ब्रिटिश जमैका", text: "प्रथम मरून युद्ध एक संधि के साथ समाप्त हुआ जिसने मरून बस्तियों को मान्यता दी" },
];
// external: rivalries and wars between states
export const WARS = [
  { key: 'chaldiran', a: 1514, b: 1515, name: "चाल्दिरान", text: "उस्मानी तोपों ने सफ़ावियों को हराया, 1514" },
  { key: 'ottsaf', a: 1532, b: 1555, name: "उस्मानी–सफ़ावी युद्ध", text: "इराक़ और काकेशस के लिए युद्ध; अमास्या की संधि, 1555" },
  { key: 'armada', a: 1585, b: 1604, name: "एंग्लो-स्पेनी युद्ध", text: "स्पेनी आर्मडा विफल रहा, 1588" },
  { key: 'imjin', a: 1592, b: 1598, name: "इम्जिन युद्ध", text: "तोयोतोमी हिदेयोशी ने कोरिया पर आक्रमण किया; कोरिया और मिंग चीन ने जापान को खदेड़ा" },
  { key: 'dutchpt', a: 1602, b: 1663, name: "डच–पुर्तगाली युद्ध", text: "VOC ने एल्मिना से मलक्का और सीलोन तक पुर्तगाली चौकियाँ ले लीं" },
  { key: 'thirty', a: 1618, b: 1648, name: "तीस वर्षीय युद्ध", text: "यूरोप का धार्मिक और वंशानुगत युद्ध, जो वेस्टफ़ेलिया की संधि से समाप्त हुआ" },
  { key: 'ottsaf2', a: 1623, b: 1639, name: "उस्मानी–सफ़ावी", text: "ज़ुहाब की संधि, 1639, आज की ईरान–इराक़ रेखा के निकट सीमा तय करती है" },
  { key: 'qing', a: 1644, b: 1683, name: "चिंग विजय", text: "मांचुओं ने बीजिंग लिया, 1644, और ताइवान, 1683" },
  { key: 'kandahar', a: 1649, b: 1653, name: "मुग़ल–सफ़ावी", text: "कंधार के लिए मुग़ल–सफ़ावी युद्ध" },
  { key: 'anglodutch', a: 1652, b: 1674, name: "एंग्लो-डच युद्ध", text: "व्यापार के लिए तीन नौसैनिक युद्ध, 1652–1654, 1665–1667, 1672–1674" },
  { key: 'vienna', a: 1683, b: 1699, name: "महान तुर्की युद्ध", text: "वियना की उस्मानी घेराबंदी विफल, 1683; हंगरी हाथ से गया, 1699" },
];
export const chalNow = y => { const on = [...REVOLTS, ...WARS].filter(e => e.a <= y && y <= e.b + 0.5); return on; };

// ---------- 4.7 social hierarchies: three states, each a stepped pyramid (rulers, the group used but held down, the many) ----------
export const HIER = { run: RUN };
export const PYRAMIDS = [
  { key: 'qing', name: "चिंग चीन", tiers: [
    { name: "हान किसान, कारीगर और व्यापारी", short: "हान बहुसंख्यक", pal: 'paper', n: 14 },
    { name: "हान विद्वान-अधिकारी", short: "हान अधिकारी", pal: 'blue', n: 8 },
    { name: "मांचू सम्राट और बैनर", short: "मांचू शासक", pal: 'red', n: 3 }] },
  { key: 'ottoman', name: "उस्मानी साम्राज्य", tiers: [
    { name: "रआया: कर देने वाले किसान और नगरवासी", short: "रआया (करदाता)", pal: 'paper', n: 14 },
    { name: "ईसाई और यहूदी मिल्लत: व्यापारी, साहूकार, दुभाषिये", short: "मिल्लत", pal: 'blue', n: 8 },
    { name: "सुल्तान और अस्करी: अधिकारी, जनिसरी, उलमा", short: "सुल्तान और अस्करी", pal: 'red', n: 3 }] },
  { key: 'spain', name: "स्पेनी अमेरिका", tiers: [
    { name: "मूल निवासी, मिश्रित वंश के लोग, ग़ुलाम बनाए गए अफ़्रीकी", short: "कास्ता, इंदियो, ग़ुलाम", pal: 'paper', n: 14 },
    { name: "क्रियोयो: अमेरिका में जन्मे स्पेनी", short: 'criollos', pal: 'blue', n: 8 },
    { name: "पेनिनसुलारे: स्पेन में जन्मे स्पेनी", short: 'peninsulares', pal: 'red', n: 3 }] },
];
export const tierU = (c, i) => { const u = frac(c / HIER.run); return smooth(0.03 + 0.1 * i, 0.12 + 0.1 * i, u) * (1 - smooth(0.93, 0.99, u)); };
// a climber: one of the middle tier steps toward the top and is turned back, four times a run
export const CLIMB = 10;
export const climbU = c => { const u = frac(c / CLIMB); return smooth(0.1, 0.45, u) * (1 - smooth(0.6, 0.9, u)); };
export const MANCHU = { share: "शायद 2 प्रतिशत" };   // of Qing China's people: estimates vary

// ---------- 4.8 continuity and change: the Atlantic slave trade grows; the land empires endure ----------
// enslaved Africans embarked, by quarter century (SlaveVoyages estimates, legacy.slavevoyages.org)
export const EMBARKED = [[1501, 1525, 13363], [1526, 1550, 50762], [1551, 1575, 61007], [1576, 1600, 152373], [1601, 1625, 352844],
  [1626, 1650, 315050], [1651, 1675, 488065], [1676, 1700, 719675], [1701, 1725, 1088909], [1726, 1750, 1471725]];
export const EMBARKED_SUM = EMBARKED.reduce((a, r) => a + r[2], 0);
export const EMBARKED_ALL = 12521337;   // 1501–1875, the same estimates
// whole-trade totals by the flag of the carrying ship, 1501–1875 (same source)
export const FLAGS = [["पुर्तगाल और ब्राज़ील", 5848266], ["ग्रेट ब्रिटेन", 3259441], ['France', 1381404], ["स्पेन और उरुग्वे", 1061524], ["नीदरलैंड्स", 554336], ["संयुक्त राज्य", 305326], ["डेनमार्क और बाल्टिक", 111040]];
export const CC = { run: RUN, from: 1450, to: 1750 };
export const ccYear = c => CC.from + (CC.to - CC.from) * arc(frac(c / CC.run), 0.03, 0.82, 0.9);
export const embarkedIn = y => { const r = EMBARKED.find(([a, b]) => y >= a && y <= b + 0.999); return r || null; };
// the states and companies, as rows on the chart (founding and end, Britannica); kind: land (dark) or sea (blue)
export const DYNASTIES = [
  { name: "उस्मानी साम्राज्य", a: 1299, b: 1922, kind: 'land' },
  { name: "सफ़ावी फ़ारस", a: 1501, b: 1736, kind: 'land' },
  { name: "मुग़ल साम्राज्य", a: 1526, b: 1857, kind: 'land' },
  { name: "मिंग ", a: 1368, b: 1644, kind: 'land' },
  { name: "क़िंग", a: 1644, b: 1912, kind: 'land' },
  { name: "तोकुगावा शोगुनेट", a: 1603, b: 1868, kind: 'land' },
  { name: "पुर्तगाली एस्तादो दा इंदिया", a: 1505, b: 1961, kind: 'sea' },
  { name: "अंग्रेज़ी ईस्ट इंडिया कंपनी", a: 1600, b: 1874, kind: 'sea' },
  { name: "डच ईस्ट इंडिया कंपनी", a: 1602, b: 1799, kind: 'sea' },
];
