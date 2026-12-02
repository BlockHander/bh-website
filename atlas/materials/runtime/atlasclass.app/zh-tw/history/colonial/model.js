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
  ['VA', "詹姆斯鎮", 1607, -76.78, 37.21, "維吉尼亞"],
  ['MA', "普利茅斯", 1620, -70.66, 41.96, "普利茅斯"],
  ['NH', "樸茨茅斯", 1623, -70.76, 43.07, "新罕布夏"],
  ['MA', "Boston", 1630, -71.06, 42.36, "麻薩諸塞灣"],
  ['MD', "聖瑪麗城", 1634, -76.43, 38.19, "馬里蘭"],
  ['RI', "普羅維登斯", 1636, -71.41, 41.82, "羅德島"],
  ['CT', "哈特福", 1636, -72.68, 41.76, "康乃狄克"],
  ['NC', "阿爾比馬爾", 1663, -76.25, 36.1, "卡羅來納(北部)"],
  ['NY', "紐約", 1664, -74.01, 40.7, "紐約"],
  ['NJ', "伊莉莎白鎮", 1664, -74.21, 40.66, "紐澤西"],
  ['SC', 'Charles Town', 1670, -79.93, 32.78, "卡羅來納(南部)"],
  ['PA', "費城", 1682, -75.16, 39.95, "賓夕法尼亞"],
  ['GA', "薩凡納", 1733, -81.09, 32.08, "喬治亞"],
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
  ["聖奧古斯丁", 1565, -81.31, 29.9, 1.0], ["阿帕拉契傳教站", 1633, -84.28, 30.44, 0.9], ["彭薩科拉", 1698, -87.2, 30.42, 0.6],
  ["聖加百列", 1598, -106.08, 36.05, 0.9], ["聖塔菲", 1610, -105.94, 35.69, 1.0], ["埃爾帕索", 1659, -106.49, 31.76, 0.8],
  ["阿布奎基", 1706, -106.65, 35.08, 0.9], ["聖安東尼奧", 1718, -98.49, 29.42, 0.9], ["洛斯阿達耶斯", 1721, -93.4, 31.6, 0.6],
];
export const PUEBLO = { revolt: 1680, back: 1692, leader: "波佩(Po’pay)", killed: 400, friars: 21, fled: 2000, reconquest: "迭戈.德.巴爾加斯" };
// French posts: [place, year, lon, lat, radius°]: the fur-trade and mission network of the St. Lawrence, Great Lakes and Mississippi
export const FRANCE = [
  ["皇家港", 1605, -65.5, 44.74, 1.0], ["魁北克", 1608, -71.21, 46.81, 1.0], ['Trois-Rivières', 1634, -72.55, 46.35, 0.8],
  ["蒙特婁", 1642, -73.57, 45.5, 0.9], ["蘇聖瑪麗", 1668, -84.35, 46.5, 0.6], ["弗隆特納克堡", 1673, -76.48, 44.23, 0.6],
  ["聖路易堡(伊利諾)", 1682, -88.99, 41.32, 0.6], ["阿肯色驛站", 1686, -91.35, 34.03, 0.6], ["卡霍基亞", 1699, -90.15, 38.57, 0.7],
  ["比洛克西", 1699, -88.9, 30.4, 0.6], ["底特律", 1701, -83.05, 42.33, 0.7], ["莫比爾", 1702, -88.04, 30.69, 0.6],
  ["卡斯卡斯基亞", 1703, -89.9, 37.9, 0.6], ["納奇托什", 1714, -93.09, 31.76, 0.5], ["麥基諾堡", 1715, -84.73, 45.78, 0.6],
  ["納奇茲", 1716, -91.4, 31.56, 0.5], ["圖盧茲堡", 1717, -86.25, 32.5, 0.5], ["瓦伊亞堡", 1717, -86.98, 40.4, 0.5],
  ["紐奧良", 1718, -90.07, 29.95, 0.8], ["沙特爾堡", 1720, -90.16, 38.08, 0.5], ["尼加拉堡", 1726, -79.06, 43.26, 0.5],
  ["文森斯", 1732, -87.53, 38.68, 0.5], ["迪肯堡", 1754, -80.0, 40.44, 0.5],
];
export const ACADIA_TO_BRITAIN = 1713;                // Treaty of Utrecht: Nova Scotia (peninsular Acadia) to Britain
export const SAINT_DOMINGUE = 1697;                   // Treaty of Ryswick: the west of Hispaniola to France
export const JAMAICA = 1655;                          // taken from Spain by an English expedition
// New Netherland (and New Sweden, taken by the Dutch in 1655): [place, year, lon, lat, radius°]
export const DUTCH = [["奧蘭治堡", 1624, -73.75, 42.65, 0.8], ['New Amsterdam', 1625, -74.01, 40.7, 0.8], ["埃索珀斯(金斯頓)", 1652, -74.0, 41.93, 0.6],
  ["克里斯蒂娜堡(新瑞典,1655 年起屬荷蘭)", 1638, -75.55, 39.74, 0.6]];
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
  { key: 'spain', name: "西班牙", where: "佛羅里達、新墨西哥、德克薩斯", base: "傳教站與要塞;監護征賦制與勞役分派制", who: "士兵、修士、少數殖民者" },
  { key: 'france', name: "法國", where: "聖羅倫斯河、五大湖、密西西比河", base: "毛皮貿易、結盟、通婚、耶穌會傳教", who: "很少:商人、神父、士兵" },
  { key: 'dutch', name: "荷蘭", where: "哈德遜河谷", base: "經由奧蘭治堡的毛皮貿易;大地主制", who: "很少:公司商人、佃農" },
  { key: 'england', name: "英國", where: "大西洋沿岸", base: "在從原住民手中奪取的土地上務農,與原住民分開居住", who: "很多:家庭、僕役、宗教移民" },
];

