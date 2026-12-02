// The Practice of Freedom, 1865–1940s (AP African American Studies, Unit 3): every date, number and name the pages,
// plates, readouts and questions use, and the clock of each scene. Pure functions; every loop closes on its scene's run
// (30 s). Sources are noted line by line; made-up numbers (the sharecropper's year) are labelled hypothetical.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const RUN = 30;
export const U = c => frac(c / RUN);
export const yearAt = (c, from, to, a, b) => from + (to - from) * arc(U(c), a, b);

export const UNIT = { from: 1865, to: 1940, weight: '20–25%' };   // CED Unit 3 (Effective Fall 2024): 20–25% of the exam

// ---------- 3.1 the Reconstruction Amendments (National Archives; the dates of ratification) ----------
// text: https://www.archives.gov/founding-docs/amendments-11-27
export const AMEND = [
  { key: 'xiii', n: 'XIII', y: 1865, short: "废除奴隶制", text: "Neither slavery nor involuntary servitude, except as a punishment for crime whereof the party shall have been duly convicted, shall exist within the United States, or any place subject to their jurisdiction." },
  { key: 'xiv', n: 'XIV', y: 1868, short: "出生公民权,平等保护", text: "All persons born or naturalized in the United States, and subject to the jurisdiction thereof, are citizens of the United States and of the State wherein they reside." },
  { key: 'xv', n: 'XV', y: 1870, short: "不得因种族剥夺选举权", text: "The right of citizens of the United States to vote shall not be denied or abridged by the United States or by any State on account of race, color, or previous condition of servitude." },
];
// Black members of Congress (US House, History, Art & Archives, "Black Americans in Congress"): terms in office.
// The five of the CED's engraved portrait, and the last before the long gap and the first after it.
export const LAWMAKERS = [
  { key: 'revels', name: "海勒姆·R·雷维尔斯", st: "密西西比", house: "参议院", a: 1870.15, b: 1871.17, note: "国会中第一位非裔美国人" },
  { key: 'rainey', name: "约瑟夫·H·雷尼", st: "南卡罗来纳", house: "众议院", a: 1870.95, b: 1879.17, note: "众议院中的第一位;出生时是奴隶" },
  { key: 'rapier', name: "詹姆斯·T·拉皮尔", st: "阿拉巴马", house: "众议院", a: 1873.17, b: 1875.17, note: "创办了亚拉巴马州第一家黑人经营的报纸" },
  { key: 'lynch', name: "约翰·R·林奇", st: "密西西比", house: "众议院", a: 1873.17, b: 1877.17, a2: 1882.33, b2: 1883.17, note: "密西西比州众议院第一位黑人议长" },
  { key: 'bruce', name: "布兰奇·K·布鲁斯", st: "密西西比", house: "参议院", a: 1875.17, b: 1881.17, note: "第一位当选完整参议员任期的人;出生时是奴隶" },
  { key: 'white', name: "乔治·H·怀特", st: "北卡罗来纳", house: "众议院", a: 1897.17, b: 1901.17, note: "直到 1929 年之前的最后一位黑人议员" },
  { key: 'depriest', name: "奥斯卡·德普里斯特", st: "伊利诺伊州", house: "众议院", a: 1929.17, b: 1935.0, note: "第一位从北方当选的议员" },
];
// source: https://history.house.gov/Exhibitions-and-Publications/BAIC/Historical-Essays/Exile-Migration-Struggle/Exile/ (22 members 1870–1901, none 1901–1929)
export const CONGRESS = { n1870_1901: 22, gap: [1901, 1929], officeholders: 2000 };   // 22 Black members 1870–1901 (House History); "nearly 2,000" officeholders in Reconstruction (CED EK 3.1.B.2)
export const AM = { from: 1863, to: 1931 };
export const amYear = c => yearAt(c, AM.from, AM.to, 0.04, 0.82);
export const amNow = y => { let a = null; for (const v of AMEND) if (v.y <= y) a = v; return a; };
export const sitting = y => LAWMAKERS.filter(l => (y >= l.a && y < l.b) || (l.a2 && y >= l.a2 && y < l.b2));

