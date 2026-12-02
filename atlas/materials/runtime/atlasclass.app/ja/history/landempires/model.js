// Land-based empires, c. 1450–1750: every date, number and name the pages, plates, readouts and questions use, and the
// clock of each scene. Pure functions; every loop closes on its scene's run. Dates: Britannica and the standard
// textbook chronology; areas: Taagepera's estimates as tabulated in Wikipedia's "List of largest empires"; Russia's
// population: Wikipedia, "Tsardom of Russia". The territories are schematic: regions of rule by modern country and a
// few lines of latitude and longitude, each spreading from a seed between two dates. Where historians differ the pages say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));

export const PERIOD = { from: 1450, to: 1750, examShare: '12–15%' };

// ---------- the five empires (pow keys) and their rulers ----------
export const EMP = {
  ot: { name: "オスマン", full: "オスマン帝国", capital: "イスタンブール", faith: "スンナ派イスラーム", pal: 'red' },
  sa: { name: "サファヴィー", full: "サファヴィー朝", capital: "タブリーズ、のちカズヴィーン、のちイスファハーン", faith: "シーア派(十二イマーム派)イスラーム", pal: 'red' },
  mu: { name: "ムガル", full: "ムガル帝国", capital: "アグラ、ファテープル・シークリー、ラホール、デリー", faith: "スンナ派イスラーム(多数派はヒンドゥー教徒)", pal: 'red' },
  qi: { name: "清", full: "清朝", capital: "北京", faith: "儒教の国家、満洲人の支配者、チベット仏教の庇護者", pal: 'blue' },
  ru: { name: "ロシア", full: "ロシア(モスクワ大公国、のちロシア帝国)", capital: "モスクワ、のちサンクトペテルブルク", faith: "正教会キリスト教", pal: 'dark' },
};
export const RULERS = {
  mehmed: { name: "メフメト2世", r: [1451, 1481], emp: 'ot' }, selim: { name: "セリム1世", r: [1512, 1520], emp: 'ot' }, suleyman: { name: "スレイマン1世", r: [1520, 1566], emp: 'ot' },
  ismail: { name: "イスマーイール1世", r: [1501, 1524], emp: 'sa' }, abbas: { name: "アッバース1世", r: [1588, 1629], emp: 'sa' },
  babur: { name: "バーブル", r: [1526, 1530], emp: 'mu' }, akbar: { name: "アクバル", r: [1556, 1605], emp: 'mu' }, shahjahan: { name: "シャー・ジャハーン", r: [1628, 1658], emp: 'mu' }, aurangzeb: { name: "アウラングゼーブ", r: [1658, 1707], emp: 'mu' },
  kangxi: { name: "康熙帝", r: [1661, 1722], emp: 'qi' }, qianlong: { name: "乾隆帝", r: [1735, 1796], emp: 'qi' },
  ivan3: { name: "イヴァン3世", r: [1462, 1505], emp: 'ru' }, ivan4: { name: "イヴァン4世", r: [1533, 1584], emp: 'ru' }, peter: { name: "ピョートル1世", r: [1682, 1725], emp: 'ru' },
};
export const reign = k => `${RULERS[k].r[0]}–${RULERS[k].r[1]}`;

