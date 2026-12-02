// The Gilded Age model: every number the pages quote and the figure draws, each with its source; pure functions of
// the clock. Each scene reads one clock (seconds) through the helpers below, and every loop closes on itself.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const lerp = (a, b, u) => a + (b - a) * u;
// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// piecewise-linear through [[x, y], …] (clamped at the ends)
export const interp = (tab, x) => {
  if (x <= tab[0][0]) return tab[0][1];
  for (let i = 1; i < tab.length; i++) if (x <= tab[i][0]) return lerp(tab[i - 1][1], tab[i][1], (x - tab[i - 1][0]) / (tab[i][0] - tab[i - 1][0]));
  return tab[tab.length - 1][1];
};
// the last entry of a dated list [{ y, … }] whose date has passed
export const latest = (list, y) => { let e = null; for (const x of list) if (x.y <= y + 1e-6) e = x; return e; };
export const thousands = n => Math.round(n).toLocaleString('en-US');
// a forward run over [a, b] of the loop that folds back quickly at its end, so the loop closes without a jump
export const ramp = (u, a, b, back = 0.94) => smooth(a, b, u) * (1 - smooth(back, 1, u));
// each scene's clock: the reader's clock, or (reduced motion) the moment chosen to show that scene's idea
export const STILL = { rail: 21, bison: 12, south: 11.6, steel: 5.5, trust: 12, labor: 15.6, immig: 19, chinese: 10, city: 4, tenement: 10, world: 19.6, vote: 7.5, time: 30 };
// and where each scene's loop starts, so a reader turning to it first sees it mid-story
export const OFF = { rail: 18, bison: 12, steel: 4, trust: 10, labor: 8, immig: 15, chinese: 8, tenement: 7, vote: 11, time: 18 };
export const T = (s, k) => s.still ? STILL[k] : s.c + (OFF[k] || 0);

// ---------- Period 6: the country, 1870 and 1900 (U.S. Census) ----------
export const POP = { 1870: 38558371, 1900: 76212168 };
export const URBAN = { 1870: 25.7, 1900: 39.6 };                      // percent of people in places of 2,500 or more

// ---------- Period 6 and 6.2: the railroads ----------
// miles of railroad in operation (Poor's Manual, as in Historical Statistics of the U.S.; 1865 is the usual round figure)
export const TRACK = [[1865, 35000], [1870, 52922], [1880, 93262], [1890, 163597], [1900, 193346]];
export const trackAt = y => interp(TRACK, y);
// the first transcontinental: Union Pacific west from Omaha, Central Pacific east from Sacramento, joined at Promontory
// Summit, Utah Territory, on May 10, 1869 (NPS Golden Spike). Miles each built: the figures most sources give.
export const TRANSCON = { up: 1086, cp: 690, done: 1869 + 130 / 365, act: 1862, chinese: [10000, 15000] };
// each line as [lon, lat, year it reached that point] (to the month, roughly)
export const UP = [[-95.94, 41.26, 1865.5], [-98.5, 40.75, 1866.4], [-100.77, 41.12, 1866.9], [-102.6, 41.05, 1867.5], [-104.82, 41.14, 1867.9],
  [-105.59, 41.31, 1868.35], [-107.24, 41.79, 1868.6], [-109.47, 41.53, 1868.8], [-110.96, 41.27, 1869.0], [-111.97, 41.22, 1869.18], [-112.55, 41.62, TRANSCON.done]];
export const CP = [[-121.49, 38.58, 1863.8], [-121.08, 38.9, 1865.4], [-120.6, 39.3, 1867.6], [-120.18, 39.33, 1868.3], [-119.81, 39.53, 1868.45],
  [-118.7, 40.2, 1868.6], [-117.74, 40.97, 1868.75], [-115.76, 40.83, 1868.95], [-114.4, 41.2, 1869.15], [-112.55, 41.62, TRANSCON.done]];
