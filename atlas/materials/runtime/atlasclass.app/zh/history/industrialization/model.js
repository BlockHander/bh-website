// Industrialization and its effects (AP European History Unit 6), c. 1815–1914: every date, number and name the pages,
// plates, readouts and questions use, and the clock of each scene. Pure functions; every loop closes on its scene's run.
// Sources are noted line by line. Regions are drawn by modern country (european/geo.js), with [lon, lat] rules for the
// old states and the industrial districts: a schematic, not a survey.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's year: holds at the start, runs forward, holds at the end, so the loop closes behind the fade
export const yearOf = (c, run, a, b, hold = 0.06) => a + (b - a) * smooth(hold, 0.86, frac(c / run));
export const lerpSeries = (S, x) => { if (x <= S[0][0]) return S[0][1]; for (let i = 1; i < S.length; i++) if (x <= S[i][0]) { const [a, p] = S[i - 1], [b, q] = S[i]; return p + (q - p) * (x - a) / (b - a); } return S[S.length - 1][1]; };
const latestOf = (list, y) => list.filter(e => e.y <= y + 1e-6).pop() || null;

export const UNIT = { n: 6, from: 1815, to: 1914, share: '10–15%' };
export const RUN = 30;   // every scene's run, seconds

// ---------- the cover: industry and railways spreading from Britain, 1780–1900 ----------
// Industrial districts (Britannica and the Fontana Economic History of Europe, vol. 4): the decade each became a
// centre of mechanized industry, roughly. br: Britain (red), ct: the continent (blue). r: radius in degrees.
export const IND = { run: RUN, from: 1780, to: 1900 };
export const indYear = (c, coal = 0) => coal ? yearOf(c, RUN, COAL_FROM, COAL_TO) : yearOf(c, RUN, IND.from, IND.to);
export const DISTRICTS = [
  { side: 'br', name: "兰开夏棉纺（曼彻斯特）", y: 1780, lon: -2.25, lat: 53.6, r: 0.9 },
  { side: 'br', name: "黑乡和伯明翰", y: 1780, lon: -2.0, lat: 52.5, r: 0.7 },
  { side: 'br', name: "西莱丁毛纺（利兹）", y: 1790, lon: -1.55, lat: 53.8, r: 0.6 },
  { side: 'br', name: "南威尔士的铁和煤", y: 1800, lon: -3.4, lat: 51.7, r: 0.6 },
  { side: 'br', name: "泰恩赛德的煤", y: 1800, lon: -1.6, lat: 54.9, r: 0.5 },
  { side: 'br', name: "克莱德赛德（格拉斯哥）", y: 1800, lon: -4.25, lat: 55.86, r: 0.6 },
  { side: 'ct', name: "瓦隆：列日和埃诺（比利时）", y: 1820, lon: 5.0, lat: 50.55, r: 0.9 },
  { side: 'ct', name: "北部省（里尔）", y: 1840, lon: 3.1, lat: 50.6, r: 0.6 },
  { side: 'ct', name: "阿尔萨斯（米卢斯）", y: 1840, lon: 7.3, lat: 47.9, r: 0.6 },
  { side: 'ct', name: "萨克森（开姆尼茨）", y: 1840, lon: 12.9, lat: 50.8, r: 0.7 },
  { side: 'ct', name: "加泰罗尼亚（巴塞罗那）", y: 1850, lon: 2.1, lat: 41.5, r: 0.6 },
  { side: 'ct', name: "鲁尔", y: 1850, lon: 7.2, lat: 51.45, r: 0.8 },
  { side: 'ct', name: "柏林", y: 1850, lon: 13.4, lat: 52.5, r: 0.5 },
  { side: 'ct', name: "上西里西亚", y: 1860, lon: 18.7, lat: 50.3, r: 0.7 },
  { side: 'ct', name: "波希米亚（比尔森、布拉格）", y: 1860, lon: 14.0, lat: 50.0, r: 0.7 },
  { side: 'ct', name: "洛林的铁", y: 1870, lon: 6.1, lat: 49.2, r: 0.6 },
  { side: 'ct', name: "罗兹纺织业（俄属波兰）", y: 1870, lon: 19.46, lat: 51.76, r: 0.5 },
  { side: 'ct', name: "意大利北部（米兰、都灵）", y: 1890, lon: 8.6, lat: 45.3, r: 0.9 },
  { side: 'ct', name: "圣彼得堡和莫斯科", y: 1890, lon: 34, lat: 57.5, r: 0.9, extra: [[30.3, 59.94], [37.6, 55.75]] },
  { side: 'ct', name: "顿涅茨盆地（顿巴斯）", y: 1890, lon: 37.8, lat: 48.0, r: 0.9 },
];
export const districtNow = y => DISTRICTS.filter(d => d.y <= y + 1e-6).pop() || null;
// railway lines: a few firsts and great trunk lines, each drawn growing over its building years (Britannica)
export const LINES = [
  { name: "斯托克顿和达灵顿", y0: 1825, y1: 1825.8, pts: [[-1.32, 54.57], [-1.55, 54.52]] },
  { name: "利物浦和曼彻斯特", y0: 1830, y1: 1830.7, pts: [[-2.98, 53.41], [-2.24, 53.48]] },
  { name: "布鲁塞尔–梅赫伦（欧洲大陆第一条蒸汽客运线）", y0: 1835, y1: 1835.7, pts: [[4.35, 50.85], [4.48, 51.03]] },
  { name: "纽伦堡–菲尔特", y0: 1835, y1: 1835.7, pts: [[11.08, 49.45], [10.99, 49.48]] },
  { name: "巴黎–圣日耳曼", y0: 1837, y1: 1837.7, pts: [[2.35, 48.86], [2.09, 48.9]] },
  { name: "圣彼得堡–皇村", y0: 1837, y1: 1837.7, pts: [[30.3, 59.94], [30.4, 59.72]] },
  { name: "伦敦和伯明翰", y0: 1833, y1: 1838, pts: [[-0.13, 51.53], [-0.9, 52.1], [-1.9, 52.48]] },
  { name: "莱比锡–德累斯顿", y0: 1837, y1: 1839, pts: [[12.37, 51.34], [13.0, 51.2], [13.74, 51.05]] },
  { name: "那不勒斯–波尔蒂奇", y0: 1839, y1: 1839.7, pts: [[14.25, 40.85], [14.34, 40.81]] },
  { name: "柏林–汉堡", y0: 1844, y1: 1846, pts: [[13.4, 52.52], [11.8, 53.0], [10.0, 53.55]] },
  { name: "伦敦–格拉斯哥（西海岸干线）", y0: 1838, y1: 1848, pts: [[-1.9, 52.48], [-2.24, 53.48], [-2.7, 54.4], [-2.93, 54.9], [-3.6, 55.5], [-4.25, 55.86]] },
  { name: "圣彼得堡–莫斯科", y0: 1843, y1: 1851, pts: [[30.3, 59.94], [33.0, 58.6], [35.9, 56.86], [37.6, 55.75]] },
  { name: "维也纳–的里雅斯特（经塞默灵）", y0: 1841, y1: 1857, pts: [[16.37, 48.21], [15.85, 47.64], [15.44, 47.07], [14.5, 46.05], [13.77, 45.65]] },
  { name: "勒·塞尼山（弗雷瑞斯）隧道", y0: 1857, y1: 1871, pts: [[5.92, 45.57], [6.69, 45.2], [7.68, 45.07]] },
  { name: "圣哥达线", y0: 1872, y1: 1882, pts: [[8.31, 47.05], [8.6, 46.65], [8.95, 46.0], [9.19, 45.46]] },
];
export const lineNow = y => LINES.filter(l => l.y1 <= y + 1e-6).sort((a, b) => a.y1 - b.y1).pop() || null;

