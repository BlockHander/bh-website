// Medieval China and the Mongols (World History 6–7, chapter 10; the usual grade 7 unit on China, e.g. CA HSS 7.3):
// every date, place and number the pages, plates, readouts and figure use, and the clock of each scene. Pure functions
// of the clock (seconds); every loop closes on its scene's run. Sources (Britannica unless noted): the Sui 581–618,
// reuniting China in 589; Yangdi's canals linking the Yellow River and the Yangtze, finished by 609; the Tang 618–907,
// Chang'an perhaps a million people; Wu Zetian, emperor 690–705; Li Bai 701–762, Du Fu 712–770; the Song 960–1279, the
// north lost to the Jurchen Jin in 1127 and the capital moved to Hangzhou; early-ripening Champa rice from about 1012;
// a population of perhaps 100 million by about 1100; the Diamond Sutra of 868, the oldest dated printed book (British
// Library); Bi Sheng's movable clay type in the 1040s (Shen Kuo's Dream Pool Essays); the gunpowder formulas of the
// Wujing zongyao, 1044; the magnetic compass at sea described by Zhu Yu about 1117; the government's paper money in
// Sichuan from about 1024; the exams from the Sui to their end in 1905; Zhu Xi 1130–1200, whose commentaries became the
// exam texts from 1313; Genghis Khan proclaimed 1206, died 1227; Baghdad sacked 1258; Kublai Khan names the Yuan 1271
// and ends the Song 1279; the Ming 1368–1644; the Forbidden City built 1406–1420; Zheng He's seven voyages 1405–1433, the
// first with 62 large treasure ships, more than 200 smaller ones and about 27,800 men. Borders are drawn as simple
// outlines and the Mongols' advance as a schematic spread, not a survey.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const k = x => Math.round(x).toLocaleString('en-US');

// ---------- the land ----------
export const RIVERS = {
  huang: { name: "ह्वांग हो (पीली नदी)", pts: [[96, 35], [101, 36], [104, 36.5], [106, 39], [108, 40.6], [111, 40.3], [111, 37], [110.5, 35], [113, 34.8], [116, 35.6], [118.9, 37.7]] },
  yangtze: { name: "छांग च्यांग (यांग्त्ज़े नदी)", pts: [[91, 33.5], [97, 32], [99, 28], [101, 26.5], [104, 28.7], [107, 29.6], [111, 30.6], [114.3, 30.6], [117, 31], [121.5, 31.5]] },
};
export const CITY = { changan: ['Chang’an', 108.9, 34.3], luoyang: ["लुओयांग", 112.45, 34.62], kaifeng: ["खाईफ़ेंग ", 114.35, 34.8], hangzhou: ["हांगझोउ ", 120.15, 30.27], beijing: ["बीजिंग (दादू)", 116.4, 39.9], yangzhou: ["यांगझोउ", 119.4, 32.4] };

// ---------- the dynasties: when, and roughly where (outlines in [lon, lat]) ----------
export const DYN = [
  { key: 'sui', name: "सुई", a: 581, b: 618, poly: [[98, 36], [103, 30], [102, 24], [106, 21.5], [110, 20], [117, 23.5], [121, 28], [122, 32], [122, 39], [124, 41], [118, 42], [110, 41], [104, 39]] },
  { key: 'tang', name: "तांग", a: 618, b: 907, poly: [[75, 40], [80, 44], [90, 44], [96, 42], [104, 39], [110, 41.5], [118, 42], [124, 41], [122, 37], [122, 32], [121, 28], [117, 23.5], [110, 20], [106, 21.5], [102, 24], [103, 30], [98, 34], [92, 37], [80, 36]] },
  { key: 'song', name: "सोंग", a: 960, b: 1279, poly: [[104, 34], [104, 30], [103, 24], [106, 21.5], [110, 20], [117, 23.5], [121, 28], [122, 32], [120, 37], [117, 39], [112, 39], [108, 37]] },
  { key: 'yuan', name: "युआन (मंगोल)", a: 1279, b: 1368, poly: [[75, 40], [80, 48], [90, 50], [105, 52], [120, 52], [132, 48], [130, 42], [126, 38], [122, 32], [121, 28], [117, 23.5], [110, 20], [106, 21.5], [100, 21], [97, 25], [88, 27], [78, 32]] },
  { key: 'ming', name: "मिंग ", a: 1368, b: 1644, poly: [[98, 36], [98, 28], [99, 22], [106, 21.5], [110, 20], [117, 23.5], [121, 28], [122, 32], [122, 39], [125, 41], [121, 43], [116, 42], [110, 40], [104, 38.5], [100, 38], [96, 40]] },
];
export const REUNIFY = 589, FIVE_DYN = [907, 960], SONG_SOUTH = 1127;
export const MAP = { run: 30, from: 560, to: 1660 };
export const mapU = c => frac(c / MAP.run);
export const yearOf = c => MAP.from + (MAP.to - MAP.from) * clamp01((mapU(c) - 0.04) / 0.84);
export const dynAt = y => DYN.find(d => y >= d.a && y < d.b) ?? null;
export const dynName = y => { const d = dynAt(y); return d ? d.name : y < DYN[0].a ? "चीन बँटा हुआ" : y < FIVE_DYN[1] ? "चीन फिर बँटा" : "छिंग (मिंग के बाद)"; };
export const fadeOut = c => 1 - smooth(0.93, 0.99, mapU(c));

