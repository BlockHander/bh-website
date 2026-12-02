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
  ['VA', "Jamestown", 1607, -76.78, 37.21, "Virginia"],
  ['MA', "Plymouth", 1620, -70.66, 41.96, "Plymouth"],
  ['NH', "Portsmouth", 1623, -70.76, 43.07, "New Hampshire"],
  ['MA', "Boston", 1630, -71.06, 42.36, "Massachusetts Bay"],
  ['MD', "St. Mary’s City", 1634, -76.43, 38.19, "Maryland"],
  ['RI', "Providence", 1636, -71.41, 41.82, "Rhode Island"],
  ['CT', "Hartford", 1636, -72.68, 41.76, "Connecticut"],
  ['NC', "Albemarle", 1663, -76.25, 36.1, "Carolina (utara)"],
  ['NY', "New York", 1664, -74.01, 40.7, "New York"],
  ['NJ', "Elizabethtown", 1664, -74.21, 40.66, "New Jersey"],
  ['SC', 'Charles Town', 1670, -79.93, 32.78, "Carolina (selatan)"],
  ['PA', "Philadelphia", 1682, -75.16, 39.95, "Pennsylvania"],
  ['GA', "Savannah", 1733, -81.09, 32.08, "Georgia"],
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
  ["St. Augustine", 1565, -81.31, 29.9, 1.0], ["Misi Apalachee", 1633, -84.28, 30.44, 0.9], ["Pensacola", 1698, -87.2, 30.42, 0.6],
  ["San Gabriel", 1598, -106.08, 36.05, 0.9], ["Santa Fe", 1610, -105.94, 35.69, 1.0], ["El Paso", 1659, -106.49, 31.76, 0.8],
  ["Albuquerque", 1706, -106.65, 35.08, 0.9], ["San Antonio", 1718, -98.49, 29.42, 0.9], ["Los Adaes", 1721, -93.4, 31.6, 0.6],
];
export const PUEBLO = { revolt: 1680, back: 1692, leader: "Popé (Po’pay)", killed: 400, friars: 21, fled: 2000, reconquest: "Diego de Vargas" };
// French posts: [place, year, lon, lat, radius°]: the fur-trade and mission network of the St. Lawrence, Great Lakes and Mississippi
export const FRANCE = [
  ["Port Royal", 1605, -65.5, 44.74, 1.0], ["Quebec", 1608, -71.21, 46.81, 1.0], ['Trois-Rivières', 1634, -72.55, 46.35, 0.8],
  ["Montreal", 1642, -73.57, 45.5, 0.9], ["Sault Ste. Marie", 1668, -84.35, 46.5, 0.6], ["Fort Frontenac", 1673, -76.48, 44.23, 0.6],
  ["Fort St. Louis (Illinois)", 1682, -88.99, 41.32, 0.6], ["Arkansas Post", 1686, -91.35, 34.03, 0.6], ["Cahokia", 1699, -90.15, 38.57, 0.7],
  ["Biloxi", 1699, -88.9, 30.4, 0.6], ["Detroit", 1701, -83.05, 42.33, 0.7], ["Mobile", 1702, -88.04, 30.69, 0.6],
  ["Kaskaskia", 1703, -89.9, 37.9, 0.6], ["Natchitoches", 1714, -93.09, 31.76, 0.5], ["Michilimackinac", 1715, -84.73, 45.78, 0.6],
  ["Natchez", 1716, -91.4, 31.56, 0.5], ["Fort Toulouse", 1717, -86.25, 32.5, 0.5], ["Ouiatenon", 1717, -86.98, 40.4, 0.5],
  ["New Orleans", 1718, -90.07, 29.95, 0.8], ["Fort de Chartres", 1720, -90.16, 38.08, 0.5], ["Fort Niagara", 1726, -79.06, 43.26, 0.5],
  ["Vincennes", 1732, -87.53, 38.68, 0.5], ["Fort Duquesne", 1754, -80.0, 40.44, 0.5],
];
export const ACADIA_TO_BRITAIN = 1713;                // Treaty of Utrecht: Nova Scotia (peninsular Acadia) to Britain
export const SAINT_DOMINGUE = 1697;                   // Treaty of Ryswick: the west of Hispaniola to France
export const JAMAICA = 1655;                          // taken from Spain by an English expedition
// New Netherland (and New Sweden, taken by the Dutch in 1655): [place, year, lon, lat, radius°]
export const DUTCH = [["Fort Orange", 1624, -73.75, 42.65, 0.8], ['New Amsterdam', 1625, -74.01, 40.7, 0.8], ["Esopus (Kingston)", 1652, -74.0, 41.93, 0.6],
  ["Fort Christina (Swedia Baru, Belanda sejak 1655)", 1638, -75.55, 39.74, 0.6]];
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
  { key: 'spain', name: "Spanyol", where: "Florida, New Mexico, Texas", base: "misi dan presidio; encomienda dan repartimiento", who: "prajurit, biarawan, segelintir pemukim" },
  { key: 'france', name: "Prancis", where: "St. Lawrence, Danau-Danau Besar, Mississippi", base: "perdagangan bulu, aliansi, perkawinan campur, misi Yesuit", who: "sedikit: pedagang, pastor, prajurit" },
  { key: 'dutch', name: "Belanda", where: "lembah Hudson", base: "perdagangan bulu lewat Fort Orange; patroonship", who: "sedikit: pedagang perusahaan, petani penyewa" },
  { key: 'england', name: "Inggris", where: "pesisir Atlantik", base: "pertanian di tanah yang dirampas dari bangsa-bangsa pribumi, yang hidup terpisah", who: "banyak: keluarga, pelayan, pendatang karena agama" },
];

