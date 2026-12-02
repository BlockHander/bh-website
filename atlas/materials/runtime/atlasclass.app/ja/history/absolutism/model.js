// Absolutism and constitutionalism, c. 1648–1815: every date, number and name the pages, plates, readouts and questions
// use, and the clock of each scene. Pure functions; every run is 30 s and every loop closes on it. Dates: Britannica
// throughout. Where historians' estimates differ (populations, the slave trade) the pages say "about" and name the source.
// The maps colour today's countries, so the historical states here are rules on a tile's country and position: a
// schematic of who held what, when, not a survey of the old borders.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
const span = (y0, y1) => c => y0 + (y1 - y0) * arc(frac(c / RUN));
const latest = (list, y) => { let e = null; for (const v of list) if (v.y <= y + 1e-6) e = v; return e; };
// a box in degrees: lon0, lon1, lat0, lat1
const bx = (t, a, b, c, d) => t.lon >= a && t.lon <= b && t.lat >= c && t.lat <= d;
const is = (t, ...cs) => cs.includes(t.country);

export const PERIOD = { from: 1648, to: 1815, examShare: '10–15%' };
export const RUN = 30;

// ---------- the cover: Europe's governments, 1610 → 1720. kind: abs an absolute monarchy (red), con a constitutional
// state or republic run by an assembly (blue), noble a monarchy the nobles' assembly ruled (dark) ----------
const BRANDENBURG = t => is(t, 'Germany', 'Poland') && bx(t, 11.2, 15.9, 51.6, 53.4);
const DUCAL = t => is(t, 'Poland', 'Russia', "リトアニア") && bx(t, 19.5, 22.9, 53.4, 55.4);   // Ducal (East) Prussia
const CLEVES = t => t.country === 'Germany' && bx(t, 6.0, 8.0, 51.1, 51.9);
const POMERANIA = t => t.country === 'Poland' && bx(t, 14.9, 17.8, 53.4, 54.85);   // Farther Pomerania, Brandenburg's from 1648
const STETTIN = t => is(t, 'Germany', 'Poland') && bx(t, 13.3, 14.95, 53.2, 54.0);    // Swedish until 1720
const SILESIA = t => t.country === 'Poland' && bx(t, 14.8, 18.9, 49.9, 51.85);
const SMOLENSK = t => t.country === 'Russia' && bx(t, 30.7, 34.6, 53.2, 55.9);
const INGRIA = t => t.country === 'Russia' && t.lon >= 23 && t.lon < 33.5 && t.lat > 58.7;   // Swedish 1617–1721
const TRANSCARPATHIA = t => t.country === 'Ukraine' && t.lon < 24.5 && t.lat < 48.6;   // Hungarian, not Polish
const PRUSSIA0 = t => BRANDENBURG(t) || DUCAL(t) || CLEVES(t);
const MUSCOVY = t => (t.country === 'Russia' && t.lon >= 23 && !SMOLENSK(t) && !INGRIA(t)) || (t.country === 'Ukraine' && t.lon >= 35.5 && t.lat >= 48);
const POLAND0 = t => (t.country === 'Poland' && t.lon >= 15 && !PRUSSIA0(t) && !POMERANIA(t) && !STETTIN(t) && !SILESIA(t)) || is(t, "リトアニア", 'Belarus')
  || (t.country === 'Ukraine' && t.lat >= 47.9 && t.lon < 35.5 && !TRANSCARPATHIA(t)) || (t.country === 'Latvia' && (t.lat < 56.85 || t.lon > 26.2)) || SMOLENSK(t);