// the next transcontinentals and a feeder, with the years their track was laid (completion year last)
export const LINES = [
  { name: "堪薩斯太平洋鐵路", y0: 1866, y1: 1870, pts: [[-94.6, 39.1], [-97.2, 38.9], [-99.3, 38.9], [-102.0, 38.95], [-104.99, 39.74]] },
  { name: "北太平洋鐵路", y0: 1870, y1: 1883.7, pts: [[-92.1, 46.78], [-96.8, 46.9], [-100.78, 46.81], [-104.0, 46.9], [-108.5, 45.78], [-112.03, 46.6], [-115.5, 47.6], [-117.43, 47.66], [-120.5, 46.6], [-122.44, 47.25]] },
  { name: "南太平洋鐵路", y0: 1874, y1: 1883.1, pts: [[-118.24, 34.05], [-116.5, 33.6], [-114.62, 32.69], [-110.97, 32.22], [-108.0, 32.27], [-106.49, 31.76], [-103.5, 30.6], [-100.9, 29.4], [-98.49, 29.42], [-95.37, 29.76], [-92.0, 30.2], [-90.07, 29.95]] },
  { name: "阿奇遜-托皮卡-聖塔菲鐵路", y0: 1869, y1: 1881.2, pts: [[-95.68, 39.05], [-97.34, 37.69], [-100.02, 37.75], [-102.6, 38.05], [-104.6, 37.6], [-105.95, 35.69], [-106.65, 35.08], [-107.2, 33.4], [-107.76, 32.27]] },
  { name: "大北方鐵路", y0: 1880, y1: 1893.05, pts: [[-93.09, 44.95], [-96.8, 46.9], [-101.3, 48.23], [-104.6, 48.3], [-109.68, 48.55], [-113.3, 48.4], [-117.43, 47.66], [-120.3, 47.8], [-122.33, 47.61]] },
];
// the eastern network already there in 1865, simplified to its trunk lines (city to city)
export const EAST = [
  [[-74.0, 40.71], [-75.16, 39.95], [-76.61, 39.29], [-77.04, 38.9]], [[-75.16, 39.95], [-76.88, 40.27], [-78.4, 40.5], [-80.0, 40.44], [-81.7, 41.5]],
  [[-74.0, 40.71], [-73.76, 42.65], [-76.15, 43.05], [-77.61, 43.16], [-78.88, 42.89], [-81.69, 41.5], [-83.55, 41.65], [-86.25, 41.68], [-87.63, 41.88]],
  [[-71.06, 42.36], [-72.59, 42.1], [-73.76, 42.65]], [[-76.61, 39.29], [-78.76, 39.65], [-80.72, 40.06], [-82.99, 39.96], [-84.51, 39.1], [-87.0, 38.7], [-90.2, 38.63]],
  [[-87.63, 41.88], [-89.4, 40.5], [-90.2, 38.63]], [[-87.63, 41.88], [-89.6, 41.5], [-91.5, 41.6], [-93.6, 41.59]], [[-87.63, 41.88], [-87.9, 43.04], [-89.4, 43.07]],
  [[-84.51, 39.1], [-85.76, 38.25], [-86.78, 36.16], [-85.31, 35.05], [-84.39, 33.75]], [[-77.43, 37.54], [-78.9, 35.99], [-80.84, 35.23], [-81.03, 34.0], [-81.1, 32.08]],
  [[-84.39, 33.75], [-86.3, 32.38], [-88.04, 30.69]], [[-90.05, 35.15], [-88.7, 34.26], [-87.67, 34.65], [-85.31, 35.05]], [[-77.04, 38.9], [-77.43, 37.54]],
];
// one loop of the cover: 1863–1869 the two lines meet, 1869–1900 the network spreads, then a hold and a quick fold
export const RAIL = { run: 26, y0: 1863, meet: TRANSCON.done, y1: 1900, train: 13 };
export const railU = c => frac(c / RAIL.run);
// (the last 5% of the loop runs the years back, so the lines draw back and begin again)
export const railYear = c => { const u = railU(c); return u < 0.32 ? lerp(RAIL.y0, RAIL.meet, smooth(0.02, 0.32, u)) : u < 0.95 ? lerp(RAIL.meet, RAIL.y1, smooth(0.32, 0.9, u)) : lerp(RAIL.y1, RAIL.y0, smooth(0.95, 1, u)); };

