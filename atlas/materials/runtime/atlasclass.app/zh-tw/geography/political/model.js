// Political patterns and processes (AP Human Geography, Unit 4): every date, number and name the pages, plates,
// readouts and questions use, and the clock of each scene. Pure functions; every loop closes on its scene's run.
// Sources are noted block by block (the UN, the EU, NATO, UNCLOS, the US Census Bureau, the Forum of Federations,
// Britannica for dates). Anything invented to show a model (the voters of 4.6, the forces of 4.10) is labelled hypothetical.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const RUN = 30;
export const runU = c => frac(c / RUN);
export const yearOf = (c, from, to) => from + (to - from) * arc(runU(c));
// a run cut into n equal turns: which turn it is and how far into it (0–1)
export const turn = (c, n) => { const v = runU(c) * n, k = Math.floor(v); return { k: k % n, u: v - k }; };
export const NOW = 2026;

// ---------- the world of states (the UN; the Montevideo Convention, 1933; the Peace of Westphalia, 1648) ----------
export const UN = { members: 193, observers: ["教廷", 'Palestine'], founded: 1945, founders: 51 };
export const WESTPHALIA = 1648, MONTEVIDEO = 1933;
export const CRITERIA = ["固定的人口", "明確的領土", "政府", "與其他國家建立關係的能力"];
export const LANDER = 16;   // Germany's states since unity in 1990
// the cover lights the states the chapter visits, a turn each (Natural Earth names on the map)
export const COVER = [
  { country: 'Japan', name: 'Japan', what: "接近民族國家" },
  { country: 'United Kingdom', name: "英國", what: "由四個民族組成的多民族國家" },
  { country: 'S. Sudan', name: "南蘇丹", what: "最新的聯合國會員國,2011 年" },
  { country: 'Germany', name: 'Germany', what: `由 ${LANDER} 個邦組成的聯邦國家` },
  { country: 'France', name: 'France', what: "由巴黎治理的單一制國家" },
  { country: 'Indonesia', name: 'Indonesia', what: "由數千座島嶼組成的分裂國家" },
];
export const coverNow = c => COVER[turn(c, COVER.length).k];

// ---------- 4.1 nations and states: the Kurds ----------
// The Kurds: estimates of their number vary widely (Britannica and the CIA World Factbook give figures from about 25 to
// 40 million); most live where Turkey, Iraq, Iran and Syria meet. The Kurdistan Region of Iraq is autonomous under Iraq's
// 2005 constitution; its non-binding independence referendum of 25 September 2017 returned 92.7% yes (Iraqi Kurdish
// electoral commission), and Baghdad rejected it.
export const KURDS = { lo: 25, hi: 40, states: ['Turkey', 'Iraq', 'Iran', 'Syria'], krg: 2005, vote: 2017, yes: 92.7 };
// approximate outlines [lon, lat]: Kurdish-majority lands (after common ethnographic maps) and the Kurdistan Region of Iraq
export const KURDISTAN = [[36.6, 36.8], [37.5, 37.9], [38.5, 38.9], [39.5, 39.6], [41.0, 40.0], [42.5, 40.3], [43.6, 39.9], [44.5, 39.5], [44.8, 38.6], [45.2, 37.9],
  [46.0, 36.9], [46.9, 36.0], [47.6, 34.9], [47.4, 33.9], [46.4, 33.6], [45.6, 34.3], [44.9, 34.6], [44.0, 35.2], [43.3, 35.9], [42.3, 36.3], [41.2, 36.6], [40.2, 36.8], [39.0, 36.6], [38.0, 36.7]];
