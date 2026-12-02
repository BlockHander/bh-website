// The early republic, 1800–1848: every number the pages quote and the figure draws, with where it comes from. Pure
// functions; each scene of the figure reads one clock (seconds) through the helpers below, and every loop closes on itself.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// the last entry of a dated list [[t, …], …] at or before t
export const at = (list, t) => { let r = list[0]; for (const e of list) if (t >= e[0]) r = e; return r; };

// each scene's still moment, for readers who ask for reduced motion (seconds on that scene's clock)
export const STILL = { cover: 12, lc: 9.5, mo: 13, war: 16.4, east: 12, mill: 5, vote: 15.5, removal: 13, culture: 15, revival: 4, reform: 15, black: 14, south: 19, cause: 26 };

// ---------- 4.1 the republic grows: when each piece of land became part of the United States ----------
// Treaty years; areas in square miles from the Census Bureau's table of territorial acquisitions (via the
// "United States territorial acquisitions table"). Florida: Adams–Onís Treaty signed 1819 (in force 1821); West Florida
// was seized in pieces, 1810 (the Louisiana parishes) and 1813 (Mobile). Red River basin: Convention of 1818.
export const ACQ = [
  { year: 1783, name: "Hiệp ước Paris", area: 892135 },
  { year: 1803, name: "Vụ mua Louisiana", area: 827987, from: "Pháp", price: "15 triệu đô la" },
  { year: 1810, name: "Tây Florida (các giáo hạt của Louisiana)", from: "Tây Ban Nha (bị chiếm)" },
  { year: 1813, name: "Tây Florida (Mobile)", from: "Tây Ban Nha (bị chiếm)" },
  { year: 1818, name: "lưu vực sông Red", from: "Anh (Công ước 1818)" },
  { year: 1819, name: "Florida", from: "Tây Ban Nha (Hiệp ước Adams–Onís)" },
  { year: 1845, name: "Texas", area: 389166, from: "Cộng hòa Texas (được sáp nhập)" },
  { year: 1846, name: "Vùng Oregon phía nam vĩ tuyến 49°", area: 286541, from: "Anh (Hiệp ước Oregon)" },
  { year: 1848, name: "Vùng nhượng lại từ Mexico", area: 529189, from: "Mexico (Hiệp ước Guadalupe Hidalgo)" },
];
const EAST = ['ME', 'NH', 'VT', 'MA', 'RI', 'CT', 'NY', 'NJ', 'PA', 'DE', 'MD', 'VA', 'WV', 'NC', 'SC', 'GA', 'OH', 'KY', 'TN', 'IN', 'IL', 'MI', 'WI', 'AL', 'MS', 'DC'];
// the Arkansas River's latitude across Colorado (Pueblo −104.6°, its source near −106.3°): part of the 1819 line
const arkLat = lon => lon > -104.6 ? 38.1 : 38.25 + (-104.6 - lon) * 0.55;
// the year a tile (its modern state and position) became U.S. land; Infinity: not by 1848. Hand-drawn to the hex grid
// (half a degree): boundaries follow the treaties of the day, not the modern states. ponytail: the Mississippi, the
// continental divide and the Gila are straight-line approximations; good to a tile, not for a close-up.
export function acquired(t) {
  const { state: s, lon, lat } = t;
  if (!s) return Infinity;
  if (s === 'FL') return 1819;
  if (s === 'LA' && lat >= 30.2 && lon >= -91.3) return 1810;                 // the Florida parishes, east of the river
  if ((s === 'AL' || s === 'MS') && lat < 31) return 1813;
  if (s === 'MN') return lon > -93.3 || (lat > 45.5 && lon > -94) ? 1783 : lat > 47 ? 1818 : 1803;
  if (EAST.includes(s)) return 1783;
  if (s === 'ND') return lon > -99 && lat > 46.5 ? 1818 : 1803;
  if (['LA', 'AR', 'MO', 'IA', 'SD', 'NE'].includes(s)) return 1803;
  if (s === 'KS') return lon < -100 && lat < 38 ? 1845 : 1803;
  if (s === 'OK') return lon < -100 ? 1845 : 1803;
  if (s === 'TX') return 1845;
  if (s === 'MT') return lon > -112.8 ? 1803 : 1846;
  if (s === 'WY') return lat < 42 && lon < -106.3 ? 1848 : lon > -110 + (45 - lat) * 0.8 ? 1803 : 1846;
  if (s === 'CO') return lat > arkLat(lon) && lon > -106.3 ? 1803 : lon > -106.6 ? 1845 : 1848;
  if (s === 'NM') return lon > -106.6 ? 1845 : lat < 32.5 ? Infinity : 1848;
  if (s === 'AZ') return lat > 32.8 ? 1848 : Infinity;                        // south of the Gila: the Gadsden Purchase, 1853
  if (['OR', 'WA', 'ID'].includes(s)) return 1846;
  if (['CA', 'NV', 'UT'].includes(s)) return 1848;
  return Infinity;
}
// statehood (the year each state was admitted); the original thirteen and VT 1791, KY 1792, TN 1796 were states by 1800
export const ADMIT = { OH: 1803, LA: 1812, IN: 1816, MS: 1817, IL: 1818, AL: 1819, ME: 1820, MO: 1821, AR: 1836, MI: 1837, FL: 1845, TX: 1845, IA: 1846, WI: 1848 };
export const STATES_1800 = ['NH', 'MA', 'RI', 'CT', 'NY', 'NJ', 'PA', 'DE', 'MD', 'VA', 'NC', 'SC', 'GA', 'VT', 'KY', 'TN'];
// a state's admission year (WV was part of Virginia, Maine of Massachusetts until 1820)
export const admitted = s => STATES_1800.includes(s) ? 1788 : ADMIT[s] ?? Infinity;
// the year a tile's land lay inside some state (Maine was part of Massachusetts, West Virginia of Virginia)
export const stateLand = s => s === 'ME' || s === 'WV' ? 1788 : admitted(s);
export const statesIn = y => STATES_1800.length + Object.values(ADMIT).filter(a => a <= y).length;
export const COVER = { run: 24, y0: 1800, y1: 1848 };
export const coverYear = c => sweep(c, COVER.y0, COVER.y1, COVER.run);
export const lastAcq = y => ACQ.filter(a => a.year <= y).pop();

