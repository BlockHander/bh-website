// Consequences of industrialization (AP World History Unit 6), c. 1750–1900: every date, number and name the pages,
// plates, readouts and questions use, and the clock of each scene. Pure functions; every loop closes on its scene's run.
// Sources are noted line by line; where historians disagree (deaths, migrant totals, output shares) the pages say
// "about" or "estimates vary". Regions of rule are drawn by modern country, spreading from a seed between two dates:
// a schematic of control, not a survey.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's year: holds at the start, runs forward, holds at the end, so the loop closes behind the fade
export const yearOf = (c, run, a, b, hold = 0.06) => a + (b - a) * smooth(hold, 0.86, frac(c / run));
const lerpSeries = (S, x) => { if (x <= S[0][0]) return S[0][1]; for (let i = 1; i < S.length; i++) if (x <= S[i][0]) { const [a, p] = S[i - 1], [b, q] = S[i]; return p + (q - p) * (x - a) / (b - a); } return S[S.length - 1][1]; };

export const UNIT = { n: 6, from: 1750, to: 1900, share: '12–15%' };
const C = (...names) => t => names.includes(t.country);

// ---------- the cover and 6.3: the scramble for Africa, 1870–1914 (Britannica, by country) ----------
// pow: br Britain, fr France, ot the other powers (Belgium's king, Germany, Portugal, Italy, Spain). The dates are the
// start of conquest or treaty and the year control was effective; a region's tiles fill from its seed between them.
export const AFR = { run: 30, from: 1870, to: 1914, resFrom: 1850, share1870: 10, share1914: 90 };   // about 10% of Africa under European rule in 1870, about 90% by 1914
export const afrYear = (c, res = 0) => yearOf(c, AFR.run, AFR.from + (AFR.resFrom - AFR.from) * res, AFR.to);
export const AFRICA = [
  // Britain
  { pow: 'br', name: "केप कॉलोनी, नेटाल, फिर बोअर गणराज्य", d0: 1806, d1: 1902, seed: [18.4, -33.9], where: C("दक्षिण अफ्रीका") },
  { pow: 'br', name: "बासुतोलैंड (लेसोथो)", d0: 1868, d1: 1868, seed: [27.5, -29.3], where: C("लेसोथो") },
  { pow: 'br', name: "स्वाज़ीलैंड", d0: 1903, d1: 1906, seed: [31.1, -26.3], where: C('eSwatini') },
  { pow: 'br', name: "बेचुआनालैंड (बोत्सवाना)", d0: 1885, d1: 1895, seed: [25.9, -24.6], where: C("बोत्सवाना") },
  { pow: 'br', name: "दक्षिणी रोडेशिया (ज़िम्बाब्वे)", d0: 1890, d1: 1897, seed: [29, -21], where: C("ज़िम्बाब्वे") },
  { pow: 'br', name: "उत्तरी रोडेशिया (ज़ाम्बिया)", d0: 1891, d1: 1900, seed: [28, -15.4], where: C("ज़ाम्बिया") },
  { pow: 'br', name: "न्यासालैंड (मलावी)", d0: 1891, d1: 1895, seed: [35, -15.8], where: C("मलावी") },
  { pow: 'br', name: "मिस्र", d0: 1882, d1: 1882.6, seed: [29.9, 31.2], where: C("मिस्र") },
  { pow: 'br', name: "आंग्ल-मिस्री सूडान", d0: 1896, d1: 1899, seed: [31, 21.5], where: C("सूडान", "दक्षिण सूडान") },
  { pow: 'br', name: "युगांडा", d0: 1890, d1: 1896, seed: [32.6, 0.3], where: C("युगांडा") },
  { pow: 'br', name: "ब्रिटिश पूर्वी अफ़्रीका (केन्या)", d0: 1888, d1: 1900, seed: [39.7, -4], where: C("केन्या") },
  { pow: 'br', name: "ब्रिटिश सोमालीलैंड", d0: 1884, d1: 1887, seed: [45, 10.4], where: C("सोमालीलैंड") },
  { pow: 'br', name: "लागोस, फिर नाइजीरिया", d0: 1861, d1: 1903, seed: [3.4, 6.5], where: C('Nigeria') },
  { pow: 'br', name: "गोल्ड कोस्ट और अशांति (घाना)", d0: 1874, d1: 1901, seed: [-1.25, 5.1], where: C("घाना") },
  { pow: 'br', name: "सिएरा लियोन", d0: 1808, d1: 1896, seed: [-13.2, 8.5], where: C("सिएरा लियोन") },
  { pow: 'br', name: "गांबिया", d0: 1816, d1: 1894, seed: [-16.6, 13.45], where: C("गाम्बिया") },
  // France
  { pow: 'fr', name: "अल्जीरिया", d0: 1830, d1: 1900, seed: [3.06, 36.75], where: C("अल्जीरिया") },
  { pow: 'fr', name: "ट्यूनीशिया", d0: 1881, d1: 1882, seed: [10.2, 36.8], where: C("ट्यूनीशिया") },
  { pow: 'fr', name: 'Morocco', d0: 1907, d1: 1912, seed: [-7.6, 33.6], where: t => t.country === 'Morocco' && t.lat < 34.8 },
  { pow: 'fr', name: "सेनेगल", d0: 1854, d1: 1890, seed: [-16.5, 16], where: C("सेनेगल") },
  { pow: 'fr', name: "मॉरीतानिया", d0: 1902, d1: 1912, seed: [-16, 18], where: C("मॉरीतानिया") },
  { pow: 'fr', name: "फ़्रांसीसी सूडान (माली)", d0: 1880, d1: 1898, seed: [-11.4, 14.4], where: C("माली") },
  { pow: 'fr', name: "गिनी", d0: 1880, d1: 1898, seed: [-13.7, 9.5], where: C("गिनी") },
  { pow: 'fr', name: "कोत दिव्वार", d0: 1886, d1: 1898, seed: [-3.7, 5.2], where: C("कोत द'इवोआर") },
  { pow: 'fr', name: "ऊपरी वोल्टा (बुर्किना फ़ासो)", d0: 1895, d1: 1898, seed: [-1.5, 12.4], where: C("बुर्किना फ़ासो") },
  { pow: 'fr', name: "दाहोमी (बेनिन)", d0: 1883, d1: 1894, seed: [2.6, 6.5], where: C("बेनिन") },
  { pow: 'fr', name: "नाइजर", d0: 1897, d1: 1912, seed: [2.1, 13.5], where: C("नाइजर") },
  { pow: 'fr', name: "चाड", d0: 1897, d1: 1912, seed: [15, 12.1], where: C("चाड") },
  { pow: 'fr', name: "उबांगी-शारी (मध्य अफ़्रीकी गणराज्य)", d0: 1889, d1: 1903, seed: [18.6, 4.4], where: C("मध्य अफ्रीकी गणराज्य") },
  { pow: 'fr', name: "फ़्रांसीसी कांगो और गैबॉन", d0: 1880, d1: 1890, seed: [9.45, 0.4], where: C("कांगो", "गैबॉन") },
  { pow: 'fr', name: "मेडागास्कर", d0: 1894, d1: 1897, seed: [46.3, -15.7], where: C("मेडागास्कर") },
  { pow: 'fr', name: "फ़्रांसीसी सोमालीलैंड (जिबूती)", d0: 1884, d1: 1888, seed: [43.1, 11.6], where: C("जिबूती") },
  // the other powers
  { pow: 'ot', who: "बेल्जियम", name: "कांगो मुक्त राज्य (लियोपोल्ड द्वितीय का), 1908 से बेल्जियम कांगो", d0: 1879, d1: 1895, seed: [13.05, -5.85], where: C("लोकतांत्रिक गणराज्य कांगो") },
  { pow: 'ot', who: "जर्मनी", name: "टोगोलैंड", d0: 1884, d1: 1899, seed: [1.2, 6.1], where: C("टोगो") },
  { pow: 'ot', who: "जर्मनी", name: "कामेरुन", d0: 1884, d1: 1907, seed: [9.7, 4.05], where: C("कैमरून") },
  { pow: 'ot', who: "जर्मनी", name: "जर्मन दक्षिण-पश्चिम अफ्रीका", d0: 1884, d1: 1894, seed: [15.15, -26.65], where: C("नामीबिया") },
  { pow: 'ot', who: "जर्मनी", name: "जर्मन पूर्वी अफ्रीका", d0: 1885, d1: 1898, seed: [39.3, -6.8], where: C("तंज़ानिया", "रवांडा", "बुरुंडी") },
  { pow: 'ot', who: "पुर्तगाल", name: "अंगोला (तट)", d0: 1575, d1: 1850, seed: [13.2, -8.8], where: t => t.country === 'Angola' && t.lon < 14.6 },
  { pow: 'ot', who: "पुर्तगाल", name: "अंगोला (भीतरी भाग)", d0: 1880, d1: 1915, seed: [15, -11], where: C('Angola') },
  { pow: 'ot', who: "पुर्तगाल", name: "मोज़ाम्बिक", d0: 1880, d1: 1902, seed: [34.8, -19.8], where: C("मोज़ाम्बिक") },
  { pow: 'ot', who: "पुर्तगाल", name: "पुर्तगाली गिनी", d0: 1879, d1: 1915, seed: [-15.6, 11.85], where: C('Guinea-Bissau') },
  { pow: 'ot', who: "इटली", name: "इरीट्रिया", d0: 1882, d1: 1890, seed: [42.7, 13], where: C("इरीट्रिया") },
  { pow: 'ot', who: "इटली", name: "इतालवी सोमालीलैंड", d0: 1889, d1: 1905, seed: [45.3, 2.05], where: C("सोमालिया") },
  { pow: 'ot', who: "इटली", name: "लीबिया (उस्मानियों से छीना)", d0: 1911, d1: 1912.5, seed: [13.2, 32.9], where: C("लीबिया") },
  { pow: 'ot', who: "स्पेन", name: "स्पेनी सहारा", d0: 1884, d1: 1912, seed: [-15.9, 23.7], where: C("प. सहारा") },
  { pow: 'ot', who: "स्पेन", name: "उत्तरी मोरक्को", d0: 1912, d1: 1913, seed: [-5.3, 35.6], where: t => t.country === 'Morocco' && t.lat >= 34.8 },
  { pow: 'ot', who: "स्पेन", name: "स्पेनी गिनी", d0: 1858, d1: 1900, seed: [8.8, 3.75], where: C("भूमध्यरेखीय गिनी") },
];
export const INDEPENDENT = ["इथियोपिया", "लाइबेरिया"];   // the two African states still independent in 1914
// the African countries (the map also shows southern Europe and Arabia)
export const AFRICAN = ["अल्जीरिया", "ट्यूनीशिया", 'Morocco', "लीबिया", "मिस्र", "प. सहारा", "मॉरीतानिया", "माली", "नाइजर", "चाड", "सूडान", "इरीट्रिया", "सेनेगल", "बुर्किना फ़ासो", "इथियोपिया", "गाम्बिया", 'Nigeria',
  "कैमरून", 'Guinea-Bissau', "गिनी", "जिबूती", "बेनिन", "दक्षिण सूडान", "सोमालिया", "घाना", "टोगो", "सोमालीलैंड", "कोत द'इवोआर", "मध्य अफ्रीकी गणराज्य", "सिएरा लियोन", "लाइबेरिया", "केन्या",
  "लोकतांत्रिक गणराज्य कांगो", "युगांडा", "कांगो", "भूमध्यरेखीय गिनी", "गैबॉन", "साओ तोमे और प्रिंसिपे", "रवांडा", "तंज़ानिया", "बुरुंडी", 'Angola', "ज़ाम्बिया", "मलावी", "मोज़ाम्बिक", "मेडागास्कर", "ज़िम्बाब्वे",
  "नामीबिया", "बोत्सवाना", "दक्षिण अफ्रीका", 'eSwatini', "लेसोथो"];