// Length of railway line open, km (Fontana Economic History of Europe, vol. 4, statistical appendix, as tabulated in
// the Internet Modern History Sourcebook, "Tables Illustrating the Spread of Industrialization," table 6)
export const RAIL_YEARS = [1840, 1860, 1880, 1900];
export const RAIL = {
  gb: { name: "大不列颠", km: [2390, 14603, 25060, 30079] },
  de: { name: 'Germany', km: [469, 11089, 33838, 51678] },
  fr: { name: 'France', km: [496, 9167, 23089, 38109] },
  ah: { name: "奥匈帝国", km: [144, 4543, 18507, 36330] },
  be: { name: "比利时", km: [334, 1730, 4112, 4591] },
  it: { name: 'Italy', km: [20, 2404, 9290, 16429] },
  ru: { name: 'Russia', km: [27, 1626, 22865, 53234] },
  es: { name: "西班牙", km: [null, 1917, 7490, 13214] },
};
export const railAt = (k, y) => RAIL[k].km[RAIL_YEARS.indexOf(y)];
export const railYearNow = y => RAIL_YEARS.filter(r => r <= y + 1e-6).pop() || null;

// ---------- 6.2 coal: output of coal and lignite, annual averages, million metric tons (same source, table 3) ----------
export const COAL_PERIODS = ['1820–24', '1840–44', '1860–64', '1880–84', '1900–04'];
export const COAL_MID = [1822, 1842, 1862, 1882, 1902];
export const COAL_FROM = 1818, COAL_TO = 1904;
export const COAL = [
  { key: 'uk', name: 'United Kingdom', side: 'br', at: [-1.6, 53.2], mt: [17.7, 34.2, 86.3, 158.9, 230.4] },
  { key: 'de', name: 'Germany', side: 'ct', at: [10.4, 51.2], mt: [1.2, 4.4, 20.8, 65.7, 157.3] },
  { key: 'fr', name: 'France', side: 'ct', at: [2.6, 46.8], mt: [1.1, 3.5, 10.0, 20.2, 33.0] },
  { key: 'be', name: "比利时", side: 'ct', at: [4.6, 50.6], mt: [null, 4.1, 10.2, 17.5, 23.3] },
  { key: 'at', name: "奥地利", side: 'ct', at: [15.2, 48.6], mt: [0.1, 0.52, 4.1, 17.0, 38.8] },
  { key: 'ru', name: 'Russia', side: 'ct', at: [37.5, 53.5], mt: [null, null, 0.04, 3.7, 17.3] },
];
export const coalAt = (k, i) => COAL.find(r => r.key === k).mt[i];
// the output at year y: each period's figure ramps in over the two years after its midpoint
export const coalNow = (row, y) => { let v = 0; row.mt.forEach((m, i) => { if (m != null) v = v + (m - v) * smooth(COAL_MID[i] - 1, COAL_MID[i] + 2, y); }); return v; };
export const coalPeriod = y => { let k = -1; COAL_MID.forEach((m, i) => { if (y >= m + 1) k = i; }); return k; };
// pig iron, annual averages, thousand metric tons (same source, table 4)
export const IRON_PERIODS = ['1825–29', '1855–59', '1875–79', '1900–14'];
export const IRON = { uk: [669, 3583, 6484, 8778], fr: [212, 900, 1462, 2665], de: [90, 422, 1770, 7925], ru: [164, 254, 424, 2773] };
// per capita levels of industrialization, Great Britain in 1900 = 100 (Paul Bairoch, "International Industrialization
// Levels from 1750 to 1980," Journal of European Economic History 11, 1982)
export const LEVEL_YEARS = [1750, 1800, 1830, 1860, 1880, 1900, 1913];
export const LEVEL = {
  gb: { name: "大不列颠", v: [10, 16, 25, 64, 87, 100, 115] },
  be: { name: "比利时", v: [9, 10, 14, 28, 43, 56, 88] },
  fr: { name: 'France', v: [9, 9, 12, 20, 28, 39, 59] },
  de: { name: 'Germany', v: [8, 8, 9, 15, 25, 52, 85] },
  it: { name: 'Italy', v: [8, 8, 8, 10, 12, 17, 26] },
  ru: { name: 'Russia', v: [6, 6, 7, 8, 10, 15, 20] },
};
export const levelAt = (k, y) => LEVEL[k].v[LEVEL_YEARS.indexOf(y)];
// population, millions (tentative estimates; same Sourcebook page, table 8)
export const POP = { gb1801: 10.5, gb1851: 20.8, europe1800: 190, europe1850: 260 };
export const URBAN1851 = 50;   // the 1851 census: for the first time about half the people of England and Wales lived in towns
// Britain's inventions (Britannica)
export const INVENT = {
  darby: 1709, newcomen: 1712, kay: 1733, jenny: 1764, waterframe: 1769, watt: 1769, cromford: 1771, boulton: 1775,
  mule: 1779, rotary: 1781, doubleAct: 1782, cort: 1784, powerloom: 1785,
};
export const BRITAIN = { cornLaws: 1846, exhibition: 1851, exhibitors: 14000, ireland: [1845, 1852] };   // about 14,000 exhibitors at the Great Exhibition