export const REGIMES = [
  { key: 'spain', kind: 'abs', y: 1610, name: 'Spain', text: "スペイン・ハプスブルク家の王、フェリペ3世とフェリペ4世", where: t => t.country === 'Spain' },
  { key: 'habsburg', kind: 'abs', y: 1620, name: "オーストリア・ハプスブルク家", text: "白山の戦い：ハプスブルク家がボヘミア等族を打ち破る", where: t => is(t, "オーストリア", "チェコ", "スロベニア", "スロバキア") || SILESIA(t) },
  { key: 'dutch', kind: 'con', y: 1648, name: "オランダ共和国", text: "スペインがオランダ共和国を承認（ミュンスター条約）", where: t => t.country === 'Netherlands' },
  { key: 'poland', kind: 'noble', y: 1652, name: "ポーランド＝リトアニア", text: "最初のリベルム・ヴェト：貴族議員ひとりがセイム（議会）を解散させる", where: POLAND0 },
  { key: 'prussia', kind: 'abs', y: 1653, name: "ブランデンブルク＝プロイセン", text: "大選帝侯が、常備軍のための税を領内の等族から勝ち取る", where: PRUSSIA0 },
  { key: 'denmark', kind: 'abs', y: 1660, name: "デンマーク＝ノルウェー", text: "フレデリク3世が世襲の絶対君主となる（王法、1665年）", where: t => is(t, "デンマーク", "ノルウェー") },
  { key: 'france', kind: 'abs', y: 1661, name: 'France', text: "ルイ14世が親政を始める", where: t => t.country === 'France' },
  { key: 'sweden', kind: 'abs', y: 1680, to: 1719, name: "スウェーデン", text: "リクスダーグがカール11世の絶対支配を受け入れる", where: t => is(t, "スウェーデン", 'Finland') },
  { key: 'russia', kind: 'abs', y: 1689, name: 'Russia', text: "ピョートル1世が権力を握る", where: MUSCOVY },
  { key: 'england', kind: 'con', y: 1689, name: "イングランド（1707年からグレートブリテン）", text: "権利章典：王権は議会の下に置かれる", where: t => t.country === 'United Kingdom' },
];
export const SWEDEN_LIBERTY = 1719;   // the Age of Liberty: the Riksdag rules Sweden after Charles XII's death (1718)
export const GOV = { y0: 1610, y1: 1720 };
export const govYear = span(GOV.y0, GOV.y1);
export const regimeAt = y => latest(REGIMES, y);
// 3.1: challenges to the crowns, each pin rising in its year. kind: elite nobles and estates against a monarch (red),
// region a minority or regional identity against the dominant one (blue), treaty (dark)
export const CHALLENGES = [
  { key: 'prague', y: 1618, kind: 'region', name: "プラハ", lon: 14.42, lat: 50.09, text: "プラハ窓外投擲事件：ボヘミアのプロテスタント等族がハプスブルク家に反抗する" },
  { key: 'rochelle', y: 1628, kind: 'elite', name: "ラ・ロシェル", lon: -1.15, lat: 46.16, text: "リシュリューがユグノーの拠点を攻略する" },
  { key: 'edinburgh', y: 1638, kind: 'region', name: "エディンバラ", lon: -3.19, lat: 55.95, text: "スコットランドの国民盟約がチャールズ1世の教会政策に逆らう" },
  { key: 'barcelona', y: 1640, kind: 'elite', name: "バルセロナ", lon: 2.17, lat: 41.39, text: "カタルーニャ人のフェリペ4世に対する反乱（1640〜1652年）" },
  { key: 'lisbon', y: 1640, kind: 'region', name: "リスボン", lon: -9.14, lat: 38.72, text: "ポルトガルがスペイン王室から離脱する" },
  { key: 'dublin', y: 1641, kind: 'region', name: "ダブリン", lon: -6.26, lat: 53.35, text: "アイルランドのカトリック教徒の蜂起" },
  { key: 'paris', y: 1648, kind: 'elite', name: "パリ", lon: 2.35, lat: 48.86, text: "フロンドの乱：法官と貴族が摂政政治に対して蜂起（1648〜1653年）" },
  { key: 'munster', y: 1648, kind: 'treaty', name: "ミュンスター", lon: 7.63, lat: 51.96, text: "ウェストファリア条約。オランダの独立が承認される" },
  { key: 'warsaw', y: 1652, kind: 'elite', name: "ワルシャワ", lon: 21.01, lat: 52.23, text: "ポーランドのセイムで最初のリベルム・ヴェト" },
  { key: 'rennes', y: 1675, kind: 'region', name: "ブルターニュ", lon: -2.8, lat: 48.1, text: "ルイ14世の課税に対するブルターニュの印紙税反乱" },
  { key: 'hungary', y: 1703, kind: 'elite', name: "ハンガリー", lon: 21.0, lat: 47.9, text: "ハンガリー貴族がラーコーツィ・フェレンツ2世のもとで蜂起（1703〜1711年）" },
];
export const challengeAt = y => latest(CHALLENGES, y);
export const WESTPHALIA = { y: 1648, war: [1618, 1648] };
export const RICHELIEU = { from: 1624, to: 1642 };
export const FRONDE = [1648, 1653];
export const HUS = 1415;