// ---------- 2.3 the regions: the colonies, founded in sequence ----------
export const REGION = { run: 40, from: 1600, to: 1754, flow: 2 };   // flow: years a degree, a colony's tiles rising outward from its first settlement (schematic)
export const regionYear = c => yearOf(c, REGION.run, REGION.from, REGION.to);
// [state, colony, year, founder or charter, kind in 1754, region]
export const COLONIES = [
  ['VA', "維吉尼亞", 1607, "倫敦的維吉尼亞公司(1624 年起為王室殖民地)", 'royal', 'ches'],
  ['MA', "麻薩諸塞", 1620, "1620 年普利茅斯的清教徒先驅(Pilgrims);1630 年的清教徒(Puritans,溫斯羅普)", "王室殖民地(1691 年起)", 'ne'],
  ['NH', "新罕布夏", 1623, "漁業與貿易站(1679 年起為王室殖民地)", 'royal', 'ne'],
  ['MD', "馬里蘭", 1634, "塞西爾.卡爾弗特,巴爾的摩勳爵,為天主教徒而建", 'proprietary', 'ches'],
  ['RI', "羅德島", 1636, "羅傑.威廉斯,在被放逐之後", "特許狀(自治)", 'ne'],
  ['CT', "康乃狄克", 1636, "湯瑪斯.胡克;1639 年《基本法令》", "特許狀(自治)", 'ne'],
  ['NC', "北卡羅來納", 1663, "授予八名業主的卡羅來納特許狀(1729 年起為王室殖民地)", 'royal', 'ches'],
  ['NY', "紐約", 1664, "從荷蘭人手中奪取;約克公爵", "王室殖民地(1685 年起)", 'mid'],
  ['NJ', "紐澤西", 1664, "伯克利與卡特里特(1702 年起為王室殖民地)", 'royal', 'mid'],
  ['SC', "南卡羅來納", 1670, "卡羅來納業主;查爾斯頓(1729 年起為王室殖民地)", 'royal', 'south'],
  ['PA', "賓夕法尼亞", 1681, "威廉.佩恩,貴格會教徒,得自查理二世", 'proprietary', 'mid'],
  ['DE', "德拉瓦", 1704, "佩恩的下三郡;1704 年起有自己的議會", "業主殖民地(佩恩)", 'mid'],
  ['GA', "喬治亞", 1732, "詹姆斯.奧格爾索普與受託人(1752 年起為王室殖民地)", "受託人,後為王室殖民地", 'south'],
];
export const colonyYear = st => (COLONIES.find(c => c[0] === st) || [, , st === 'ME' ? 1630 : Infinity])[2];   // Maine: part of Massachusetts
export const REGIONS = [
  { key: 'ne', name: "新英格蘭", crops: "魚、木材、船;小型家庭農場", labor: "家庭;很少奴隸", ex: "鎮民大會;清教徒城鎮" },
  { key: 'mid', name: "中部殖民地", crops: "小麥與其他穀物、麵粉", labor: "家庭、佃農、僕役", ex: "最多元:荷蘭人、英國人、德國人、蘇格蘭愛爾蘭人、貴格會教徒" },
  { key: 'ches', name: "切薩皮克與北卡羅來納", crops: 'tobacco', labor: "契約僕役,後為被奴役的非洲人", ex: "維吉尼亞殖民地議會(House of Burgesses,1619):種植園主" },
  { key: 'south', name: "南大西洋沿岸", crops: "稻米與靛藍", labor: "被奴役的非洲人,南卡羅來納黑人占多數", ex: "古拉語言與文化" },
  { key: 'bwi', name: "英屬西印度群島", crops: 'sugar', labor: "被奴役的非洲人,占絕大多數", ex: "1627 年巴貝多;1655 年牙買加" },
];
export const BURGESSES = 1619, HEADRIGHT = 50, MAYFLOWER = 1620, TOLERATION = 1649, FUNDAMENTAL = 1639, CHARTER_PRIV = 1701;
export const SC_BLACK_MAJORITY = 1708;                // South Carolina's population was majority Black by about 1708
export const foundedBy = y => COLONIES.filter(c => c[2] <= y).length;