// ---------- the period's events (pow: who acted) ----------
export const EVENTS = [
  { y: 1453, pow: 'ot', short: "コンスタンティノープル", text: "コンスタンティノープル、メフメト2世の大砲で陥落" },
  { y: 1480, pow: 'ru', short: "ウグラ川", text: "イヴァン3世、キプチャク=ハン国への貢納をやめる" },
  { y: 1501, pow: 'sa', short: "イスマーイール", text: "イスマーイール1世、タブリーズでシャーとなりイランをシーア派にする" },
  { y: 1514, pow: 'ot', short: "チャルディラーン", text: "オスマン帝国の火器がチャルディラーンでサファヴィー朝を破る" },
  { y: 1517, pow: 'ot', short: "カイロ", text: "オスマン帝国、マムルーク朝のエジプトを征服" },
  { y: 1526, pow: 'mu', short: "パーニーパット", text: "バーブルがパーニーパットで勝利、オスマン帝国がモハーチで勝利" },
  { y: 1529, pow: 'ot', short: "ウィーン", text: "スレイマンのウィーン包囲は失敗" },
  { y: 1547, pow: 'ru', short: 'tsar', text: "イヴァン4世、ツァーリに即位" },
  { y: 1552, pow: 'ru', short: "カザン", text: "イヴァン4世、カザンを奪う(アストラハンは1556年)" },
  { y: 1556, pow: 'mu', short: "アクバル", text: "アクバル、ムガル皇帝となる" },
  { y: 1582, pow: 'ru', short: "シビル", text: "イェルマークのコサック、シビル=ハン国を奪う" },
  { y: 1598, pow: 'sa', short: "イスファハーン", text: "アッバース1世、イスファハーンを都とする" },
  { y: 1616, pow: 'qi', short: "後金", text: "ヌルハチ、満洲人の後金を建てる" },
  { y: 1639, pow: 'ru', short: "太平洋", text: "コサック、太平洋に達する" },
  { y: 1644, pow: 'qi', short: "北京", text: "満洲人、北京を占領:清の成立" },
  { y: 1654, pow: 'ru', short: "ペレヤスラフ", text: "ウクライナのコサック、ツァーリに従う" },
  { y: 1683, pow: 'qi', short: "台湾", text: "清、台湾を征服;オスマン帝国、ウィーン攻略に失敗" },
  { y: 1689, pow: 'ru', short: "ネルチンスク", text: "ネルチンスク条約:ロシアと清の国境" },
  { y: 1699, pow: 'ot', short: "カルロヴィッツ", text: "カルロヴィッツ条約:オスマン帝国、ハンガリーを割譲" },
  { y: 1707, pow: 'mu', short: "アウラングゼーブ", text: "アウラングゼーブ死去、ムガル帝国は衰退へ" },
  { y: 1721, pow: 'ru', short: 'empire', text: "ピョートル1世、ロシア帝国を宣言" },
  { y: 1722, pow: 'sa', short: "アフガン人", text: "アフガン人の反乱軍、イスファハーンを占領" },
  { y: 1736, pow: 'sa', short: "ナーディル", text: "ナーディル=シャー、サファヴィー朝を滅ぼす" },
  { y: 1739, pow: 'mu', short: "カルナール", text: "ナーディル=シャー、デリーを略奪" },
];
export const ev = s => EVENTS.find(e => e.short === s).y;
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };

