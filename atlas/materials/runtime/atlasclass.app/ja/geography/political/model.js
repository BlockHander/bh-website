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
export const UN = { members: 193, observers: ["聖座", 'Palestine'], founded: 1945, founders: 51 };
export const WESTPHALIA = 1648, MONTEVIDEO = 1933;
export const CRITERIA = ["恒久的な住民", "明確な領域", "政府", "他国と関係を結ぶ能力"];
export const LANDER = 16;   // Germany's states since unity in 1990
// the cover lights the states the chapter visits, a turn each (Natural Earth names on the map)
export const COVER = [
  { country: 'Japan', name: 'Japan', what: "国民国家に近い" },
  { country: 'United Kingdom', name: "イギリス", what: "4つのネーションからなる多民族国家" },
  { country: 'S. Sudan', name: "南スーダン", what: "国連の最も新しい加盟国、2011年" },
  { country: 'Germany', name: 'Germany', what: `${LANDER}の州（ラント）からなる連邦国家` },
  { country: 'France', name: 'France', what: "パリから運営される単一国家" },
  { country: 'Indonesia', name: 'Indonesia', what: "数千の島からなる分断国家" },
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
  { key: 'nstate', name: "国民国家", eg: "日本、アイスランド", states: 1, nations: ['red'] },
  { key: 'multinational', name: "多民族国家", eg: "イギリス、ロシア", states: 1, nations: ['red', 'blue', 'dark', 'paper'] },
  { key: 'multistate', name: "複数国家にまたがる民族", eg: "北朝鮮と韓国の朝鮮民族", states: 2, nations: ['red'] },
  { key: 'stateless', name: "国家をもたない民族", eg: "クルド人、バスク人", states: 4, nations: ['red', 'paper'] },
  { key: 'autonomous', name: "自治地域", eg: "イラクのクルディスタン地域、グリーンランド", states: 1, nations: ['blue', 'paper'] },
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
  'Egypt': ["イギリス", 1922], 'Sudan': ["イギリス", 1956], 'Libya': ['Italy', 1951], 'Tunisia': ['France', 1956], 'Morocco': ['France', 1956], 'Algeria': ['France', 1962],
  'Ghana': ["イギリス", 1957], 'Guinea': ['France', 1958], 'Cameroon': ['Germany', 1960, 'France'], 'Togo': ['Germany', 1960, 'France'], 'Madagascar': ['France', 1960], 'Dem. Rep. Congo': ['Belgium', 1960],
  'Somalia': ['Italy', 1960], 'Somaliland': ["イギリス", 1960], 'Benin': ['France', 1960], 'Niger': ['France', 1960], 'Burkina Faso': ['France', 1960], "Côte d'Ivoire": ['France', 1960],
  'Chad': ['France', 1960], 'Central African Rep.': ['France', 1960], 'Congo': ['France', 1960], 'Gabon': ['France', 1960], 'Senegal': ['France', 1960], 'Mali': ['France', 1960],
  'Nigeria': ["イギリス", 1960], 'Mauritania': ['France', 1960], 'Sierra Leone': ["イギリス", 1961], 'Tanzania': ['Germany', 1961, "イギリス"], 'Uganda': ["イギリス", 1962], 'Rwanda': ['Germany', 1962, 'Belgium'],
  'Burundi': ['Germany', 1962, 'Belgium'], 'Kenya': ["イギリス", 1963], 'Malawi': ["イギリス", 1964], 'Zambia': ["イギリス", 1964], 'Gambia': ["イギリス", 1965], 'Botswana': ["イギリス", 1966],
  'Lesotho': ["イギリス", 1966], 'eSwatini': ["イギリス", 1968], 'Eq. Guinea': ['Spain', 1968], 'Guinea-Bissau': ['Portugal', 1974], 'Mozambique': ['Portugal', 1975], 'Angola': ['Portugal', 1975],
  'São Tomé and Principe': ['Portugal', 1975], 'Djibouti': ['France', 1977], 'Zimbabwe': ["イギリス", 1980], 'Namibia': ['Germany', 1990, 'South Africa'], 'Eritrea': ['Italy', 1993, 'Ethiopia', 1952, 'part'], 'S. Sudan': ["イギリス", 2011, 'Sudan', 1956, 'part'],
  'Ethiopia': [null, 0], 'Liberia': [null, 0], 'South Africa': ["イギリス", 1910], 'W. Sahara': ['Spain', Infinity],
};
// who held a territory in a year
// part of an independent African state before its own independence (Eritrea in Ethiopia, South Sudan in Sudan)
export const partOf = (c, y) => { const a = AFRICA[c]; return a[4] === 'part' && y >= a[3]; };
export const holder = (c, y) => { const a = AFRICA[c]; return a[2] && y >= (a[3] || 1919) ? a[2] : a[0]; };
export const EMPIRES = ["イギリス", 'France', 'Germany', 'Belgium', 'Portugal', 'Italy', 'Spain'];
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
  { key: 'hormuz', name: "ホルムズ海峡", lon: 56.4, lat: 26.5, what: "1日に約20百万バレルの石油（2024年）、世界の消費の5分の1。片側の岸はイラン" },
  { key: 'malacca', name: "マラッカ海峡", lon: 100.5, lat: 3.0, what: "インド洋から東アジアへの最短の海上経路" },
  { key: 'mandeb', name: "バブ・エル・マンデブ海峡", lon: 43.4, lat: 12.6, what: "紅海の入口。2023年末からのフーシ派の攻撃で、船がアフリカを回るようになった" },
  { key: 'suez', name: "スエズ運河", lon: 32.5, lat: 30.3, what: "1869年開通。1956年にエジプトが国有化。2021年にエヴァーギヴン号が6日間ふさいだ" },
  { key: 'bosporus', name: "ボスポラス海峡", lon: 29.0, lat: 41.1, what: "ロシアの黒海の港は、トルコの海峡を通って世界へ出る" },
  { key: 'gibraltar', name: "ジブラルタル海峡", lon: -5.6, lat: 36.0, what: "地中海の大西洋への門" },
  { key: 'panama', name: "パナマ運河", lon: -79.7, lat: 9.1, what: "1914年開通。1999年までアメリカが運営し、現在はパナマが運営" },
];
export const HORMUZ = { mbd: 20, share: 20, year: 2024 };   // million barrels a day; % of world petroleum liquids consumption
export const chokeNow = c => CHOKE[turn(c, CHOKE.length).k];
// tanker routes [lon, lat], drawn through the choke points; ships: tankers on each at once, laps a run
export const ROUTES = [
  { key: 'east', name: "ペルシャ湾から東アジアへ", ships: 3, laps: 1, pts: [[50.3, 26.8], [56.4, 26.3], [60, 22], [70, 14], [80.5, 5.5], [94, 6], [100.5, 3.0], [104.2, 1.2], [110, 8], [116, 18], [121.8, 30.8]] },
  { key: 'west', name: "ペルシャ湾からヨーロッパへ", ships: 3, laps: 1, pts: [[50.3, 26.8], [56.4, 26.3], [58, 21], [51, 13], [43.4, 12.6], [38.5, 20], [32.5, 30.3], [27, 33.5], [12, 37.5], [-5.6, 36.0], [-10, 41], [-6, 47.5], [4.0, 52.0]] },
  { key: 'panama', name: "アメリカのメキシコ湾岸からパナマ経由", ships: 2, laps: 1, pts: [[-93.9, 29.6], [-88, 25.5], [-85.5, 21.8], [-80, 14], [-79.7, 9.1], [-84, 6], [-100, 12], [-128, 22]] },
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
  { key: 'antecedent', name: 'antecedent', eg: "アメリカとカナダ", when: '1818–1846', note: "人々の大半がその土地に定住する前に引かれた", map: 'atlantic', crop: [-126, -84, 37, 60], red: ['USA'], blue: ['Canada'] },
  { key: 'subsequent', name: 'subsequent', eg: 'China–Vietnam', when: "1999年の条約", note: "定住のあと、文化が形づくられるなかで引かれた", map: 'asia', crop: [99, 113, 16, 27], red: ['Vietnam'], blue: ['China'] },
  { key: 'consequent', name: 'consequent', eg: 'India–Pakistan', when: '1947', note: "宗教で人々を分けるために引かれた", map: 'islam', crop: [60, 92, 19, 37.5], red: ['India'], blue: ['Pakistan', 'Bangladesh'] },
  { key: 'superimposed', name: 'superimposed', eg: "北朝鮮と韓国", when: '1945', note: "外部の列強に押しつけられた", map: 'asia', crop: [123, 132, 33, 43.5], red: ['North Korea'], blue: ['South Korea'] },
  { key: 'relic', name: 'relic', eg: "東西ドイツ", when: '1949–1990', note: "もはや境界としては機能していない", map: 'europe', crop: [5.5, 15.5, 47, 55.2], red: ['east'], blue: ['west'] },
  { key: 'geometric', name: 'geometric', eg: 'Egypt–Sudan', when: '1899', note: "直線：北緯22度線", map: 'africa', crop: [19, 38, 16, 32.5], red: ['Egypt'], blue: ['Sudan'] },
];
// the former East Germany (approximate outline along the inner German border)
export const EAST_DE = [[10.9, 54.4], [10.75, 53.9], [10.6, 53.4], [11.3, 53.0], [11.0, 52.5], [10.6, 51.95], [10.2, 51.4], [9.9, 50.9], [10.1, 50.5], [10.8, 50.25],
  [11.9, 50.4], [12.3, 50.2], [15.1, 50.9], [14.8, 51.5], [14.6, 52.6], [14.2, 53.3], [14.3, 54.6]];