// ---------- 3.2 crown and Parliament, 1603 → 1721. tilt: −1 the crown has the upper hand, +1 Parliament. A schematic
// of who held power, not a measurement ----------
export const ENG = [
  { y: 1603, tilt: -0.5, short: "ジェームズ1世", text: "スコットランド王ジェームズ6世がイングランド王ジェームズ1世となり、王権神授説を唱える" },
  { y: 1625, tilt: -0.5, short: "チャールズ1世", text: "チャールズ1世が即位する" },
  { y: 1628, tilt: -0.2, short: "権利の請願", text: "議会の権利の請願：議会の同意なしに課税せず、理由なしに投獄しない" },
  { y: 1629, tilt: -0.85, short: "親政", text: "チャールズ1世が議会を解散し、11年間議会なしで統治する" },
  { y: 1640, tilt: -0.2, short: "長期議会", text: "スコットランドとの戦争のため、チャールズは議会を召集せざるをえなくなる：長期議会" },
  { y: 1642, tilt: 0, short: "内戦", text: "内戦：王党派（騎士党）と議会派（円頂党）の戦い" },
  { y: 1645, tilt: 0.4, short: "ネーズビー", text: "議会のニューモデル軍がネーズビーで勝利する" },
  { y: 1649, tilt: 0.85, short: "チャールズ処刑", text: "チャールズ1世が裁判にかけられ斬首される（1月30日）。イングランドは共和国となる" },
  { y: 1653, tilt: 0.1, short: "護国卿時代", text: "オリヴァー・クロムウェルが軍に支えられ護国卿として統治する" },
  { y: 1660, tilt: -0.3, short: "王政復古", text: "王政復古：チャールズ2世が王として戻る" },
  { y: 1679, tilt: -0.1, short: "人身保護法", text: "人身保護法：裁判所に連れ出されることなしに投獄されない" },
  { y: 1685, tilt: -0.6, short: "ジェームズ2世", text: "カトリックのジェームズ2世が即位し、常備軍をつくる" },
  { y: 1688, tilt: 0.3, short: "名誉革命", text: "名誉革命：ジェームズ2世は逃亡し、ウィリアム3世とメアリ2世が統治者として招かれる" },
  { y: 1689, tilt: 0.7, short: "権利章典", text: "権利章典：議会の同意なしに、課税、法の停止、平時の軍隊はできない" },
  { y: 1701, tilt: 0.8, short: "王位継承法", text: "王位継承法：議会がプロテスタントによる王位継承を定める" },
  { y: 1707, tilt: 0.8, short: "北部", text: "合同法がイングランドとスコットランドを結びつけ、グレートブリテンとする" },
  { y: 1721, tilt: 0.9, short: "ウォルポール", text: "ロバート・ウォルポールが政府を率いる：最初の首相" },
];
export const CROWN = { y0: 1603, y1: 1721, gone: [1649, 1660], cromwell: [1653, 1658], personal: [1629, 1640], war: [1642, 1651] };
export const crownYear = span(CROWN.y0, CROWN.y1);
export const engAt = y => latest(ENG, y);
export const tiltAt = y => { let v = ENG[0].tilt; for (let i = 1; i < ENG.length; i++) v += (ENG[i].tilt - ENG[i - 1].tilt) * smooth(ENG[i].y - 0.5, ENG[i].y + 1, y); return v; };
export const STUART = { leviathan: 1651, twoTreatises: 1689, toleration: 1689, testAct: 1673, boe: 1694 };

