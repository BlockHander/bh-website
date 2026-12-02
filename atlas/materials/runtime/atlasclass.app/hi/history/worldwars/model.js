// Period 7 (1890–1945) model: every number the pages, readouts, plates and questions quote, and every date the
// figure plays. Pure functions; each scene reads one clock (seconds) through the helpers below, and every loop closes
// on itself. Dates are decimal years (D(1898, 5, 1) = 1 May 1898). Sources in the comments; where the sources disagree
// the range is given and the text says so.
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const lin = (a, b, x) => clamp01((x - a) / (b - a));
const DAYS = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
export const D = (y, m = 1, d = 1) => y + (DAYS[m - 1] + d - 1) / 365;
const MON = ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
export const month = t => `${MON[Math.min(11, Math.floor(frac(t) * 12 + 1e-6))]} ${Math.floor(t)}`;
export const day = t => { const y = Math.floor(t), n = Math.round(frac(t) * 365); let m = 11; while (m > 0 && DAYS[m] > n) m--; return `${n - DAYS[m] + 1} ${MON[m]} ${y}`; };
// a date run: forward from d0 to d1 over most of the loop, a hold, then a quick, smooth rewind (nothing jumps)
export const playDate = (u, d0, d1, hold = 0.88) => d0 + (d1 - d0) * (u < hold ? lin(0.03, hold - 0.08, u) : 1 - smooth(hold, 0.995, u));
const ev = (list, t) => { let s = list[0]; for (const e of list) if (t >= e[0]) s = e; return s; };
// a scene's place in its loop; c is null under reduced motion, and the scene shows its chosen still moment
export const runU = (c, run, still = 0.6) => c == null ? still : frac(c / run);
// the u at which playDate shows `date` (for a still)
export const uFor = (d0, d1, date, hold = 0.88) => 0.03 + (hold - 0.11) * (date - d0) / (d1 - d0);

// ---------- Period 7 cover: 1890–1945 on the Atlantic, with the headline of each stretch ----------
export const COVER = { run: 40, from: 1890, to: 1945 };
export const coverYear = c => playDate(runU(c, COVER.run, uFor(COVER.from, COVER.to + 0.6, 1942.6)), COVER.from, COVER.to + 0.6);
export const HEAD = [
  [1890, "सीमांत को बंद घोषित किया गया (1890 की जनगणना)"], [1898, "स्पेन से युद्ध: एक समुद्रपारीय साम्राज्य"], [1901, "थियोडोर रूज़वेल्ट: प्रगतिवादी युग"],
  [1914, "पनामा नहर खुलती है"], [1917, "संयुक्त राज्य प्रथम विश्व युद्ध में उतरता है"], [1919, "सीनेट लीग को ठुकराती है"],
  [1920, "1920 का दशक: रेडियो, कारें, कोटा"], [1929, "बाज़ार का धराशायी होना: महामंदी"], [1933, "न्यू डील"],
  [1939, "यूरोप में युद्ध; संयुक्त राज्य तटस्थ"], [1941, "पर्ल हार्बर: संयुक्त राज्य युद्ध में"], [1945, "विजय; संयुक्त राष्ट्र"],
];
export const headline = t => ev(HEAD, t)[1];

// ---------- 7.2 the debate over empire (Senate votes on the Treaty of Paris, Senate.gov / history.state.gov) ----------
export const TREATY = { yea: 57, nay: 27, needed: 2 / 3, date: D(1899, 2, 6), price: 20e6 };   // 6 Feb 1899; $20 million to Spain
export const TREATY_NEED = Math.ceil((TREATY.yea + TREATY.nay) * TREATY.needed);         // 56 of the 84 voting
export const DEBATE = { run: 16 };
// the arguments, as the figure's blocks (weights are the figure's, not a measure)
export const PRO = [
  ['markets', "अधिशेष माल के लिए नए बाज़ार (1890 के दशक की मंदी)", 1.0],
  ["समुद्री शक्ति", "महान: एक नौसेना, कोयला-भरण केंद्र और एक नहर", 1.0],
  ["बंद सीमांत", "टर्नर, 1893: सीमांत समाप्त हो गया", 0.8],
  ["“सभ्य बनाने” का मिशन", "नस्लीय सिद्धांत, सामाजिक डार्विनवाद, मिशनरी", 0.9],
  ['rivals', "यूरोप और जापान अफ़्रीका और एशिया को बाँट रहे थे", 0.8],
];
export const CON = [
  ['consent', "आत्मनिर्णय: सहमति से सरकार", 1.0],
  ["संविधान", "एक गणराज्य को उपनिवेशों पर शासन नहीं करना चाहिए", 0.9],
  ['race', "गैर-श्वेत लोगों को शामिल करने का भय", 0.8],
  ['tradition', "विदेशी उलझावों के विरुद्ध वाशिंगटन की चेतावनी", 0.8],
  ['cost', "सेनाएँ, युद्ध और उपनिवेशों में प्रतिस्पर्धी श्रम", 0.6],
];
export const debateU = c => runU(c, DEBATE.run, 0.8);

