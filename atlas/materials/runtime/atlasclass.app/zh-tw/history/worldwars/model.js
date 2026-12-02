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
const MON = ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"];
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
  [1890, "宣告邊疆已關閉(1890 年人口普查)"], [1898, "對西班牙開戰:海外帝國"], [1901, "西奧多·羅斯福:進步時代"],
  [1914, "巴拿馬運河通航"], [1917, "美國參加第一次世界大戰"], [1919, "參議院否決國際聯盟"],
  [1920, "1920 年代:收音機、汽車、移民配額"], [1929, "股市崩盤:經濟大蕭條"], [1933, "新政"],
  [1939, "歐洲開戰;美國保持中立"], [1941, "珍珠港:美國參戰"], [1945, "勝利;聯合國成立"],
];
export const headline = t => ev(HEAD, t)[1];

// ---------- 7.2 the debate over empire (Senate votes on the Treaty of Paris, Senate.gov / history.state.gov) ----------
export const TREATY = { yea: 57, nay: 27, needed: 2 / 3, date: D(1899, 2, 6), price: 20e6 };   // 6 Feb 1899; $20 million to Spain
export const TREATY_NEED = Math.ceil((TREATY.yea + TREATY.nay) * TREATY.needed);         // 56 of the 84 voting
export const DEBATE = { run: 16 };
// the arguments, as the figure's blocks (weights are the figure's, not a measure)
export const PRO = [
  ['markets', "為過剩商品尋找新市場(1890 年代的經濟蕭條)", 1.0],
  ["海權", "馬漢:海軍、加煤站與運河", 1.0],
  ["邊疆封閉", "特納,1893:邊疆已經消失", 0.8],
  ["「教化」使命", "種族理論、社會達爾文主義、傳教士", 0.9],
  ['rivals', "歐洲與日本正瓜分非洲與亞洲", 0.8],
];
export const CON = [
  ['consent', "民族自決:政府須經被治者同意", 1.0],
  ["憲法", "共和國不應統治殖民地", 0.9],
  ['race', "擔心納入非白人民族", 0.8],
  ['tradition', "華盛頓對捲入外國糾紛的告誡", 0.8],
  ['cost', "軍隊、戰爭,以及殖民地勞工的競爭", 0.6],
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
  [D(1898, 2, 15), "緬因號在哈瓦那港爆炸", 'maine', [-82.35, 23.14]],
  [D(1898, 4, 25), "國會宣戰(追溯自 4 月 21 日)", 'war', null],
  [D(1898, 5, 1), "杜威在馬尼拉灣擊毀西班牙艦隊", 'manila', [120.9, 14.55]],
  [D(1898, 6, 20), "美國奪取關島", 'guam', [144.8, 13.45]],
  [D(1898, 7, 1), "聖胡安山與埃爾卡內,在聖地牙哥城外", 'sanjuan', [-75.8, 20.03]],
  [D(1898, 7, 3), "西班牙艦隊在聖地牙哥外海被擊毀", 'santiago', [-76.2, 19.85]],
  [D(1898, 7, 7), "夏威夷以聯合決議案併入美國", 'hawaii', [-157.9, 21.3]],
  [D(1898, 7, 25), "美軍在波多黎各的瓜尼卡登陸", 'pr', [-66.9, 17.97]],
  [D(1898, 8, 12), 'armistice', 'arm', null],
  [D(1898, 8, 13), "馬尼拉陷落", 'manila2', null],
  [D(1898, 12, 10), "簽署《巴黎條約》", 'paris', null],
  [D(1899, 2, 4), "馬尼拉爆發戰鬥:菲美戰爭", 'phwar', null],
  [D(1899, 2, 6), `參議院批准條約,${TREATY.yea}–${TREATY.nay}`, 'ratify', null],
  [D(1901, 3, 23), "阿奎納多被俘", 'agui', null],
  [D(1902, 7, 4), "宣告戰爭結束(南部戰鬥仍持續)", 'over', null],
];
export const event98 = t => ev(EV98, t)[1];
// the war's cost (history.state.gov; Office of the Historian): US deaths in 1898 about 2,400 (fewer than 400 in combat);
// the Philippine–American War: over 4,200 US dead; Filipino dead about 20,000 combatants and 200,000 or more civilians
export const COST98 = { usDead: "約 2,400", combat: "不到 400", phUS: "超過 4,200", phFil: "超過 20,000", phCiv: "多達 200,000" };

