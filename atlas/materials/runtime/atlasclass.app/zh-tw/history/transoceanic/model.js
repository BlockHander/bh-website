// Transoceanic interconnections, c. 1450–1750: every date, number and name the pages, plates, readouts and questions
// use, and the clock of each scene. Pure functions; every loop closes on its scene's run (40 s each). Sources are noted
// line by line (Britannica unless said); where historians disagree the page says "about" or "estimates vary".
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const RUN = 40;
export const PERIOD = { from: 1450, to: 1750 };
export const EXAM = '12–15%';

// ---------- the cover: who held what, year by year, on the world map ----------
// pow: pt Portugal, es Spain (red: the Iberian maritime empires); nl the Dutch, en England, fr France (blue: the
// northern Europeans and their companies); land: the great land-based states (dark). Each region spreads from its seed
// between d0 and d1; `lost: [year, pow]` hands it on. near: tiles within that many degrees of the seed (a post).
// Regions and dates are approximate: a schematic of control and claims, not a survey.
export const COVER = { run: RUN };
export const coverYear = c => PERIOD.from + (PERIOD.to - PERIOD.from) * arc(frac(c / COVER.run));
const US = (...s) => t => s.includes(t.state) && t.lon > -81.5;
export const RULE = [
  // Iberia and its posts
  { pow: 'pt', name: 'Portugal', d0: 1400, d1: 1400, seed: [-9.1, 38.7], where: t => t.country === 'Portugal' },
  { pow: 'es', name: "卡斯提亞與亞拉岡", d0: 1400, d1: 1400, seed: [-3.7, 40.4], where: t => t.country === 'Spain' },
  { pow: 'pt', name: "埃爾米納", d0: 1482, d1: 1482, seed: [-1.35, 5.1], near: 2.6, lost: [1637, 'nl'] },   // Dutch take it, 1637
  { pow: 'pt', name: "索法拉與莫三比克", d0: 1505, d1: 1510, seed: [40.7, -15.0], near: 4 },          // Sofala 1505, Mozambique Island 1507
  { pow: 'pt', name: "果阿", d0: 1510, d1: 1510, seed: [73.8, 15.5], near: 2.4 },                           // Albuquerque, 1510
  { pow: 'pt', name: "麻六甲", d0: 1511, d1: 1511, seed: [102.25, 2.2], near: 2.4, lost: [1641, 'nl'] },
  { pow: 'pt', name: "荷莫茲", d0: 1515, d1: 1515, seed: [56.3, 27.1], near: 2.4, lost: [1622, 'land'] },  // to Safavid Persia with English ships
  { pow: 'pt', name: "錫蘭海岸", d0: 1517, d1: 1530, seed: [79.9, 6.9], near: 2.6, lost: [1658, 'nl'] },
  { pow: 'pt', name: "澳門", d0: 1557, d1: 1557, seed: [113.5, 22.2], near: 1.8 },
  { pow: 'pt', name: 'Angola', d0: 1576, d1: 1620, seed: [13.2, -8.8], near: 4.5 },                       // Luanda, 1576
  { pow: 'pt', name: "巴西(沿海)", d0: 1500, d1: 1600, seed: [-39.1, -16.4], where: t => t.country === 'Brazil' && t.lon > -46.5 },
  { pow: 'pt', name: "巴西(內陸)", d0: 1600, d1: 1750, seed: [-46.6, -23.5], where: t => t.country === 'Brazil' },   // bandeirantes; Treaty of Madrid, 1750
  { pow: 'es', name: 'Cuba', d0: 1511, d1: 1514, seed: [-77.9, 21.4], where: t => t.country === 'Cuba' },
  { pow: 'es', name: 'Panama', d0: 1510, d1: 1519, seed: [-79.5, 9], where: t => t.country === 'Panama' || t.country === 'Costa Rica' },
  { pow: 'es', name: "墨西哥中部", d0: 1519, d1: 1525, seed: [-96.1, 19.2], where: t => t.country === 'Mexico' && t.lat < 22.5 },
  { pow: 'es', name: "中美洲", d0: 1523, d1: 1530, seed: [-90.5, 14.6], where: t => ["瓜地馬拉", "薩爾瓦多", "宏都拉斯", "尼加拉瓜"].includes(t.country) },
  { pow: 'es', name: "新西班牙北部", d0: 1530, d1: 1600, seed: [-102.6, 22.8], where: t => t.country === 'Mexico' },
  { pow: 'es', name: "秘魯與安地斯山區", d0: 1532, d1: 1545, seed: [-78.5, -7.2], where: t => ["秘魯", "厄瓜多", "玻利維亞"].includes(t.country) },
  { pow: 'es', name: "新格拉納達與委內瑞拉", d0: 1525, d1: 1570, seed: [-74.2, 11.2], where: t => t.country === 'Colombia' || t.country === 'Venezuela' },
  { pow: 'es', name: 'Chile', d0: 1541, d1: 1560, seed: [-70.65, -33.45], where: t => t.country === 'Chile' && t.lat > -38 },
  { pow: 'es', name: "拉普拉塔河地區", d0: 1537, d1: 1580, seed: [-57.6, -25.3], where: t => t.country === 'Paraguay' || (t.country === 'Argentina' && t.lat > -35) },
  { pow: 'es', name: "佛羅里達", d0: 1565, d1: 1570, seed: [-81.3, 29.9], where: t => t.state === 'FL' },
  { pow: 'es', name: "新墨西哥", d0: 1598, d1: 1610, seed: [-106.3, 35.5], where: t => t.state === 'NM' },
  { pow: 'es', name: "德克薩斯", d0: 1690, d1: 1720, seed: [-98.5, 29.4], where: t => t.state === 'TX' },
  { pow: 'es', name: "菲律賓", d0: 1565, d1: 1600, seed: [123.9, 10.3], where: t => t.country === 'Philippines' },   // Cebu 1565, Manila 1571
  // the northern Europeans: homes, then colonies and company posts
  { pow: 'en', name: "英國", d0: 1400, d1: 1400, seed: [-0.1, 51.5], where: t => t.country === 'United Kingdom' },
  { pow: 'nl', name: "荷蘭", d0: 1400, d1: 1400, seed: [4.9, 52.4], where: t => t.country === 'Netherlands' },
  { pow: 'fr', name: 'France', d0: 1400, d1: 1400, seed: [2.35, 48.85], where: t => t.country === 'France' && t.lat > 40 },
  { pow: 'en', name: "維吉尼亞與馬里蘭", d0: 1607, d1: 1640, seed: [-76.8, 37.2], where: US('VA', 'MD') },
  { pow: 'en', name: "新英格蘭", d0: 1620, d1: 1640, seed: [-70.7, 42], where: US('MA', 'CT', 'RI', 'NH', 'ME', 'VT') },
  { pow: 'nl', name: "新尼德蘭", d0: 1624, d1: 1630, seed: [-74, 40.7], where: US('NY', 'NJ', 'DE'), lost: [1664, 'en'] },
  { pow: 'en', name: "賓夕法尼亞", d0: 1681, d1: 1690, seed: [-75.2, 40], where: US('PA') },
  { pow: 'en', name: "卡羅來納", d0: 1663, d1: 1700, seed: [-79.9, 32.8], where: US('NC', 'SC') },
  { pow: 'en', name: "喬治亞", d0: 1733, d1: 1740, seed: [-81.1, 32.1], where: US('GA') },
  { pow: 'en', name: "哈德遜灣公司", d0: 1670, d1: 1690, seed: [-80, 51.3], where: t => t.country === 'Canada' && t.lon > -96 && t.lon < -76 && t.lat > 50 && t.lat < 61 },
  { pow: 'fr', name: "新法蘭西", d0: 1608, d1: 1670, seed: [-71.2, 46.8], where: t => t.country === 'Canada' && t.lon > -82 && t.lon < -60 && t.lat > 43 && t.lat <= 50 },
  { pow: 'fr', name: "路易斯安那", d0: 1699, d1: 1720, seed: [-90.1, 30], where: t => t.state === 'LA' || t.state === 'MS' },
  { pow: 'nl', name: "蓋亞那與蘇利南", d0: 1616, d1: 1670, seed: [-58.2, 6.8], where: t => t.country === 'Guyana' || t.country === 'Suriname' },
  { pow: 'fr', name: "法屬圭亞那", d0: 1664, d1: 1670, seed: [-52.3, 4.9], where: t => t.country === 'France' && t.lat < 10 },
  { pow: 'nl', name: "摩鹿加群島", d0: 1605, d1: 1621, seed: [128.2, -3.7], near: 4 },                  // Ambon 1605, Banda 1621
  { pow: 'nl', name: "爪哇", d0: 1619, d1: 1750, seed: [106.8, -6.2], where: t => t.country === 'Indonesia' && t.lat < -5.5 && t.lon < 115 },   // Batavia, 1619
  { pow: 'nl', name: 'Taiwan', d0: 1624, d1: 1630, seed: [120.2, 23], where: t => t.country === 'Taiwan', lost: [1662, 'land'] },   // Koxinga, 1662
  { pow: 'nl', name: "好望角", d0: 1652, d1: 1750, seed: [18.4, -33.9], where: t => t.country === 'South Africa' && t.lon < 23 && t.lat < -30 },
  { pow: 'en', name: "馬德拉斯、孟買、加爾各答", d0: 1639, d1: 1690, seed: [80.3, 13.1], where: t => [[80.3, 13.1], [72.9, 19.1], [88.4, 22.6]].some(([lo, la]) => Math.hypot(t.lon - lo, t.lat - la) < 1.8) },
  { pow: 'fr', name: "本地治里", d0: 1674, d1: 1674, seed: [79.8, 11.9], near: 1.4 },
  // the land-based states
  { pow: 'land', name: "鄂圖曼帝國", d0: 1400, d1: 1400, seed: [28.98, 41.0], where: t => ["土耳其", "希臘", "保加利亞", "塞爾維亞", "波士尼亞與赫塞哥維納", "阿爾巴尼亞", "蒙特內哥羅"].includes(t.country) },
  { pow: 'land', name: "鄂圖曼的敘利亞、埃及與阿拉伯", d0: 1516, d1: 1520, seed: [36.3, 33.5], where: t => ["敘利亞", "約旦", "埃及"].includes(t.country) || (t.country === 'Saudi Arabia' && t.lon < 41 && t.lat > 19) },
  { pow: 'land', name: "鄂圖曼的伊拉克", d0: 1534, d1: 1536, seed: [44.4, 33.3], where: t => t.country === 'Iraq' },
  { pow: 'land', name: "鄂圖曼的匈牙利", d0: 1526, d1: 1541, seed: [19, 47.5], where: t => t.country === 'Hungary' },
  { pow: 'land', name: "鄂圖曼的北非", d0: 1516, d1: 1574, seed: [3, 36.7], where: t => ["阿爾及利亞", "突尼西亞", "利比亞"].includes(t.country) && t.lat > 31 },
  { pow: 'land', name: "薩法維王朝的波斯", d0: 1501, d1: 1510, seed: [46.3, 38.1], where: t => ['Iran', "亞塞拜然", "亞美尼亞"].includes(t.country) },
  { pow: 'land', name: "蒙兀兒帝國的北部", d0: 1526, d1: 1576, seed: [77, 29.4], where: t => ["巴基斯坦", "孟加拉"].includes(t.country) || (t.country === 'India' && t.lat > 22) },   // Panipat 1526; Bengal 1576
  { pow: 'land', name: "蒙兀兒帝國的德干", d0: 1595, d1: 1690, seed: [75.3, 19.9], where: t => t.country === 'India' && t.lat > 11 },   // Golconda falls 1687
  { pow: 'land', name: "明朝,然後是清朝的中國", d0: 1400, d1: 1400, seed: [116.4, 39.9], where: t => t.country === 'China' },
  { pow: 'land', name: 'Japan', d0: 1400, d1: 1400, seed: [139.7, 35.7], where: t => t.country === 'Japan' },
  { pow: 'land', name: "莫斯科公國", d0: 1400, d1: 1400, seed: [37.6, 55.75], where: t => t.country === 'Russia' && t.lon < 45 },
  { pow: 'land', name: "喀山與阿斯特拉罕", d0: 1552, d1: 1556, seed: [49.1, 55.8], where: t => t.country === 'Russia' && t.lon < 62 },
  { pow: 'land', name: "西伯利亞", d0: 1582, d1: 1649, seed: [65.5, 58], where: t => t.country === 'Russia' },   // Yermak 1582; Okhotsk, on the Pacific, 1647
];
export const POW = { pt: 'Portugal', es: 'Spain', nl: "荷蘭", en: "英國", fr: 'France', land: "陸上帝國" };
export const HUE = { pt: 'red', es: 'red', nl: 'blue', en: 'blue', fr: 'blue', land: 'dark' };
// the cover's moments (the readout): year → what happened
export const EVENTS = [
  { y: 1453, text: "鄂圖曼攻占君士坦丁堡" },
  { y: 1482, text: "葡萄牙在黃金海岸建造埃爾米納" },
  { y: 1488, text: "迪亞士繞過好望角" },
  { y: 1492, text: "哥倫布為卡斯提亞橫渡大西洋" },
  { y: 1498, text: "達伽馬由海路抵達卡利卡特" },
  { y: 1510, text: "阿爾布開克攻占果阿" },
  { y: 1521, text: "特諾奇提特蘭陷落;麥哲倫死於菲律賓" },
  { y: 1526, text: "巴布爾在帕尼帕特建立蒙兀兒帝國" },
  { y: 1545, text: "在波托西發現白銀" },
  { y: 1571, text: "西班牙建立馬尼拉;大帆船連結阿卡普科與亞洲" },
  { y: 1582, text: "葉爾馬克的哥薩克越過烏拉山進入西伯利亞" },
  { y: 1600, text: "英國東印度公司獲得特許狀" },
  { y: 1602, text: "荷蘭東印度公司(VOC)成立" },
  { y: 1619, text: "VOC 在爪哇建立巴達維亞" },
  { y: 1639, text: "日本驅逐葡萄牙人" },
  { y: 1644, text: "滿洲的清朝攻占北京" },
  { y: 1652, text: "VOC 在好望角建立殖民地" },
  { y: 1664, text: "英國奪取新尼德蘭" },
  { y: 1701, text: "奧塞·圖圖建立阿散蒂王國" },
  { y: 1736, text: "薩法維王朝結束" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
// pins on the cover: the hubs of the new world economy, rising in their founding years
export const HUBS = [
  { key: 'elmina', name: "埃爾米納", y: 1482, lon: -1.35, lat: 5.1, pow: 'pt' },
  { key: 'goa', name: "果阿", y: 1510, lon: 73.8, lat: 15.5, pow: 'pt' },
  { key: 'potosi', name: "波托西", y: 1545, lon: -65.75, lat: -19.6, pow: 'es' },
  { key: 'macau', name: "澳門", y: 1557, lon: 113.5, lat: 22.2, pow: 'pt' },
  { key: 'manila', name: 'Manila', y: 1571, lon: 121, lat: 14.6, pow: 'es' },
  { key: 'batavia', name: "巴達維亞", y: 1619, lon: 106.8, lat: -6.2, pow: 'nl' },
  { key: 'jamestown', name: "詹姆斯鎮", y: 1607, lon: -76.8, lat: 37.2, pow: 'en' },
  { key: 'quebec', name: "魁北克", y: 1608, lon: -71.2, lat: 46.8, pow: 'fr' },
  { key: 'cape-town', name: "開普敦", y: 1652, lon: 18.4, lat: -33.9, pow: 'nl' },
];

// ---------- 4.1 technology: a caravel running south, its astrolabe finding the latitude ----------
// At an equinox the noon sun stands at the zenith over the equator, so its altitude is 90° − |latitude|: a navigator
// who measured the noon sun with an astrolabe (and a table of the sun's declination on other days) knew his latitude.
export const TECH = { run: RUN, lat0: 38.7, lat1: -34.4 };   // Lisbon to the Cape of Good Hope (34.4° S)
export const techLat = c => sweep(c, TECH.lat0, TECH.lat1, TECH.run);
export const sunAlt = lat => 90 - Math.abs(lat);
export const latText = lat => `${Math.abs(lat).toFixed(1)}° ${lat >= 0 ? 'N' : 'S'}`;
export const SHIPS = [
  { key: 'caravel', name: "卡拉維爾帆船", when: '1400s', text: "體型小、速度快;三角帆(拉丁帆)讓它能逆風呈之字形前進" },
  { key: 'carrack', name: "卡拉克帆船", when: '1400s–1500s', text: "體型大,船首尾有高樓,配方形帆:適合長途航行的貨船" },
  { key: 'fluyt', name: "福盧特帆船", when: "約 1595 年", text: "荷蘭:船身長而窄,所需船員少而便宜,專為運載大宗貨物而造" },
];
// where the tools came from
export const ORIGINS = [
  { key: 'compass', name: "磁羅盤", from: "中國(約 1100 年已用於海上)" },
  { key: 'astrolabe', name: 'astrolabe', from: "希臘,然後是伊斯蘭的天文學;1400 年代晚期出現較簡化的航海版本" },
  { key: 'lateen', name: "三角帆(拉丁帆)", from: "印度洋與地中海" },
];

// ---------- 4.2 voyages, on the world map (lon may run past −180: the drawing splits a route at the map's edge) ----------
export const VOY = [
  { key: 'dias', who: "巴爾托洛梅烏·迪亞士", pow: 'Portugal', pal: 'red', years: '1487–1488', y: 1488, what: "繞過好望角", u: [0.02, 0.12],
    pts: [[-9.1, 38.7], [-17, 28], [-19, 15], [-13, 5], [0, 2.5], [8, -2], [11, -15], [13.5, -26], [16.5, -34], [20, -36.5], [26.5, -34.5]] },
  { key: 'columbus', who: "克里斯多福·哥倫布", pow: "卡斯提亞", pal: 'blue', years: '1492', y: 1492, what: "橫渡到加勒比海", u: [0.12, 0.22],
    pts: [[-6.9, 37.2], [-15.5, 28.1], [-35, 27], [-55, 25.5], [-74.5, 24], [-76, 21.5]] },
  { key: 'cabot', who: "約翰·卡博特", pow: "英國", pal: 'dark', years: '1497', y: 1497, what: "抵達紐芬蘭或布雷頓角", u: [0.22, 0.3],
    pts: [[-2.6, 51.4], [-12, 52], [-30, 53], [-45, 52], [-55.5, 49.5]] },
  { key: 'gama', who: "瓦斯科·達伽馬", pow: 'Portugal', pal: 'red', years: '1497–1499', y: 1498, what: "繞過非洲航向印度的卡利卡特", u: [0.3, 0.44],
    pts: [[-9.1, 38.7], [-21, 16], [-26, -5], [-22, -27], [0, -38], [18, -37], [33, -30], [41, -15], [40.5, -3.2], [55, 6], [75.8, 11.25]] },
  { key: 'magellan', who: "斐迪南·麥哲倫與胡安·塞巴斯蒂安·埃爾卡諾", pow: 'Spain', pal: 'blue', years: '1519–1522', y: 1519, what: "第一次環繞世界的航行", u: [0.44, 0.7],
    pts: [[-6.35, 36.8], [-16, 28], [-26, 5], [-35, -8], [-43.2, -22.9], [-57, -36], [-67.7, -49.3], [-70, -52.6], [-77, -51], [-80, -35], [-100, -20], [-140, -12], [-180, 5],
      [-215.3, 13.4], [-236.1, 10.3], [-232.6, 0.8], [-235, -9], [-270, -22], [-310, -35], [-340, -36.5], [-352, -22], [-368, 8], [-372, 25], [-366.35, 36.8]] },
  { key: 'hudson', who: "亨利·哈德遜", pow: "荷蘭東印度公司", pal: 'dark', years: '1609', y: 1609, what: "尋找通往亞洲的航道;沿哈德遜河上溯", u: [0.7, 0.8],
    pts: [[4.9, 52.4], [-4, 58.5], [-25, 57], [-45, 50], [-62, 43.5], [-74, 40.6], [-73.9, 42.6]] },
];
export const VOY_WIPE = [0.9, 0.98];
export const voyU = (c, i) => { const [a, b] = VOY[i].u; return smooth(a, b, frac(c / RUN)); };
export const voyWipe = c => smooth(...VOY_WIPE, frac(c / RUN));
export const voyNow = c => { const u = frac(c / RUN); let k = 0; VOY.forEach((v, i) => { if (u >= v.u[0]) k = i; }); return VOY[k]; };
export const MAGELLAN = { crew0: 270, ships0: 5, crew1: 18, mactan: 1521 };   // about 270 sailed in five ships; Victoria brought 18 home, 1522

// ---------- 4.3 the Columbian Exchange, worldwide: out of the Americas (red) and into them (blue) ----------
// when: the first sure date or the usual textbook dating (approximate)
export const EXCH = [
  { key: 'pox', name: "天花", to: 'am', when: "1520 年在墨西哥", pts: [[-6, 37], [-40, 28], [-75, 22], [-96.1, 19.2]] },
  { key: 'potato', name: "馬鈴薯", to: 'ow', when: "1570 年代的西班牙", pts: [[-72, -13.5], [-79, -5], [-79.5, 9], [-60, 25], [-30, 36], [-6, 37]] },
  { key: 'horse', name: "馬", to: 'am', when: "1519 年的墨西哥;約 1700 年的大平原", pts: [[-6, 37], [-45, 27], [-96.1, 19.2], [-104, 30], [-100, 40]] },
  { key: 'maize', name: 'maize', to: 'ow', when: "1500 年代的西非", pts: [[-38.5, -13], [-25, -3], [-10, 3], [-1.35, 5.1]] },
  { key: 'cane', name: "甘蔗", to: 'am', when: "1530 年代的巴西", pts: [[6.7, 0.3], [-10, -5], [-25, -8], [-35, -8]] },
  { key: 'cassava', name: 'cassava', to: 'ow', when: "1500 年代晚期的剛果與安哥拉", pts: [[-38.5, -13], [-15, -12], [5, -9], [13.2, -8.8]] },
  { key: 'rice', name: "稻米(非洲的技術)", to: 'am', when: "1690 年代的卡羅來納", pts: [[-16, 13], [-35, 20], [-60, 28], [-79.9, 32.8]] },
  { key: 'chili', name: "辣椒", to: 'ow', when: "1500 年代的印度與亞洲", pts: [[-38.5, -13], [-15, -30], [18, -38], [45, -20], [65, 5], [73.8, 15.5]] },
  { key: 'fever', name: "黃熱病與瘧疾", to: 'am', when: "巴貝多黃熱病疫情,1647 年", pts: [[-1.35, 5.1], [-30, 10], [-59.6, 13.1]] },
  { key: 'sweet', name: "甘薯", to: 'ow', when: "1590 年代的中國福建", pts: [[-99.9, 16.8], [-150, 13], [-210, 13], [-239, 14.6], [-240.7, 24.5]] },
  { key: 'coffee', name: 'coffee', to: 'am', when: "蘇利南 1718;巴西 1727", pts: [[4.9, 52.4], [-10, 40], [-35, 18], [-55.2, 5.8]] },
];
export const EX_T = { first: 0.03, step: 0.066, fly: 0.1 };
export const exU = (c, i) => { const s = EX_T.first + EX_T.step * i; return smooth(s, s + EX_T.fly, frac(c / RUN)); };
export const exNow = c => { const u = frac(c / RUN); let k = -1; EXCH.forEach((_, i) => { if (u >= EX_T.first + EX_T.step * i) k = i; }); return k < 0 ? null : EXCH[k]; };
export const exWipe = c => smooth(0.9, 0.98, frac(c / RUN));
export const YELLOW_FEVER = 1647;

// ---------- 4.4 maritime empires established: trading posts on the Afro-Eurasian map ----------
// pow as on the cover; end/to: lost to whom (Britannica)
export const POSTS = [
  { key: 'elmina', name: "埃爾米納", pow: 'pt', y: 1482, lon: -1.35, lat: 5.1, end: 1637, to: "荷蘭" },
  { key: 'sofala', name: "索法拉", pow: 'pt', y: 1505, lon: 34.8, lat: -20.2 },
  { key: 'mozambique', name: "莫三比克", pow: 'pt', y: 1507, lon: 40.7, lat: -15.0 },
  { key: 'goa', name: "果阿", pow: 'pt', y: 1510, lon: 73.8, lat: 15.5 },
  { key: 'malacca', name: "麻六甲", pow: 'pt', y: 1511, lon: 102.25, lat: 2.2, end: 1641, to: "荷蘭" },
  { key: 'hormuz', name: "荷莫茲", pow: 'pt', y: 1515, lon: 56.3, lat: 27.1, end: 1622, to: "薩法維王朝的波斯" },
  { key: 'colombo', name: "可倫坡", pow: 'pt', y: 1517, lon: 79.9, lat: 6.9, end: 1656, to: "荷蘭" },
  { key: 'diu', name: "第烏", pow: 'pt', y: 1535, lon: 71, lat: 20.7 },
  { key: 'macau', name: "澳門", pow: 'pt', y: 1557, lon: 113.5, lat: 22.2 },
  { key: 'manila', name: 'Manila', pow: 'es', y: 1571, lon: 121, lat: 14.6 },
  { key: 'luanda', name: "羅安達", pow: 'pt', y: 1576, lon: 13.2, lat: -8.8 },
  { key: 'mombasa', name: "蒙巴薩", pow: 'pt', y: 1593, lon: 39.7, lat: -4.05, end: 1698, to: "阿曼" },   // Fort Jesus
  { key: 'ambon', name: "安汶", pow: 'nl', y: 1605, lon: 128.2, lat: -3.7 },
  { key: 'surat', name: "蘇拉特", pow: 'en', y: 1613, lon: 72.8, lat: 21.2 },      // the English factory, by the Mughal emperor's leave
  { key: 'batavia', name: "巴達維亞", pow: 'nl', y: 1619, lon: 106.8, lat: -6.2 },
  { key: 'zeelandia-taiwan', name: "熱蘭遮城(臺灣)", pow: 'nl', y: 1624, lon: 120.2, lat: 23, end: 1662, to: "鄭成功(國姓爺)" },
  { key: 'madras', name: "馬德拉斯", pow: 'en', y: 1639, lon: 80.3, lat: 13.1 },
  { key: 'dejima', name: "出島", pow: 'nl', y: 1641, lon: 129.87, lat: 32.74 },  // the one Dutch post Japan allowed
  { key: 'cape-town', name: "開普敦", pow: 'nl', y: 1652, lon: 18.4, lat: -33.9 },
  { key: 'bombay', name: "孟買", pow: 'en', y: 1668, lon: 72.9, lat: 19.1 },     // Portuguese dowry to Charles II, 1661; to the company, 1668
  { key: 'pondicherry', name: "本地治里", pow: 'fr', y: 1674, lon: 79.8, lat: 11.9 },
  { key: 'calcutta', name: "加爾各答", pow: 'en', y: 1690, lon: 88.4, lat: 22.6 },
];
export const POSTS_T = { run: RUN, from: 1480, to: 1750 };
export const postYear = c => POSTS_T.from + (POSTS_T.to - POSTS_T.from) * arc(frac(c / POSTS_T.run), 0.03, 0.82, 0.9);
export const postNow = y => { let p = null; for (const v of POSTS) if (v.y <= y + 1e-6) p = v; return p; };
export const postsHeld = (y, pow) => POSTS.filter(p => (pow.includes(p.pow)) && p.y <= y && !(p.end && p.end <= y)).length;
// the African and Asian states that set the terms (dark)
export const STATES = [
  { key: 'kongo', name: "剛果王國", d0: 1400, sub: "國王恩津加·恩庫受洗於 1491 年;阿豐索一世(在位約 1506–1543)是天主教統治者", seed: [14.3, -5.9],
    where: t => (t.country === 'Angola' && t.lat > -9.5 && t.lon < 17) || (t.country === 'Dem. Rep. Congo' && t.lat < -4 && t.lon < 16.5) },
  { key: 'asante', name: "阿散蒂", d0: 1701, sub: "約 1701 年由奧塞·圖圖建立;靠黃金與奴隸貿易致富", seed: [-1.6, 6.7],
    where: t => t.country === 'Ghana' && t.lat > 5.5 && t.lat < 9 },
  { key: 'japan', name: "德川時代的日本", d0: 1633, sub: "鎖國令,1633–1639:禁止基督教,驅逐葡萄牙人", seed: [139.7, 35.7], where: t => t.country === 'Japan' },
  { key: 'china', name: "明朝與清朝的中國", d0: 1400, sub: "只在國家定下的條件下才允許貿易;白銀大量湧入", seed: [116.4, 39.9], where: t => t.country === 'China' },
];
export const JAPAN = { christianBan: 1614, edicts: [1633, 1639], portugueseOut: 1639, dejima: 1641 };
export const CHINA = { haijinLifted: 1567, qing: 1644, kangxiOpen: 1684, canton: 1757 };   // Ming eased the sea ban 1567; Kangxi reopened trade 1684; the Canton system 1757
// the two fleets on the map: the Portuguese Carreira da Índia and a VOC ship to Batavia
export const LANES = {
  pt: [[-9.4, 38.6], [-18, 20], [-16, 0], [-5, -25], [15, -38], [32, -32], [40.7, -15.0], [55, -3], [73.8, 15.5]],
  nl: [[4.5, 53], [-8, 47], [-18, 20], [-14, -10], [10, -36], [18.4, -33.9], [40, -38], [80, -38], [100, -20], [106.8, -6.2]],
};
export const LANE_PERIOD = 20;   // s, out and back: two a run

// ---------- 4.5 maintained and developed: the trade routes of the world economy ----------
export const ROUTES = [
  { key: 'galleon', name: "馬尼拉大帆船", pal: 'red', from: "阿卡普科", to: 'Manila', period: 20, years: '1565–1815',
    pts: [[-99.9, 16.8], [-130, 13], [-180, 12.5], [-215, 13.4], [-239, 14.6], [-226, 26], [-215, 36], [-180, 41], [-140, 40], [-122, 36], [-110, 24], [-99.9, 16.8]] },
  { key: 'fleet', name: "寶藏艦隊", pal: 'red', from: "韋拉克魯斯", to: 'Seville', period: 20, years: '1560s–1700s',
    pts: [[-96.1, 19.2], [-88, 22.5], [-82.4, 23.4], [-79, 27], [-60, 35], [-30, 38.5], [-6.3, 36.6], [-20, 28], [-45, 18], [-63, 15.5], [-80, 17], [-96.1, 19.2]] },
  { key: 'triangle', name: "大西洋三角貿易", pal: 'blue', from: "歐洲", to: "西非海岸與加勒比海", period: 20, years: '1600s–1700s',
    pts: [[-3, 51], [-12, 40], [-20, 20], [-10, 5], [2.1, 6.0], [-20, 8], [-45, 14], [-76.8, 17.6], [-70, 30], [-45, 42], [-20, 49], [-3, 51]] },
  { key: 'southatl', name: "南大西洋航線", pal: 'blue', from: "羅安達", to: "薩爾瓦多與里約", period: 20, years: '1570s–1800s',
    pts: [[13.2, -8.8], [0, -14], [-20, -16], [-38.5, -13], [-30, -22], [-10, -22], [5, -15], [13.2, -8.8]] },
  { key: 'voc', name: "VOC 的船", pal: 'dark', from: "阿姆斯特丹", to: "巴達維亞", period: 40, years: '1602–1799',
    pts: [[4.9, 52.4], [-8, 47], [-20, 20], [-15, -10], [10, -36], [18.4, -33.9], [40, -38], [80, -38], [100, -20], [106.8, -6.2], [95, 0], [75, -10], [50, -28], [25, -37], [5, -20], [-14, 5], [-25, 30], [-8, 47], [4.9, 52.4]] },
];
// silver on the last legs: Manila's Chinese junks to Fujian, and the Potosí mule trains to the Pacific
// a route's legs: [point index where the leg ends, what it carried]; legOf finds the leg at u (by length, in degrees)
export const LEGS = {
  galleon: [[4, "阿卡普科 → 馬尼拉:美洲白銀向西"], [11, "馬尼拉 → 阿卡普科:中國絲綢與瓷器向東"]],
  fleet: [[6, "韋拉克魯斯 → 哈瓦那 → 塞維亞:白銀運往西班牙"], [11, "塞維亞 → 韋拉克魯斯:歐洲貨物與人員"]],
  triangle: [[4, "歐洲 → 西非:布料、槍枝、鐵、酒類"], [7, "中間航程:被奴役的非洲人運往加勒比海"], [11, "返航:糖、蘭姆酒、菸草"]],
  southatl: [[3, "盧安達 → 薩爾瓦多:被奴役的非洲人運往巴西"], [7, "巴西 → 盧安達:菸草、蔗酒(卡夏薩)、黃金"]],
  voc: [[9, "阿姆斯特丹 → 好望角 → 巴達維亞:白銀向東"], [18, "巴達維亞 → 阿姆斯特丹:胡椒、肉豆蔻、丁香、紡織品"]],
};
const cumOf = pts => pts.reduce((a, p, i) => (a.push(i ? a[i - 1] + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), a), []);
export const routeU = (key, c) => { const r = ROUTES.find(q => q.key === key); return frac(c / r.period + (key === 'southatl' ? 0.5 : 0)); };
export const legOf = (key, c) => {
  const r = ROUTES.find(q => q.key === key), cum = cumOf(r.pts), d = routeU(key, c) * cum[cum.length - 1];
  return LEGS[key].find(([i]) => d <= cum[i] + 1e-9)[1];
};
export const SILVER = { china: [[121, 14.6], [119.5, 19], [118, 24.4]], potosi: [[-65.75, -19.6], [-70.3, -18.5], [-77, -12], [-79.5, 8.9]] };
export const SILVER_T = { period: 10 };
// the global numbers (estimates vary widely)
export const SILVER_FACTS = { potosi: 1545, zacatecas: 1546, singleWhip: 1581, americasShare: "約 80%", manilaFounded: 1571 };
export const COMPANIES = [
  { key: 'eic', name: "英國東印度公司", chartered: 1600, date: "1600 年 12 月 31 日", end: 1874 },
  { key: 'voc', name: "荷蘭東印度公司(VOC)", chartered: 1602, date: "1602 年 3 月 20 日", end: 1799, capital: "6.4 百萬荷蘭盾" },
  { key: 'hbc', name: "哈德遜灣公司", chartered: 1670, date: "1670 年 5 月 2 日", end: null },
  { key: 'cif', name: "法國東印度公司", chartered: 1664, date: '1664', end: 1769 },
];
// the period's coerced labor systems (4.5)
export const LABOR = [
  { key: 'chattel', name: "動產奴隸制", where: "巴西、加勒比海、美國南方", who: "被奴役的非洲人及其子女,被視為財產而被擁有" },
  { key: 'mita', name: "米塔", where: "安地斯山區(波托西),自 1573 年起", who: "原住民男子輪流被徵召;改自印加的勞役稅" },
  { key: 'encomienda', name: 'encomienda', where: "西屬美洲,1500 年代", who: "原住民須向受封者繳納貢品並提供勞役" },
  { key: 'hacienda', name: 'hacienda', where: "西屬美洲,1600 年代以後", who: "大莊園;原住民與混血勞工,常因債務而被束縛" },
  { key: 'indenture', name: "契約奴役", where: "英國殖民地", who: "為換取渡海費用而工作四到七年的歐洲人" },
];

// ---------- 4.6 challenges to state power: a chart of years, revolts above the line, wars between states below ----------
export const CHAL = { run: RUN, from: 1500, to: 1750 };   // nothing on the chart starts before 1514
export const chalYear = c => CHAL.from + (CHAL.to - CHAL.from) * arc(frac(c / CHAL.run), 0.03, 0.85, 0.9);
// internal: a = start, b = end (Britannica). against: the state challenged
export const REVOLTS = [
  { key: 'palmares', a: 1605, b: 1694, name: "帕爾馬雷斯", against: "葡屬巴西", text: "巴西境內由逃亡奴隸建立的馬隆人國家,1694 年被摧毀" },
  { key: 'nzinga', a: 1624, b: 1663, name: "恩津加女王", against: 'Portugal', text: "恩東哥與馬坦巴的恩津加在安哥拉抵抗葡萄牙,1620 年代–1663 年" },
  { key: 'lizicheng', a: 1630, b: 1645, name: "李自成", against: "明朝", text: "農民起義領袖李自成攻占北京,1644 年;明朝末代皇帝自縊" },
  { key: 'shimabara', a: 1637, b: 1638, name: "島原", against: "德川幕府", text: "日本一場以基督徒為主的農民起義,1638 年被鎮壓" },
  { key: 'fronde', a: 1648, b: 1653, name: "投石黨之亂", against: "法國王室", text: "貴族與巴黎高等法院對抗年輕路易十四的政府" },
  { key: 'khmel', a: 1648, b: 1657, name: "赫梅利尼茨基", against: 'Poland–Lithuania', text: "鮑格丹·赫梅利尼茨基在烏克蘭領導的哥薩克起義" },
  { key: 'razin', a: 1670, b: 1671, name: "斯捷潘·拉辛", against: "沙皇", text: "哥薩克與農民沿伏爾加河起事;拉辛於 1671 年被處決" },
  { key: 'metacom', a: 1675, b: 1676, name: "梅塔科姆戰爭", against: "新英格蘭", text: "萬帕諾亞格人領袖梅塔科姆(菲利普王)對抗英國殖民地" },
  { key: 'pueblo', a: 1680, b: 1692, name: "普韋布洛起義", against: "西屬新墨西哥", text: "在波佩領導下,普韋布洛人驅逐西班牙人,西班牙人於 1692 年回來" },
  { key: 'maratha', a: 1674, b: 1707, name: "馬拉塔人", against: "蒙兀兒帝國", text: "西瓦吉於 1674 年加冕;奧朗則布在德干的戰爭拖垮帝國,直到 1707 年" },
  { key: 'maroon', a: 1728, b: 1739, name: "牙買加的馬隆人", against: "英屬牙買加", text: "第一次馬隆戰爭以承認馬隆人城鎮的條約告終" },
];
// external: rivalries and wars between states
export const WARS = [
  { key: 'chaldiran', a: 1514, b: 1515, name: "恰爾迪蘭", text: "鄂圖曼的火炮擊敗薩法維王朝,1514 年" },
  { key: 'ottsaf', a: 1532, b: 1555, name: "鄂圖曼與薩法維的戰爭", text: "為爭奪伊拉克和高加索而戰;阿馬西亞和約,1555 年" },
  { key: 'armada', a: 1585, b: 1604, name: "英西戰爭", text: "西班牙無敵艦隊失敗,1588 年" },
  { key: 'imjin', a: 1592, b: 1598, name: "壬辰倭亂", text: "豐臣秀吉入侵朝鮮;朝鮮與明朝把日本趕出" },
  { key: 'dutchpt', a: 1602, b: 1663, name: "荷葡戰爭", text: "VOC 奪取葡萄牙從埃爾米納到麻六甲和錫蘭的據點" },
  { key: 'thirty', a: 1618, b: 1648, name: "三十年戰爭", text: "歐洲的宗教與王朝戰爭,以西伐利亞和約告終" },
  { key: 'ottsaf2', a: 1623, b: 1639, name: "鄂圖曼與薩法維", text: "1639 年的祖哈布條約確定了與今日伊朗與伊拉克分界線相近的邊界" },
  { key: 'qing', a: 1644, b: 1683, name: "清朝的征服", text: "滿洲人於 1644 年攻占北京,1683 年攻占臺灣" },
  { key: 'kandahar', a: 1649, b: 1653, name: "蒙兀兒與薩法維", text: "蒙兀兒與薩法維為爭奪坎達哈而戰" },
  { key: 'anglodutch', a: 1652, b: 1674, name: "英荷戰爭", text: "為貿易而戰的三次海戰,1652–1654、1665–1667、1672–1674" },
  { key: 'vienna', a: 1683, b: 1699, name: "大土耳其戰爭", text: "鄂圖曼圍攻維也納失敗,1683 年;1699 年失去匈牙利" },
];
export const chalNow = y => { const on = [...REVOLTS, ...WARS].filter(e => e.a <= y && y <= e.b + 0.5); return on; };

// ---------- 4.7 social hierarchies: three states, each a stepped pyramid (rulers, the group used but held down, the many) ----------
export const HIER = { run: RUN };
export const PYRAMIDS = [
  { key: 'qing', name: "清朝中國", tiers: [
    { name: "漢人農民、工匠與商人", short: "占多數的漢人", pal: 'paper', n: 14 },
    { name: "漢人士大夫官員", short: "漢人官員", pal: 'blue', n: 8 },
    { name: "滿洲皇帝與八旗", short: "滿洲統治者", pal: 'red', n: 3 }] },
  { key: 'ottoman', name: "鄂圖曼帝國", tiers: [
    { name: "雷阿亞(reaya):繳稅的農民與城鎮居民", short: "雷阿亞(納稅人)", pal: 'paper', n: 14 },
    { name: "基督教與猶太教的米勒特:商人、銀行家、翻譯", short: "米勒特", pal: 'blue', n: 8 },
    { name: "蘇丹與阿斯克里:官員、耶尼切里新軍、烏理瑪", short: "蘇丹與阿斯克里", pal: 'red', n: 3 }] },
  { key: 'spain', name: "西屬美洲", tiers: [
    { name: "原住民、混血者、被奴役的非洲人", short: "卡斯塔、印第奧人、被奴役者", pal: 'paper', n: 14 },
    { name: "克里奧人:在美洲出生的西班牙人", short: 'criollos', pal: 'blue', n: 8 },
    { name: "半島人:在西班牙出生的西班牙人", short: 'peninsulares', pal: 'red', n: 3 }] },
];
export const tierU = (c, i) => { const u = frac(c / HIER.run); return smooth(0.03 + 0.1 * i, 0.12 + 0.1 * i, u) * (1 - smooth(0.93, 0.99, u)); };
// a climber: one of the middle tier steps toward the top and is turned back, four times a run
export const CLIMB = 10;
export const climbU = c => { const u = frac(c / CLIMB); return smooth(0.1, 0.45, u) * (1 - smooth(0.6, 0.9, u)); };
export const MANCHU = { share: "可能約 2%" };   // of Qing China's people: estimates vary

// ---------- 4.8 continuity and change: the Atlantic slave trade grows; the land empires endure ----------
// enslaved Africans embarked, by quarter century (SlaveVoyages estimates, legacy.slavevoyages.org)
export const EMBARKED = [[1501, 1525, 13363], [1526, 1550, 50762], [1551, 1575, 61007], [1576, 1600, 152373], [1601, 1625, 352844],
  [1626, 1650, 315050], [1651, 1675, 488065], [1676, 1700, 719675], [1701, 1725, 1088909], [1726, 1750, 1471725]];
export const EMBARKED_SUM = EMBARKED.reduce((a, r) => a + r[2], 0);
export const EMBARKED_ALL = 12521337;   // 1501–1875, the same estimates
// whole-trade totals by the flag of the carrying ship, 1501–1875 (same source)
export const FLAGS = [["葡萄牙與巴西", 5848266], ["大不列顛", 3259441], ['France', 1381404], ["西班牙與烏拉圭", 1061524], ["荷蘭", 554336], ["美國", 305326], ["丹麥與波羅的海", 111040]];
export const CC = { run: RUN, from: 1450, to: 1750 };
export const ccYear = c => CC.from + (CC.to - CC.from) * arc(frac(c / CC.run), 0.03, 0.82, 0.9);
export const embarkedIn = y => { const r = EMBARKED.find(([a, b]) => y >= a && y <= b + 0.999); return r || null; };
// the states and companies, as rows on the chart (founding and end, Britannica); kind: land (dark) or sea (blue)
export const DYNASTIES = [
  { name: "鄂圖曼帝國", a: 1299, b: 1922, kind: 'land' },
  { name: "薩法維王朝的波斯", a: 1501, b: 1736, kind: 'land' },
  { name: "蒙兀兒帝國", a: 1526, b: 1857, kind: 'land' },
  { name: "明", a: 1368, b: 1644, kind: 'land' },
  { name: "清", a: 1644, b: 1912, kind: 'land' },
  { name: "德川幕府", a: 1603, b: 1868, kind: 'land' },
  { name: "葡屬印度(Estado da Índia)", a: 1505, b: 1961, kind: 'sea' },
  { name: "英國東印度公司", a: 1600, b: 1874, kind: 'sea' },
  { name: "荷蘭東印度公司", a: 1602, b: 1799, kind: 'sea' },
];