// ---------- 7.3 the Spanish–American War, 1898, and the Philippine–American War, 1899–1902 ----------
export const WAR98 = { run: 30, d0: D(1898, 2, 1), d1: D(1902, 7, 15) };
// the date runs slowly through 1898 (two thirds of the loop) and quickly through the Philippine war
export const war98Date = c => {
  const u = runU(c, WAR98.run, 0.46), w = u < 0.88 ? lin(0.03, 0.8, u) : 1 - smooth(0.88, 0.995, u), k = 0.66, mid = D(1899, 2, 6);
  return w < k ? WAR98.d0 + (mid - WAR98.d0) * w / k : mid + (WAR98.d1 - mid) * (w - k) / (1 - k);
};
// NPS, Library of Congress (“The World of 1898”), history.state.gov
export const EV98 = [
  [D(1898, 2, 15), "USS मेन हवाना बंदरगाह में फट जाता है", 'maine', [-82.35, 23.14]],
  [D(1898, 4, 25), "कांग्रेस युद्ध की घोषणा करती है (21 अप्रैल से लागू)", 'war', null],
  [D(1898, 5, 1), "ड्यूई मनीला खाड़ी में स्पेनी बेड़े को नष्ट करता है", 'manila', [120.9, 14.55]],
  [D(1898, 6, 20), "संयुक्त राज्य गुआम पर क़ब्ज़ा करता है", 'guam', [144.8, 13.45]],
  [D(1898, 7, 1), "सैंटियागो के बाहर सैन जुआन हिल और एल कैनी", 'sanjuan', [-75.8, 20.03]],
  [D(1898, 7, 3), "सैंटियागो के पास स्पेनी बेड़ा नष्ट", 'santiago', [-76.2, 19.85]],
  [D(1898, 7, 7), "संयुक्त प्रस्ताव द्वारा हवाई का विलय", 'hawaii', [-157.9, 21.3]],
  [D(1898, 7, 25), "अमेरिकी सैनिक पुएर्तो रिको में, गुआनिका पर उतरते हैं", 'pr', [-66.9, 17.97]],
  [D(1898, 8, 12), 'armistice', 'arm', null],
  [D(1898, 8, 13), "मनीला पर क़ब्ज़ा", 'manila2', null],
  [D(1898, 12, 10), "पेरिस की संधि पर हस्ताक्षर", 'paris', null],
  [D(1899, 2, 4), "मनीला में लड़ाई छिड़ती है: फ़िलीपींस–अमेरिका युद्ध", 'phwar', null],
  [D(1899, 2, 6), `सीनेट संधि का अनुसमर्थन करती है, ${TREATY.yea}–${TREATY.nay}`, 'ratify', null],
  [D(1901, 3, 23), "आगिनाल्डो पकड़ा गया", 'agui', null],
  [D(1902, 7, 4), "युद्ध समाप्त घोषित (दक्षिण में लड़ाई चलती रही)", 'over', null],
];
export const event98 = t => ev(EV98, t)[1];
// the war's cost (history.state.gov; Office of the Historian): US deaths in 1898 about 2,400 (fewer than 400 in combat);
// the Philippine–American War: over 4,200 US dead; Filipino dead about 20,000 combatants and 200,000 or more civilians
export const COST98 = { usDead: "लगभग 2,400", combat: "400 से कम", phUS: "4,200 से अधिक", phFil: "20,000 से अधिक", phCiv: "200,000 तक" };

// ---------- 7.3 the Panama Canal: New York to San Francisco (nautical miles, period figures, about 1913) ----------
export const CANAL = { horn: 13135, panama: 5262, opened: D(1914, 8, 15), zone: D(1903, 11, 18), cost: 375e6, workers: "लगभग 5,600" };
export const CANAL_SAVE = CANAL.horn - CANAL.panama;