// ---------- 2.4 transatlantic trade: the legs of the trade, with their cargoes ----------
export const TRADE = { run: 30 };
// [from, to, cargo, points ([lon, lat]), offset in the run]; the Middle Passage is one leg among them
export const LEGS = [
  { key: 'out', from: "英國", to: "西非", cargo: "布料、槍枝、鐵、珠子", pts: [[-3, 51], [-14, 40], [-18, 22], [-12, 9], [-1, 5]], off: 0 },
  { key: 'mp', from: "西非", to: "英屬西印度群島", cargo: "被奴役的非洲人(中間航程)", pts: [[-1, 5], [-20, 7], [-45, 12], [-62, 15], [-77, 18]], off: 1 / 6 },
  { key: 'sugar', from: "西印度群島", to: "英國", cargo: "糖、糖蜜", pts: [[-77, 18], [-70, 28], [-50, 40], [-25, 48], [-5, 50.5]], off: 2 / 6 },
  { key: 'molasses', from: "西印度群島", to: "新英格蘭", cargo: "糖蜜(用來釀朗姆酒)", pts: [[-77, 18], [-74, 26], [-72, 35], [-70.5, 41.5]], off: 3 / 6 },
  { key: 'rum', from: "新英格蘭", to: "西非", cargo: 'rum', pts: [[-70.5, 41.5], [-55, 35], [-30, 20], [-12, 10], [-1, 5]], off: 4 / 6 },
  { key: 'tobacco', from: "切薩皮克", to: "英國", cargo: "菸草、稻米、靛藍、海軍補給品", pts: [[-76, 37], [-60, 42], [-35, 49], [-5, 51]], off: 5 / 6 },
];
export const tradeU = (c, k) => frac(c / TRADE.run * 2 + LEGS[k].off);   // each ship makes its crossing twice a run
// the Navigation Acts and the laws of mercantilism (dates of passage)
export const ACTS = [
  [1651, "《航海法》", "貨物只能由英國船隻運入英國及其殖民地(針對荷蘭人)"],
  [1660, "《航海法》", "列舉商品(糖、菸草、棉花、靛藍……)只能運往英國或其殖民地"],
  [1663, "《主要商品法》", "運往殖民地的歐洲貨物必須經過英國"],
  [1673, "《種植園關稅法》", "對殖民地之間運送的列舉商品課稅;美洲設有海關官員"],
  [1696, "《航海法》", "海事法院;貿易委員會於同年設立"],
  [1699, "《羊毛法》", "禁止出口殖民地的毛織品"],
  [1732, "《帽子法》", "禁止出口殖民地的帽子"],
  [1733, "《糖蜜法》", "對外國(法國)糖蜜每加侖課六便士稅;被廣泛規避"],
  [1750, "《鐵法》", "禁止殖民地新建切鐵廠或鍛造廠;生鐵運往英國"],
];
export const DOMINION = { from: 1686, to: 1689, governor: "愛德蒙.安德羅斯爵士" };
export const GLORIOUS = 1688;