// ---------- 3.3 farming and the putting-out system ----------
// the Norfolk four-course rotation: each field turns to the next crop each year, so nothing lies fallow
export const ROTATION = [
  { key: 'wheat', name: 'wheat', role: "パン用の穀物、市場で売られる" },
  { key: 'turnips', name: 'turnips', role: "冬の飼料：家畜を冬の間生かし続けるもの、およびその糞尿" },
  { key: 'barley', name: 'barley', role: "エールと飼料用の穀物" },
  { key: 'clover', name: 'clover', role: "放牧と干し草。根が土中に窒素を固定する" },
];
export const FARMYEAR = RUN / ROTATION.length;   // one farming year a quarter-run: the four-year cycle closes on the run
export const farmYear = c => Math.floor(frac(c / RUN) * ROTATION.length);
export const cropOf = (field, c) => ROTATION[(field + farmYear(c)) % ROTATION.length];
export const growth = c => { const u = frac(c / FARMYEAR); return smooth(0.03, 0.4, u) * (1 - smooth(0.92, 0.99, u)); };
// England's population, millions (Wrigley, Davies, Oeppen and Schofield, English Population History, 1997; 1801 the census year)
export const ENGLAND_POP = [[1701, 5.21], [1751, 5.92], [1801, 8.67]];
export const AGRI = { tull: 1701, townshend: 1730, bakewell: 1760, potatoPrussia: 1756 };
export const FINANCE = { wisselbank: 1609, voc: 1602, boe: 1694, lloyds: 1688, bubbles: 1720 };
// the merchant's round: two a run, three cottages, then the market
export const PUT = { per: RUN / 2, cottages: 3 };
export const putU = c => frac(c / PUT.per);

// ---------- 3.4 the Atlantic economy: the triangle trade ----------
// people embarked from Africa in the transatlantic slave trade, and landed alive in the Americas (SlaveVoyages,
// Trans-Atlantic Slave Trade Database estimates, 1501–1866)
export const SLAVE_CENTURY = [['1501–1600', 277506], ['1601–1700', 1875631], ['1701–1800', 6494619], ['1801–1866', 3873580]];
export const EMBARKED = 12521336, LANDED = 10702656;
export const SLAVE_FLAG = [["ポルトガルとブラジル", 5848266], ["イギリス", 3259441], ['France', 1381404], ["スペインとウルグアイ", 1061524], ["オランダ", 554336], ["アメリカ合衆国", 305326], ["デンマークとバルト海", 111040]];
export const LEGS = [
  { key: 'out', name: "ヨーロッパからアフリカへ", cargo: "織物、銃、鉄、ブランデー", pal: 'dark', pts: [[-3, 53.4], [-6, 48], [-12, 40], [-17, 28], [-18.5, 20], [-18, 14], [-14, 8], [-8, 4], [-1.2, 4.4], [2.1, 5.9]] },
  { key: 'middle', name: "中間航路", cargo: "奴隷にされたアフリカ人", pal: 'red', pts: [[2.1, 5.9], [-5, 3], [-20, 5], [-40, 10], [-55, 13.5], [-65, 16.5], [-76.8, 17.6]] },
  { key: 'home', name: "アメリカ大陸からヨーロッパへ", cargo: "砂糖、タバコ、コーヒー、ラム酒、綿花", pal: 'blue', pts: [[-76.8, 17.6], [-79.5, 23.5], [-78, 30], [-72, 36], [-55, 42], [-35, 47], [-15, 51], [-6, 51.8], [-3, 53.4]] },
];
export const BRAZIL_LEG = { key: 'south', name: "ルアンダからバイーアへ", cargo: "奴隷にされたアフリカ人", pts: [[13.2, -8.8], [5, -10], [-15, -13], [-30, -14], [-38.5, -13]] };
export const legAt = u => LEGS[Math.min(Math.floor(u * 3), 2)];
export const PLANTATIONS = t => is(t, "キューバ", "ハイチ", "ドミニカ共和国", "ジャマイカ", "プエルトリコ", "ガイアナ", "スリナム") || (t.country === 'Brazil' && t.lat > -25 && t.lon > -50) || (t.country === 'USA' && ['VA', 'MD', 'NC', 'SC', 'GA'].includes(t.state));
export const POWERS = ['United Kingdom', 'France', 'Spain', "ポルトガル", 'Netherlands'];
export const MERC = { navigation: 1651, colbert: [1665, 1683], eic: 1600, voc: 1602, frEic: 1664, asiento: 1713, coffeeLondon: 1652, calico: 1700 };