// ---------- 7.4 the Progressives: what passed, and when (NARA, Congress.gov) ----------
export const PROG = { run: 24, from: 1900, to: 1921 };
export const progYear = c => playDate(runU(c, PROG.run, 0.82), PROG.from, PROG.to);
// [year, short name, row: 0 cities & states, 1 national laws, 2 amendments, what it did]
export const REFORMS = [
  [D(1900, 9, 8), "गैल्वेस्टन", 0, "तूफ़ान के बाद आयोग-शासन (1901)"],
  [D(1902, 6, 2), "ओरेगन", 0, "जन-पहल और जनमत-संग्रह"],
  [D(1903, 5, 1), "विस्कॉन्सिन", 0, "प्रत्यक्ष प्राथमिक चुनाव: ला फ़ोलेट का “विस्कॉन्सिन विचार”"],
  [D(1902, 6, 17), "न्यूलैंड्स", 1, "न्यूलैंड्स पुनरुद्धार अधिनियम: पश्चिम में बाँध और सिंचाई"],
  [D(1903, 2, 19), "एल्किन्स", 1, "एल्किन्स अधिनियम: रेलवे को कोई छूट नहीं"],
  [D(1906, 6, 29), "हेपबर्न", 1, "हेपबर्न अधिनियम: ICC रेलवे की दरें तय कर सकता है"],
  [D(1906, 6, 30), "मांस और दवाएँ", 1, "मांस निरीक्षण अधिनियम; शुद्ध खाद्य और औषधि अधिनियम"],
  [D(1913, 12, 23), "फ़ेडरल रिज़र्व", 1, "फ़ेडरल रिज़र्व अधिनियम: 12 क्षेत्रीय बैंक और एक बोर्ड"],
  [D(1914, 9, 26), 'FTC', 1, "संघीय व्यापार आयोग अधिनियम"],
  [D(1914, 10, 15), "क्लेटन", 1, "क्लेटन एकाधिकार-विरोधी अधिनियम: श्रमिक संघ ट्रस्ट नहीं हैं"],
  [D(1916, 9, 1), 'Keating–Owen', 1, "बाल श्रम कानून (रद्द किया गया, हैमर बनाम डेगनहार्ट, 1918)"],
  [D(1913, 2, 3), '16th', 2, "संघीय आयकर"],
  [D(1913, 4, 8), '17th', 2, "मतदाताओं द्वारा चुने गए सीनेटर"],
  [D(1919, 1, 16), '18th', 2, "मद्य-निषेध (जनवरी 1920 से लागू)"],
  [D(1920, 8, 18), '19th', 2, "महिलाओं का मताधिकार"],
];
export const AMEND = REFORMS.filter(r => r[2] === 2);
// the election of 1912 (National Archives, popular and electoral vote)
export const E1912 = [["विल्सन (डेमोक्रेट)", 6296284, 435], ["टी. रूज़वेल्ट (प्रोग्रेसिव)", 4122721, 88], ["टैफ़्ट (रिपब्लिकन)", 3486242, 8], ["डेब्स (सोशलिस्ट)", 901551, 0]];
export const E1912_TOTAL = E1912.reduce((a, r) => a + r[1], 0);

// ---------- 7.5 World War I: the fronts, and the AEF crossing ----------
export const WWI = { run: 36, d0: D(1914, 8, 1), d1: D(1918, 11, 20) };
// the date runs quickly through 1914–16 and slowly through 1917–18, when the US is in it
export const wwiDate = c => {
  const u = runU(c, WWI.run, 0.774), w = u < 0.88 ? lin(0.03, 0.8, u) : 1 - smooth(0.88, 0.995, u), k = 0.3, mid = D(1917, 1, 1);
  return w < k ? WWI.d0 + (mid - WWI.d0) * w / k : mid + (WWI.d1 - mid) * (w - k) / (1 - k);
};
export const EV14 = [
  [D(1914, 8, 1), "यूरोप में युद्ध; विल्सन तटस्थता की घोषणा करते हैं", null],
  [D(1915, 5, 7), "एक यू-बोट लुसिटानिया को डुबोती है: मृतकों में 128 अमेरिकी", [-8.55, 51.4]],
  [D(1916, 5, 4), "ससेक्स का वचन: बिना चेतावनी के और कोई जहाज़ नहीं डुबोया जाएगा", null],
  [D(1917, 2, 1), "जर्मनी फिर अनियंत्रित पनडुब्बी युद्ध शुरू करता है", null],
  [D(1917, 3, 1), "ज़िमरमान तार सार्वजनिक हुआ", null],
  [D(1917, 4, 6), "संयुक्त राज्य जर्मनी पर युद्ध की घोषणा करता है", null],
  [D(1917, 6, 26), "AEF के पहले सैनिक फ़्रांस में उतरते हैं", [-2.2, 47.27]],
  [D(1918, 1, 8), "विल्सन के चौदह सूत्र", null],
  [D(1918, 3, 3), "ब्रेस्ट-लितोव्स्क की संधि: रूस युद्ध से बाहर", [23.7, 52.1]],
  [D(1918, 3, 21), "जर्मन वसंत आक्रमण", null],
  [D(1918, 5, 28), "कैंटिग्नी: पहला अमेरिकी आक्रमण", [2.49, 49.66]],
  [D(1918, 6, 1), "शातो-थियरी और बेलो वुड", [3.4, 49.05]],
  [D(1918, 9, 12), 'St-Mihiel', [5.6, 48.92]],
  [D(1918, 9, 26), "म्यूज़–आर्गोन आक्रमण", [5.05, 49.25]],
  [D(1918, 11, 11), "युद्धविराम", null],
];
export const event14 = t => ev(EV14, t)[1];
// men sailed for France (Ayres, The War with Germany: A Statistical Summary, 1919): 194,000 by the end of 1917;
// 500,000 reached in May 1918; 1,000,000 before 1 July; 2,000,000 before the end of October; 2,086,000 in all
export const AEF_PTS = [[D(1917, 6, 1), 0], [D(1918, 1, 1), 194000], [D(1918, 5, 15), 500000], [D(1918, 7, 1), 1000000], [D(1918, 10, 28), 2000000], [D(1918, 11, 11), 2086000]];
export const aef = t => { if (t <= AEF_PTS[0][0]) return 0; for (let i = 1; i < AEF_PTS.length; i++) { const [a, x] = AEF_PTS[i - 1], [b, y] = AEF_PTS[i]; if (t <= b) return x + (y - x) * (t - a) / (b - a); } return AEF_PTS.at(-1)[1]; };
export const AEF = { overseas: 2086000, front: 1390000, peakMonth: 306000, fig: 50000 };   // fig: men per figure in the picture
// service and deaths (Department of Veterans Affairs, America’s Wars fact sheet)
export const WARS = {
  ww1: { served: 4734991, battle: 53402, other: 63114, dead: 116516 },
  ww2: { served: 16112566, battle: 291557, other: 113842, dead: 405399 },
};

