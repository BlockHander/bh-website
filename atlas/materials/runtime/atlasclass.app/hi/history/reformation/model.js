// Age of Reformation, c. 1450–1648: every date, number and name the pages, plates, readouts and questions use, and the
// clock of each scene. Pure functions; every loop closes on its scene's run. Dates: Britannica and the standard textbook
// chronology. The Thirty Years' War's toll: Britannica ("The Thirty Years' War and the Peace of Westphalia": a fall of
// 15–20 percent, from about 20 million to 16 or 17 million). Witch trials: Brian Levack, The Witch-Hunt in Early Modern
// Europe, 3rd ed. (2006): about 90,000 prosecutions and 45,000 executions, about three-quarters of the accused women.
// Luther in print: Mark U. Edwards Jr., Printing, Propaganda, and Martin Luther (1994). The territories are schematic:
// the official faith of each ruler, by modern country and a few lines of latitude and longitude, each spreading from a
// seed between two dates. Where historians differ the pages say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));

export const PERIOD = { from: 1450, to: 1648, examShare: '10–15%' };
export const TOPICS = [
  ['2.1', "16वीं और 17वीं सदी की चुनौतियों और घटनाक्रमों को संदर्भ में समझना"], ['2.2', "लूथर और प्रोटेस्टेंट धर्म-सुधार"],
  ['2.3', "प्रोटेस्टेंट सुधार जारी रहता है"], ['2.4', "धर्म-युद्ध"], ['2.5', "कैथोलिक सुधार"],
  ['2.6', "16वीं सदी का समाज और राजनीति"], ['2.7', "16वीं सदी की कला: मैनरिज़्म और बारोक कला"],
  ['2.8', "धर्म-सुधार के युग और धर्म-युद्धों में कार्य-कारण"],
];

// ---------- the dates the pages quote ----------
export const LUTHER = { born: 1483, theses: 1517, leipzig: 1519, treatises: 1520, bull: 1520, excommunicated: 1521, worms: 1521, testament: 1522, bible: 1534, married: 1525, died: 1546 };
export const GERMANY = { peasants: [1524, 1525], twelveArticles: 1525, confession: 1530, schmalkaldic: 1531, war: [1546, 1547], muhlberg: 1547, augsburg: 1555 };
export const SWISS = { zurich: 1523, kappel: 1531, marburg: 1529, institutes: 1536, geneva: 1541, ordinances: 1541, servetus: 1553, calvinDied: 1564, grebel: 1525, schleitheim: 1527, munster: [1534, 1535] };
export const ENGLAND = { supremacy: 1534, dissolution: [1536, 1541], prayerBook: 1549, mary: [1553, 1558], settlement: 1559, articles: 1563, scotland: 1560, tyndale: 1526, kingJames: 1611 };
export const FRANCE = { placards: 1534, vassy: 1562, wars: [1562, 1598], bartholomew: 1572, henrys: [1585, 1589], henry4: 1589, converts: 1593, nantes: 1598, henry4Died: 1610 };
export const HABSBURG = { charlesEmperor: 1519, charlesAbdicates: 1556, spain: 1516, pavia: 1525, mohacs: 1526, sackRome: 1527, vienna: 1529, cateau: 1559, lepanto: 1571, armada: 1588, portugal: [1580, 1640] };
export const DUTCH = { revolt: 1568, brill: 1572, utrecht: 1579, abjuration: 1581, truce: [1609, 1621], recognized: 1648 };
export const POLAND = { warsaw: 1573 };
export const THIRTY = { prague: 1618, whiteMountain: 1620, danish: [1625, 1629], restitution: 1629, gustavus: 1630, breitenfeld: 1631, lutzen: 1632, nordlingen: 1634, praguePeace: 1635, france: 1635, rocroi: 1643, westphalia: 1648 };
export const CATHOLIC = { consilium: 1537, ursulines: 1535, jesuits: 1540, inquisition: 1542, index: 1559, tridentineIndex: 1564, teresa: 1562, xavier: 1542, japan: 1549, gesu: 1584 };
export const SOCIETY = { pizan: 1405, malleus: 1486, carolina: 1532, poorLaw: 1601, bruegel: 1559 };
export const ART = [
  { key: 'parmigianino', who: "पार्मिजानिनो", what: "लंबी गर्दन वाली मैडोना", when: "c. 1535–1540", style: 'Mannerist' },
  { key: 'greco', who: "एल ग्रेको", what: "ओर्गाज़ के काउंट की अंत्येष्टि", when: '1586–1588', style: 'Mannerist' },
  { key: 'caravaggio', who: "कारावाज्जियो", what: "संत मैथ्यू का आह्वान", when: '1599–1600', style: 'Baroque' },
  { key: 'gentileschi', who: "आर्टेमीज़िया जेंतिलेस्की", what: "जूडिथ होलोफ़र्नीज़ का वध करती हुई", when: "c. 1620", style: 'Baroque' },
  { key: 'rubens', who: "पीटर पॉल रूबेन्स", what: "मारी द मेदिसी चित्र-शृंखला", when: '1622–1625', style: 'Baroque' },
  { key: 'bernini', who: "जान लोरेंत्सो बेर्निनी", what: "संत पीटर का बाल्डाकिन", when: '1623–1634', style: 'Baroque' },
  { key: 'teresa', who: "जान लोरेंत्सो बेर्निनी", what: "संत टेरेसा की परमानंद-अवस्था", when: '1647–1652', style: 'Baroque' },
];
export const art = k => ART.find(a => a.key === k);