// ---------- 3.2–3.3 families, land and labor ----------
// Freedmen's Bureau: act of 3 March 1865, closed 1872 (CED EK 3.2.A.1). Special Field Orders No. 15: 16 January 1865,
// about 400,000 acres in 40-acre plots (CED EK 3.3.B.1); about 40,000 freedpeople settled before President Johnson
// ordered the land restored to its former owners in 1865 (Foner, Reconstruction, 1988, ch. 4).
export const BUREAU = { act: 1865, closed: 1872 };
// source: https://www.georgiaencyclopedia.org/articles/history-archaeology/shermans-field-order-no-15/ (about 40,000 settled)
export const SHERMAN = { y: 1865, acres: 400000, plot: 40, settled: 40000 };
export const BLACKCODES = [1865, 1866];
// one sharecropper's year, hypothetical but typical in kind: 8 bales of cotton at $40 a bale (500 lb at 8 cents); half the
// crop to the landowner; the furnishing merchant's bill for food, seed and tools on credit, with interest
export const CROP = { bales: 8, price: 40, share: 0.5, bill: 180 };
export const cropValue = CROP.bales * CROP.price;               // $320
export const cropperGets = cropValue * (1 - CROP.share);         // $160
export const carried = CROP.bill - cropperGets;                  // $20 still owed, carried into next year
// the cycle's four stations, in order round the ring
export const CYCLE = [
  { key: 'land', name: "地主的土地", text: "租来的土地、一间小屋和一头骡子" },
  { key: 'store', name: "商人的商店", text: "赊账的食物、种子和工具(作物留置权)" },
  { key: 'field', name: "棉花收成", text: "由这家人播种、锄草、采摘" },
  { key: 'settle', name: "结账日", text: "一半收成归地主;其余抵账" },
];
export const cycleU = c => frac(c / (RUN / 3));                 // three years round the ring a run
// settling days passed this run: the bale reaches the account book about 0.3 of the way through each year (a third of the run)
export const settled = c => { const u = U(c); return u >= 0.95 ? 0 : [0, 1, 2].filter(k => u >= k / 3 + 0.3).length; };
export const debtNow = c => carried * settled(c);                // $20, $40, $60: the debt grows a year at a time

// ---------- 3.4–3.6 the nadir ----------
// Louisiana's registered Black voters before and after its 1898 constitution (literacy and property tests, the poll tax,
// the grandfather clause): C. Vann Woodward, The Strange Career of Jim Crow (1955), ch. 3, from the state's reports
// source: https://64parishes.org/entry/louisiana-constitution-of-1898 (5,320 by 1900); https://chnm.gmu.edu/laurelgrove/items/show/86.html (130,334 in 1896, 1,342 in 1904)
export const LA_VOTERS = [[1896, 130334], [1900, 5320], [1904, 1342]];
export const LA_CONST = 1898;
export const laFall = 1 - LA_VOTERS[2][1] / LA_VOTERS[0][1];     // 99%
export const PLESSY = { y: 1896, brown: 1954 };
export const COMPROMISE = 1877;
// Tuskegee Institute's count of lynchings, 1882–1968 (as tabulated by the NAACP and the Tuskegee archives)
// source: https://archive.tuskegee.edu/repository/wp-content/uploads/2020/11/Lynchings-Stats-Year-Dates-Causes.pdf
export const LYNCH = { from: 1882, to: 1968, all: 4743, black: 3446 };
// the Red Summer (CED EK 3.6.A.2: "more than 30" riots); Chicago, 27 July – 3 August 1919: 38 killed, 23 Black and 15 white
// (Chicago Commission on Race Relations, The Negro in Chicago, 1922); Tulsa, 31 May – 1 June 1921: more than 1,250
// homes and businesses destroyed in Greenwood (CED EK 3.6.A.3)
// source: https://en.wikipedia.org/wiki/Chicago_race_riot_of_1919 (38 dead: 23 Black, 15 white)
export const RED = { y: 1919, riots: 30, chicago: { dead: 38, black: 23, white: 15 } };
export const TULSA = { y: 1921, homes: 1250 };
export const NADIR = { run: RUN };
export const barU = (c, i) => smooth(0.06 + 0.16 * i, 0.2 + 0.16 * i, U(c)) * (1 - smooth(0.92, 0.99, U(c)));
export const shown = c => LA_VOTERS.map(([y, n], i) => [y, Math.round(n * barU(c, i))]);
export const trainU = c => frac(c / (RUN / 2));                 // the coach runs past twice a run