// ---------- 4.2 Jefferson: the Louisiana Purchase and Lewis and Clark ----------
// Purchase treaty signed in Paris, 30 April 1803; about $15 million; ~828,000 sq mi. Corps of Discovery: left Camp
// Dubois near St. Louis May 1804; wintered at Fort Mandan 1804–05; reached the Pacific November 1805; wintered at
// Fort Clatsop; back in St. Louis 23 September 1806 (NPS, Lewis and Clark National Historic Trail).
export const LC = { run: 18 };
export const LC_ROUTE = [   // [lon, lat], St. Louis up the Missouri, over the Rockies, down the Columbia
  [-90.2, 38.6], [-92.2, 38.6], [-94.6, 39.1], [-95.9, 41.3], [-96.4, 42.5], [-98.5, 43.0], [-100.4, 44.4], [-101.3, 47.3],
  [-104.0, 48.0], [-107.5, 47.6], [-111.3, 47.5], [-111.5, 45.9], [-113.4, 45.0], [-114.6, 46.6], [-116.0, 46.4], [-117.0, 46.4],
  [-119.0, 46.2], [-121.2, 45.6], [-123.9, 46.1]];
// u of the run: out along the route (0.05–0.6), at Fort Clatsop (0.6–0.7), back (0.7–0.95)
export const LC_STEPS = [
  [0.00, "Tháng 5 năm 1804: ngược sông Missouri từ St. Louis"],
  [0.20, "mùa đông 1804–05: Pháo đài Mandan, nơi Sacagawea gia nhập"],
  [0.30, "mùa hè 1805: Great Falls, rồi vượt dãy Rocky"],
  [0.52, "Tháng 10 năm 1805: xuôi sông Columbia"],
  [0.60, "Tháng 11 năm 1805: Thái Bình Dương; mùa đông ở Pháo đài Clatsop"],
  [0.70, "1806: hành trình trở về"],
  [0.95, "Tháng 9 năm 1806: trở lại St. Louis"],
];
// Clark's return, July 1806: from Travelers' Rest over Bozeman Pass and down the Yellowstone, rejoining Lewis below its
// mouth on 12 August (NPS, Lewis and Clark NHT); Lewis went back by the Great Falls and the Marias
export const LC_CLARK = [[-114.1, 46.75], [-113.2, 45.6], [-112.6, 45.2], [-111.5, 45.9], [-110.9, 45.7], [-110.56, 45.66], [-108.5, 45.78],
  [-107.9, 46.0], [-105.84, 46.4], [-104.7, 47.1], [-104.0, 48.0]];