// ---------- 7.6 the home front: the Great Migration ----------
export const MIGR = { run: 20, from: 1910, to: 1940, first: 1.6e6, second: 5e6 };   // NARA / Smithsonian NMAAHC: about 1.6 million left the South 1910–40, about 5 million more 1940–70
export const migrYear = c => playDate(runU(c, MIGR.run, uFor(MIGR.from, MIGR.to, 1925)), MIGR.from, MIGR.to);
// destinations in the figure: [city, lon, lat]; origins in the rural South
export const NORTH = [["शिकागो", -87.63, 41.88], ["डेट्रॉइट", -83.05, 42.33], ['New York', -73.95, 40.8], ["फ़िलाडेल्फ़िया", -75.16, 39.95], ["क्लीवलैंड", -81.69, 41.5], ["पिट्सबर्ग", -80.0, 40.44]];
// Mexicans crossing to the Southwest (1910–30), in the figure: from the central plateau to Texas and California
export const MEX = { from: [[-101.0, 22.15], [-103.4, 25.55], [-102.3, 21.9], [-100.3, 25.7]], to: [[-98.5, 29.42], [-106.49, 31.76], [-118.24, 34.05], [-112.07, 33.45]] };
export const SOUTH = [[-90.2, 32.3], [-86.8, 32.4], [-84.4, 32.8], [-81.0, 33.6], [-91.2, 30.5], [-88.0, 34.4], [-78.0, 35.5], [-94.5, 31.5]];
export const HOME = [
  ["युद्ध उद्योग बोर्ड", "बर्नार्ड बारूक: प्राथमिकताएँ, कीमतें और उत्पादन तय किए"],
  ["खाद्य प्रशासन", "हर्बर्ट हूवर: “मांसरहित सोमवार”, स्वैच्छिक राशनिंग"],
  ["राष्ट्रीय युद्ध श्रम बोर्ड", "आठ घंटे का दिन, यूनियन को मान्यता, कोई हड़ताल नहीं"],
  ["सार्वजनिक सूचना समिति", "जॉर्ज क्रील: पोस्टर, फ़िल्में, फ़ोर-मिनट मेन"],
  ["लिबर्टी बॉन्ड", "जनता से लगभग $21.5 अरब उधार लिए"],
];
export const LIBERTY = 21.5e9;   // US Treasury: the four Liberty Loans and the Victory Loan raised about $21.5 billion
export const DRAFT = { act: D(1917, 5, 18), registered: 24e6, drafted: 2.8e6 };   // Selective Service Act; NARA: about 24 million registered, 2.8 million inducted

// ---------- 7.7 the 1920s: the assembly line, the car, the radio ----------
export const FORD = { run: 12, n: 6, hours1913: 12.5, mins1914: 93, price1908: 850, price1925: 260, total: 15007033, wage: 5, wageYear: 1914 };   // The Henry Ford museum; 15,007,033 Model Ts by May 1927
export const CARS = { y1920: 8131522, y1929: 23120897 };   // registered passenger cars (Historical Statistics of the US, Q 148)
export const RADIO = { kdka: D(1920, 11, 2), share1930: 0.40 };   // KDKA Pittsburgh, election night 1920; 1930 census: about 40% of households owned a radio
export const fordU = c => runU(c, FORD.run, 0.37);