// the scramble's turning points (Britannica)
export const AFR_EVENTS = [
  { y: 1869, text: "स्वेज़ नहर खुलती है" },
  { y: 1879, text: "स्टैनली लियोपोल्ड द्वितीय के लिए कांगो पर दावा जमाता है" },
  { y: 1882, text: "ब्रिटेन मिस्र पर क़ब्ज़ा करता है" },
  { y: 1884, text: "बर्लिन सम्मेलन, 1884–1885" },
  { y: 1885, text: "लियोपोल्ड द्वितीय के कांगो मुक्त राज्य को मान्यता" },
  { y: 1896, text: "इथियोपिया अदवा में इटली को हराता है (1 मार्च)" },
  { y: 1898, text: "ओमदुरमान; फ़शोदा संकट" },
  { y: 1899, text: "दक्षिण अफ़्रीकी (बोअर) युद्ध, 1899–1902" },
  { y: 1908, text: "बेल्जियम लियोपोल्ड द्वितीय से कांगो ले लेता है" },
  { y: 1912, text: "मोरक्को बँटता है; इटली लीबिया ले लेता है" },
];
export const afrEvent = y => AFR_EVENTS.filter(e => e.y <= y + 1e-6).pop() || null;
export const AFR_PLACES = [
  { name: "स्वेज़ नहर", y: 1869, lon: 32.35, lat: 30.6 },
  { name: 'Adwa', y: 1896, lon: 38.9, lat: 14.17 },
  { name: "फ़शोदा", y: 1898, lon: 32.1, lat: 9.9 },
  { name: "किम्बरले", y: 1871, lon: 24.77, lat: -28.74 },
];
export const BERLIN = { from: 1884, to: 1885, powers: 14 };   // 14 states sent delegates; no African ruler was invited
// 6.3: resistance in Africa, each rising in its year (Britannica)
export const RESIST = [
  { key: 'xhosa', name: "खोसा पशु-वध", y: 1856, end: 1857, lon: 27.5, lat: -32.8, kind: 'millenarian', text: "नोंगकाउसे की भविष्यवाणी: पशुओं को मार डालो, तो मृत लौट आएँगे और अंग्रेज़ बह जाएँगे। हज़ारों लोग भूख से मरे।" },
  { key: 'zulu', name: "ज़ुलू राज्य, इसांदलवाना", y: 1879, lon: 30.65, lat: -28.36, kind: 'direct', text: "ज़ुलू सेना ने इसांदलवाना (22 जनवरी 1879) में एक ब्रिटिश टुकड़ी को नष्ट कर दिया; ब्रिटेन उसी जुलाई उलुंदी में जीता।" },
  { key: 'mahdi', name: "महदी राज्य", y: 1881, end: 1898, lon: 32.48, lat: 15.65, kind: 'religious', text: "मुहम्मद अहमद, महदी, ने मिस्रियों और अंग्रेज़ों को सूडान से खदेड़ दिया (ख़ार्तूम, 1885); उसका राज्य 1898 में ओमदुरमान में गिरा।" },
  { key: 'samori', name: "सामोरी तूरे", y: 1882, end: 1898, lon: -8.9, lat: 10.6, kind: 'direct', text: "सामोरी तूरे के वासुलू साम्राज्य ने फ़्रांसीसियों से सोलह वर्ष लड़ाई की, 1898 में उसके पकड़े जाने तक।" },
  { key: 'adwa', name: "इथियोपिया, अदवा", y: 1896, lon: 38.9, lat: 14.17, kind: 'state', text: "मेनेलिक द्वितीय की सेना ने, आधुनिक राइफ़लों से लैस होकर, अदवा में इटली को हराया: इथियोपिया स्वतंत्र बना रहा।" },
  { key: 'asante', name: "या असांतेवा", y: 1900, lon: -1.62, lat: 6.69, kind: 'direct', text: "अशांति की राजमाता या असांतेवा ने अंग्रेज़ों के विरुद्ध स्वर्ण स्टूल का युद्ध (1900) छेड़ा।" },
];
export const resistNow = y => RESIST.filter(r => r.y <= y + 1e-6).pop() || null;