export const KRG = [[42.4, 37.1], [43.0, 37.4], [44.3, 37.3], [44.9, 36.8], [45.9, 35.9], [46.2, 35.2], [45.7, 34.7], [45.0, 35.0], [44.3, 35.6], [43.4, 36.0], [42.8, 36.6]];
// the five kinds of fit between nation and state, as the diagrams draw them: platforms are states, pawns people
// (pal: the nation), a raised block an autonomous region
export const KINDS = [
  { key: 'nstate', name: "民族國家", eg: "日本、冰島", states: 1, nations: ['red'] },
  { key: 'multinational', name: "多民族國家", eg: "英國、俄羅斯", states: 1, nations: ['red', 'blue', 'dark', 'paper'] },
  { key: 'multistate', name: "跨國民族", eg: "北韓與南韓的韓國人", states: 2, nations: ['red'] },
  { key: 'stateless', name: "無國家民族", eg: "庫德人、巴斯克人", states: 4, nations: ['red', 'paper'] },
  { key: 'autonomous', name: "自治區", eg: "伊拉克的庫德斯坦地區、格陵蘭", states: 1, nations: ['blue', 'paper'] },
];
export const kindNow = c => KINDS[turn(c, KINDS.length).k];

// ---------- 4.2 colonialism and independence: Africa, 1914 to 2011 (Britannica; the dates are independence days) ----------
// The Berlin Conference (1884–1885) set the rules for the European partition. In 1914 only Ethiopia and Liberia were
// independent (Italy occupied Ethiopia 1936–1941); South Africa was a self-governing British dominion from 1910 (fully
// sovereign under the Statute of Westminster, 1931). `by` is the colonial power in 1914: German colonies passed to
// Britain, France, Belgium and South Africa as League of Nations mandates after World War I. Eritrea, an Italian colony
// to 1941, was joined to Ethiopia in 1952–1962 and won independence from it in 1993; South Sudan seceded from Sudan in
// 2011. Western Sahara, Spanish to 1975, is a non-self-governing territory, most of it held by Morocco. Somaliland
// (British) and Italian Somaliland became independent and united as Somalia in 1960. [power in 1914, independence, the
// holder after (a League mandate from 1919, or the African state it was part of: 'part')].
export const BERLIN = [1884, 1885];
export const AFRICA = {
  'Egypt': ["英國", 1922], 'Sudan': ["英國", 1956], 'Libya': ['Italy', 1951], 'Tunisia': ['France', 1956], 'Morocco': ['France', 1956], 'Algeria': ['France', 1962],
  'Ghana': ["英國", 1957], 'Guinea': ['France', 1958], 'Cameroon': ['Germany', 1960, 'France'], 'Togo': ['Germany', 1960, 'France'], 'Madagascar': ['France', 1960], 'Dem. Rep. Congo': ['Belgium', 1960],
  'Somalia': ['Italy', 1960], 'Somaliland': ["英國", 1960], 'Benin': ['France', 1960], 'Niger': ['France', 1960], 'Burkina Faso': ['France', 1960], "Côte d'Ivoire": ['France', 1960],
  'Chad': ['France', 1960], 'Central African Rep.': ['France', 1960], 'Congo': ['France', 1960], 'Gabon': ['France', 1960], 'Senegal': ['France', 1960], 'Mali': ['France', 1960],
  'Nigeria': ["英國", 1960], 'Mauritania': ['France', 1960], 'Sierra Leone': ["英國", 1961], 'Tanzania': ['Germany', 1961, "英國"], 'Uganda': ["英國", 1962], 'Rwanda': ['Germany', 1962, 'Belgium'],
  'Burundi': ['Germany', 1962, 'Belgium'], 'Kenya': ["英國", 1963], 'Malawi': ["英國", 1964], 'Zambia': ["英國", 1964], 'Gambia': ["英國", 1965], 'Botswana': ["英國", 1966],
  'Lesotho': ["英國", 1966], 'eSwatini': ["英國", 1968], 'Eq. Guinea': ['Spain', 1968], 'Guinea-Bissau': ['Portugal', 1974], 'Mozambique': ['Portugal', 1975], 'Angola': ['Portugal', 1975],
  'São Tomé and Principe': ['Portugal', 1975], 'Djibouti': ['France', 1977], 'Zimbabwe': ["英國", 1980], 'Namibia': ['Germany', 1990, 'South Africa'], 'Eritrea': ['Italy', 1993, 'Ethiopia', 1952, 'part'], 'S. Sudan': ["英國", 2011, 'Sudan', 1956, 'part'],
  'Ethiopia': [null, 0], 'Liberia': [null, 0], 'South Africa': ["英國", 1910], 'W. Sahara': ['Spain', Infinity],
};
// who held a territory in a year
// part of an independent African state before its own independence (Eritrea in Ethiopia, South Sudan in Sudan)
export const partOf = (c, y) => { const a = AFRICA[c]; return a[4] === 'part' && y >= a[3]; };
export const holder = (c, y) => { const a = AFRICA[c]; return a[2] && y >= (a[3] || 1919) ? a[2] : a[0]; };
export const EMPIRES = ["英國", 'France', 'Germany', 'Belgium', 'Portugal', 'Italy', 'Spain'];
// the states the counts are of: Somaliland is counted inside Somalia, Western Sahara never became a state
export const AF_STATES = Object.keys(AFRICA).filter(k => k !== 'Somaliland' && k !== 'W. Sahara');
export const afFree = y => AF_STATES.filter(k => AFRICA[k][1] <= y).length;
export const afYear = c => yearOf(c, 1914, 2014);
export const YEAR_OF_AFRICA = 1960;
export const inYear = y => AF_STATES.filter(k => AFRICA[k][1] === y);