// ---------- 6.1 Watt's engine: steam pushes the piston both ways; a beam and the sun-and-planet gear turn the wheel ----------
export const ENGINE = { run: RUN, turns: 10 };
// the crank angle: the flywheel turns ENGINE.turns times a run (an integer: the loop closes)
export const crank = c => TAU * ENGINE.turns * c / ENGINE.run;
export const pistonAt = c => -Math.cos(crank(c));   // −1 at the bottom of the stroke, +1 at the top
export const strokeUp = c => Math.sin(crank(c)) > 0;  // steam below the piston while it rises, above while it falls

// ---------- 6.3 second-wave industry: the Bessemer converter and the steel works ----------
export const STEEL = { run: RUN, bessemer: 1856, openHearth: 1865, thomas: 1878 };
// the converter's day: blow (upright, air through the melt), tip and pour, right itself; the ingots ride to the mill
export const STEEL_T = { blow: [0.04, 0.32], tip: [0.32, 0.42], pour: [0.42, 0.56], back: [0.56, 0.66], ride: [0.56, 0.84], roll: [0.8, 0.95] };
export const steelPhase = c => { const u = frac(c / RUN); return u < STEEL_T.blow[1] ? "空气被吹入熔融的生铁" : u < STEEL_T.pour[0] ? "转炉倾倒" : u < STEEL_T.pour[1] ? "钢水被倒入钢锭模" : u < STEEL_T.roll[0] ? "钢锭送往轧钢厂" : "轧成铁轨"; };
export const SECOND = [
  { y: 1834, what: "关税同盟，由普鲁士领导的德意志各邦的关税联盟" },
  { y: 1841, what: "弗里德里希·李斯特，《政治经济学的国民体系》" },
  { y: 1852, what: "巴黎的廉价商场（Bon Marché）：早期的百货商店" },
  { y: 1856, what: "贝塞麦的廉价炼钢法" },
  { y: 1866, what: "西门子的自励式发电机" },
  { y: 1876, what: "贝尔的电话" },
  { y: 1879, what: "爱迪生和斯旺的白炽灯" },
  { y: 1886, what: "本茨的汽车获得专利" },
  { y: 1901, what: "马可尼的无线电信号横越大西洋" },
  { y: 1903, what: "莱特兄弟的动力飞行" },
];
export const GERMANY = { zollverein: 1834, list: 1841, empire: 1871, tariff: 1879, krupp: 1811 };