// ---------- 2.3 the regions: the colonies, founded in sequence ----------
export const REGION = { run: 40, from: 1600, to: 1754, flow: 2 };   // flow: years a degree, a colony's tiles rising outward from its first settlement (schematic)
export const regionYear = c => yearOf(c, REGION.run, REGION.from, REGION.to);
// [state, colony, year, founder or charter, kind in 1754, region]
export const COLONIES = [
  ['VA', "Virginia", 1607, "Virginia Company of London (milik kerajaan sejak 1624)", 'royal', 'ches'],
  ['MA', "Massachusetts", 1620, "Kaum Pilgrim di Plymouth 1620; kaum Puritan (Winthrop) 1630", "milik kerajaan (sejak 1691)", 'ne'],
  ['NH', "New Hampshire", 1623, "pos penangkapan ikan dan perdagangan (milik kerajaan sejak 1679)", 'royal', 'ne'],
  ['MD', "Maryland", 1634, "Cecil Calvert, Lord Baltimore, untuk kaum Katolik", 'proprietary', 'ches'],
  ['RI', "Rhode Island", 1636, "Roger Williams, setelah diusir", "piagam (pemerintahan sendiri)", 'ne'],
  ['CT', "Connecticut", 1636, "Thomas Hooker; Fundamental Orders 1639", "piagam (pemerintahan sendiri)", 'ne'],
  ['NC', "North Carolina", 1663, "Piagam Carolina untuk delapan pemilik (milik kerajaan sejak 1729)", 'royal', 'ches'],
  ['NY', "New York", 1664, "direbut dari Belanda; Adipati York", "milik kerajaan (sejak 1685)", 'mid'],
  ['NJ', "New Jersey", 1664, "Berkeley dan Carteret (milik kerajaan sejak 1702)", 'royal', 'mid'],
  ['SC', "South Carolina", 1670, "Para pemilik Carolina; Charles Town (milik kerajaan sejak 1729)", 'royal', 'south'],
  ['PA', "Pennsylvania", 1681, "William Penn, seorang Quaker, dari Charles II", 'proprietary', 'mid'],
  ['DE', "Delaware", 1704, "Lower Counties milik Penn; majelis sendiri 1704", "milik pribadi (Penn)", 'mid'],
  ['GA', "Georgia", 1732, "James Oglethorpe dan para wali (milik kerajaan sejak 1752)", "wali, lalu milik kerajaan", 'south'],
];
export const colonyYear = st => (COLONIES.find(c => c[0] === st) || [, , st === 'ME' ? 1630 : Infinity])[2];   // Maine: part of Massachusetts
export const REGIONS = [
  { key: 'ne', name: "New England", crops: "ikan, kayu, kapal; pertanian keluarga kecil", labor: "keluarga; sedikit orang yang diperbudak", ex: "pertemuan kota; kota-kota Puritan" },
  { key: 'mid', name: "Koloni-koloni tengah", crops: "gandum dan serealia lain, tepung", labor: "keluarga, penyewa, pelayan", ex: "paling beragam: Belanda, Inggris, Jerman, Skotlandia-Irlandia, Quaker" },
  { key: 'ches', name: "Chesapeake dan Carolina Utara", crops: 'tobacco', labor: "pelayan kontrak, lalu orang Afrika yang diperbudak", ex: "House of Burgesses (1619): para pemilik perkebunan" },
  { key: 'south', name: "Pesisir Atlantik selatan", crops: "padi dan nila", labor: "orang Afrika yang diperbudak, mayoritas kulit hitam di Carolina Selatan", ex: "bahasa dan budaya Gullah" },
  { key: 'bwi', name: "Hindia Barat Britania", crops: 'sugar', labor: "orang Afrika yang diperbudak, sebagian besar", ex: "Barbados 1627; Jamaika 1655" },
];
export const BURGESSES = 1619, HEADRIGHT = 50, MAYFLOWER = 1620, TOLERATION = 1649, FUNDAMENTAL = 1639, CHARTER_PRIV = 1701;
export const SC_BLACK_MAJORITY = 1708;                // South Carolina's population was majority Black by about 1708
export const foundedBy = y => COLONIES.filter(c => c[2] <= y).length;

