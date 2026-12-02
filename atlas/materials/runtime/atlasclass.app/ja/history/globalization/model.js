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
  { y: 1901, kind: 'tech', short: "マルコーニ", tl: 1, text: "グリエルモ・マルコーニが大西洋を越える無線信号を受信する(12月12日)" },
  { y: 1914, kind: 'war', short: "第一次世界大戦", text: "第一次世界大戦が始まる(1918年まで)" },
  { y: 1918, kind: 'ill', short: 'influenza', tl: 1, text: "1918〜1920年のインフルエンザの大流行が始まる" },
  { y: 1919, kind: 'tech', short: "オールコックとブラウン", text: "オールコックとブラウンが大西洋を無着陸で横断する(6月14〜15日)" },
  { y: 1928, kind: 'ill', short: 'penicillin', tl: 1, text: "アレクサンダー・フレミングがペニシリンを発見する" },
  { y: 1929, kind: 'tech', short: "恐慌", tl: 1, text: "ウォール街の暴落、世界恐慌" },
  { y: 1944, kind: 'inst', short: "ブレトン・ウッズ", tl: 1, text: "ブレトン・ウッズ会議がIMFと世界銀行を計画する" },
  { y: 1945, kind: 'inst', short: "国際連合", tl: 1, text: "国際連合が設立される(10月24日)" },
  { y: 1947, kind: 'inst', short: 'GATT', text: "関税及び貿易に関する一般協定(GATT)が調印される" },
  { y: 1948, kind: 'inst', short: "人権", tl: 1, text: "国連が世界人権宣言を採択する(12月10日)、WHOが設立される" },
  { y: 1955, kind: 'ill', short: "ポリオワクチン", tl: 1, text: "ジョナス・ソークのポリオワクチンがアメリカで認可される" },
  { y: 1956, kind: 'tech', short: "コンテナ船", text: "マルコム・マクリーンのアイデアルX号が、ニューアークからヒューストンへ最初のコンテナを運ぶ" },
  { y: 1957, kind: 'inst', short: "ローマ条約", text: "ローマ条約が欧州経済共同体を設立する" },
  { y: 1958, kind: 'tech', short: 'jets', text: "ジェット旅客機が大西洋横断の定期運航を始める" },
  { y: 1962, kind: 'ill', short: "沈黙の春", tl: 1, text: "レイチェル・カーソンが『沈黙の春』を出版する" },
  { y: 1966, kind: 'tech', short: "IR8米", text: "国際稲研究所が、高収量の稲IR8を発表する" },
  { y: 1967, kind: 'inst', short: 'ASEAN', text: "ASEANが設立される" },
  { y: 1970, kind: 'resist', short: "アースデー", tl: 1, text: "最初のアースデー(4月22日)、ノーマン・ボーローグがノーベル平和賞を受賞する" },
  { y: 1971, kind: 'resist', short: "グリーンピース", text: "グリーンピースが核実験に反対してバンクーバーから出航する、国境なき医師団が設立される" },
  { y: 1973, kind: 'resist', short: "チプコ", text: "チプコ運動がインドのヒマラヤ山麓で始まる" },
  { y: 1977, kind: 'resist', short: "グリーンベルト", text: "ワンガリ・マータイがケニアでグリーンベルト運動を創設する" },
  { y: 1978, kind: 'tech', short: "鄧小平の改革", tl: 1, text: "鄧小平が中国の「改革開放」を始める" },
  { y: 1979, kind: 'tech', short: "サッチャー", text: "マーガレット・サッチャーがイギリスの首相になる" },
  { y: 1980, kind: 'ill', short: "天然痘の根絶", tl: 1, text: "世界保健総会が天然痘の根絶を宣言する(5月8日)" },
  { y: 1981, kind: 'ill', short: 'AIDS', tl: 1, text: "エイズの最初の症例が報告される(6月)、ロナルド・レーガンがアメリカ大統領になる" },
  { y: 1986, kind: 'ill', short: "チェルノブイリ", text: "チェルノブイリ原発事故(4月26日)" },
  { y: 1987, kind: 'inst', short: "モントリオール議定書", tl: 1, text: "オゾン層を守るモントリオール議定書が調印される" },
  { y: 1991, kind: 'tech', short: "ウェブ", tl: 1, text: "ワールド・ワイド・ウェブが一般公開される、ソ連が消滅する(12月)" },
  { y: 1992, kind: 'ill', short: "リオ", text: "リオデジャネイロの地球サミット" },
  { y: 1993, kind: 'inst', short: "欧州連合", text: "マーストリヒト条約が欧州連合をつくる" },
  { y: 1994, kind: 'resist', short: "NAFTA、サパティスタ", tl: 1, text: "NAFTAが発効し、チアパスでサパティスタが蜂起する(1月1日)、南アフリカで全人種による初の選挙(4月)" },
  { y: 1995, kind: 'inst', short: 'WTO', tl: 1, text: "世界貿易機関がGATTに代わる(1月1日)" },
  { y: 1997, kind: 'ill', short: "京都", text: "温室効果ガスに関する京都議定書" },
  { y: 1999, kind: 'resist', short: "シアトル", tl: 1, text: "抗議運動がシアトルのWTO会議の開幕を阻止する(11月30日)" },
  { y: 2001, kind: 'tech', short: "WTOに加盟した中国", tl: 1, text: "中国がWTOに加盟する(12月11日)" },
  { y: 2008, kind: 'tech', short: "2008年の暴落", tl: 1, text: "世界金融危機" },
  { y: 2011, kind: 'resist', short: "オキュパイ", text: "ウォール街を占拠せよ" },
  { y: 2015, kind: 'ill', short: "パリ協定", tl: 1, text: "気候変動に関するパリ協定(12月)" },
  { y: 2016, kind: 'resist', short: "ブレグジットの国民投票", text: "イギリスが欧州連合からの離脱に投票する(6月23日)" },
  { y: 2020, kind: 'ill', short: 'COVID-19', tl: 1, text: "WHOがCOVID-19のパンデミックを宣言する(3月11日)" },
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
  { key: 'radio', y: 1901, name: "大西洋を越える無線", who: "マルコーニ:コーンウォールのポルドゥーから、ニューファンドランドのセントジョンズへ", pts: [[-5.25, 50.0], [-20, 52.5], [-40, 51.5], [-52.7, 47.6]] },
  { key: 'flight', y: 1919, name: "最初の無着陸飛行", who: "オールコックとブラウン:セントジョンズからアイルランドのクリフデンへ", pts: [[-52.7, 47.6], [-35, 52], [-20, 54], [-10.0, 53.5]] },
  { key: 'cable', y: 1956, name: "電話ケーブル", who: "TAT-1:スコットランドのオーバンから、ニューファンドランドのクラレンヴィルへ", pts: [[-5.5, 56.4], [-25, 56], [-42, 52], [-54, 48.2]] },
  { key: 'box', y: 1966, name: "コンテナ船", who: "シーランド社のフェアランド号:ニュージャージーからロッテルダムへ", pts: [[-74.1, 40.7], [-50, 42], [-25, 47], [-8, 49], [4.3, 51.9]] },
  { key: 'jet', y: 1958, name: "ジェット旅客機", who: "ボーイング707とコメット:ニューヨークからパリとロンドンへ", pts: [[-73.8, 40.6], [-55, 47], [-30, 51], [-10, 50], [2.5, 49.0]] },
  { key: 'suez', y: 1975, name: "アジア・ヨーロッパのコンテナ航路", who: "東アジアからスエズ運河経由でロッテルダムへ(運河は1975年に再開)", pts: [[121.5, 31.2], [114, 20], [104, 1.3], [80, 6], [52, 12.5], [43.5, 12.5], [38, 20], [32.5, 30], [25, 34], [10, 38], [-6, 36], [-10, 43], [-4, 48], [4.3, 51.9]] },
  { key: 'web', y: 1991, name: "World Wide Web", who: "ジュネーヴのCERNから。ウェブとともに成長したインドのソフトウェアの中心地バンガロールに描かれる", pts: [[6.05, 46.23], [30, 40], [60, 33], [77.6, 13]] },
];
export const COVER = { from: 1900, to: NOW };
export const coverYear = c => yearOf(c, COVER.from, COVER.to);