// ---------- 3.7–3.8 the color line, double consciousness, uplift ----------
export const SOULS = 1903, MASK = 1895, ATLANTA = 1895, COOPER = 1892, NACW = 1896, LIFT = 1900, BURROUGHS = 1909, NIAGARA = 1905;
// the two strategies of the turn of the century, as the CED frames them (EK 3.8.A.2)
export const UPLIFT = [
  { key: 'washington', who: "布克·T·华盛顿", where: "塔斯基吉学院", how: "先搞工业教育和经济自助;政治权利以后再说", y: 1895 },
  { key: 'dubois', who: "W.E.B. 杜波依斯", where: "亚特兰大大学", how: "文科教育,以及现在就争取民权和政治权利", y: 1903 },
];
export const colorU = c => U(c);
export const sideNow = c => UPLIFT[Math.floor(2 * U(c)) % 2];

// ---------- 3.9–3.10 organizations and institutions: each founding as a building on a strip ----------
// kind: church, school, press, money, club. Dates: CED (AME 1816, Wilberforce 1856, Cheyney 1837, Second Morrill Act
// 1890, Citizens Savings 1904, Urban League 1910, Freedom's Journal 1827, Defender 1905, Courier 1907); the colleges'
// own histories (Fisk 1866, Howard 1867, Hampton 1868, Tuskegee 1881, Spelman 1881); NAACP 1909; Alpha Phi Alpha
// (Cornell, 4 December 1906) and Alpha Kappa Alpha (Howard, 1908), the first Black fraternity and sorority; Madam
// C.J. Walker's business from 1906 (CED source dates).
export const INST = [
  { y: 1816, name: "非洲卫理圣公会", short: "AME 教会", kind: 'church' },
  { y: 1827, name: "Freedom’s Journal,第一份非裔美国人报纸", short: "Freedom’s Journal", kind: 'press' },
  { y: 1837, name: "有色人种青年学院(切尼),第一所 HBCU", short: "切尼", kind: 'school' },
  { y: 1856, name: "威尔伯福斯大学,第一所由非裔美国人拥有和管理的大学", short: "威尔伯福斯", kind: 'school' },
  { y: 1866, name: "费斯克大学(庆典歌手自 1871 年起巡演)", short: "费斯克", kind: 'school' },
  { y: 1867, name: "霍华德大学,以自由民局负责人命名", short: "霍华德", kind: 'school' },
  { y: 1881, name: "塔斯基吉学院,布克·T·华盛顿任校长", short: "塔斯基吉", kind: 'school' },
  { y: 1890, name: "第二个《莫里尔法案》:随后有 18 所赠地 HBCU", short: "莫里尔法案", kind: 'school' },
  { y: 1896, name: "全国有色妇女协会", short: 'NACW', kind: 'club' },
  { y: 1904, name: "一分钱储蓄银行(Citizens Savings),纳什维尔", short: "Citizens Savings", kind: 'money' },
  { y: 1905, name: "《芝加哥卫报》", short: "卫报", kind: 'press' },
  { y: 1906, name: "Alpha Phi Alpha(康奈尔大学);C.J. 沃克夫人的企业", short: "Alpha Phi Alpha", kind: 'club' },
  { y: 1909, name: "全国有色人种协进会", short: 'NAACP', kind: 'club' },
  { y: 1910, name: "全国城市联盟", short: "城市联盟", kind: 'club' },
];
export const MORRILL = { y: 1890, hbcus: 18 };
export const HBCU_SHARE = { colleges: 0.03, congress: 0.40, judges: 0.80 };   // CED source note to 3.10
export const IN = { from: 1810, to: 1915 };
export const inYear = c => yearAt(c, IN.from, IN.to, 0.03, 0.84);
export const instNow = y => { let e = null; for (const v of INST) if (v.y <= y) e = v; return e; };