// ---------- 6.2: the West's economy ----------
// cattle trails north from Texas to the railheads, and mining strikes (year of the rush)
export const TRAILS = [
  { name: "奇斯霍姆小徑", to: "阿比林", pts: [[-98.49, 29.42], [-97.74, 30.27], [-97.33, 32.75], [-97.95, 33.9], [-97.6, 37.03], [-97.34, 37.69], [-97.21, 38.92]] },
  { name: "西部小徑", to: "道奇城", pts: [[-99.15, 29.73], [-99.2, 32.9], [-99.4, 34.4], [-99.6, 36.2], [-100.02, 37.75]] },
  { name: "古德奈特-洛文小徑", to: "科羅拉多", pts: [[-98.7, 33.2], [-101.9, 31.3], [-104.25, 34.47], [-104.7, 37.2], [-104.61, 38.25], [-104.99, 39.74]] },
];
export const MINES = [
  { name: "康斯托克礦脈", town: "維吉尼亞市", y: 1859, lon: -119.65, lat: 39.31, ore: 'silver' },
  { name: "黑山", town: "戴德伍德", y: 1876, lon: -103.73, lat: 44.38, ore: 'gold' },
  { name: "利德維爾", town: "利德維爾", y: 1877, lon: -106.29, lat: 39.25, ore: 'silver' },
  { name: "墓碑鎮", town: "墓碑鎮", y: 1877, lon: -110.07, lat: 31.71, ore: 'silver' },
  { name: "比尤特", town: "比尤特", y: 1881, lon: -112.53, lat: 46.0, ore: 'copper' },
];
export const NICODEMUS = { y: 1877, lon: -99.62, lat: 39.39 };      // the Exodusters' town in Kansas (NPS)
export const HOMESTEAD = { y: 1862, acres: 160, years: 5, n: 1.6e6, total: 270e6 };   // NPS: 1.6 million claims proved, 270 million acres by 1934
export const BARBED = 1874;                                          // Joseph Glidden's barbed-wire patent (applied 1873)
export const OKLAHOMA = 1889;                                        // the land run, April 22
export const FRONTIER = { census: 1890, turner: 1893 };
export const HERD = { per: 6, run: 13 };                             // cattle on each trail at once; one trip, s

// ---------- 6.3: the bison, and allotment ----------
// estimates of the bison before the collapse run from 30 to 60 million (historians disagree); William Hornaday's 1889
// survey found about a thousand left (1,091 by his count, wild and captive). The years between were not counted: the
// figure's line between them is drawn smooth, steepest in the hide-hunting years 1872–1883.
export const BISON = { lo: 30e6, hi: 60e6, y0: 1800, left: 1091, y1: 1889, hunt: [1872, 1883] };
export const bisonLog = y => {          // log10 of the herd, schematic between the two known ends
  const top = Math.log10(Math.sqrt(BISON.lo * BISON.hi)), bot = Math.log10(BISON.left);
  const a = smooth(1830, 1870, y) * 0.12, b = smooth(BISON.hunt[0], BISON.hunt[1] + 1, y) * 0.8, d = smooth(BISON.hunt[1], BISON.y1, y) * 0.08;
  return top - (top - bot) * (a + b + d);
};
export const BRUN = { run: 16 };
// the Dawes (General Allotment) Act, February 8, 1887: 160 acres to a head of family, 80 to a single adult or orphan,
// 40 to other children; held in trust 25 years; "surplus" land sold. Indian-held land fell from about 138 million acres
// (1887) to about 48 million (1934, when the Indian Reorganization Act ended allotment).
export const DAWES = { y: 1887, head: 160, single: 80, minor: 40, trust: 25, acres0: 138e6, y1: 1934, acres1: 48e6, n: 12, run: 18 };
export const DAWES_LEFT = DAWES.acres1 / DAWES.acres0;
export const dawesU = c => frac(c / DAWES.run);
export const dawesYear = c => lerp(DAWES.y, DAWES.y1, ramp(dawesU(c), 0.14, 0.85));
export const WARS = [
  { y: 1864, name: "沙溪大屠殺", where: "科羅拉多準州" },
  { y: 1868, name: "拉勒米堡條約", where: "黑山保留給蘇族" },
  { y: 1876, name: "小大角", where: "拉科塔與夏安人擊敗卡斯特的第 7 騎兵團" },
  { y: 1877, name: "內茲佩爾塞人的逃亡", where: "約瑟夫酋長在加拿大邊境附近投降" },
  { y: 1886, name: "傑羅尼莫投降", where: "阿帕契人在西南部的抵抗結束" },
  { y: 1890, name: "傷膝河", where: "第 7 騎兵團殺害約 150–300 名拉科塔人" },
];

