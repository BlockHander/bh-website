// Globalization, c. 1900–present: every date, number and name the pages, plates, readouts and questions use, and the
// clock of each scene. Pure functions; every loop closes on its scene's run. Sources are noted series by series; the
// present is dated (most series end in 2023 or 2024), and where estimates differ the pages say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
// a series [[year, value], …] read at any year, straight between its points and held at its ends
export const at = (S, y) => {
  if (y <= S[0][0]) return S[0][1];
  for (let i = 1; i < S.length; i++) if (y <= S[i][0]) { const [a, va] = S[i - 1], [b, vb] = S[i]; return va + (vb - va) * (y - a) / (b - a); }
  return S[S.length - 1][1];
};
export const val = (S, y) => S.find(r => r[0] === y)[1];
export const NOW = 2024;          // the last year most series reach; statements about the present are "as of" it
export const PERIOD = { from: 1900, to: NOW };
// every scene's year: from → to over 0.04–0.8 of its run, held, and back to `from` over the run's last tenth
export const RUN = 30;
export const yearOf = (c, from, to) => from + (to - from) * arc(frac(c / RUN));

// ---------- the period's events (Britannica, the institutions' own histories; the day where it matters) ----------
// kind: tech (technology and the economy), inst (institutions and rights), ill (disease and the environment), war,
// resist (resistance). tl: on the 9.9 timeline.
export const EVENTS = [
  { y: 1901, kind: 'tech', short: "马可尼", tl: 1, text: "古列尔莫·马可尼收到跨越大西洋的无线电信号（12月12日）" },
  { y: 1914, kind: 'war', short: "第一次世界大战", text: "第一次世界大战爆发（至1918年）" },
  { y: 1918, kind: 'ill', short: 'influenza', tl: 1, text: "1918—1920年流感大流行开始" },
  { y: 1919, kind: 'tech', short: "阿尔科克和布朗", text: "阿尔科克和布朗不着陆飞越大西洋（6月14—15日）" },
  { y: 1928, kind: 'ill', short: 'penicillin', tl: 1, text: "亚历山大·弗莱明发现青霉素" },
  { y: 1929, kind: 'tech', short: "大萧条", tl: 1, text: "华尔街股市崩盘；大萧条" },
  { y: 1944, kind: 'inst', short: "布雷顿森林", tl: 1, text: "布雷顿森林会议规划国际货币基金组织和世界银行" },
  { y: 1945, kind: 'inst', short: "联合国", tl: 1, text: "联合国成立（10月24日）" },
  { y: 1947, kind: 'inst', short: 'GATT', text: "《关税及贸易总协定》（GATT）签署" },
  { y: 1948, kind: 'inst', short: "人权", tl: 1, text: "联合国通过《世界人权宣言》（12月10日）；世界卫生组织成立" },
  { y: 1955, kind: 'ill', short: "脊髓灰质炎疫苗", tl: 1, text: "乔纳斯·索尔克的脊髓灰质炎疫苗在美国获准使用" },
  { y: 1956, kind: 'tech', short: "集装箱船", text: "马尔科姆·麦克莱恩的“理想X号”运送了第一批集装箱，从纽瓦克到休斯敦" },
  { y: 1957, kind: 'inst', short: "《罗马条约》", text: "《罗马条约》建立欧洲经济共同体" },
  { y: 1958, kind: 'tech', short: 'jets', text: "喷气式客机开始定期飞越大西洋" },
  { y: 1962, kind: 'ill', short: "《寂静的春天》", tl: 1, text: "蕾切尔·卡森出版《寂静的春天》" },
  { y: 1966, kind: 'tech', short: "IR8水稻", text: "国际水稻研究所推出高产水稻IR8" },
  { y: 1967, kind: 'inst', short: 'ASEAN', text: "东盟成立" },
  { y: 1970, kind: 'resist', short: "地球日", tl: 1, text: "第一个地球日（4月22日）；诺曼·博洛格获诺贝尔和平奖" },
  { y: 1971, kind: 'resist', short: "绿色和平", text: "绿色和平组织从温哥华启航，抗议核试验；无国界医生组织成立" },
  { y: 1973, kind: 'resist', short: "抱树运动", text: "抱树运动在印度喜马拉雅山麓兴起" },
  { y: 1977, kind: 'resist', short: "绿带", text: "旺加里·马塔伊在肯尼亚创立绿带运动" },
  { y: 1978, kind: 'tech', short: "邓小平的改革", tl: 1, text: "邓小平开启中国的“改革开放”" },
  { y: 1979, kind: 'tech', short: "撒切尔", text: "玛格丽特·撒切尔出任英国首相" },
  { y: 1980, kind: 'ill', short: "天花绝迹", tl: 1, text: "世界卫生大会宣布天花已被消灭（5月8日）" },
  { y: 1981, kind: 'ill', short: 'AIDS', tl: 1, text: "首批艾滋病病例被报告（6月）；罗纳德·里根出任美国总统" },
  { y: 1986, kind: 'ill', short: "切尔诺贝利", text: "切尔诺贝利核事故（4月26日）" },
  { y: 1987, kind: 'inst', short: "《蒙特利尔议定书》", tl: 1, text: "保护臭氧层的《蒙特利尔议定书》签署" },
  { y: 1991, kind: 'tech', short: "万维网", tl: 1, text: "万维网向公众开放；苏联解体（12月）" },
  { y: 1992, kind: 'ill', short: "里约", text: "里约热内卢地球峰会" },
  { y: 1993, kind: 'inst', short: "欧洲联盟", text: "《马斯特里赫特条约》创立欧洲联盟" },
  { y: 1994, kind: 'resist', short: "北美自贸协定，萨帕塔民族解放军", tl: 1, text: "《北美自由贸易协定》生效，萨帕塔民族解放军在恰帕斯起事（1月1日）；南非首次全民族选举（4月）" },
  { y: 1995, kind: 'inst', short: 'WTO', tl: 1, text: "世界贸易组织取代关贸总协定（1月1日）" },
  { y: 1997, kind: 'ill', short: "京都", text: "关于温室气体的《京都议定书》" },
  { y: 1999, kind: 'resist', short: "西雅图", tl: 1, text: "抗议活动使世贸组织西雅图会议无法开幕（11月30日）" },
  { y: 2001, kind: 'tech', short: "中国入世", tl: 1, text: "中国加入世界贸易组织（12月11日）" },
  { y: 2008, kind: 'tech', short: "2008年金融危机", tl: 1, text: "全球金融危机" },
  { y: 2011, kind: 'resist', short: "占领运动", text: "占领华尔街" },
  { y: 2015, kind: 'ill', short: "《巴黎协定》", tl: 1, text: "关于气候变化的《巴黎协定》（12月）" },
  { y: 2016, kind: 'resist', short: "脱欧公投", text: "英国投票决定退出欧洲联盟（6月23日）" },
  { y: 2020, kind: 'ill', short: 'COVID-19', tl: 1, text: "世界卫生组织宣布COVID-19为大流行病（3月11日）" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const ev = s => EVENTS.find(e => e.short === s).y;

// ---------- the cover: a world joined up ----------
// world population, billions: Our World in Data (HYDE, Gapminder and the UN's World Population Prospects 2024)
export const POP = [[1900, 1.627], [1910, 1.767], [1920, 1.895], [1927, 2.015], [1930, 2.072], [1940, 2.292], [1950, 2.493], [1960, 3.015], [1970, 3.695],
  [1974, 3.996], [1980, 4.448], [1987, 5.050], [1990, 5.328], [1999, 6.089], [2000, 6.172], [2010, 7.022], [2011, 7.111], [2020, 7.887], [2023, 8.092]];
// the years the world reached each billion (UN; 8 billion on 15 November 2022 by the UN's reckoning)
export const BILLIONS = [[1, 1804], [2, 1927], [3, 1960], [4, 1974], [5, 1987], [6, 1999], [7, 2011], [8, 2022]];
// the links that shrank the Atlantic and then the world, each drawn from the year it opened; pts [lon, lat]
// (Britannica; the Ideal X and the Fairland: Levinson, The Box, 2006; TAT-1: AT&T; CERN for the Web)
export const LINKS = [
  { key: 'radio', y: 1901, name: "跨越大西洋的无线电", who: "马可尼：从康沃尔的波尔杜到纽芬兰的圣约翰斯", pts: [[-5.25, 50.0], [-20, 52.5], [-40, 51.5], [-52.7, 47.6]] },
  { key: 'flight', y: 1919, name: "首次不着陆飞行", who: "阿尔科克和布朗：从圣约翰斯到爱尔兰的克利夫登", pts: [[-52.7, 47.6], [-35, 52], [-20, 54], [-10.0, 53.5]] },
  { key: 'cable', y: 1956, name: "电话电缆", who: "TAT-1：从苏格兰的奥本到纽芬兰的克拉伦维尔", pts: [[-5.5, 56.4], [-25, 56], [-42, 52], [-54, 48.2]] },
  { key: 'box', y: 1966, name: "集装箱船", who: "海陆公司的“费尔兰号”：从新泽西到鹿特丹", pts: [[-74.1, 40.7], [-50, 42], [-25, 47], [-8, 49], [4.3, 51.9]] },
  { key: 'jet', y: 1958, name: "喷气式客机", who: "波音707和彗星式客机：从纽约到巴黎和伦敦", pts: [[-73.8, 40.6], [-55, 47], [-30, 51], [-10, 50], [2.5, 49.0]] },
  { key: 'suez', y: 1975, name: "亚欧集装箱航线", who: "从东亚经苏伊士运河到鹿特丹（1975年重新通航）", pts: [[121.5, 31.2], [114, 20], [104, 1.3], [80, 6], [52, 12.5], [43.5, 12.5], [38, 20], [32.5, 30], [25, 34], [10, 38], [-6, 36], [-10, 43], [-4, 48], [4.3, 51.9]] },
  { key: 'web', y: 1991, name: "万维网", who: "来自日内瓦的欧洲核子研究中心；画到班加罗尔，印度的软件中心，它随万维网一同成长", pts: [[6.05, 46.23], [30, 40], [60, 33], [77.6, 13]] },
];
export const COVER = { from: 1900, to: NOW };
export const coverYear = c => yearOf(c, COVER.from, COVER.to);

// ---------- 9.1 technology: the shrinking Atlantic; the Green Revolution ----------
// the fastest regular crossings of their day, hours (approximate: Lusitania's Blue Riband run, October 1907, 4 days
// 19 h 52 min; Alcock and Brown, 1919, about 16 h; a Boeing 707, New York–Paris, about 8 h; Concorde, London–New York
// from 1977, about 3½ h). n: crossings a run, the hours' ratio to the liner's, rounded, so the loop closes.
export const CROSS = [
  { key: 'liner', name: "远洋客轮", who: "皇家邮轮卢西塔尼亚号", y: 1907, h: 116 },
  { key: 'prop', name: "首次不着陆飞行", who: "阿尔科克和布朗的维克斯·维米轰炸机", y: 1919, h: 16 },
  { key: 'jet', name: "喷气式客机", who: "波音707", y: 1958, h: 8 },
  { key: 'sst', name: "超音速客机", who: "协和式客机", y: 1977, h: 3.5 },
].map(r => ({ ...r, n: Math.round(116 / r.h) }));
export const TECH = { run: RUN, signal: 6 };   // a radio signal crosses six times a run, in an instant each
export const crossU = (c, k) => frac(CROSS[k].n * c / TECH.run);
// world cereal yield, tonnes per hectare: FAO, via Our World in Data
export const YIELD = [[1961, 1.353], [1970, 1.766], [1980, 2.161], [1990, 2.758], [2000, 3.059], [2010, 3.561], [2020, 4.114], [2023, 4.228]];
export const yieldYear = c => yearOf(c, 1961, 2023);
export const GREEN = { borlaug: 1970, ir8: 1966 };
// share of the world's people using the internet, %: ITU, via the World Bank (IT.NET.USER.ZS)
export const INTERNET = [[2005, 15.6], [2010, 28.4], [2015, 39.9], [2020, 60.1], [2024, 71.2]];
// adults who can read and write, %: van Zanden et al. (2014) for 1900, an estimate; UNESCO after (via Our World in Data)
export const LITERACY = [[1900, 21], [1980, 67.8], [2000, 81.1], [2023, 87.6]];

// ---------- 9.2 disease: life expectancy and child mortality ----------
// world life expectancy at birth, years: Our World in Data (Riley 2005 before 1950; UN WPP 2024 after). Before 1950 there
// are only the estimates for 1900 and 1913; 1960's dip is the famine of China's Great Leap Forward; 2021's, COVID-19.
export const LIFE = [[1900, 32.0], [1913, 34.1], [1950, 46.4], [1955, 50.2], [1958, 51.6], [1960, 47.8], [1962, 53.2], [1970, 56.3], [1980, 60.5], [1990, 64.0],
  [2000, 66.4], [2010, 70.1], [2019, 72.6], [2021, 70.9], [2023, 73.2]];
// share of children who die before age five, %: Gapminder and the UN IGME, via Our World in Data. 1918 is the influenza year.
export const CHILD = [[1900, 40.9], [1910, 36.4], [1917, 35.3], [1918, 37.6], [1919, 35.7], [1920, 34.4], [1930, 31.6], [1940, 27.9], [1950, 24.7], [1960, 20.2],
  [1970, 14.2], [1980, 11.9], [1990, 9.35], [2000, 7.67], [2010, 5.06], [2020, 3.92], [2024, 3.74]];
export const healthYear = c => yearOf(c, 1900, NOW);
// pins on the life-expectancy curve: [year, short name, red (a threat) or blue (a cure)]
export const HEALTH = [
  { y: 1918, name: "1918年流感", pal: 'red', what: "约50百万人死亡（估计从17到100百万不等）" },
  { y: 1928, name: "青霉素", pal: 'blue', what: "由弗莱明发现；1940年代起大规模生产" },
  { y: 1955, name: "脊髓灰质炎疫苗", pal: 'blue', what: "索尔克的疫苗获准使用；随后是沙宾的口服疫苗" },
  { y: 1980, name: "天花被消灭", pal: 'blue', what: "最后一例自然感染病例出现在1977年的索马里" },
  { y: 1981, name: "艾滋病病毒/艾滋病", pal: 'red', what: "到2023年约42百万人死亡（联合国艾滋病规划署）" },
  { y: 2014, name: "埃博拉", pal: 'red', what: "西非，2014—2016年：约11,300人死亡（世界卫生组织）" },
  { y: 2020, name: "COVID-19", pal: 'red', what: "到2024年报告死亡超过7百万人（世界卫生组织）；超额死亡人数要高得多" },
];
export const HIV = { dead: 42.3, living: 39.9, year: 2023 };   // millions: UNAIDS fact sheet 2024
export const FLU = { dead: 50, lo: 17, hi: 100 };              // millions, estimates
// the diseases of poverty, deaths in 2023: WHO World Malaria Report 2024; WHO Global Tuberculosis Report 2024
export const POOR = { malaria: 597000, tb: 1.25, year: 2023 };   // tb in millions
export const SMALLPOX = { deaths20c: 300, last: 1977, declared: 1980 };   // millions killed in the 20th century, an estimate

// ---------- 9.3 the environment: carbon dioxide ----------
// CO₂ from fossil fuels and industry, billion tonnes a year: Global Carbon Budget, via Our World in Data
export const CO2 = [[1900, 1.96], [1910, 3.05], [1913, 3.52], [1920, 3.55], [1930, 3.96], [1940, 4.88], [1950, 5.93], [1960, 9.39], [1970, 14.90], [1980, 19.41],
  [1990, 22.73], [2000, 25.51], [2010, 33.32], [2019, 37.09], [2020, 35.16], [2024, 38.60]];
// CO₂ in the atmosphere, parts per million: ice cores, then Mauna Loa and the global mean (NOAA, via Our World in Data).
// Before industry it was about 280.
export const PPM = [[1900, 294.2], [1950, 312.8], [1960, 313.1], [1970, 324.6], [1980, 338.9], [1990, 354.1], [2000, 369.0], [2010, 388.8], [2020, 412.4], [2024, 422.8]];
export const PREIND = 280;
export const WARM = { y: 2024, c: 1.55 };   // °C above 1850–1900: WMO, 2024 the warmest year on record
export const envYear = c => yearOf(c, 1900, NOW);
export const ENV = { puffs: 6 };            // smoke puffs in flight at once

// ---------- 9.4 economics: trade as a share of world output ----------
// exports plus imports as % of world GDP. 1870–1945: Klasing and Milionis (2014); 1950–1960: Penn World Table; 1970 on:
// World Bank (NE.TRD.GNFS.ZS). All via Our World in Data; the series are joined, so read the long run, not the decimals.
export const TRADE = [[1870, 17.6], [1900, 24.4], [1913, 29.0], [1920, 21.7], [1929, 18.8], [1938, 13.0], [1945, 10.1], [1950, 19.9], [1960, 22.4],
  [1970, 25.8], [1980, 38.6], [1990, 38.1], [2000, 50.1], [2008, 60.3], [2009, 51.9], [2015, 55.6], [2020, 51.9], [2022, 62.1], [2024, 56.7]];
export const tradeYear = c => yearOf(c, 1870, NOW);
// governments that turned to the market: [country (Natural Earth), year, who]
export const LIBERAL = [
  { country: "智利", at: [-75, -38], y: 1975, who: "皮诺切特的“芝加哥学派”弟子" },
  { country: 'China', at: [104, 34], y: 1978, who: "邓小平" },
  { country: 'United Kingdom', at: [-2, 53.5], y: 1979, who: "玛格丽特·撒切尔" },
  { country: 'USA', at: [-100, 40], y: 1981, who: "罗纳德·里根" },
  { country: 'Mexico', at: [-104, 24], y: 1986, who: "加入关贸总协定；1994年起加入北美自贸协定" },
  { country: "印度", at: [79, 21], y: 1991, who: "曼莫汉·辛格的预算案" },
  { country: 'Russia', at: [96, 61], y: 1992, who: "“休克疗法”" },
];
// manufacturing for export moves to Asia (blue): the decade each took off, approximately (South Korea and Taiwan under
// export-led plans in the 1960s; Vietnam from Đổi Mới, 1986)
export const MAKERS = [
  { country: "韩国", y: 1965 }, { country: "台湾", y: 1965 }, { country: "马来西亚", y: 1975 }, { country: "泰国", y: 1980 },
  { country: "越南", y: 1986 }, { country: "孟加拉国", y: 1985 }, { country: "印度尼西亚", y: 1980 },
];
export const econYear = c => yearOf(c, 1950, NOW);

// ---------- 9.5 rights: universal suffrage for men and women ----------
// the first year a country had universal suffrage for both men and women: the Lexical Index of Electoral Democracy
// (Skaaning, Gerring and Bartusevičius), via Our World in Data. Strict: the United States counts from the Voting Rights Act
// (1965), South Africa from 1994. Saudi Arabia, Qatar and the UAE never had it by 2024 and stay blank. Greenland and New
// Caledonia take Denmark's and France's dates.
export const SUFFRAGE = { "Canada": 1920, "Norway": 1913, "Russia": 1917, "USA": 1965, "Finland": 1906, "Sweden": 1919, "Iceland": 1915, "Estonia": 1917, "United Kingdom": 1928, "Denmark": 1915, "Latvia": 1918, "Lithuania": 1918, "Belarus": 1917, "Kazakhstan": 1917, "Ireland": 1918, "Netherlands": 1922, "Germany": 1919, "Poland": 1919, "China": 1947, "Belgium": 1949, "Ukraine": 1922, "Mongolia": 1924, "France": 1944, "Austria": 1918, "Slovakia": 1920, "Switzerland": 1971, "Italy": 1946, "Hungary": 1919, "Romania": 1946, "Croatia": 1945, "Bosnia and Herz.": 1945, "Serbia": 1945, "Uzbekistan": 1922, "Japan": 1952, "Spain": 1931, "Montenegro": 1945, "Bulgaria": 1945, "Georgia": 1917, "Kyrgyzstan": 1917, "Portugal": 1975, "Albania": 1946, "Greece": 1956, "Turkey": 1930, "Armenia": 1922, "Azerbaijan": 1917, "Turkmenistan": 1917, "North Korea": 1948, "Iran": 1963, "Tajikistan": 1917, "Algeria": 1962, "Tunisia": 1959, "Syria": 1953, "Iraq": 1958, "Afghanistan": 1964, "Pakistan": 1956, "South Korea": 1948, "Morocco": 1962, "India": 1950, "Mexico": 1953, "Libya": 1964, "Jordan": 1974, "Egypt": 1956, "Nepal": 1958, "Myanmar": 1948, "W. Sahara": 2008, "Mauritania": 1957, "Bangladesh": 1971, "Mali": 1960, "Taiwan": 1947, "Cuba": 1935, "Niger": 1957, "Chad": 1957, "Sudan": 1964, "Oman": 2003, "Vietnam": 1976, "Thailand": 1932, "Laos": 1956, "Guatemala": 1966, "Yemen": 1990, "Honduras": 1954, "Senegal": 1946, "Eritrea": 1952, "Philippines": 1973, "El Salvador": 1950, "Nicaragua": 1957, "Gambia": 1960, "Burkina Faso": 1957, "Nigeria": 1977, "Ethiopia": 1955, "Cambodia": 1956, "Venezuela": 1946, "Guinea": 1957, "Benin": 1956, "Djibouti": 1957, "Costa Rica": 1949, "Panama": 1946, "Colombia": 1957, "Sierra Leone": 1958, "Côte d'Ivoire": 1957, "Ghana": 1951, "Togo": 1957, "Cameroon": 1960, "Central African Rep.": 1957, "S. Sudan": 2012, "Somaliland": 2003, "Sri Lanka": 1932, "Guyana": 1952, "Liberia": 1947, "Suriname": 1949, "Kenya": 1963, "Somalia": 1958, "Indonesia": 1953, "Malaysia": 1955, "Brazil": 1985, "Congo": 1957, "Dem. Rep. Congo": 1967, "Uganda": 1962, "Ecuador": 1978, "Gabon": 1957, "Peru": 1979, "Burundi": 1961, "Tanzania": 1963, "Papua New Guinea": 1964, "Angola": 1975, "Solomon Is.": 1964, "Zambia": 1964, "Bolivia": 1952, "Mozambique": 1975, "Australia": 1901, "Malawi": 1964, "Madagascar": 1957, "Namibia": 1990, "Zimbabwe": 1979, "Paraguay": 1961, "Botswana": 1961, "Chile": 1970, "Argentina": 1947, "South Africa": 1994, "eSwatini": 1964, "Lesotho": 1965, "Uruguay": 1932, "New Zealand": 1893, "Greenland": 1915, "New Caledonia": 1944 };
export const NEVER = ["沙特阿拉伯", 'Qatar', "阿拉伯联合酋长国"];
export const sufLands = Object.keys(SUFFRAGE).length + NEVER.length;   // the countries and territories on the map
export const sufYear = c => yearOf(c, 1890, NOW);
export const sufCount = y => Object.values(SUFFRAGE).filter(v => v <= y).length;
// the reformers the page names (Britannica)
export const RIGHTS = { udhr: 1948, cedaw: 1979, apartheid: 1994, mandela: 1994, gutierrez: 1971, beauvoir: 1949, friedan: 1963, beijing: 1995, vra: 1965 };

// ---------- 9.6 culture: the World Cup goes round the world; where popular culture comes from ----------
// FIFA World Cup hosts (FIFA). 2002: Korea and Japan together; 2026: Canada, Mexico and the United States.
export const CUPS = [[1930, ["乌拉圭"]], [1934, ["意大利"]], [1938, ["法国"]], [1950, ["巴西"]], [1954, ["瑞士"]], [1958, ["瑞典"]], [1962, ["智利"]],
  [1966, ['United Kingdom']], [1970, ['Mexico']], [1974, ["德国"]], [1978, ["阿根廷"]], [1982, ["西班牙"]], [1986, ['Mexico']], [1990, ["意大利"]],
  [1994, ['USA']], [1998, ["法国"]], [2002, ["韩国", 'Japan']], [2006, ["德国"]], [2010, ['South Africa']], [2014, ["巴西"]], [2018, ['Russia']],
  [2022, ['Qatar']]];
export const CUP_HOST = { 1966: "英国", 1974: "西德", 2002: "韩国和日本" };   // the host as it was called
export const cupYear = c => yearOf(c, 1926, NOW);
export const cupNow = y => { let k = null; for (const r of CUPS) if (r[0] <= y + 1e-6) k = r; return k; };
// where styles came from, with the year each went round the world (pal blue: they broadcast)
export const SOURCES = [
  { key: 'hollywood', name: "好莱坞", what: "美国电影：到1920年代已占满世界的银幕", lon: -118.3, lat: 34.1, y: 1920 },
  { key: 'reggae', name: 'reggae', what: "鲍勃·马利和哭泣者乐队，金斯敦", lon: -76.8, lat: 18.0, y: 1973 },
  { key: 'bollywood', name: "宝莱坞", what: "来自孟买的印地语电影；印度拍摄的故事片比其他任何国家都多", lon: 72.9, lat: 19.1, y: 1950 },
  { key: 'anime', name: 'anime', what: "日本动画：《铁臂阿童木》1963年在日本和美国电视上播出", lon: 139.7, lat: 35.7, y: 1963 },
  { key: 'kpop', name: "韩国流行音乐", what: "《江南Style》，第一个观看次数达到十亿次的YouTube视频（2012年）", lon: 127.0, lat: 37.6, y: 2012 },
  { key: 'telenovela', name: "电视连续剧（Telenovela）", what: "巴西的《女奴伊佐拉》（1976年）在几十个国家播出", lon: -43.2, lat: -22.9, y: 1976 },
];
export const GANGNAM = 2012;

// ---------- 9.7 resistance: movements against the costs of global integration ----------
// [lon, lat]; y: the year it began or happened (Britannica; the movements' own histories)
export const PROTESTS = [
  { key: 'greenpeace', name: "绿色和平", y: 1971, lon: -123.1, lat: 49.3, what: "温哥华：活动人士起航，抗议美国在阿拉斯加的核试验" },
  { key: 'chipko', name: "抱树运动", y: 1973, lon: 79.3, lat: 30.3, what: "村民（许多是妇女）抱住树木，阻止商业砍伐" },
  { key: 'greenbelt', name: "绿带", y: 1977, lon: 36.8, lat: -1.3, what: "旺加里·马塔伊领导的妇女们植树对抗森林砍伐；已种下数千万棵" },
  { key: 'zapatista', name: "萨帕塔民族解放军", y: 1994, lon: -92.6, lat: 16.7, what: "恰帕斯：在《北美自由贸易协定》生效那天起事" },
  { key: 'seattle', name: "西雅图", y: 1999, lon: -122.3, lat: 47.6, what: "数万人抗议世贸组织（估计接近40,000人）" },
  { key: 'occupy', name: "占领运动", y: 2011, lon: -74.0, lat: 40.7, what: "纽约：“我们是那99%”，抗议不平等" },
];
export const SEATTLE = { y: 1999, crowd: 40000 };
export const resYear = c => yearOf(c, 1965, NOW);

// ---------- 9.8 institutions: the United Nations grows ----------
// members by year: the UN, "Growth in United Nations membership"
export const UNGROW = [[1945, 51], [1946, 55], [1947, 57], [1948, 58], [1949, 59], [1950, 60], [1955, 76], [1956, 80], [1957, 82], [1958, 82], [1960, 99], [1961, 104],
  [1962, 110], [1963, 113], [1964, 115], [1965, 117], [1966, 122], [1967, 123], [1968, 126], [1970, 127], [1971, 132], [1973, 135], [1974, 138], [1975, 144],
  [1976, 147], [1977, 149], [1978, 151], [1979, 152], [1980, 154], [1981, 157], [1983, 158], [1984, 159], [1990, 159], [1991, 166], [1992, 179], [1993, 184],
  [1994, 185], [1999, 188], [2000, 189], [2002, 191], [2006, 192], [2011, 193]];
// members as of the year (a step: the last count reached)
export const unAt = y => { let n = 0; for (const [a, k] of UNGROW) if (a <= y + 1e-6) n = k; return n; };
// each of today's states (Natural Earth names on the map) by the date the UN gives for its membership. Czechoslovakia and
// Yugoslavia were founding members; their successors carry the later dates. Russia holds the Soviet seat (1945); the two
// Germanys joined in 1973. Taiwan and Western Sahara are not members; Greenland is Denmark's, New Caledonia France's.
export const UNJOIN = { "Canada": 1945, "Norway": 1945, "Russia": 1945, "USA": 1945, "Finland": 1955, "Sweden": 1946, "Iceland": 1946, "Estonia": 1991, "United Kingdom": 1945, "Denmark": 1945, "Latvia": 1991, "Lithuania": 1991, "Belarus": 1945, "Kazakhstan": 1992, "Ireland": 1955, "Netherlands": 1945, "Germany": 1973, "Poland": 1945, "China": 1945, "Belgium": 1945, "Ukraine": 1945, "Mongolia": 1961, "France": 1945, "Austria": 1955, "Slovakia": 1993, "Switzerland": 2002, "Italy": 1955, "Hungary": 1955, "Romania": 1955, "Croatia": 1992, "Bosnia and Herz.": 1992, "Serbia": 2000, "Uzbekistan": 1992, "Japan": 1956, "Spain": 1955, "Montenegro": 2006, "Bulgaria": 1955, "Georgia": 1992, "Kyrgyzstan": 1992, "Portugal": 1955, "Albania": 1955, "Greece": 1945, "Turkey": 1945, "Armenia": 1992, "Azerbaijan": 1992, "Turkmenistan": 1992, "North Korea": 1991, "Iran": 1945, "Tajikistan": 1992, "Algeria": 1962, "Tunisia": 1956, "Syria": 1945, "Iraq": 1945, "Afghanistan": 1946, "Pakistan": 1947, "South Korea": 1991, "Morocco": 1956, "India": 1945, "Mexico": 1945, "Libya": 1955, "Jordan": 1955, "Egypt": 1945, "Saudi Arabia": 1945, "Nepal": 1955, "Myanmar": 1948, "Mauritania": 1961, "Qatar": 1971, "Bangladesh": 1974, "Mali": 1960, "United Arab Emirates": 1971, "Cuba": 1945, "Niger": 1960, "Chad": 1960, "Sudan": 1956, "Oman": 1971, "Vietnam": 1977, "Thailand": 1946, "Laos": 1955, "Guatemala": 1945, "Yemen": 1947, "Honduras": 1945, "Senegal": 1960, "Eritrea": 1993, "Philippines": 1945, "El Salvador": 1945, "Nicaragua": 1945, "Gambia": 1965, "Burkina Faso": 1960, "Nigeria": 1960, "Ethiopia": 1945, "Cambodia": 1955, "Venezuela": 1945, "Guinea": 1958, "Benin": 1960, "Djibouti": 1977, "Costa Rica": 1945, "Panama": 1945, "Colombia": 1945, "Sierra Leone": 1961, "Côte d'Ivoire": 1960, "Ghana": 1957, "Togo": 1960, "Cameroon": 1960, "Central African Rep.": 1960, "S. Sudan": 2011, "Somaliland": 1960, "Sri Lanka": 1955, "Guyana": 1966, "Liberia": 1945, "Suriname": 1975, "Kenya": 1963, "Somalia": 1960, "Indonesia": 1950, "Malaysia": 1957, "Brazil": 1945, "Congo": 1960, "Dem. Rep. Congo": 1960, "Uganda": 1962, "Ecuador": 1945, "Gabon": 1960, "Peru": 1945, "Burundi": 1962, "Tanzania": 1961, "Papua New Guinea": 1975, "Angola": 1976, "Solomon Is.": 1978, "Zambia": 1964, "Bolivia": 1945, "Mozambique": 1975, "Australia": 1945, "Malawi": 1964, "Madagascar": 1960, "Namibia": 1990, "Zimbabwe": 1980, "Paraguay": 1945, "Botswana": 1966, "Chile": 1945, "Argentina": 1945, "South Africa": 1945, "eSwatini": 1968, "Lesotho": 1966, "Uruguay": 1945, "New Zealand": 1945, "Greenland": 1945, "New Caledonia": 1945 };
export const unYear = c => yearOf(c, 1940, 2015);
// the institutions the page names: [founded, name, kind] (the organizations' own histories)
export const ORGS = [
  { y: 1863, name: "红十字会", kind: 'aid' }, { y: 1944, name: "国际货币基金组织和世界银行", kind: 'econ' }, { y: 1945, name: "联合国", kind: 'un' },
  { y: 1946, name: "联合国儿童基金会", kind: 'aid' }, { y: 1947, name: "关贸总协定", kind: 'econ' }, { y: 1948, name: "世界卫生组织", kind: 'aid' }, { y: 1949, name: "北约", kind: 'region' },
  { y: 1957, name: "欧洲经济共同体", kind: 'region' }, { y: 1961, name: "国际特赦组织", kind: 'aid' }, { y: 1963, name: "非洲统一组织", kind: 'region' }, { y: 1967, name: "东盟", kind: 'region' },
  { y: 1971, name: "无国界医生组织", kind: 'aid' }, { y: 1991, name: "南方共同市场", kind: 'region' }, { y: 1993, name: "欧洲联盟", kind: 'region' },
  { y: 1994, name: "北美自贸协定", kind: 'region' }, { y: 1995, name: "世贸组织", kind: 'econ' }, { y: 2002, name: "非洲联盟", kind: 'region' },
];
// multinational corporations the CED names, by founding (company histories)
export const MNC = [{ name: "荷兰皇家壳牌", y: 1907, home: "荷兰和英国" }, { name: "可口可乐", y: 1892, home: "美国" }, { name: "索尼", y: 1946, home: 'Japan' }];

// ---------- 9.9 the period on one strip ----------
export const TIME = { from: 1895, to: 2030 };
export const timeYear = c => yearOf(c, TIME.from, NOW + 1);
export const SPANS = [
  { a: 1914, b: 1918, name: "第一次世界大战", kind: 'war' }, { a: 1929, b: 1939, name: "大萧条", kind: 'tech' }, { a: 1939, b: 1945, name: "第二次世界大战", kind: 'war' },
  { a: 1947, b: 1991, name: "冷战", kind: 'war' }, { a: 1945, b: 1975, name: "非殖民化的高潮", kind: 'inst' },
];