// ---------- 10.1 the Grand Canal: north to south, Beijing to Hangzhou (the Sui canals, simplified) ----------
export const CANAL = { done: 609, pts: [[116.4, 39.9], [115.6, 37.6], [114.8, 35.8], [114.35, 34.8], [116.8, 33.6], [119.4, 32.4], [119.9, 31.4], [120.15, 30.27]], run: 16 };
export const canalU = c => { const u = frac(c / CANAL.run); return smooth(0.04, 0.5, u) * (1 - smooth(0.92, 0.99, u)); };
export const boatU = c => frac(c / (CANAL.run / 2));          // a grain boat, twice a loop
// ---------- 10.2 the Tang and the Song: two shapes of China, side by side in time ----------
export const TS = { run: 12, tang: 750, song: 1100 };
export const tsSong = c => { const u = frac(c / TS.run); return smooth(0.42, 0.5, u) * (1 - smooth(0.92, 1, u)); };
export const WU = [690, 705], LIBAI = [701, 762], DUFU = [712, 770], CHAMPA = 1012, SONG_PEOPLE = 100;

// ---------- 10.3 the exams: many take the first, few reach the palace (the figure's numbers are a model) ----------
export const LEVELS = [["स्थानीय परीक्षा", "ज़िले या प्रांत में"], ["राजधानी की परीक्षा", "राजधानी में, हर तीन वर्ष पर"], ["राजमहल की परीक्षा", "स्वयं सम्राट के सामने"]];
export const TAKERS = [40, 12, 3];
export const EXAM = { from: 605, end: 1905, zhuxi: [1130, 1200], texts: 1313, run: 15 };
export const examU = c => frac(c / EXAM.run);
// how many of the figure's candidates stand on level i now: all start at the bottom, the passers climb
export const onLevel = (i, c) => { const u = examU(c); const up = [smooth(0.25, 0.4, u), smooth(0.55, 0.7, u)]; return i === 0 ? 1 : up[i - 1]; };

// ---------- 10.4 four inventions ----------
export const INV = [
  { key: 'print', name: "मुद्रण", when: "700 के दशक तक काष्ठ-ब्लॉक; सबसे पुरानी तिथि वाली छपी पुस्तक, 868; 1040 के दशक में चल टाइप" },
  { key: 'compass', name: "परकार (compass)", when: "उत्तर-दक्षिण दिशा बताने वाली चुंबकीय सुई; लगभग 1117 तक समुद्र में प्रयोग" },
  { key: 'powder', name: "बारूद", when: "पहले लिखित सूत्र 1044 में; अग्नि-बाण, बम और रॉकेट" },
  { key: 'money', name: "कागज़ी मुद्रा", when: "लगभग 1024 से सरकार द्वारा छापी गई" },
];
export const DIAMOND = 868, BISHENG = 1040, POWDER = 1044, COMPASS = 1117, MONEY = 1024;
export const INVR = { run: 12 };
export const invU = c => frac(c / INVR.run);
export const press = c => 0.5 - 0.5 * Math.cos(TAU * c / 3);            // the block comes down every 3 s
// the needle swings and settles each loop (pointing south, as Chinese compasses were read)
export const needle = c => { const u = invU(c); return 1.4 * Math.exp(-5 * u) * Math.cos(TAU * 3 * u) * (1 - smooth(0.9, 1, u)); };
export const rocket = c => { const u = frac(c / 6); return smooth(0.2, 0.7, u) * (1 - smooth(0.85, 1, u)); };
export const notes = c => smooth(0.3, 0.6, invU(c)) * (1 - smooth(0.9, 0.99, invU(c)));
export const COINS_PER_STRING = 1000;      // a string of cash: a thousand bronze coins in principle