export const btypeNow = c => turn(c, BTYPES.length);
export const INNER = { from: 1949, to: 1990, wall: [1961, 1989] };
export const EGYPT_SUDAN = 22, US_CANADA = 49;

// ---------- 4.5 the function of boundaries: the four stages, and the zones of the sea (UNCLOS, 1982; in force 1994) ----------
export const STAGES = [
  { key: 'defined', name: 'defined', what: "条約に、法的な言葉で書かれる" },
  { key: 'delimited', name: 'delimited', what: "地図上に引かれる" },
  { key: 'demarcated', name: 'demarcated', what: "地上に標示される：杭、柵、壁" },
  { key: 'administered', name: 'administered', what: "実施される：国境検問所、税関、パスポート" },
];
export const stageNow = c => STAGES[turn(c, STAGES.length).k];
export const NMI = 1.852;   // km in a nautical mile (exact, by international agreement)
export const UNCLOS = { signed: 1982, force: 1994, terr: 12, contig: 24, eez: 200, shelf: 350 };
export const zoneAt = d => d <= UNCLOS.terr ? "領海" : d <= UNCLOS.contig ? "接続水域" : d <= UNCLOS.eez ? "排他的経済水域" : "公海";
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
  { key: 'fair', name: "まとまりのある選挙区", how: "各2列：議席は得票に従う", d: plan((r, c) => Math.floor(c / 2)) },
  { key: 'pack', name: "赤のゲリマンダー", how: "青を2つの選挙区に詰め込み、赤を分散させて3つで勝つ", d: plan((r, c) => +B[r][c]) },
  { key: 'crack', name: "青のゲリマンダー", how: "赤を5つの選挙区すべてに分割", d: plan(r => r) },
];
export function seats(P) {
  const n = Array.from({ length: GRID.seats }, () => ({ red: 0, blue: 0 }));
  P.d.forEach((row, r) => row.forEach((d, c) => n[d][voter(r, c)]++));
  return { districts: n, red: n.filter(x => x.red > x.blue).length, blue: n.filter(x => x.blue > x.red).length };
}
export const VOTES = { red: 20, blue: 30 };
export const planNow = c => turn(c, PLANS.length);
// US House: 435 seats reapportioned after every census (Census Bureau, 2020 apportionment)
export const HOUSE = { seats: 435, gained: { Texas: 2, Colorado: 1, Florida: 1, Montana: 1, 'North Carolina': 1, Oregon: 1 }, lost: ["カリフォルニア", "イリノイ州", "ミシガン州", "ニューヨーク", "オハイオ州", "ペンシルベニア", "ウェストバージニア"] };
export const GERRY = 1812;