// ---------- 3.11–3.14 the New Negro and the Harlem Renaissance: four forms, lit in turn ----------
export const FORMS = [
  { key: 'words', name: "文学", who: "洛克、休斯、卡伦、班尼特、麦凯、赫斯顿", y: 1925, what: "《新黑人》(1925)" },
  { key: 'photo', name: "摄影", who: "詹姆斯·范德泽", y: 1924, what: "哈莱姆肖像" },
  { key: 'music', name: 'music', who: "玛米·史密斯、贝西·史密斯、艾灵顿公爵、路易斯·阿姆斯特朗", y: 1920, what: "布鲁斯和爵士唱片" },
  { key: 'stage', name: "舞台与电影", who: "埃塞尔·沃特斯、凯瑟琳·邓纳姆", y: 1940, what: "《Cabin in the Sky》" },
];
export const formU = (c, i) => { const u = U(c), s = 0.04 + 0.22 * i; return smooth(s, s + 0.06, u) * (1 - smooth(s + 0.2, s + 0.24, u)); };
export const formNow = c => FORMS[Math.min(3, Math.floor(clamp01((U(c) - 0.04) / 0.22)))];
export const HARLEM = { locke: 1925, racial: 1926, rivers: 1921, cullen: 1925, bennett: 1922, mckay: 1919, crazy: 1920, ellington: 1927, cabin: 1940, cabinFilm: 1943, waters: 1939 };
export const spinP = 1.875;                                     // s per turn of the record: 16 a run

// ---------- 3.15 Black history education: the shelf fills as the year runs ----------
// African Free School (New York, 1787); Du Bois, The Philadelphia Negro (1899); Woodson's Association for the Study of
// Negro Life and History (9 September 1915) and Journal of Negro History (1916); Negro History Week (February 1926, the
// week of Lincoln's and Douglass's birthdays); Schomburg's collection bought for the New York Public Library (1926);
// The Mis-Education of the Negro (1933); Black History Month recognized nationally (1976).
export const SHELF = [
  { y: 1787, name: "非洲自由学校,纽约", short: "非洲自由学校" },
  { y: 1899, name: "杜波依斯,《The Philadelphia Negro》", short: "Philadelphia Negro" },
  { y: 1915, name: "伍德森创办黑人生活与历史研究协会", short: 'ASNLH' },
  { y: 1916, name: "《Journal of Negro History》", short: "期刊" },
  { y: 1925, name: "朔姆堡,“The Negro Digs Up His Past”", short: "朔姆堡的文章" },
  { y: 1926, name: "黑人历史周;朔姆堡的藏品进入纽约公共图书馆", short: "历史周" },
  { y: 1933, name: "伍德森,《The Mis-Education of the Negro》", short: 'Mis-Education' },
  { y: 1935, name: "赫斯顿,《Mules and Men》", short: "Mules and Men" },
  { y: 1976, name: "黑人历史月获全国承认", short: "黑人历史月" },
];
export const SH = { from: 1780, to: 1980, books: 48 };
export const shYear = c => yearAt(c, SH.from, SH.to, 0.03, 0.84);
export const shelfNow = y => { let e = null; for (const v of SHELF) if (v.y <= y) e = v; return e; };