// ---------- the regions each empire ruled (where: on a hex tile { country, lon, lat }). end: the years it was lost ----------
const is = (...cs) => t => cs.includes(t.country);
const IN = (t, lo0, lo1, la0, la1) => t.lon >= lo0 && t.lon < lo1 && t.lat >= la0 && t.lat < la1;
export const RULE = [
  // Ottoman
  { pow: 'ot', name: "コンスタンティノープル", d0: 1453, d1: 1453.5, seed: [28.98, 41.01], near: 0.8 },
  { pow: 'ot', name: "アナトリア西部とトラキア", d0: 1400, d1: 1400, seed: [29, 40], where: t => t.country === 'Turkey' && t.lon < 32.5 },
  { pow: 'ot', name: "ブルガリア、マケドニア、ギリシア", d0: 1400, d1: 1400, seed: [25, 42], where: is("ブルガリア", "マケドニア", "ギリシャ") },
  { pow: 'ot', name: "セルビア、ボスニア、モンテネグロ", d0: 1455, d1: 1499, seed: [20.9, 44.66], where: is("セルビア", "コソボ", "ボスニア・ヘルツェゴビナ", "モンテネグロ") },
  { pow: 'ot', name: "アナトリア中部", d0: 1461, d1: 1474, seed: [32.5, 37.9], where: t => t.country === 'Turkey' && t.lon < 38 },
  { pow: 'ot', name: "アルバニア", d0: 1468, d1: 1479, seed: [19.8, 41.3], where: is("アルバニア") },
  { pow: 'ot', name: "クリミア(属国のハン国)", d0: 1475, d1: 1476, seed: [35.38, 45.03], where: t => t.country === 'Ukraine' && t.lat < 46.3 && t.lon > 32.5 },
  { pow: 'ot', name: "ワラキアとモルダヴィア(属国)", d0: 1476, d1: 1541, seed: [26.1, 44.4], where: is("ルーマニア", "モルドバ") },
  { pow: 'ot', name: "アナトリア東部", d0: 1514, d1: 1516, seed: [38, 38.5], where: is('Turkey') },
  { pow: 'ot', name: "シリアとパレスチナ", d0: 1516, d1: 1517, seed: [37.16, 36.2], where: is("シリア", "レバノン", "イスラエル", "パレスチナ", "ヨルダン") },
  { pow: 'ot', name: "エジプト", d0: 1517, d1: 1517.6, seed: [31.24, 30.04], where: is("エジプト") },
  { pow: 'ot', name: "ヒジャーズ(メッカとメディナ)", d0: 1517, d1: 1518, seed: [39.8, 21.4], where: t => t.country === 'Saudi Arabia' && t.lon < 41 && t.lat > 19 && t.lat < 29 },
  { pow: 'ot', name: "アルジェ", d0: 1516, d1: 1529, seed: [3.06, 36.75], where: t => t.country === 'Algeria' && t.lat > 34.5 },
  { pow: 'ot', name: 'Hungary', d0: 1526, d1: 1541, e0: 1686, e1: 1699, seed: [18.68, 45.99], where: t => t.country === 'Hungary' && !(t.lat > 47.6 && t.lon < 19.5) },
  { pow: 'ot', name: "イラク", d0: 1534, d1: 1546, seed: [44.37, 33.31], where: is("イラク") },
  { pow: 'ot', name: 'Yemen', d0: 1538, d1: 1547, e0: 1630, e1: 1636, seed: [45.03, 12.8], where: t => t.country === 'Yemen' && t.lon < 46 },
  { pow: 'ot', name: "トリポリ", d0: 1551, d1: 1556, seed: [13.19, 32.89], where: t => t.country === 'Libya' && t.lat > 30 },
  { pow: 'ot', name: "キプロス", d0: 1570, d1: 1571, seed: [33.36, 35.18], where: is("キプロス", "北キプロス") },
  { pow: 'ot', name: "チュニス", d0: 1574, d1: 1575, seed: [10.18, 36.8], where: is("チュニジア") },
  // Safavid
  { pow: 'sa', name: 'Iran', d0: 1501, d1: 1510, e0: 1722, e1: 1736, seed: [46.29, 38.08], where: is('Iran', "アゼルバイジャン", "アルメニア") },
  { pow: 'sa', name: "イラク", d0: 1508, d1: 1509, e0: 1534, e1: 1535, seed: [44.37, 33.31], where: is("イラク") },
  { pow: 'sa', name: "ヘラート", d0: 1510, d1: 1511, e0: 1717, e1: 1722, seed: [62.2, 34.35], where: t => t.country === 'Afghanistan' && t.lon < 64.5 },
  // Mughal
  { pow: 'mu', name: "カブール", d0: 1504, d1: 1505, e0: 1738, e1: 1740, seed: [69.17, 34.53], where: t => t.country === 'Afghanistan' && t.lon > 67.5 && t.lat > 33.3 },
  { pow: 'mu', name: "グジャラート", d0: 1572, d1: 1573, e0: 1730, e1: 1750, seed: [72.58, 23.02], where: t => t.country === 'India' && t.lon < 73.8 && t.lat >= 20 && t.lat < 24.2 },
  { pow: 'mu', name: "カシミール", d0: 1586, d1: 1587, seed: [74.8, 34.08], where: t => ['India', 'Pakistan', "シアチェン氷河"].includes(t.country) && t.lat >= 33 && t.lon < 76.5 },
  { pow: 'mu', name: "パンジャーブ、デリー、アグラ", d0: 1526, d1: 1530, seed: [76.97, 29.39], where: t => (t.country === 'India' && IN(t, 70.5, 80.5, 26, 33)) || (t.country === 'Pakistan' && t.lon >= 69.5 && t.lat >= 28.5 && t.lat < 33) },
  { pow: 'mu', name: "ラージプターナーとマールワー", d0: 1558, d1: 1570, e0: 1730, e1: 1750, seed: [74.64, 26.45], where: t => t.country === 'India' && IN(t, 68, 80.5, 22, 26) },
  { pow: 'mu', name: "ベンガルとビハール", d0: 1574, d1: 1576, e0: 1717, e1: 1740, seed: [85.1, 25.6], where: t => t.country === 'Bangladesh' || (t.country === 'India' && t.lon >= 80.5 && t.lon < 92 && t.lat >= 21.5 && !(t.lat > 26.2 && t.lon > 89.6)) },
  { pow: 'mu', name: "シンド", d0: 1591, d1: 1592, e0: 1739, e1: 1745, seed: [67.9, 24.75], where: t => t.country === 'Pakistan' && t.lat < 28.5 && t.lon >= 66.5 },
  { pow: 'mu', name: "オリッサ", d0: 1590, d1: 1592, e0: 1741, e1: 1750, seed: [85.8, 20.3], where: t => t.country === 'India' && IN(t, 81, 88, 17.5, 21.5) },
  { pow: 'mu', name: "カーンデーシュとベラール", d0: 1595, d1: 1601, e0: 1724, e1: 1740, seed: [76.23, 21.31], where: t => t.country === 'India' && t.lat >= 19 && t.lat < 22 && t.lon < 81 },
  { pow: 'mu', name: "アフマドナガル", d0: 1633, d1: 1636, e0: 1724, e1: 1740, seed: [74.74, 19.09], where: t => t.country === 'India' && t.lat >= 17.5 && t.lat < 19 && t.lon < 81 },
  { pow: 'mu', name: "ビジャープルとゴールコンダ", d0: 1686, d1: 1687, e0: 1724, e1: 1740, seed: [75.71, 16.83], where: t => t.country === 'India' && t.lat >= 14 && t.lat < 17.5 },
  { pow: 'mu', name: "カルナータカ", d0: 1690, d1: 1700, e0: 1724, e1: 1740, seed: [79.4, 12.25], where: t => t.country === 'India' && t.lat >= 10.5 && t.lat < 14 },
  // Qing
  { pow: 'qi', name: "満洲", d0: 1616, d1: 1640, seed: [124.83, 41.7], where: t => (t.country === 'China' && t.lon >= 119 && t.lat >= 40.5) || (t.country === 'Russia' && t.lon >= 121 && t.lat < 54) },
  { pow: 'qi', name: "内モンゴル", d0: 1632, d1: 1636, seed: [111.7, 40.8], where: t => t.country === 'China' && t.lat >= 40.5 && t.lon >= 106 },
  { pow: 'qi', name: "中国本土(明の領土)", d0: 1644, d1: 1662, seed: [116.4, 39.9], where: t => t.country === 'China' && t.lat < 40.5 && (t.lon >= 103 || (t.lon >= 98 && t.lat >= 36) || (t.lon >= 97.5 && t.lat < 29)) },
  { pow: 'qi', name: "台湾", d0: 1683, d1: 1684, seed: [120.2, 23], where: is("台湾") },
  { pow: 'qi', name: "モンゴル(ハルハ)", d0: 1688, d1: 1697, seed: [113, 46.5], where: is("モンゴル") },
  { pow: 'qi', name: "チベット(保護領)", d0: 1720, d1: 1721, seed: [91.1, 29.65], where: t => t.country === 'China' && t.lat < 32 && t.lon >= 78 && t.lon < 103 },
  { pow: 'qi', name: "青海", d0: 1723, d1: 1724, seed: [101.78, 36.62], where: t => t.country === 'China' && t.lat < 39 && t.lon >= 89 && t.lon < 103 },
  // Russia (Kaliningrad, Prussian then, is left out)
  { pow: 'ru', name: "モスクワ大公国", d0: 1400, d1: 1400, seed: [37.62, 55.75], where: t => t.country === 'Russia' && IN(t, 33, 44, 53.5, 57.5) },
  { pow: 'ru', name: "イヴァン3世の獲得地:ノヴゴロド、トヴェリ、北方", d0: 1462, d1: 1505, seed: [37.62, 55.75], where: t => t.country === 'Russia' && t.lon >= 27 && t.lon < 50 && t.lat >= 52 },
  { pow: 'ru', name: "南の辺境", d0: 1503, d1: 1600, seed: [37.62, 55.75], where: t => t.country === 'Russia' && t.lon >= 27 && t.lon < 44 && t.lat >= 50 },
  { pow: 'ru', name: "カザンとアストラハン", d0: 1552, d1: 1557, seed: [49.1, 55.8], where: t => t.country === 'Russia' && t.lon >= 44 && t.lon < 56 && t.lat >= 45 },
  { pow: 'ru', name: "シベリア西部", d0: 1582, d1: 1600, seed: [68.25, 58.2], where: t => t.country === 'Russia' && t.lon >= 56 && t.lon < 75 && t.lat >= 55 },
  { pow: 'ru', name: "シベリア中部", d0: 1604, d1: 1630, seed: [84.95, 56.5], where: t => t.country === 'Russia' && t.lon >= 75 && t.lon < 100 && t.lat >= 52 },
  { pow: 'ru', name: "太平洋に至るシベリア東部", d0: 1632, d1: 1649, seed: [129.7, 62], where: t => t.country === 'Russia' && t.lon >= 110 && t.lat >= 54 },
  { pow: 'ru', name: "バイカル湖", d0: 1640, d1: 1666, seed: [104.3, 52.3], where: t => t.country === 'Russia' && t.lon >= 100 && t.lon < 121 && t.lat >= 49 },
  { pow: 'ru', name: "左岸ウクライナ", d0: 1654, d1: 1667, seed: [31.45, 50.07], where: t => t.country === 'Ukraine' && t.lon >= 31 && t.lat >= 48.5 },
  { pow: 'ru', name: "エストニアとリヴォニア", d0: 1710, d1: 1721, seed: [24.75, 59.44], where: t => t.country === 'Estonia' || (t.country === 'Latvia' && t.lon >= 24.5) },
  { pow: 'ru', name: "シベリア南部のステップの砦", d0: 1716, d1: 1730, seed: [73.37, 54.98], where: t => t.country === 'Russia' && t.lon >= 56 && t.lon < 100 && t.lat < 55 },
];
// lifts, so neighbouring empires of one colour still part at an inked step
export const LIFT = { ot: 0.16, sa: 0.3, mu: 0.22, qi: 0.18, ru: 0.12 };