// ---------- 2.4 transatlantic trade: the legs of the trade, with their cargoes ----------
export const TRADE = { run: 30 };
// [from, to, cargo, points ([lon, lat]), offset in the run]; the Middle Passage is one leg among them
export const LEGS = [
  { key: 'out', from: "Britania", to: "Afrika Barat", cargo: "kain, senjata api, besi, manik-manik", pts: [[-3, 51], [-14, 40], [-18, 22], [-12, 9], [-1, 5]], off: 0 },
  { key: 'mp', from: "Afrika Barat", to: "Hindia Barat Britania", cargo: "orang Afrika yang diperbudak (Middle Passage)", pts: [[-1, 5], [-20, 7], [-45, 12], [-62, 15], [-77, 18]], off: 1 / 6 },
  { key: 'sugar', from: "Hindia Barat", to: "Britania", cargo: "gula, molase", pts: [[-77, 18], [-70, 28], [-50, 40], [-25, 48], [-5, 50.5]], off: 2 / 6 },
  { key: 'molasses', from: "Hindia Barat", to: "New England", cargo: "molase (untuk rum)", pts: [[-77, 18], [-74, 26], [-72, 35], [-70.5, 41.5]], off: 3 / 6 },
  { key: 'rum', from: "New England", to: "Afrika Barat", cargo: 'rum', pts: [[-70.5, 41.5], [-55, 35], [-30, 20], [-12, 10], [-1, 5]], off: 4 / 6 },
  { key: 'tobacco', from: "Chesapeake", to: "Britania", cargo: "tembakau, padi, nila, bahan perbekalan kapal", pts: [[-76, 37], [-60, 42], [-35, 49], [-5, 51]], off: 5 / 6 },
];
export const tradeU = (c, k) => frac(c / TRADE.run * 2 + LEGS[k].off);   // each ship makes its crossing twice a run
// the Navigation Acts and the laws of mercantilism (dates of passage)
export const ACTS = [
  [1651, "Undang-Undang Navigasi", "barang ke Inggris dan koloninya hanya dengan kapal Inggris (ditujukan kepada Belanda)"],
  [1660, "Undang-Undang Navigasi", "barang tertentu (gula, tembakau, kapas, nila …) hanya dikirim ke Inggris atau koloninya"],
  [1663, "Undang-Undang Staple", "barang Eropa untuk koloni harus melewati Inggris"],
  [1673, "Undang-Undang Bea Perkebunan", "bea atas barang tertentu yang dikirim antarkoloni; petugas bea cukai di Amerika"],
  [1696, "Undang-Undang Navigasi", "pengadilan vice-admiralty; Dewan Perdagangan dibentuk pada tahun yang sama"],
  [1699, "Undang-Undang Wol", "dilarang mengekspor kain wol koloni"],
  [1732, "Undang-Undang Topi", "dilarang mengekspor topi koloni"],
  [1733, "Undang-Undang Molase", "bea enam pence per galon untuk molase asing (Prancis); banyak dihindari"],
  [1750, "Undang-Undang Besi", "dilarang membangun pabrik pemotong dan tempa baru di koloni; besi kasar ke Britania"],
];
export const DOMINION = { from: 1686, to: 1689, governor: "Sir Edmund Andros" };
export const GLORIOUS = 1688;