// ---------- the war's toll in the Holy Roman Empire (Britannica), and the witch trials (Levack) ----------
export const TOLL = { before: 20, after: [16, 17], pct: [15, 20] };   // million people; percent
export const WITCH = { peak: [1580, 1650], tried: 90000, executed: 45000, women: 0.75, oldExecuted: 60000 };
export const PRINT = { rivals: 17, span: [1518, 1525] };   // Edwards: Luther's German works outnumbered those of the next 17 publicists combined

// ---------- the map tiles ----------
const is = (...cs) => t => cs.includes(t.country);
const IN = (t, lo0, lo1, la0, la1) => t.lon >= lo0 && t.lon < lo1 && t.lat >= la0 && t.lat < la1;
const sparse = t => (t.r + 2 * t.c) % 3 === 0;   // every third tile: a mixed land (nobles, towns, pockets), drawn scattered
const westGer = t => t.lon < 8.6 && t.lat < 52.6;   // the Rhineland prince-bishops: Cologne, Trier, Mainz, Münster
const transyl = t => t.country === 'Romania' && t.lat >= 45.6 && t.lon < 25.8;
const crimea = t => t.country === 'Ukraine' && t.lat < 46.3 && t.lon > 32.5;
const palat = t => t.country === 'Germany' && IN(t, 7.5, 8.95, 49, 50.1);
const franche = t => t.country === 'France' && IN(t, 5.2, 7.2, 46.2, 47.9);
const milan = t => t.country === 'Italy' && IN(t, 8.5, 10.4, 44.7, 46.6);
const naples = t => t.country === 'Italy' && ((t.lat < 41.9 && t.lon > 13.3) || (t.lat < 41.2 && t.lon > 12.5) || t.lat < 38.4 || (t.lon < 10 && t.lat < 41.4));   // with Sicily and Sardinia
const royalHungary = t => ["स्लोवाकिया", "क्रोएशिया"].includes(t.country) || (t.country === 'Hungary' && (t.lon < 17.8 || t.lat >= 47.9));
const otHungary = t => t.country === 'Hungary' && !royalHungary(t);
const prussia = t => (t.country === 'Poland' && IN(t, 19.2, 22.9, 53.4, 56)) || (t.country === 'Russia' && t.lon < 23);

