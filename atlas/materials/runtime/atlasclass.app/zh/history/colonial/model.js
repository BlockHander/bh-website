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
  ['VA', "詹姆斯敦", 1607, -76.78, 37.21, "弗吉尼亚"],
  ['MA', "普利茅斯", 1620, -70.66, 41.96, "普利茅斯"],
  ['NH', "朴茨茅斯", 1623, -70.76, 43.07, "新罕布什尔"],
  ['MA', "Boston", 1630, -71.06, 42.36, "马萨诸塞湾"],
  ['MD', "圣玛丽城", 1634, -76.43, 38.19, "马里兰"],
  ['RI', "普罗维登斯", 1636, -71.41, 41.82, "罗德岛"],
  ['CT', "哈特福德", 1636, -72.68, 41.76, "康涅狄格"],
  ['NC', "奥尔巴马尔", 1663, -76.25, 36.1, "卡罗来纳（北）"],
  ['NY', "纽约", 1664, -74.01, 40.7, "纽约"],
  ['NJ', "伊丽莎白镇", 1664, -74.21, 40.66, "新泽西"],
  ['SC', 'Charles Town', 1670, -79.93, 32.78, "卡罗来纳（南）"],
  ['PA', "费城", 1682, -75.16, 39.95, "宾夕法尼亚"],
  ['GA', "萨凡纳", 1733, -81.09, 32.08, "佐治亚"],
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
  ["圣奥古斯丁", 1565, -81.31, 29.9, 1.0], ["阿帕拉奇传教站", 1633, -84.28, 30.44, 0.9], ["彭萨科拉", 1698, -87.2, 30.42, 0.6],
  ["圣加布里埃尔", 1598, -106.08, 36.05, 0.9], ["圣菲", 1610, -105.94, 35.69, 1.0], ["埃尔帕索", 1659, -106.49, 31.76, 0.8],
  ["阿尔伯克基", 1706, -106.65, 35.08, 0.9], ["圣安东尼奥", 1718, -98.49, 29.42, 0.9], ["洛斯阿达埃斯", 1721, -93.4, 31.6, 0.6],
];
export const PUEBLO = { revolt: 1680, back: 1692, leader: "波佩（Po’pay）", killed: 400, friars: 21, fled: 2000, reconquest: "迭戈·德·巴尔加斯" };
// French posts: [place, year, lon, lat, radius°]: the fur-trade and mission network of the St. Lawrence, Great Lakes and Mississippi
export const FRANCE = [
  ["皇家港", 1605, -65.5, 44.74, 1.0], ["魁北克", 1608, -71.21, 46.81, 1.0], ['Trois-Rivières', 1634, -72.55, 46.35, 0.8],
  ["蒙特利尔", 1642, -73.57, 45.5, 0.9], ["苏圣玛丽", 1668, -84.35, 46.5, 0.6], ["弗龙特纳克堡", 1673, -76.48, 44.23, 0.6],
  ["圣路易堡（伊利诺伊）", 1682, -88.99, 41.32, 0.6], ["阿肯色驿站", 1686, -91.35, 34.03, 0.6], ["卡霍基亚", 1699, -90.15, 38.57, 0.7],
  ["比洛克西", 1699, -88.9, 30.4, 0.6], ["底特律", 1701, -83.05, 42.33, 0.7], ["莫比尔", 1702, -88.04, 30.69, 0.6],
  ["卡斯卡斯基亚", 1703, -89.9, 37.9, 0.6], ["纳基托什", 1714, -93.09, 31.76, 0.5], ["麦基诺堡", 1715, -84.73, 45.78, 0.6],
  ["纳奇兹", 1716, -91.4, 31.56, 0.5], ["图卢兹堡", 1717, -86.25, 32.5, 0.5], ["瓦伊腾农", 1717, -86.98, 40.4, 0.5],
  ["新奥尔良", 1718, -90.07, 29.95, 0.8], ["沙特尔堡", 1720, -90.16, 38.08, 0.5], ["尼亚加拉堡", 1726, -79.06, 43.26, 0.5],
  ["文森斯", 1732, -87.53, 38.68, 0.5], ["杜肯堡", 1754, -80.0, 40.44, 0.5],
];
export const ACADIA_TO_BRITAIN = 1713;                // Treaty of Utrecht: Nova Scotia (peninsular Acadia) to Britain
export const SAINT_DOMINGUE = 1697;                   // Treaty of Ryswick: the west of Hispaniola to France
export const JAMAICA = 1655;                          // taken from Spain by an English expedition
// New Netherland (and New Sweden, taken by the Dutch in 1655): [place, year, lon, lat, radius°]
export const DUTCH = [["奥兰治堡", 1624, -73.75, 42.65, 0.8], ['New Amsterdam', 1625, -74.01, 40.7, 0.8], ["埃索珀斯（金斯敦）", 1652, -74.0, 41.93, 0.6],
  ["克里斯蒂娜堡（新瑞典，1655年起属荷兰）", 1638, -75.55, 39.74, 0.6]];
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
  { key: 'spain', name: "西班牙", where: "佛罗里达、新墨西哥、得克萨斯", base: "传教站和军事要塞；监护征赋制和劳役分派制", who: "士兵、修士、少数定居者" },
  { key: 'france', name: "法国", where: "圣劳伦斯河、五大湖、密西西比河", base: "毛皮贸易、结盟、通婚、耶稣会传教", who: "很少：商人、神父、士兵" },
  { key: 'dutch', name: "荷兰", where: "哈德孙河谷", base: "通过奥兰治堡进行的毛皮贸易；大领主制", who: "很少：公司商人、佃农" },
  { key: 'england', name: "英国", where: "大西洋沿岸", base: "在从原住民手中夺来的土地上务农，与原住民分开居住", who: "很多：家庭、仆役、宗教移民" },
];