// ---------- 9.1 technology: the shrinking Atlantic; the Green Revolution ----------
// the fastest regular crossings of their day, hours (approximate: Lusitania's Blue Riband run, October 1907, 4 days
// 19 h 52 min; Alcock and Brown, 1919, about 16 h; a Boeing 707, New York–Paris, about 8 h; Concorde, London–New York
// from 1977, about 3½ h). n: crossings a run, the hours' ratio to the liner's, rounded, so the loop closes.
export const CROSS = [
  { key: 'liner', name: "遠洋定期船", who: "RMSルシタニア号", y: 1907, h: 116 },
  { key: 'prop', name: "最初の無着陸飛行", who: "オールコックとブラウンのヴィッカース・ヴィミー", y: 1919, h: 16 },
  { key: 'jet', name: "ジェット旅客機", who: "ボーイング707", y: 1958, h: 8 },
  { key: 'sst', name: "超音速旅客機", who: "コンコルド", y: 1977, h: 3.5 },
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
  { y: 1918, name: "1918年のインフルエンザ", pal: 'red', what: "死者は約50百万人(推計は17から100百万人)" },
  { y: 1928, name: "ペニシリン", pal: 'blue', what: "フレミングが発見、1940年代から大量生産" },
  { y: 1955, name: "ポリオワクチン", pal: 'blue', what: "ソークのワクチンが認可され、セービンの経口ワクチンが続いた" },
  { y: 1980, name: "天然痘の根絶", pal: 'blue', what: "最後の自然感染例は1977年のソマリア" },
  { y: 1981, name: "HIV/エイズ", pal: 'red', what: "2023年までに死者は約42百万人(UNAIDS)" },
  { y: 2014, name: "エボラ", pal: 'red', what: "西アフリカ、2014〜2016年:死者は約11,300人(WHO)" },
  { y: 2020, name: "COVID-19", pal: 'red', what: "2024年までに報告された死者は7百万人超(WHO)。超過死亡ははるかに多い" },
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
  { country: "チリ", at: [-75, -38], y: 1975, who: "ピノチェトの「シカゴ・ボーイズ」" },
  { country: 'China', at: [104, 34], y: 1978, who: "鄧小平" },
  { country: 'United Kingdom', at: [-2, 53.5], y: 1979, who: "マーガレット・サッチャー" },
  { country: 'USA', at: [-100, 40], y: 1981, who: "ロナルド・レーガン" },
  { country: 'Mexico', at: [-104, 24], y: 1986, who: "GATTに加盟、1994年からNAFTA" },
  { country: "インド", at: [79, 21], y: 1991, who: "マンモハン・シンの予算案" },
  { country: 'Russia', at: [96, 61], y: 1992, who: "「ショック療法」" },
];
// manufacturing for export moves to Asia (blue): the decade each took off, approximately (South Korea and Taiwan under
// export-led plans in the 1960s; Vietnam from Đổi Mới, 1986)
export const MAKERS = [
  { country: "韓国", y: 1965 }, { country: "台湾", y: 1965 }, { country: "マレーシア", y: 1975 }, { country: "タイ", y: 1980 },
  { country: "ベトナム", y: 1986 }, { country: "バングラデシュ", y: 1985 }, { country: "インドネシア", y: 1980 },
];
export const econYear = c => yearOf(c, 1950, NOW);