// ---------- 3.16–3.17 the Great Migration ----------
// Share of all Black Americans living in the South, by census (Census Bureau, Gibson and Jung, Working Paper 56, 2002)
// source (cross-check, same values rounded): https://eh.net/encyclopedia/african-americans-in-the-twentieth-century/ table 3
export const SOUTH_SHARE = [[1900, 89.7], [1910, 89.0], [1920, 85.2], [1930, 78.7], [1940, 77.0], [1950, 68.0], [1960, 60.0], [1970, 53.0]];
// Black population of four northern cities (Census Bureau, Gibson and Jung, Working Paper 76, 2005)
// source: 1910 and 1930 censuses, Black population of New York, Chicago, Philadelphia, Detroit (Gibson and Jung, WP 76: https://www.census.gov/library/working-papers/2005/demo/POP-twps0076.html)
export const CITIES = [
  { name: "纽约", lon: -73.95, lat: 40.8, p1910: 91709, p1930: 327706 },
  { name: "芝加哥", lon: -87.63, lat: 41.88, p1910: 44103, p1930: 233903 },
  { name: 'Philadelphia', lon: -75.16, lat: 39.95, p1910: 84459, p1930: 219599 },
  { name: "底特律", lon: -83.05, lat: 42.33, p1910: 5741, p1930: 120066 },
];
export const OTHER_CITIES = [["匹兹堡", -80.0, 40.44], ["克利夫兰", -81.69, 41.5], ["洛杉矶", -118.24, 34.05]];
export const MIG = { total: 6e6, from: 1910, to: 1970, first: [1910, 1940] };   // CED EK 3.16.A.1: six million, 1910s–1970s
// origins in the rural South: the cotton states
export const SOUTHPTS = [[-90.2, 32.3], [-86.8, 32.4], [-84.4, 32.8], [-81.0, 33.6], [-91.2, 30.9], [-88.6, 34.3], [-78.0, 35.5], [-94.3, 32.0], [-90.5, 34.8]];
// Afro-Caribbean migration: more than 140,000 arrived 1899–1937, most to New York and Florida (CED EK 3.17.B.1)
export const CARIB = { n: 140000, from: 1899, to: 1937, origins: [["牙买加", -77.3, 18.1], ["巴巴多斯", -59.55, 13.15], ["特立尼达", -61.3, 10.5], ["古巴", -79.5, 22.0], ["波多黎各", -66.5, 18.25]], dests: [["纽约", -73.95, 40.8], ["迈阿密", -80.2, 25.8]] };
export const MG = { from: 1900, to: 1970 };
export const mgYear = c => yearAt(c, MG.from, MG.to, 0.04, 0.84);
export const southShare = y => {   // linear between censuses
  const S = SOUTH_SHARE; if (y <= S[0][0]) return S[0][1]; if (y >= S[S.length - 1][0]) return S[S.length - 1][1];
  for (let i = 1; i < S.length; i++) if (y <= S[i][0]) { const [a, p] = S[i - 1], [b, q] = S[i]; return p + (q - p) * (y - a) / (b - a); }
};
export const cityPop = (city, y) => { const k = clamp01((y - 1910) / 20); return city.p1910 * (city.p1930 / city.p1910) ** k; };   // log-linear, 1910–1930 only
export const WALK = 10;                                          // s per migrant's trip: three a run

// ---------- 3.18 the UNIA ----------
// founded in Kingston, Jamaica, 1914; Garvey in New York from 1916; Negro World from 1918; the Black Star Line, 1919;
// the first international convention and the Declaration of Rights of the Negro Peoples of the World, August 1920; the
// second convention, 1921; convicted of mail fraud 1923, imprisoned 1925, deported 1927 (Marcus Garvey and UNIA Papers
// Project, UCLA; Britannica). Negro World circulated in over 40 countries (CED source note).
export const UNIA = { founded: 1914, ny: 1916, negroWorld: 1918, blackStar: 1919, convention: 1920, second: 1921, convicted: 1923, prison: 1925, deported: 1927, countries: 40 };
// divisions abroad, pins on the map (UNIA Papers Project: divisions in each of these)
export const DIVISIONS = [
  ["纽约", -73.95, 40.8], ["金斯敦", -76.8, 18.0], ["哈瓦那", -82.36, 23.13], ["科隆", -79.9, 9.36], ["利蒙港", -83.03, 9.99],
  ["西班牙港", -61.5, 10.66], ["蒙特利尔", -73.57, 45.5], ["拉古什", 3.39, 6.45], ["阿克拉", -0.2, 5.6], ["弗里敦", -13.23, 8.48],
  ["蒙罗维亚", -10.8, 6.3], ["开普敦", 18.42, -33.92], ["伦敦", -0.13, 51.5],
];
// the Black Star Line's real voyages ran New York to the Caribbean and Central America; Liberia was planned, never reached
export const STARLINE = [[-74.0, 40.6], [-72, 33], [-74.5, 24.5], [-76.8, 17.95], [-79.9, 9.4]];
export const LIBERIA_PLAN = [[-74.0, 40.6], [-55, 33], [-30, 20], [-15, 10], [-10.8, 6.3]];
export const shipU = c => frac(c / (RUN / 2));                  // two voyages a run
export const unU = c => arc(U(c), 0.04, 0.6);                    // the divisions rise, hold, sink
