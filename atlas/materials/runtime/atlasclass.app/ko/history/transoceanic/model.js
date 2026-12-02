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
  { pow: 'es', name: "카스티야와 아라곤", d0: 1400, d1: 1400, seed: [-3.7, 40.4], where: t => t.country === 'Spain' },
  { pow: 'pt', name: "엘미나", d0: 1482, d1: 1482, seed: [-1.35, 5.1], near: 2.6, lost: [1637, 'nl'] },   // Dutch take it, 1637
  { pow: 'pt', name: "소팔라와 모잠비크", d0: 1505, d1: 1510, seed: [40.7, -15.0], near: 4 },          // Sofala 1505, Mozambique Island 1507
  { pow: 'pt', name: "고아", d0: 1510, d1: 1510, seed: [73.8, 15.5], near: 2.4 },                           // Albuquerque, 1510
  { pow: 'pt', name: "말라카", d0: 1511, d1: 1511, seed: [102.25, 2.2], near: 2.4, lost: [1641, 'nl'] },
  { pow: 'pt', name: "호르무즈", d0: 1515, d1: 1515, seed: [56.3, 27.1], near: 2.4, lost: [1622, 'land'] },  // to Safavid Persia with English ships
  { pow: 'pt', name: "실론 해안", d0: 1517, d1: 1530, seed: [79.9, 6.9], near: 2.6, lost: [1658, 'nl'] },
  { pow: 'pt', name: "마카오", d0: 1557, d1: 1557, seed: [113.5, 22.2], near: 1.8 },
  { pow: 'pt', name: 'Angola', d0: 1576, d1: 1620, seed: [13.2, -8.8], near: 4.5 },                       // Luanda, 1576
  { pow: 'pt', name: "브라질(해안)", d0: 1500, d1: 1600, seed: [-39.1, -16.4], where: t => t.country === 'Brazil' && t.lon > -46.5 },
  { pow: 'pt', name: "브라질(내륙)", d0: 1600, d1: 1750, seed: [-46.6, -23.5], where: t => t.country === 'Brazil' },   // bandeirantes; Treaty of Madrid, 1750
  { pow: 'es', name: 'Cuba', d0: 1511, d1: 1514, seed: [-77.9, 21.4], where: t => t.country === 'Cuba' },
  { pow: 'es', name: 'Panama', d0: 1510, d1: 1519, seed: [-79.5, 9], where: t => t.country === 'Panama' || t.country === 'Costa Rica' },
  { pow: 'es', name: "중부 멕시코", d0: 1519, d1: 1525, seed: [-96.1, 19.2], where: t => t.country === 'Mexico' && t.lat < 22.5 },
  { pow: 'es', name: "중앙아메리카", d0: 1523, d1: 1530, seed: [-90.5, 14.6], where: t => ["과테말라", "엘살바도르", "온두라스", "니카라과"].includes(t.country) },
  { pow: 'es', name: "북부 뉴스페인", d0: 1530, d1: 1600, seed: [-102.6, 22.8], where: t => t.country === 'Mexico' },
  { pow: 'es', name: "페루와 안데스", d0: 1532, d1: 1545, seed: [-78.5, -7.2], where: t => ["페루", "에콰도르", "볼리비아"].includes(t.country) },
  { pow: 'es', name: "누에바그라나다와 베네수엘라", d0: 1525, d1: 1570, seed: [-74.2, 11.2], where: t => t.country === 'Colombia' || t.country === 'Venezuela' },
  { pow: 'es', name: 'Chile', d0: 1541, d1: 1560, seed: [-70.65, -33.45], where: t => t.country === 'Chile' && t.lat > -38 },
  { pow: 'es', name: "라플라타강 유역", d0: 1537, d1: 1580, seed: [-57.6, -25.3], where: t => t.country === 'Paraguay' || (t.country === 'Argentina' && t.lat > -35) },
  { pow: 'es', name: "플로리다", d0: 1565, d1: 1570, seed: [-81.3, 29.9], where: t => t.state === 'FL' },
  { pow: 'es', name: "뉴멕시코", d0: 1598, d1: 1610, seed: [-106.3, 35.5], where: t => t.state === 'NM' },
  { pow: 'es', name: "텍사스", d0: 1690, d1: 1720, seed: [-98.5, 29.4], where: t => t.state === 'TX' },
  { pow: 'es', name: "필리핀", d0: 1565, d1: 1600, seed: [123.9, 10.3], where: t => t.country === 'Philippines' },   // Cebu 1565, Manila 1571
  // the northern Europeans: homes, then colonies and company posts
  { pow: 'en', name: "영국", d0: 1400, d1: 1400, seed: [-0.1, 51.5], where: t => t.country === 'United Kingdom' },
  { pow: 'nl', name: "네덜란드", d0: 1400, d1: 1400, seed: [4.9, 52.4], where: t => t.country === 'Netherlands' },
  { pow: 'fr', name: 'France', d0: 1400, d1: 1400, seed: [2.35, 48.85], where: t => t.country === 'France' && t.lat > 40 },
  { pow: 'en', name: "버지니아와 메릴랜드", d0: 1607, d1: 1640, seed: [-76.8, 37.2], where: US('VA', 'MD') },
  { pow: 'en', name: "뉴잉글랜드", d0: 1620, d1: 1640, seed: [-70.7, 42], where: US('MA', 'CT', 'RI', 'NH', 'ME', 'VT') },
  { pow: 'nl', name: "뉴네덜란드", d0: 1624, d1: 1630, seed: [-74, 40.7], where: US('NY', 'NJ', 'DE'), lost: [1664, 'en'] },
  { pow: 'en', name: "펜실베이니아", d0: 1681, d1: 1690, seed: [-75.2, 40], where: US('PA') },
  { pow: 'en', name: "캐롤라이나", d0: 1663, d1: 1700, seed: [-79.9, 32.8], where: US('NC', 'SC') },
  { pow: 'en', name: "조지아", d0: 1733, d1: 1740, seed: [-81.1, 32.1], where: US('GA') },
  { pow: 'en', name: "허드슨 베이 회사", d0: 1670, d1: 1690, seed: [-80, 51.3], where: t => t.country === 'Canada' && t.lon > -96 && t.lon < -76 && t.lat > 50 && t.lat < 61 },
  { pow: 'fr', name: "뉴프랑스", d0: 1608, d1: 1670, seed: [-71.2, 46.8], where: t => t.country === 'Canada' && t.lon > -82 && t.lon < -60 && t.lat > 43 && t.lat <= 50 },
  { pow: 'fr', name: "루이지애나", d0: 1699, d1: 1720, seed: [-90.1, 30], where: t => t.state === 'LA' || t.state === 'MS' },
  { pow: 'nl', name: "가이아나와 수리남", d0: 1616, d1: 1670, seed: [-58.2, 6.8], where: t => t.country === 'Guyana' || t.country === 'Suriname' },
  { pow: 'fr', name: "프랑스령 기아나", d0: 1664, d1: 1670, seed: [-52.3, 4.9], where: t => t.country === 'France' && t.lat < 10 },
  { pow: 'nl', name: "몰루카 제도", d0: 1605, d1: 1621, seed: [128.2, -3.7], near: 4 },                  // Ambon 1605, Banda 1621
  { pow: 'nl', name: "자바", d0: 1619, d1: 1750, seed: [106.8, -6.2], where: t => t.country === 'Indonesia' && t.lat < -5.5 && t.lon < 115 },   // Batavia, 1619
  { pow: 'nl', name: 'Taiwan', d0: 1624, d1: 1630, seed: [120.2, 23], where: t => t.country === 'Taiwan', lost: [1662, 'land'] },   // Koxinga, 1662
  { pow: 'nl', name: "케이프", d0: 1652, d1: 1750, seed: [18.4, -33.9], where: t => t.country === 'South Africa' && t.lon < 23 && t.lat < -30 },
  { pow: 'en', name: "마드라스, 봄베이, 캘커타", d0: 1639, d1: 1690, seed: [80.3, 13.1], where: t => [[80.3, 13.1], [72.9, 19.1], [88.4, 22.6]].some(([lo, la]) => Math.hypot(t.lon - lo, t.lat - la) < 1.8) },
  { pow: 'fr', name: "퐁디셰리", d0: 1674, d1: 1674, seed: [79.8, 11.9], near: 1.4 },
  // the land-based states
  { pow: 'land', name: "오스만 제국", d0: 1400, d1: 1400, seed: [28.98, 41.0], where: t => ["튀르키예", "그리스", "불가리아", "세르비아", "보스니아 헤르체고비나", "알바니아", "몬테네그로"].includes(t.country) },
  { pow: 'land', name: "오스만령 시리아, 이집트, 아라비아", d0: 1516, d1: 1520, seed: [36.3, 33.5], where: t => ["시리아", "요르단", "이집트"].includes(t.country) || (t.country === 'Saudi Arabia' && t.lon < 41 && t.lat > 19) },
  { pow: 'land', name: "오스만령 이라크", d0: 1534, d1: 1536, seed: [44.4, 33.3], where: t => t.country === 'Iraq' },
  { pow: 'land', name: "오스만령 헝가리", d0: 1526, d1: 1541, seed: [19, 47.5], where: t => t.country === 'Hungary' },
  { pow: 'land', name: "오스만령 북아프리카", d0: 1516, d1: 1574, seed: [3, 36.7], where: t => ["알제리", "튀니지", "리비아"].includes(t.country) && t.lat > 31 },
  { pow: 'land', name: "사파비 왕조의 페르시아", d0: 1501, d1: 1510, seed: [46.3, 38.1], where: t => ['Iran', "아제르바이잔", "아르메니아"].includes(t.country) },
  { pow: 'land', name: "무굴의 북부", d0: 1526, d1: 1576, seed: [77, 29.4], where: t => ["파키스탄", "방글라데시"].includes(t.country) || (t.country === 'India' && t.lat > 22) },   // Panipat 1526; Bengal 1576
  { pow: 'land', name: "무굴의 데칸", d0: 1595, d1: 1690, seed: [75.3, 19.9], where: t => t.country === 'India' && t.lat > 11 },   // Golconda falls 1687
  { pow: 'land', name: "명, 이어서 청의 중국", d0: 1400, d1: 1400, seed: [116.4, 39.9], where: t => t.country === 'China' },
  { pow: 'land', name: 'Japan', d0: 1400, d1: 1400, seed: [139.7, 35.7], where: t => t.country === 'Japan' },
  { pow: 'land', name: "모스크바 대공국", d0: 1400, d1: 1400, seed: [37.6, 55.75], where: t => t.country === 'Russia' && t.lon < 45 },
  { pow: 'land', name: "카잔과 아스트라한", d0: 1552, d1: 1556, seed: [49.1, 55.8], where: t => t.country === 'Russia' && t.lon < 62 },
  { pow: 'land', name: "시베리아", d0: 1582, d1: 1649, seed: [65.5, 58], where: t => t.country === 'Russia' },   // Yermak 1582; Okhotsk, on the Pacific, 1647
];
export const POW = { pt: 'Portugal', es: 'Spain', nl: "네덜란드", en: "영국", fr: 'France', land: "육상 제국" };
export const HUE = { pt: 'red', es: 'red', nl: 'blue', en: 'blue', fr: 'blue', land: 'dark' };
// the cover's moments (the readout): year → what happened
export const EVENTS = [
  { y: 1453, text: "오스만이 콘스탄티노폴리스를 차지하다" },
  { y: 1482, text: "포르투갈이 황금 해안에 엘미나를 세우다" },
  { y: 1488, text: "디아스가 희망봉을 돌다" },
  { y: 1492, text: "콜럼버스가 카스티야를 위해 대서양을 건너다" },
  { y: 1498, text: "다 가마가 바닷길로 캘리컷에 닿다" },
  { y: 1510, text: "알부케르크가 고아를 차지하다" },
  { y: 1521, text: "테노치티틀란이 함락되다. 마젤란이 필리핀에서 죽다" },
  { y: 1526, text: "바부르가 파니파트에서 무굴 제국을 세우다" },
  { y: 1545, text: "포토시에서 은이 발견되다" },
  { y: 1571, text: "에스파냐가 마닐라를 세우다. 갈레온이 아카풀코와 아시아를 잇다" },
  { y: 1582, text: "예르마크의 카자크가 우랄산맥을 넘어 시베리아로 들어가다" },
  { y: 1600, text: "영국 동인도 회사가 특허장을 받다" },
  { y: 1602, text: "네덜란드 동인도 회사(VOC)가 세워지다" },
  { y: 1619, text: "VOC가 자바에 바타비아를 세우다" },
  { y: 1639, text: "일본이 포르투갈인을 추방하다" },
  { y: 1644, text: "만주족의 청이 베이징을 차지하다" },
  { y: 1652, text: "VOC가 케이프에 정착하다" },
  { y: 1664, text: "영국이 뉴네덜란드를 차지하다" },
  { y: 1701, text: "오세이 투투가 아샨티 왕국을 세우다" },
  { y: 1736, text: "사파비 왕조가 끝나다" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
// pins on the cover: the hubs of the new world economy, rising in their founding years
export const HUBS = [
  { key: 'elmina', name: "엘미나", y: 1482, lon: -1.35, lat: 5.1, pow: 'pt' },
  { key: 'goa', name: "고아", y: 1510, lon: 73.8, lat: 15.5, pow: 'pt' },
  { key: 'potosi', name: "포토시", y: 1545, lon: -65.75, lat: -19.6, pow: 'es' },
  { key: 'macau', name: "마카오", y: 1557, lon: 113.5, lat: 22.2, pow: 'pt' },
  { key: 'manila', name: 'Manila', y: 1571, lon: 121, lat: 14.6, pow: 'es' },
  { key: 'batavia', name: "바타비아", y: 1619, lon: 106.8, lat: -6.2, pow: 'nl' },
  { key: 'jamestown', name: "제임스타운", y: 1607, lon: -76.8, lat: 37.2, pow: 'en' },
  { key: 'quebec', name: "퀘벡", y: 1608, lon: -71.2, lat: 46.8, pow: 'fr' },
  { key: 'cape-town', name: "케이프타운", y: 1652, lon: 18.4, lat: -33.9, pow: 'nl' },
];

// ---------- 4.1 technology: a caravel running south, its astrolabe finding the latitude ----------
// At an equinox the noon sun stands at the zenith over the equator, so its altitude is 90° − |latitude|: a navigator
// who measured the noon sun with an astrolabe (and a table of the sun's declination on other days) knew his latitude.
export const TECH = { run: RUN, lat0: 38.7, lat1: -34.4 };   // Lisbon to the Cape of Good Hope (34.4° S)
export const techLat = c => sweep(c, TECH.lat0, TECH.lat1, TECH.run);
export const sunAlt = lat => 90 - Math.abs(lat);
export const latText = lat => `${Math.abs(lat).toFixed(1)}° ${lat >= 0 ? 'N' : 'S'}`;
export const SHIPS = [
  { key: 'caravel', name: "카라벨선", when: '1400s', text: "작고 빠르다. 라틴 돛(삼각돛)으로 바람을 거슬러 지그재그로 나아갈 수 있었다" },
  { key: 'carrack', name: "캐럭선", when: '1400s–1500s', text: "크고 앞뒤에 선루가 있으며 네모 돛을 단 장거리 화물선" },
  { key: 'fluyt', name: "플류트선", when: "1595년경", text: "네덜란드의 배. 길고 좁으며 선원이 적게 들고, 부피가 큰 화물을 싣도록 만들었다" },
];
// where the tools came from
export const ORIGINS = [
  { key: 'compass', name: "자침 나침반", from: "중국(1100년경에는 바다에서 사용됨)" },
  { key: 'astrolabe', name: 'astrolabe', from: "그리스, 이어서 이슬람 천문학에서 나왔다. 1400년대 후반에 더 단순한 항해용이 나왔다" },
  { key: 'lateen', name: "라틴 돛", from: "인도양과 지중해" },
];

// ---------- 4.2 voyages, on the world map (lon may run past −180: the drawing splits a route at the map's edge) ----------
export const VOY = [
  { key: 'dias', who: "바르톨로메우 디아스", pow: 'Portugal', pal: 'red', years: '1487–1488', y: 1488, what: "희망봉을 돎", u: [0.02, 0.12],
    pts: [[-9.1, 38.7], [-17, 28], [-19, 15], [-13, 5], [0, 2.5], [8, -2], [11, -15], [13.5, -26], [16.5, -34], [20, -36.5], [26.5, -34.5]] },
  { key: 'columbus', who: "크리스토퍼 콜럼버스", pow: "카스티야", pal: 'blue', years: '1492', y: 1492, what: "카리브해로 건너가다", u: [0.12, 0.22],
    pts: [[-6.9, 37.2], [-15.5, 28.1], [-35, 27], [-55, 25.5], [-74.5, 24], [-76, 21.5]] },
  { key: 'cabot', who: "존 카보트", pow: "영국", pal: 'dark', years: '1497', y: 1497, what: "뉴펀들랜드 또는 케이프브레턴에 도착", u: [0.22, 0.3],
    pts: [[-2.6, 51.4], [-12, 52], [-30, 53], [-45, 52], [-55.5, 49.5]] },
  { key: 'gama', who: "바스쿠 다 가마", pow: 'Portugal', pal: 'red', years: '1497–1499', y: 1498, what: "아프리카를 돌아 인도의 캘리컷에 닿다", u: [0.3, 0.44],
    pts: [[-9.1, 38.7], [-21, 16], [-26, -5], [-22, -27], [0, -38], [18, -37], [33, -30], [41, -15], [40.5, -3.2], [55, 6], [75.8, 11.25]] },
  { key: 'magellan', who: "페르디난드 마젤란과 후안 세바스티안 엘카노", pow: 'Spain', pal: 'blue', years: '1519–1522', y: 1519, what: "최초의 세계 일주 항해", u: [0.44, 0.7],
    pts: [[-6.35, 36.8], [-16, 28], [-26, 5], [-35, -8], [-43.2, -22.9], [-57, -36], [-67.7, -49.3], [-70, -52.6], [-77, -51], [-80, -35], [-100, -20], [-140, -12], [-180, 5],
      [-215.3, 13.4], [-236.1, 10.3], [-232.6, 0.8], [-235, -9], [-270, -22], [-310, -35], [-340, -36.5], [-352, -22], [-368, 8], [-372, 25], [-366.35, 36.8]] },
  { key: 'hudson', who: "헨리 허드슨", pow: "네덜란드 동인도 회사", pal: 'dark', years: '1609', y: 1609, what: "아시아로 가는 항로를 찾아 허드슨강을 거슬러 올라가다", u: [0.7, 0.8],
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
  { key: 'pox', name: "천연두", to: 'am', when: "1520년 멕시코에서", pts: [[-6, 37], [-40, 28], [-75, 22], [-96.1, 19.2]] },
  { key: 'potato', name: "감자", to: 'ow', when: "1570년대에 에스파냐에", pts: [[-72, -13.5], [-79, -5], [-79.5, 9], [-60, 25], [-30, 36], [-6, 37]] },
  { key: 'horse', name: "말", to: 'am', when: "1519년 멕시코, 1700년경 대평원", pts: [[-6, 37], [-45, 27], [-96.1, 19.2], [-104, 30], [-100, 40]] },
  { key: 'maize', name: 'maize', to: 'ow', when: "1500년대 서아프리카", pts: [[-38.5, -13], [-25, -3], [-10, 3], [-1.35, 5.1]] },
  { key: 'cane', name: "사탕수수", to: 'am', when: "1530년대에 브라질", pts: [[6.7, 0.3], [-10, -5], [-25, -8], [-35, -8]] },
  { key: 'cassava', name: 'cassava', to: 'ow', when: "1500년대 후반 콩고와 앙골라", pts: [[-38.5, -13], [-15, -12], [5, -9], [13.2, -8.8]] },
  { key: 'rice', name: "쌀(아프리카의 기술)", to: 'am', when: "1690년대에 캐롤라이나", pts: [[-16, 13], [-35, 20], [-60, 28], [-79.9, 32.8]] },
  { key: 'chili', name: "고추", to: 'ow', when: "1500년대 인도와 아시아", pts: [[-38.5, -13], [-15, -30], [18, -38], [45, -20], [65, 5], [73.8, 15.5]] },
  { key: 'fever', name: "황열병과 말라리아", to: 'am', when: "1647년 바베이도스의 황열병 유행", pts: [[-1.35, 5.1], [-30, 10], [-59.6, 13.1]] },
  { key: 'sweet', name: "고구마", to: 'ow', when: "1590년대 중국 푸젠", pts: [[-99.9, 16.8], [-150, 13], [-210, 13], [-239, 14.6], [-240.7, 24.5]] },
  { key: 'coffee', name: 'coffee', to: 'am', when: "1718년 수리남, 1727년 브라질", pts: [[4.9, 52.4], [-10, 40], [-35, 18], [-55.2, 5.8]] },
];
export const EX_T = { first: 0.03, step: 0.066, fly: 0.1 };
export const exU = (c, i) => { const s = EX_T.first + EX_T.step * i; return smooth(s, s + EX_T.fly, frac(c / RUN)); };
export const exNow = c => { const u = frac(c / RUN); let k = -1; EXCH.forEach((_, i) => { if (u >= EX_T.first + EX_T.step * i) k = i; }); return k < 0 ? null : EXCH[k]; };
export const exWipe = c => smooth(0.9, 0.98, frac(c / RUN));
export const YELLOW_FEVER = 1647;

// ---------- 4.4 maritime empires established: trading posts on the Afro-Eurasian map ----------
// pow as on the cover; end/to: lost to whom (Britannica)
export const POSTS = [
  { key: 'elmina', name: "엘미나", pow: 'pt', y: 1482, lon: -1.35, lat: 5.1, end: 1637, to: "네덜란드" },
  { key: 'sofala', name: "소팔라", pow: 'pt', y: 1505, lon: 34.8, lat: -20.2 },
  { key: 'mozambique', name: "모잠비크", pow: 'pt', y: 1507, lon: 40.7, lat: -15.0 },
  { key: 'goa', name: "고아", pow: 'pt', y: 1510, lon: 73.8, lat: 15.5 },
  { key: 'malacca', name: "말라카", pow: 'pt', y: 1511, lon: 102.25, lat: 2.2, end: 1641, to: "네덜란드" },
  { key: 'hormuz', name: "호르무즈", pow: 'pt', y: 1515, lon: 56.3, lat: 27.1, end: 1622, to: "사파비 왕조의 페르시아" },
  { key: 'colombo', name: "콜롬보", pow: 'pt', y: 1517, lon: 79.9, lat: 6.9, end: 1656, to: "네덜란드" },
  { key: 'diu', name: "디우", pow: 'pt', y: 1535, lon: 71, lat: 20.7 },
  { key: 'macau', name: "마카오", pow: 'pt', y: 1557, lon: 113.5, lat: 22.2 },
  { key: 'manila', name: 'Manila', pow: 'es', y: 1571, lon: 121, lat: 14.6 },
  { key: 'luanda', name: "루안다", pow: 'pt', y: 1576, lon: 13.2, lat: -8.8 },
  { key: 'mombasa', name: "몸바사", pow: 'pt', y: 1593, lon: 39.7, lat: -4.05, end: 1698, to: "오만" },   // Fort Jesus
  { key: 'ambon', name: "암본", pow: 'nl', y: 1605, lon: 128.2, lat: -3.7 },
  { key: 'surat', name: "수라트", pow: 'en', y: 1613, lon: 72.8, lat: 21.2 },      // the English factory, by the Mughal emperor's leave
  { key: 'batavia', name: "바타비아", pow: 'nl', y: 1619, lon: 106.8, lat: -6.2 },
  { key: 'zeelandia-taiwan', name: "젤란디아(타이완)", pow: 'nl', y: 1624, lon: 120.2, lat: 23, end: 1662, to: "정성공(국성야)" },
  { key: 'madras', name: "마드라스", pow: 'en', y: 1639, lon: 80.3, lat: 13.1 },
  { key: 'dejima', name: "데지마", pow: 'nl', y: 1641, lon: 129.87, lat: 32.74 },  // the one Dutch post Japan allowed
  { key: 'cape-town', name: "케이프타운", pow: 'nl', y: 1652, lon: 18.4, lat: -33.9 },
  { key: 'bombay', name: "봄베이", pow: 'en', y: 1668, lon: 72.9, lat: 19.1 },     // Portuguese dowry to Charles II, 1661; to the company, 1668
  { key: 'pondicherry', name: "퐁디셰리", pow: 'fr', y: 1674, lon: 79.8, lat: 11.9 },
  { key: 'calcutta', name: "캘커타", pow: 'en', y: 1690, lon: 88.4, lat: 22.6 },
];
export const POSTS_T = { run: RUN, from: 1480, to: 1750 };
export const postYear = c => POSTS_T.from + (POSTS_T.to - POSTS_T.from) * arc(frac(c / POSTS_T.run), 0.03, 0.82, 0.9);
export const postNow = y => { let p = null; for (const v of POSTS) if (v.y <= y + 1e-6) p = v; return p; };
export const postsHeld = (y, pow) => POSTS.filter(p => (pow.includes(p.pow)) && p.y <= y && !(p.end && p.end <= y)).length;
// the African and Asian states that set the terms (dark)
export const STATES = [
  { key: 'kongo', name: "콩고 왕국", d0: 1400, sub: "1491년 은징가 아 은쿠우 왕이 세례를 받았다. 아폰수 1세(재위 1506–1543년경)는 가톨릭 군주였다", seed: [14.3, -5.9],
    where: t => (t.country === 'Angola' && t.lat > -9.5 && t.lon < 17) || (t.country === 'Dem. Rep. Congo' && t.lat < -4 && t.lon < 16.5) },
  { key: 'asante', name: "아샨티", d0: 1701, sub: "1701년경 오세이 투투가 세웠다. 금과 노예무역으로 부유해졌다", seed: [-1.6, 6.7],
    where: t => t.country === 'Ghana' && t.lat > 5.5 && t.lat < 9 },
  { key: 'japan', name: "도쿠가와 일본", d0: 1633, sub: "1633–1639년의 쇄국령. 기독교가 금지되고 포르투갈인이 추방되었다", seed: [139.7, 35.7], where: t => t.country === 'Japan' },
  { key: 'china', name: "명과 청의 중국", d0: 1400, sub: "무역은 국가가 정한 조건으로만 허용되었다. 은이 쏟아져 들어왔다", seed: [116.4, 39.9], where: t => t.country === 'China' },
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
  { key: 'galleon', name: "마닐라 갈레온", pal: 'red', from: "아카풀코", to: 'Manila', period: 20, years: '1565–1815',
    pts: [[-99.9, 16.8], [-130, 13], [-180, 12.5], [-215, 13.4], [-239, 14.6], [-226, 26], [-215, 36], [-180, 41], [-140, 40], [-122, 36], [-110, 24], [-99.9, 16.8]] },
  { key: 'fleet', name: "보물 선단", pal: 'red', from: "베라크루스", to: 'Seville', period: 20, years: '1560s–1700s',
    pts: [[-96.1, 19.2], [-88, 22.5], [-82.4, 23.4], [-79, 27], [-60, 35], [-30, 38.5], [-6.3, 36.6], [-20, 28], [-45, 18], [-63, 15.5], [-80, 17], [-96.1, 19.2]] },
  { key: 'triangle', name: "대서양 삼각 무역", pal: 'blue', from: "유럽", to: "서아프리카 해안과 카리브해", period: 20, years: '1600s–1700s',
    pts: [[-3, 51], [-12, 40], [-20, 20], [-10, 5], [2.1, 6.0], [-20, 8], [-45, 14], [-76.8, 17.6], [-70, 30], [-45, 42], [-20, 49], [-3, 51]] },
  { key: 'southatl', name: "남대서양 항로", pal: 'blue', from: "루안다", to: "살바도르와 리우", period: 20, years: '1570s–1800s',
    pts: [[13.2, -8.8], [0, -14], [-20, -16], [-38.5, -13], [-30, -22], [-10, -22], [5, -15], [13.2, -8.8]] },
  { key: 'voc', name: "VOC 선박", pal: 'dark', from: "암스테르담", to: "바타비아", period: 40, years: '1602–1799',
    pts: [[4.9, 52.4], [-8, 47], [-20, 20], [-15, -10], [10, -36], [18.4, -33.9], [40, -38], [80, -38], [100, -20], [106.8, -6.2], [95, 0], [75, -10], [50, -28], [25, -37], [5, -20], [-14, 5], [-25, 30], [-8, 47], [4.9, 52.4]] },
];
// silver on the last legs: Manila's Chinese junks to Fujian, and the Potosí mule trains to the Pacific
// a route's legs: [point index where the leg ends, what it carried]; legOf finds the leg at u (by length, in degrees)
export const LEGS = {
  galleon: [[4, "아카풀코 → 마닐라. 아메리카의 은이 서쪽으로"], [11, "마닐라 → 아카풀코. 중국의 비단과 도자기가 동쪽으로"]],
  fleet: [[6, "베라크루스 → 아바나 → 세비야. 에스파냐로 가는 은"], [11, "세비야 → 베라크루스. 유럽의 물품과 사람"]],
  triangle: [[4, "유럽 → 서아프리카. 옷감, 총, 철, 술"], [7, "중간 항로. 노예가 된 아프리카인을 카리브해로"], [11, "귀향. 설탕, 럼, 담배"]],
  southatl: [[3, "루안다 → 살바도르. 노예가 된 아프리카인을 브라질로"], [7, "브라질 → 루안다. 담배, 럼(카샤사), 금"]],
  voc: [[9, "암스테르담 → 케이프 → 바타비아. 동쪽으로 가는 은"], [18, "바타비아 → 암스테르담. 후추, 육두구, 정향, 직물"]],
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
export const SILVER_FACTS = { potosi: 1545, zacatecas: 1546, singleWhip: 1581, americasShare: "약 80퍼센트", manilaFounded: 1571 };
export const COMPANIES = [
  { key: 'eic', name: "영국 동인도 회사", chartered: 1600, date: "1600년 12월 31일", end: 1874 },
  { key: 'voc', name: "네덜란드 동인도 회사(VOC)", chartered: 1602, date: "1602년 3월 20일", end: 1799, capital: "6.4백만 길더" },
  { key: 'hbc', name: "허드슨 베이 회사", chartered: 1670, date: "1670년 5월 2일", end: null },
  { key: 'cif', name: "프랑스 동인도 회사", chartered: 1664, date: '1664', end: 1769 },
];
// the period's coerced labor systems (4.5)
export const LABOR = [
  { key: 'chattel', name: "동산 노예제", where: "브라질, 카리브해, 미국 남부", who: "노예가 된 아프리카인과 그 자녀가 재산으로 소유됨" },
  { key: 'mita', name: "미타", where: "1573년부터 안데스(포토시)", who: "원주민 남성을 교대로 징발. 잉카의 노동세를 바꾸어 활용" },
  { key: 'encomienda', name: 'encomienda', where: "1500년대 에스파냐령 아메리카", who: "수탁자에게 공물과 노동을 바치는 원주민" },
  { key: 'hacienda', name: 'hacienda', where: "1600년대 이후 에스파냐령 아메리카", who: "대농장. 원주민과 혼혈 노동자가 흔히 빚에 묶임" },
  { key: 'indenture', name: "계약 하인제", where: "영국 식민지", who: "뱃삯을 갚으려고 4~7년 일한 유럽인" },
];

// ---------- 4.6 challenges to state power: a chart of years, revolts above the line, wars between states below ----------
export const CHAL = { run: RUN, from: 1500, to: 1750 };   // nothing on the chart starts before 1514
export const chalYear = c => CHAL.from + (CHAL.to - CHAL.from) * arc(frac(c / CHAL.run), 0.03, 0.85, 0.9);
// internal: a = start, b = end (Britannica). against: the state challenged
export const REVOLTS = [
  { key: 'palmares', a: 1605, b: 1694, name: "팔마르스", against: "포르투갈령 브라질", text: "브라질에서 도망친 노예들의 마룬 국가. 1694년 파괴됨" },
  { key: 'nzinga', a: 1624, b: 1663, name: "은징가 여왕", against: 'Portugal', text: "앙골라에서 포르투갈에 맞선 은동고와 마탐바의 은징가, 1620년대–1663" },
  { key: 'lizicheng', a: 1630, b: 1645, name: "이자성", against: "명", text: "농민 반란군 이자성이 1644년 베이징을 점령하고, 마지막 명 황제가 목을 매어 자결하다" },
  { key: 'shimabara', a: 1637, b: 1638, name: "시마바라", against: "도쿠가와", text: "일본에서 일어난 대부분 기독교도 농민의 반란. 1638년 진압됨" },
  { key: 'fronde', a: 1648, b: 1653, name: "프롱드", against: "프랑스 왕실", text: "귀족과 파리 고등법원이 어린 루이 14세의 정부에 맞서다" },
  { key: 'khmel', a: 1648, b: 1657, name: "흐멜니츠키", against: 'Poland–Lithuania', text: "우크라이나에서 일어난 보흐단 흐멜니츠키의 카자크 봉기" },
  { key: 'razin', a: 1670, b: 1671, name: "스텐카 라진", against: "차르", text: "카자크와 농민이 볼가강을 따라 봉기하다. 라진은 1671년 처형됨" },
  { key: 'metacom', a: 1675, b: 1676, name: "메타콤 전쟁", against: "뉴잉글랜드", text: "와파노아그족 지도자 메타콤(필립 왕)이 영국 식민지에 맞서다" },
  { key: 'pueblo', a: 1680, b: 1692, name: "푸에블로 반란", against: "스페인령 뉴멕시코", text: "포페가 이끈 푸에블로족이 에스파냐인을 몰아내고, 에스파냐인은 1692년 돌아오다" },
  { key: 'maratha', a: 1674, b: 1707, name: "마라타", against: "무굴 제국", text: "1674년 시바지가 즉위하다. 아우랑제브의 데칸 전쟁이 1707년까지 제국을 소모시키다" },
  { key: 'maroon', a: 1728, b: 1739, name: "자메이카의 마룬", against: "영국령 자메이카", text: "제1차 마룬 전쟁이 마룬 마을을 인정하는 조약으로 끝나다" },
];
// external: rivalries and wars between states
export const WARS = [
  { key: 'chaldiran', a: 1514, b: 1515, name: "찰디란", text: "1514년 오스만의 총포가 사파비를 격파하다" },
  { key: 'ottsaf', a: 1532, b: 1555, name: "오스만·사파비 전쟁", text: "이라크와 코카서스를 둘러싼 전쟁. 1555년 아마시아 조약" },
  { key: 'armada', a: 1585, b: 1604, name: "영국·에스파냐 전쟁", text: "1588년 에스파냐 무적함대가 실패하다" },
  { key: 'imjin', a: 1592, b: 1598, name: "임진왜란", text: "도요토미 히데요시가 조선을 침략하다. 조선과 명이 일본을 몰아내다" },
  { key: 'dutchpt', a: 1602, b: 1663, name: "네덜란드·포르투갈 전쟁", text: "VOC가 엘미나에서 말라카와 실론에 이르는 포르투갈의 거점을 빼앗다" },
  { key: 'thirty', a: 1618, b: 1648, name: "삼십 년 전쟁", text: "유럽의 종교 전쟁이자 왕조 전쟁. 베스트팔렌 조약으로 끝남" },
  { key: 'ottsaf2', a: 1623, b: 1639, name: "오스만·사파비", text: "1639년 주합 조약이 오늘날 이란·이라크 경계선에 가까운 국경을 확정하다" },
  { key: 'qing', a: 1644, b: 1683, name: "청의 정복", text: "만주족이 1644년 베이징을, 1683년 타이완을 차지하다" },
  { key: 'kandahar', a: 1649, b: 1653, name: "무굴·사파비", text: "칸다하르를 둘러싼 무굴·사파비 전쟁" },
  { key: 'anglodutch', a: 1652, b: 1674, name: "영국·네덜란드 전쟁", text: "무역을 둘러싼 세 차례의 해전, 1652–1654, 1665–1667, 1672–1674" },
  { key: 'vienna', a: 1683, b: 1699, name: "대튀르크 전쟁", text: "1683년 오스만의 빈 포위가 실패하다. 1699년 헝가리를 잃다" },
];
export const chalNow = y => { const on = [...REVOLTS, ...WARS].filter(e => e.a <= y && y <= e.b + 0.5); return on; };

// ---------- 4.7 social hierarchies: three states, each a stepped pyramid (rulers, the group used but held down, the many) ----------
export const HIER = { run: RUN };
export const PYRAMIDS = [
  { key: 'qing', name: "청나라", tiers: [
    { name: "한족 농민, 장인, 상인", short: "다수의 한족", pal: 'paper', n: 14 },
    { name: "한족 사대부 관료", short: "한족 관리", pal: 'blue', n: 8 },
    { name: "만주족 황제와 팔기", short: "만주족 통치자", pal: 'red', n: 3 }] },
  { key: 'ottoman', name: "오스만 제국", tiers: [
    { name: "라이아. 세금을 내는 농민과 도시민", short: "라이아(납세자)", pal: 'paper', n: 14 },
    { name: "기독교와 유대교 밀레트. 상인, 은행가, 통역사", short: "밀레트", pal: 'blue', n: 8 },
    { name: "술탄과 아스케리. 관리, 예니체리, 울라마", short: "술탄과 아스케리", pal: 'red', n: 3 }] },
  { key: 'spain', name: "스페인령 아메리카", tiers: [
    { name: "원주민, 혼혈인, 노예가 된 아프리카인", short: "카스타, 인디오, 노예", pal: 'paper', n: 14 },
    { name: "크리오요. 아메리카에서 태어난 에스파냐인", short: 'criollos', pal: 'blue', n: 8 },
    { name: "페닌술라레스. 에스파냐에서 태어난 에스파냐인", short: 'peninsulares', pal: 'red', n: 3 }] },
];
export const tierU = (c, i) => { const u = frac(c / HIER.run); return smooth(0.03 + 0.1 * i, 0.12 + 0.1 * i, u) * (1 - smooth(0.93, 0.99, u)); };
// a climber: one of the middle tier steps toward the top and is turned back, four times a run
export const CLIMB = 10;
export const climbU = c => { const u = frac(c / CLIMB); return smooth(0.1, 0.45, u) * (1 - smooth(0.6, 0.9, u)); };
export const MANCHU = { share: "아마 2퍼센트" };   // of Qing China's people: estimates vary

// ---------- 4.8 continuity and change: the Atlantic slave trade grows; the land empires endure ----------
// enslaved Africans embarked, by quarter century (SlaveVoyages estimates, legacy.slavevoyages.org)
export const EMBARKED = [[1501, 1525, 13363], [1526, 1550, 50762], [1551, 1575, 61007], [1576, 1600, 152373], [1601, 1625, 352844],
  [1626, 1650, 315050], [1651, 1675, 488065], [1676, 1700, 719675], [1701, 1725, 1088909], [1726, 1750, 1471725]];
export const EMBARKED_SUM = EMBARKED.reduce((a, r) => a + r[2], 0);
export const EMBARKED_ALL = 12521337;   // 1501–1875, the same estimates
// whole-trade totals by the flag of the carrying ship, 1501–1875 (same source)
export const FLAGS = [["포르투갈과 브라질", 5848266], ["대영제국", 3259441], ['France', 1381404], ["에스파냐와 우루과이", 1061524], ["네덜란드", 554336], ["미국", 305326], ["덴마크와 발트해", 111040]];
export const CC = { run: RUN, from: 1450, to: 1750 };
export const ccYear = c => CC.from + (CC.to - CC.from) * arc(frac(c / CC.run), 0.03, 0.82, 0.9);
export const embarkedIn = y => { const r = EMBARKED.find(([a, b]) => y >= a && y <= b + 0.999); return r || null; };
// the states and companies, as rows on the chart (founding and end, Britannica); kind: land (dark) or sea (blue)
export const DYNASTIES = [
  { name: "오스만 제국", a: 1299, b: 1922, kind: 'land' },
  { name: "사파비 왕조의 페르시아", a: 1501, b: 1736, kind: 'land' },
  { name: "무굴 제국", a: 1526, b: 1857, kind: 'land' },
  { name: "명", a: 1368, b: 1644, kind: 'land' },
  { name: "청", a: 1644, b: 1912, kind: 'land' },
  { name: "도쿠가와 막부", a: 1603, b: 1868, kind: 'land' },
  { name: "포르투갈령 인도 국가", a: 1505, b: 1961, kind: 'sea' },
  { name: "영국 동인도 회사", a: 1600, b: 1874, kind: 'sea' },
  { name: "네덜란드 동인도 회사", a: 1602, b: 1799, kind: 'sea' },
];