// ---------- 2.5 interactions: conflicts and alliances, lit in turn ----------
export const MEET = { run: 60, from: 1607, to: 1754 };   // slow enough to read each event's note as it lights
export const meetYear = c => yearOf(c, MEET.run, MEET.from, MEET.to);
// [name, years, start, end, lon, lat, kind: 'war' | 'pact', note]
export const EVENTS = [
  ["Perang Anglo-Powhatan Pertama", '1610–1614', 1610, 1614, -76.9, 37.4, 'war', "berakhir dengan pernikahan Pocahontas dan John Rolfe (1614)"],
  ["Serangan Powhatan 1622", '1622', 1622, 1632, -77.2, 37.5, 'war', "Pejuang Opechancanough membunuh sekitar 347 kolonis, seperempat koloni"],
  ["Perang Pequot", '1636–1638', 1636, 1638, -71.97, 41.36, 'war', "Pembantaian Mystic (1637): sekitar 400–700 orang Pequot tewas"],
  ["Perang Anglo-Powhatan Ketiga", '1644–1646', 1644, 1646, -77.0, 37.1, 'war', "Opechancanough ditangkap dan dibunuh; bangsa Powhatan dijadikan pembayar upeti"],
  ["Perang Berang-Berang", "sekitar 1640-an–1701", 1640, 1701, -77.5, 43.0, 'war', "Haudenosaunee (Iroquois) melawan para pesaing demi perdagangan bulu"],
  ["Perang Metacom (Raja Philip)", '1675–1676', 1675, 1678, -71.27, 41.67, 'war', "sekitar selusin kota hancur; ribuan tewas, tawanan dijual sebagai budak"],
  ["Pemberontakan Bacon", '1676', 1676, 1677, -76.78, 37.21, 'war', "Pengikut Nathaniel Bacon menyerang bangsa-bangsa pribumi, lalu membakar Jamestown"],
  ["Covenant Chain", '1677', 1677, 1754, -73.75, 42.65, 'pact', "New York dan Haudenosaunee: aliansi yang diperbarui selama puluhan tahun"],
  ["Pemberontakan Pueblo", '1680', 1680, 1692, -105.94, 35.69, 'war', "Pemberontakan Popé mengusir orang Spanyol dari New Mexico selama 12 tahun"],
  ["Perdamaian Besar Montreal", '1701', 1701, 1754, -73.57, 45.5, 'pact', "Prancis Baru dan 39 bangsa pribumi berdamai"],
  ["Perang Tuscarora", '1711–1715', 1711, 1715, -77.4, 35.6, 'war', "Tuscarora dikalahkan; banyak yang pindah ke utara bergabung dengan Haudenosaunee"],
  ["Perang Yamasee", '1715–1717', 1715, 1717, -80.7, 32.5, 'war', "Carolina Selatan nyaris runtuh; perdagangan budak Indian menyusut"],
  ["Walking Purchase", '1737', 1737, 1754, -75.2, 40.65, 'pact', "Pennsylvania mengambil sekitar 1.2 juta acre tanah Lenape (Delaware)"],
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
  [1619, "Virginia", "“20. dan beberapa” orang Afrika mendarat di Point Comfort", 'event'],
  [1661, "Barbados", "undang-undang perbudakan: model bagi Carolina Selatan dan Jamaika", 'law'],
  [1662, "Virginia", "anak berstatus budak atau bebas mengikuti ibunya", 'law'],
  [1664, "Maryland", "perbudakan seumur hidup (durante vita), juga untuk anak-anaknya", 'law'],
  [1667, "Virginia", "pembaptisan tidak membebaskan budak", 'law'],
  [1691, "Virginia", "perkawinan antarras dilarang; orang yang dibebaskan harus pergi", 'law'],
  [1705, "Virginia", "undang-undang perbudakan: orang yang diperbudak sebagai harta benda", 'law'],
  [1712, "New York", "pemberontakan di Kota New York", 'revolt'],
  [1738, 'Florida', "Fort Mose: kota kulit hitam merdeka bagi mereka yang melarikan diri", 'revolt'],
  [1739, "South Carolina", "Pemberontakan Stono", 'revolt'],
  [1740, "South Carolina", "Negro Act: dilarang berkumpul, mencari uang, atau belajar membaca", 'law'],
  [1741, "New York", "dugaan persekongkolan: puluhan orang dihukum mati", 'revolt'],
];
export const STONO = { date: "9 September 1739", river: "Sungai Stono", miles: 20, leader: "Jemmy (kadang disebut Cato)", start: 20, peak: 80, whites: '20–25', rebels: '35–50' };
export const GEORGIA_BAN = { banned: 1735, legal: 1751 };
export const ROYAL_AFRICAN = { chartered: 1672, monopolyEnds: 1698 };
export const SERVANTS = "antara setengah dan dua pertiga";   // of white immigrants, 1630–1776, came under indenture (Library of Congress)

