// Colonial America, 1607–1754: every date and number the pages, figure, readouts, plates and questions use. Pure
// functions of the clock; each scene reads one clock (seconds) through the helpers below and every loop closes on itself.
// Sources, checked for this chapter: College Board, AP U.S. History Course and Exam Description (Period 2 topics and
// Key Concepts); US Census Bureau, Historical Statistics of the United States, Series Z 1–19 (colonial population);
// SlaveVoyages (Trans-Atlantic Slave Trade Database) estimates; NPS, Library of Congress, Encyclopedia Virginia and
// standard reference works for dates. Where historians' estimates differ, the range is given.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a year that runs forward from `a` to `b`, holds, and runs back, once a run: so the map never jumps when it loops
export const yearOf = (c, run, a, b) => { const u = frac(c / run), w = u < 0.5 ? smooth(0.04, 0.42, u) : 1 - smooth(0.58, 0.96, u); return a + (b - a) * w; };
// how far a thing that begins in year y0 (and ends in y1) is shown at `year`: 0 → 1 over `ramp` years
export const shown = (year, y0, y1 = Infinity, ramp = 3) => y0 === Infinity ? 0 : smooth(y0, y0 + ramp, year) * (y1 === Infinity ? 1 : 1 - smooth(y1, y1 + ramp, year));
const lerpTable = (T, x) => { if (x <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (x <= T[i][0]) { const [a, p] = T[i - 1], [b, q] = T[i]; return p + (q - p) * (x - a) / (b - a); } return T[T.length - 1][1]; };

export const PERIOD = { from: 1607, to: 1754 };

// ---------- the colonial population (Census, Historical Statistics, Series Z 1: total, British mainland colonies) ----------
export const POP = [[1610, 350], [1620, 2302], [1630, 4646], [1640, 26634], [1650, 50368], [1660, 75058], [1670, 111935], [1680, 151507],
  [1690, 210372], [1700, 250888], [1710, 331711], [1720, 466185], [1730, 629445], [1740, 905563], [1750, 1170760]];
export const POP_1750 = 1170760;
export const BLACK_1750 = 236420;                      // Series Z 1 (Negro population), 1750: about a fifth
// between the Census's decades the readout interpolates on a log scale (growth was roughly exponential)
export const popAt = y => y < 1610 ? 0 : Math.exp(lerpTable(POP.map(([a, b]) => [a, Math.log(b)]), y));
// Europeans in the rival empires, for comparison (estimates): New France c. 1754 (Canada's census about 55,000, Acadians
// about 10,000, Louisiana about 4,000); New Netherland at its surrender, 1664
export const RIVALS = { newFrance: 70000, newFranceYear: 1754, newNetherland: 9000, newNetherlandYear: 1664 };

// ---------- the cover: four empires on the map, 1600–1754 ----------
export const COVER = { run: 40, from: 1600, to: 1754 };
export const coverYear = c => yearOf(c, COVER.run, COVER.from, COVER.to);
// English (British after the 1707 union) mainland colonies: [state tile code(s), first lasting settlement, year, lon, lat, colony]
export const SEEDS = [
  ['VA', "ジェームズタウン", 1607, -76.78, 37.21, "バージニア"],
  ['MA', "プリマス", 1620, -70.66, 41.96, "プリマス"],
  ['NH', "ポーツマス", 1623, -70.76, 43.07, "ニューハンプシャー"],
  ['MA', "Boston", 1630, -71.06, 42.36, "マサチューセッツ湾"],
  ['MD', "セントメアリーズ・シティ", 1634, -76.43, 38.19, "メリーランド"],
  ['RI', "プロビデンス", 1636, -71.41, 41.82, "ロードアイランド"],
  ['CT', "ハートフォード", 1636, -72.68, 41.76, "コネチカット"],
  ['NC', "アルベマール", 1663, -76.25, 36.1, "カロライナ（北）"],
  ['NY', "ニューヨーク", 1664, -74.01, 40.7, "ニューヨーク"],
  ['NJ', "エリザベスタウン", 1664, -74.21, 40.66, "ニュージャージー"],
  ['SC', 'Charles Town', 1670, -79.93, 32.78, "カロライナ（南）"],
  ['PA', "フィラデルフィア", 1682, -75.16, 39.95, "ペンシルベニア"],
  ['GA', "サバンナ", 1733, -81.09, 32.08, "ジョージア"],
];
export const BRIT_STATES = ['ME', 'NH', 'MA', 'RI', 'CT', 'NY', 'NJ', 'PA', 'DE', 'MD', 'VA', 'NC', 'SC', 'GA', 'VT'];
// ponytail: settlement spreads from each seed at a steady rate, capped by the frontier of 1754; a schematic of the
// Census's growth, not a survey of every town. Upgrade: dated settlement polygons per decade.
export const SPREAD = 50;                              // years per degree inland
// the westward edge of settlement about 1754 (lon by lat), along the fall line and the Appalachian valleys
export const FRONTIER = [[30, -82.6], [31.5, -82.4], [33, -82.2], [34.5, -81.4], [35.5, -80.9], [36.5, -80.4], [37.5, -79.8], [38.5, -79.2],
  [39.5, -78.3], [40.3, -77.6], [41, -76.6], [41.6, -75.4], [42.4, -75.2], [43, -74.6], [43.6, -73.4], [44.2, -71.6], [44.6, -69.6], [45.0, -67.6], [47.5, -66.0]];
export const frontierLon = lat => lerpTable(FRONTIER, lat);
const deg = (lon, lat, lo, la) => Math.hypot((lon - lo) * Math.cos(lat * Math.PI / 180), lat - la);
// the year a tile of the British mainland is first settled (Infinity: not by 1754)
export function britYear(lon, lat, state) {
  if (!BRIT_STATES.includes(state) || lon < frontierLon(lat)) return Infinity;
  let y = Infinity;
  for (const [, , y0, lo, la] of SEEDS) y = Math.min(y, y0 + SPREAD * deg(lon, lat, lo, la));
  if (inDutch(lon, lat)) y = Math.max(y, dutchLost(lon, lat));
  return y <= COVER.to ? y : Infinity;
}
// Spanish posts north of New Spain's core: [place, year, lon, lat, radius°]
export const SPAIN = [
  ["セントオーガスティン", 1565, -81.31, 29.9, 1.0], ["アパラチー伝道所群", 1633, -84.28, 30.44, 0.9], ["ペンサコーラ", 1698, -87.2, 30.42, 0.6],
  ["サン・ガブリエル", 1598, -106.08, 36.05, 0.9], ["サンタフェ", 1610, -105.94, 35.69, 1.0], ["エルパソ", 1659, -106.49, 31.76, 0.8],
  ["アルバカーキ", 1706, -106.65, 35.08, 0.9], ["サンアントニオ", 1718, -98.49, 29.42, 0.9], ["ロス・アダエス", 1721, -93.4, 31.6, 0.6],
];
export const PUEBLO = { revolt: 1680, back: 1692, leader: "ポペ（Po’pay）", killed: 400, friars: 21, fled: 2000, reconquest: "ディエゴ・デ・バルガス" };
// French posts: [place, year, lon, lat, radius°]: the fur-trade and mission network of the St. Lawrence, Great Lakes and Mississippi
export const FRANCE = [
  ["ポートロイヤル", 1605, -65.5, 44.74, 1.0], ["ケベック", 1608, -71.21, 46.81, 1.0], ['Trois-Rivières', 1634, -72.55, 46.35, 0.8],
  ["モントリオール", 1642, -73.57, 45.5, 0.9], ["スーセントマリー", 1668, -84.35, 46.5, 0.6], ["フロントナック砦", 1673, -76.48, 44.23, 0.6],
  ["セントルイス砦（イリノイ）", 1682, -88.99, 41.32, 0.6], ["アーカンソー・ポスト", 1686, -91.35, 34.03, 0.6], ["カホキア", 1699, -90.15, 38.57, 0.7],
  ["ビロクシ", 1699, -88.9, 30.4, 0.6], ["デトロイト", 1701, -83.05, 42.33, 0.7], ["モービル", 1702, -88.04, 30.69, 0.6],
  ["カスカスキア", 1703, -89.9, 37.9, 0.6], ["ナキトシュ", 1714, -93.09, 31.76, 0.5], ["ミシリマキナク", 1715, -84.73, 45.78, 0.6],
  ["ナチェズ", 1716, -91.4, 31.56, 0.5], ["トゥールーズ砦", 1717, -86.25, 32.5, 0.5], ["ウィアテノン", 1717, -86.98, 40.4, 0.5],
  ["ニューオーリンズ", 1718, -90.07, 29.95, 0.8], ["シャルトル砦", 1720, -90.16, 38.08, 0.5], ["ナイアガラ砦", 1726, -79.06, 43.26, 0.5],
  ["ヴァンセンヌ", 1732, -87.53, 38.68, 0.5], ["デュケーン砦", 1754, -80.0, 40.44, 0.5],
];
export const ACADIA_TO_BRITAIN = 1713;                // Treaty of Utrecht: Nova Scotia (peninsular Acadia) to Britain
export const SAINT_DOMINGUE = 1697;                   // Treaty of Ryswick: the west of Hispaniola to France
export const JAMAICA = 1655;                          // taken from Spain by an English expedition
// New Netherland (and New Sweden, taken by the Dutch in 1655): [place, year, lon, lat, radius°]
export const DUTCH = [["オレンジ砦", 1624, -73.75, 42.65, 0.8], ['New Amsterdam', 1625, -74.01, 40.7, 0.8], ["エソパス（キングストン）", 1652, -74.0, 41.93, 0.6],
  ["クリスティーナ砦（ニュースウェーデン、1655年からオランダ領）", 1638, -75.55, 39.74, 0.6]];
export const NN = { first: 1614, company: 1621, lost: 1664 };   // Fort Nassau on the Hudson; the Dutch West India Company chartered; surrender to the English
// ponytail: the handover drawn spreading out from New Amsterdam (2 years a degree), so the colony turns English as a
// front rather than in one frame; in fact Fort Orange followed New Amsterdam within weeks (September 1664)
export const dutchLost = (lon, lat) => NN.lost + 2 * deg(lon, lat, -74.01, 40.7);
export function inDutch(lon, lat) { return DUTCH.some(([, , lo, la, r]) => deg(lon, lat, lo, la) < r); }
// the year a post's circle first covers a place (Infinity: none), for the Spanish, French and Dutch layers
// ponytail: a post's circle fills outward from the post over this many years (its reach growing, schematic, not dated),
// so a new post spreads across its tiles rather than appearing all at once. Upgrade: dated maps of each post's hinterland.
export const POST_GROW = 8;
export function postYear(posts, lon, lat) { let y = Infinity; for (const [, y0, lo, la, r] of posts) if (deg(lon, lat, lo, la) < r) y = Math.min(y, y0); return y; }

// ---------- 2.2 how each empire settled: the four dioramas ----------
export const SETTLE = { run: 24 };
export const EMPIRES = [
  { key: 'spain', name: "スペイン", where: "フロリダ、ニューメキシコ、テキサス", base: "伝道所とプレシディオ（軍事砦）。エンコミエンダとレパルティミエント", who: "兵士、修道士、少数の入植者" },
  { key: 'france', name: "フランス", where: "セントローレンス川、五大湖、ミシシッピ川", base: "毛皮交易、同盟、異民族間の結婚、イエズス会の伝道", who: "少数：商人、司祭、兵士" },
  { key: 'dutch', name: "オランダ", where: "ハドソン川流域", base: "オレンジ砦を通じた毛皮交易。パトルーン制", who: "少数：会社の商人、小作農" },
  { key: 'england', name: "イギリス", where: "大西洋岸", base: "先住民から奪った土地での農業。先住民は別に暮らした", who: "多数：家族、奉公人、宗教上の移民" },
];

// ---------- 2.3 the regions: the colonies, founded in sequence ----------
export const REGION = { run: 40, from: 1600, to: 1754, flow: 2 };   // flow: years a degree, a colony's tiles rising outward from its first settlement (schematic)
export const regionYear = c => yearOf(c, REGION.run, REGION.from, REGION.to);
// [state, colony, year, founder or charter, kind in 1754, region]
export const COLONIES = [
  ['VA', "バージニア", 1607, "ロンドン・ヴァージニア会社（1624年から王領）", 'royal', 'ches'],
  ['MA', "マサチューセッツ", 1620, "1620年にプリマスにピルグリム、1630年にピューリタン（ウィンスロップ）", "王領（1691年から）", 'ne'],
  ['NH', "ニューハンプシャー", 1623, "漁業と交易の拠点（1679年から王領）", 'royal', 'ne'],
  ['MD', "メリーランド", 1634, "カトリック教徒のためのボルティモア卿セシル・カルバート", 'proprietary', 'ches'],
  ['RI', "ロードアイランド", 1636, "追放後のロジャー・ウィリアムズ", "特許状（自治）", 'ne'],
  ['CT', "コネチカット", 1636, "トマス・フッカー。1639年の基本法", "特許状（自治）", 'ne'],
  ['NC', "ノースカロライナ", 1663, "8人の領主へのカロライナ特許状（1729年から王領）", 'royal', 'ches'],
  ['NY', "ニューヨーク", 1664, "オランダから奪取。ヨーク公", "王領（1685年から）", 'mid'],
  ['NJ', "ニュージャージー", 1664, "バークレーとカータレット（1702年から王領）", 'royal', 'mid'],
  ['SC', "サウスカロライナ", 1670, "カロライナの領主たち。チャールズタウン（1729年から王領）", 'royal', 'south'],
  ['PA', "ペンシルベニア", 1681, "クエーカー教徒のウィリアム・ペンが、チャールズ2世から", 'proprietary', 'mid'],
  ['DE', "デラウェア", 1704, "ペンの下部三郡。1704年に独自の議会", "領主植民地（ペン）", 'mid'],
  ['GA', "ジョージア", 1732, "ジェームズ・オグルソープと理事会（1752年から王領）", "理事会、のち王領", 'south'],
];
export const colonyYear = st => (COLONIES.find(c => c[0] === st) || [, , st === 'ME' ? 1630 : Infinity])[2];   // Maine: part of Massachusetts
export const REGIONS = [
  { key: 'ne', name: "ニューイングランド", crops: "魚、木材、船。小さな家族農場", labor: "家族。奴隷にされた人は少数", ex: "タウン・ミーティング。ピューリタンの町" },
  { key: 'mid', name: "中部植民地", crops: "小麦などの穀物、小麦粉", labor: "家族、小作人、奉公人", ex: "最も多様：オランダ人、イギリス人、ドイツ人、スコッツ・アイリッシュ、クエーカー教徒" },
  { key: 'ches', name: "チェサピーク湾岸とノースカロライナ", crops: 'tobacco', labor: "年季奉公人、のち奴隷にされたアフリカ人", ex: "バージェス議会（1619年）：農園主" },
  { key: 'south', name: "南部大西洋岸", crops: "米と藍", labor: "奴隷にされたアフリカ人。サウスカロライナでは黒人が多数派", ex: "ガラ語とその文化" },
  { key: 'bwi', name: "イギリス領西インド諸島", crops: 'sugar', labor: "奴隷にされたアフリカ人が大多数", ex: "バルバドス1627年。ジャマイカ1655年" },
];
export const BURGESSES = 1619, HEADRIGHT = 50, MAYFLOWER = 1620, TOLERATION = 1649, FUNDAMENTAL = 1639, CHARTER_PRIV = 1701;
export const SC_BLACK_MAJORITY = 1708;                // South Carolina's population was majority Black by about 1708
export const foundedBy = y => COLONIES.filter(c => c[2] <= y).length;

// ---------- 2.4 transatlantic trade: the legs of the trade, with their cargoes ----------
export const TRADE = { run: 30 };
// [from, to, cargo, points ([lon, lat]), offset in the run]; the Middle Passage is one leg among them
export const LEGS = [
  { key: 'out', from: "イギリス", to: "西アフリカ", cargo: "布、銃、鉄、ビーズ", pts: [[-3, 51], [-14, 40], [-18, 22], [-12, 9], [-1, 5]], off: 0 },
  { key: 'mp', from: "西アフリカ", to: "イギリス領西インド諸島", cargo: "奴隷にされたアフリカ人（中間航路）", pts: [[-1, 5], [-20, 7], [-45, 12], [-62, 15], [-77, 18]], off: 1 / 6 },
  { key: 'sugar', from: "西インド諸島", to: "イギリス", cargo: "砂糖、糖蜜", pts: [[-77, 18], [-70, 28], [-50, 40], [-25, 48], [-5, 50.5]], off: 2 / 6 },
  { key: 'molasses', from: "西インド諸島", to: "ニューイングランド", cargo: "糖蜜（ラム酒用）", pts: [[-77, 18], [-74, 26], [-72, 35], [-70.5, 41.5]], off: 3 / 6 },
  { key: 'rum', from: "ニューイングランド", to: "西アフリカ", cargo: 'rum', pts: [[-70.5, 41.5], [-55, 35], [-30, 20], [-12, 10], [-1, 5]], off: 4 / 6 },
  { key: 'tobacco', from: "チェサピーク湾岸", to: "イギリス", cargo: "タバコ、米、藍、海軍物資", pts: [[-76, 37], [-60, 42], [-35, 49], [-5, 51]], off: 5 / 6 },
];
export const tradeU = (c, k) => frac(c / TRADE.run * 2 + LEGS[k].off);   // each ship makes its crossing twice a run
// the Navigation Acts and the laws of mercantilism (dates of passage)
export const ACTS = [
  [1651, "航海法", "イギリスとその植民地への物資は、イギリス船のみで運ぶ（オランダを狙ったもの）"],
  [1660, "航海法", "列挙品目（砂糖、タバコ、綿、藍など）は、イギリスまたはその植民地にのみ輸送する"],
  [1663, "ステープル法", "植民地向けのヨーロッパ産品は、イギリスを経由しなければならない"],
  [1673, "植民地関税法", "植民地間で運ばれる列挙品目への関税。アメリカに税関吏を置く"],
  [1696, "航海法", "海事裁判所。同じ年に貿易委員会が設置された"],
  [1699, "羊毛法", "植民地産の毛織物の輸出を禁止"],
  [1732, "帽子法", "植民地産の帽子の輸出を禁止"],
  [1733, "糖蜜法", "外国（フランス）産糖蜜に1ガロンあたり6ペンスの関税。広く回避された"],
  [1750, "鉄法", "植民地での新たな圧延工場や鍛冶場を禁止。銑鉄はイギリスへ"],
];
export const DOMINION = { from: 1686, to: 1689, governor: "エドマンド・アンドロス卿" };
export const GLORIOUS = 1688;

// ---------- 2.5 interactions: conflicts and alliances, lit in turn ----------
export const MEET = { run: 60, from: 1607, to: 1754 };   // slow enough to read each event's note as it lights
export const meetYear = c => yearOf(c, MEET.run, MEET.from, MEET.to);
// [name, years, start, end, lon, lat, kind: 'war' | 'pact', note]
export const EVENTS = [
  ["第1次アングロ・ポウハタン戦争", '1610–1614', 1610, 1614, -76.9, 37.4, 'war', "1614年のポカホンタスとジョン・ロルフの結婚で終結"],
  ["1622年のポウハタンの攻撃", '1622', 1622, 1632, -77.2, 37.5, 'war', "オペチャンカノウの戦士たちが約347人の入植者を殺害。植民地の4分の1"],
  ["ピクォート戦争", '1636–1638', 1636, 1638, -71.97, 41.36, 'war', "ミスティックの虐殺（1637年）：約400–700人のピクォート族が殺された"],
  ["第3次アングロ・ポウハタン戦争", '1644–1646', 1644, 1646, -77.0, 37.1, 'war', "オペチャンカノウは捕らえられて殺され、ポウハタンは貢納民にされた"],
  ["ビーバー戦争", "1640年代頃–1701年", 1640, 1701, -77.5, 43.0, 'war', "ハウデノソーニー（イロコイ）が毛皮交易をめぐって敵対勢力と戦う"],
  ["メタコム（フィリップ王）の戦争", '1675–1676', 1675, 1678, -71.27, 41.67, 'war', "十数の町が破壊され、数千人が殺され、捕虜は奴隷として売られた"],
  ["ベーコンの反乱", '1676', 1676, 1677, -76.78, 37.21, 'war', "ナサニエル・ベーコンの追随者が先住民を襲い、その後ジェームズタウンを焼いた"],
  ["契約の鎖", '1677', 1677, 1754, -73.75, 42.65, 'pact', "ニューヨークとハウデノソーニー：数十年にわたり更新された同盟"],
  ["プエブロの反乱", '1680', 1680, 1692, -105.94, 35.69, 'war', "ポペの反乱がスペイン人を12年間ニューメキシコから追い出す"],
  ["モントリオールの大和平", '1701', 1701, 1754, -73.57, 45.5, 'pact', "ヌーベルフランスと39の先住民国家が和平を結ぶ"],
  ["タスカローラ戦争", '1711–1715', 1711, 1715, -77.4, 35.6, 'war', "タスカローラは敗れ、多くが北上してハウデノソーニーに加わった"],
  ["ヤマシー戦争", '1715–1717', 1715, 1717, -80.7, 32.5, 'war', "サウスカロライナがほぼ崩壊。インディアンの奴隷交易は縮小"],
  ["ウォーキング・パーチェス", '1737', 1737, 1754, -75.2, 40.65, 'pact', "ペンシルベニアが約1.2 million エーカーのレナペ（デラウェア）の土地を取る"],
];
export const WALK = { acres: 1.2e6, deed: 1686, walk: 1737 };
export const POWHATAN_1622 = 347;
// the event the map follows at year y: the latest begun, for up to 20 years after it began
export const activeEvent = y => { let e = null; for (const ev of EVENTS) if (y >= ev[2] && y < ev[2] + 20 && (!e || ev[2] >= e[2])) e = ev; return e; };
// two movements the map follows along a route: [lon, lat] points, the years the march begins and ends (and, for the
// retreat, the years of the return). The Spanish survivors of the Pueblo Revolt fell back down the Rio Grande to El Paso
// (1680) and Diego de Vargas led the reconquest north from there (1692–1693: NPS, El Camino Real de Tierra Adentro);
// Tuscarora refugees moved north to the Haudenosaunee from 1713 and were adopted as its sixth nation about 1722
// (NCpedia, "Tuscarora War"; Haudenosaunee Confederacy).
export const RETREAT = { pts: [[-105.94, 35.69], [-106.6, 34.6], [-106.85, 33.2], [-106.49, 31.76]], go: [1680, 1681], back: [PUEBLO.back, 1693] };
export const TUSCARORA = { pts: [[-77.4, 35.6], [-77.9, 37.6], [-77.6, 39.6], [-76.6, 41.4], [-75.6, 42.9]], go: [1713, 1722] };

// ---------- 2.6 slavery: the Black share of the population by region (Census, Series Z 1–19) ----------
export const SLAVE = { run: 32, from: 1620, to: 1760 };
export const slaveYear = c => yearOf(c, SLAVE.run, SLAVE.from, SLAVE.to);
// per cent of each region's population that was Black, every twenty years
export const SHARE = {
  ne: [[1620, 0], [1640, 1.5], [1660, 1.8], [1680, 0.7], [1700, 1.8], [1720, 2.3], [1740, 2.9], [1760, 2.8]],
  mid: [[1620, 0], [1640, 10.5], [1660, 11.1], [1680, 10.1], [1700, 6.9], [1720, 10.5], [1740, 7.5], [1760, 6.8]],
  south: [[1620, 0], [1640, 1.8], [1660, 4.7], [1680, 7.3], [1700, 21.5], [1720, 28.1], [1740, 31.6], [1760, 39.7]],
};
export const share = (k, y) => lerpTable(SHARE[k], y);
// the transatlantic slave trade, 1501–1866 (SlaveVoyages estimates)
export const TRADE_TOTAL = { embarked: 12.5e6, landed: 10.7e6, northAmerica: 388747 };
export const NA_SHARE = TRADE_TOTAL.northAmerica / TRADE_TOTAL.landed;   // under 4 per cent
// the laws that made slavery racial and hereditary, and the resistance to it: [year, place, text, kind]
export const LAWS = [
  [1619, "バージニア", "ポイント・コンフォートに上陸した「20. 数人」のアフリカ人", 'event'],
  [1661, "バルバドス", "奴隷法：サウスカロライナとジャマイカの手本", 'law'],
  [1662, "バージニア", "子は母親と同じく奴隷か自由民になる", 'law'],
  [1664, "メリーランド", "終身の奴隷化（durante vita）、子にも及ぶ", 'law'],
  [1667, "バージニア", "洗礼は奴隷を自由にしない", 'law'],
  [1691, "バージニア", "異人種間の結婚を禁止。解放された人は去らなければならない", 'law'],
  [1705, "バージニア", "奴隷法：奴隷にされた人は財産", 'law'],
  [1712, "ニューヨーク", "ニューヨーク市での蜂起", 'revolt'],
  [1738, 'Florida', "モーゼ砦：逃れてきた人々のための自由黒人の町", 'revolt'],
  [1739, "サウスカロライナ", "ストノの反乱", 'revolt'],
  [1740, "サウスカロライナ", "黒人法：集会、金を稼ぐこと、読み方を学ぶことの禁止", 'law'],
  [1741, "ニューヨーク", "陰謀の疑い：数十人が処刑", 'revolt'],
];
export const STONO = { date: "1739年9月9日", river: "ストノ川", miles: 20, leader: "ジェミー（キャトーと呼ばれることもある）", start: 20, peak: 80, whites: '20–25', rebels: '35–50' };
export const GEORGIA_BAN = { banned: 1735, legal: 1751 };
export const ROYAL_AFRICAN = { chartered: 1672, monopolyEnds: 1698 };
export const SERVANTS = "2分の1から3分の2";   // of white immigrants, 1630–1776, came under indenture (Library of Congress)

// ---------- 2.7 society and culture: Whitefield preaching, a press printing ----------
// phase: where in its run the scene starts, so the chapter's one still moment (main.js) finds the crowd full and the ship in
export const AWAKE = { run: 20, crowd: 120, heard: 30000, phase: 0.5 };   // Franklin: Whitefield could be heard by more than 30,000 (Philadelphia, 1739)
export const awakeU = c => frac(c / AWAKE.run + AWAKE.phase);
export const crowdF = c => { const u = awakeU(c); return AWAKE.crowd * (u < 0.5 ? smooth(0.02, 0.42, u) : 1 - smooth(0.6, 0.96, u)); };   // unrounded, for the figure
export const crowdAt = c => Math.round(crowdF(c));
export const PRESS = { per: 4 };                       // sheets per run: the press's platen comes down once a sheet
export const CULTURE = [
  [1636, "ハーバード・カレッジ創設"], [1647, "マサチューセッツの学校法（50世帯の町は学校を維持する）"], [1662, "中間契約"],
  [1687, "ニュートン『プリンキピア』"], [1689, "ロック『統治二論』（日付は1690年）"], [1692, "セイラムの魔女裁判：20人が処刑"],
  [1693, "ウィリアム・アンド・メアリー大学"], [1701, "イェール・カレッジ"], [1704, "『ボストン・ニューズレター』、最初の長続きした植民地の新聞"],
  [1732, "フランクリン『貧しいリチャードの暦』（1733年版の初号）"], [1734, "ノーサンプトンでのエドワーズの信仰復興（1734–35年）"], [1735, "ゼンガー裁判"],
  [1739, "ホイットフィールドの最初の大規模なアメリカ巡回（1739–40年）"], [1741, "エドワーズ「怒れる神の手の中にある罪人」"], [1746, "ニュージャージー大学（プリンストン）、ニューライト派の大学"],
];
export const SALEM = { year: 1692, executed: 20, hanged: 19 };
export const ZENGER = { year: 1735, lawyer: "アンドルー・ハミルトン" };
export const KNOWLES = 1747;

// ---------- 2.8 the period on one strip: a timeline and the population curve ----------
export const LINE = { run: 30, from: 1600, to: 1760 };
export const lineYear = c => yearOf(c, LINE.run, LINE.from, LINE.to);
// [from, to, name, row]: row 0 settlement, 1 conflict with Native peoples, 2 imperial wars, 3 empire and trade, 4 culture
export const SPANS = [
  [1607, 1607, "ジェームズタウン", 0], [1620, 1620, "プリマス", 0], [1630, 1630, "マサチューセッツ湾", 0], [1634, 1634, "メリーランド", 0], [1664, 1664, "ニューヨーク", 0],
  [1681, 1681, "ペンシルベニア", 0], [1732, 1732, "ジョージア", 0],
  [1622, 1622, "1622年の攻撃", 1], [1636, 1638, "ピクォート戦争", 1], [1675, 1676, "メタコムの戦争", 1], [1676, 1676, "ベーコン", 1], [1680, 1692, "プエブロの反乱", 1], [1715, 1717, "ヤマシー戦争", 1],
  [1689, 1697, "ウィリアム王戦争", 2], [1702, 1713, "アン女王戦争", 2], [1744, 1748, "ジョージ王戦争", 2], [1754, 1760, "フレンチ・インディアン戦争", 2],
  [1651, 1651, "航海法", 3], [1660, 1663, "1660年、1663年の法", 3], [1686, 1689, "ニューイングランド自治領", 3], [1721, 1754, "有益なる怠慢", 3], [1733, 1733, "糖蜜法", 3],
  [1692, 1692, "セイラム", 4], [1730, 1745, "大覚醒", 4], [1735, 1735, "ゼンガー", 4], [1739, 1739, "ストノ", 4],
];
export const WARS = [["ウィリアム王戦争", 1689, 1697, "アウクスブルク同盟戦争"], ["アン女王戦争", 1702, 1713, "スペイン継承戦争。ユトレヒト条約"], ["ジョージ王戦争", 1744, 1748, "オーストリア継承戦争。ルイブール占領1745年、1748年に返還"], ["フレンチ・インディアン戦争", 1754, 1763, "七年戦争（1756–1763年）"]];
export const ALBANY = 1754;
