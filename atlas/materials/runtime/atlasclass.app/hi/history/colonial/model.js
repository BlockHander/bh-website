// Colonial America, 1607–1754: every date and number the pages, figure, readouts, plates and questions use. Pure
// functions of the clock; each scene reads one clock (seconds) through the helpers below and every loop closes on itself.
// Sources, checked for this chapter: College Board, AP U.S. History Course and Exam Description (Period 2 topics and
// Key Concepts); US Census Bureau, Historical Statistics of the United States, Series Z 1–19 (colonial population);
// SlaveVoyages (Trans-Atlantic Slave Trade Database) estimates; NPS, Library of Congress, Encyclopedia Virginia and
// standard reference works for dates. Where historians' estimates differ, the range is given.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a year that runs forward from `a` to `b`, holds, and runs back, once a run: so the map never jumps when it loops
export const yearOf = (c, run, a, b) => { const u = frac(c / run), w = u < 0.5 ? smooth(0.04, 0.42, u) : 1 - smooth(0.58, 0.96, u); return a + (b - a) * w; };
// how far a thing that begins in year y0 (and ends in y1) is shown at `year`: 0 → 1 over `ramp` years
export const shown = (year, y0, y1 = Infinity, ramp = 3) => y0 === Infinity ? 0 : smooth(y0, y0 + ramp, year) * (y1 === Infinity ? 1 : 1 - smooth(y1, y1 + ramp, year));
const lerpTable = (T, x) => { if (x <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (x <= T[i][0]) { const [a, p] = T[i - 1], [b, q] = T[i]; return p + (q - p) * (x - a) / (b - a); } return T[T.length - 1][1]; };

export const PERIOD = { from: 1607, to: 1754 };

// ---------- the colonial population (Census, Historical Statistics, Series Z 1: total, British mainland colonies) ----------
export const POP = [[1610, 350], [1620, 2302], [1630, 4646], [1640, 26634], [1650, 50368], [1660, 75058], [1670, 111935], [1680, 151507],
  [1690, 210372], [1700, 250888], [1710, 331711], [1720, 466185], [1730, 629445], [1740, 905563], [1750, 1170760]];
export const POP_1750 = 1170760;
export const BLACK_1750 = 236420;                      // Series Z 1 (Negro population), 1750: about a fifth
// between the Census's decades the readout interpolates on a log scale (growth was roughly exponential)
export const popAt = y => y < 1610 ? 0 : Math.exp(lerpTable(POP.map(([a, b]) => [a, Math.log(b)]), y));
// Europeans in the rival empires, for comparison (estimates): New France c. 1754 (Canada's census about 55,000, Acadians
// about 10,000, Louisiana about 4,000); New Netherland at its surrender, 1664
export const RIVALS = { newFrance: 70000, newFranceYear: 1754, newNetherland: 9000, newNetherlandYear: 1664 };

// ---------- the cover: four empires on the map, 1600–1754 ----------
export const COVER = { run: 40, from: 1600, to: 1754 };
export const coverYear = c => yearOf(c, COVER.run, COVER.from, COVER.to);
// English (British after the 1707 union) mainland colonies: [state tile code(s), first lasting settlement, year, lon, lat, colony]
export const SEEDS = [
  ['VA', "जेम्सटाउन", 1607, -76.78, 37.21, "वर्जीनिया"],
  ['MA', "प्लिमथ", 1620, -70.66, 41.96, "प्लिमथ"],
  ['NH', "पोर्ट्समाउथ", 1623, -70.76, 43.07, "न्यू हैम्पशायर"],
  ['MA', "Boston", 1630, -71.06, 42.36, "मैसाचुसेट्स बे"],
  ['MD', "सेंट मेरीज़ सिटी", 1634, -76.43, 38.19, "मैरीलैंड"],
  ['RI', "प्रॉविडेंस", 1636, -71.41, 41.82, "रोड आइलैंड"],
  ['CT', "हार्टफ़ोर्ड", 1636, -72.68, 41.76, "कनेक्टिकट"],
  ['NC', "अल्बेमार्ल", 1663, -76.25, 36.1, "कैरोलाइना (उत्तर)"],
  ['NY', "न्यूयॉर्क", 1664, -74.01, 40.7, "न्यूयॉर्क"],
  ['NJ', "एलिज़ाबेथटाउन", 1664, -74.21, 40.66, "न्यू जर्सी"],
  ['SC', 'Charles Town', 1670, -79.93, 32.78, "कैरोलाइना (दक्षिण)"],
  ['PA', "फ़िलाडेल्फ़िया", 1682, -75.16, 39.95, "पेंसिल्वेनिया"],
  ['GA', "सवाना", 1733, -81.09, 32.08, "जॉर्जिया"],
];
export const BRIT_STATES = ['ME', 'NH', 'MA', 'RI', 'CT', 'NY', 'NJ', 'PA', 'DE', 'MD', 'VA', 'NC', 'SC', 'GA', 'VT'];
// ponytail: settlement spreads from each seed at a steady rate, capped by the frontier of 1754; a schematic of the
// Census's growth, not a survey of every town. Upgrade: dated settlement polygons per decade.
export const SPREAD = 50;                              // years per degree inland
// the westward edge of settlement about 1754 (lon by lat), along the fall line and the Appalachian valleys
export const FRONTIER = [[30, -82.6], [31.5, -82.4], [33, -82.2], [34.5, -81.4], [35.5, -80.9], [36.5, -80.4], [37.5, -79.8], [38.5, -79.2],
  [39.5, -78.3], [40.3, -77.6], [41, -76.6], [41.6, -75.4], [42.4, -75.2], [43, -74.6], [43.6, -73.4], [44.2, -71.6], [44.6, -69.6], [45.0, -67.6], [47.5, -66.0]];
export const frontierLon = lat => lerpTable(FRONTIER, lat);
const deg = (lon, lat, lo, la) => Math.hypot((lon - lo) * Math.cos(lat * Math.PI / 180), lat - la);
// the year a tile of the British mainland is first settled (Infinity: not by 1754)
export function britYear(lon, lat, state) {
  if (!BRIT_STATES.includes(state) || lon < frontierLon(lat)) return Infinity;
  let y = Infinity;
  for (const [, , y0, lo, la] of SEEDS) y = Math.min(y, y0 + SPREAD * deg(lon, lat, lo, la));
  if (inDutch(lon, lat)) y = Math.max(y, dutchLost(lon, lat));
  return y <= COVER.to ? y : Infinity;
}
// Spanish posts north of New Spain's core: [place, year, lon, lat, radius°]
export const SPAIN = [
  ["सेंट ऑगस्टीन", 1565, -81.31, 29.9, 1.0], ["अपालाची मिशन", 1633, -84.28, 30.44, 0.9], ["पेंसाकोला", 1698, -87.2, 30.42, 0.6],
  ["सैन गैब्रिएल", 1598, -106.08, 36.05, 0.9], ["सांता फ़े", 1610, -105.94, 35.69, 1.0], ["एल पासो", 1659, -106.49, 31.76, 0.8],
  ["अल्बुकर्क", 1706, -106.65, 35.08, 0.9], ["सैन एंटोनियो", 1718, -98.49, 29.42, 0.9], ["लॉस अदाएस", 1721, -93.4, 31.6, 0.6],
];
export const PUEBLO = { revolt: 1680, back: 1692, leader: "पोपे (Po’pay)", killed: 400, friars: 21, fled: 2000, reconquest: "डिएगो डे वरगास" };
// French posts: [place, year, lon, lat, radius°]: the fur-trade and mission network of the St. Lawrence, Great Lakes and Mississippi
export const FRANCE = [
  ["पोर्ट रॉयल", 1605, -65.5, 44.74, 1.0], ["क्यूबेक", 1608, -71.21, 46.81, 1.0], ['Trois-Rivières', 1634, -72.55, 46.35, 0.8],
  ["मॉन्ट्रियल", 1642, -73.57, 45.5, 0.9], ["सू स्टे. मैरी", 1668, -84.35, 46.5, 0.6], ["फ़ोर्ट फ़्रंटेनाक", 1673, -76.48, 44.23, 0.6],
  ["फ़ोर्ट सेंट लुई (इलिनॉय)", 1682, -88.99, 41.32, 0.6], ["अर्कांसस पोस्ट", 1686, -91.35, 34.03, 0.6], ["काहोकिया", 1699, -90.15, 38.57, 0.7],
  ["बिलोक्सी", 1699, -88.9, 30.4, 0.6], ["डेट्रॉइट", 1701, -83.05, 42.33, 0.7], ["मोबाइल", 1702, -88.04, 30.69, 0.6],
  ["कस्कस्किया", 1703, -89.9, 37.9, 0.6], ["नैचिटोचेस", 1714, -93.09, 31.76, 0.5], ["मिशिलिमैकिनैक", 1715, -84.73, 45.78, 0.6],
  ["नैचेज़", 1716, -91.4, 31.56, 0.5], ["फ़ोर्ट टूलूज़", 1717, -86.25, 32.5, 0.5], ["उइयाटेनॉन", 1717, -86.98, 40.4, 0.5],
  ["न्यू ऑरलियन्स", 1718, -90.07, 29.95, 0.8], ["फ़ोर्ट डे शार्त्र", 1720, -90.16, 38.08, 0.5], ["फ़ोर्ट नायग्रा", 1726, -79.06, 43.26, 0.5],
  ["विंसेंस", 1732, -87.53, 38.68, 0.5], ["फ़ोर्ट ड्यूक्वेन", 1754, -80.0, 40.44, 0.5],
];
export const ACADIA_TO_BRITAIN = 1713;                // Treaty of Utrecht: Nova Scotia (peninsular Acadia) to Britain
export const SAINT_DOMINGUE = 1697;                   // Treaty of Ryswick: the west of Hispaniola to France
export const JAMAICA = 1655;                          // taken from Spain by an English expedition
// New Netherland (and New Sweden, taken by the Dutch in 1655): [place, year, lon, lat, radius°]
export const DUTCH = [["फ़ोर्ट ऑरेंज", 1624, -73.75, 42.65, 0.8], ['New Amsterdam', 1625, -74.01, 40.7, 0.8], ["एसोपस (किंग्स्टन)", 1652, -74.0, 41.93, 0.6],
  ["फ़ोर्ट क्रिस्टीना (न्यू स्वीडन, 1655 से डच)", 1638, -75.55, 39.74, 0.6]];
export const NN = { first: 1614, company: 1621, lost: 1664 };   // Fort Nassau on the Hudson; the Dutch West India Company chartered; surrender to the English
// ponytail: the handover drawn spreading out from New Amsterdam (2 years a degree), so the colony turns English as a
// front rather than in one frame; in fact Fort Orange followed New Amsterdam within weeks (September 1664)
export const dutchLost = (lon, lat) => NN.lost + 2 * deg(lon, lat, -74.01, 40.7);
export function inDutch(lon, lat) { return DUTCH.some(([, , lo, la, r]) => deg(lon, lat, lo, la) < r); }
// the year a post's circle first covers a place (Infinity: none), for the Spanish, French and Dutch layers
// ponytail: a post's circle fills outward from the post over this many years (its reach growing, schematic, not dated),
// so a new post spreads across its tiles rather than appearing all at once. Upgrade: dated maps of each post's hinterland.
export const POST_GROW = 8;
export function postYear(posts, lon, lat) { let y = Infinity; for (const [, y0, lo, la, r] of posts) if (deg(lon, lat, lo, la) < r) y = Math.min(y, y0); return y; }

// ---------- 2.2 how each empire settled: the four dioramas ----------
export const SETTLE = { run: 24 };
export const EMPIRES = [
  { key: 'spain', name: "स्पेन", where: "फ़्लोरिडा, न्यू मैक्सिको, टेक्सास", base: "मिशन और प्रेसिडियो; एनकोमिएंडा और रेपार्तिमिएंतो", who: "सैनिक, पादरी, कुछ बसने वाले" },
  { key: 'france', name: "फ़्रांस", where: "सेंट लॉरेंस, ग्रेट लेक्स, मिसिसिपी", base: "फ़र का व्यापार, गठबंधन, अंतर्विवाह, जेसुइट मिशन", who: "कम: व्यापारी, पादरी, सैनिक" },
  { key: 'dutch', name: "नीदरलैंड्स", where: "हडसन घाटी", base: "फ़ोर्ट ऑरेंज के ज़रिए फ़र का व्यापार; पैट्रूनशिप", who: "कम: कंपनी के व्यापारी, काश्तकार" },
  { key: 'england', name: "इंग्लैंड", where: "अटलांटिक तट", base: "मूल निवासियों से ली गई ज़मीन पर खेत, जो अलग रहते थे", who: "बहुत: परिवार, नौकर, धार्मिक प्रवासी" },
];

// ---------- 2.3 the regions: the colonies, founded in sequence ----------
export const REGION = { run: 40, from: 1600, to: 1754, flow: 2 };   // flow: years a degree, a colony's tiles rising outward from its first settlement (schematic)
export const regionYear = c => yearOf(c, REGION.run, REGION.from, REGION.to);
// [state, colony, year, founder or charter, kind in 1754, region]
export const COLONIES = [
  ['VA', "वर्जीनिया", 1607, "लंदन की वर्जीनिया कंपनी (1624 से शाही)", 'royal', 'ches'],
  ['MA', "मैसाचुसेट्स", 1620, "प्लिमथ में पिलग्रिम 1620; प्यूरिटन (विंथ्रॉप) 1630", "शाही (1691 से)", 'ne'],
  ['NH', "न्यू हैम्पशायर", 1623, "मछली पकड़ने और व्यापार की चौकियाँ (1679 से शाही)", 'royal', 'ne'],
  ['MD', "मैरीलैंड", 1634, "सेसिल कैल्वर्ट, लॉर्ड बाल्टीमोर, कैथोलिकों के लिए", 'proprietary', 'ches'],
  ['RI', "रोड आइलैंड", 1636, "रोजर विलियम्स, निष्कासन के बाद", "चार्टर (स्वशासी)", 'ne'],
  ['CT', "कनेक्टिकट", 1636, "थॉमस हूकर; बुनियादी आदेश 1639", "चार्टर (स्वशासी)", 'ne'],
  ['NC', "नॉर्थ कैरोलाइना", 1663, "आठ मालिकों को कैरोलाइना चार्टर (1729 से शाही)", 'royal', 'ches'],
  ['NY', "न्यूयॉर्क", 1664, "डचों से लिया गया; ड्यूक ऑफ़ यॉर्क", "शाही (1685 से)", 'mid'],
  ['NJ', "न्यू जर्सी", 1664, "बर्कले और कार्टरेट (1702 से शाही)", 'royal', 'mid'],
  ['SC', "साउथ कैरोलाइना", 1670, "कैरोलाइना के मालिक; चार्ल्स टाउन (1729 से शाही)", 'royal', 'south'],
  ['PA', "पेंसिल्वेनिया", 1681, "विलियम पेन, एक क्वेकर, चार्ल्स द्वितीय से", 'proprietary', 'mid'],
  ['DE', "डेलावेयर", 1704, "पेन की निचली काउंटियाँ; 1704 में अपनी सभा", "स्वामित्व वाली (पेन)", 'mid'],
  ['GA', "जॉर्जिया", 1732, "जेम्स ओग्लथॉर्प और न्यासी (1752 से शाही)", "न्यासी, फिर शाही", 'south'],
];
export const colonyYear = st => (COLONIES.find(c => c[0] === st) || [, , st === 'ME' ? 1630 : Infinity])[2];   // Maine: part of Massachusetts
export const REGIONS = [
  { key: 'ne', name: "न्यू इंग्लैंड", crops: "मछली, लकड़ी, जहाज़; छोटे पारिवारिक खेत", labor: "परिवार; गिने-चुने दास", ex: "नगर सभाएँ; प्यूरिटन कस्बे" },
  { key: 'mid', name: "मध्य कॉलोनियाँ", crops: "गेहूँ और अन्य अनाज, आटा", labor: "परिवार, काश्तकार, नौकर", ex: "सबसे विविध: डच, अंग्रेज़, जर्मन, स्कॉट्स-आयरिश, क्वेकर" },
  { key: 'ches', name: "चेसापीक और उत्तरी कैरोलाइना", crops: 'tobacco', labor: "गिरमिटिया नौकर, फिर दास बनाए गए अफ़्रीकी", ex: "हाउस ऑफ़ बर्गेसेज़ (1619): बागान मालिक" },
  { key: 'south', name: "दक्षिणी अटलांटिक तट", crops: "चावल और नील", labor: "दास बनाए गए अफ़्रीकी, दक्षिण कैरोलाइना में अश्वेत बहुमत", ex: "गुल्ला भाषा और संस्कृति" },
  { key: 'bwi', name: "ब्रिटिश वेस्ट इंडीज़", crops: 'sugar', labor: "दास बनाए गए अफ़्रीकी, विशाल बहुमत", ex: "बारबाडोस 1627; जमैका 1655" },
];
export const BURGESSES = 1619, HEADRIGHT = 50, MAYFLOWER = 1620, TOLERATION = 1649, FUNDAMENTAL = 1639, CHARTER_PRIV = 1701;
export const SC_BLACK_MAJORITY = 1708;                // South Carolina's population was majority Black by about 1708
export const foundedBy = y => COLONIES.filter(c => c[2] <= y).length;

// ---------- 2.4 transatlantic trade: the legs of the trade, with their cargoes ----------
export const TRADE = { run: 30 };
// [from, to, cargo, points ([lon, lat]), offset in the run]; the Middle Passage is one leg among them
export const LEGS = [
  { key: 'out', from: "ब्रिटेन", to: "पश्चिम अफ़्रीका", cargo: "कपड़ा, बंदूकें, लोहा, मोती", pts: [[-3, 51], [-14, 40], [-18, 22], [-12, 9], [-1, 5]], off: 0 },
  { key: 'mp', from: "पश्चिम अफ़्रीका", to: "ब्रिटिश वेस्ट इंडीज़", cargo: "दास बनाए गए अफ़्रीकी (मध्य मार्ग)", pts: [[-1, 5], [-20, 7], [-45, 12], [-62, 15], [-77, 18]], off: 1 / 6 },
  { key: 'sugar', from: "वेस्ट इंडीज़", to: "ब्रिटेन", cargo: "चीनी, शीरा", pts: [[-77, 18], [-70, 28], [-50, 40], [-25, 48], [-5, 50.5]], off: 2 / 6 },
  { key: 'molasses', from: "वेस्ट इंडीज़", to: "न्यू इंग्लैंड", cargo: "शीरा (रम के लिए)", pts: [[-77, 18], [-74, 26], [-72, 35], [-70.5, 41.5]], off: 3 / 6 },
  { key: 'rum', from: "न्यू इंग्लैंड", to: "पश्चिम अफ़्रीका", cargo: 'rum', pts: [[-70.5, 41.5], [-55, 35], [-30, 20], [-12, 10], [-1, 5]], off: 4 / 6 },
  { key: 'tobacco', from: "चेसापीक", to: "ब्रिटेन", cargo: "तंबाकू, चावल, नील, नौसैनिक सामग्री", pts: [[-76, 37], [-60, 42], [-35, 49], [-5, 51]], off: 5 / 6 },
];
export const tradeU = (c, k) => frac(c / TRADE.run * 2 + LEGS[k].off);   // each ship makes its crossing twice a run
// the Navigation Acts and the laws of mercantilism (dates of passage)
export const ACTS = [
  [1651, "नौवहन अधिनियम", "माल इंग्लैंड और उसकी कॉलोनियों में केवल अंग्रेज़ी जहाज़ों से आए (निशाना डच थे)"],
  [1660, "नौवहन अधिनियम", "सूचीबद्ध माल (चीनी, तंबाकू, कपास, नील …) केवल इंग्लैंड या उसकी कॉलोनियों को भेजा जाए"],
  [1663, "स्टेपल अधिनियम", "कॉलोनियों के लिए यूरोपीय माल इंग्लैंड से होकर गुज़रे"],
  [1673, "प्लांटेशन ड्यूटी अधिनियम", "कॉलोनियों के बीच भेजे गए सूचीबद्ध माल पर शुल्क; अमेरिका में सीमा-शुल्क अधिकारी"],
  [1696, "नौवहन अधिनियम", "उप-नौसेना अदालतें; उसी वर्ष व्यापार मंडल की स्थापना"],
  [1699, "ऊन अधिनियम", "कॉलोनी के ऊनी कपड़ों का निर्यात नहीं"],
  [1732, "हैट अधिनियम", "कॉलोनी की टोपियों का निर्यात नहीं"],
  [1733, "शीरा अधिनियम", "विदेशी (फ़्रांसीसी) शीरे पर छह पेंस प्रति गैलन का शुल्क; खूब बचा जाता था"],
  [1750, "लोहा अधिनियम", "कॉलोनियों में नई स्लिटिंग मिलें या भट्टियाँ नहीं; कच्चा लोहा ब्रिटेन को"],
];
export const DOMINION = { from: 1686, to: 1689, governor: "सर एडमंड एंड्रोस" };
export const GLORIOUS = 1688;

// ---------- 2.5 interactions: conflicts and alliances, lit in turn ----------
export const MEET = { run: 60, from: 1607, to: 1754 };   // slow enough to read each event's note as it lights
export const meetYear = c => yearOf(c, MEET.run, MEET.from, MEET.to);
// [name, years, start, end, lon, lat, kind: 'war' | 'pact', note]
export const EVENTS = [
  ["पहला अंग्रेज़-पोहाटन युद्ध", '1610–1614', 1610, 1614, -76.9, 37.4, 'war', "पोकाहोंटस के जॉन रॉल्फ़ से विवाह (1614) के साथ समाप्त"],
  ["1622 का पोहाटन हमला", '1622', 1622, 1632, -77.2, 37.5, 'war', "ओपेचानकैनो के योद्धाओं ने लगभग 347 उपनिवेशियों को मार डाला, कॉलोनी का एक चौथाई"],
  ["पीक्वॉट युद्ध", '1636–1638', 1636, 1638, -71.97, 41.36, 'war', "मिस्टिक नरसंहार (1637): लगभग 400–700 पीक्वॉट मारे गए"],
  ["तीसरा अंग्रेज़-पोहाटन युद्ध", '1644–1646', 1644, 1646, -77.0, 37.1, 'war', "ओपेचानकैनो पकड़ा और मारा गया; पोहाटन को कर देने वाला बनाया गया"],
  ["बीवर युद्ध", "लगभग 1640 के दशक–1701", 1640, 1701, -77.5, 43.0, 'war', "हॉडेनोसौनी (इरोक्वॉइस) फ़र के व्यापार के लिए प्रतिद्वंद्वियों से लड़ते हैं"],
  ["मेटाकॉम (राजा फ़िलिप) का युद्ध", '1675–1676', 1675, 1678, -71.27, 41.67, 'war', "लगभग एक दर्जन कस्बे नष्ट; हज़ारों मारे गए, बंदी गुलामी में बेचे गए"],
  ["बेकन का विद्रोह", '1676', 1676, 1677, -76.78, 37.21, 'war', "नैथेनियल बेकन के अनुयायी मूल निवासियों पर हमला करते हैं, फिर जेम्सटाउन जला देते हैं"],
  ["कोवेनेंट चेन", '1677', 1677, 1754, -73.75, 42.65, 'pact', "न्यूयॉर्क और हॉडेनोसौनी: दशकों तक नवीनीकृत होता गठबंधन"],
  ["पुएब्लो विद्रोह", '1680', 1680, 1692, -105.94, 35.69, 'war', "पोपे का विद्रोह स्पेनियों को 12 वर्षों के लिए न्यू मैक्सिको से बाहर कर देता है"],
  ["मॉन्ट्रियल की महान शांति", '1701', 1701, 1754, -73.57, 45.5, 'pact', "न्यू फ़्रांस और 39 मूल निवासी राष्ट्र शांति करते हैं"],
  ["टस्कारोरा युद्ध", '1711–1715', 1711, 1715, -77.4, 35.6, 'war', "टस्कारोरा पराजित; कई हॉडेनोसौनी से जुड़ने उत्तर चले जाते हैं"],
  ["यामासी युद्ध", '1715–1717', 1715, 1717, -80.7, 32.5, 'war', "दक्षिण कैरोलाइना लगभग ढह गया; मूल निवासियों का दास-व्यापार घटा"],
  ["वॉकिंग परचेज़", '1737', 1737, 1754, -75.2, 40.65, 'pact', "पेंसिल्वेनिया लेनापे (डेलावेयर) की लगभग 1.2 मिलियन एकड़ ज़मीन ले लेता है"],
];
export const WALK = { acres: 1.2e6, deed: 1686, walk: 1737 };
export const POWHATAN_1622 = 347;
// the event the map follows at year y: the latest begun, for up to 20 years after it began
export const activeEvent = y => { let e = null; for (const ev of EVENTS) if (y >= ev[2] && y < ev[2] + 20 && (!e || ev[2] >= e[2])) e = ev; return e; };
// two movements the map follows along a route: [lon, lat] points, the years the march begins and ends (and, for the
// retreat, the years of the return). The Spanish survivors of the Pueblo Revolt fell back down the Rio Grande to El Paso
// (1680) and Diego de Vargas led the reconquest north from there (1692–1693: NPS, El Camino Real de Tierra Adentro);
// Tuscarora refugees moved north to the Haudenosaunee from 1713 and were adopted as its sixth nation about 1722
// (NCpedia, "Tuscarora War"; Haudenosaunee Confederacy).
export const RETREAT = { pts: [[-105.94, 35.69], [-106.6, 34.6], [-106.85, 33.2], [-106.49, 31.76]], go: [1680, 1681], back: [PUEBLO.back, 1693] };
export const TUSCARORA = { pts: [[-77.4, 35.6], [-77.9, 37.6], [-77.6, 39.6], [-76.6, 41.4], [-75.6, 42.9]], go: [1713, 1722] };

// ---------- 2.6 slavery: the Black share of the population by region (Census, Series Z 1–19) ----------
export const SLAVE = { run: 32, from: 1620, to: 1760 };
export const slaveYear = c => yearOf(c, SLAVE.run, SLAVE.from, SLAVE.to);
// per cent of each region's population that was Black, every twenty years
export const SHARE = {
  ne: [[1620, 0], [1640, 1.5], [1660, 1.8], [1680, 0.7], [1700, 1.8], [1720, 2.3], [1740, 2.9], [1760, 2.8]],
  mid: [[1620, 0], [1640, 10.5], [1660, 11.1], [1680, 10.1], [1700, 6.9], [1720, 10.5], [1740, 7.5], [1760, 6.8]],
  south: [[1620, 0], [1640, 1.8], [1660, 4.7], [1680, 7.3], [1700, 21.5], [1720, 28.1], [1740, 31.6], [1760, 39.7]],
};
export const share = (k, y) => lerpTable(SHARE[k], y);
// the transatlantic slave trade, 1501–1866 (SlaveVoyages estimates)
export const TRADE_TOTAL = { embarked: 12.5e6, landed: 10.7e6, northAmerica: 388747 };
export const NA_SHARE = TRADE_TOTAL.northAmerica / TRADE_TOTAL.landed;   // under 4 per cent
// the laws that made slavery racial and hereditary, and the resistance to it: [year, place, text, kind]
export const LAWS = [
  [1619, "वर्जीनिया", "“20. और कुछ” अफ़्रीकी पॉइंट कम्फ़र्ट पर उतारे गए", 'event'],
  [1661, "बारबाडोस", "दास संहिता: दक्षिण कैरोलाइना और जमैका की संहिताओं का नमूना", 'law'],
  [1662, "वर्जीनिया", "बच्चा दास या स्वतंत्र वैसा ही होता है जैसी उसकी माँ", 'law'],
  [1664, "मैरीलैंड", "आजीवन दासता (durante vita), और बच्चों के लिए भी", 'law'],
  [1667, "वर्जीनिया", "बपतिस्मा से दास मुक्त नहीं होता", 'law'],
  [1691, "वर्जीनिया", "अंतरनस्लीय विवाह प्रतिबंधित; मुक्त किए गए लोगों को जाना होगा", 'law'],
  [1705, "वर्जीनिया", "दास संहिता: दास बनाए गए लोग संपत्ति के रूप में", 'law'],
  [1712, "न्यूयॉर्क", "न्यूयॉर्क शहर में एक विद्रोह", 'revolt'],
  [1738, 'Florida', "फ़ोर्ट मोज़े: भाग निकलने वालों के लिए एक स्वतंत्र अश्वेत बस्ती", 'revolt'],
  [1739, "साउथ कैरोलाइना", "स्टोनो विद्रोह", 'revolt'],
  [1740, "साउथ कैरोलाइना", "नीग्रो अधिनियम: इकट्ठा होना, पैसा कमाना या पढ़ना सीखना मना", 'law'],
  [1741, "न्यूयॉर्क", "कथित षड्यंत्र: दर्जनों को फाँसी", 'revolt'],
];
export const STONO = { date: "9 सितंबर 1739", river: "स्टोनो नदी", miles: 20, leader: "जेमी (कभी-कभी कैटो कहा जाता)", start: 20, peak: 80, whites: '20–25', rebels: '35–50' };
export const GEORGIA_BAN = { banned: 1735, legal: 1751 };
export const ROYAL_AFRICAN = { chartered: 1672, monopolyEnds: 1698 };
export const SERVANTS = "आधे से दो-तिहाई के बीच";   // of white immigrants, 1630–1776, came under indenture (Library of Congress)

// ---------- 2.7 society and culture: Whitefield preaching, a press printing ----------
// phase: where in its run the scene starts, so the chapter's one still moment (main.js) finds the crowd full and the ship in
export const AWAKE = { run: 20, crowd: 120, heard: 30000, phase: 0.5 };   // Franklin: Whitefield could be heard by more than 30,000 (Philadelphia, 1739)
export const awakeU = c => frac(c / AWAKE.run + AWAKE.phase);
export const crowdF = c => { const u = awakeU(c); return AWAKE.crowd * (u < 0.5 ? smooth(0.02, 0.42, u) : 1 - smooth(0.6, 0.96, u)); };   // unrounded, for the figure
export const crowdAt = c => Math.round(crowdF(c));
export const PRESS = { per: 4 };                       // sheets per run: the press's platen comes down once a sheet
export const CULTURE = [
  [1636, "हार्वर्ड कॉलेज की स्थापना"], [1647, "मैसाचुसेट्स का स्कूल कानून (50 परिवारों वाले कस्बे एक स्कूल रखें)"], [1662, "हाफ़वे कोवेनेंट"],
  [1687, "न्यूटन, प्रिंसिपिया"], [1689, "लॉक, सरकार पर दो निबंध (तिथि 1690)"], [1692, "सेलम डायन मुक़दमे: 20 को फाँसी"],
  [1693, "विलियम एंड मैरी कॉलेज"], [1701, "येल कॉलेज"], [1704, "बोस्टन न्यूज़-लेटर, पहला टिकाऊ औपनिवेशिक समाचार-पत्र"],
  [1732, "फ़्रैंकलिन, पुअर रिचर्ड्स अल्मनैक (1733 का पहला अंक)"], [1734, "नॉर्थैम्प्टन में एडवर्ड्स का पुनर्जागरण (1734–35)"], [1735, "ज़ेंगर मुक़दमा"],
  [1739, "व्हाइटफ़ील्ड का पहला महान अमेरिकी दौरा (1739–40)"], [1741, "एडवर्ड्स, “क्रुद्ध ईश्वर के हाथों में पापी”"], [1746, "कॉलेज ऑफ़ न्यू जर्सी (प्रिंसटन), एक न्यू लाइट कॉलेज"],
];
export const SALEM = { year: 1692, executed: 20, hanged: 19 };
export const ZENGER = { year: 1735, lawyer: "एंड्रयू हैमिल्टन" };
export const KNOWLES = 1747;

// ---------- 2.8 the period on one strip: a timeline and the population curve ----------
export const LINE = { run: 30, from: 1600, to: 1760 };
export const lineYear = c => yearOf(c, LINE.run, LINE.from, LINE.to);
// [from, to, name, row]: row 0 settlement, 1 conflict with Native peoples, 2 imperial wars, 3 empire and trade, 4 culture
export const SPANS = [
  [1607, 1607, "जेम्सटाउन", 0], [1620, 1620, "प्लिमथ", 0], [1630, 1630, "मैसाचुसेट्स बे", 0], [1634, 1634, "मैरीलैंड", 0], [1664, 1664, "न्यूयॉर्क", 0],
  [1681, 1681, "पेंसिल्वेनिया", 0], [1732, 1732, "जॉर्जिया", 0],
  [1622, 1622, "1622 का हमला", 1], [1636, 1638, "पीक्वॉट युद्ध", 1], [1675, 1676, "मेटाकॉम का युद्ध", 1], [1676, 1676, "बेकन", 1], [1680, 1692, "पुएब्लो विद्रोह", 1], [1715, 1717, "यामासी युद्ध", 1],
  [1689, 1697, "राजा विलियम का युद्ध", 2], [1702, 1713, "रानी ऐन का युद्ध", 2], [1744, 1748, "राजा जॉर्ज का युद्ध", 2], [1754, 1760, "फ़्रांसीसी और भारतीय युद्ध", 2],
  [1651, 1651, "नौवहन अधिनियम", 3], [1660, 1663, "1660, 1663 के अधिनियम", 3], [1686, 1689, "न्यू इंग्लैंड का डोमिनियन", 3], [1721, 1754, "हितकर उपेक्षा", 3], [1733, 1733, "शीरा अधिनियम", 3],
  [1692, 1692, "सेलम", 4], [1730, 1745, "महान जागरण", 4], [1735, 1735, "ज़ेंगर", 4], [1739, 1739, "स्टोनो", 4],
];
export const WARS = [["राजा विलियम का युद्ध", 1689, 1697, "ऑग्सबर्ग लीग का युद्ध"], ["रानी ऐन का युद्ध", 1702, 1713, "स्पेनी उत्तराधिकार का युद्ध; यूट्रेख्ट की संधि"], ["राजा जॉर्ज का युद्ध", 1744, 1748, "ऑस्ट्रियाई उत्तराधिकार का युद्ध; लुइसबर्ग 1745 में लिया गया, 1748 में लौटाया गया"], ["फ़्रांसीसी और भारतीय युद्ध", 1754, 1763, "सात वर्षीय युद्ध (1756–1763)"]];
export const ALBANY = 1754;