// ---------- 2.3 the regions: the colonies, founded in sequence ----------
export const REGION = { run: 40, from: 1600, to: 1754, flow: 2 };   // flow: years a degree, a colony's tiles rising outward from its first settlement (schematic)
export const regionYear = c => yearOf(c, REGION.run, REGION.from, REGION.to);
// [state, colony, year, founder or charter, kind in 1754, region]
export const COLONIES = [
  ['VA', "弗吉尼亚", 1607, "伦敦弗吉尼亚公司（1624年起为王室殖民地）", 'royal', 'ches'],
  ['MA', "马萨诸塞", 1620, "1620年普利茅斯的清教分离派朝圣者；1630年温思罗普领导的清教徒", "王室殖民地（1691年起）", 'ne'],
  ['NH', "新罕布什尔", 1623, "渔业和贸易站点（1679年起为王室殖民地）", 'royal', 'ne'],
  ['MD', "马里兰", 1634, "塞西尔·卡尔弗特，巴尔的摩勋爵，为天主教徒而建", 'proprietary', 'ches'],
  ['RI', "罗德岛", 1636, "罗杰·威廉斯，被放逐之后", "特许状（自治）", 'ne'],
  ['CT', "康涅狄格", 1636, "托马斯·胡克；1639年《基本法令》", "特许状（自治）", 'ne'],
  ['NC', "北卡罗来纳", 1663, "卡罗来纳特许状授予八位领主（1729年起为王室殖民地）", 'royal', 'ches'],
  ['NY', "纽约", 1664, "从荷兰人手中夺取；约克公爵", "王室殖民地（1685年起）", 'mid'],
  ['NJ', "新泽西", 1664, "伯克利和卡特里特（1702年起为王室殖民地）", 'royal', 'mid'],
  ['SC', "南卡罗来纳", 1670, "卡罗来纳领主；查尔斯顿（1729年起为王室殖民地）", 'royal', 'south'],
  ['PA', "宾夕法尼亚", 1681, "威廉·佩恩，贵格会教徒，得自查理二世", 'proprietary', 'mid'],
  ['DE', "特拉华", 1704, "佩恩的下三郡；1704年有了自己的议会", "业主殖民地（佩恩）", 'mid'],
  ['GA', "佐治亚", 1732, "詹姆斯·奥格尔索普和受托人（1752年起为王室殖民地）", "受托人管辖，后改为王室殖民地", 'south'],
];
export const colonyYear = st => (COLONIES.find(c => c[0] === st) || [, , st === 'ME' ? 1630 : Infinity])[2];   // Maine: part of Massachusetts
export const REGIONS = [
  { key: 'ne', name: "新英格兰", crops: "鱼、木材、船只；小型家庭农场", labor: "家庭；奴隶很少", ex: "镇民大会；清教徒城镇" },
  { key: 'mid', name: "中部殖民地", crops: "小麦和其他谷物、面粉", labor: "家庭、佃农、仆役", ex: "最多元：荷兰人、英国人、德国人、苏格兰-爱尔兰人、贵格会教徒" },
  { key: 'ches', name: "切萨皮克和北卡罗来纳", crops: 'tobacco', labor: "契约仆役，后来是被奴役的非洲人", ex: "弗吉尼亚公民议会（1619年）：种植园主" },
  { key: 'south', name: "南部大西洋沿岸", crops: "水稻和靛蓝", labor: "被奴役的非洲人，南卡罗来纳以黑人居多", ex: "古勒语言和文化" },
  { key: 'bwi', name: "英属西印度群岛", crops: 'sugar', labor: "被奴役的非洲人，占绝大多数", ex: "巴巴多斯1627年；牙买加1655年" },
];
export const BURGESSES = 1619, HEADRIGHT = 50, MAYFLOWER = 1620, TOLERATION = 1649, FUNDAMENTAL = 1639, CHARTER_PRIV = 1701;
export const SC_BLACK_MAJORITY = 1708;                // South Carolina's population was majority Black by about 1708
export const foundedBy = y => COLONIES.filter(c => c[2] <= y).length;