// ---------- 9.5 rights: universal suffrage for men and women ----------
// the first year a country had universal suffrage for both men and women: the Lexical Index of Electoral Democracy
// (Skaaning, Gerring and Bartusevičius), via Our World in Data. Strict: the United States counts from the Voting Rights Act
// (1965), South Africa from 1994. Saudi Arabia, Qatar and the UAE never had it by 2024 and stay blank. Greenland and New
// Caledonia take Denmark's and France's dates.
export const SUFFRAGE = { "Canada": 1920, "Norway": 1913, "Russia": 1917, "USA": 1965, "Finland": 1906, "Sweden": 1919, "Iceland": 1915, "Estonia": 1917, "United Kingdom": 1928, "Denmark": 1915, "Latvia": 1918, "Lithuania": 1918, "Belarus": 1917, "Kazakhstan": 1917, "Ireland": 1918, "Netherlands": 1922, "Germany": 1919, "Poland": 1919, "China": 1947, "Belgium": 1949, "Ukraine": 1922, "Mongolia": 1924, "France": 1944, "Austria": 1918, "Slovakia": 1920, "Switzerland": 1971, "Italy": 1946, "Hungary": 1919, "Romania": 1946, "Croatia": 1945, "Bosnia and Herz.": 1945, "Serbia": 1945, "Uzbekistan": 1922, "Japan": 1952, "Spain": 1931, "Montenegro": 1945, "Bulgaria": 1945, "Georgia": 1917, "Kyrgyzstan": 1917, "Portugal": 1975, "Albania": 1946, "Greece": 1956, "Turkey": 1930, "Armenia": 1922, "Azerbaijan": 1917, "Turkmenistan": 1917, "North Korea": 1948, "Iran": 1963, "Tajikistan": 1917, "Algeria": 1962, "Tunisia": 1959, "Syria": 1953, "Iraq": 1958, "Afghanistan": 1964, "Pakistan": 1956, "South Korea": 1948, "Morocco": 1962, "India": 1950, "Mexico": 1953, "Libya": 1964, "Jordan": 1974, "Egypt": 1956, "Nepal": 1958, "Myanmar": 1948, "W. Sahara": 2008, "Mauritania": 1957, "Bangladesh": 1971, "Mali": 1960, "Taiwan": 1947, "Cuba": 1935, "Niger": 1957, "Chad": 1957, "Sudan": 1964, "Oman": 2003, "Vietnam": 1976, "Thailand": 1932, "Laos": 1956, "Guatemala": 1966, "Yemen": 1990, "Honduras": 1954, "Senegal": 1946, "Eritrea": 1952, "Philippines": 1973, "El Salvador": 1950, "Nicaragua": 1957, "Gambia": 1960, "Burkina Faso": 1957, "Nigeria": 1977, "Ethiopia": 1955, "Cambodia": 1956, "Venezuela": 1946, "Guinea": 1957, "Benin": 1956, "Djibouti": 1957, "Costa Rica": 1949, "Panama": 1946, "Colombia": 1957, "Sierra Leone": 1958, "Côte d'Ivoire": 1957, "Ghana": 1951, "Togo": 1957, "Cameroon": 1960, "Central African Rep.": 1957, "S. Sudan": 2012, "Somaliland": 2003, "Sri Lanka": 1932, "Guyana": 1952, "Liberia": 1947, "Suriname": 1949, "Kenya": 1963, "Somalia": 1958, "Indonesia": 1953, "Malaysia": 1955, "Brazil": 1985, "Congo": 1957, "Dem. Rep. Congo": 1967, "Uganda": 1962, "Ecuador": 1978, "Gabon": 1957, "Peru": 1979, "Burundi": 1961, "Tanzania": 1963, "Papua New Guinea": 1964, "Angola": 1975, "Solomon Is.": 1964, "Zambia": 1964, "Bolivia": 1952, "Mozambique": 1975, "Australia": 1901, "Malawi": 1964, "Madagascar": 1957, "Namibia": 1990, "Zimbabwe": 1979, "Paraguay": 1961, "Botswana": 1961, "Chile": 1970, "Argentina": 1947, "South Africa": 1994, "eSwatini": 1964, "Lesotho": 1965, "Uruguay": 1932, "New Zealand": 1893, "Greenland": 1915, "New Caledonia": 1944 };
export const NEVER = ["サウジアラビア", 'Qatar', "アラブ首長国連邦"];
export const sufLands = Object.keys(SUFFRAGE).length + NEVER.length;   // the countries and territories on the map
export const sufYear = c => yearOf(c, 1890, NOW);
export const sufCount = y => Object.values(SUFFRAGE).filter(v => v <= y).length;
// the reformers the page names (Britannica)
export const RIGHTS = { udhr: 1948, cedaw: 1979, apartheid: 1994, mandela: 1994, gutierrez: 1971, beauvoir: 1949, friedan: 1963, beijing: 1995, vra: 1965 };