// ---------- 6.4 a day in an industrial town: the tenement and the villa ----------
export const DAY = { run: RUN, from: 5, to: 23 };   // the run is one working day, 5 a.m. to 11 p.m.
export const hourOf = c => DAY.from + (DAY.to - DAY.from) * frac(c / RUN);
// the shift: the mill bell at 6, out at 6 p.m. (twelve hours, the limit the 1833 Act set for workers aged 13 to 18)
export const SHIFT = { in: 6, out: 18 };
export const FACTORY_ACT = { y: 1833, minAge: 9, under13: 9, under18: 12, inspectors: 4 };   // no children under 9 in textile mills; 9 hours a day at 9–13; 12 at 13–18; four inspectors
export const MINES_ACT = { y: 1842, boysUnder: 10 };   // no women or girls, and no boys under 10, underground
export const TEN_HOURS = { y: 1847, hours: 10 };        // women and young persons in textile mills: 10 hours a day
export const ENGELS = { y: 1845 }, BEETON = 1861;

// ---------- 6.5 the Concert of Europe, 1814–1825 ----------
export const CONCERT = { run: RUN, from: 1814, to: 1825 };
export const concertYear = c => yearOf(c, RUN, CONCERT.from, CONCERT.to);
// the powers' lands in 1815, by modern country and [lon, lat] rules (approximate)
const inPrussiaPoland = t => t.country === 'Poland' && (t.lon < 18 || t.lat > 53.3);
const inGalicia = t => (t.country === 'Poland' && t.lat < 50.3 && t.lon >= 18.8) || (t.country === 'Ukraine' && t.lon < 26 && t.lat < 50.3 && t.lat > 47.7);
export const POWERS = [
  { key: 'austria', pal: 'red', name: "奥地利帝国", where: t => ["奥地利", "捷克", "斯洛伐克", "匈牙利", "斯洛文尼亚", "克罗地亚"].includes(t.country) || inGalicia(t)
      || (t.country === 'Italy' && t.lat > 45 && t.lon > 8.6) || (t.country === 'Romania' && t.lon < 25.8 && t.lat > 45.4) || (t.country === 'Serbia' && t.lat > 44.9) },
  { key: 'prussia', pal: 'red', name: "普鲁士", where: t => (t.country === 'Germany' && ((t.lon >= 11 && t.lat >= 51.6) || (t.lon >= 14 && t.lat >= 51) || (t.lon < 8.9 && t.lat > 49.4 && t.lat < 52.4)))
      || inPrussiaPoland(t) || (t.country === 'Russia' && t.lon < 23 && t.lat > 54) },
  { key: 'russia', pal: 'red', name: "俄罗斯帝国", where: t => ['Russia', "白俄罗斯", "立陶宛", "拉脱维亚", "爱沙尼亚", "芬兰", "摩尔多瓦"].includes(t.country) && !(t.country === 'Russia' && t.lon < 23 && t.lat > 54)
      || (t.country === 'Ukraine' && !inGalicia(t)) || (t.country === 'Poland' && !inPrussiaPoland(t) && !inGalicia(t)) },
  { key: 'uk', pal: 'blue', name: "英国", where: t => ['United Kingdom', "爱尔兰"].includes(t.country) },
  { key: 'france', pal: 'dark', name: "法国（复辟的波旁王朝）", where: t => t.country === 'France', y: 1818 },
];
export const CONGRESSES = [
  { key: 'vienna', name: "维也纳", y: 1814.75, lon: 16.37, lat: 48.21, text: "维也纳会议，1814–1815" },
  { key: 'aix', name: "亚琛", y: 1818.8, lon: 6.08, lat: 50.78, text: "亚琛：法国加入欧洲协调" },
  { key: 'carlsbad', name: "卡尔斯巴德", y: 1819.7, lon: 12.87, lat: 50.23, text: "《卡尔斯巴德决议》" },
  { key: 'troppau', name: "特罗保", y: 1820.85, lon: 17.9, lat: 49.94, text: "特罗保：干涉的权利" },
  { key: 'laibach', name: "莱巴赫", y: 1821.1, lon: 14.5, lat: 46.05, text: "莱巴赫：奥地利出兵那不勒斯" },
  { key: 'verona', name: "维罗纳", y: 1822.8, lon: 10.99, lat: 45.44, text: "维罗纳：法国出兵西班牙" },
];
export const CONCERT_EVENTS = [
  { y: 1814.75, text: "维也纳会议开幕" },
  { y: 1815.46, text: "滑铁卢；《维也纳最后议定书》" },
  { y: 1815.73, text: "神圣同盟（俄国、奥地利、普鲁士）" },
  { y: 1815.88, text: "四国同盟续约" },
  { y: 1818.8, text: "亚琛：法国获准加入" },
  { y: 1819.7, text: "《卡尔斯巴德决议》" },
  { y: 1820.85, text: "《特罗保议定书》" },
  { y: 1821.2, text: "奥地利镇压那不勒斯和皮埃蒙特" },
  { y: 1822.8, text: "维罗纳；英国退出" },
  { y: 1823.3, text: "法国使斐迪南七世在西班牙复位" },
];
export const concertEvent = y => latestOf(CONCERT_EVENTS, y);
// armies sent to restore kings: Austria to Naples and Piedmont (1821), France to Spain (1823)
export const MARCHES = [
  { key: 'naples', pal: 'red', name: "奥地利出兵那不勒斯，1821", y0: 1821.05, y1: 1821.25, pts: [[16.37, 48.21], [14.2, 46.6], [12.4, 44.2], [13.3, 42.1], [14.25, 40.85]] },
  { key: 'piedmont', pal: 'red', name: "奥地利出兵皮埃蒙特，1821", y0: 1821.25, y1: 1821.35, pts: [[9.19, 45.46], [8.4, 45.3], [7.68, 45.07]] },
  { key: 'spain', pal: 'dark', name: "法国出兵西班牙，1823", y0: 1823.25, y1: 1823.65, pts: [[2.35, 48.86], [0.2, 45.6], [-1.6, 43.3], [-3.7, 40.42], [-5.4, 37.9], [-6.29, 36.53]] },
];
export const VIENNA = { from: 1814, to: 1815, quadruple: 1815, holy: 1815, aix: 1818, carlsbad: 1819, troppau: 1820, laibach: 1821, verona: 1822 };
export const BURKE = 1790;   // Reflections on the Revolution in France