// ---------- 4.3 power and territoriality: choke points (EIA, World Oil Transit Chokepoints) ----------
// [lon, lat]. Hormuz: about 20 million barrels of oil a day in 2024, about a fifth of world petroleum liquids
// consumption (EIA, 2025). Suez opened 1869, Panama 1914; the Ever Given blocked Suez for six days in March 2021.
export const CHOKE = [
  { key: 'hormuz', name: "荷莫茲海峽", lon: 56.4, lat: 26.5, what: "每天約 20 百萬桶石油(2024 年),占全世界用量的五分之一;伊朗在一岸" },
  { key: 'malacca', name: "麻六甲海峽", lon: 100.5, lat: 3.0, what: "從印度洋到東亞最短的海上航線" },
  { key: 'mandeb', name: "曼德海峽", lon: 43.4, lat: 12.6, what: "紅海的出口;自 2023 年底起,青年運動(Houthi)的攻擊使船隻繞道非洲" },
  { key: 'suez', name: "蘇伊士運河", lon: 32.5, lat: 30.3, what: "1869 年開通;1956 年埃及將其國有化;2021 年長賜號(Ever Given)堵塞了六天" },
  { key: 'bosporus', name: "博斯普魯斯海峽", lon: 29.0, lat: 41.1, what: "俄羅斯的黑海港口經由土耳其的海峽通往世界" },
  { key: 'gibraltar', name: "直布羅陀海峽", lon: -5.6, lat: 36.0, what: "地中海通往大西洋的門戶" },
  { key: 'panama', name: "巴拿馬運河", lon: -79.7, lat: 9.1, what: "1914 年開通;美國管理到 1999 年,現在由巴拿馬管理" },
];
export const HORMUZ = { mbd: 20, share: 20, year: 2024 };   // million barrels a day; % of world petroleum liquids consumption
export const chokeNow = c => CHOKE[turn(c, CHOKE.length).k];
// tanker routes [lon, lat], drawn through the choke points; ships: tankers on each at once, laps a run
export const ROUTES = [
  { key: 'east', name: "波斯灣到東亞", ships: 3, laps: 1, pts: [[50.3, 26.8], [56.4, 26.3], [60, 22], [70, 14], [80.5, 5.5], [94, 6], [100.5, 3.0], [104.2, 1.2], [110, 8], [116, 18], [121.8, 30.8]] },
  { key: 'west', name: "波斯灣到歐洲", ships: 3, laps: 1, pts: [[50.3, 26.8], [56.4, 26.3], [58, 21], [51, 13], [43.4, 12.6], [38.5, 20], [32.5, 30.3], [27, 33.5], [12, 37.5], [-5.6, 36.0], [-10, 41], [-6, 47.5], [4.0, 52.0]] },
  { key: 'panama', name: "美國墨西哥灣沿岸經巴拿馬", ships: 2, laps: 1, pts: [[-93.9, 29.6], [-88, 25.5], [-85.5, 21.8], [-80, 14], [-79.7, 9.1], [-84, 6], [-100, 12], [-128, 22]] },
];
// a shatterbelt: the Middle East, contested by outside powers (Saul Cohen); Natural Earth names on the world map
export const SHATTER = ['Egypt', 'Syria', 'Iraq', 'Jordan', 'Iran', 'Saudi Arabia', 'Yemen', 'Oman', 'United Arab Emirates', 'Qatar'];