// ---------- 2.4 transatlantic trade: the legs of the trade, with their cargoes ----------
export const TRADE = { run: 30 };
// [from, to, cargo, points ([lon, lat]), offset in the run]; the Middle Passage is one leg among them
export const LEGS = [
  { key: 'out', from: "英国", to: "西非", cargo: "布匹、枪支、铁、珠子", pts: [[-3, 51], [-14, 40], [-18, 22], [-12, 9], [-1, 5]], off: 0 },
  { key: 'mp', from: "西非", to: "英属西印度群岛", cargo: "被奴役的非洲人（中间航程）", pts: [[-1, 5], [-20, 7], [-45, 12], [-62, 15], [-77, 18]], off: 1 / 6 },
  { key: 'sugar', from: "西印度群岛", to: "英国", cargo: "糖、糖蜜", pts: [[-77, 18], [-70, 28], [-50, 40], [-25, 48], [-5, 50.5]], off: 2 / 6 },
  { key: 'molasses', from: "西印度群岛", to: "新英格兰", cargo: "糖蜜（用来酿朗姆酒）", pts: [[-77, 18], [-74, 26], [-72, 35], [-70.5, 41.5]], off: 3 / 6 },
  { key: 'rum', from: "新英格兰", to: "西非", cargo: 'rum', pts: [[-70.5, 41.5], [-55, 35], [-30, 20], [-12, 10], [-1, 5]], off: 4 / 6 },
  { key: 'tobacco', from: "切萨皮克", to: "英国", cargo: "烟草、水稻、靛蓝、海军物资", pts: [[-76, 37], [-60, 42], [-35, 49], [-5, 51]], off: 5 / 6 },
];
export const tradeU = (c, k) => frac(c / TRADE.run * 2 + LEGS[k].off);   // each ship makes its crossing twice a run
// the Navigation Acts and the laws of mercantilism (dates of passage)
export const ACTS = [
  [1651, "《航海条例》", "货物只能由英国船只运入英国及其殖民地（针对荷兰人）"],
  [1660, "《航海条例》", "列举商品（糖、烟草、棉花、靛蓝等）只能运往英国或其殖民地"],
  [1663, "《主要商品条例》", "运往殖民地的欧洲货物必须经过英国"],
  [1673, "《种植园税法》", "对在殖民地之间运输的列举商品征税；在美洲设立海关官员"],
  [1696, "《航海条例》", "海事法庭；同年设立贸易委员会"],
  [1699, "《羊毛法》", "禁止出口殖民地的毛织品"],
  [1732, "《帽子法》", "禁止出口殖民地的帽子"],
  [1733, "《糖蜜法》", "对外国（法国）糖蜜每加仑征收六便士的税；被广泛规避"],
  [1750, "《铁器法》", "禁止殖民地新建切条厂或锻造厂；生铁运往英国"],
];
export const DOMINION = { from: 1686, to: 1689, governor: "埃德蒙·安德罗斯爵士" };
export const GLORIOUS = 1688;