// ---------- 6.1 rationales: Europe's share of the world's land, and the motives ----------
// Fieldhouse's figures, as quoted by Headrick (The Tools of Empire, 1981): land occupied or controlled by Europeans and
// their descendants (including former colonies such as the Americas), percent of the world's land surface
export const LANDSHARE = [[1800, 35], [1878, 67], [1914, 84]];
export const WHY = { run: 30 };
export const MOTIVES = [
  { key: 'econ', name: "आर्थिक", what: "उद्योग के लिए कच्चा माल, बाज़ार और निवेश" },
  { key: 'ideas', name: "वैचारिक", what: "“सभ्य बनाने का मिशन”, मिशनरी, सामाजिक डार्विनवाद" },
  { key: 'nation', name: "राष्ट्रवाद", what: "प्रतिष्ठा, प्रतिद्वंद्विता, बंदरगाह और कोयला-भरण केंद्र" },
  { key: 'tools', name: "साधन", what: "भाप के जहाज़, कुनैन, ब्रीच-लोडिंग राइफ़लें, मैक्सिम गन" },
];
export const motiveU = (c, i) => { const u = frac(c / WHY.run); return smooth(0.03 + 0.14 * i, 0.13 + 0.14 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const motiveNow = c => { const u = frac(c / WHY.run); let k = 0; MOTIVES.forEach((m, i) => { if (u >= 0.03 + 0.14 * i) k = i; }); return MOTIVES[k]; };
export const barU = (c, i) => { const u = frac(c / WHY.run); return smooth(0.1 + 0.16 * i, 0.24 + 0.16 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const IDEAS = {
  spencer: { who: "हर्बर्ट स्पेंसर", y: 1864, what: "“योग्यतम की उत्तरजीविता”" },
  kipling: { who: "रुडयार्ड किपलिंग", y: 1899, what: "“श्वेत व्यक्ति का भार”" },
  ferry: { y: 1885, who: "जूल फ़ेरी" },          // his speech on colonial policy to the Chamber of Deputies, 28 July 1885
  maxim: 1884, quinine: 1820,                      // the Maxim gun demonstrated in 1884; quinine isolated in 1820 (Pelletier and Caventou)
};

// ---------- 6.2 state expansion in Asia and the Pacific, 1750–1914 ----------
// Each area's tiles take the date of the nearest of its seeds (Britannica): British India annexed piece by piece,
// French Indochina, the Dutch East Indies, Russia's Central Asia, Japan's Taiwan and Korea; the Philippines Spanish,
// then American from 1898. pow: br, fr, ot (Netherlands, Russia, Japan, the US), old (Spain and Portugal)
export const ASIA = { run: 30, from: 1750, to: 1914 };
export const asiaYear = c => yearOf(c, ASIA.run, ASIA.from, ASIA.to);
export const ASIA_RULE = [
  { pow: 'br', name: "ब्रिटिश भारत", where: C("भारत", "पाकिस्तान", "बांग्लादेश"), seeds: [
    [88.4, 22.6, 1757, "बंगाल (प्लासी)"], [85.5, 25.5, 1765, "बिहार"], [80.3, 13.1, 1792, "कर्नाटक"], [76.6, 12.3, 1799, "मैसूर"], [78.5, 10.5, 1801, "सुदूर दक्षिण"],
    [77.2, 28.6, 1803, "दिल्ली"], [72.9, 19.1, 1818, "मराठा क्षेत्र"], [78.2, 22.5, 1818, "मध्य भारत"], [74, 26.5, 1818, "राजपूताना"], [92, 26.2, 1826, "असम"],
    [68.4, 25.4, 1843, "सिंध"], [74.3, 31.5, 1849, "पंजाब"], [75, 34, 1846, "कश्मीर"], [81, 26.8, 1856, "अवध"], [70, 31, 1849, "सीमांत"]] },
  { pow: 'br', name: "सीलोन", where: C("श्रीलंका"), seeds: [[79.9, 6.9, 1796, "सीलोन"]] },
  { pow: 'br', name: "बर्मा", where: C("म्यांमार"), seeds: [[93.5, 20.2, 1826, "अराकान"], [98.4, 14, 1826, "तेनासेरिम"], [96.2, 16.8, 1852, "निचला बर्मा"], [96.1, 21.9, 1885, "ऊपरी बर्मा"], [97, 25.4, 1886, "उत्तर"]] },
  { pow: 'br', name: "मलाया और बोर्नियो", where: t => ["मलेशिया", "सिंगापुर", "ब्रुनेई"].includes(t.country), seeds: [[100.3, 5.4, 1786, "पेनांग"], [103.8, 1.35, 1819, "सिंगापुर"], [101.7, 3.1, 1874, "मलय राज्य"], [102.5, 5, 1909, "उत्तरी राज्य"], [113, 3, 1888, "सारावाक, ब्रुनेई, उत्तरी बोर्नियो"]] },
  { pow: 'fr', name: "फ़्रांसीसी इंडोचीन", where: C("वियतनाम", "कंबोडिया", "लाओस"), seeds: [[106.7, 10.8, 1859, "साइगॉन, कोचीनचीन"], [104.9, 11.6, 1863, "कंबोडिया"], [107.6, 16.5, 1883, "अन्नम"], [105.8, 21, 1884, "टोंकिन"], [102.6, 18, 1893, "लाओस"]] },
  { pow: 'ot', who: "नीदरलैंड्स", name: "डच ईस्ट इंडीज़", where: C("इंडोनेशिया"), seeds: [[106.8, -6.2, 1750, "बटाविया"], [110.4, -7.5, 1830, "जावा (जावा युद्ध के बाद)"], [100.4, -0.9, 1838, "पश्चिमी सुमात्रा"], [104, -3, 1860, "दक्षिणी सुमात्रा"],
    [113, -1, 1860, "बोर्नियो"], [128, -3.5, 1750, "मोलुक्का"], [120, -2, 1905, "सुलावेसी"], [95.3, 5.4, 1904, "आचेह"], [115.2, -8.5, 1908, "बाली"], [138, -4, 1898, "पश्चिमी न्यू गिनी"], [121, -9.5, 1910, "लेसर सुंडा"]] },
  { pow: 'ot', who: "जर्मनी और ब्रिटेन", name: "न्यू गिनी", where: C("पापुआ न्यू गिनी"), seeds: [[147, -6, 1884, "न्यू गिनी"]] },
  { pow: 'ot', who: 'Russia', name: "रूसी मध्य एशिया", where: C("कज़ाख़स्तान", "उज़्बेकिस्तान", "किर्गिज़स्तान", "ताजिकिस्तान", "तुर्कमेनिस्तान"), seeds: [[72, 50, 1822, "कज़ाख़ स्टेपी"], [76.9, 43.25, 1854, "वेरनी (अल्माती)"],
    [69.3, 41.3, 1865, "ताशकंद"], [67, 39.65, 1868, "समरकंद"], [71.8, 40.4, 1876, "ख़ोकंद"], [68.8, 38.6, 1868, "बुख़ारा (संरक्षित राज्य)"], [61.8, 37.6, 1884, "मर्व"], [74.6, 42.9, 1867, "किर्गिज़ क्षेत्र"]] },
  { pow: 'ot', who: 'Russia', name: "रूसी सुदूर पूर्व", where: t => t.country === 'Russia' && t.lon > 127 && t.lat < 54, seeds: [[132, 47, 1858, "आमूर"], [131.9, 43.1, 1860, "व्लादिवोस्तोक"]] },
  { pow: 'ot', who: "जापान", name: 'Taiwan', where: C('Taiwan'), seeds: [[121, 23.7, 1895, 'Taiwan']] },
  { pow: 'ot', who: "जापान", name: "कोरिया", where: C("उत्तर कोरिया", "दक्षिण कोरिया"), seeds: [[126.98, 37.57, 1905, "कोरिया (1905 में संरक्षित राज्य, 1910 में विलय)"]] },
  { pow: 'ot', who: "संयुक्त राज्य", name: "फ़िलीपींस", where: C("फ़िलीपींस"), seeds: [[121, 14.6, 1898, "फ़िलीपींस"]] },
  { pow: 'old', who: "स्पेन", name: "स्पेनी फ़िलीपींस", where: C("फ़िलीपींस"), seeds: [[121, 14.6, 1571, "मनीला"]], until: 1898 },
  { pow: 'old', who: "पुर्तगाल", name: "पुर्तगाली तिमोर", where: C('Timor-Leste'), seeds: [[125.6, -8.55, 1702, "दिली"]] },
];
export const RUSSIA_OLD = 1700;   // Siberia: Russian since the 1600s
export const ASIA_PLACES = [
  { key: 'plassey', name: "प्लासी", y: 1757, lon: 88.25, lat: 23.8, pow: 'br' },
  { key: 'singapore', name: "सिंगापुर", y: 1819, lon: 103.8, lat: 1.35, pow: 'br' },
  { key: 'hong-kong', name: "हांगकांग", y: 1842, lon: 114.17, lat: 22.3, pow: 'br' },
  { key: 'meerut-1857', name: "मेरठ, 1857", y: 1857, lon: 77.7, lat: 29, pow: 'br' },
  { key: 'saigon', name: "साइगॉन", y: 1859, lon: 106.7, lat: 10.8, pow: 'fr' },
  { key: 'tashkent', name: "ताशकंद", y: 1865, lon: 69.3, lat: 41.3, pow: 'ot' },
  { key: 'seoul', name: "सियोल", y: 1910, lon: 126.98, lat: 37.57, pow: 'ot' },
];
export const ASIA_EVENTS = [
  { y: 1757, text: "ईस्ट इंडिया कंपनी प्लासी में जीतती है" },
  { y: 1765, text: "कंपनी को बंगाल से कर वसूलने का अधिकार मिलता है" },
  { y: 1799, text: "मैसूर का पतन (टीपू सुल्तान मारा गया)" },
  { y: 1818, text: "मराठा शक्तियाँ पराजित" },
  { y: 1825, text: "डच शासन के विरुद्ध जावा युद्ध (1825–1830)" },
  { y: 1830, text: "जावा में कृषि व्यवस्था (कल्टीवेशन सिस्टम)" },
  { y: 1849, text: "ब्रिटेन पंजाब का विलय करता है" },
  { y: 1857, text: "भारतीय विद्रोह, 1857–1858" },
  { y: 1858, text: "भारत में ताज का शासन: राज" },
  { y: 1862, text: "फ़्रांस कोचीनचीन लेता है" },
  { y: 1865, text: "रूस ताशकंद लेता है" },
  { y: 1876, text: "विक्टोरिया भारत की साम्राज्ञी बनीं" },
  { y: 1885, text: "ब्रिटेन ऊपरी बर्मा जीतता है" },
  { y: 1887, text: "फ़्रांस इंडोचीन संघ बनाता है" },
  { y: 1895, text: "जापान ताइवान लेता है" },
  { y: 1898, text: "अमेरिका हवाई और फ़िलीपींस लेता है" },
  { y: 1910, text: "जापान कोरिया का विलय करता है" },
];
export const asiaEvent = y => ASIA_EVENTS.filter(e => e.y <= y + 1e-6).pop() || null;
export const INDIA = { plassey: 1757, revolt: [1857, 1858], raj: 1858, empress: 1876, congress: 1885 };   // the Indian National Congress: 1885

// ---------- 6.4 export economies: a raw material each, carried to the industrial core, finished goods back ----------
// (Britannica; the regions are the classic examples the course names: cotton, rubber, palm oil, sugar, wheat, meat,
// guano, metals and minerals)
export const ECON = { run: 30 };
export const EXPORTS = [
  { key: 'cotton', name: 'cotton', where: "मिस्र, भारत, अमेरिकी दक्षिण", at: [[31, 30.2], [77, 21], [-87, 33]], cty: ["मिस्र", "भारत"], states: ['MS', 'AL', 'GA', 'SC', 'LA', 'TX', 'AR', 'TN'] },
  { key: 'rubber', name: 'rubber', where: "कांगो, अमेज़न", at: [[23, -2], [-60, -3.1]], cty: ["लोकतांत्रिक गणराज्य कांगो"], poly: [[-70, 1], [-50, 1], [-50, -9], [-70, -9]], polyCty: "ब्राज़ील" },
  { key: 'palm', name: "ताड़ का तेल", where: "पश्चिम अफ़्रीका", at: [[7, 6]], cty: ['Nigeria', "घाना", "बेनिन", "टोगो", "कोत द'इवोआर", "सिएरा लियोन"] },
  { key: 'sugar', name: 'sugar', where: "क्यूबा, हवाई, जावा", at: [[-79, 22], [110.4, -7.3]], cty: ["क्यूबा"], poly: [[105, -6], [115, -6], [115, -9], [105, -9]], polyCty: "इंडोनेशिया" },
  { key: 'wheat', name: "गेहूँ और गोमांस", where: "अर्जेंटीना, ऑस्ट्रेलिया", at: [[-61, -34], [146, -33]], cty: ["अर्जेंटीना", "उरुग्वे"], poly: [[138, -26], [154, -26], [154, -39], [138, -39]], polyCty: "ऑस्ट्रेलिया" },
  { key: 'guano', name: "गुआनो और नाइट्रेट", where: "पेरू, चिली", at: [[-76.2, -13.6], [-69.9, -21]], cty: ["पेरू", "चिली"] },
  { key: 'minerals', name: "सोना, हीरे और तांबा", where: "दक्षिण अफ़्रीका, चिली, ज़ाम्बिया", at: [[28, -26.2], [24.77, -28.74]], cty: ["दक्षिण अफ्रीका"] },
];
export const CORE = ['United Kingdom', "फ़्रांस", "जर्मनी", "बेल्जियम", "नीदरलैंड"];
export const CORE_US = ['NY', 'PA', 'NJ', 'MA', 'CT', 'RI', 'OH', 'MI', 'IL', 'IN', 'WI', 'MD', 'DE', 'NH', 'VT', 'ME'];
export const LONDON = [-0.1, 51.5];
export const EX_T = { first: 0.04, step: 0.1, fly: 0.12, back: 0.8 };   // each commodity's slot in the run; finished goods go back out at 0.8
export const exportU = (c, i) => { const s = EX_T.first + EX_T.step * i; return smooth(s, s + EX_T.fly, frac(c / ECON.run)); };
export const goodsU = c => smooth(EX_T.back, EX_T.back + 0.1, frac(c / ECON.run));
export const exportNow = c => { const u = frac(c / ECON.run); if (u >= EX_T.back) return null; let k = 0; EXPORTS.forEach((e, i) => { if (u >= EX_T.first + EX_T.step * i) k = i; }); return EXPORTS[k]; };
// shares of world manufacturing output, percent (Bairoch 1982, as tabulated by Paul Kennedy, The Rise and Fall of the
// Great Powers, 1987, table 6). Other historians think Asia's early shares too high, but the direction is not disputed.
export const MFG_YEARS = [1750, 1800, 1830, 1860, 1880, 1900];
export const MFG = {
  china: [32.8, 33.3, 29.8, 19.7, 12.5, 6.2],
  india: [24.5, 19.7, 17.6, 8.6, 2.8, 1.7],
  uk: [1.9, 4.3, 9.5, 19.9, 22.9, 18.5],
  us: [0.1, 0.8, 2.4, 7.2, 14.7, 23.6],
};
export const mfgAt = (k, y) => MFG[k][MFG_YEARS.indexOf(y)];
export const SUEZ = { opened: 1869, shares: 1875, egyptDebt: 1876 };   // Britain bought Egypt's canal shares in 1875; the Caisse de la Dette, 1876
export const KIMBERLEY = 1871, RAND = 1886, DEBEERS = 1888;

// ---------- 6.5 economic imperialism in China: opium in, silver out, the treaty ports, the spheres ----------
export const CHINA = { run: 30, from: 1800, to: 1900 };
export const chinaYear = c => yearOf(c, CHINA.run, CHINA.from, CHINA.to);
// opium chests imported a year: about 4,500 in 1800, about 10,000 in the 1820s, about 40,000 by 1838 (Britannica;
// estimates vary). Drawn one chest per thousand.
export const OPIUM = [[1800, 4500], [1825, 10000], [1838, 40000]];
export const opiumAt = y => y > 1839 ? null : Math.exp(lerpSeries(OPIUM.map(([a, b]) => [a, Math.log(b)]), y));
export const LIN = { y: 1839, chests: 20283, place: "हुमेन" };   // Lin Zexu destroyed 20,283 chests at Humen, June 1839
export const OPIUM_WARS = [{ n: "पहली", from: 1839, to: 1842, treaty: "नानजिंग की संधि (1842)" }, { n: "दूसरी", from: 1856, to: 1860, treaty: "तियानजिन की संधियाँ (1858), पेकिंग का समझौता (1860)" }];
export const NANJING = { y: 1842, indemnity: 21, ports: 5, cede: "हांगकांग" };   // 21 million silver dollars; five ports; Hong Kong ceded
export const PORTS = [
  { name: "ग्वांगझाउ (कैंटन)", y: 1842, lon: 113.26, lat: 23.13 }, { name: "श्यामन (अमॉय)", y: 1842, lon: 118.08, lat: 24.48 }, { name: "फूझाउ", y: 1842, lon: 119.3, lat: 26.08 },
  { name: "निंगबो", y: 1842, lon: 121.55, lat: 29.87 }, { name: "शंघाई", y: 1842, lon: 121.47, lat: 31.23 },
  { name: "तियानजिन", y: 1860, lon: 117.2, lat: 39.13 }, { name: "हांकाउ", y: 1861, lon: 114.3, lat: 30.6 }, { name: "यिंगकाउ (न्यूज़ुआंग)", y: 1861, lon: 122.2, lat: 40.7 },
];
// spheres of influence, about 1898 (Britannica): rough polygons over the provinces, [lon, lat]
export const SPHERES = [
  { pow: 'br', name: "ब्रिटेन: यांग्त्ज़ी घाटी", y: 1898, poly: [[102, 33.5], [112, 33.5], [118.5, 34.5], [122.5, 32.5], [122.5, 28.5], [117, 28], [113, 25.3], [108, 26], [102, 26.5], [97.5, 28.5], [99, 32]] },
  { pow: 'fr', name: "फ़्रांस: युन्नान, गुआंग्शी और गुआंगझाउवान", y: 1897, poly: [[97.5, 28.5], [102, 26.5], [108, 26], [111.5, 24], [111.5, 21], [106, 21.5], [101, 21], [97.5, 24]] },
  { pow: 'ot', who: "जर्मनी", name: "जर्मनी: शानडोंग", y: 1898, poly: [[114.8, 36.2], [115.5, 38.3], [118.5, 38.4], [122.8, 37.6], [121, 35.4], [118.5, 34.4], [116, 34.6]] },
  { pow: 'ot', who: 'Russia', name: "रूस: मंचूरिया", y: 1898, poly: [[119, 40.5], [121, 38.7], [123, 39.6], [125, 40.2], [131, 42.5], [135, 48.5], [127, 53.6], [119, 53.4], [117, 47]] },
  { pow: 'ot', who: "जापान", name: "जापान: फ़ूजियान", y: 1898, poly: [[115.8, 24.6], [117, 23.5], [120.5, 26.5], [120.5, 28], [118.2, 28.3], [116.4, 26.5]] },
];
export const CHINA_EVENTS = [
  { y: 1800, text: "भारतीय अफ़ीम कैंटन को, भुगतान चाँदी में" },
  { y: 1839, text: "लिन ज़ेशू 20,283 पेटियाँ नष्ट करते हैं" },
  { y: 1840, text: "पहला अफ़ीम युद्ध (1839–1842)" },
  { y: 1842, text: "नानजिंग की संधि: हांगकांग, पाँच बंदरगाह" },
  { y: 1850, text: "ताइपिंग विद्रोह (1850–1864)" },
  { y: 1856, text: "दूसरा अफ़ीम युद्ध (1856–1860)" },
  { y: 1860, text: "पेकिंग का समझौता: और बंदरगाह" },
  { y: 1895, text: "जापान चीन को हराता है; ताइवान सौंपा गया" },
  { y: 1898, text: "शक्तियाँ प्रभाव क्षेत्र बाँट लेती हैं" },
  { y: 1899, text: "अमेरिका के “खुले द्वार” के नोट" },
];
export const chinaEvent = y => CHINA_EVENTS.filter(e => e.y <= y + 1e-6).pop() || null;
export const OPIUM_ROUTE = [[88.3, 22.5], [89, 19.5], [92, 14], [95, 8.5], [98.3, 5.8], [100.8, 3], [103.9, 1.2], [106, 4.5], [109.3, 11], [111.5, 17], [113.6, 22.2]];
export const CANTON = [113.26, 23.13], CALCUTTA = [88.35, 22.55];
export const LATAM = { britishInvest: "रेलवे, बंदरगाह, खानें और ऋण", bananas: 1899 };   // United Fruit: 1899

// ---------- 6.6 and 6.7 migration: McKeown's three great circuits, the coerced routes, the enclaves ----------
// Adam McKeown, "Global Migration, 1846–1940," Journal of World History 15 (2004): long-distance migrants, millions
export const CIRCUITS = [
  { key: 'atl', name: "यूरोपीय लोग अमेरिका की ओर", lo: 55, hi: 58, pal: 'red', routes: [
    [[-8, 53.3], [-30, 50], [-55, 44], [-71.06, 42.36]], [[10, 53.5], [0, 50.5], [-30, 45], [-74, 40.7]], [[24, 57], [0, 57.5], [-40, 52], [-71.2, 46.8]],
    [[14.3, 40.8], [-6, 36], [-18, 30], [-30, 18], [-46.3, -23.9]], [[14.3, 40.8], [-6, 36], [-18, 30], [-30, 8], [-58.4, -34.6]]] },
  { key: 'south', name: "भारतीय और दक्षिणी चीनी दक्षिण-पूर्व एशिया, हिंद महासागर के तटवर्ती क्षेत्रों और दक्षिण प्रशांत की ओर", short: "भारतीय और दक्षिणी चीनी दक्षिण-पूर्व एशिया की ओर", lo: 48, hi: 52, pal: 'blue', routes: [
    [[88.3, 22.5], [92, 17], [96.2, 16.8]], [[80.3, 13.1], [90, 6], [100.3, 5.4], [101.7, 3.1]], [[113.3, 23.1], [110, 12], [103.8, 1.35]],
    [[118.1, 24.5], [120, 18], [120.97, 14.6]], [[113.3, 23.1], [109, 5], [106.8, -6.2]], [[80.3, 13.1], [70, -5], [57.5, -20.2]]] },
  { key: 'north', name: "पूर्वोत्तर एशियाई और रूसी मंचूरिया, साइबेरिया और मध्य एशिया की ओर", short: "मंचूरिया, साइबेरिया, मध्य एशिया की ओर", lo: 46, hi: 51, pal: 'dark', routes: [
    [[117, 36.5], [121, 40], [123.4, 41.8], [126.6, 45.8]], [[37.6, 55.75], [60, 56], [82.9, 55]], [[30.5, 50.4], [50, 48], [69.3, 41.3]], [[37.6, 55.75], [70, 54], [104.3, 52.3]]] },
];
export const MCKEOWN = { from: 1846, to: 1940 };
// coerced and contract labor (Northrup, Indentured Labor in the Age of Imperialism, 1995; Britannica)
export const BOUND = [
  { key: 'india', name: "गिरमिटिया भारतीय", to: "मॉरीशस, कैरिबियन, नेटाल, फ़िजी", y0: 1834, y1: 1917, routes: [
    [[80.3, 13.1], [60, -15], [20, -37], [-10, -15], [-40, 0], [-61.2, 10.6]], [[80.3, 13.1], [55, -15], [31, -29.9]], [[80.3, 13.1], [100, -15], [120, -37], [155, -35], [178.4, -18.1]]] },
  { key: 'china', name: "चीनी अनुबंधित मज़दूर", to: "क्यूबा और पेरू", y0: 1847, y1: 1874, routes: [
    [[113.3, 23.1], [106, -7], [60, -32], [20, -37], [-20, -5], [-60, 15], [-82.4, 23.1]]] },
  { key: 'convict', name: "ब्रिटिश कैदी", to: "ऑस्ट्रेलिया", y0: 1788, y1: 1868, routes: [
    [[-0.1, 51.5], [-20, 20], [0, -30], [20, -38], [80, -40], [115, -35], [151.2, -33.9]]] },
];
export const CONVICTS = 162000;   // transported to Australia, 1788–1868 (about)
export const CUBA_CHINESE = 125000, PERU_CHINESE = 100000;   // about, 1847–1874
export const INDIAN_INDENTURED = 1.3;   // millions, about (Northrup)
export const MIG = { run: 30 };
export const IRELAND = { c1841: 8175124, c1851: 6552385, died: 1, left: 1 };   // census of Ireland; the famine, 1845–1852: about a million died, a million or more emigrated
export const WORLDPOP = [[1800, 1.0], [1900, 1.6]];   // billions, about (UN estimates)
// 6.7: enclaves (red) and receiving societies' restrictions (blue), each rising in its year
export const ENCLAVES = [
  { key: 'chinatown-san-francisco', name: "चाइनाटाउन, सैन फ़्रांसिस्को", y: 1850, lon: -122.4, lat: 37.8 },
  { key: 'irish-boston-and-new-york', name: "आयरिश बोस्टन और न्यूयॉर्क", y: 1847, lon: -71.06, lat: 42.36 },
  { key: 'italians-in-buenos-aires', name: "ब्यूनस आयर्स में इतालवी", y: 1880, lon: -58.4, lat: -34.6 },
  { key: 'indians-in-natal-and-trinidad', name: "नेटाल और त्रिनिदाद में भारतीय", y: 1860, lon: 31, lat: -29.9 },
  { key: 'chinese-in-singapore-and-malaya', name: "सिंगापुर और मलाया में चीनी", y: 1850, lon: 103.8, lat: 1.35 },
  { key: 'japanese-in-hawaii', name: "हवाई में जापानी", y: 1885, lon: -157.8, lat: 21.3 },
];
export const LIMITS = [
  { name: "चीनी अपवर्जन अधिनियम, अमेरिका", y: 1882, lon: -77, lat: 38.9 },
  { name: "श्वेत ऑस्ट्रेलिया (आप्रवासन प्रतिबंध अधिनियम)", y: 1901, lon: 145, lat: -37.8 },
];
export const migU = (c, i) => { const u = frac(c / MIG.run); return smooth(0.04 + 0.12 * i, 0.2 + 0.12 * i, u) * (1 - smooth(0.92, 0.99, u)); };
export const EFF = { run: 30, from: 1840, to: 1910 };
export const effYear = c => yearOf(c, EFF.run, EFF.from, EFF.to);

// ---------- 6.8 causation: the age on one line, causes joined to their effects ----------
// [year, short name, row (0 industry and trade, 1 empire and resistance, 2 people on the move), its cause (index) or −1]
export const EVENTS = [
  [1757, "प्लासी", 1, -1],
  [1769, "वाट का इंजन", 0, -1],
  [1780, "तुपाक अमारू द्वितीय", 1, -1],
  [1788, "ऑस्ट्रेलिया को कैदी", 2, -1],
  [1830, "जावा की कृषि व्यवस्था", 0, -1],
  [1834, "भारतीय गिरमिटिया प्रथा", 2, -1],
  [1839, "अफ़ीम युद्ध", 1, 0],
  [1842, "संधि बंदरगाह", 0, 6],
  [1845, "आयरलैंड का अकाल", 2, -1],
  [1857, "भारतीय विद्रोह", 1, 0],
  [1858, "राज", 1, 9],
  [1869, "स्वेज़ नहर", 0, 1],
  [1876, "प्रशीतित जहाज़", 0, 1],
  [1882, "Chinese Exclusion Act", 2, -1],
  [1884, "बर्लिन सम्मेलन", 1, 11],
  [1896, 'Adwa', 1, 14],
  [1898, "चीन में प्रभाव क्षेत्र", 0, 7],
].map(([y, name, row, cause]) => ({ y, name, row, cause }));
export const CAUSE = { run: 30, from: 1750, to: 1902 };
export const causeYear = c => yearOf(c, CAUSE.run, CAUSE.from, CAUSE.to);
// the region a power last began to take by year y (for the plates)
export const afrLatest = (pow, y) => { let best = null; for (const r of AFRICA) if (r.pow === pow && r.d0 <= y && r.d0 >= 1860 && (!best || r.d0 >= best.d0)) best = r; return best; };