// ---------- 4.4 boundary types: six panels, each a real boundary (map key, crop [lon0, lon1, lat0, lat1], sides) ----------
// US–Canada: the 49th parallel was set west from the Lake of the Woods in 1818 and to the Pacific in 1846, before most
// settlement. China–Vietnam: a boundary that grew with centuries of settlement, fixed by a treaty in 1999. India–
// Pakistan: the Radcliffe Line of 1947, drawn on religion (East Pakistan became Bangladesh in 1971). Korea: the 38th
// parallel, chosen by the United States and the Soviet Union in 1945 (today's line is the 1953 armistice line).
// Germany: the inner German border, 1949–1990, now a relic. Egypt–Sudan: the 22nd parallel, set in 1899.
export const BTYPES = [
  { key: 'antecedent', name: 'antecedent', eg: "美國–加拿大", when: '1818–1846', note: "在大多數人定居這片土地之前就劃定", map: 'atlantic', crop: [-126, -84, 37, 60], red: ['USA'], blue: ['Canada'] },
  { key: 'subsequent', name: 'subsequent', eg: 'China–Vietnam', when: "1999 年的條約", note: "在定居之後、文化成形時劃定", map: 'asia', crop: [99, 113, 16, 27], red: ['Vietnam'], blue: ['China'] },
  { key: 'consequent', name: 'consequent', eg: 'India–Pakistan', when: '1947', note: "依宗教分隔民族而劃定", map: 'islam', crop: [60, 92, 19, 37.5], red: ['India'], blue: ['Pakistan', 'Bangladesh'] },
  { key: 'superimposed', name: 'superimposed', eg: "北韓–南韓", when: '1945', note: "由外部強權強加", map: 'asia', crop: [123, 132, 33, 43.5], red: ['North Korea'], blue: ['South Korea'] },
  { key: 'relic', name: 'relic', eg: "東德–西德", when: '1949–1990', note: "已不再發揮邊界的作用", map: 'europe', crop: [5.5, 15.5, 47, 55.2], red: ['east'], blue: ['west'] },
  { key: 'geometric', name: 'geometric', eg: 'Egypt–Sudan', when: '1899', note: "一條直線:北緯 22 度線", map: 'africa', crop: [19, 38, 16, 32.5], red: ['Egypt'], blue: ['Sudan'] },
];
// the former East Germany (approximate outline along the inner German border)
export const EAST_DE = [[10.9, 54.4], [10.75, 53.9], [10.6, 53.4], [11.3, 53.0], [11.0, 52.5], [10.6, 51.95], [10.2, 51.4], [9.9, 50.9], [10.1, 50.5], [10.8, 50.25],
  [11.9, 50.4], [12.3, 50.2], [15.1, 50.9], [14.8, 51.5], [14.6, 52.6], [14.2, 53.3], [14.3, 54.6]];
export const btypeNow = c => turn(c, BTYPES.length);
export const INNER = { from: 1949, to: 1990, wall: [1961, 1989] };
export const EGYPT_SUDAN = 22, US_CANADA = 49;

// ---------- 4.5 the function of boundaries: the four stages, and the zones of the sea (UNCLOS, 1982; in force 1994) ----------
export const STAGES = [
  { key: 'defined', name: 'defined', what: "寫在條約中,使用法律語言" },
  { key: 'delimited', name: 'delimited', what: "畫在地圖上" },
  { key: 'demarcated', name: 'demarcated', what: "在地面上標示:界柱、圍籬、圍牆" },
  { key: 'administered', name: 'administered', what: "有執行:邊境哨所、海關、護照" },
];
export const stageNow = c => STAGES[turn(c, STAGES.length).k];
export const NMI = 1.852;   // km in a nautical mile (exact, by international agreement)
export const UNCLOS = { signed: 1982, force: 1994, terr: 12, contig: 24, eez: 200, shelf: 350 };
export const zoneAt = d => d <= UNCLOS.terr ? "領海" : d <= UNCLOS.contig ? "鄰接區" : d <= UNCLOS.eez ? "專屬經濟海域" : "公海";
// the ship sails out from the coast to 240 nmi once a run (and fades, to start again at the coast)
export const SEA = { far: 240 };
export const shipAt = c => SEA.far * smooth(0.04, 0.94, runU(c));