// ---------- 6.6 revolutions, 1820–1849: each rises in its month; crushed ones turn blue, those that won stay red ----------
// Year mapping: the 1820s and 1830 at an even pace, a quick pass over 1832–1847, then 1848–49 slowly
export const REV = { run: RUN, from: 1820, to: 1850 };
const REV_U = [[0.06, 1820], [0.4, 1832], [0.46, 1847.8], [0.86, 1850]];
export const revYear = c => lerpSeries(REV_U, frac(c / RUN));
export const REVS = [
  { key: 'spain', name: "西班牙", y: 1820.05, end: 1823.7, lon: -6.29, lat: 36.53, by: "法军，1823" },
  { key: 'naples', name: "那不勒斯", y: 1820.55, end: 1821.25, lon: 14.25, lat: 40.85, by: "奥军，1821" },
  { key: 'piedmont', name: "皮埃蒙特", y: 1821.2, end: 1821.35, lon: 7.68, lat: 45.07, by: "奥军，1821" },
  { key: 'greece', name: "希腊", y: 1821.25, won: 1830.1, lon: 22.1, lat: 37.4, by: "独立，1830" },
  { key: 'decembrists', name: "十二月党人", y: 1825.96, end: 1826.0, lon: 30.3, lat: 59.94, by: "尼古拉一世，同一天" },
  { key: 'paris1830', name: "巴黎，1830 年 7 月", y: 1830.56, won: 1830.6, lon: 2.35, lat: 48.86, by: "路易–菲利普被立为国王" },
  { key: 'brussels', name: "布鲁塞尔，1830", y: 1830.67, won: 1831.0, lon: 4.35, lat: 50.85, by: "比利时独立" },
  { key: 'warsaw', name: "华沙，1830–31", y: 1830.91, end: 1831.7, lon: 21.01, lat: 52.23, by: "俄军，1831" },
  { key: 'palermo', name: "巴勒莫", y: 1848.03, end: 1849.37, lon: 13.36, lat: 38.12, by: "那不勒斯军队，1849" },
  { key: 'paris1848', name: "巴黎，1848 年 2 月", y: 1848.15, won: 1848.17, lon: 2.35, lat: 48.86, by: "第二共和国" },
  { key: 'vienna', name: "维也纳", y: 1848.2, end: 1848.83, lon: 16.37, lat: 48.21, by: "温迪施格雷茨，1848 年 10 月" },
  { key: 'budapest', name: "匈牙利", y: 1848.21, end: 1849.62, lon: 19.04, lat: 47.5, by: "奥军和俄军，1849" },
  { key: 'berlin', name: "柏林", y: 1848.21, end: 1848.86, lon: 13.4, lat: 52.52, by: "普鲁士军队，1848 年 11 月" },
  { key: 'milan', name: "米兰", y: 1848.22, end: 1848.6, lon: 9.19, lat: 45.46, by: "拉德茨基，1848 年 8 月" },
  { key: 'venice', name: "威尼斯", y: 1848.23, end: 1849.65, lon: 12.33, lat: 45.44, by: "奥军围城，1849 年 8 月" },
  { key: 'frankfurt', name: "法兰克福议会", y: 1848.38, end: 1849.45, lon: 8.68, lat: 50.11, by: "被解散，1849" },
  { key: 'prague', name: "布拉格", y: 1848.45, end: 1848.46, lon: 14.42, lat: 50.09, by: "温迪施格雷茨，1848 年 6 月" },
  { key: 'rome', name: "罗马", y: 1848.88, end: 1849.5, lon: 12.5, lat: 41.9, by: "法军，1849 年 7 月" },
];
export const revNow = y => latestOf(REVS, y);
export const RUSSIA = { decembrists: 1825, emancipation: 1861, zemstvos: 1864, assassinated: 1881, witteFrom: 1892, witteTo: 1903, transSib: 1891, bloodySunday: 1905, october: 1905, stolypinFrom: 1906, stolypinTo: 1911 };