// ---------- 2.7 society and culture: Whitefield preaching, a press printing ----------
// phase: where in its run the scene starts, so the chapter's one still moment (main.js) finds the crowd full and the ship in
export const AWAKE = { run: 20, crowd: 120, heard: 30000, phase: 0.5 };   // Franklin: Whitefield could be heard by more than 30,000 (Philadelphia, 1739)
export const awakeU = c => frac(c / AWAKE.run + AWAKE.phase);
export const crowdF = c => { const u = awakeU(c); return AWAKE.crowd * (u < 0.5 ? smooth(0.02, 0.42, u) : 1 - smooth(0.6, 0.96, u)); };   // unrounded, for the figure
export const crowdAt = c => Math.round(crowdF(c));
export const PRESS = { per: 4 };                       // sheets per run: the press's platen comes down once a sheet
export const CULTURE = [
  [1636, "Harvard College didirikan"], [1647, "undang-undang sekolah Massachusetts (kota dengan 50 keluarga wajib punya sekolah)"], [1662, "Halfway Covenant"],
  [1687, "Newton, Principia"], [1689, "Locke, Two Treatises of Government (bertanggal 1690)"], [1692, "Pengadilan penyihir Salem: 20 orang dihukum mati"],
  [1693, "College of William & Mary"], [1701, "Yale College"], [1704, "Boston News-Letter, surat kabar koloni pertama yang bertahan lama"],
  [1732, "Franklin, Poor Richard’s Almanack (terbitan pertama untuk 1733)"], [1734, "Kebangkitan rohani Edwards di Northampton (1734–35)"], [1735, "Pengadilan Zenger"],
  [1739, "Tur besar pertama Whitefield di Amerika (1739–40)"], [1741, "Edwards, “Sinners in the Hands of an Angry God”"], [1746, "College of New Jersey (Princeton), perguruan tinggi New Light"],
];
export const SALEM = { year: 1692, executed: 20, hanged: 19 };
export const ZENGER = { year: 1735, lawyer: "Andrew Hamilton" };
export const KNOWLES = 1747;

// ---------- 2.8 the period on one strip: a timeline and the population curve ----------
export const LINE = { run: 30, from: 1600, to: 1760 };
export const lineYear = c => yearOf(c, LINE.run, LINE.from, LINE.to);
// [from, to, name, row]: row 0 settlement, 1 conflict with Native peoples, 2 imperial wars, 3 empire and trade, 4 culture
export const SPANS = [
  [1607, 1607, "Jamestown", 0], [1620, 1620, "Plymouth", 0], [1630, 1630, "Massachusetts Bay", 0], [1634, 1634, "Maryland", 0], [1664, 1664, "New York", 0],
  [1681, 1681, "Pennsylvania", 0], [1732, 1732, "Georgia", 0],
  [1622, 1622, "Serangan 1622", 1], [1636, 1638, "Perang Pequot", 1], [1675, 1676, "Perang Metacom", 1], [1676, 1676, "Bacon", 1], [1680, 1692, "Pemberontakan Pueblo", 1], [1715, 1717, "Perang Yamasee", 1],
  [1689, 1697, "Perang Raja William", 2], [1702, 1713, "Perang Ratu Anne", 2], [1744, 1748, "Perang Raja George", 2], [1754, 1760, "Perang Prancis dan Indian", 2],
  [1651, 1651, "Undang-Undang Navigasi", 3], [1660, 1663, "Undang-undang 1660, 1663", 3], [1686, 1689, "Dominion of New England", 3], [1721, 1754, "pengabaian yang menguntungkan (salutary neglect)", 3], [1733, 1733, "Undang-Undang Molase", 3],
  [1692, 1692, "Salem", 4], [1730, 1745, "Kebangkitan Besar (Great Awakening)", 4], [1735, 1735, "Zenger", 4], [1739, 1739, "Stono", 4],
];
export const WARS = [["Perang Raja William", 1689, 1697, "Perang Liga Augsburg"], ["Perang Ratu Anne", 1702, 1713, "Perang Suksesi Spanyol; Perjanjian Utrecht"], ["Perang Raja George", 1744, 1748, "Perang Suksesi Austria; Louisbourg direbut 1745, dikembalikan 1748"], ["Perang Prancis dan Indian", 1754, 1763, "Perang Tujuh Tahun (1756–1763)"]];
export const ALBANY = 1754;