// ---------- 4.7 forms of governance (Forum of Federations; constitutions) ----------
// federations on the world map (Natural Earth names); Comoros, Micronesia and St Kitts and Nevis are too small for it
export const FEDERAL = ['USA', 'Canada', 'Mexico', 'Brazil', 'Argentina', 'Venezuela', 'Germany', 'Austria', 'Switzerland', 'Belgium', 'Bosnia and Herz.', 'Russia',
  'India', 'Pakistan', 'Nepal', 'Malaysia', 'Australia', 'Nigeria', 'Ethiopia', 'Sudan', 'S. Sudan', 'Somalia', 'Iraq', 'United Arab Emirates'];
export const FED_SMALL = ["コモロ", "ミクロネシア連邦", "セントクリストファー・ネイビス"];
// unitary states that have devolved power to regions of their own
export const DEVOLVED = [
  { country: 'United Kingdom', what: "スコットランドとウェールズの議会、北アイルランドの議会、1998～1999年" },
  { country: 'Spain', what: "17の自治州、1978年憲法による" },
  { country: 'Italy', what: "20の州、うち5つは特別自治" },
  { country: 'China', what: "5つの自治区（チベット、新疆…）と香港、マカオ" },
  { country: 'Greenland', what: "デンマーク内での自治、2009年" },
];
// the two models: the centre and four regions; power runs along each link, down only (unitary) or both ways (federal)
export const GOV = { regions: 4, pulses: 3 };