export const lcU = c => frac(c / LC.run);
export const lcPos = u => u < 0.05 ? 0 : u < 0.6 ? (u < 0.2 ? 0.38 * smooth(0.05, 0.2, u) : u < 0.3 ? 0.38 : 0.38 + 0.62 * smooth(0.3, 0.6, u)) : u < 0.7 ? 1 : 1 - smooth(0.7, 0.95, u);
export const lcStep = c => at(LC_STEPS, lcU(c))[1];
export const LP = { price: 15, area: 827987 };              // $ million; sq mi
export const LP_ACRE = LP.price * 1e8 / (LP.area * 640);     // cents an acre

// ---------- 4.3 the Missouri Compromise ----------
// In 1819 the Union had 11 free and 11 slave states (Alabama, December 1819). Maine admitted free, 15 March 1820;
// Missouri slave, 10 August 1821; slavery barred from the rest of the Purchase north of 36°30′ (NARA, Missouri Compromise).
export const FREE_1819 = ['NH', 'MA', 'RI', 'CT', 'NY', 'NJ', 'PA', 'VT', 'OH', 'IN', 'IL'];
export const SLAVE_1819 = ['DE', 'MD', 'VA', 'NC', 'SC', 'GA', 'KY', 'TN', 'LA', 'MS', 'AL'];
export const MO = { run: 16, line: 36.5, maine: 1820, missouri: 1821, tallmadge: 1819 };
export const MO_STEPS = [
  [0.00, "Tháng 2 năm 1819: tu chính án Tallmadge"],
  [0.25, "Tháng 3 năm 1820: Maine được kết nạp, là bang tự do"],
  [0.45, "Tháng 3 năm 1820: không có chế độ nô lệ ở phía bắc vĩ tuyến 36°30′ trong vùng đất mua"],
  [0.65, "Tháng 8 năm 1821: Missouri được kết nạp, là bang nô lệ"],
];
export const moU = c => frac(c / MO.run);
export const moStep = c => at(MO_STEPS, moU(c))[1];
export const moCount = c => { const u = moU(c); return { free: FREE_1819.length + (u >= 0.25 ? 1 : 0), slave: SLAVE_1819.length + (u >= 0.65 ? 1 : 0) }; };
// presidential electoral votes in 1820: Monroe 231 of 232 (one New Hampshire elector, William Plumer, voted for J. Q. Adams)
export const E1820 = { monroe: 231, total: 232 };
// the Tariff of 1816 and the Second Bank (chartered 1816 for 20 years); the Bonus Bill, vetoed by Madison 3 March 1817
export const BANK2 = { chartered: 1816, years: 20, veto: 1832, expired: 1836 };