// the cover: the official faith of each land, 1500–1648 (creed keys: prot red, cath blue, orth dark, islam dark)
export const CONF = { run: 36, from: 1500, to: 1648 };
export const confYear = c => CONF.from + (CONF.to - CONF.from) * arc(frac(c / CONF.run));
export const CREEDS = {
  prot: { name: "प्रोटेस्टेंट", title: "प्रोटेस्टेंट चर्च ", sub: "1517 से देश-दर-देश स्थापित" },
  cath: { name: "कैथोलिक", title: "कैथोलिक चर्च ", sub: "1500 में संपूर्ण पश्चिमी ईसाई जगत" },
  orth: { name: "ऑर्थोडॉक्स ", title: "ऑर्थोडॉक्स ईसाइयत", sub: "मस्कोवी, और उस्मानी शासन के अधीन ईसाई" },
  islam: { name: "मुस्लिम", title: "उस्मानी और मुस्लिम भूमियाँ", sub: "सुल्तान का साम्राज्य और उत्तरी अफ़्रीका" },
};
// mixed: the Protestants were a minority or a nobility among Catholics, so both show (the Protestant tiles scattered)
export const FAITHS = [
  { creed: 'prot', name: "सैक्सनी और उत्तरी जर्मनी", d0: 1520, d1: 1555, seed: [12.65, 51.87], where: t => t.country === 'Germany' && t.lat >= 50.3 && !westGer(t) },
  { creed: 'prot', name: "ड्यूकल प्रशिया", d0: 1525, d1: 1526, seed: [20.51, 54.71], where: prussia },
  { creed: 'prot', name: "ज़्यूरिख़, बर्न, बाज़ेल और जिनेवा", d0: 1523, d1: 1536, seed: [8.54, 47.37], where: t => t.country === 'Switzerland' && (t.lat > 47.1 || t.lon < 7.4) },
  { creed: 'prot', name: "लिवोनिया (रीगा, तालिन)", d0: 1523, d1: 1530, seed: [24.1, 56.95], where: is("एस्टोनिया", "लातविया") },
  { creed: 'prot', name: "स्वीडन और फ़िनलैंड", d0: 1527, d1: 1544, seed: [18.07, 59.33], where: is("स्वीडन", "फ़िनलैंड") },
  { creed: 'prot', name: "वुर्टेमबर्ग और पैलेटिनेट", d0: 1534, d1: 1563, seed: [9.18, 48.78], where: t => t.country === 'Germany' && IN(t, 7.5, 10.2, 48.3, 50.3) },
  { creed: 'prot', name: "इंग्लैंड और वेल्स", d0: 1534, d1: 1559, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' && t.lat < 55 && t.lon > -5.4 },
  { creed: 'prot', name: "डेनमार्क और नॉर्वे", d0: 1536, d1: 1537, seed: [12.57, 55.68], where: is("डेनमार्क", "नॉर्वे") },
  { creed: 'prot', name: "स्कॉटलैंड", d0: 1560, d1: 1561, seed: [-3.19, 55.95], where: t => t.country === 'United Kingdom' && t.lat >= 55 },
  { creed: 'prot', name: "डच गणराज्य", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("नीदरलैंड") },
  { creed: 'prot', name: "बोहेमिया", d0: 1520, d1: 1550, e0: 1620, e1: 1627, seed: [14.42, 50.09], where: is('Czechia') },
  { creed: 'prot', name: "ऑस्ट्रियाई सामंत", mixed: true, d0: 1525, d1: 1560, e0: 1598, e1: 1628, seed: [16.37, 48.21], where: t => t.country === 'Austria' && sparse(t) },
  { creed: 'prot', name: "ह्यूगनॉट फ़्रांस", mixed: true, d0: 1555, d1: 1572, seed: [-1.15, 46.16], where: t => t.country === 'France' && t.lat > 43 && t.lat < 46.6 && t.lon < 4.6 && sparse(t) },
  { creed: 'prot', name: "पोलैंड और लिथुआनिया के सामंत", mixed: true, d0: 1548, d1: 1573, e0: 1600, e1: 1648, seed: [21.01, 52.23], where: t => ['Poland', "लिथुआनिया"].includes(t.country) && !prussia(t) && sparse(t) },
  { creed: 'prot', name: "ट्रांसिल्वेनिया और पूर्वी हंगरी", mixed: true, d0: 1545, d1: 1568, seed: [23.6, 46.77], where: t => (transyl(t) || (t.country === 'Hungary' && t.lon > 20.4)) && sparse(t) },
  { creed: 'cath', name: "पश्चिमी ईसाई जगत", d0: 1400, d1: 1400, seed: [12.5, 41.9], where: t => ['Spain', "पुर्तगाल", 'France', 'Italy', 'Belgium', "नीदरलैंड", "आयरलैंड", 'Germany', 'Austria', 'Switzerland', 'Czechia', "स्लोवाकिया", 'Poland', "लिथुआनिया", "लातविया", "एस्टोनिया", 'United Kingdom', "डेनमार्क", "नॉर्वे", "स्वीडन", "फ़िनलैंड", "क्रोएशिया", "स्लोवेनिया", 'Hungary'].includes(t.country) || prussia(t) || transyl(t) },
  { creed: 'orth', name: "ऑर्थोडॉक्स भूमियाँ", d0: 1400, d1: 1400, seed: [37.62, 55.75], where: t => (['Russia', "बेलारूस", 'Ukraine', 'Moldova', 'Romania', "बुल्गारिया", "सर्बिया", "मैसेडोनिया", 'Greece', "मोंटेनेग्रो", "जॉर्जिया", "आर्मीनिया", "साइप्रस", "उत्तरी साइप्रस"].includes(t.country) && !prussia(t) && !transyl(t) && !crimea(t)) },
  { creed: 'islam', name: "मुस्लिम भूमियाँ", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', "अल्बानिया", "बोस्निया और हर्ज़े.", "कोसोवो", "मोरक्को", 'Algeria', "ट्यूनीशिया", "सीरिया", "लेबनान", "जॉर्डन", "इराक़", 'Iran', "अज़रबैजान", "कज़ाख़स्तान"].includes(t.country) || crimea(t) },
];
export const CONF_SITES = [
  { key: 'rome', name: "रोम", y: 1400, lon: 12.5, lat: 41.9, creed: 'cath' },
  { key: 'wittenberg', name: "विटेनबर्ग", y: 1517, lon: 12.65, lat: 51.87, creed: 'prot' },
  { key: 'zurich', name: "ज़्यूरिख़", y: 1523, lon: 8.54, lat: 47.37, creed: 'prot' },
  { key: 'geneva', name: "जिनेवा", y: 1541, lon: 6.14, lat: 46.2, creed: 'prot' },
  { key: 'trent', name: "त्रेंत", y: 1545, lon: 11.12, lat: 46.07, creed: 'cath' },
  { key: 'augsburg', name: "ऑग्सबर्ग", y: 1555, lon: 10.9, lat: 48.37, creed: 'cath' },
  { key: 'munster', name: "मुंस्टर", y: 1648, lon: 7.63, lat: 51.96, creed: 'cath' },
];
export const FAITH_NOW = y => FAITHS.filter(r => r.creed === 'prot' && r.d0 <= y).sort((a, b) => a.d0 - b.d0).map(r => r.name);
export const protLost = y => FAITHS.filter(r => r.creed === 'prot' && r.e0 !== undefined && r.e0 <= y).map(r => r.name);

// ---------- 2.1 the political map: Charles V's inheritance, France, and the Ottomans, 1480–1560 ----------
export const CTX = { run: 36, from: 1480, to: 1560 };
export const ctxYear = c => CTX.from + (CTX.to - CTX.from) * arc(frac(c / CTX.run));
export const POWERS = {
  hab: { name: "हैब्सबर्ग", title: "हैब्सबर्ग भूमियाँ", sub: "चार्ल्स पंचम की विरासत, सम्राट 1519–1556" },
  fra: { name: 'France', title: "फ़्रांस का राज्य", sub: "वालोआ राजा, हैब्सबर्गों के प्रतिद्वंद्वी" },
  ott: { name: "उस्मानी", title: "उस्मानी साम्राज्य", sub: "सुलेमान प्रथम, सुल्तान 1520–1566" },
};
export const RULE = [
  { pow: 'hab', name: "ऑस्ट्रिया (हैब्सबर्ग की वंशानुगत भूमियाँ)", d0: 1400, d1: 1400, seed: [16.37, 48.21], where: is('Austria', "स्लोवेनिया") },
  { pow: 'hab', name: "बर्गंडियन नीदरलैंड", d0: 1482, d1: 1483, seed: [4.35, 50.85], where: is("नीदरलैंड", 'Belgium') },
  { pow: 'hab', name: "फ़्रांश-कोंते", d0: 1493, d1: 1494, seed: [6.02, 47.24], where: franche },
  { pow: 'hab', name: "स्पेन, नेपल्स, सिसिली और सार्डीनिया", d0: 1516, d1: 1518, seed: [-4.72, 41.65], where: t => t.country === 'Spain' || naples(t) },
  { pow: 'hab', name: "बोहेमिया और शाही हंगरी", d0: 1526, d1: 1527, seed: [14.42, 50.09], where: t => t.country === 'Czechia' || royalHungary(t) },
  { pow: 'hab', name: "मिलान", d0: 1535, d1: 1536, seed: [9.19, 45.46], where: milan },
  { pow: 'fra', name: 'France', d0: 1400, d1: 1400, seed: [2.35, 48.86], where: t => t.country === 'France' && !franche(t) && !(t.lon < -1 && t.lat > 47) },
  { pow: 'fra', name: "ब्रिटनी", d0: 1491, d1: 1492, seed: [-1.68, 48.11], where: t => t.country === 'France' && t.lon < -1 && t.lat > 47 },
  { pow: 'ott', name: "अनातोलिया, थ्रेस, यूनान और बुल्गारिया", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', 'Greece', "बुल्गारिया", "मैसेडोनिया"].includes(t.country) && !(t.country === 'Turkey' && t.lon > 38) },
  { pow: 'ott', name: "सर्बिया, बोस्निया और अल्बानिया", d0: 1459, d1: 1479, seed: [20.46, 44.82], where: is("सर्बिया", "कोसोवो", "बोस्निया और हर्ज़े.", "अल्बानिया", "मोंटेनेग्रो") },
  { pow: 'ott', name: "क्रीमिया (एक आश्रित ख़ानत)", d0: 1475, d1: 1476, seed: [34.1, 44.95], where: crimea },
  { pow: 'ott', name: "वालाचिया और मोल्दावीया (आश्रित राज्य)", d0: 1476, d1: 1504, seed: [26.1, 44.43], where: t => (t.country === 'Romania' && !transyl(t)) || t.country === 'Moldova' },
  { pow: 'ott', name: "पूर्वी अनातोलिया और सीरिया", d0: 1514, d1: 1517, seed: [37.16, 36.2], where: t => ['Turkey', "सीरिया", "लेबनान", "जॉर्डन"].includes(t.country) },
  { pow: 'ott', name: "अल्जीयर्स", d0: 1516, d1: 1529, seed: [3.06, 36.75], where: t => t.country === 'Algeria' && t.lat > 34.5 },
  { pow: 'ott', name: "रोड्स", d0: 1522, d1: 1523, seed: [28.22, 36.43], where: t => t.country === 'Greece' && t.lon > 27.6 && t.lat < 36.6 },
  { pow: 'ott', name: "मध्य हंगरी", d0: 1526, d1: 1543, seed: [18.68, 45.99], where: otHungary },
  { pow: 'ott', name: "इराक़", d0: 1534, d1: 1535, seed: [44.37, 33.31], where: is("इराक़") },
  { pow: 'ott', name: "ट्रांसिल्वेनिया (एक सामंत राज्य)", d0: 1541, d1: 1542, seed: [23.6, 46.77], where: transyl },
];
export const CTX_SITES = [
  { key: 'worms', name: "वर्म्स", y: 1521, lon: 8.36, lat: 49.63, pow: 'hab', note: "सम्राट के सामने लूथर" },
  { key: 'pavia', name: "पाविया", y: 1525, lon: 9.16, lat: 45.19, pow: 'hab', note: "चार्ल्स पंचम की सेना फ़्रांसिस प्रथम को बंदी बना लेती है" },
  { key: 'mohacs', name: "मोहाच", y: 1526, lon: 18.68, lat: 45.99, pow: 'ott', note: "सुलेमान हंगरी की सेना को नष्ट कर देता है" },
  { key: 'rome', name: "रोम", y: 1527, lon: 12.5, lat: 41.9, pow: 'hab', note: "चार्ल्स पंचम के बिना वेतन के सैनिक नगर को लूट लेते हैं" },
  { key: 'vienna', name: "वियना", y: 1529, lon: 16.37, lat: 48.21, pow: 'ott', note: "उस्मानी घेराबंदी विफल होती है" },
];
export const ctxEvent = y => { let e = null; for (const v of CTX_SITES) if (v.y <= y + 1e-6) e = v; return e; };
export const ruledNow = (pow, y) => RULE.filter(r => r.pow === pow && r.d0 > CTX.from && r.d0 <= y).map(r => r.name);

// ---------- 2.2 Luther: the indulgence, the theses, the press ----------
export const PRESS = { run: 24, coins: 3, sheets: 6 };   // three coins drop each run; the press pulls a sheet every 4 s
export const coinU = (c, k) => frac(PRESS.coins * c / PRESS.run + k / PRESS.coins);
export const pullU = c => frac(PRESS.sheets * c / PRESS.run);
export const sheetU = (c, k) => frac(c / PRESS.run + k / PRESS.sheets);
// the year shown: 1517 → 1525 over the run, the pamphlets multiplying
export const pressYear = c => LUTHER.theses + (PRINT.span[1] - LUTHER.theses) * arc(frac(c / PRESS.run), 0.04, 0.85, 0.92);
export const DOCTRINE = [
  { key: 'faith', name: "केवल आस्था से मुक्ति", old: "आस्था और सत्कर्म, संस्कारों के साथ" },
  { key: 'scripture', name: "केवल धर्मग्रंथ", old: "धर्मग्रंथ और चर्च की परंपरा, जिसकी व्याख्या पोप और परिषदें करती हैं" },
  { key: 'priesthood', name: "सभी विश्वासियों का पुरोहितत्व", old: "अलग किए गए पुजारी, कृपा के मध्यस्थ" },
  { key: 'sacraments', name: "दो संस्कार: बपतिस्मा और प्रभु-भोज", old: "सात संस्कार" },
];

// ---------- 2.3 the branches of Protestantism, 1517–1600 (lut blue, ref red, ang dark) ----------
export const BRANCH = { run: 36, from: 1517, to: 1600 };
export const branchYear = c => BRANCH.from + (BRANCH.to - BRANCH.from) * arc(frac(c / BRANCH.run));
export const BRANCHES = {
  lut: { name: "लूथरवादी", title: "लूथरवादी चर्च", sub: "जर्मनी, स्कैंडिनेविया, बाल्टिक" },
  ref: { name: "सुधारवादी", title: "सुधारवादी (कैल्विनवादी) चर्च", sub: "ज़्यूरिख़ और जिनेवा से बाहर की ओर" },
  ang: { name: "एंग्लिकन", title: "इंग्लैंड का चर्च", sub: "राजा उसका सर्वोच्च शासक" },
};
export const BRANCH_RULE = [
  { br: 'lut', name: "सैक्सनी और उत्तरी जर्मनी", d0: 1520, d1: 1555, seed: [12.65, 51.87], where: t => t.country === 'Germany' && t.lat >= 50.3 && !westGer(t) },
  { br: 'lut', name: "ड्यूकल प्रशिया", d0: 1525, d1: 1526, seed: [20.51, 54.71], where: prussia },
  { br: 'lut', name: "लिवोनिया", d0: 1523, d1: 1530, seed: [24.1, 56.95], where: is("एस्टोनिया", "लातविया") },
  { br: 'lut', name: "स्वीडन और फ़िनलैंड", d0: 1527, d1: 1544, seed: [18.07, 59.33], where: is("स्वीडन", "फ़िनलैंड") },
  { br: 'lut', name: "वुर्टेमबर्ग", d0: 1534, d1: 1536, seed: [9.18, 48.78], where: t => t.country === 'Germany' && IN(t, 7.5, 10.2, 48.3, 50.3) && !palat(t) },
  { br: 'lut', name: "डेनमार्क और नॉर्वे", d0: 1536, d1: 1537, seed: [12.57, 55.68], where: is("डेनमार्क", "नॉर्वे") },
  { br: 'ref', name: "ज़्यूरिख़, बर्न, बाज़ेल और जिनेवा", d0: 1523, d1: 1541, seed: [8.54, 47.37], where: t => t.country === 'Switzerland' && (t.lat > 47.1 || t.lon < 7.4) },
  { br: 'ref', name: "ट्रांसिल्वेनिया और पूर्वी हंगरी", mixed: true, d0: 1545, d1: 1568, seed: [23.6, 46.77], where: t => (transyl(t) || (t.country === 'Hungary' && t.lon > 20.4)) && sparse(t) },
  { br: 'ref', name: "पोलैंड और लिथुआनिया के सामंत", mixed: true, d0: 1550, d1: 1573, seed: [21.01, 52.23], where: t => ['Poland', "लिथुआनिया"].includes(t.country) && !prussia(t) && sparse(t) },
  { br: 'ref', name: "फ़्रांस के ह्यूगनॉट", mixed: true, d0: 1555, d1: 1572, seed: [-1.15, 46.16], where: t => t.country === 'France' && t.lat > 43 && t.lat < 46.6 && t.lon < 4.6 && sparse(t) },
  { br: 'ref', name: "स्कॉटलैंड", d0: 1560, d1: 1561, seed: [-3.19, 55.95], where: t => t.country === 'United Kingdom' && t.lat >= 55 },
  { br: 'ref', name: "पैलेटिनेट", d0: 1563, d1: 1564, seed: [8.69, 49.4], where: palat },
  { br: 'ref', name: "डच गणराज्य", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("नीदरलैंड") },
  { br: 'ang', name: "इंग्लैंड और वेल्स", d0: 1534, d1: 1559, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' && t.lat < 55 && t.lon > -5.4 },
];
// the radicals and the reformers' cities (kind: 'ana' Anabaptist, else the branch)
export const BRANCH_SITES = [
  { key: 'wittenberg', name: "विटेनबर्ग", y: 1517, lon: 12.65, lat: 51.87, br: 'lut' },
  { key: 'zurich', name: "ज़्यूरिख़", y: 1523, lon: 8.54, lat: 47.37, br: 'ref' },
  { key: 'zurich-ana', name: "पहले वयस्क बपतिस्मा", y: 1525, lon: 8.54, lat: 47.37, br: 'ana' },
  { key: 'schleitheim', name: "श्लाइथाइम", y: 1527, lon: 8.48, lat: 47.75, br: 'ana' },
  { key: 'munster', name: "मुंस्टर", y: 1534, lon: 7.63, lat: 51.96, br: 'ana' },
  { key: 'geneva', name: "जिनेवा", y: 1541, lon: 6.14, lat: 46.2, br: 'ref' },
  { key: 'edinburgh', name: "एडिनबरा", y: 1560, lon: -3.19, lat: 55.95, br: 'ref' },
  { key: 'warsaw', name: "वारसॉ", y: 1573, lon: 21.01, lat: 52.23, br: 'ref' },
];
export const branchNow = (br, y) => BRANCH_RULE.filter(r => r.br === br && r.d0 <= y).map(r => r.name);

// ---------- 2.4 the wars of religion, 1555–1648 ----------
export const WARS = { run: 40, from: 1555, to: 1648, recoil: 5 };
export const warYear = c => WARS.from + (WARS.to - WARS.from) * arc(frac(c / WARS.run), 0.03, 0.86, 0.92);
export const SIDES = {
  hab: { name: "हैब्सबर्ग", title: "हैब्सबर्ग भूमियाँ", sub: "स्पेनी और ऑस्ट्रियाई शाखाएँ, कैथोलिक एकता के संरक्षक" },
  dut: { name: "डच", title: "डच गणराज्य", sub: "1568 से फ़िलिप द्वितीय के विरुद्ध विद्रोही, 1648 में स्वतंत्र" },
  ott: { name: "उस्मानी", title: "उस्मानी साम्राज्य", sub: "भूमि और समुद्र पर हैब्सबर्गों से युद्धरत" },
};
export const WAR_RULE = [
  { side: 'hab', name: "स्पेन, नेपल्स, सिसिली, सार्डीनिया और मिलान", d0: 1400, d1: 1400, seed: [-3.7, 40.42], where: t => t.country === 'Spain' || naples(t) || milan(t) },
  { side: 'hab', name: "स्पेनी नीदरलैंड और फ़्रांश-कोंते", d0: 1400, d1: 1400, seed: [4.35, 50.85], where: t => t.country === 'Belgium' || franche(t) },
  { side: 'hab', name: "उत्तरी नीदरलैंड", d0: 1400, d1: 1400, e0: 1572, e1: 1581, seed: [4.16, 51.9], where: is("नीदरलैंड") },
  { side: 'hab', name: "पुर्तगाल", d0: 1580, d1: 1581, e0: 1640, e1: 1641, seed: [-9.14, 38.72], where: is("पुर्तगाल") },
  { side: 'hab', name: "ऑस्ट्रिया, बोहेमिया और शाही हंगरी", d0: 1400, d1: 1400, seed: [16.37, 48.21], where: t => ['Austria', "स्लोवेनिया", 'Czechia'].includes(t.country) || royalHungary(t) },
  { side: 'dut', name: "संयुक्त प्रांत", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("नीदरलैंड") },
  { side: 'ott', name: "ओटोमन क्षेत्र", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', 'Greece', "बुल्गारिया", "मैसेडोनिया", "सर्बिया", "कोसोवो", "बोस्निया और हर्ज़े.", "अल्बानिया", "मोंटेनेग्रो", "सीरिया", "लेबनान", "जॉर्डन", "इराक़"].includes(t.country) || otHungary(t) || crimea(t) || (t.country === 'Algeria' && t.lat > 34.5) || (t.country === 'Romania' && !transyl(t)) || t.country === 'Moldova' },
  { side: 'ott', name: "साइप्रस", d0: 1570, d1: 1571, seed: [33.36, 35.18], where: is("साइप्रस", "उत्तरी साइप्रस") },
  { side: 'ott', name: "तूनिस", d0: 1574, d1: 1575, seed: [10.18, 36.8], where: is("ट्यूनीशिया") },
];
// win: 'pro' the side against the Habsburgs (Protestants, rebels, and Catholic France from 1635), 'cat' the Habsburg and
// Catholic side, null an event that is no battle (a massacre, a defenestration, a peace)
export const BATTLES = [
  { key: 'vassy', y: 1562, name: "वासी", lon: 4.95, lat: 48.5, win: null, war: "फ़्रांस के धर्म-युद्ध", note: "ड्यूक ऑफ़ गीज़ के आदमी उपासना करते ह्यूगनॉटों को मार डालते हैं; फ़्रांस के धर्म-युद्ध शुरू होते हैं" },
  { key: 'heiligerlee', y: 1568, name: "हाइलिगरली", lon: 7.0, lat: 53.15, win: 'pro', war: "डच विद्रोह", note: "लुई ऑफ़ नासाउ के विद्रोही एक स्पेनी टुकड़ी को हराते हैं: डच विद्रोह की पहली जीत" },
  { key: 'lepanto', y: 1571, name: "लेपांतो", lon: 21.0, lat: 38.25, win: 'cat', war: "हैब्सबर्ग–उस्मानी युद्ध", note: "स्पेन और वेनिस के नेतृत्व में पवित्र संघ (होली लीग) की युद्धपोत-नौकाएँ उस्मानी बेड़े को नष्ट कर देती हैं" },
  { key: 'bartholomew', y: 1572, name: "संत बार्थोलोम्यू दिवस", lon: 2.35, lat: 48.86, win: null, war: "फ़्रांस के धर्म-युद्ध", note: "दरबार द्वारा भड़काई गई कैथोलिक भीड़ पेरिस में और फिर प्रांतों में ह्यूगनॉटों का कत्लेआम करती है" },
  { key: 'armada', y: 1588, name: "आर्मादा", lon: 1.6, lat: 50.9, win: 'pro', war: "एंग्लो-स्पेनी युद्ध", note: "फ़िलिप द्वितीय का बेड़ा इंग्लैंड तक सेना ले जाने में विफल होता है और स्कॉटलैंड तथा आयरलैंड के चक्कर से लौटते हुए तबाह हो जाता है" },
  { key: 'nantes', y: 1598, name: "नांत", lon: -1.55, lat: 47.22, win: null, war: "फ़्रांस के धर्म-युद्ध", note: "हेनरी चतुर्थ का आदेश ह्यूगनॉटों को निश्चित स्थानों और किलेबंद नगरों में उपासना की स्वतंत्रता देता है" },
  { key: 'prague', y: 1618, name: "प्राग", lon: 14.42, lat: 50.09, win: null, war: "तीस वर्षीय युद्ध", note: "बोहेमिया के प्रोटेस्टेंट सामंत सम्राट के दो प्रतिनिधियों और उनके सचिव को प्राग किले की खिड़की से बाहर फेंक देते हैं: विद्रोह शुरू होता है" },
  { key: 'whitemountain', y: 1620, name: "व्हाइट माउंटेन", lon: 14.32, lat: 50.08, win: 'cat', war: "तीस वर्षीय युद्ध", note: "सम्राट और कैथोलिक लीग की सेना बोहेमिया के विद्रोहियों को कुचल देती है; बोहेमिया फिर कैथोलिक बना दिया जाता है" },
  { key: 'lutter', y: 1626, name: "लुटर", lon: 10.27, lat: 51.98, win: 'cat', war: "तीस वर्षीय युद्ध", note: "टिली की कैथोलिक लीग की सेना डेनमार्क के क्रिस्चियन चतुर्थ को हराती है" },
  { key: 'breitenfeld', y: 1631, name: "ब्राइटेनफ़ेल्ड", lon: 12.37, lat: 51.4, win: 'pro', war: "तीस वर्षीय युद्ध", note: "स्वीडन का गुस्तावस एडॉल्फ़स, जिसे आंशिक रूप से कैथोलिक फ़्रांस से धन मिलता है, टिली को बुरी तरह हराता है" },
  { key: 'lutzen', y: 1632, name: "लुत्सेन", lon: 12.14, lat: 51.24, win: 'pro', war: "तीस वर्षीय युद्ध", note: "स्वीडिश वालेनश्टाइन को हराते हैं, पर गुस्तावस एडॉल्फ़स मारा जाता है" },
  { key: 'nordlingen', y: 1634, name: "नॉर्डलिंगेन", lon: 10.49, lat: 48.85, win: 'cat', war: "तीस वर्षीय युद्ध", note: "स्पेनी और शाही सेनाएँ स्वीडिश सेना को नष्ट कर देती हैं; फ़्रांस 1635 में खुलकर युद्ध में उतरता है" },
  { key: 'rocroi', y: 1643, name: "रोक्रोआ", lon: 4.52, lat: 49.93, win: 'pro', war: "फ़्रांस-स्पेन युद्ध", note: "कैथोलिक फ़्रांस स्पेनी पैदल सेना को हराता है: एक कैथोलिक शक्ति हैब्सबर्गों को परास्त करती है" },
  { key: 'westphalia', y: 1648, name: "वेस्टफ़ालिया", lon: 7.85, lat: 52.12, win: null, war: "तीस वर्षीय युद्ध", note: "मुंस्टर और ओस्नाब्रुक में हस्ताक्षरित संधियाँ तीस वर्षीय युद्ध और अस्सी वर्षीय युद्ध को समाप्त करती हैं" },
];
export const battleAt = y => { let b = null; for (const v of BATTLES) if (v.y <= y + 1e-6) b = v; return b; };
// the Armada's course: Lisbon, up the Channel, round Scotland and Ireland (the wrecks on the Irish coast)
export const ARMADA_ROUTE = [[-9.3, 38.6], [-9.8, 42.5], [-6.5, 48.2], [-3.5, 50.0], [1.6, 50.9], [3.0, 53.5], [2.0, 57.5], [-2.0, 59.6], [-7.5, 58.5], [-10.5, 55.0], [-10.8, 52.0]];
export const ARMADA = { from: 1588, to: 1589 };

// ---------- 2.5 the Council of Trent, 1545–1563, and the Jesuits ----------
export const TRENT = { run: 36, from: 1545, to: 1563, sessions: 25, opened: "13 दिसंबर 1545", closed: "4 दिसंबर 1563" };
// the council's three periods, and the sessions each held (9 and 10 at Bologna, 1547)
export const PERIODS = [{ a: 1545.95, b: 1547.4, s: [1, 10], pope: "पॉल तृतीय" }, { a: 1551.3, b: 1552.3, s: [11, 16], pope: "जूलियस तृतीय" }, { a: 1562.05, b: 1563.95, s: [17, 25], pope: "पायस चतुर्थ" }];
// the sessions the pages name, with the decree each passed
export const DECREES = [
  { s: 4, y: 1546.27, name: "धर्मग्रंथ और परंपरा; लैटिन वल्गेट प्रामाणिक बाइबिल" },
  { s: 6, y: 1547.03, name: "औचित्य: ईश्वर की कृपा से, आस्था में ग्रहण की गई और सत्कर्मों में प्रकट" },
  { s: 7, y: 1547.17, name: "सात संस्कार" },
  { s: 13, y: 1551.78, name: "यूखारिस्ट: द्रव्य-परिवर्तन (ट्रांसबस्टैंशिएशन)" },
  { s: 22, y: 1562.7, name: "मिस्सा एक बलिदान" },
  { s: 23, y: 1563.54, name: "पुजारियों को प्रशिक्षित करने के लिए हर धर्मप्रांत में एक सेमिनरी" },
  { s: 25, y: 1563.92, name: "शुद्धिकरण-स्थल, संत, प्रतिमाएँ और क्षमा-पत्र (बिक्री के दुरुपयोग की निंदा)" },
];
export const trentYear = c => TRENT.from + (TRENT.to + 1 - TRENT.from) * arc(frac(c / TRENT.run), 0.03, 0.85, 0.93);
// the session reached in a year: through each period the sessions are spread evenly
export const sessionAt = y => { let n = 0; for (const p of PERIODS) n = y >= p.b ? p.s[1] : y > p.a ? Math.max(n, p.s[0] - 1 + Math.floor((p.s[1] - p.s[0] + 1) * (y - p.a) / (p.b - p.a))) : n; return n; };
export const inSession = y => PERIODS.findIndex(p => y >= p.a && y < p.b);
export const decreeAt = y => { let d = null; for (const v of DECREES) if (v.y <= y) d = v; return d; };
export const JESUITS = { walkers: 6, routes: ["एशिया (गोवा 1542, जापान 1549)", "अमेरिका", "प्रोटेस्टेंट यूरोप"] };
export const jesuitU = (c, k) => frac(2 * c / TRENT.run + k / JESUITS.walkers);

// ---------- 2.6 society: a year in a town, by its calendar ----------
export const YEAR = { run: 24 };
export const MONTHS = ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
export const monthOf = c => 12 * frac(c / YEAR.run);   // 0 → 12 over the run
// the season each month belongs to, on the religious and agricultural calendar
export const SEASONS = [
  { a: 0, b: 1.2, name: "सर्दी: घर के भीतर कताई और अनाज की गहाई" }, { a: 1.2, b: 2, name: "कार्निवल, उपवास-काल से पहले" }, { a: 2, b: 3.4, name: "उपवास-काल: व्रत, कोई दावत नहीं" },
  { a: 3.4, b: 5.5, name: "ईस्टर और बुवाई" }, { a: 5.5, b: 6, name: "संत जॉन की पूर्व-संध्या (मध्य-ग्रीष्म) के अलाव" }, { a: 6, b: 7, name: "घास की कटाई" },
  { a: 7, b: 9, name: "फ़सल " }, { a: 9, b: 10.5, name: "फ़सल की दावतें और पल्ली के संत का दिन" }, { a: 10.5, b: 12, name: "आगमन-काल, फिर क्रिसमस" },
];
export const seasonAt = m => SEASONS.find(s => m >= s.a && m < s.b) || SEASONS[0];
export const carnival = m => smooth(1.15, 1.35, m) * (1 - smooth(1.85, 2.05, m));
export const harvest = m => smooth(6.9, 7.2, m) * (1 - smooth(8.8, 9.1, m));
export const ESTATES = [
  { key: 'clergy', name: "पहला एस्टेट: पादरी वर्ग", n: 2, note: "चर्च की अदालतें, दशमांश, कई करों से छूट" },
  { key: 'nobles', name: "दूसरा एस्टेट: सामंत वर्ग", n: 4, note: "भूमि, उपाधियाँ, पद, प्रत्यक्ष करों से छूट" },
  { key: 'commons', name: "तीसरा एस्टेट: बाकी सब", n: 9, note: "किसान (विशाल बहुमत), कारीगर, व्यापारी: कर वही चुकाते थे" },
];

// ---------- 2.7 art: Renaissance balance, Mannerist distortion, Baroque drama ----------
export const ARTS = { run: 24 };
export const stretch = c => sweep(c, 1, 1.55, ARTS.run);   // the Mannerist figure elongates and returns
export const twist = c => sweep(c, 0, 0.9, ARTS.run);       // and twists
export const rise = c => arc(frac(c / ARTS.run), 0.05, 0.6, 0.9);   // the baldachin's canopy comes down onto its columns

// ---------- 2.8 causation: causes, the Reformation, its effects ----------
export const CAUSE = { run: 24, pulses: 3 };
// col: 0 the long-term causes, 1 the break, 2 the effects, 3 the outcome. kind: 'rel' (red) religious, 'pol' (blue) political and economic
export const NODES = [
  { key: 'abuses', col: 0, row: 0, kind: 'rel', name: "चर्च के दुरुपयोग", note: "क्षमा-पत्र, पद-विक्रय (साइमनी), अनुपस्थित और सांसारिक पादरी, पुनर्जागरण के पोप" },
  { key: 'humanism', col: 0, row: 1, kind: 'rel', name: "ईसाई मानवतावाद", note: "इरेस्मस का यूनानी नया नियम (1516): मूल स्रोतों की ओर वापसी" },
  { key: 'press', col: 0, row: 2, kind: 'rel', name: "छापाखाना", note: "सस्ते पर्चे और स्थानीय भाषा की बाइबिलें विचारों को तेज़ी से फैलाती हैं" },
  { key: 'princes', col: 0, row: 3, kind: 'pol', name: "राजकुमारों की महत्त्वाकांक्षाएँ", note: "चर्च की भूमि, आय और सम्राट तथा पोप से स्वतंत्रता" },
  { key: 'rivals', col: 0, row: 4, kind: 'pol', name: "हैब्सबर्ग प्रतिद्वंद्वी", note: "फ़्रांस और उस्मानियों ने चार्ल्स पंचम को लूथरवादियों को कुचलने से रोके रखा" },
  { key: 'luther', col: 1, row: 2, kind: 'rel', name: "लूथर का संबंध-विच्छेद, 1517–1521", note: "थीसिस, 1520 की पुस्तिकाएँ, वर्म्स की डायट" },
  { key: 'churches', col: 2, row: 0.5, kind: 'pol', name: "राज्य के चर्च", note: "राजकुमार, राजा और नगर परिषदें धर्म पर नियंत्रण कर लेते हैं" },
  { key: 'radicals', col: 2, row: 1.75, kind: 'rel', name: "उग्रपंथी और विद्रोह", note: "एनाबैप्टिस्ट; किसान युद्ध, 1524–1525" },
  { key: 'catholic', col: 2, row: 3, kind: 'rel', name: "कैथोलिक सुधार", note: "ट्रेंट और जेसुइट: नवीकरण जिसने विभाजन को पक्का कर दिया" },
  { key: 'wars', col: 2, row: 4.25, kind: 'pol', name: "धर्म-युद्ध", note: "फ़्रांस, नीदरलैंड, तीस वर्षीय युद्ध" },
  { key: 'westphalia', col: 3, row: 2.4, kind: 'pol', name: "वेस्टफ़ालिया, 1648", note: "संप्रभु राज्य; एक ईसाई जगत के आदर्श का अंत" },
];
export const EDGES = [['abuses', 'luther'], ['humanism', 'luther'], ['press', 'luther'], ['princes', 'luther'], ['rivals', 'luther'],
  ['luther', 'churches'], ['luther', 'radicals'], ['luther', 'catholic'], ['luther', 'wars'], ['princes', 'churches'], ['rivals', 'wars'],
  ['churches', 'westphalia'], ['catholic', 'westphalia'], ['wars', 'westphalia']];
export const pulseU = (c, k) => frac(c / CAUSE.run * 2 + k / CAUSE.pulses);
export const PRACTICE = {};   // the paid questions are in problems/reformation.mjs