// ---------- 3.5 the Dutch Golden Age, 1595 → 1700 ----------
export const DUTCH = { utrecht: 1579, abjuration: 1581, voc: 1602, wic: 1621, wisselbank: 1609, truce: [1609, 1621], munster: 1648, rampjaar: 1672, mareLiberum: 1609, nightWatch: 1642, tulips: 1637, ethics: 1677, newAmsterdam: [1625, 1664], angloDutch: [[1652, 1654], [1665, 1667], [1672, 1674]], houtman: 1595 };
export const POSTS = [
  { key: 'ambon', y: 1605, name: "アンボン", lon: 128.18, lat: -3.7, text: "ポルトガルから奪ったオランダ東インド会社（VOC）最初の要塞：クローブ（丁子）" },
  { key: 'batavia', y: 1619, name: "バタヴィア", lon: 106.83, lat: -6.13, text: "ヤン・ピーテルスゾーン・クーンがVOCのアジア本拠地を築く" },
  { key: 'zeelandia', y: 1624, name: "ゼーランディア城", lon: 120.16, lat: 23.0, text: "台湾のオランダの拠点（1662年に失う）" },
  { key: 'dejima', y: 1641, name: "出島", lon: 129.87, lat: 32.74, text: "日本との貿易を許された唯一のヨーロッパ人" },
  { key: 'malacca', y: 1641, name: "マラッカ", lon: 102.25, lat: 2.19, text: "ポルトガルから奪った、中国への海峡" },
  { key: 'cape', y: 1652, name: "ケープタウン", lon: 18.42, lat: -33.92, text: "ヤン・ファン・リーベックが艦隊への補給のために築いた拠点" },
  { key: 'colombo', y: 1656, name: "コロンボ", lon: 79.86, lat: 6.93, text: "ポルトガルから奪った、セイロンのシナモン" },
];
export const NL_ROUTES = [
  { key: 'baltic', y: 1595, name: "バルト海貿易", short: "ダンツィヒの穀物と木材", pal: 'blue', pts: [[4.9, 52.4], [5.5, 53.6], [8.2, 56.5], [10.6, 57.9], [12.0, 56.6], [12.7, 55.6], [14.5, 55.0], [18.65, 54.4]] },
  { key: 'cape', y: 1595, name: "アムステルダムから喜望峰へ", short: "喜望峰への往路", pal: 'red', pts: [[4.9, 52.4], [3, 51.6], [-1, 50.2], [-6, 48.5], [-12, 40], [-17, 28], [-19.5, 18], [-19, 8], [-12, 0], [0, -15], [10, -28], [18.4, -34]] },
  { key: 'east', y: 1611, name: "バタヴィアへのブラウエル航路", short: "偏西風に乗って東へ", pal: 'red', pts: [[18.4, -34], [35, -35.3], [60, -35.5], [85, -35], [104, -28], [108, -15], [106.8, -6.1]] },
  { key: 'japan', y: 1641, name: "バタヴィアから出島へ", short: "日本へ", pal: 'red', pts: [[106.8, -6.1], [108, 2], [112, 9], [117, 17], [123, 25], [129.87, 32.74]] },
  { key: 'ceylon', y: 1656, name: "バタヴィアからマラッカとセイロンへ", short: "セイロンへ", pal: 'red', pts: [[106.8, -6.1], [104, 1], [102.3, 2.2], [97, 5.5], [88, 6], [79.9, 6.9]] },
];
export const NL = { y0: 1595, y1: 1700 };
export const nlYear = span(NL.y0, NL.y1);
export const routeU = (r, y) => smooth(r.y - 1, r.y + 1.5, y);
export const nlAt = y => latest([...POSTS, { y: DUTCH.voc, name: "アムステルダム", text: "オランダ東インド会社（VOC）が特許状を得る" }, { y: DUTCH.munster, name: "ミュンスター", text: "スペインがオランダ共和国を承認する" }].sort((a, b) => a.y - b.y), y);