// ---------- 6.7 the ideologies of change, on five plinths ----------
export const IDEAS = [
  { key: 'liberal', name: "自由主义", what: "权利、宪法、自由贸易；财产所有者拥有选举权", who: "边沁、密尔、反谷物法同盟", pal: 'blue' },
  { key: 'radical', name: "激进主义", what: "男子普选权、共和国；有些人主张妇女选举权", who: "宪章运动者、弗洛拉·特里斯坦", pal: 'blue' },
  { key: 'utopian', name: "空想社会主义", what: "建立在合作基础上的模范社区", who: "圣西门、傅立叶、欧文", pal: 'red' },
  { key: 'marxist', name: "马克思主义", what: "阶级斗争；工人将推翻资本主义", who: "马克思、恩格斯、蔡特金、卢森堡", pal: 'red' },
  { key: 'anarchist', name: "无政府主义", what: "废除国家；自由联合", who: "巴枯宁、索雷尔", pal: 'dark' },
];
export const ideaU = (c, i) => { const u = frac(c / RUN); return smooth(0.03 + 0.15 * i, 0.12 + 0.15 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const ideaNow = c => { const u = frac(c / RUN); let k = 0; IDEAS.forEach((m, i) => { if (u >= 0.03 + 0.15 * i) k = i; }); return IDEAS[k]; };
export const TEXTS = { benthamPrinciples: 1789, onLiberty: 1859, subjection: 1869, charter: 1838, charterPoints: 6, tristan: 1843, manifesto: 1848, capital: 1867, newLanark: 1800, reflections: 1908, acll: 1839 };

// ---------- 6.8 the SPD's share of the Reichstag vote (Wikipedia, "Social Democratic Party of Germany," from the
// official returns); the Anti-Socialist Laws, 1878–1890 ----------
export const SPD = [[1877, 9.1], [1878, 7.6], [1881, 6.1], [1884, 9.7], [1887, 10.1], [1890, 19.7], [1893, 23.3], [1898, 27.2], [1903, 31.7], [1907, 28.9], [1912, 34.8]];
export const SPD_SEATS = { 1912: 110 };
export const ANTISOC = { from: 1878, to: 1890 };
export const SPD_T = { first: 0.05, step: 0.065 };
export const spdU = (c, i) => { const u = frac(c / RUN), s = SPD_T.first + SPD_T.step * i; return smooth(s, s + 0.06, u) * (1 - smooth(0.93, 0.99, u)); };
export const spdNow = c => { let k = -1; SPD.forEach((_, i) => { if (spdU(c, i) > 0.5) k = i; }); return k; };
export const PARTIES = { gotha: 1875, spd: 1890, lrc: 1900, labour: 1906, rsdlp: 1898, split: 1903, wspu: 1903, butler: 1869, cdRepeal: 1886, slaveTrade: 1807, slavery: 1833 };

// ---------- 6.9 the city remade: Haussmann's boulevard, the sewer under it, gas lamps ----------
export const CITY = { run: RUN, haussmannFrom: 1853, haussmannTo: 1870, chadwick: 1842, health: 1848, stink: 1858, police: 1829, sickness: 1883, accident: 1884, oldAge: 1889, pensions: 1908, insurance: 1911, forster: 1870, compulsory: 1880, ferry: [1881, 1882] };
export const CITY_T = { clear: [0.12, 0.3], dig: [0.3, 0.42], build: [0.42, 0.6], lamps: [0.6, 0.7], back: [0.9, 0.98] };
export const cityPhase = c => { const u = frac(c / RUN); return u < CITY_T.clear[0] ? "老街区：狭窄的小巷，没有排水沟" : u < CITY_T.dig[0] ? "房屋被拆除" : u < CITY_T.build[0] ? "下水道被挖好" : u < CITY_T.lamps[0] ? "林荫大道建成" : u < CITY_T.back[0] ? "煤气灯点亮；水与污物分开" : "老街区（循环重新开始）"; };

// ---------- 6.10 causation: the age on one line, causes joined to their effects ----------
// [year, short name, row (0 industry and the economy, 1 society and reform, 2 politics and revolution), its cause or −1,
// the side of the line its name sits on (so close neighbours don't overlap)]
export const EVENTS = [
  [1769, "瓦特的冷凝器", 0, -1, -1],
  [1815, "维也纳会议", 2, -1, -1],
  [1819, "卡尔斯巴德决议", 2, 1, 1],
  [1830, "利物浦线", 0, 0, 1],
  [1833, "《工厂法》", 1, 0, 1],
  [1834, "关税同盟", 0, -1, -1],
  [1842, "查德威克的报告", 1, -1, -1],
  [1845, 'blight', 0, -1, 1],
  [1846, "废除谷物法", 2, 7, -1],
  [1848, '1848', 2, 7, 1],
  [1848, "《宣言》", 1, -1, 1],
  [1856, "贝塞麦炼钢法", 0, -1, -1],
  [1861, "农奴获得解放", 2, -1, 1],
  [1871, "德意志帝国", 2, 5, -1],
  [1875, "社会民主党成立", 1, 10, -1],
  [1883, "疾病保险", 1, 14, 1],
  [1892, "维特的铁路", 0, 12, -1],
  [1905, "1905 年革命", 2, 16, -1],
].map(([y, name, row, cause, side]) => ({ y, name, row, cause, side }));
export const CAUSE = { run: RUN, from: 1765, to: 1910 };
export const causeYear = c => yearOf(c, RUN, CAUSE.from, CAUSE.to);