// ---------- 6.4: the New South ----------
// the figure's sharecropper: an illustrative year, not a record. Half the crop to the landowner, then the merchant's
// lien (seed, food and tools bought on credit at high interest) takes most of the rest.
export const CROP = { bales: 6, owner: 0.5, lien: 3, run: 16 };
export const cropU = c => frac(c / CROP.run);
// Louisiana's registered Black voters before and after its 1898 constitution (poll tax, literacy test, grandfather
// clause): 64 Parishes (Louisiana Endowment for the Humanities)
export const LA_REG = [[1896, 130344], [1904, 1342]];
export const PLESSY = { y: 1896, vote: '7–1', arrest: 1892 };
export const LYNCH = { from: 1882, to: 1968, n: 4743, black: 3446 };   // Tuskegee Institute's count
export const ATLANTA = 1895, GRADY = 1886, WILMINGTON = 1898, THIBODAUX = 1887;

// ---------- 6.5: steel ----------
// U.S. steel output, long tons (American Iron and Steel Association figures, as in Historical Statistics)
export const STEEL = [[1867, 19643], [1880, 1247335], [1890, 4277071], [1900, 10188329]];
export const BESS = { run: 12, patent: 1856 };
export const BESS_STEPS = [[0.0, "熔融的生鐵倒入"], [0.2, "吹煉:空氣從鐵水中向上吹過"], [0.62, "碳被燒掉:成為鋼"], [0.72, "轉爐傾斜倒出鋼水"]];
export const bessU = c => frac(c / BESS.run);
export const INVENT = [
  { y: 1866, what: "大西洋電報電纜", who: "賽勒斯·菲爾德" },
  { y: 1869, what: "鐵路空氣煞車", who: "喬治·威斯汀豪斯" },
  { y: 1876, what: 'telephone', who: "亞歷山大·格雷厄姆·貝爾" },
  { y: 1879, what: "白熾燈(1880 年專利)", who: "湯瑪斯·愛迪生" },
  { y: 1882, what: "紐約珍珠街發電站", who: "愛迪生" },
  { y: 1883, what: "標準時區", who: "鐵路公司" },
  { y: 1885, what: "芝加哥家庭保險大樓", who: "威廉·勒巴隆·詹尼" },
  { y: 1888, what: "里奇蒙的電車", who: "法蘭克·斯普拉格" },
];

// ---------- 6.6: integration ----------
// Standard Oil's share of U.S. refining: about 10% in 1873, about 90% by 1880 (Britannica: 90–95%); the Standard Oil
// Trust, 1882. The figure's refineries fall to it one by one.
export const STD = { y0: 1873, s0: 0.1, y1: 1880, s1: 0.9, trust: 1882, n: 20, run: 16 };
export const stdU = c => frac(c / STD.run);
export const stdYear = c => lerp(STD.y0, STD.y1, ramp(stdU(c), 0.05, 0.8));
export const stdShare = y => lerp(STD.s0, STD.s1, clamp01((y - STD.y0) / (STD.y1 - STD.y0)));
export const CHAIN = ["鐵礦場", "運礦船", 'railroad', "煉焦爐", "鋼廠", "鐵軌與鋼梁"];
export const VERT = { run: 8 };
export const USSTEEL = { y: 1901, cap: 1.4e9, carnegie: 480e6 };
export const KNIGHT = { y: 1895, share: 98, vote: '8–1' };            // E. C. Knight (CED)
export const SHERMAN = 1890;

// ---------- 6.7: labor ----------
export const UNIONS = [
  { name: "全國勞工聯盟", a: 1866, b: 1873, row: 0 },
  { name: "有色人種全國勞工聯盟", a: 1869, b: 1874, row: 1 },
  { name: "勞動騎士團", a: 1869, b: 1900, row: 2 },
  { name: "美國勞工聯合會", a: 1886, b: 1900, row: 3 },
  { name: "美國鐵路工會", a: 1893, b: 1897, row: 4 },
];
export const STRIKES = [
  { y: 1877, name: "鐵路大罷工", why: "1873 年恐慌之後鐵路公司削減工資", end: "聯邦軍隊出動;約 100 人死亡" },
  { y: 1886, name: "乾草市場廣場", why: "為八小時工作制舉行的集會,在警察殺害罷工者之後", end: "一枚炸彈;7 名警察和至少 4 名工人死亡;4 名無政府主義者被絞死" },
  { y: 1892, name: "霍姆斯泰德", why: "卡內基鋼鐵公司削減工資並封閉工廠、拒絕工會", end: "與平克頓偵探槍戰;州民兵出動;工會被擊潰" },
  { y: 1894, name: "普爾曼", why: "削減工資,公司城的房租卻不降", end: "聯邦軍隊與禁制令;約 30 人死亡;德布斯入獄" },
];
export const LRUN = { y0: 1865, y1: 1900, run: 24 };
export const laborYear = c => lerp(LRUN.y0, LRUN.y1, ramp(frac(c / LRUN.run), 0.02, 0.92, 0.95));
export const KNIGHTS = { peak: 700000, y: 1886, n1879: 9000, n1885: 110000 };   // Britannica
export const CHILD = { y: 1900, n: 1750178, pct: 18 };              // children 10–15 in paid work, 1900 Census