// ---------- 3.6 Louis XIV's wars and the balance of power, 1648 → 1715 ----------
// France's gains, each French tile in its box taken in the treaty's year; the rest of today's France came later
export const GAINS = [
  { key: 'roussillon', y: 1659, name: "ルシヨン", treaty: "ピレネー条約", box: [1.6, 3.3, 42.2, 42.95] },
  { key: 'artois', y: 1659, name: "アルトワ", treaty: "ピレネー条約", box: [1.5, 2.3, 50.2, 50.9] },
  { key: 'flanders', y: 1668, name: "リールとフランス領フランドル", treaty: "エクス＝ラ＝シャペル条約", box: [2.3, 4.4, 50.2, 51.2] },
  { key: 'hainaut', y: 1678, name: "カンブレーとヴァランシエンヌ", treaty: "ナイメーヘン条約", box: [2.45, 4.4, 49.85, 50.2] },
  { key: 'comte', y: 1678, name: "フランシュ＝コンテ", treaty: "ナイメーヘン条約", box: [5.2, 7.1, 46.25, 48.0] },
];
export const LATER = [   // French only after Louis XIV
  { name: "ロレーヌ", y: 1766, box: [5.0, 7.0, 48.1, 49.6] }, { name: "コルシカ島", y: 1768, box: [8.3, 9.8, 41.2, 43.2] },
  { name: "サヴォワ", y: 1860, box: [5.8, 7.8, 45.05, 46.45] }, { name: "ニース", y: 1860, box: [6.85, 7.8, 43.6, 44.4] },
];
const inBox = (t, b) => bx(t, ...b);
export const gainOf = t => t.country === 'France' ? GAINS.find(g => inBox(t, g.box)) || null : null;
export const laterOf = t => t.country === 'France' ? LATER.find(g => inBox(t, g.box)) || null : null;
// the wars, and who stood against France (blue) and with it (dark)
export const WARS = [
  { key: 'devolution', a: 1667, b: 1668, name: "ネーデルラント継承戦争", treaty: "エクス＝ラ＝シャペル、1668年", foes: ['Spain', "ベルギー"], allies: [] },
  { key: 'dutchwar', a: 1672, b: 1678, name: "オランダ戦争", treaty: "ナイメーヘン、1678年", foes: ['Netherlands', 'Spain', "ベルギー", "オーストリア", "チェコ"], allies: [] },
  { key: 'nineyears', a: 1688, b: 1697, name: "九年戦争", treaty: "ライスワイク、1697年", foes: ['Netherlands', 'United Kingdom', 'Spain', "ベルギー", "オーストリア", "チェコ"], allies: [] },
  { key: 'succession', a: 1701, b: 1714, name: "スペイン継承戦争", treaty: "ユトレヒト、1713年、およびラシュタット、1714年", foes: ['Netherlands', 'United Kingdom', "オーストリア", "チェコ", "ポルトガル"], allies: ['Spain'] },
];
export const STRASBOURG = { y: 1681, lon: 7.75, lat: 48.58 };
export const VIENNA = { y: 1683, day: "9月12日", lon: 16.37, lat: 48.21, karlowitz: 1699 };
export const UTRECHT = { y: 1713, rastatt: 1714 };
export const LOUIS = { born: 1638, king: 1643, personal: 1661, court: 1682, nantes: 1685, died: 1715, colbert: [1665, 1683] };
export const BAL = { y0: 1648, y1: 1715 };
export const balYear = span(BAL.y0, BAL.y1);
export const warAt = y => WARS.find(w => y >= w.a && y < w.b + 1) || null;
export const warOn = (w, y) => smooth(w.a, w.a + 0.6, y) * (1 - smooth(w.b + 0.4, w.b + 1, y));
const BAL_EVENTS = [...GAINS.map(g => ({ y: g.y, text: `${g.treaty}：${g.name}をフランスへ` })), { y: STRASBOURG.y, text: "フランスがストラスブールを奪う" },
  { y: VIENNA.y, text: "オスマン軍がウィーンで撃退される" }, { y: 1697, text: "ライスワイク条約：フランスがストラスブールを保持する" }, { y: UTRECHT.y, text: "ユトレヒト条約：フェリペ5世がスペインを保持するが、フランスとは決して合同しない" }].sort((a, b) => a.y - b.y);