// ---------- 4.6 internal boundaries: one state, three maps (hypothetical voters) ----------
// 50 voters on a 10 × 5 grid: the four western columns vote red (20, 40%), the rest blue (30, 60%). Five districts of ten.
export const GRID = { cols: 10, rows: 5, seats: 5 };
export const voter = (r, c) => c < 4 ? 'red' : 'blue';
// each plan: the district (0–4) of every cell, row by row
const plan = f => Array.from({ length: GRID.rows }, (_, r) => Array.from({ length: GRID.cols }, (_, c) => f(r, c)));
const B = [
  '0000000044',
  '0011111144',
  '1111444444',
  '2222222233',
  '2233333333',
];
export const PLANS = [
  { key: 'fair', name: "緊湊的選區", how: "各有兩欄:席次隨得票而定", d: plan((r, c) => Math.floor(c / 2)) },
  { key: 'pack', name: "紅方的傑利蠑螈劃分", how: "藍方集中在兩個選區,紅方分散而贏下三個", d: plan((r, c) => +B[r][c]) },
  { key: 'crack', name: "藍方的傑利蠑螈劃分", how: "紅方被分散到全部五個選區", d: plan(r => r) },
];
export function seats(P) {
  const n = Array.from({ length: GRID.seats }, () => ({ red: 0, blue: 0 }));
  P.d.forEach((row, r) => row.forEach((d, c) => n[d][voter(r, c)]++));
  return { districts: n, red: n.filter(x => x.red > x.blue).length, blue: n.filter(x => x.blue > x.red).length };
}
export const VOTES = { red: 20, blue: 30 };
export const planNow = c => turn(c, PLANS.length);
// US House: 435 seats reapportioned after every census (Census Bureau, 2020 apportionment)
export const HOUSE = { seats: 435, gained: { Texas: 2, Colorado: 1, Florida: 1, Montana: 1, 'North Carolina': 1, Oregon: 1 }, lost: ["加利福尼亞", "伊利諾州", "密西根州", "紐約", "俄亥俄州", "賓夕法尼亞", "西維吉尼亞"] };
export const GERRY = 1812;

// ---------- 4.7 forms of governance (Forum of Federations; constitutions) ----------
// federations on the world map (Natural Earth names); Comoros, Micronesia and St Kitts and Nevis are too small for it
export const FEDERAL = ['USA', 'Canada', 'Mexico', 'Brazil', 'Argentina', 'Venezuela', 'Germany', 'Austria', 'Switzerland', 'Belgium', 'Bosnia and Herz.', 'Russia',
  'India', 'Pakistan', 'Nepal', 'Malaysia', 'Australia', 'Nigeria', 'Ethiopia', 'Sudan', 'S. Sudan', 'Somalia', 'Iraq', 'United Arab Emirates'];
export const FED_SMALL = ["葛摩", "密克羅尼西亞", "聖克里斯多福及尼維斯"];
// unitary states that have devolved power to regions of their own
export const DEVOLVED = [
  { country: 'United Kingdom', what: "蘇格蘭與威爾斯的議會和北愛爾蘭的議會,1998–1999 年" },
  { country: 'Spain', what: "17 個自治區,依據 1978 年憲法" },
  { country: 'Italy', what: "20 個大區,其中 5 個享有特別自治權" },
  { country: 'China', what: "5 個自治區(西藏、新疆……)以及香港和澳門" },
  { country: 'Greenland', what: "丹麥境內的自治,2009 年" },
];
// the two models: the centre and four regions; power runs along each link, down only (unitary) or both ways (federal)
export const GOV = { regions: 4, pulses: 3 };