// ---------- 9.6 culture: the World Cup goes round the world; where popular culture comes from ----------
// FIFA World Cup hosts (FIFA). 2002: Korea and Japan together; 2026: Canada, Mexico and the United States.
export const CUPS = [[1930, ["ウルグアイ"]], [1934, ["イタリア"]], [1938, ["フランス"]], [1950, ["ブラジル"]], [1954, ["スイス"]], [1958, ["スウェーデン"]], [1962, ["チリ"]],
  [1966, ['United Kingdom']], [1970, ['Mexico']], [1974, ["ドイツ"]], [1978, ["アルゼンチン"]], [1982, ["スペイン"]], [1986, ['Mexico']], [1990, ["イタリア"]],
  [1994, ['USA']], [1998, ["フランス"]], [2002, ["韓国", 'Japan']], [2006, ["ドイツ"]], [2010, ['South Africa']], [2014, ["ブラジル"]], [2018, ['Russia']],
  [2022, ['Qatar']]];
export const CUP_HOST = { 1966: "イギリス", 1974: "西ドイツ", 2002: "韓国と日本" };   // the host as it was called
export const cupYear = c => yearOf(c, 1926, NOW);
export const cupNow = y => { let k = null; for (const r of CUPS) if (r[0] <= y + 1e-6) k = r; return k; };
// where styles came from, with the year each went round the world (pal blue: they broadcast)
export const SOURCES = [
  { key: 'hollywood', name: "ハリウッド", what: "アメリカ映画。1920年代までに世界のスクリーンを埋めた", lon: -118.3, lat: 34.1, y: 1920 },
  { key: 'reggae', name: 'reggae', what: "ボブ・マーリー&ザ・ウェイラーズ、キングストン", lon: -76.8, lat: 18.0, y: 1973 },
  { key: 'bollywood', name: "ボリウッド", what: "ムンバイのヒンディー語映画。インドはどの国よりも多くの長編映画をつくる", lon: 72.9, lat: 19.1, y: 1950 },
  { key: 'anime', name: 'anime', what: "日本のアニメ。1963年に日本とアメリカのテレビで放送された『鉄腕アトム』", lon: 139.7, lat: 35.7, y: 1963 },
  { key: 'kpop', name: "K-POP", what: "「江南スタイル」、十億回再生された最初のYouTube動画(2012年)", lon: 127.0, lat: 37.6, y: 2012 },
  { key: 'telenovela', name: "テレノベラ", what: "ブラジルの『奴隷イザウラ』(1976年)は数十か国で放送された", lon: -43.2, lat: -22.9, y: 1976 },
];
export const GANGNAM = 2012;