// ---------- the cover: the five empires, year by year ----------
export const EMPS = { run: 36 };
export const coverYear = c => PERIOD.from + (PERIOD.to - PERIOD.from) * arc(frac(c / EMPS.run));
// capitals, rising in the year they became one (Moscow throughout)
export const CAPITALS = [
  { name: "モスクワ", y: 1400, lon: 37.62, lat: 55.75, pow: 'ru' },
  { name: "イスタンブール", y: 1453, lon: 28.98, lat: 41.01, pow: 'ot' },
  { name: "タブリーズ", y: 1501, lon: 46.29, lat: 38.08, end: 1598, pow: 'sa' },
  { name: "イスファハーン", y: 1598, lon: 51.67, lat: 32.65, end: 1736, pow: 'sa' },
  { name: "アグラ", y: 1526, lon: 78.01, lat: 27.18, pow: 'mu' },
  { name: "北京", y: 1644, lon: 116.4, lat: 39.9, pow: 'qi' },
  { name: "サンクトペテルブルク", y: 1712, lon: 30.32, lat: 59.94, pow: 'ru' },   // founded 1703; the capital from 1712
];
// the empires standing in a year (an empire stands from its first region's date until its last region is lost)
export const rulingNow = y => Object.keys(EMP).filter(k => RULE.some(r => r.pow === k && r.d0 <= y && (r.e1 === undefined || y < r.e1)));