// ---------- 7.3 the Panama Canal: New York to San Francisco (nautical miles, period figures, about 1913) ----------
export const CANAL = { horn: 13135, panama: 5262, opened: D(1914, 8, 15), zone: D(1903, 11, 18), cost: 375e6, workers: "約 5,600" };
export const CANAL_SAVE = CANAL.horn - CANAL.panama;

// ---------- 7.4 the Progressives: what passed, and when (NARA, Congress.gov) ----------
export const PROG = { run: 24, from: 1900, to: 1921 };
export const progYear = c => playDate(runU(c, PROG.run, 0.82), PROG.from, PROG.to);
// [year, short name, row: 0 cities & states, 1 national laws, 2 amendments, what it did]
export const REFORMS = [
  [D(1900, 9, 8), "加爾維斯敦", 0, "颶風後的委員會制政府(1901)"],
  [D(1902, 6, 2), "奧勒岡", 0, "創制權與複決權"],
  [D(1903, 5, 1), "威斯康辛", 0, "直接初選:拉福萊特的「威斯康辛理念」"],
  [D(1902, 6, 17), "紐蘭茲", 1, "《紐蘭茲墾殖法》:在西部興建水壩與灌溉工程"],
  [D(1903, 2, 19), "埃爾金斯", 1, "《埃爾金斯法》:禁止鐵路回扣"],
  [D(1906, 6, 29), "赫伯恩", 1, "《赫伯恩法》:州際商務委員會可訂定鐵路運價"],
  [D(1906, 6, 30), "肉品與藥品", 1, "《肉類檢查法》;《純淨食品與藥品法》"],
  [D(1913, 12, 23), "聯邦儲備", 1, "《聯邦儲備法》:12 家地區銀行與一個理事會"],
  [D(1914, 9, 26), 'FTC', 1, "《聯邦貿易委員會法》"],
  [D(1914, 10, 15), "克萊頓", 1, "《克萊頓反托拉斯法》:工會不是托拉斯"],
  [D(1916, 9, 1), 'Keating–Owen', 1, "童工法(被推翻,Hammer v. Dagenhart,1918)"],
  [D(1913, 2, 3), '16th', 2, "聯邦所得稅"],
  [D(1913, 4, 8), '17th', 2, "參議員由選民直接選出"],
  [D(1919, 1, 16), '18th', 2, "禁酒令(1920 年 1 月生效)"],
  [D(1920, 8, 18), '19th', 2, "婦女參政權"],
];
export const AMEND = REFORMS.filter(r => r[2] === 2);
// the election of 1912 (National Archives, popular and electoral vote)
export const E1912 = [["威爾遜(民主黨)", 6296284, 435], ["T. 羅斯福(進步黨)", 4122721, 88], ["塔夫脫(共和黨)", 3486242, 8], ["德布斯(社會黨)", 901551, 0]];
export const E1912_TOTAL = E1912.reduce((a, r) => a + r[1], 0);