// ---------- 4.4 the War of 1812 and the world stage ----------
// battles and events, [year as a decimal, name, lon, lat, side that won ('us' | 'uk' | '')]
export const WAR = { run: 20, y0: 1811.75, y1: 1815.1, declared: "18 tháng 6 năm 1812", ghent: "24 tháng 12 năm 1814", usKilled: 2260 };   // DoD: 2,260 U.S. killed in action
export const BATTLES = [
  [1811.85, "Tippecanoe, tháng 11 năm 1811", -86.85, 40.5, 'us'],
  [1812.62, "Detroit đầu hàng, tháng 8 năm 1812", -83.05, 42.33, 'uk'],
  [1812.79, "Queenston Heights, tháng 10 năm 1812", -79.05, 43.16, 'uk'],
  [1813.70, "Hồ Erie, tháng 9 năm 1813", -82.8, 41.65, 'us'],
  [1813.76, "Sông Thames, tháng 10 năm 1813: Tecumseh tử trận", -81.9, 42.55, 'us'],
  [1814.23, "Horseshoe Bend, tháng 3 năm 1814", -85.74, 32.98, 'us'],
  [1814.65, "Washington bị đốt, tháng 8 năm 1814", -77.04, 38.9, 'uk'],
  [1814.70, "Plattsburgh, tháng 9 năm 1814", -73.45, 44.7, 'us'],
  [1814.71, "Pháo đài McHenry, tháng 9 năm 1814", -76.58, 39.26, 'us'],
  [1815.02, "New Orleans, tháng 1 năm 1815", -89.99, 29.94, 'us'],
];
export const warYear = c => WAR.y0 + (WAR.y1 - WAR.y0) * smooth(0.04, 0.9, frac(c / WAR.run));
export const fmtMonth = y => { const m = ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"]; const yy = Math.floor(y + 1e-6); return `${m[Math.min(11, Math.floor((y - yy) * 12))]} ${yy}`; };
// the British fleet: Bermuda → the Chesapeake (Aug 1814) → Jamaica → New Orleans (Dec 1814)
export const FLEET = [[-64.8, 32.3], [-70, 35], [-75.6, 37.2], [-76.3, 38.4], [-75.6, 37.0], [-74, 33], [-78, 27], [-84, 25.5], [-88.5, 28.6], [-89.6, 29.5]];
// its schedule: out of Bermuda (early August 1814), in the Chesapeake from 19 August (landing at Benedict) until it
// sailed in mid-October, at Lake Borgne below New Orleans by mid-December (Naval History and Heritage Command)
export const FLEET_T = [1814.55, 1814.63, 1814.79, 1814.96];
// the Senate in 1819: two senators a state, 22 free and 22 slave
export const SENATORS = 2;

// ---------- 4.5 the market revolution: roads, canals, rails and wires ----------
// [name, kind, from-year, to-year, points]; kind: road | canal | rail | wire. National Road begun at Cumberland 1811, at
// Wheeling 1818, at Columbus 1833. Erie Canal begun 1817, opened 26 Oct 1825 (363 mi, 83 locks, about $7 million).
// Ohio & Erie Canal 1827–32. Pennsylvania Main Line 1834. B&O chartered 1827, first 13 miles 1830, Harpers Ferry 1834,
// Cumberland 1842. South Carolina Canal & Rail Road (Charleston–Hamburg, 136 mi) 1833. Morse's line, Washington–
// Baltimore, 24 May 1844.
export const LINKS = [
  ["Đường Quốc lộ", 'road', 1811, 1818, [[-78.76, 39.65], [-79.7, 39.9], [-80.72, 40.06]]],
  ["Đường Quốc lộ", 'road', 1825, 1833, [[-80.72, 40.06], [-81.6, 40.0], [-82.0, 39.95], [-83.0, 39.96]]],
  ["Kênh Erie", 'canal', 1817, 1825, [[-73.75, 42.65], [-74.6, 42.95], [-75.4, 43.2], [-76.15, 43.05], [-77.6, 43.15], [-78.7, 43.17], [-78.88, 42.9]]],
  ["Kênh Ohio & Erie", 'canal', 1827, 1832, [[-81.69, 41.5], [-81.52, 41.08], [-81.6, 40.5], [-82.0, 40.0], [-82.6, 39.6], [-82.98, 38.73]]],
  ["Tuyến chính Pennsylvania", 'canal', 1826, 1834, [[-75.16, 39.95], [-76.3, 40.04], [-76.88, 40.27], [-77.6, 40.5], [-78.4, 40.5], [-79.0, 40.4], [-80.0, 40.44]]],
  ["Đường sắt Baltimore & Ohio", 'rail', 1828, 1842, [[-76.61, 39.29], [-76.8, 39.27], [-77.4, 39.3], [-77.74, 39.32], [-78.2, 39.55], [-78.76, 39.65]]],
  ["Đường sắt Charleston & Hamburg", 'rail', 1830, 1833, [[-79.93, 32.78], [-80.6, 33.1], [-81.2, 33.35], [-81.97, 33.49]]],
  ["Đường sắt Boston & Lowell", 'rail', 1832, 1835, [[-71.06, 42.36], [-71.2, 42.5], [-71.32, 42.64]]],
  ["Máy điện báo của Morse", 'wire', 1843.5, 1844.4, [[-77.04, 38.9], [-76.61, 39.29]]],
];
// rivers the steamboats ran: Fulton's Clermont, New York–Albany, August 1807; the New Orleans, the first steamboat
// down the Ohio, from Pittsburgh, October 1811 (Library of Congress; Hunter, Steamboats on the Western Rivers)
export const RIVERS = [
  ["Sông Hudson", 1807, [[-74.0, 40.7], [-73.93, 41.1], [-73.95, 41.5], [-73.94, 41.95], [-73.8, 42.3], [-73.75, 42.65]]],
  ["Sông Ohio", 1811, [[-80.0, 40.44], [-80.5, 40.6], [-80.72, 40.07], [-81.45, 39.42], [-82.15, 38.85], [-82.99, 38.73], [-84.51, 39.1], [-85.0, 38.75], [-85.76, 38.25], [-86.6, 37.95], [-87.57, 37.97], [-88.2, 37.45], [-89.18, 37.0]]],
];
export const ERIE = { opened: "26 tháng 10 năm 1825", miles: 363, locks: 83, cost: "7 triệu đô la", before: 100, after: 10 };   // freight $/ton, Buffalo–New York, roughly
// days of travel from New York (Historical Statistics of the U.S., Df8–12, from Paullin's Atlas, 1932)
export const TRAVEL = [[1800, { Boston: 4, Charleston: 10, 'New Orleans': 27, Chicago: 42 }], [1830, { Boston: 1.5, Charleston: 6, 'New Orleans': 14, Chicago: 19 }], [1857, { Charleston: 2, 'New Orleans': 5, Chicago: 2 }]];
// miles of railroad in operation (Poor's Manual, in Historical Statistics)
export const RAIL = [[1830, 23], [1840, 2818], [1850, 9021]];
export const EAST_RUN = 24;
export const eastYear = c => sweep(c, 1800, 1850, EAST_RUN);
export const INVENT = [[1793, "máy tách hạt bông (Whitney)"], [1807, "tàu Clermont của Fulton trên sông Hudson"], [1831, "máy gặt của McCormick (bằng sáng chế 1834)"], [1837, "lưỡi cày thép của Deere"], [1844, "Máy điện báo của Morse"]];

// ---------- 4.6 the market revolution's society: Lowell ----------
// Boston Manufacturing Company, Waltham 1814; Lowell's first mills 1823; work about 73 hours a week (often cited:
// 5 a.m. to 7 p.m. with breaks); strikes ("turn-outs") against wage cuts and higher board, 1834 and 1836; Lowell Female
// Labor Reform Association 1845 (constitution 1846). Immigrants by decade: DHS Yearbook of Immigration Statistics.
export const MILL = { run: 12, hours: 73, waltham: 1814, lowell: 1823, strikes: [1834, 1836], lflra: 1845 };
export const IMMIG = [['1821–30', 143439], ['1831–40', 599125], ['1841–50', 1713251]];
export const millU = c => frac(c / MILL.run);
// the mill day on the loop: bell 0.0, walk in 0.05–0.25, at work 0.25–0.75, walk home 0.75–0.95
export const millStep = c => { const u = millU(c); return u < 0.05 ? "chuông reo" : u < 0.25 ? "đến nhà máy" : u < 0.75 ? "bên khung cửi" : u < 0.95 ? "về lại nhà trọ" : "chuông reo"; };
export const POP = { 1800: 5308483, 1850: 23191876 };      // Census

// ---------- 4.7 expanding democracy ----------
// turnout, % of eligible voters (1824: 26.9%; 1828–48: American Presidency Project)
export const TURNOUT = [[1824, 26.9], [1828, 57.6], [1832, 55.4], [1836, 57.8], [1840, 80.2], [1844, 78.9], [1848, 72.7]];
// 1824: electoral votes (261; a majority is 131) and the House vote of 9 February 1825, by states
export const E1824 = [["Jackson", 99, 7], ["Adams", 84, 13], ["Crawford", 41, 4], ["Clay", 37, 0]];
export const E1824_TOTAL = 261, E1824_MAJ = 131, E1824_POP = [["Jackson", 41], ["Adams", 31]];   // rounded % of the popular vote (sources differ by a point)
export const E1828 = [["Jackson", 178], ["Adams", 83]];
export const E1832 = [["Jackson", 219], ["Clay", 49]];
export const E1840 = [["Harrison", 234], ["Van Buren", 60]];
export const VOTE = { run: 18 };
export const voteU = c => frac(c / VOTE.run);
export const VOTE_STEPS = [[0, "1824: bốn ứng cử viên Dân chủ-Cộng hòa; không ai đạt đa số"], [0.33, "Tháng 2 năm 1825: Hạ viện chọn Adams"], [0.6, "1828: Jackson thắng áp đảo"], [0.72, "1832–48: tỉ lệ đi bầu vẫn cao, 80% năm 1840"]];
// when each turnout bar rises on the loop: 1824 with its election, 1828 with Jackson's, the rest after
const turnAt = k => k === 0 ? 0.04 : k === 1 ? 0.62 : 0.72 + 0.04 * (k - 2);
export const turnRise = (k, u) => smooth(turnAt(k), turnAt(k) + 0.06, u) * (1 - smooth(0.95, 1, u));
export const turnNow = c => { const u = voteU(c); let r = TURNOUT[0]; TURNOUT.forEach((e, k) => { if (turnRise(k, u) > 0.5) r = e; }); return r; };
export const voteStep = c => at(VOTE_STEPS, voteU(c))[1];
// suffrage: dates the pages quote (Keyssar, The Right to Vote)
export const SUFF = { njWomen: 1807, nyWhite: 1821, nyBlack: 250, paBlack: 1838, dorr: 1842 };

// ---------- 4.8 Jackson: the Bank, nullification, removal ----------
export const NULL = { tariff: 1828, exposition: 1828, ordinance: "Tháng 11 năm 1832", proclamation: "Tháng 12 năm 1832", force: "Tháng 3 năm 1833", compromise: 1833 };
export const BANKWAR = { veto: "10 tháng 7 năm 1832", removal: 1833, specie: 1836, panic: 1837 };
export const REMOVAL_ACT = { signed: "28 tháng 5 năm 1830", senate: [28, 19], house: [102, 97] };   // House count: 102–97 in most sources (101–97 and 103–97 also given)
// the removal of the five southeastern nations: treaty year, removal years, homeland [lon, lat] polygon (approximate,
// c. 1830), route west to Indian Territory. Cherokee: 15,000–17,000 removed in 1838–39; about 4,000 died (the estimate
// of the missionary doctor Elizur Butler; NPS). The Seminole fought the Second Seminole War, 1835–42.
export const NATIONS = [
  { name: "Choctaw", treaty: [1830, "Dancing Rabbit Creek"], go: [1831, 1834], home: [[-90.6, 31.1], [-88.2, 31.0], [-88.3, 33.5], [-89.8, 33.7], [-90.7, 32.6]],
    route: [[-89.4, 32.4], [-90.9, 32.35], [-91.4, 33.6], [-92.3, 34.75], [-93.8, 34.4], [-95.3, 34.4]] },
  { name: "Chickasaw", treaty: [1832, "Pontotoc Creek"], go: [1837, 1838], home: [[-89.6, 33.8], [-88.1, 33.8], [-87.7, 34.9], [-89.3, 35.0]],
    route: [[-88.9, 34.4], [-90.05, 35.15], [-91.6, 34.9], [-93.5, 34.6], [-96.2, 34.3]] },
  { name: "Creek", treaty: [1832, "Cusseta"], go: [1836, 1837], home: [[-87.6, 32.0], [-85.0, 31.8], [-84.9, 33.8], [-86.6, 33.9]],
    route: [[-85.9, 32.8], [-86.8, 34.6], [-88.0, 35.2], [-90.05, 35.15], [-92.3, 34.75], [-95.3, 35.75]] },
  { name: "Cherokee", treaty: [1835, "New Echota"], go: [1838, 1839], home: [[-86.0, 34.0], [-84.0, 33.9], [-83.0, 34.8], [-83.5, 35.6], [-85.3, 35.2], [-86.2, 34.6]],
    route: [[-84.9, 35.2], [-86.8, 36.15], [-87.5, 36.85], [-88.5, 37.4], [-89.6, 37.3], [-91.0, 37.3], [-93.3, 37.2], [-94.4, 36.4], [-94.97, 35.9]] },
  { name: "Seminole", treaty: [1832, "Payne’s Landing"], go: [1836, 1842], home: [[-82.9, 29.8], [-81.2, 29.6], [-80.6, 27.0], [-81.8, 26.4], [-82.6, 28.0]],
    route: [[-82.45, 27.95], [-84.5, 28.6], [-88.0, 29.2], [-90.07, 29.95], [-91.2, 32.0], [-91.3, 33.8], [-92.3, 34.75], [-95.3, 35.8]] },
];
export const CHEROKEE = { removed: '15,000–17,000', died: "khoảng 4,000", ross: "John Ross" };
export const REM = { run: 24, y0: 1830, y1: 1843 };
export const remYear = c => REM.y0 + (REM.y1 - REM.y0) * smooth(0.03, 0.9, frac(c / REM.run));
export const remEnds = c => { const u = frac(c / REM.run); return smooth(0, 0.03, u) * (1 - smooth(0.94, 1, u)); };

// ---------- 4.9 an American culture ----------
export const WORKS = [
  [1819, "Irving", "The Sketch Book", "Rip Van Winkle; Sleepy Hollow"],
  [1825, "Cole", "những bức tranh phong cảnh đầu tiên về sông Hudson", 'painting'],
  [1826, "Cooper", "The Last of the Mohicans", "tiểu thuyết miền biên cương"],
  [1828, "Webster", "An American Dictionary", "chính tả kiểu Mĩ"],
  [1835, 'Tocqueville', "Democracy in America", "góc nhìn của một người Pháp"],
  [1836, "Emerson", "Nature", "Chủ nghĩa Siêu việt"],
  [1843, "Poe", "The Tell-Tale Heart", "Gothic Mĩ"],
  [1845, "Fuller", "Woman in the Nineteenth Century", "từ “The Great Lawsuit,” 1843"],
  [1845, "Douglass", "Narrative of the Life", "tự thuật của người nô lệ"],
];
export const CULT = { run: 16 };
export const cultYear = c => 1815 + 35 * smooth(0.04, 0.85, frac(c / CULT.run));

// ---------- 4.10 the Second Great Awakening ----------
// Cane Ridge, Kentucky, August 1801: estimates of the crowd run from about 10,000 to 25,000. Methodists: 2.5% of
// religious adherents in 1776, 34.2% in 1850 (Finke and Stark, The Churching of America).
export const REVIVAL = { run: 12, caneRidge: 1801, crowd: '10,000–25,000', meth0: 2.5, meth1: 34.2, rochester: '1830–31', bookMormon: 1830, ame: 1816 };
export const revU = c => frac(c / REVIVAL.run);

// ---------- 4.11 reform: drinking falls as the movements grow ----------
// gallons of pure alcohol a year per American aged 15 and over (Rorabaugh, Journal of Studies on Alcohol, 1976)
export const ALCOHOL = [[1800, 6.6], [1805, 6.8], [1810, 7.1], [1815, 6.8], [1820, 6.8], [1825, 7.0], [1830, 7.1], [1835, 5.0], [1840, 3.1], [1845, 1.8], [1850, 1.8]];
export const alcohol = y => { for (let i = 1; i < ALCOHOL.length; i++) if (y <= ALCOHOL[i][0]) { const [a, va] = ALCOHOL[i - 1], [b, vb] = ALCOHOL[i]; const u = (y - a) / (b - a); return va + (vb - va) * u; } return ALCOHOL.at(-1)[1]; };
export const REFORMS = [
  [1816, "Hội Di dân"], [1826, "Hội Kiêng rượu"], [1831, "The Liberator"], [1833, "Hội Chống Chế độ Nô lệ"],
  [1837, "Ủy ban Giáo dục của Mann"], [1843, "Dix về các trại tâm thần"], [1848, "Seneca Falls"],
];
export const SENECA = { dates: "19–20 tháng 7 năm 1848", women: 68, men: 32 };
export const REF = { run: 20 };
export const refYear = c => 1800 + 50 * smooth(0.04, 0.85, frac(c / REF.run));

// ---------- 4.12 African Americans: the census ----------
// Census Bureau, Population Division Working Paper 56, table 1
export const CENSUS = [[1800, 108435, 893602], [1810, 186446, 1191362], [1820, 233634, 1538022], [1830, 319599, 2009043], [1840, 386293, 2487355], [1850, 434495, 3204313]];
export const REVOLTS = [[1800, "Âm mưu của Gabriel, Virginia"], [1811, "Cuộc nổi dậy German Coast, Louisiana"], [1822, "Âm mưu của Denmark Vesey, Charleston"], [1831, "Cuộc nổi dậy của Nat Turner, Virginia"]];
export const BLACK = { run: 16, freedomsJournal: 1827, walker: 1829, turnerKilled: '55–60', importBan: 1808 };   // Turner: about 55–60 white people killed
export const blackYear = c => 1800 + 52 * smooth(0.04, 0.85, frac(c / BLACK.run));

// ---------- 4.13 the South: cotton and slavery grow together ----------
// cotton, thousands of bales (Historical Statistics of the U.S. 1789–1945; series differ, especially for 1850)
export const COTTON = [[1800, 73], [1810, 178], [1820, 335], [1830, 732], [1840, 1348], [1850, 2136]];
export const SOUTH = { run: 12, gin: 1793, patent: 1794, positiveGood: 1837 };
export const lerpSeries = (S, y, k = 1) => { for (let i = 1; i < S.length; i++) if (y <= S[i][0]) { const u = (y - S[i - 1][0]) / (S[i][0] - S[i - 1][0]); return S[i - 1][k] + (S[i][k] - S[i - 1][k]) * u; } return S.at(-1)[k]; };
export const southYear = c => 1800 + 50 * smooth(0.04, 0.85, frac(c / (2 * SOUTH.run)));

// ---------- 4.14 causation: the period on one strip ----------
export const PRES = [[1801, 1809, "Jefferson", 'red'], [1809, 1817, "Madison", 'red'], [1817, 1825, "Monroe", 'red'], [1825, 1829, "J. Q. Adams", 'blue'],
  [1829, 1837, "Jackson", 'red'], [1837, 1841, "Van Buren", 'red'], [1841, 1845, "Harrison, Tyler", 'blue'], [1845, 1849, "Polk", 'red']];
// causes and their effects: [cause year, cause, effect year, effect]
export const CHAINS = [
  [1793, "máy tách hạt bông", 1820, "Thỏa hiệp Missouri"],
  [1807, "Cấm vận", 1814, "các nhà máy ở New England"],
  [1816, "Ngân hàng thứ hai được cấp phép", 1832, "phủ quyết ngân hàng"],
  [1836, "Specie Circular", 1837, "Cuộc khủng hoảng năm 1837"],
  [1801, "Cuộc phục hưng Cane Ridge", 1833, "Hội Chống Chế độ Nô lệ"],
  [1828, "Biểu thuế Ghê tởm", 1832, 'nullification'],
  [1830, "Đạo luật Di dời Người da đỏ", 1838, "Con đường Nước mắt"],
  [1840, "phụ nữ chống chế độ nô lệ bị cấm tham dự, London", 1848, "Seneca Falls"],
];
export const CAUSE = { run: 30 };
export const causeYear = c => 1795 + 55 * smooth(0.03, 0.88, frac(c / CAUSE.run));