// ---------- 7.8 the 1920s: quotas (Emergency Quota Act 1921, FY1922; Immigration Act 1924, Proclamation of 30 June 1924) ----------
export const QUOTA = { run: 14 };
export const QUOTAS = [   // [country, 1921 quota, 1924 quota]
  ['Germany', 67607, 51227], ['Great Britain and Ireland', 77342, 34007 + 28567], ["स्वीडन", 20042, 9561],
  ["इटली", 42057, 3845], ['Poland', 31146, 5982], ['Russia', 24405, 2248], ["यूनान", 3294, 100],
];
export const QUOTA_TOTAL = { y1921: 357803, y1924: 164667 };
export const IMMIG = { y1907: 1285349, y1914: 1218480, y1921: 805228 };   // immigrants admitted (INS annual reports)
// 0: 1921, 1: 1924, and back, holding at each end long enough to read the bars
export const quotaW = c => { const u = runU(c, QUOTA.run, 0.5); return smooth(0.08, 0.42, u) * (1 - smooth(0.58, 0.92, u)); };

// ---------- 7.9 the Great Depression ----------
export const DEP = { run: 26 };
// the Dow Jones Industrial Average, closes (S&P Dow Jones Indices)
export const DOW = [[D(1929, 1, 2), 307.0], [D(1929, 9, 3), 381.17], [D(1929, 10, 28), 260.64], [D(1929, 10, 29), 230.07], [D(1929, 11, 13), 198.69],
  [D(1930, 4, 17), 294.07], [D(1930, 12, 31), 164.58], [D(1931, 6, 1), 121.7], [D(1931, 12, 31), 77.9], [D(1932, 7, 8), 41.22], [D(1932, 9, 7), 79.93], [D(1932, 12, 31), 59.93]];
export const DOW_FALL = 1 - 41.22 / 381.17;
// unemployment, % of the civilian labour force (Lebergott, in Historical Statistics of the US, D 86)
export const UNEMP = [[1929, 3.2], [1930, 8.7], [1931, 15.9], [1932, 23.6], [1933, 24.9], [1934, 21.7], [1935, 20.1], [1936, 16.9], [1937, 14.3], [1938, 19.0], [1939, 17.2], [1940, 14.6], [1941, 9.9]];
export const dowAt = t => { if (t <= DOW[0][0]) return DOW[0][1]; for (let i = 1; i < DOW.length; i++) { const [a, x] = DOW[i - 1], [b, y] = DOW[i]; if (t <= b) return x + (y - x) * (t - a) / (b - a); } return DOW.at(-1)[1]; };
export const depU = c => runU(c, DEP.run, 0.86);
export const depYear = c => playDate(depU(c), 1929, 1941.99);
export const BANKS = { failed: '≈ 9,000', years: '1930–33' };   // FDIC history: about 9,000 banks failed 1930–33
export const GDP = { fall: '≈ 25%' };   // BEA: real GDP fell by about a quarter, 1929–33
export const DUST = { years: '1931–39', okies: '300,000–400,000' };   // migrants from the southern Plains to California in the 1930s: estimates vary
export const BONUS = { vets: '15,000–20,000', date: D(1932, 7, 28) };

// ---------- 7.10 the New Deal: relief, recovery, reform ----------
export const ND = { run: 30, from: D(1933, 3, 4), to: D(1939, 1, 1) };
export const ndDate = c => playDate(runU(c, ND.run, 0.84), ND.from, ND.to);
// [date, name, column 0 relief / 1 recovery / 2 reform, what it did, date struck down by the Court or null]
export const AGENCIES = [
  [D(1933, 3, 9), "आपातकालीन बैंकिंग अधिनियम", 2, "ठीक पाए जाने पर बैंक फिर खुलते हैं: बैंक अवकाश समाप्त", null],
  [D(1933, 3, 31), 'CCC', 0, "नागरिक संरक्षण दल: लगभग 3 मिलियन युवक, 1933–42", null],
  [D(1933, 5, 12), 'FERA', 0, "संघीय आपातकालीन राहत प्रशासन: राज्यों को अनुदान", null],
  [D(1933, 5, 12), 'AAA', 1, "कृषि समायोजन अधिनियम: किसानों को कम उगाने के लिए भुगतान", D(1936, 1, 6)],
  [D(1933, 5, 18), 'TVA', 1, "टेनेसी वैली अथॉरिटी: बाँध, बिजली, बाढ़ नियंत्रण", null],
  [D(1933, 6, 16), 'NRA', 1, "राष्ट्रीय पुनरुद्धार प्रशासन (NIRA): कीमतों, मज़दूरी और घंटों की उद्योग संहिताएँ", D(1935, 5, 27)],
  [D(1933, 6, 17), 'PWA', 1, "सार्वजनिक निर्माण प्रशासन (NIRA): बाँध, पुल, स्कूल", null],
  [D(1933, 6, 16), 'FDIC', 2, "ग्लास–स्टीगल: जमा बीमित (शुरू में $2,500 तक)", null],
  [D(1933, 11, 9), 'CWA', 0, "नागरिक कार्य प्रशासन: सर्दियों में 4 मिलियन नौकरियाँ", null],
  [D(1934, 6, 6), 'SEC', 2, "प्रतिभूति और विनिमय आयोग: शेयर बाज़ार की निगरानी करता है", null],
  [D(1934, 6, 27), 'FHA', 1, "संघीय आवास प्रशासन: बीमित बंधक ऋण", null],
  [D(1935, 5, 6), 'WPA', 0, "कार्य प्रगति प्रशासन: 8.5 मिलियन लोग, 1935–43", null],
  [D(1935, 7, 5), "वैगनर अधिनियम", 2, "संगठित होने का अधिकार; NLRB", null],
  [D(1935, 8, 14), "सामाजिक सुरक्षा", 2, "वृद्धावस्था पेंशन, बेरोज़गारी बीमा, आश्रित बच्चों के लिए सहायता", null],
  [D(1938, 6, 25), "उचित श्रम मानक", 2, "न्यूनतम मज़दूरी (25¢), 40 घंटे का सप्ताह, बाल श्रम प्रतिबंधित", null],
];
export const COURT = { plan: D(1937, 2, 5), max: 15, add: 6, killed: D(1937, 7, 22) };   // the court-packing plan: a new justice for each over 70½, up to 15; the Senate sent it back to committee, 22 July 1937
export const WPA_N = 8.5e6, CCC_N = 3e6;