// ---------- 3.1 the gunpowder battles on the map of the Islamic world ----------
export const GUNS = { run: 36, recoil: 4 };   // a cannon fires every run / 9 s: 4 s
export const gunYear = c => PERIOD.from + (PERIOD.to - PERIOD.from) * arc(frac(c / GUNS.run));
// win: the side that won (pow, or 'na' for Nader Shah); lose: whom it beat
export const BATTLES = [
  { key: 'const', y: 1453, name: "コンスタンティノープル", lon: 28.98, lat: 41.01, win: 'ot', lose: "ビザンツ帝国", note: "オルバンの巨砲をはじめとするオスマン軍の砲が、約7週間の包囲の末に陸側の城壁を破る" },
  { key: 'chaldiran', y: 1514, name: "チャルディラーン", lon: 44.0, lat: 39.1, win: 'ot', lose: "サファヴィー朝", note: "オスマン軍の野戦砲とイェニチェリの火縄銃が、サファヴィー朝の騎兵を打ち破る" },
  { key: 'marj', y: 1516, name: "マルジュ=ダービク", lon: 37.3, lat: 36.5, win: 'ot', lose: "マムルーク朝", note: "オスマン軍の火力がマムルーク朝のスルタンを破る;エジプトは翌年に陥落する" },
  { key: 'mohacs', y: 1526, name: "モハーチ", lon: 18.68, lat: 45.99, win: 'ot', lose: 'Hungary', note: "スレイマンの軍がハンガリー軍を壊滅させ、国王ラヨシュ2世が戦死する" },
  { key: 'panipat', y: 1526, name: "パーニーパット", lon: 76.97, lat: 29.39, win: 'mu', lose: "イブラーヒーム=ローディー、デリーのスルタン", note: "バーブルの野戦砲と火縄銃兵は、荷車の列の陰から、戦象を連ねたはるかに大きな軍を破る" },
  { key: 'vienna', y: 1529, name: "ウィーン", lon: 16.37, lat: 48.21, win: null, lose: "オスマン帝国", note: "オスマン軍の包囲は失敗する。1683年の二度目も同じ:オスマン帝国のヨーロッパでの限界" },
  { key: 'karnal', y: 1739, name: "カルナール", lon: 76.98, lat: 29.69, win: 'na', lose: "ムガル帝国", note: "イランのナーディル=シャーがムガル軍を撃ち破り、デリーを略奪する" },
];
export const battleAt = y => { let b = null; for (const v of BATTLES) if (v.y <= y + 1e-6) b = v; return b; };