// ---------- 7.5 World War I: the fronts, and the AEF crossing ----------
export const WWI = { run: 36, d0: D(1914, 8, 1), d1: D(1918, 11, 20) };
// the date runs quickly through 1914–16 and slowly through 1917–18, when the US is in it
export const wwiDate = c => {
  const u = runU(c, WWI.run, 0.774), w = u < 0.88 ? lin(0.03, 0.8, u) : 1 - smooth(0.88, 0.995, u), k = 0.3, mid = D(1917, 1, 1);
  return w < k ? WWI.d0 + (mid - WWI.d0) * w / k : mid + (WWI.d1 - mid) * (w - k) / (1 - k);
};
export const EV14 = [
  [D(1914, 8, 1), "歐洲開戰;威爾遜宣布中立", null],
  [D(1915, 5, 7), "德國潛艇擊沉盧西塔尼亞號:128 名美國人罹難", [-8.55, 51.4]],
  [D(1916, 5, 4), "《蘇塞克斯保證》:不再不預警擊沉船隻", null],
  [D(1917, 2, 1), "德國恢復無限制潛艇戰", null],
  [D(1917, 3, 1), "齊默爾曼電報公開", null],
  [D(1917, 4, 6), "美國對德宣戰", null],
  [D(1917, 6, 26), "第一批美國遠征軍抵達法國", [-2.2, 47.27]],
  [D(1918, 1, 8), "威爾遜的《十四點和平原則》", null],
  [D(1918, 3, 3), "《布列斯特-立陶夫斯克條約》:俄國退出戰爭", [23.7, 52.1]],
  [D(1918, 3, 21), "德國春季攻勢", null],
  [D(1918, 5, 28), "康提尼:美軍第一次進攻", [2.49, 49.66]],
  [D(1918, 6, 1), "蒂埃里堡與貝洛森林", [3.4, 49.05]],
  [D(1918, 9, 12), 'St-Mihiel', [5.6, 48.92]],
  [D(1918, 9, 26), "默茲-阿爾貢攻勢", [5.05, 49.25]],
  [D(1918, 11, 11), "停戰", null],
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
export const NORTH = [["芝加哥", -87.63, 41.88], ["底特律", -83.05, 42.33], ['New York', -73.95, 40.8], ["費城", -75.16, 39.95], ["克里夫蘭", -81.69, 41.5], ["匹茲堡", -80.0, 40.44]];
// Mexicans crossing to the Southwest (1910–30), in the figure: from the central plateau to Texas and California
export const MEX = { from: [[-101.0, 22.15], [-103.4, 25.55], [-102.3, 21.9], [-100.3, 25.7]], to: [[-98.5, 29.42], [-106.49, 31.76], [-118.24, 34.05], [-112.07, 33.45]] };
export const SOUTH = [[-90.2, 32.3], [-86.8, 32.4], [-84.4, 32.8], [-81.0, 33.6], [-91.2, 30.5], [-88.0, 34.4], [-78.0, 35.5], [-94.5, 31.5]];
export const HOME = [
  ["戰時工業委員會", "伯納德·巴魯克:訂定優先順序、價格與產量"],
  ["糧食管理局", "赫伯特·胡佛:「無肉星期一」、自願配給"],
  ["國家戰時勞工委員會", "八小時工作制、承認工會、不得罷工"],
  ["公共資訊委員會", "喬治·克里爾:海報、電影、四分鐘演講員"],
  ["自由公債", "向民眾借款約 $21.5 billion"],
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
  ['Germany', 67607, 51227], ['Great Britain and Ireland', 77342, 34007 + 28567], ["瑞典", 20042, 9561],
  ["義大利", 42057, 3845], ['Poland', 31146, 5982], ['Russia', 24405, 2248], ["希臘", 3294, 100],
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
  [D(1933, 3, 9), "《緊急銀行法》", 2, "銀行經查穩健後重新開業:銀行假日結束", null],
  [D(1933, 3, 31), 'CCC', 0, "民間資源保育團:約 3 million 名青年,1933–42", null],
  [D(1933, 5, 12), 'FERA', 0, "聯邦緊急救濟署:撥款給各州", null],
  [D(1933, 5, 12), 'AAA', 1, "《農業調整法》:補貼農民減產", D(1936, 1, 6)],
  [D(1933, 5, 18), 'TVA', 1, "田納西河谷管理局:水壩、電力、防洪", null],
  [D(1933, 6, 16), 'NRA', 1, "國家復興總署(NIRA):訂定產業的價格、工資與工時準則", D(1935, 5, 27)],
  [D(1933, 6, 17), 'PWA', 1, "公共工程署(NIRA):水壩、橋梁、學校", null],
  [D(1933, 6, 16), 'FDIC', 2, "《格拉斯-斯蒂格爾法》:存款受保險(起初最高 $2,500)", null],
  [D(1933, 11, 9), 'CWA', 0, "民政工程署:冬季提供 4 million 個工作", null],
  [D(1934, 6, 6), 'SEC', 2, "證券交易委員會:監管股票市場", null],
  [D(1934, 6, 27), 'FHA', 1, "聯邦住宅管理局:為抵押貸款提供保險", null],
  [D(1935, 5, 6), 'WPA', 0, "工程進度管理署:8.5 million 人,1935–43", null],
  [D(1935, 7, 5), "《華格納法》", 2, "組織工會的權利;全國勞工關係委員會", null],
  [D(1935, 8, 14), "社會安全", 2, "老年年金、失業保險、對撫養兒童家庭的補助", null],
  [D(1938, 6, 25), "公平勞動標準", 2, "最低工資(25¢)、每週 40 小時、禁止童工", null],
];
export const COURT = { plan: D(1937, 2, 5), max: 15, add: 6, killed: D(1937, 7, 22) };   // the court-packing plan: a new justice for each over 70½, up to 15; the Senate sent it back to committee, 22 July 1937
export const WPA_N = 8.5e6, CCC_N = 3e6;

// ---------- 7.11 interwar foreign policy: from the Neutrality Acts to Lend-Lease ----------
export const LEND = { run: 32, from: D(1935, 1, 1), to: D(1941, 12, 12) };
export const lendDate = c => playDate(runU(c, LEND.run, uFor(LEND.from, LEND.to, D(1941, 9, 20))), LEND.from, LEND.to);
export const LAWS = [
  [D(1935, 1, 1), "不得向交戰國出售武器(1935 年《中立法》,自 8 月起)"],
  [D(1935, 8, 31), "《中立法》:不得向交戰國出售武器"],
  [D(1936, 2, 29), "1936 年《中立法》:不得貸款給交戰國"],
  [D(1937, 5, 1), "1937 年《中立法》:武器以外的貨物採現購自運"],
  [D(1939, 11, 4), "1939 年《中立法》:可出售武器,採現購自運"],
  [D(1940, 9, 2), "驅逐艦換基地:50 艘舊驅逐艦給英國"],
  [D(1941, 3, 11), "租借法案:武器可借出、租出或贈與"],
  [D(1941, 8, 14), "《大西洋憲章》"],
  [D(1941, 9, 4), "格里爾號事件:「見敵即射」;美艦護航至冰島"],
  [D(1941, 12, 7), "珍珠港"],
  [D(1941, 12, 11), "德國與義大利對美國宣戰"],
];
export const law = t => ev(LAWS, t)[1];
export const LL = { total: 50.1e9, uk: 31.4e9, ussr: 11.3e9, destroyers: 50 };   // Office of the Historian: about $50 billion in all; Britain ~$31 billion, the USSR ~$11 billion
export const PEARL = { dead: 2403, senate: [82, 0], house: [388, 1] };   // NPS; Congress, 8 December 1941 (Jeannette Rankin the one vote against)
export const NAVAL = { ratio: [5, 5, 3, 1.75, 1.75], who: ['US', "英國", "日本", 'France', "義大利"], year: 1922 };   // Washington Naval Conference, Five-Power Treaty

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
export const CAMPS = [["曼薩納", -118.15, 36.73], ["圖爾湖", -121.48, 41.9], ["波斯頓", -114.4, 33.99], ["希拉河", -111.9, 33.08], ["托帕茲", -112.83, 39.42],
  ["米尼多卡", -114.24, 42.68], ["心山", -108.96, 44.67], ["格拉納達", -102.32, 38.05], ["羅爾", -91.3, 33.77], ["傑羅姆", -91.47, 33.4]];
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
  [D(1939, 9, 1), "德國入侵波蘭", 'eu', [19.0, 52.2]],
  [D(1940, 6, 22), "法國淪陷", 'eu', [2.35, 48.86]],
  [D(1941, 6, 22), "德國入侵蘇聯", 'eu', null],
  [D(1941, 12, 7), "珍珠港", 'pac', [-157.95, 21.36]],
  [D(1942, 4, 9), "巴丹淪陷", 'pac', [120.5, 14.6]],
  [D(1942, 6, 4), "中途島:四艘日本航空母艦被擊沉", 'pac', [-177.37, 28.2]],
  [D(1942, 8, 7), "瓜達卡納爾", 'pac', [160.0, -9.5]],
  [D(1942, 11, 8), "火炬行動:北非", 'eu', [-7.6, 33.6]],
  [D(1943, 2, 2), "史達林格勒:德軍第六集團軍投降", 'eu', [44.5, 48.7]],
  [D(1943, 7, 10), "西西里", 'eu', [14.2, 37.4]],
  [D(1943, 11, 20), "塔拉瓦:中太平洋", 'pac', [172.98, 1.42]],
  [D(1944, 6, 6), "D 日:諾曼第", 'eu', [-0.6, 49.35]],
  [D(1944, 6, 15), "塞班島:馬里亞納群島", 'pac', [145.75, 15.18]],
  [D(1944, 10, 23), "雷伊泰灣", 'pac', [125.5, 11.0]],
  [D(1944, 12, 16), "突出部之役", 'eu', [5.9, 50.2]],
  [D(1945, 2, 19), "硫磺島", 'pac', [141.3, 24.78]],
  [D(1945, 4, 1), "沖繩", 'pac', [127.8, 26.3]],
  [D(1945, 5, 8), "歐戰勝利日:德國投降", 'eu', [13.4, 52.52]],
  [D(1945, 8, 6), "廣島;8 月 9 日長崎", 'pac', [132.45, 34.4]],
  [D(1945, 9, 2), "日本簽署投降書", 'pac', [139.7, 35.4]],
];
export const event39 = t => ev(EV39, t)[1];
// estimates of the dead at Hiroshima and Nagasaki by the end of 1945 vary widely
export const ABOMB = { hiro: '70,000–140,000', naga: '40,000–74,000' };
export const WW2_DEAD = "70–85 million";   // world, soldiers and civilians: estimates vary
export const HOLO = 6e6;                    // Jews murdered in the Holocaust (USHMM)