// ---------- 7.11 interwar foreign policy: from the Neutrality Acts to Lend-Lease ----------
export const LEND = { run: 32, from: D(1935, 1, 1), to: D(1941, 12, 12) };
export const lendDate = c => playDate(runU(c, LEND.run, uFor(LEND.from, LEND.to, D(1941, 9, 20))), LEND.from, LEND.to);
export const LAWS = [
  [D(1935, 1, 1), "युद्धरत राष्ट्रों को हथियार नहीं बेचे जाएँगे (1935 का तटस्थता अधिनियम, अगस्त से)"],
  [D(1935, 8, 31), "तटस्थता अधिनियम: युद्धरत राष्ट्रों को हथियार नहीं"],
  [D(1936, 2, 29), "1936 का तटस्थता अधिनियम: युद्धरत राष्ट्रों को कोई ऋण नहीं"],
  [D(1937, 5, 1), "1937 का तटस्थता अधिनियम: हथियारों के अलावा अन्य माल के लिए नक़द-और-ले-जाओ"],
  [D(1939, 11, 4), "1939 का तटस्थता अधिनियम: हथियार बिके, नक़द-और-ले-जाओ"],
  [D(1940, 9, 2), "अड्डों के बदले विध्वंसक: ब्रिटेन को 50 पुराने विध्वंसक"],
  [D(1941, 3, 11), "लेंड-लीज़: हथियार उधार, पट्टे पर या उपहार में दिए"],
  [D(1941, 8, 14), "अटलांटिक चार्टर"],
  [D(1941, 9, 4), "ग्रीयर: “देखते ही गोली मारो”; आइसलैंड तक अमेरिकी अनुरक्षण"],
  [D(1941, 12, 7), "पर्ल हार्बर"],
  [D(1941, 12, 11), "जर्मनी और इटली संयुक्त राज्य पर युद्ध की घोषणा करते हैं"],
];
export const law = t => ev(LAWS, t)[1];
export const LL = { total: 50.1e9, uk: 31.4e9, ussr: 11.3e9, destroyers: 50 };   // Office of the Historian: about $50 billion in all; Britain ~$31 billion, the USSR ~$11 billion
export const PEARL = { dead: 2403, senate: [82, 0], house: [388, 1] };   // NPS; Congress, 8 December 1941 (Jeannette Rankin the one vote against)
export const NAVAL = { ratio: [5, 5, 3, 1.75, 1.75], who: ['US', "ब्रिटेन", "जापान", 'France', "इटली"], year: 1922 };   // Washington Naval Conference, Five-Power Treaty

// ---------- 7.12 mobilization: war production, and the incarceration of Japanese Americans ----------
export const MOB = { run: 24 };
// US military aircraft built (Army Air Forces Statistical Digest, as tabulated by Overy; counts vary with what is included)
export const PLANES = [[1940, 6019], [1941, 19433], [1942, 47836], [1943, 85898], [1944, 96318], [1945, 47717]];
export const PLANES_TOTAL = PLANES.reduce((a, r) => a + r[1], 0);
export const mobU = c => runU(c, MOB.run, uFor(1940, 1946, 1944.6));
export const mobYear = c => playDate(mobU(c), 1940, 1946);
export const EO9066 = { date: D(1942, 2, 19), n: 120000, citizens: 2 / 3, camps: 10, redress: 20000, redressYear: 1988 };   // NARA; Civil Liberties Act 1988
export const KOREMATSU = { date: D(1944, 12, 18), vote: [6, 3] };
// the ten War Relocation Authority camps (NPS)
export const CAMPS = [["मंज़नार", -118.15, 36.73], ["ट्यूल लेक", -121.48, 41.9], ["पोस्टन", -114.4, 33.99], ["गिला रिवर", -111.9, 33.08], ["टोपाज़", -112.83, 39.42],
  ["मिनिडोका", -114.24, 42.68], ["हार्ट माउंटेन", -108.96, 44.67], ["ग्रेनाडा", -102.32, 38.05], ["रोवर", -91.3, 33.77], ["जेरोम", -91.47, 33.4]];