// ---------- 3.2 administration ----------
export const ADMIN = { run: 24, boys: 6, sacks: 3 };   // six boys walk each run; a harvest is split three times a run
export const DEVSHIRME = { firstRecord: 1438, ages: [8, 20], muslimsAdmitted: 1594, endedBy: 1648 };   // levies every few years; Muslims allowed into the corps 1594; Christian levies had lapsed by about the 1640s
export const STATE_SHARE = 1 / 3;   // Akbar's land revenue: one-third of the average produce (the zabt, Todar Mal's survey, c. 1580)
export const TAX = { zabt: 1580, malikane: 1695, kangxiFreeze: 1712, tableOfRanks: 1722, ranks: 14, queue: 1645, versailles: 1682 };
export const TAJ = { from: 1632, to: 1653 };   // the Taj Mahal, Agra: begun 1632, the complex finished about 1653
export const tajYear = c => TAJ.from + (TAJ.to - TAJ.from) * arc(frac(c / ADMIN.run), 0.04, 0.7, 0.9);
export const boyU = (c, k) => frac(c / ADMIN.run + k / ADMIN.boys);
export const sackU = (c, k) => frac(3 * c / ADMIN.run + k / ADMIN.sacks);

// ---------- 3.3 belief systems: the faith of each ruling state, 1490–1650 ----------
export const FAITH = { run: 36, from: 1490, to: 1650 };
export const faithYear = c => FAITH.from + (FAITH.to - FAITH.from) * arc(frac(c / FAITH.run));
// kind: the faith; side: 'new' (red: the breakaways), 'old' (blue: the establishments), 'orth' (dark: Orthodox)
export const CREEDS = {
  protestant: { name: "プロテスタント", side: 'new' }, catholic: { name: "カトリック", side: 'old' },
  shia: { name: "シーア派イスラーム", side: 'new' }, sunni: { name: "スンナ派イスラーム", side: 'old' },
  sikh: { name: "シク教", side: 'new' }, orthodox: { name: "正教会キリスト教", side: 'orth' },
};
const CATHOLIC = ["スペイン", "ポルトガル", "フランス", "イタリア", "ベルギー", "オランダ", "ルクセンブルク", 'Germany', "オーストリア", 'Switzerland', "チェコ", "スロバキア", "ポーランド", "リトアニア", 'Latvia', 'Estonia', "アイルランド", 'United Kingdom', "デンマーク", "ノルウェー", "スウェーデン", "フィンランド", "クロアチア", "スロベニア", 'Hungary'];
export const FAITHS = [
  // the Reformation: Protestant churches established by law, region by region (Peace of Augsburg 1555; the Dutch Republic 1581)
  { creed: 'protestant', name: "ザクセンとドイツ北部", d0: 1517, d1: 1545, seed: [12.65, 51.87], where: t => t.country === 'Germany' && t.lat >= 50.3 },
  { creed: 'protestant', name: "チューリヒ、ベルン、ジュネーヴ", d0: 1523, d1: 1541, seed: [8.54, 47.37], where: t => t.country === 'Switzerland' && (t.lat > 47.1 || t.lon < 7.2) },
  { creed: 'protestant', name: "リヴォニア(リガ、タリン)", d0: 1523, d1: 1530, seed: [24.1, 56.95], where: is('Estonia', 'Latvia') },
  { creed: 'protestant', name: "スウェーデンとフィンランド", d0: 1527, d1: 1540, seed: [18.07, 59.33], where: is("スウェーデン", "フィンランド") },
  { creed: 'protestant', name: "イギリス", d0: 1534, d1: 1559, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' && t.lat < 55 && t.lon > -5.4 },
  { creed: 'protestant', name: "デンマークとノルウェー", d0: 1536, d1: 1540, seed: [12.57, 55.68], where: is("デンマーク", "ノルウェー") },
  { creed: 'protestant', name: "スコットランド", d0: 1560, d1: 1561, seed: [-3.19, 55.95], where: t => t.country === 'United Kingdom' && t.lat >= 55 },
  { creed: 'protestant', name: "オランダ共和国", d0: 1572, d1: 1581, seed: [4.9, 52.37], where: is("オランダ") },
  { creed: 'catholic', name: "カトリック圏ヨーロッパ", d0: 1400, d1: 1400, seed: [12.5, 41.9], where: t => CATHOLIC.includes(t.country) && !(t.country === 'Hungary' && t.lon > 18 && t.lat < 47.6) },
  // Shia Iran: Ismail's conversion of a mostly Sunni country, from Tabriz
  { creed: 'shia', name: "サファヴィー朝のイラン", d0: 1501, d1: 1512, seed: [46.29, 38.08], where: is('Iran', "アゼルバイジャン") },
  // the Punjab, where Guru Nanak taught (from about 1499) and Amritsar's Harmandir Sahib received the Adi Granth (1604)
  { creed: 'sikh', name: "パンジャーブ", d0: 1499, d1: 1604, seed: [75.0, 31.9], where: t => ['India', 'Pakistan'].includes(t.country) && IN(t, 71.5, 77.5, 29.5, 32.8) },
  { creed: 'sunni', name: "オスマン帝国の領土", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', "ギリシャ", "ブルガリア", "マケドニア", "セルビア", "コソボ", "ボスニア・ヘルツェゴビナ", "アルバニア", "モンテネグロ", "シリア", "レバノン", "イスラエル", "パレスチナ", "ヨルダン", "イラク", "エジプト", 'Libya', "チュニジア", 'Algeria', "キプロス", "北キプロス"].includes(t.country) || (t.country === 'Hungary' && t.lon > 18 && t.lat < 47.6) || (t.country === 'Saudi Arabia' && t.lon < 41 && t.lat > 19) },
  { creed: 'sunni', name: "サファヴィー朝以前のイラン", d0: 1400, d1: 1400, e0: 1501, e1: 1512, seed: [46.29, 38.08], where: is('Iran', "アゼルバイジャン") },
  { creed: 'sunni', name: "モロッコ、アラビア、中央アジア", d0: 1400, d1: 1400, seed: [-6.8, 34], where: is("モロッコ", "西サハラ", 'Saudi Arabia', 'Yemen', "オマーン", "アラブ首長国連邦", "カタール", "クウェート", "ウズベキスタン", "トルクメニスタン", "タジキスタン", "キルギス", 'Afghanistan') },
  { creed: 'sunni', name: "ムガル(以前はデリー)の領土", d0: 1400, d1: 1400, seed: [77.2, 28.6], where: t => t.country === 'Bangladesh' || t.country === 'Pakistan' || (t.country === 'India' && t.lat >= 21.5 && t.lon < 92 && !(t.lat > 26.2 && t.lon > 89.6) && !(t.lat > 33 && t.lon > 76.5)) },
  { creed: 'orthodox', name: 'Russia', d0: 1400, d1: 1400, seed: [37.62, 55.75], where: t => t.country === 'Russia' && t.lon >= 27 && t.lon < 60 && t.lat >= 50 },
  { creed: 'orthodox', name: "ワラキアとモルダヴィア", d0: 1400, d1: 1400, seed: [26.1, 44.4], where: is("ルーマニア", "モルドバ") },
];
// the places the page names, rising as the year reaches them
export const SITES = [
  { key: 'rome', name: "ローマ", y: 1400, lon: 12.5, lat: 41.9, creed: 'catholic' },
  { key: 'istanbul', name: "イスタンブール", y: 1400, lon: 28.98, lat: 41.01, creed: 'sunni' },
  { key: 'tabriz', name: "タブリーズ", y: 1501, lon: 46.29, lat: 38.08, creed: 'shia' },
  { key: 'wittenberg', name: "ヴィッテンベルク", y: 1517, lon: 12.65, lat: 51.87, creed: 'protestant' },
  { key: 'london', name: "ロンドン", y: 1534, lon: -0.13, lat: 51.5, creed: 'protestant' },
  { key: 'geneva', name: "ジュネーヴ", y: 1541, lon: 6.14, lat: 46.2, creed: 'protestant' },
  { key: 'trent', name: "トリエント", y: 1545, lon: 11.12, lat: 46.07, creed: 'catholic' },
  { key: 'fatehpur-sikri', name: "ファテープル=シークリー", y: 1575, lon: 77.67, lat: 27.09, creed: 'sunni' },
  { key: 'amritsar', name: "アムリトサル", y: 1604, lon: 74.87, lat: 31.63, creed: 'sikh' },
];
export const REFORM = { luther: 1517, worms: 1521, augsburg: 1555, trentFrom: 1545, trentTo: 1563, jesuits: 1540, supremacy: 1534, calvin: 1541, nantes: 1598, war: [1618, 1648] };
export const ISLAM = { ismail: 1501, chaldiran: 1514, ibadatKhana: 1575, dinIlahi: 1582, jizyaEnd: 1564, jizyaBack: 1679 };
export const SIKH = { nanak: [1469, 1539], adiGranth: 1604, arjan: 1606, khalsa: 1699 };
export const FAITH_NOW = y => FAITHS.filter(r => r.d0 > 1450 && r.d0 <= y).sort((a, b) => a.d0 - b.d0).map(r => r.name);

// ---------- 3.4 comparison: the empires on one strip, and their size ----------
export const COMP = { run: 30, from: 1450, to: 1750 };
export const compYear = c => COMP.from + (COMP.to - COMP.from) * arc(frac(c / COMP.run), 0.03, 0.85, 0.9);
// dynasties' dates (a: founded, b: ended; the strip shows 1450–1750)
export const SPANS = [
  { pow: 'ot', a: 1299, b: 1922, name: "オスマン朝、1299年ごろ〜1922年" },
  { pow: 'sa', a: 1501, b: 1736, name: "サファヴィー朝、1501〜1736年" },
  { pow: 'mu', a: 1526, b: 1857, name: "ムガル朝、1526〜1857年(1540〜1555年はスール朝の時代)" },
  { pow: 'qi', a: 1616, b: 1912, name: "1616年からの後金。1636年に清と改称;1644〜1912年に中国を支配" },
  { pow: 'ru', a: 1400, b: 1917, name: "モスクワ大公、のちにツァーリ(1547年から)と皇帝(1721年から)、1917年まで" },
];
// greatest extent, million km² (Taagepera); Russia's at 1750, a range (14–17) whose middle is drawn
export const AREA = [
  { pow: 'ot', km2: 5.2, y: 1683 }, { pow: 'sa', km2: 2.9, y: 1630 }, { pow: 'mu', km2: 4.0, y: 1690 },
  { pow: 'qi', km2: 14.7, y: 1790 }, { pow: 'ru', km2: 15.5, y: 1750, range: [14, 17] },
];
export const RUSSIA = { area1533: 2.8, area1584: 5.4, pop: [[1500, 6], [1600, 12], [1646, 14], [1719, 15.7]] };   // million km², million people
export const barU = (c, i) => { const u = frac(c / COMP.run); return smooth(0.05 + 0.1 * i, 0.15 + 0.1 * i, u) * (1 - smooth(0.92, 0.99, u)); };
