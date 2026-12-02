// Scientific, philosophical and political developments, c. 1648–1815: every date, number, work and state the pages,
// plates, readouts and questions use, and the clock of each scene. Pure functions; every loop closes on its scene's run.
// Regions are drawn on the hex map as rules on a tile's country and [lon, lat] (a polygon, a distance from a place): a
// schematic of who ruled where, not a survey. Dates are Britannica's unless noted; population figures are the
// historians' estimates named beside them.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));

export const PERIOD = { from: 1648, to: 1815 };
export const EXAM = '10–15%';
export const RUN = 30;                                   // every scene's run, s
export const STILL = 24;                                 // the reduced-motion moment: late in each run, all drawn
export const yearOf = (c, y0 = PERIOD.from, y1 = PERIOD.to) => y0 + (y1 - y0) * arc(frac(c / RUN));

// even–odd point in polygon on [lon, lat] pairs, and the distance in degrees (east–west shrunk by latitude), as maps.js
export function inPoly(poly, lon, lat) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++)
    if ((poly[i][1] > lat) !== (poly[j][1] > lat) && lon < (poly[j][0] - poly[i][0]) * (lat - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c;
  return c;
}
export const dist = (t, lon, lat) => Math.hypot((t.lon - lon) * Math.cos(t.lat * Math.PI / 180), t.lat - lat);
const tag = (f, cs) => Object.assign(f, cs && { cs: new Set(cs) });
const C = (...n) => tag(t => n.includes(t.country), n);
const P = poly => tag(t => inPoly(poly, t.lon, t.lat));
const near = (lon, lat, r) => tag(t => dist(t, lon, lat) < r);
const is = (c, f) => tag(t => t.country === c && f(t), [c]);
const any = (...fs) => tag(t => fs.some(f => f(t)), fs.every(f => f.cs) && fs.flatMap(f => [...f.cs]));
const and = (a, f) => tag(t => a(t) && f(t), a.cs && [...a.cs]);
export const pass = (w, t) => !w.cs || w.cs.has(t.country);

// ---------- the cover: royal and national academies and societies of science, by the year each was founded ----------
export const ACADEMIES = [
  { key: 'leopoldina', name: "लियोपोल्डीना", city: "श्वाइनफ़ुर्ट", lon: 10.23, lat: 50.05, y: 1652 },
  { key: 'cimento', name: "अकादेमिया देल चिमेंतो", city: "फ़्लोरेंस", lon: 11.26, lat: 43.77, y: 1657 },
  { key: 'royal-society', name: "रॉयल सोसाइटी", city: "लंदन", lon: -0.13, lat: 51.51, y: 1660 },
  { key: 'academie', name: "अकादमी ऑफ़ साइंसेज़ (फ़्रांस)", city: "पेरिस", lon: 2.35, lat: 48.86, y: 1666 },
  { key: 'berlin', name: "बर्लिन विज्ञान सोसाइटी", city: "बर्लिन", lon: 13.4, lat: 52.52, y: 1700 },
  { key: 'uppsala', name: "रॉयल सोसाइटी ऑफ़ साइंसेज़", city: "उप्साला", lon: 17.64, lat: 59.86, y: 1710 },
  { key: 'bologna', name: "विज्ञान संस्थान", city: "बोलोन्या", lon: 11.34, lat: 44.49, y: 1714 },
  { key: 'petersburg', name: "विज्ञान अकादमी", city: "सेंट पीटर्सबर्ग", lon: 30.32, lat: 59.94, y: 1724 },
  { key: 'stockholm', name: "रॉयल स्वीडिश विज्ञान अकादमी", city: "स्टॉकहोम", lon: 18.07, lat: 59.33, y: 1739 },
  { key: 'copenhagen', name: "रॉयल डेनिश अकादमी", city: "कोपेनहेगन", lon: 12.57, lat: 55.68, y: 1742 },
  { key: 'gottingen', name: "गोटिंगेन अकादमी", city: "गोटिंगेन", lon: 9.93, lat: 51.54, y: 1751 },
  { key: 'haarlem', name: "हॉलैंड विज्ञान सोसाइटी", city: "हार्लेम", lon: 4.64, lat: 52.38, y: 1752 },
  { key: 'munich', name: "बवेरियाई अकादमी", city: "म्यूनिख", lon: 11.58, lat: 48.14, y: 1759 },
  { key: 'trondheim', name: "रॉयल नॉर्वेजियन सोसाइटी", city: "ट्रॉन्डहाइम", lon: 10.4, lat: 63.43, y: 1760 },
  { key: 'mannheim', name: "पैलेटाइन अकादमी", city: "मैनहाइम", lon: 8.47, lat: 49.49, y: 1763 },
  { key: 'barcelona', name: "रॉयल अकादमी ऑफ़ साइंसेज़ एंड आर्ट्स", city: "बार्सिलोना", lon: 2.17, lat: 41.39, y: 1764 },
  { key: 'brussels', name: "इंपीरियल एंड रॉयल अकादमी", city: "ब्रसेल्स", lon: 4.35, lat: 50.85, y: 1772 },
  { key: 'lisbon', name: "विज्ञान अकादमी", city: "लिस्बन", lon: -9.14, lat: 38.72, y: 1779 },
  { key: 'turin', name: "रॉयल विज्ञान अकादमी", city: "तूरिन", lon: 7.69, lat: 45.07, y: 1783 },
  { key: 'edinburgh', name: "रॉयल सोसाइटी ऑफ़ एडिनबरा", city: "एडिनबरा", lon: -3.19, lat: 55.95, y: 1783 },
  { key: 'prague', name: "रॉयल बोहीमियन सोसाइटी", city: "प्राग", lon: 14.42, lat: 50.08, y: 1784 },
  { key: 'dublin', name: "रॉयल आयरिश अकादमी", city: "डबलिन", lon: -6.26, lat: 53.35, y: 1785 },
];
export const RING = { r: 1.5, spread: 5 };              // degrees round each academy; years for its ring to fill
// the year a tile turns red: its nearest academy's founding, plus the time for the ring to reach it
export const arrival = t => { let y = Infinity; for (const a of ACADEMIES) { const d = dist(t, a.lon, a.lat); if (d < RING.r) y = Math.min(y, a.y + RING.spread * d / RING.r); } return y; };
export const academiesBy = y => ACADEMIES.filter(a => a.y <= y).length;

// ---------- 4.1 the works on one strip, 1450–1800 (k: ctx the earlier changes, sci the Scientific Revolution, enl the
// Enlightenment) ----------
export const STRIP = { from: 1440, to: 1800 };
export const WORKS = [
  { y: 1455, k: 'ctx', short: 'Gutenberg Bible', text: "गुटेनबर्ग चल टाइप से बाइबिल छापता है (लगभग 1455)" },
  { y: 1492, k: 'ctx', short: "कोलंबस", text: "कोलंबस कैरिबियन पहुँचता है" },
  { y: 1517, k: 'ctx', short: "लूथर", text: "लूथर की पचानवे स्थापनाएँ" },
  { y: 1543, k: 'sci', short: "कोपरनिकस", text: "कोपरनिकस, खगोलीय गोलों के परिभ्रमण पर" },
  { y: 1543, k: 'sci', short: "वेसालियस", text: "वेसालियस, मानव शरीर की संरचना पर" },
  { y: 1609, k: 'sci', short: "केप्लर", text: "केप्लर, नया खगोल-विज्ञान: मंगल की कक्षा दीर्घवृत्ताकार है" },
  { y: 1610, k: 'sci', short: "गैलीलियो", text: "गैलीलियो, तारों का संदेशवाहक: बृहस्पति के चंद्रमा" },
  { y: 1620, k: 'sci', short: "बेकन", text: "बेकन, नोवम ऑर्गेनम: प्रयोग से आगमन" },
  { y: 1628, k: 'sci', short: "हार्वे", text: "हार्वे, हृदय और रक्त की गति पर" },
  { y: 1637, k: 'sci', short: "देकार्त", text: "देकार्त, विधि पर प्रवचन: निगमन" },
  { y: 1648, k: 'ctx', short: "वेस्टफ़ालिया", text: "वेस्टफ़ेलिया की शांति तीस वर्षीय युद्ध को समाप्त करती है" },
  { y: 1687, k: 'sci', short: "न्यूटन", text: "न्यूटन, प्रिंसिपिया: सार्वत्रिक गुरुत्वाकर्षण" },
  { y: 1689, k: 'enl', short: "लॉक", text: "लॉक, शासन पर दो निबंध" },
  { y: 1748, k: 'enl', short: "मॉन्टेस्क्यू", text: "मोंतेस्क्यू, कानूनों की आत्मा" },
  { y: 1751, k: 'enl', short: "Encyclopédie", text: "Encyclopédie का पहला खंड" },
  { y: 1762, k: 'enl', short: "रूसो", text: "रूसो, सामाजिक अनुबंध और एमील" },
  { y: 1764, k: 'enl', short: "बेकारिया", text: "बेकारिया, अपराधों और दंडों पर" },
  { y: 1776, k: 'enl', short: "Smith", text: "स्मिथ, राष्ट्रों की संपत्ति" },
  { y: 1792, k: 'enl', short: "वोलस्टनक्राफ़्ट", text: "वोलस्टनक्राफ़्ट, स्त्री के अधिकारों का समर्थन" },
];
export const work = s => WORKS.find(w => w.short === s);
export const workIn = y => { let e = null; for (const w of WORKS) if (w.y <= y + 1e-6) e = w; return e; };
export const LANES = { ctx: "पहले के परिवर्तन", sci: "वैज्ञानिक क्रांति", enl: "ज्ञानोदय" };

// ---------- 4.2 the two models of the heavens, and Harvey's circulation ----------
// Periods are rounded so the loop closes: Earth 7.5 s a year, Mars 15 s (two years; the real Mars year is 1.88), so
// Earth laps Mars once every 15 s and Mars loops back once a lap. Orbits are circles; radii in astronomical units.
export const SKY = { earth: 7.5, mars: 15, rE: 1, rM: 1.52, marsYear: 1.88, t0: STILL };   // t0: an opposition (Earth between Sun and Mars)
export const angE = c => TAU * (c - SKY.t0) / SKY.earth, angM = c => TAU * (c - SKY.t0) / SKY.mars;
export const earthAt = c => [SKY.rE * Math.cos(angE(c)), SKY.rE * Math.sin(angE(c))];
export const marsAt = c => [SKY.rM * Math.cos(angM(c)), SKY.rM * Math.sin(angM(c))];
// Mars as seen from Earth: the geocentric picture is the same motion with Earth held still (deferent + epicycle)
export const marsFromEarth = c => { const e = earthAt(c), m = marsAt(c); return [m[0] - e[0], m[1] - e[1]]; };
export const marsLon = c => { const [x, y] = marsFromEarth(c); return Math.atan2(y, x); };
export const retrograde = c => { let d = marsLon(c + 0.01) - marsLon(c - 0.01); d = (d + 3 * Math.PI) % TAU - Math.PI; return d < 0; };
export const HEART = { lap: 10 };                       // s for blood to go round both loops: three laps a run
export const SCIENTISTS = [
  { name: "निकोलस कोपरनिकस", life: '1473–1543', work: "खगोलीय गोलों के परिभ्रमण पर", y: 1543, idea: "केंद्र में पृथ्वी नहीं, सूर्य" },
  { name: "टाइको ब्राहे", life: '1546–1601', work: "उरानिबोर्ग में अवलोकन", y: '1576–1597', idea: "ग्रहों के नंगी आँखों से लिए गए सबसे सटीक माप" },
  { name: "योहानेस केप्लर", life: '1571–1630', work: "नया खगोल-विज्ञान", y: 1609, idea: "ग्रह दीर्घवृत्तों में चलते हैं, सूर्य के पास तेज़" },
  { name: "गैलीलियो गैलीली", life: '1564–1642', work: "तारों का संदेशवाहक; दो प्रमुख विश्व-प्रणालियों पर संवाद", y: '1610; 1632', idea: "दूरबीन: बृहस्पति के चंद्रमा, शुक्र की कलाएँ" },
  { name: "आइज़क न्यूटन", life: '1642–1727', work: "प्राकृतिक दर्शन के गणितीय सिद्धांत (प्रिंसिपिया)", y: 1687, idea: "गति के तीन नियम और सार्वत्रिक गुरुत्वाकर्षण" },
  { name: "आंद्रेयास वेसालियस", life: '1514–1564', work: "मानव शरीर की संरचना पर", y: 1543, idea: "चीर-फाड़ से शरीर-रचना, गैलेन का संशोधन" },
  { name: "विलियम हार्वे", life: '1578–1657', work: "हृदय और रक्त की गति पर", y: 1628, idea: "हृदय रक्त को एक बंद चक्र में पंप करता है" },
  { name: "फ़्रांसिस बेकन", life: '1561–1626', work: "नोवम ऑर्गेनम", y: 1620, idea: "आगमन: अनेक अवलोकनों से सामान्य नियम" },
  { name: "रेने देकार्त", life: '1596–1650', work: "विधि पर प्रवचन", y: 1637, idea: "निगमन: निश्चित प्रथम सिद्धांतों से नीचे की ओर तर्क" },
];
export const GALILEO = { trial: 1633, dialogue: 1632, messenger: 1610 };

// ---------- 4.3 the salon and the Encyclopédie ----------
export const SALON = { turn: 5, guests: 5 };            // s each speaker holds the floor: the hostess and five guests, one round a run
export const ENCY = { from: 1751, to: 1772, textVols: 17, plateVols: 11, articles: '72,000', banned: 1759 };
// text volumes 1–7 came out one a year, 1751–1757; the privilege was revoked in 1759 and volumes 8–17 appeared together
// in 1765. The plates' eleven volumes came out 1762–1772 (spread evenly here: a schematic).
export const TEXT_YEARS = [1751, 1752, 1753, 1754, 1755, 1756, 1757, ...Array(10).fill(1765)];
export const PLATE_YEARS = Array.from({ length: 11 }, (_, i) => 1762 + i);
export const encyBy = y => ({ text: TEXT_YEARS.filter(v => v <= y).length, plates: PLATE_YEARS.filter(v => v <= y).length });
export const ENCY_RUN = { from: 1748, to: 1774 };
export const PHILOSOPHES = [
  { name: "जॉन लॉक", life: '1632–1704', work: "शासन पर दो निबंध; मानव समझ पर निबंध", y: 1689, idea: "जीवन, स्वतंत्रता और संपत्ति के प्राकृतिक अधिकार; सहमति से शासन; मन एक कोरी स्लेट" },
  { name: "मॉन्टेस्क्यू", life: '1689–1755', work: "क़ानूनों की आत्मा", y: 1748, idea: "शक्तियों का पृथक्करण: विधायिका, कार्यपालिका, न्यायपालिका" },
  { name: "वोल्तेयर", life: '1694–1778', work: "अंग्रेज़ों पर पत्र; कैंडिड; सहिष्णुता पर ग्रंथ", y: '1734; 1759; 1763', idea: "धार्मिक सहिष्णुता, अभिव्यक्ति की स्वतंत्रता, चर्च की शक्ति पर प्रहार" },
  { name: "दनी दिदरो", life: '1713–1784', work: "Encyclopédie (दालेंबेयर के साथ)", y: '1751–1772', idea: "सारा ज्ञान तर्क से व्यवस्थित, व्यापक जनता के लिए" },
  { name: "ज्याँ-जाक रूसो", life: '1712–1778', work: "सामाजिक अनुबंध; एमील", y: 1762, idea: "सामान्य इच्छा; जनता की संप्रभुता; महिलाओं के लिए अलग क्षेत्र" },
  { name: "चेज़ारे बेकारिया", life: '1738–1794', work: "अपराधों और दंडों पर", y: 1764, idea: "यातना और मृत्युदंड के विरुद्ध" },
  { name: "फ़्रांस्वा केने", life: '1694–1774', work: "Tableau économique", y: 1758, idea: "भूमिकर-वादी: भूमि संपत्ति का स्रोत; अहस्तक्षेप" },
  { name: "एडम स्मिथ", life: '1723–1790', work: "राष्ट्रों की संपदा", y: 1776, idea: "मुक्त व्यापार, श्रम-विभाजन, बाज़ार का “अदृश्य हाथ”" },
  { name: "डेविड ह्यूम", life: '1711–1776', work: "मानव प्रकृति पर ग्रंथ; प्राकृतिक धर्म पर संवाद", y: '1739–1740; 1779', idea: "संशयवाद: चमत्कारों और कार्य-कारण पर संदेह" },
  { name: "मैरी वॉलस्टोनक्राफ़्ट", life: '1759–1797', work: "स्त्री अधिकारों का प्रमाणन (A Vindication of the Rights of Woman)", y: 1792, idea: "स्त्रियाँ भी पुरुषों की तरह तर्क करती हैं और उन्हें वही शिक्षा मिलनी चाहिए" },
];

// ---------- 4.4 the new farming, the people, the town ----------
// the Norfolk four-course rotation: no fallow; a field moves on a step each year (four years a run)
export const NORFOLK = { years: 4 };
export const CROPS = [
  { key: 'wheat', name: 'wheat', h: 1, fodder: false },
  { key: 'turnips', name: "शलजम (सर्दियों का चारा)", h: 0.28, fodder: true },
  { key: 'barley', name: 'barley', h: 0.8, fodder: false },
  { key: 'clover', name: "तिपतिया घास (चारा; नाइट्रोजन स्थिर करता है)", h: 0.2, fodder: true },
];
export const FIELDS4 = ["खेत 1", "खेत 2", "खेत 3", "खेत 4"];
export const cropOf = (field, year) => (field + year) % 4;
export const farmNow = c => { const v = 4 * frac(c / RUN), k = Math.floor(v); return { k, w: v - k, crops: [0, 1, 2, 3].map(i => cropOf(i, k)) }; };
export const CROPPED = { three: 2 / 3, four: 1 };        // the share of arable in crops each year
// England's population (Wrigley and Schofield, The Population History of England, 1981), millions
export const ENGLAND = [[1701, 5.06], [1751, 5.77], [1801, 8.66]];
// London's population (E. A. Wrigley's estimates), people
export const LONDON = [[1700, 575000], [1750, 675000], [1801, 959000]];
export const TOWN = { from: 1700, to: 1801, houses: 30, walk: 10 };   // houses at the 1801 size; s for a migrant's walk: three a run
export const lerpData = (d, y) => { if (y <= d[0][0]) return d[0][1]; for (let i = 1; i < d.length; i++) if (y <= d[i][0]) return d[i - 1][1] + (d[i][1] - d[i - 1][1]) * (y - d[i - 1][0]) / (d[i][0] - d[i - 1][0]); return d[d.length - 1][1]; };
export const latest = (d, y) => { let r = null; for (const p of d) if (p[0] <= y + 1e-6) r = p; return r; };
export const MARSEILLE = { y: 1720, dead: '50,000', of: '90,000' };   // the last great plague of western Europe, 1720–1722: about 50,000 of Marseille's 90,000 people died (estimates vary)
export const MARRIAGE = { women: '25–26', men: '27–28', never: '10–20%' };   // the European marriage pattern, west of the Hajnal line: ages at first marriage; share never marrying
export const INOCULATION = { montagu: 1721, jenner: 1796 };

// ---------- 4.5 culture, the press and readers ----------
// signatures in French marriage registers (the Maggiolo survey, as Furet and Ozouf give it), percent able to sign
export const LITERACY = { periods: ['1686–1690', '1786–1790'], men: [29, 47], women: [14, 27] };
export const PRESS = { pull: 5 };                      // s per sheet: six a run
export const ART = [
  { name: "जान लोरेंत्सो बेर्निनी", what: "सेंट पीटर्स का बलदाकिनो (1623–1634) और स्तंभ-पंक्ति (1656–1667)", style: 'Baroque' },
  { name: "दिएगो वेलाज़केज़", what: "Las Meninas (1656), स्पेन के फ़िलिप चतुर्थ के लिए चित्रित", style: 'Baroque' },
  { name: "जे. एस. बाख और जी. एफ़. हैंडेल", what: "चर्च कैंटाटा और पैशन; हैंडेल का Messiah (1742)", style: 'Baroque' },
  { name: "रेम्ब्रांट और वरमीर", what: "व्यापारी ग्राहकों के लिए डच व्यक्ति-चित्र, समूह-चित्र और घरेलू दृश्य", style: 'Dutch Golden Age' },
  { name: "ज़ाक-लुई दाविद", what: "Oath of the Horatii (1784)", style: 'Neoclassical' },
  { name: "ज़ाक-जेरमें सुफ़्लो", what: "पेरिस का सैंत-जेनेविएव चर्च (आरंभ 1757), जो 1791 में पैंथियों बना", style: 'Neoclassical' },
];
export const NOVELS = [
  { who: "डैनियल डिफ़ो", what: "रॉबिन्सन क्रूसो", y: 1719 }, { who: "सैमुअल रिचर्ड्सन", what: "पामेला", y: 1740 },
  { who: "हेनरी फ़ील्डिंग", what: "टॉम जोन्स", y: 1749 }, { who: "जे. डब्ल्यू. फ़ॉन गोएथे", what: "युवा वेर्थर के दुख", y: 1774 },
  { who: "जेन ऑस्टिन", what: "प्राइड एंड प्रेजुडिस", y: 1813 },
];

// ---------- 4.6 enlightened absolutism and the partitions of Poland (pow: prussia, habsburg, russia, poland) ----------
export const POWER = { from: 1740, to: 1800 };
// Poland-Lithuania in 1772, Courland (its vassal) and Polish Livonia with it
const PL1772 = [[16.9, 54.6], [18.4, 54.8], [19.4, 54.4], [19.5, 53.9], [19.8, 53.4], [21.0, 53.2], [22.0, 53.3], [22.8, 53.9], [22.8, 55.05], [21.3, 55.25],
  [21.1, 55.9], [21.0, 56.5], [21.6, 57.4], [22.6, 57.75], [23.5, 57.05], [24.0, 56.85], [25.85, 56.5], [26.4, 56.7], [27.2, 57.1], [28.2, 56.7], [28.3, 56.1],
  [28.8, 55.8], [30.8, 55.6], [31.6, 55.0], [31.3, 54.0], [31.8, 53.0], [31.0, 52.0], [30.5, 51.3], [30.5, 50.4], [31.3, 49.5], [31.0, 48.6], [29.5, 48.0],
  [28.0, 48.2], [26.5, 48.3], [24.8, 48.6], [23.0, 49.0], [22.4, 49.2], [20.5, 49.4], [19.3, 49.5], [18.9, 49.9], [18.6, 50.6], [18.3, 51.2], [17.5, 51.3],
  [16.6, 51.6], [16.0, 52.1], [15.6, 52.6], [16.0, 53.2], [16.6, 53.5]];
const EAST_PRUSSIA = [[19.4, 54.4], [19.9, 54.6], [20.5, 54.95], [21.1, 55.7], [21.3, 55.25], [22.8, 55.05], [22.8, 53.9], [22.0, 53.3], [21.0, 53.2], [19.8, 53.4], [19.5, 53.9]];
const BRANDENBURG = [[10.6, 52.0], [11.0, 52.9], [11.6, 53.1], [12.3, 53.3], [13.3, 53.6], [13.8, 53.9], [14.3, 54.0], [15.5, 54.25], [16.8, 54.65], [17.7, 54.8],
  [17.6, 54.2], [16.9, 54.6], [16.6, 53.5], [16.0, 53.2], [15.6, 52.6], [16.0, 52.1], [15.1, 51.9], [14.7, 51.6], [14.0, 51.6], [13.2, 51.7], [12.3, 51.8], [11.5, 51.8], [10.9, 51.8]];
// Poland's Ukrainian palatinates reach a little past the polygon's edge on the hex grid (Bukovina and Transcarpathia excepted)
const inPL = t => inPoly(PL1772, t.lon, t.lat) || (t.country === 'Ukraine' && t.lon < 29.5 && t.lat > 48.0 && !(t.lon < 24.6 && t.lat < 48.65) && !(t.lon > 25.0 && t.lon < 26.6 && t.lat < 48.6));
const pl = f => tag(t => inPL(t) && f(t));
const DANZIG = [18.65, 54.35], THORN = [18.6, 53.01];
const z72P = pl(t => t.lat > 52.9 && t.lon < 19.8 && dist(t, ...DANZIG) > 0.35 && dist(t, ...THORN) > 0.3);
const z72A = pl(t => t.lon > 19.4 && t.lon < 26.3 && t.lat < (t.lon < 21.4 ? 50.05 : 50.8));
const z72R = pl(t => (t.lat > 55.4 && t.lon > 25.8) || (t.lon > 29.3 && t.lat > 54.0) || (t.lon > 30.0 && t.lat > 52.4));
const z93P = pl(t => t.lon < 20.5 && t.lat > 50.6);
const z93R = pl(t => t.lon > 26.0);
const z95P = pl(t => t.lat > 52.0 && t.lat < 55.05 && t.lon < 23.6);
const z95A = pl(t => t.lat <= 52.0 && t.lon < 24.0);
const SILESIA = is('Poland', t => !inPL(t) && t.lat < 51.8 && t.lon > 14.9 && t.lon < 19.2);
const BUKOVINA = any(is('Ukraine', t => t.lat > 47.9 && t.lat < 48.6 && t.lon > 25.0 && t.lon < 26.6), is("रोमानिया", t => t.lat > 47.4 && t.lon > 25.0 && t.lon < 26.6));
export const PART = [1772, 1793, 1795];
export const POWERS = [
  // the partitions first (the first rule that holds for a tile at a year wins), then Silesia, then the standing states
  { key: 'p72', pow: 'prussia', a: 1772, where: z72P }, { key: 'a72', pow: 'habsburg', a: 1772, where: z72A }, { key: 'r72', pow: 'russia', a: 1772, where: any(z72R, is("बेलारूस", t => !inPL(t))) },
  { key: 'p93', pow: 'prussia', a: 1793, where: z93P }, { key: 'r93', pow: 'russia', a: 1793, where: z93R },
  { key: 'p95', pow: 'prussia', a: 1795, where: z95P }, { key: 'a95', pow: 'habsburg', a: 1795, where: z95A }, { key: 'r95', pow: 'russia', a: 1795, where: pl(() => true) },
  { key: 'poland', pow: 'poland', where: pl(() => true) },
  { key: 'silesiaP', pow: 'prussia', seed: [16.9, 51.1], d0: 1740.95, d1: 1742, far: 2.6, where: SILESIA },   // invaded December 1740; ceded 1742
  { key: 'silesiaH', pow: 'habsburg', where: SILESIA },
  { key: 'eastPrussia', pow: 'prussia', where: P(EAST_PRUSSIA) },
  { key: 'brandenburg', pow: 'prussia', where: tag(t => (t.country === 'Germany' || t.country === 'Poland') && inPoly(BRANDENBURG, t.lon, t.lat) || (t.country === 'Poland' && !inPL(t) && t.lat >= 51.8), ['Germany', 'Poland']) },
  { key: 'westlands', pow: 'prussia', where: any(near(7.5, 51.45, 0.55), near(6.2, 51.75, 0.4), near(8.9, 52.3, 0.4)) },   // Mark, Cleves, Minden
  { key: 'eastFrisia', pow: 'prussia', a: 1744, where: near(7.3, 53.4, 0.5) },
  { key: 'bukovina', pow: 'habsburg', a: 1775, where: BUKOVINA },
  { key: 'habsburg', pow: 'habsburg', where: any(C("ऑस्ट्रिया", "चेकिया", "स्लोवाकिया", "हंगरी", "स्लोवेनिया", "क्रोएशिया", "बेल्जियम", "लक्ज़मबर्ग"),
    is("रोमानिया", t => (t.lat > 45.4 && t.lon < 26.0) || (t.lon < 22.6 && t.lat > 44.6)), is("सर्बिया", t => t.lat > 44.9), is('Ukraine', t => t.lon < 24.6 && t.lat < 48.65), is("इटली", t => t.lat > 44.9 && t.lat < 46.6 && t.lon > 8.6 && t.lon < 11.0)) },
  { key: 'kuban', pow: 'russia', a: 1783, where: is('Russia', t => t.lat < 47.2 && t.lat > 44.5) },
  { key: 'russia', pow: 'russia', where: any(is('Russia', t => t.lat >= 47.2 && !(t.lon < 23.5 && t.lat < 55.5)), C("एस्टोनिया"), is("लातविया", t => !inPL(t))) },
  { key: 'oldFinland', pow: 'russia', a: 1743, where: is("फ़िनलैंड", t => t.lon > 26.8) },
  { key: 'hetmanate', pow: 'russia', where: is('Ukraine', t => !inPL(t) && t.lat > 47.5 && t.lon > 29.5) },
  { key: 'crimea', pow: 'russia', a: 1783, where: is('Ukraine', t => !inPL(t) && t.lon >= 31.5) },
  { key: 'yedisan', pow: 'russia', a: 1792, where: is('Ukraine', t => !inPL(t) && t.lon > 29.5) },
];
export const POWER_NAMES = { prussia: 'Prussia', habsburg: "हैब्सबर्ग राजतंत्र", russia: 'Russia', poland: 'Poland-Lithuania' };
export const MONARCHS = [
  { key: 'fw1', name: "फ़्रेडरिक विलियम प्रथम", state: 'Prussia', a: 1713, b: 1740, enlightened: false, did: "“सैनिक राजा”: सेना को लगभग 80,000 आदमियों तक बढ़ाया और कुशल, किफ़ायती नौकरशाही बनाई" },
  { key: 'f2', name: "फ़्रेडरिक द्वितीय (महान)", state: 'Prussia', a: 1740, b: 1786, enlightened: true, did: "सिलेशिया लिया; अधिकांश न्यायिक यातना समाप्त की; धार्मिक सहिष्णुता; स्कूल; स्वयं को राज्य का “पहला सेवक” कहा; भू-दासता और जंकरों के विशेषाधिकार बनाए रखे" },
  { key: 'mt', name: "मारिया थेरेसा", state: 'Habsburg monarchy', a: 1740, b: 1780, enlightened: false, did: "सिलेशिया खोने के बाद कर, सेना और नौकरशाही में सुधार किए; राज्य के प्राथमिक स्कूल शुरू किए (1774); किसानों से ली जाने वाली रोबोट (बेगार) को सीमित किया" },
  { key: 'j2', name: "जोज़ेफ़ द्वितीय", state: 'Habsburg monarchy', a: 1780, b: 1790, enlightened: true, did: "सहिष्णुता का आदेश (1781); भू-दासों को व्यक्तिगत बंधन से मुक्त किया (1781); चिंतनशील मठ बंद किए; जर्मन को शासन की भाषा बनाया" },
  { key: 'c2', name: "कैथरीन द्वितीय (महान)", state: 'Russia', a: 1762, b: 1796, enlightened: true, did: "वोल्तेयर और दिदरो को पत्र लिखे; नकाज़ (1767) मोंतेस्क्यू और बेकारिया से प्रेरित था; पुगाचेव के विद्रोह (1773–1775) के बाद कुलीनों और भू-दासता को मज़बूत किया" },
];
export const rulersAt = y => MONARCHS.filter(m => m.a <= y && y < m.b);
export const TOLERATION = [
  { y: 1689, where: "इंग्लैंड", what: "सहिष्णुता अधिनियम: प्रोटेस्टेंट असहमतों को उपासना की अनुमति" },
  { y: 1781, where: 'Habsburg monarchy', what: "लूथरवादियों, कैल्विनवादियों और ऑर्थोडॉक्स के लिए जोज़ेफ़ द्वितीय का सहिष्णुता आदेश" },
  { y: 1782, where: "वियना और निचला ऑस्ट्रिया", what: "यहूदियों के लिए जोज़ेफ़ द्वितीय का सहिष्णुता आदेश" },
  { y: 1787, where: "फ़्रांस", what: "वर्साय का आदेश: प्रोटेस्टेंटों को नागरिक दर्जा" },
  { y: 1791, where: "फ़्रांस", what: "यहूदियों को पूर्ण नागरिकता" },
];
export const POWER_PLACES = [
  { key: 'berlin', name: "बर्लिन", lon: 13.4, lat: 52.52, pal: 'red' }, { key: 'vienna', name: "वियना", lon: 16.37, lat: 48.21, pal: 'blue' },
  { key: 'petersburg', name: "सेंट पीटर्सबर्ग", lon: 30.32, lat: 59.94, pal: 'dark' }, { key: 'warsaw', name: "वारसॉ", lon: 21.01, lat: 52.23, pal: 'paper' },
  { key: 'moscow', name: "मॉस्को", lon: 37.62, lat: 55.75, pal: 'dark' },
];

// ---------- 4.7 the causes and effects, as a web: col 0 the earlier changes, 1 the Scientific Revolution, 2 the
// Enlightenment, 3 its effects. The pulse runs one column a quarter of the run ----------
export const NODES = [
  { key: 'humanism', short: 'humanism', col: 0, row: 0, name: "पुनर्जागरण मानवतावाद और पुनः प्राप्त प्राचीन ग्रंथ" },
  { key: 'print', short: 'printing', col: 0, row: 1, name: "छापाखाना" },
  { key: 'voyages', short: 'exploration', col: 0, row: 2, name: "खोज-यात्राएँ: नई भूमियाँ, पौधे और लोग" },
  { key: 'reform', short: "धर्म-सुधार आंदोलन", col: 0, row: 3, name: "धर्म-सुधार चर्च के अधिकार को बाँट देता है" },
  { key: 'method', short: "नई पद्धति", col: 1, row: 0.8, name: "अवलोकन, प्रयोग और गणित" },
  { key: 'laws', short: "प्राकृतिक नियम", col: 1, row: 2.2, name: "प्राकृतिक नियम: न्यूटन का सुव्यवस्थित ब्रह्मांड" },
  { key: 'society', short: "तर्क और समाज", col: 2, row: 0.5, name: "शासन, कानून और अर्थव्यवस्था पर लागू तर्क" },
  { key: 'religion', short: "ईश्वरवाद और सहिष्णुता", col: 2, row: 1.5, name: "ईश्वरवाद, संशयवाद और सहिष्णुता का पक्ष" },
  { key: 'public', short: "पढ़ने वाली जनता", col: 2, row: 2.5, name: "सैलून, कॉफ़ी-घर और छपाई: पढ़ने वाली जनता" },
  { key: 'absolutists', short: "प्रबुद्ध निरंकुशतंत्र", col: 3, row: 0, name: "प्रबुद्ध निरंकुशतंत्र" },
  { key: 'toleration', short: 'toleration', col: 3, row: 1, name: "धार्मिक अल्पसंख्यकों के प्रति सहिष्णुता" },
  { key: 'market', short: "मुक्त व्यापार", col: 3, row: 2, name: "वाणिज्यवाद के विरुद्ध मुक्त व्यापार" },
  { key: 'revolution', short: 'revolutions', col: 3, row: 3, name: "अमेरिकी और फ़्रांसीसी क्रांतियाँ" },
];
export const EDGES = [
  ['humanism', 'method'], ['print', 'method'], ['voyages', 'method'], ['reform', 'method'], ['print', 'laws'], ['humanism', 'laws'],
  ['method', 'society'], ['laws', 'society'], ['laws', 'religion'], ['method', 'religion'], ['laws', 'public'],
  ['society', 'absolutists'], ['religion', 'toleration'], ['society', 'market'], ['society', 'revolution'], ['public', 'revolution'], ['public', 'absolutists'],
];
export const causeNow = c => { const v = 3 * frac(c / RUN), k = Math.floor(v); return { k, w: v - k }; };   // k: which column the pulses leave