export const COAST = [[-122.33, 47.6], [-122.68, 45.52], [-122.42, 37.77], [-121.49, 38.58], [-118.24, 34.05], [-117.16, 32.72]];
export const WOMEN = { y1940: 12e6, more: 6e6 };   // National WWII Museum: about 12 million women worked in 1940; more than 6 million joined them
export const UNEMP44 = 1.2;   // % (BLS), 1944
export const MILITARY = { y1939: 334473, y1945: 12055884 };   // active-duty personnel (DoD, Selected Manpower Statistics)
export const EO8802 = D(1941, 6, 25);
export const BRACERO = D(1942, 8, 4);

// ---------- 7.13 the war: Axis control of Europe and the Pacific, 1939–45 ----------
export const WW2 = { run: 44, d0: D(1939, 9, 1), d1: D(1945, 9, 5) };
export const ww2Date = c => playDate(runU(c, WW2.run, uFor(WW2.d0, WW2.d1, D(1942, 8, 15), 0.9)), WW2.d0, WW2.d1, 0.9);
export const EV39 = [
  [D(1939, 9, 1), "जर्मनी पोलैंड पर आक्रमण करता है", 'eu', [19.0, 52.2]],
  [D(1940, 6, 22), "फ़्रांस का पतन", 'eu', [2.35, 48.86]],
  [D(1941, 6, 22), "जर्मनी सोवियत संघ पर आक्रमण करता है", 'eu', null],
  [D(1941, 12, 7), "पर्ल हार्बर", 'pac', [-157.95, 21.36]],
  [D(1942, 4, 9), "बटान का पतन", 'pac', [120.5, 14.6]],
  [D(1942, 6, 4), "मिडवे: चार जापानी विमानवाहक पोत डूबे", 'pac', [-177.37, 28.2]],
  [D(1942, 8, 7), "गुआडलकनाल", 'pac', [160.0, -9.5]],
  [D(1942, 11, 8), "ऑपरेशन टॉर्च: उत्तरी अफ़्रीका", 'eu', [-7.6, 33.6]],
  [D(1943, 2, 2), "स्तालिनग्राद: जर्मन छठी सेना का आत्मसमर्पण", 'eu', [44.5, 48.7]],
  [D(1943, 7, 10), "सिसिली", 'eu', [14.2, 37.4]],
  [D(1943, 11, 20), "तरावा: मध्य प्रशांत", 'pac', [172.98, 1.42]],
  [D(1944, 6, 6), "डी-डे: नॉर्मंडी", 'eu', [-0.6, 49.35]],
  [D(1944, 6, 15), "साइपान: मारियाना", 'pac', [145.75, 15.18]],
  [D(1944, 10, 23), "लेयते खाड़ी", 'pac', [125.5, 11.0]],
  [D(1944, 12, 16), "बल्ज की लड़ाई", 'eu', [5.9, 50.2]],
  [D(1945, 2, 19), "इवो जिमा", 'pac', [141.3, 24.78]],
  [D(1945, 4, 1), "ओकिनावा", 'pac', [127.8, 26.3]],
  [D(1945, 5, 8), "V-E डे: जर्मनी का आत्मसमर्पण", 'eu', [13.4, 52.52]],
  [D(1945, 8, 6), "हिरोशिमा; 9 अगस्त को नागासाकी", 'pac', [132.45, 34.4]],
  [D(1945, 9, 2), "जापान आत्मसमर्पण पर हस्ताक्षर करता है", 'pac', [139.7, 35.4]],
];
export const event39 = t => ev(EV39, t)[1];
// estimates of the dead at Hiroshima and Nagasaki by the end of 1945 vary widely
export const ABOMB = { hiro: '70,000–140,000', naga: '40,000–74,000' };
export const WW2_DEAD = "70–85 मिलियन";   // world, soldiers and civilians: estimates vary
export const HOLO = 6e6;                    // Jews murdered in the Holocaust (USHMM)