// ---------- 6.8: immigration, by decade (DHS Yearbook 2019, Table 2: persons by country of last residence) ----------
export const DECADES = ['1860s', '1870s', '1880s', '1890s', '1900s'];
export const IMM = {
  total: [2081261, 2742137, 5248568, 3694294, 8202388],
  ireland: [427419, 422264, 674061, 405710, 344940], uk: [532956, 578447, 810900, 328759, 469518],
  germany: [723734, 751769, 1445181, 579072, 328722], scand: [82937 + 13553, 178823 + 29278, 586441 + 85342, 334058 + 56671, 426981 + 61227],
  nwOther: [8387 + 5785 + 35938 + 21124, 14267 + 6991 + 71901 + 25212, 52715 + 18738 + 48193 + 81151, 29349 + 19642 + 35616 + 37020, 42463 + 37429 + 67735 + 32541],
  italy: [9853, 46296, 267660, 603761, 1930475], ah: [3375, 60127, 314787, 534059, 2001376],
  russia: [1667 + 1886, 34977 + 11016, 173081 + 42910, 413382 + 107793, 1501301],   // with Poland (counted inside Russia, Germany and Austria-Hungary after 1899)
  south: [51 + 4741 + 6970, 209 + 13990 + 5571, 1807 + 15189 + 3999 + 5842, 12732 + 25874 + 9189 + 6808, 145402 + 65154 + 24818 + 57322],   // Greece, Portugal, Spain, Romania
  china: [54028, 133139, 65797, 15268, 19884], japan: [138, 193, 1583, 13998, 139712], canada: [117975, 323974, 492508, 2668, 123067],
};
export const OLD = ['ireland', 'uk', 'germany', 'scand', 'nwOther'], NEW = ['italy', 'ah', 'russia', 'south'];
export const oldN = d => OLD.reduce((s, k) => s + IMM[k][d], 0);
export const newN = d => NEW.reduce((s, k) => s + IMM[k][d], 0);
export const IRUN = { run: 25, per: 5 };                               // the five decades, 5 s each
export const immD = c => frac(c / IRUN.run) * DECADES.length;           // 0..5: decade index plus the part of it passed
export const immAt = (key, c) => { const d = immD(c), i = Math.floor(d), w = smooth(0.7, 1, d - i); return lerp(IMM[key][i], IMM[key][(i + 1) % DECADES.length], w); };
export const ELLIS = 1892, CASTLE = [1855, 1890];
export const CHICAGO = { 1870: 298977, 1900: 1698575 };                // Census

// ---------- 6.9: responses ----------
export const CHN_DEC = ['1850s', '1860s', '1870s', '1880s', '1890s', '1900s'];
export const CHN = [35933, 54028, 133139, 65797, 15268, 19884];        // DHS Table 2
export const JPN = [0, 138, 193, 1583, 13998, 139712];
export const EXCL = { y: 1882, years: 10, geary: 1892, perm: 1902, page: 1875, scott: 1888, rock: 1885, rockKilled: 28 };
export const ARK = { y: 1898, vote: '6–2' };
export const HULL = 1889;
export const SRUN = { run: 12 };

// ---------- 6.10: the middle class ----------
export const COLLEGE = [[1870, 52286], [1900, 237592]];                 // students in higher education (NCES, 120 Years of American Education)
export const CONWELL = 6000;                                            // times he gave "Acres of Diamonds" (CED)
export const CITY = { run: 16 };
export const CITY_STEPS = [[0, "早晨:職員與經理從電車郊區搭車進城"], [0.3, "市中心:辦公室與百貨公司"], [0.55, "傍晚:回到郊區的家"], [0.85, "一座免費圖書館、一所學院:財富的福音付諸實行"]];