export const balAt = y => latest(BAL_EVENTS, y);
export const MILITARY = { gustavus: [1611, 1632], breitenfeld: 1631, vauban: [1633, 1707] };

// ---------- 3.7 Versailles: the king's court, his intendants and his army ----------
export const VERSAILLES = { court: 1682, mirrors: 357, hall: [1678, 1684] };
export const HUGUENOTS = 200000;   // who left France after 1685: estimates run from about 150,000 to over 200,000
export const PETER = { born: 1672, tsar: 1682, sole: 1696, embassy: [1697, 1698], beards: 1698, stPete: 1703, poltava: 1709, capital: 1712, senate: 1711, synod: 1721, nystad: 1721, emperor: 1721, ranks: 1722, ranksN: 14, academy: 1724, died: 1725 };
export const CATHERINE = { from: 1762, to: 1796, pugachev: [1773, 1775], charter: 1785 };
export const HOHENZOLLERN = { elector: [1640, 1688], recess: 1653, kingdom: 1701, soldier: [1713, 1740], fred2: [1740, 1786], army1740: 80000 };
export const HABSBURG = { pragmatic: 1713, theresa: [1740, 1780], aix: 1748, sevenYears: [1756, 1763], diplomatic: 1756 };
// the court's round, in fractions of a run: nobles come in, intendants ride out and taxes come back
export const COURT = { provinces: 4, nobles: 10 };