// ---------- 4.8 devolutionary factors: Europe (Britannica; the referendums' official results) ----------
export const FACTORS = ["自然地理", "民族的分離主義", 'terrorism', "経済的・社会的問題", 'irredentism'];
// poly: approximate outline [lon, lat]; in: the state(s) its tiles belong to; f: the factors (indices into FACTORS)
export const DEVO = [
  { key: 'scotland', name: "スコットランド", in: ['United Kingdom'], f: [1, 3], what: "1999年から議会がある。独立は2014年の住民投票で否決、賛成44.7%、反対55.3%", poly: [[-7.8, 54.6], [-3.1, 54.95], [-2.0, 55.8], [-1.5, 58.9], [-7.8, 58.9]] },
  { key: 'nireland', name: "北アイルランド", in: ['United Kingdom'], f: [1, 2], what: "北アイルランド紛争（トラブルズ）、1968～1998年：約3,500人が死亡。1998年のベルファスト合意（聖金曜日合意）で終結", poly: [[-8.3, 54.0], [-5.3, 54.0], [-5.3, 55.4], [-8.3, 55.4]] },
  { key: 'basque', name: "バスク地方", in: ['Spain', 'France'], f: [1, 2], what: "ETAの活動で800人以上が死亡。2018年に解散", poly: [[-3.5, 42.4], [-1.0, 42.4], [-1.0, 43.6], [-3.5, 43.6]] },
  { key: 'catalonia', name: "カタルーニャ", in: ['Spain'], f: [1, 3], what: "独自の言語、受け取る以上に負担する豊かな地域、2017年の住民投票は違法とされた", poly: [[0.2, 40.5], [3.4, 40.5], [3.4, 42.9], [0.2, 42.9]] },
  { key: 'flanders', name: "フランドル", in: ['Belgium'], f: [1, 3], what: "オランダ語圏で、フランス語圏のワロンより豊か。ベルギーは1993年に連邦制へ", poly: [[2.4, 50.75], [6.0, 50.75], [6.0, 51.6], [2.4, 51.6]] },
  { key: 'corsica', name: "コルシカ島", in: ['France'], f: [0, 1], what: "フランスから170 km離れた、独自の言語をもつ島。1976年からのFLNCの爆弾事件", poly: [[8.4, 41.2], [9.7, 41.2], [9.7, 43.1], [8.4, 43.1]] },
  { key: 'kosovo', name: 'Kosovo', in: ['Kosovo'], f: [1], what: "アルバニア系が多数。2008年にセルビアからの独立を宣言" },
  { key: 'crimea', name: "クリミア", in: ['Russia', 'Ukraine'], f: [4], what: "2014年にロシアがウクライナから併合。ロシア語話者のためとして主張された", poly: [[32.4, 44.3], [36.7, 44.3], [36.7, 46.2], [32.4, 46.2]] },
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
  { key: 'un', name: "国際連合", y: 1945, n: 193 },
  { key: 'nato', name: "NATO", y: 1949, n: 32, note: "フィンランドは2023年、スウェーデンは2024年に加盟" },
  { key: 'eu', name: "欧州連合", y: 1993, n: 27, note: "1958年からEEC" },
  { key: 'asean', name: "ASEAN", y: 1967, n: 11, note: "東ティモールは2025年に加盟" },
  { key: 'au', name: "アフリカ連合", y: 2002, n: 55, note: "1963年からアフリカ統一機構" },
  { key: 'arctic', name: "北極評議会", y: 1996, n: 8 },
];
export const supra = k => SUPRA.find(s => s.key === k);

// ---------- 4.10 centrifugal and centripetal forces (a hypothetical balance, to show the model) ----------
// each force's pull, on a 0–10 scale, swings with its own whole number of cycles a run, so the loop closes; the state
// cracks while the centrifugal pull outweighs the centripetal
export const FORCES = [
  { key: 'ethnic', name: "民族ナショナリズム", pal: 'red', base: 3.0, amp: 1.6, n: 1, ph: 0.0 },
  { key: 'uneven', name: "不均等な発展", pal: 'red', base: 2.8, amp: 1.0, n: 2, ph: 0.6 },
  { key: 'stateless', name: "国家をもたない民族、分離主義", pal: 'red', base: 2.4, amp: 1.2, n: 1, ph: 0.3 },
  { key: 'nationalism', name: "ナショナリズム、共通のアイデンティティ", pal: 'blue', base: 3.1, amp: 1.0, n: 1, ph: 3.4 },
  { key: 'infra', name: "共通のインフラ", pal: 'blue', base: 2.9, amp: 0.6, n: 3, ph: 1.0 },
  { key: 'institutions', name: "共通の制度：学校、裁判所、軍隊", pal: 'blue', base: 2.6, amp: 0.8, n: 2, ph: 2.0 },
];
export const pull = (f, c) => f.base + f.amp * Math.sin(TAU * f.n * c / RUN + f.ph);
export const sums = c => {
  let out = 0, inn = 0;
  for (const f of FORCES) (f.pal === 'red' ? (out += pull(f, c)) : (inn += pull(f, c)));
  return { out, inn, net: inn - out };
};
export const INTERSTATE = 1956;   // the Federal-Aid Highway Act