// ---------- 6.11: reform: the figure's dumbbell tenement (Tenement House Act, 1879) ----------
export const TEN = { floors: 5, apts: 4, per: 5, run: 14 };             // illustrative: a family of five in each apartment
export const TEN_PEOPLE = TEN.floors * TEN.apts * TEN.per;
export const RIIS = { y: 1890, share: '3/4' };                          // "To-day three-fourths of its people live in the tenements"
export const REFORMS = [
  { y: 1874, what: "基督教婦女戒酒聯盟" }, { y: 1879, what: "亨利·喬治,《進步與貧困》" },
  { y: 1887, what: "華盛頓·格拉登,《應用基督教》" }, { y: 1888, what: "愛德華·貝拉米,《回顧》" },
  { y: 1889, what: "芝加哥赫爾之家" }, { y: 1890, what: "全國美國婦女參政協會" },
  { y: 1890, what: "雅各布·里斯,《另一半人如何生活》" }, { y: 1896, what: "全國有色婦女協會" },
];

// ---------- 6.12: government, at home and abroad ----------
export const GOV = [
  { y: 1867, what: "以 7.2 百萬美元從俄國購得阿拉斯加", abroad: true },
  { y: 1867.5, what: "宣稱擁有中途島", abroad: true },
  { y: 1877, what: "《蒙恩訴伊利諾州案》:州可以管制穀物升降機" },
  { y: 1878, what: "與薩摩亞簽訂條約:在帕果帕果設煤炭補給站", abroad: true },
  { y: 1886, what: "《沃巴什訴伊利諾州案》:州不得訂定跨州鐵路的運費" },
  { y: 1887, what: "《州際商業法》;克里夫蘭否決《德州種子法案》" },
  { y: 1887.5, what: "夏威夷把珍珠港讓給美國", abroad: true },
  { y: 1889, what: "第一次泛美會議", abroad: true },
  { y: 1890, what: "《謝爾曼反托拉斯法》;《麥金利關稅法》" },
  { y: 1893, what: "美國種植園主推翻利留卡拉妮女王", abroad: true },
  { y: 1895, what: "E. C. 奈特案、德布斯案、波洛克案:最高法院縮小管制範圍" },
  { y: 1898, what: "夏威夷以聯合決議案併入,7 月 7 日", abroad: true },
];
export const ALASKA = { y: 1867, price: 7.2e6, perAcre: 2 };             // cents per acre (CED)
export const HAWAII = { y: 1898, coup: 1893, lon: -157.5, lat: 20.6 };
export const GRUN = { y0: 1865, y1: 1898, run: 22 };
export const govYear = c => lerp(GRUN.y0, GRUN.y1, ramp(frac(c / GRUN.run), 0.04, 0.9, 0.95));

// ---------- 6.13: the election of 1896 and the money question ----------
// electoral votes by state (1890 apportionment) and who carried it; California (8 of 9) and Kentucky (12 of 13) split
export const EV96 = {
  AL: [11, 'B'], AR: [8, 'B'], CA: [9, 'M', 8], CO: [4, 'B'], CT: [6, 'M'], DE: [3, 'M'], FL: [4, 'B'], GA: [13, 'B'], ID: [3, 'B'], IL: [24, 'M'], IN: [15, 'M'],
  IA: [13, 'M'], KS: [10, 'B'], KY: [13, 'M', 12], LA: [8, 'B'], ME: [6, 'M'], MD: [8, 'M'], MA: [15, 'M'], MI: [14, 'M'], MN: [9, 'M'], MS: [9, 'B'], MO: [17, 'B'],
  MT: [3, 'B'], NE: [8, 'B'], NV: [3, 'B'], NH: [4, 'M'], NJ: [10, 'M'], NY: [36, 'M'], NC: [11, 'B'], ND: [3, 'M'], OH: [23, 'M'], OR: [4, 'M'], PA: [32, 'M'],
  RI: [4, 'M'], SC: [9, 'B'], SD: [4, 'B'], TN: [12, 'B'], TX: [15, 'B'], UT: [3, 'B'], VT: [4, 'M'], VA: [12, 'B'], WA: [4, 'B'], WV: [6, 'M'], WI: [12, 'M'], WY: [3, 'B'],
};
export const evOf = side => Object.values(EV96).reduce((s, [n, w, k]) => s + (side === 'M' ? (w === 'M' ? (k ?? n) : 0) : (w === 'B' ? n : (k !== undefined ? n - k : 0))), 0);
export const E96 = { mPct: 51.0, bPct: 46.7, turnout: 79.6 };            // popular vote share and turnout (Wikipedia / Leip)
export const WEAVER = { y: 1892, votes: 1027329, pct: 8.5, ev: 22 };     // Britannica
export const GOLD = 20.67, SILVER96 = 0.67;                              // dollars an ounce: the Treasury's gold price; silver's 1896 average
export const MARKET_RATIO = GOLD / SILVER96, MINT_RATIO = 16;
export const VRUN = { run: 18 };
export const voteU = c => frac(c / VRUN.run);
export const silverOz = c => Math.round(sweep(c, 0, 34, VRUN.run));      // ounces of silver on the scale
// the elections of the period: the winner, and a note
export const ELECTION = [[1876, "海斯(共和黨)", "有爭議;1877 年妥協"], [1880, "加菲爾德(共和黨)", ''], [1884, "克里夫蘭(民主黨)", ''],
  [1888, "B. 哈里森(共和黨)", "普選票落敗"], [1892, "克里夫蘭(民主黨)", "韋弗(平民黨)贏得 22 張選舉人票"], [1896, "麥金利(共和黨)", "擊敗布萊恩"]];