// ---------- 7.14 postwar diplomacy ----------
export const POST = { run: 18 };
export const postU = c => runU(c, POST.run, 0.8);
export const CONF = [
  ["《大西洋憲章》", D(1941, 8, 14), "羅斯福與邱吉爾:民族自決、開放貿易、不求領土擴張"],
  ["德黑蘭", D(1943, 11, 28), "三巨頭同意在法國開闢第二戰場"],
  ["布雷頓森林", D(1944, 7, 1), "國際貨幣基金組織與世界銀行;以美元為中心"],
  ["敦巴頓橡樹園", D(1944, 8, 21), "聯合國的籌建計畫"],
  ["雅爾達", D(1945, 2, 4), "德國分區占領;承諾東歐舉行自由選舉;蘇聯對日作戰"],
  ["舊金山", D(1945, 4, 25), "《聯合國憲章》,6 月 26 日由 50 國簽署"],
  ["波茨坦", D(1945, 7, 17), "杜魯門、史達林、艾德禮:德國被占領;要求日本投降"],
];
export const UN = { charter: D(1945, 6, 26), founding: 51, signed: 50, force: D(1945, 10, 24), senate: [89, 2], approved: D(1945, 7, 28), council: 11, permanent: ['US', 'USSR', 'UK', 'France', 'China'] };