// ---------- 4.8 devolutionary factors: Europe (Britannica; the referendums' official results) ----------
export const FACTORS = ["自然地理", "族群分離主義", 'terrorism', "經濟與社會問題", 'irredentism'];
// poly: approximate outline [lon, lat]; in: the state(s) its tiles belong to; f: the factors (indices into FACTORS)
export const DEVO = [
  { key: 'scotland', name: "蘇格蘭", in: ['United Kingdom'], f: [1, 3], what: "1999 年起設有議會;2014 年的公投,獨立失敗,44.7% 贊成,55.3% 反對", poly: [[-7.8, 54.6], [-3.1, 54.95], [-2.0, 55.8], [-1.5, 58.9], [-7.8, 58.9]] },
  { key: 'nireland', name: "北愛爾蘭", in: ['United Kingdom'], f: [1, 2], what: "北愛爾蘭衝突(Troubles),1968–1998 年:約 3,500 人死亡;以 1998 年的《耶穌受難日協議》結束", poly: [[-8.3, 54.0], [-5.3, 54.0], [-5.3, 55.4], [-8.3, 55.4]] },
  { key: 'basque', name: "巴斯克地區", in: ['Spain', 'France'], f: [1, 2], what: "ETA 的行動造成 800 多人死亡;2018 年解散", poly: [[-3.5, 42.4], [-1.0, 42.4], [-1.0, 43.6], [-3.5, 43.6]] },
  { key: 'catalonia', name: "加泰隆尼亞", in: ['Spain'], f: [1, 3], what: "有自己的語言;較富裕的地區,繳出的比拿回的多;2017 年的公投被判定違法", poly: [[0.2, 40.5], [3.4, 40.5], [3.4, 42.9], [0.2, 42.9]] },
  { key: 'flanders', name: "法蘭德斯", in: ['Belgium'], f: [1, 3], what: "說荷蘭語,比說法語的瓦隆尼亞富裕;比利時於 1993 年成為聯邦制", poly: [[2.4, 50.75], [6.0, 50.75], [6.0, 51.6], [2.4, 51.6]] },
  { key: 'corsica', name: "科西嘉", in: ['France'], f: [0, 1], what: "距離法國 170 公里的島嶼,有自己的語言;FLNC 自 1976 年起發動爆炸攻擊", poly: [[8.4, 41.2], [9.7, 41.2], [9.7, 43.1], [8.4, 43.1]] },
  { key: 'kosovo', name: 'Kosovo', in: ['Kosovo'], f: [1], what: "阿爾巴尼亞人占多數;2008 年宣布脫離塞爾維亞獨立" },
  { key: 'crimea', name: "克里米亞", in: ['Russia', 'Ukraine'], f: [4], what: "2014 年被俄羅斯從烏克蘭併吞,理由是其說俄語的居民", poly: [[32.4, 44.3], [36.7, 44.3], [36.7, 46.2], [32.4, 46.2]] },
];
export const SCOT = { y: 2014, yes: 44.7, no: 55.3, parl: 1999 };
export const devoNow = c => turn(c, DEVO.length);

// ---------- 4.9 challenges to sovereignty: the EU grows; new states from the breakups (the EU; the UN) ----------
// EU (EEC to 1993) members by accession: the six from 1958 (the Treaty of Rome took effect 1 January); East Germany
// joined with German unity in 1990; the United Kingdom left on 31 January 2020. Luxembourg and Malta are too small for the map.
export const EU = { 1958: ['Belgium', 'France', 'Germany', 'Italy', 'Luxembourg', 'Netherlands'], 1973: ['Denmark', 'Ireland', 'United Kingdom'], 1981: ['Greece'],
  1986: ['Spain', 'Portugal'], 1995: ['Austria', 'Finland', 'Sweden'], 2004: ['Cyprus', 'Czechia', 'Estonia', 'Hungary', 'Latvia', 'Lithuania', 'Malta', 'Poland', 'Slovakia', 'Slovenia'],
  2007: ['Bulgaria', 'Romania'], 2013: ['Croatia'] };