// ---------- 6.14: the period on one line ----------
export const TRUN = { y0: 1865, y1: 1898, run: 33 };
export const tlYear = c => lerp(TRUN.y0, TRUN.y1, ramp(frac(c / TRUN.run), 0.02, 0.92, 0.96));
export const EVENTS = [
  { y: 1865, row: 4, what: "南北戰爭結束;第十三條憲法修正案" },
  { y: 1867, row: 0, what: "格蘭其創立" },
  { y: 1869, row: 0, what: "橫貫大陸鐵路接軌" },
  { y: 1873, row: 0, what: "1873 年恐慌" },
  { y: 1876, row: 1, what: "小大角" },
  { y: 1877, row: 4, what: "重建時期結束" },
  { y: 1877.5, row: 2, what: "鐵路大罷工" },
  { y: 1879, row: 3, what: "《進步與貧困》" },
  { y: 1882, row: 3, what: "《排華法案》" },
  { y: 1882.5, row: 0, what: "標準石油託拉斯" },
  { y: 1883, row: 4, what: "《彭德爾頓文官法》" },
  { y: 1886, row: 2, what: "乾草市場事件;美國勞工聯合會成立" },
  { y: 1887, row: 1, what: "《道斯法》" },
  { y: 1887.5, row: 4, what: "《州際商業法》" },
  { y: 1889, row: 3, what: "赫爾之家;〈財富〉" },
  { y: 1890, row: 1, what: "傷膝河;邊疆「關閉」" },
  { y: 1890.5, row: 4, what: "《謝爾曼反托拉斯法》" },
  { y: 1892, row: 4, what: "奧馬哈綱領" },
  { y: 1892.5, row: 2, what: "霍姆斯泰德" },
  { y: 1893, row: 0, what: "1893 年恐慌" },
  { y: 1894, row: 2, what: "普爾曼" },
  { y: 1895, row: 3, what: "亞特蘭大妥協" },
  { y: 1896, row: 3, what: "Plessy v. Ferguson" },
  { y: 1896.5, row: 4, what: "麥金利擊敗布萊恩" },
  { y: 1898, row: 1, what: "夏威夷被併入" },
];
export const ROWS = ['economy', "西部", 'labor', 'society', 'politics'];
export const DEPRESSIONS = [[1873, 1879], [1893, 1897]];

// ---------- what the readouts show (the same functions the figure poses itself with) ----------
export const bisonYear = c => 1800 + 100 * ramp(frac(c / BRUN.run), 0.04, 0.8, 0.95);
export const dawesKeep = c => lerp(1, DAWES_LEFT, (dawesYear(c) - DAWES.y) / (DAWES.y1 - DAWES.y));
export const bessStep = c => { const u = bessU(c); let t = BESS_STEPS[0][1]; for (const [a, s] of BESS_STEPS) if (u >= a) t = s; return t; };
export const tenN = c => Math.round(TEN_PEOPLE * ramp(frac(c / TEN.run), 0.04, 0.6, 0.93));
export const cityStep = c => { const u = frac(c / CITY.run); let t = CITY_STEPS[0][1]; for (const [a, s] of CITY_STEPS) if (u >= a) t = s; return t; };
export const chnDecade = c => Math.min(CHN_DEC.length - 1, Math.floor(frac(c / SRUN.run) * 7));