// ---------- 2.5 interactions: conflicts and alliances, lit in turn ----------
export const MEET = { run: 60, from: 1607, to: 1754 };   // slow enough to read each event's note as it lights
export const meetYear = c => yearOf(c, MEET.run, MEET.from, MEET.to);
// [name, years, start, end, lon, lat, kind: 'war' | 'pact', note]
export const EVENTS = [
  ["第一次英國–波瓦坦戰爭", '1610–1614', 1610, 1614, -76.9, 37.4, 'war', "以波卡洪塔斯與約翰.羅爾夫結婚(1614)告終"],
  ["1622 年波瓦坦人的攻擊", '1622', 1622, 1632, -77.2, 37.5, 'war', "歐佩昌卡諾的戰士殺死約 347 名殖民者,占殖民地的四分之一"],
  ["皮闊特戰爭", '1636–1638', 1636, 1638, -71.97, 41.36, 'war', "米斯蒂克大屠殺(1637):約 400–700 名皮闊特人被殺"],
  ["第三次英國–波瓦坦戰爭", '1644–1646', 1644, 1646, -77.0, 37.1, 'war', "歐佩昌卡諾被俘並遭殺害;波瓦坦人成為納貢者"],
  ["海狸戰爭", "約 1640 年代至 1701 年", 1640, 1701, -77.5, 43.0, 'war', "易洛魁人(Haudenosaunee)與毛皮貿易的對手作戰"],
  ["梅塔科姆(菲利普王)戰爭", '1675–1676', 1675, 1678, -71.27, 41.67, 'war', "約十幾個城鎮被毀;數千人喪生,俘虜被賣為奴隸"],
  ["培根叛亂", '1676', 1676, 1677, -76.78, 37.21, 'war', "納撒尼爾.培根的追隨者攻擊原住民,接著燒毀詹姆斯鎮"],
  ["盟約之鏈", '1677', 1677, 1754, -73.75, 42.65, 'pact', "紐約與易洛魁人:數十年間不斷重申的同盟"],
  ["普韋布洛起義", '1680', 1680, 1692, -105.94, 35.69, 'war', "波佩的起義把西班牙人逐出新墨西哥 12 年"],
  ["蒙特婁大和平", '1701', 1701, 1754, -73.57, 45.5, 'pact', "新法蘭西與 39 個原住民民族締結和平"],
  ["圖斯卡洛拉戰爭", '1711–1715', 1711, 1715, -77.4, 35.6, 'war', "圖斯卡洛拉人戰敗;許多人北遷加入易洛魁人"],
  ["亞馬西戰爭", '1715–1717', 1715, 1717, -80.7, 32.5, 'war', "南卡羅來納幾乎崩潰;印第安人奴隸貿易萎縮"],
  ["步行購地", '1737', 1737, 1754, -75.2, 40.65, 'pact', "賓夕法尼亞取得萊納佩(德拉瓦)人約 1.2 million 英畝土地"],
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
  [1619, "維吉尼亞", "「20. 多名」非洲人在康福特角上岸", 'event'],
  [1661, "巴貝多", "奴隸法典:南卡羅來納與牙買加奴隸法典的範本", 'law'],
  [1662, "維吉尼亞", "孩子是奴隸或自由人,依母親而定", 'law'],
  [1664, "馬里蘭", "終身奴役(durante vita),子女也是", 'law'],
  [1667, "維吉尼亞", "受洗不能使奴隸獲得自由", 'law'],
  [1691, "維吉尼亞", "禁止異族通婚;被釋放的人必須離開", 'law'],
  [1705, "維吉尼亞", "奴隸法典:被奴役者被視為財產", 'law'],
  [1712, "紐約", "紐約市的一場暴動", 'revolt'],
  [1738, 'Florida', "莫斯堡:為逃亡者設立的自由黑人城鎮", 'revolt'],
  [1739, "南卡羅來納", "斯托諾叛亂", 'revolt'],
  [1740, "南卡羅來納", "《黑人法》:禁止集會、賺錢或學習讀書", 'law'],
  [1741, "紐約", "所謂的陰謀:數十人被處決", 'revolt'],
];
export const STONO = { date: "1739 年 9 月 9 日", river: "斯托諾河", miles: 20, leader: "傑米(有時稱卡托)", start: 20, peak: 80, whites: '20–25', rebels: '35–50' };
export const GEORGIA_BAN = { banned: 1735, legal: 1751 };
export const ROYAL_AFRICAN = { chartered: 1672, monopolyEnds: 1698 };
export const SERVANTS = "二分之一到三分之二";   // of white immigrants, 1630–1776, came under indenture (Library of Congress)