// ---------- 9.7 resistance: movements against the costs of global integration ----------
// [lon, lat]; y: the year it began or happened (Britannica; the movements' own histories)
export const PROTESTS = [
  { key: 'greenpeace', name: "グリーンピース", y: 1971, lon: -123.1, lat: 49.3, what: "バンクーバー:活動家たちがアラスカでのアメリカの核実験に反対して出航する" },
  { key: 'chipko', name: "チプコ", y: 1973, lon: 79.3, lat: 30.3, what: "村人たち、その多くは女性が、商業伐採を止めるために木を抱きしめる" },
  { key: 'greenbelt', name: "グリーンベルト", y: 1977, lon: 36.8, lat: -1.3, what: "ワンガリ・マータイの女性たちが森林破壊に反対して木を植える。植えられた木は数千万本" },
  { key: 'zapatista', name: "サパティスタ", y: 1994, lon: -92.6, lat: 16.7, what: "チアパス:NAFTA発効の日に蜂起" },
  { key: 'seattle', name: "シアトル", y: 1999, lon: -122.3, lat: 47.6, what: "数万人がWTOに抗議する(推計では40,000人近く)" },
  { key: 'occupy', name: "オキュパイ", y: 2011, lon: -74.0, lat: 40.7, what: "ニューヨーク:格差に反対する「私たちは99%だ」" },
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
  { y: 1863, name: "赤十字", kind: 'aid' }, { y: 1944, name: "IMFと世界銀行", kind: 'econ' }, { y: 1945, name: "国際連合", kind: 'un' },
  { y: 1946, name: "ユニセフ", kind: 'aid' }, { y: 1947, name: "GATT", kind: 'econ' }, { y: 1948, name: "WHO", kind: 'aid' }, { y: 1949, name: "NATO", kind: 'region' },
  { y: 1957, name: "EEC", kind: 'region' }, { y: 1961, name: "アムネスティ・インターナショナル", kind: 'aid' }, { y: 1963, name: "OAU", kind: 'region' }, { y: 1967, name: "ASEAN", kind: 'region' },
  { y: 1971, name: "国境なき医師団", kind: 'aid' }, { y: 1991, name: "メルコスール", kind: 'region' }, { y: 1993, name: "欧州連合", kind: 'region' },
  { y: 1994, name: "NAFTA", kind: 'region' }, { y: 1995, name: "WTO", kind: 'econ' }, { y: 2002, name: "アフリカ連合", kind: 'region' },
];
// multinational corporations the CED names, by founding (company histories)
export const MNC = [{ name: "ロイヤル・ダッチ・シェル", y: 1907, home: "オランダとイギリス" }, { name: "コカ・コーラ", y: 1892, home: "アメリカ合衆国" }, { name: "ソニー", y: 1946, home: 'Japan' }];

// ---------- 9.9 the period on one strip ----------
export const TIME = { from: 1895, to: 2030 };
export const timeYear = c => yearOf(c, TIME.from, NOW + 1);
export const SPANS = [
  { a: 1914, b: 1918, name: "第一次世界大戦", kind: 'war' }, { a: 1929, b: 1939, name: "恐慌", kind: 'tech' }, { a: 1939, b: 1945, name: "第二次世界大戦", kind: 'war' },
  { a: 1947, b: 1991, name: "冷戦", kind: 'war' }, { a: 1945, b: 1975, name: "脱植民地化の最盛期", kind: 'inst' },
];