// ---------- 7.14 postwar diplomacy ----------
export const POST = { run: 18 };
export const postU = c => runU(c, POST.run, 0.8);
export const CONF = [
  ["अटलांटिक चार्टर", D(1941, 8, 14), "FDR और चर्चिल: आत्मनिर्णय, खुला व्यापार, कोई क्षेत्रीय लाभ नहीं"],
  ["तेहरान", D(1943, 11, 28), "तीन बड़े देश फ़्रांस में दूसरे मोर्चे पर सहमत"],
  ["ब्रेटन वुड्स", D(1944, 7, 1), "IMF और विश्व बैंक; डॉलर केंद्र में"],
  ["डंबार्टन ओक्स", D(1944, 8, 21), "संयुक्त राष्ट्र की योजना"],
  ["याल्टा", D(1945, 2, 4), "जर्मनी के लिए क्षेत्र; पूर्वी यूरोप में स्वतंत्र चुनाव का वादा; सोवियत संघ जापान से लड़ेगा"],
  ["सैन फ़्रांसिस्को", D(1945, 4, 25), "संयुक्त राष्ट्र चार्टर, 26 जून को 50 राष्ट्रों द्वारा हस्ताक्षरित"],
  ["पॉट्सडैम", D(1945, 7, 17), "ट्रूमैन, स्तालिन, एटली: जर्मनी पर क़ब्ज़ा; जापान को आत्मसमर्पण का आदेश"],
];
export const UN = { charter: D(1945, 6, 26), founding: 51, signed: 50, force: D(1945, 10, 24), senate: [89, 2], approved: D(1945, 7, 28), council: 11, permanent: ['US', 'USSR', 'UK', 'France', 'China'] };

// ---------- 7.15 the period at a glance ----------
const FACTS_V = [49, 35];   // Senate, 19 March 1920 (FACTS.versailles1920)
export const TL = { run: 30, from: 1890, to: 1946 };
export const tlYear = c => playDate(runU(c, TL.run, 0.85), TL.from, TL.to);
export const ERAS = [   // [from, to, name, row]
  [1898.3, 1898.62, "स्पेन से युद्ध", 0], [1899.1, 1902.5, "फ़िलीपींस युद्ध", 0], [1917.26, 1918.86, "प्रथम विश्व युद्ध (अमेरिका)", 0], [1941.93, 1945.67, "द्वितीय विश्व युद्ध (अमेरिका)", 0],
  [1901.7, 1917.3, "प्रगतिवादी युग", 1], [1933.2, 1939.0, "न्यू डील", 1],
  [1893.3, 1897.5, "1890 के दशक की मंदी", 2], [1920, 1929.8, "1920 के दशक की तेज़ी", 2], [1929.8, 1941.0, "महामंदी", 2],
];
// inaugurations (4 March, until 1937's 20 January) and successions on a death (McKinley, Harding, F. Roosevelt)
export const PRES = [[D(1889, 3, 4), "बी. हैरिसन"], [D(1893, 3, 4), "क्लीवलैंड"], [D(1897, 3, 4), 'McKinley'], [D(1901, 9, 14), 'T. Roosevelt'], [D(1909, 3, 4), "टैफ़्ट"], [D(1913, 3, 4), "विल्सन"],
  [D(1921, 3, 4), "हार्डिंग"], [D(1923, 8, 2), "कूलिज"], [D(1929, 3, 4), "हूवर"], [D(1933, 3, 4), "एफ़. रूज़वेल्ट"], [D(1945, 4, 12), "ट्रूमैन"]];
// the argument over the nation's role in the world, three times in the Senate: the Treaty of Paris, Versailles, the UN Charter
export const ROLE = [[TREATY.date, "1899: साम्राज्य", `पेरिस की संधि का अनुसमर्थन, ${TREATY.yea}–${TREATY.nay}`], [D(1920, 3, 19), "1920: कोई लीग नहीं", `वर्साय विफल, ${FACTS_V[0]}–${FACTS_V[1]}`], [UN.approved, "1945: संयुक्त राष्ट्र", `संयुक्त राष्ट्र चार्टर मंज़ूर, ${UN.senate.join('–')}`]];
export const president = y => ev(PRES, y)[1];

// ---------- other figures the text quotes ----------
export const FACTS = {
  maine: "250 से अधिक",             // NHHC: 266 of 355 aboard died, most at once
  lusitania: [1198, 128],             // dead; of them Americans (NARA / NHHC)
  versailles1920: FACTS_V,            // Senate, 19 March 1920: short of two thirds
  warVote1917: { senate: [82, 6], house: [373, 50] },
  triangle: 146,                      // Triangle Shirtwaist fire, 25 March 1911 (Cornell ILR / NYC)
  trAcres: 230e6,                     // NPS: public land Theodore Roosevelt protected, about 230 million acres
  strikers1919: 4e6,                  // about 4 million workers struck in 1919 (BLS)
  flu: 675000,                        // CDC: US deaths in the 1918–19 influenza pandemic, about 675,000
  ev1932: [472, 59], ev1936: [523, 8], states1936: 46,
  detroit1943: 34,                    // dead in the Detroit riot, June 1943
  blackServed: 1e6,                   // about a million African Americans served in WWII (NARA)
  klan: "2 से 5 मिलियन",             // estimates of 1920s membership vary
  scopesFine: 100,
  sovietDead: "20 मिलियन से अधिक", // estimates of Soviet war deaths range from about 20 to 27 million
  laws100: 15,                        // major laws of the Hundred Days
};