// ---------- 2.5 interactions: conflicts and alliances, lit in turn ----------
export const MEET = { run: 60, from: 1607, to: 1754 };   // slow enough to read each event's note as it lights
export const meetYear = c => yearOf(c, MEET.run, MEET.from, MEET.to);
// [name, years, start, end, lon, lat, kind: 'war' | 'pact', note]
export const EVENTS = [
  ["第一次英国—波瓦坦战争", '1610–1614', 1610, 1614, -76.9, 37.4, 'war', "以波卡洪塔斯与约翰·罗尔夫结婚（1614年）告终"],
  ["1622年波瓦坦人的袭击", '1622', 1622, 1632, -77.2, 37.5, 'war', "奥佩坎卡诺的战士杀死约347名殖民者，占殖民地人口的四分之一"],
  ["佩科特战争", '1636–1638', 1636, 1638, -71.97, 41.36, 'war', "米斯蒂克大屠杀（1637年）：约400–700名佩科特人被杀"],
  ["第三次英国—波瓦坦战争", '1644–1646', 1644, 1646, -77.0, 37.1, 'war', "奥佩坎卡诺被俘并被杀；波瓦坦人成为纳贡部落"],
  ["海狸战争", "约1640年代–1701年", 1640, 1701, -77.5, 43.0, 'war', "易洛魁人（豪德诺索尼人）与竞争毛皮贸易的对手作战"],
  ["梅塔科姆（菲利普国王）战争", '1675–1676', 1675, 1678, -71.27, 41.67, 'war', "约十几个城镇被毁；数千人被杀，俘虏被卖为奴"],
  ["培根叛乱", '1676', 1676, 1677, -76.78, 37.21, 'war', "纳撒尼尔·培根的追随者攻击原住民，然后烧毁了詹姆斯敦"],
  ["盟约链", '1677', 1677, 1754, -73.75, 42.65, 'pact', "纽约与易洛魁人：一个延续了几十年的同盟"],
  ["普韦布洛起义", '1680', 1680, 1692, -105.94, 35.69, 'war', "波佩领导的起义把西班牙人赶出新墨西哥12年"],
  ["蒙特利尔大和平", '1701', 1701, 1754, -73.57, 45.5, 'pact', "新法兰西与39个原住民部族议和"],
  ["图斯卡罗拉战争", '1711–1715', 1711, 1715, -77.4, 35.6, 'war', "图斯卡罗拉人战败；许多人北迁加入易洛魁人"],
  ["亚马西战争", '1715–1717', 1715, 1717, -80.7, 32.5, 'war', "南卡罗来纳几乎崩溃；印第安人奴隶贸易萎缩"],
  ["“步行购地”", '1737', 1737, 1754, -75.2, 40.65, 'pact', "宾夕法尼亚夺取了莱纳佩（特拉华）人约1.2百万英亩土地"],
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
  [1619, "弗吉尼亚", "“20多个”非洲人在康福特角登陆", 'event'],
  [1661, "巴巴多斯", "奴隶法典：南卡罗来纳和牙买加奴隶法典的范本", 'law'],
  [1662, "弗吉尼亚", "孩子是奴隶还是自由人，随母亲而定", 'law'],
  [1664, "马里兰", "终身为奴（durante vita），子女也是", 'law'],
  [1667, "弗吉尼亚", "受洗不能使奴隶获得自由", 'law'],
  [1691, "弗吉尼亚", "禁止跨种族婚姻；被释放的人必须离开", 'law'],
  [1705, "弗吉尼亚", "奴隶法典：被奴役的人是财产", 'law'],
  [1712, "纽约", "纽约市的一次暴动", 'revolt'],
  [1738, 'Florida', "莫斯堡：为逃亡者设立的自由黑人城镇", 'revolt'],
  [1739, "南卡罗来纳", "斯托诺起义", 'revolt'],
  [1740, "南卡罗来纳", "《黑人法》：不得集会、挣钱或学习阅读", 'law'],
  [1741, "纽约", "所谓的阴谋：数十人被处决", 'revolt'],
];
export const STONO = { date: "1739年9月9日", river: "斯托诺河", miles: 20, leader: "杰米（有时称卡托）", start: 20, peak: 80, whites: '20–25', rebels: '35–50' };
export const GEORGIA_BAN = { banned: 1735, legal: 1751 };
export const ROYAL_AFRICAN = { chartered: 1672, monopolyEnds: 1698 };
export const SERVANTS = "二分之一到三分之二之间";   // of white immigrants, 1630–1776, came under indenture (Library of Congress)