// ---------- 3.8 the east, 1640 → 1795: Prussia (red), Russia (blue) and Austria (dark) grow; Poland-Lithuania is partitioned ----------
export const EAST_BASE = t => PRUSSIA0(t) ? 'prussia' : MUSCOVY(t) ? 'russia' : (is(t, "オーストリア", "チェコ", "スロベニア", "スロバキア") || SILESIA(t)) ? 'austria' : POLAND0(t) ? 'poland' : null;
// each step hands the tiles it holds to `to`; a partition (from: 'poland') takes only what Poland still holds
export const STEPS = [
  { y: 1648, to: 'prussia', text: "ウェストファリア条約：後ろポンメルンがブランデンブルクへ", where: POMERANIA },
  { y: 1667, to: 'russia', text: "アンドルソヴォ休戦：スモレンスク、キエフ、ドニエプル川以東のウクライナがロシアへ", where: t => SMOLENSK(t) || (t.country === 'Ukraine' && t.lon >= 30.4 && t.lon < 35.5 && t.lat >= 48) },
  { y: 1699, to: 'austria', text: "カルロヴィッツ条約：オスマン帝国がハンガリーとトランシルヴァニアを手放す", where: t => is(t, "ハンガリー", "クロアチア") || (t.country === 'Romania' && t.lat > 45.6 && t.lon < 26.5) },
  { y: 1720, to: 'prussia', text: "ストックホルム条約：シュテッティンとスウェーデン領ポンメルン南部がプロイセンへ", where: STETTIN },
  { y: 1721, to: 'russia', text: "ニスタット条約：エストニア、リヴォニア、イングリア、カレリアの一部がロシアへ", where: t => t.country === 'Estonia' || (t.country === 'Latvia' && t.lat >= 56.85 && t.lon <= 26.2) || INGRIA(t) || (t.country === 'Finland' && t.lon > 27.3 && t.lat < 61.8) },
  { y: 1742, to: 'prussia', text: "ベルリン条約：フリードリヒ2世がシュレジエンを保持する", where: SILESIA },
  { y: 1772, to: 'prussia', from: 'poland', text: "第1次分割：西プロイセンがプロイセンへ", where: t => bx(t, 15.0, 19.7, 52.75, 54.95) },
  { y: 1772, to: 'russia', from: 'poland', text: "第1次分割：ベラルーシ東部とラトガレがロシアへ", where: t => (t.country === 'Belarus' && t.lon >= 28) || (t.country === 'Latvia' && t.lon > 26.2) },
  { y: 1772, to: 'austria', from: 'poland', text: "第1次分割：ガリツィアがオーストリアへ", where: t => (t.country === 'Poland' && bx(t, 19.0, 24.3, 49.0, 50.45)) || (t.country === 'Ukraine' && bx(t, 22.0, 26.3, 48.3, 50.6)) },
  { y: 1783, to: 'russia', text: "ロシアが黒海沿岸とクリミアを奪う（1774〜1792年）", where: t => t.country === 'Ukraine' && t.lat < 47.9 },
  { y: 1793, to: 'prussia', from: 'poland', text: "第2次分割：ダンツィヒ、トルン、大ポーランドがプロイセンへ", where: t => t.country === 'Poland' && bx(t, 15.0, 20.1, 50.8, 52.75) },
  { y: 1793, to: 'russia', from: 'poland', text: "第2次分割：ベラルーシ中部とドニエプル右岸のウクライナがロシアへ", where: t => (t.country === 'Belarus' && t.lon >= 25.6) || (t.country === 'Ukraine' && t.lon >= 26.2) },
  { y: 1795, to: 'prussia', from: 'poland', text: "第3次分割：ワルシャワがプロイセンへ", where: t => t.country === 'Poland' && bx(t, 19.7, 23.9, 52.3, 54.5) },
  { y: 1795, to: 'austria', from: 'poland', text: "第3次分割：クラクフとルブリンがオーストリアへ", where: t => t.country === 'Poland' && bx(t, 19.0, 24.3, 49.0, 52.3) },
  { y: 1795, to: 'russia', from: 'poland', text: "第3次分割：リトアニア、クールラントなど残りがロシアへ。ポーランドは消滅する", where: () => true },
];
// a tile's owners through time: [[year, owner], …], the first from the base
export function history(t) {
  const h = [[-Infinity, EAST_BASE(t)]];
  for (const s of STEPS) { const now = h[h.length - 1][1]; if (s.where(t) && (!s.from || now === s.from) && now !== s.to) h.push([s.y, s.to]); }
  return h;
}
export const POWERS3 = { prussia: { name: "プロイセン", pal: 'red' }, russia: { name: 'Russia', pal: 'blue' }, austria: { name: "オーストリア", pal: 'dark' }, poland: { name: "ポーランド＝リトアニア", pal: 'paper' } };
export const PARTITIONS = [1772, 1793, 1795];
export const EAST = { y0: 1640, y1: 1795 };
export const eastYear = span(EAST.y0, EAST.y1);
const EAST_EVENTS = [{ y: 1640, text: "大選帝侯フリードリヒ・ヴィルヘルムがブランデンブルク＝プロイセンを統治する" }, { y: PETER.tsar, text: "ピョートル1世がツァーリとなる" },
  { y: HOHENZOLLERN.kingdom, text: "フリードリヒ1世が「プロイセンにおける王」として戴冠する" }, { y: PETER.stPete, text: "ピョートルがサンクトペテルブルクを建設する" }, { y: PETER.poltava, text: "ピョートルがポルタヴァでスウェーデンのカール12世を破る" },
  { y: 1740, text: "フリードリヒ2世がシュレジエンに侵攻する。マリア・テレジアの継承戦争" }, { y: CATHERINE.from, text: "エカチェリーナ2世（大帝）が女帝となる" },
  ...STEPS.filter((s, i) => STEPS.findIndex(q => q.y === s.y) === i).map(s => ({ y: s.y, text: s.y === 1772 ? "第1次ポーランド分割" : s.y === 1793 ? "第2次ポーランド分割" : s.y === 1795 ? "第3次分割：ポーランドが消滅する" : s.text }))].sort((a, b) => a.y - b.y);
export const eastAt = y => latest(EAST_EVENTS, y);
export const EAST_PINS = [
  { key: 'stpete', y: PETER.stPete, name: "サンクトペテルブルク", lon: 30.32, lat: 59.94, pal: 'blue' },
  { key: 'poltava', y: PETER.poltava, name: "ポルタヴァ", lon: 34.55, lat: 49.59, pal: 'blue' },
  { key: 'konigsberg', y: HOHENZOLLERN.kingdom, name: "ケーニヒスベルク", lon: 20.51, lat: 54.71, pal: 'red' },
];