// ---------- 7.15 the period at a glance ----------
const FACTS_V = [49, 35];   // Senate, 19 March 1920 (FACTS.versailles1920)
export const TL = { run: 30, from: 1890, to: 1946 };
export const tlYear = c => playDate(runU(c, TL.run, 0.85), TL.from, TL.to);
export const ERAS = [   // [from, to, name, row]
  [1898.3, 1898.62, "對西班牙之戰", 0], [1899.1, 1902.5, "菲律賓戰爭", 0], [1917.26, 1918.86, "第一次世界大戰(美國)", 0], [1941.93, 1945.67, "第二次世界大戰(美國)", 0],
  [1901.7, 1917.3, "進步時代", 1], [1933.2, 1939.0, "新政", 1],
  [1893.3, 1897.5, "1890 年代的經濟蕭條", 2], [1920, 1929.8, "1920 年代的繁榮", 2], [1929.8, 1941.0, "經濟大蕭條", 2],
];
// inaugurations (4 March, until 1937's 20 January) and successions on a death (McKinley, Harding, F. Roosevelt)
export const PRES = [[D(1889, 3, 4), "B. 哈里森"], [D(1893, 3, 4), "克里夫蘭"], [D(1897, 3, 4), 'McKinley'], [D(1901, 9, 14), 'T. Roosevelt'], [D(1909, 3, 4), "塔夫脫"], [D(1913, 3, 4), "威爾遜"],
  [D(1921, 3, 4), "哈定"], [D(1923, 8, 2), "柯立芝"], [D(1929, 3, 4), "胡佛"], [D(1933, 3, 4), "F. 羅斯福"], [D(1945, 4, 12), "杜魯門"]];
// the argument over the nation's role in the world, three times in the Senate: the Treaty of Paris, Versailles, the UN Charter
export const ROLE = [[TREATY.date, "1899:帝國", `《巴黎條約》獲批准,${TREATY.yea}–${TREATY.nay}`], [D(1920, 3, 19), "1920:沒有國際聯盟", `《凡爾賽條約》未獲通過,${FACTS_V[0]}–${FACTS_V[1]}`], [UN.approved, "1945:聯合國", `《聯合國憲章》獲通過,${UN.senate.join('–')}`]];
export const president = y => ev(PRES, y)[1];

// ---------- other figures the text quotes ----------
export const FACTS = {
  maine: "超過 250",             // NHHC: 266 of 355 aboard died, most at once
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
  klan: "2 to 5 million",             // estimates of 1920s membership vary
  scopesFine: 100,
  sovietDead: "超過 20 million", // estimates of Soviet war deaths range from about 20 to 27 million
  laws100: 15,                        // major laws of the Hundred Days
};