// ---------- 2.7 society and culture: Whitefield preaching, a press printing ----------
// phase: where in its run the scene starts, so the chapter's one still moment (main.js) finds the crowd full and the ship in
export const AWAKE = { run: 20, crowd: 120, heard: 30000, phase: 0.5 };   // Franklin: Whitefield could be heard by more than 30,000 (Philadelphia, 1739)
export const awakeU = c => frac(c / AWAKE.run + AWAKE.phase);
export const crowdF = c => { const u = awakeU(c); return AWAKE.crowd * (u < 0.5 ? smooth(0.02, 0.42, u) : 1 - smooth(0.6, 0.96, u)); };   // unrounded, for the figure
export const crowdAt = c => Math.round(crowdF(c));
export const PRESS = { per: 4 };                       // sheets per run: the press's platen comes down once a sheet
export const CULTURE = [
  [1636, "哈佛学院创立"], [1647, "马萨诸塞学校法（有50户人家的城镇须设一所学校）"], [1662, "半途盟约"],
  [1687, "牛顿，《原理》"], [1689, "洛克，《政府论两篇》（标注为1690年）"], [1692, "塞勒姆女巫审判：20人被处决"],
  [1693, "威廉与玛丽学院"], [1701, "耶鲁学院"], [1704, "《波士顿新闻信》，第一份持续出版的殖民地报纸"],
  [1732, "富兰克林，《穷理查年鉴》（1733年的第一期）"], [1734, "爱德华兹在北安普顿的复兴运动（1734–35年）"], [1735, "曾格审判"],
  [1739, "怀特菲尔德第一次大规模的美洲巡回布道（1739–40年）"], [1741, "爱德华兹，《落在愤怒上帝手中的罪人》"], [1746, "新泽西学院（普林斯顿），一所新光派学院"],
];
export const SALEM = { year: 1692, executed: 20, hanged: 19 };
export const ZENGER = { year: 1735, lawyer: "安德鲁·汉密尔顿" };
export const KNOWLES = 1747;

// ---------- 2.8 the period on one strip: a timeline and the population curve ----------
export const LINE = { run: 30, from: 1600, to: 1760 };
export const lineYear = c => yearOf(c, LINE.run, LINE.from, LINE.to);
// [from, to, name, row]: row 0 settlement, 1 conflict with Native peoples, 2 imperial wars, 3 empire and trade, 4 culture
export const SPANS = [
  [1607, 1607, "詹姆斯敦", 0], [1620, 1620, "普利茅斯", 0], [1630, 1630, "马萨诸塞湾", 0], [1634, 1634, "马里兰", 0], [1664, 1664, "纽约", 0],
  [1681, 1681, "宾夕法尼亚", 0], [1732, 1732, "佐治亚", 0],
  [1622, 1622, "1622年的袭击", 1], [1636, 1638, "佩科特战争", 1], [1675, 1676, "梅塔科姆战争", 1], [1676, 1676, "培根", 1], [1680, 1692, "普韦布洛起义", 1], [1715, 1717, "亚马西战争", 1],
  [1689, 1697, "威廉国王战争", 2], [1702, 1713, "安妮女王战争", 2], [1744, 1748, "乔治国王战争", 2], [1754, 1760, "法国与印第安人战争", 2],
  [1651, 1651, "《航海条例》", 3], [1660, 1663, "1660年、1663年的法案", 3], [1686, 1689, "新英格兰自治领", 3], [1721, 1754, "有益的忽视", 3], [1733, 1733, "《糖蜜法》", 3],
  [1692, 1692, "塞勒姆", 4], [1730, 1745, "大觉醒运动", 4], [1735, 1735, "曾格", 4], [1739, 1739, "斯托诺", 4],
];
export const WARS = [["威廉国王战争", 1689, 1697, "大同盟战争"], ["安妮女王战争", 1702, 1713, "西班牙王位继承战争；《乌得勒支条约》"], ["乔治国王战争", 1744, 1748, "奥地利王位继承战争；路易斯堡1745年被攻占，1748年归还"], ["法国与印第安人战争", 1754, 1763, "七年战争（1756–1763年）"]];
export const ALBANY = 1754;