// ---------- 2.7 society and culture: Whitefield preaching, a press printing ----------
// phase: where in its run the scene starts, so the chapter's one still moment (main.js) finds the crowd full and the ship in
export const AWAKE = { run: 20, crowd: 120, heard: 30000, phase: 0.5 };   // Franklin: Whitefield could be heard by more than 30,000 (Philadelphia, 1739)
export const awakeU = c => frac(c / AWAKE.run + AWAKE.phase);
export const crowdF = c => { const u = awakeU(c); return AWAKE.crowd * (u < 0.5 ? smooth(0.02, 0.42, u) : 1 - smooth(0.6, 0.96, u)); };   // unrounded, for the figure
export const crowdAt = c => Math.round(crowdF(c));
export const PRESS = { per: 4 };                       // sheets per run: the press's platen comes down once a sheet
export const CULTURE = [
  [1636, "哈佛學院創立"], [1647, "麻薩諸塞學校法(50 戶的城鎮須設一所學校)"], [1662, "半途盟約"],
  [1687, "牛頓,《原理》(Principia)"], [1689, "洛克,《政府論兩篇》(Two Treatises of Government,日期標為 1690)"], [1692, "塞勒姆女巫審判:20 人被處決"],
  [1693, "威廉與瑪麗學院"], [1701, "耶魯學院"], [1704, "《波士頓新聞信》(Boston News-Letter),第一份長期發行的殖民地報紙"],
  [1732, "富蘭克林,《窮理查年鑑》(Poor Richard’s Almanack,1733 年首期)"], [1734, "愛德華茲在北安普敦的信仰復興(1734–35)"], [1735, "曾格審判"],
  [1739, "懷特菲爾德首次大規模的美洲巡迴佈道(1739–40)"], [1741, "愛德華茲,〈落在憤怒上帝手中的罪人〉(“Sinners in the Hands of an Angry God”)"], [1746, "新澤西學院(普林斯頓),新光派學院"],
];
export const SALEM = { year: 1692, executed: 20, hanged: 19 };
export const ZENGER = { year: 1735, lawyer: "安德魯.漢密爾頓" };
export const KNOWLES = 1747;

// ---------- 2.8 the period on one strip: a timeline and the population curve ----------
export const LINE = { run: 30, from: 1600, to: 1760 };
export const lineYear = c => yearOf(c, LINE.run, LINE.from, LINE.to);
// [from, to, name, row]: row 0 settlement, 1 conflict with Native peoples, 2 imperial wars, 3 empire and trade, 4 culture
export const SPANS = [
  [1607, 1607, "詹姆斯鎮", 0], [1620, 1620, "普利茅斯", 0], [1630, 1630, "麻薩諸塞灣", 0], [1634, 1634, "馬里蘭", 0], [1664, 1664, "紐約", 0],
  [1681, 1681, "賓夕法尼亞", 0], [1732, 1732, "喬治亞", 0],
  [1622, 1622, "1622 年的攻擊", 1], [1636, 1638, "皮闊特戰爭", 1], [1675, 1676, "梅塔科姆戰爭", 1], [1676, 1676, "培根", 1], [1680, 1692, "普韋布洛起義", 1], [1715, 1717, "亞馬西戰爭", 1],
  [1689, 1697, "威廉國王戰爭", 2], [1702, 1713, "安妮女王戰爭", 2], [1744, 1748, "喬治國王戰爭", 2], [1754, 1760, "法國與印第安人戰爭", 2],
  [1651, 1651, "《航海法》", 3], [1660, 1663, "1660、1663 年的法案", 3], [1686, 1689, "新英格蘭自治領", 3], [1721, 1754, "有益的忽視", 3], [1733, 1733, "《糖蜜法》", 3],
  [1692, 1692, "塞勒姆", 4], [1730, 1745, "大覺醒", 4], [1735, 1735, "曾格", 4], [1739, 1739, "斯托諾", 4],
];
export const WARS = [["威廉國王戰爭", 1689, 1697, "奧格斯堡同盟戰爭"], ["安妮女王戰爭", 1702, 1713, "西班牙王位繼承戰爭;《烏特勒支條約》"], ["喬治國王戰爭", 1744, 1748, "奧地利王位繼承戰爭;1745 年攻占路易斯堡,1748 年歸還"], ["法國與印第安人戰爭", 1754, 1763, "七年戰爭(1756–1763)"]];
export const ALBANY = 1754;