export const LEFT = { 'United Kingdom': 2020 };
export const EAST_JOIN = 1990;
export const euJoin = Object.fromEntries(Object.entries(EU).flatMap(([y, cs]) => cs.map(c => [c, +y])));
export const euCount = y => Object.entries(euJoin).filter(([c, j]) => j <= y && !(LEFT[c] <= y)).length;
// the states born of the Soviet, Yugoslav and Czechoslovak breakups, by the year each became independent (on the map)
export const NEW = { 'Estonia': 1991, 'Latvia': 1991, 'Lithuania': 1991, 'Belarus': 1991, 'Ukraine': 1991, 'Moldova': 1991, 'Georgia': 1991, 'Armenia': 1991, 'Azerbaijan': 1991,
  'Kazakhstan': 1991, 'Slovenia': 1991, 'Croatia': 1991, 'Macedonia': 1991, 'Bosnia and Herz.': 1992, 'Czechia': 1993, 'Slovakia': 1993, 'Montenegro': 2006, 'Kosovo': 2008 };
export const USSR = { end: 1991, republics: 15 };
export const YUGO = { from: 1991, states: 7 };   // Slovenia, Croatia, Bosnia and Herzegovina, Serbia, Montenegro, North Macedonia, Kosovo
export const SSUDAN = { vote: 2011, yes: 98.83, free: 2011 };   // January 2011 referendum; independent 9 July 2011
export const euYear = c => yearOf(c, 1950, NOW);
export const newCount = y => Object.values(NEW).filter(v => v <= y).length;
// supranational organizations: founded, members as of 2026
export const SUPRA = [
  { key: 'un', name: "聯合國", y: 1945, n: 193 },
  { key: 'nato', name: "北約", y: 1949, n: 32, note: "芬蘭於 2023 年加入,瑞典於 2024 年加入" },
  { key: 'eu', name: "歐洲聯盟", y: 1993, n: 27, note: "自 1958 年起的歐洲經濟共同體(EEC)" },
  { key: 'asean', name: "ASEAN", y: 1967, n: 11, note: "東帝汶於 2025 年加入" },
  { key: 'au', name: "非洲聯盟", y: 2002, n: 55, note: "自 1963 年起的非洲統一組織" },
  { key: 'arctic', name: "北極理事會", y: 1996, n: 8 },
];
export const supra = k => SUPRA.find(s => s.key === k);

// ---------- 4.10 centrifugal and centripetal forces (a hypothetical balance, to show the model) ----------
// each force's pull, on a 0–10 scale, swings with its own whole number of cycles a run, so the loop closes; the state
// cracks while the centrifugal pull outweighs the centripetal
export const FORCES = [
  { key: 'ethnic', name: "族群民族主義", pal: 'red', base: 3.0, amp: 1.6, n: 1, ph: 0.0 },
  { key: 'uneven', name: "發展不均", pal: 'red', base: 2.8, amp: 1.0, n: 2, ph: 0.6 },
  { key: 'stateless', name: "無國家民族、分離主義", pal: 'red', base: 2.4, amp: 1.2, n: 1, ph: 0.3 },
  { key: 'nationalism', name: "民族主義、共同認同", pal: 'blue', base: 3.1, amp: 1.0, n: 1, ph: 3.4 },
  { key: 'infra', name: "共同的基礎建設", pal: 'blue', base: 2.9, amp: 0.6, n: 3, ph: 1.0 },
  { key: 'institutions', name: "共同的制度:學校、法院、軍隊", pal: 'blue', base: 2.6, amp: 0.8, n: 2, ph: 2.0 },
];
export const pull = (f, c) => f.base + f.amp * Math.sin(TAU * f.n * c / RUN + f.ph);
export const sums = c => {
  let out = 0, inn = 0;
  for (const f of FORCES) (f.pal === 'red' ? (out += pull(f, c)) : (inn += pull(f, c)));
  return { out, inn, net: inn - out };
};
export const INTERSTATE = 1956;   // the Federal-Aid Highway Act