// ---------- 10.5 the Mongol empire spreads (a schematic: the year a tile fell grows with its distance from Karakorum) ----------
export const MONGOL = { genghis: [1206, 1227], baghdad: 1258, kublai: 1260, yuan: 1271, songEnd: 1279, yuanEnd: 1368, polo: [1275, 1292], run: 20, from: 1200, to: 1290 };
export const MPL = { karakorum: ['Karakorum', 102.83, 47.2], beijing: ["बीजिंग", 116.4, 39.9], samarkand: ["समरकंद", 66.97, 39.65], baghdad: ["बग़दाद ", 44.4, 33.3], kyiv: ["कीव ", 30.5, 50.45], hangzhou: ["हांगझोउ ", 120.15, 30.27] };
export const MONGOL_POLY = [[28, 46], [40, 56], [60, 58], [90, 56], [110, 54], [130, 52], [135, 45], [128, 38], [122, 30], [117, 23], [108, 21], [100, 22], [97, 25], [88, 28], [75, 32], [66, 30], [60, 26], [52, 27], [46, 30], [40, 33], [36, 37], [30, 42]];
export const fellIn = (lon, lat, deg) => (lon > 100 && lat < 34) ? MONGOL.songEnd : Math.min(1260, 1206 + 2.2 * deg);
export const mYear = c => MONGOL.from + (MONGOL.to - MONGOL.from) * clamp01((frac(c / MONGOL.run) - 0.04) / 0.84);
export const M_EVENTS = [[1206, "तेमुजिन को चंगेज़ ख़ान नाम मिला"], [1215, "मंगोल बीजिंग पर क़ब्ज़ा करते हैं"], [1227, "चंगेज़ ख़ान की मृत्यु"], [1240, "कीव का पतन"], [1258, "बग़दाद लूटा गया"], [1271, "कुबलई ख़ान युआन राजवंश का नाम रखता है"], [1279, "सोंग का आख़िरी हिस्सा गिर जाता है"]];
export const mEvent = y => [...M_EVENTS].reverse().find(e => e[0] <= y) ?? null;

// ---------- 10.6 Zheng He's voyages: the farthest each reached (simplified) ----------
export const ZHENG = { from: 1405, to: 1433, ships: 62, small: 200, men: 27800, voyages: 7, city: [1406, 1420], run: 24 };
export const SEA = {
  calicut: [[118.8, 32.06], [121.5, 29], [119.5, 25], [116, 22.3], [111, 18.5], [109.2, 13.8], [106, 8], [104, 3], [102.25, 2.2], [98.5, 5.5], [92, 6.5], [85, 5.5], [80.2, 6.0], [77, 8.2], [75.78, 11.25]],
  hormuz: [[75.78, 11.25], [70, 17], [63, 22], [58.5, 24.5], [56.3, 27.1]],
  africa: [[75.78, 11.25], [66, 9], [55, 6], [48, 3.5], [45.34, 2.04], [42.5, -0.5], [40.1, -3.2]],
};
export const VOY = [[1405, 'calicut'], [1407, 'calicut'], [1409, 'calicut'], [1413, 'hormuz'], [1417, 'africa'], [1421, 'africa'], [1431, 'africa']];
export const REACH = { calicut: "भारत (कालीकट)", hormuz: "फ़ारस (हरमुज़)", africa: "पूर्वी अफ़्रीका (मालिंदी)" };
export const voyI = c => Math.min(VOY.length - 1, Math.floor(frac(c / ZHENG.run) * VOY.length));
export const voyU = c => { const u = frac(frac(c / ZHENG.run) * VOY.length); return smooth(0.05, 0.75, u) * (1 - smooth(0.9, 0.99, u)); };
