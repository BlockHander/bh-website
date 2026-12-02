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
  ['VA', "제임스타운", 1607, -76.78, 37.21, "버지니아"],
  ['MA', "플리머스", 1620, -70.66, 41.96, "플리머스"],
  ['NH', "포츠머스", 1623, -70.76, 43.07, "뉴햄프셔"],
  ['MA', "Boston", 1630, -71.06, 42.36, "매사추세츠 만"],
  ['MD', "세인트메리스 시티", 1634, -76.43, 38.19, "메릴랜드"],
  ['RI', "프로비던스", 1636, -71.41, 41.82, "로드아일랜드"],
  ['CT', "하트퍼드", 1636, -72.68, 41.76, "코네티컷"],
  ['NC', "앨버말", 1663, -76.25, 36.1, "캐롤라이나(북부)"],
  ['NY', "뉴욕", 1664, -74.01, 40.7, "뉴욕"],
  ['NJ', "엘리자베스타운", 1664, -74.21, 40.66, "뉴저지"],
  ['SC', 'Charles Town', 1670, -79.93, 32.78, "캐롤라이나(남부)"],
  ['PA', "필라델피아", 1682, -75.16, 39.95, "펜실베이니아"],
  ['GA', "서배너", 1733, -81.09, 32.08, "조지아"],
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
  ["세인트오거스틴", 1565, -81.31, 29.9, 1.0], ["아팔라치 선교 기지", 1633, -84.28, 30.44, 0.9], ["펜서콜라", 1698, -87.2, 30.42, 0.6],
  ["샌가브리엘", 1598, -106.08, 36.05, 0.9], ["산타페", 1610, -105.94, 35.69, 1.0], ["엘패소", 1659, -106.49, 31.76, 0.8],
  ["앨버커키", 1706, -106.65, 35.08, 0.9], ["샌안토니오", 1718, -98.49, 29.42, 0.9], ["로스 아다에스", 1721, -93.4, 31.6, 0.6],
];
export const PUEBLO = { revolt: 1680, back: 1692, leader: "포페(포파이)", killed: 400, friars: 21, fled: 2000, reconquest: "디에고 데 바르가스" };
// French posts: [place, year, lon, lat, radius°]: the fur-trade and mission network of the St. Lawrence, Great Lakes and Mississippi
export const FRANCE = [
  ["포트로열", 1605, -65.5, 44.74, 1.0], ["퀘벡", 1608, -71.21, 46.81, 1.0], ['Trois-Rivières', 1634, -72.55, 46.35, 0.8],
  ["몬트리올", 1642, -73.57, 45.5, 0.9], ["수세인트마리", 1668, -84.35, 46.5, 0.6], ["프롱트나크 요새", 1673, -76.48, 44.23, 0.6],
  ["세인트루이스 요새(일리노이)", 1682, -88.99, 41.32, 0.6], ["아칸소 포스트", 1686, -91.35, 34.03, 0.6], ["카호키아", 1699, -90.15, 38.57, 0.7],
  ["빌럭시", 1699, -88.9, 30.4, 0.6], ["디트로이트", 1701, -83.05, 42.33, 0.7], ["모빌", 1702, -88.04, 30.69, 0.6],
  ["카스카스키아", 1703, -89.9, 37.9, 0.6], ["내치토치스", 1714, -93.09, 31.76, 0.5], ["미시리매키낵", 1715, -84.73, 45.78, 0.6],
  ["내치즈", 1716, -91.4, 31.56, 0.5], ["툴루즈 요새", 1717, -86.25, 32.5, 0.5], ["위아테논", 1717, -86.98, 40.4, 0.5],
  ["뉴올리언스", 1718, -90.07, 29.95, 0.8], ["샤르트르 요새", 1720, -90.16, 38.08, 0.5], ["나이아가라 요새", 1726, -79.06, 43.26, 0.5],
  ["뱅센", 1732, -87.53, 38.68, 0.5], ["뒤케인 요새", 1754, -80.0, 40.44, 0.5],
];
export const ACADIA_TO_BRITAIN = 1713;                // Treaty of Utrecht: Nova Scotia (peninsular Acadia) to Britain
export const SAINT_DOMINGUE = 1697;                   // Treaty of Ryswick: the west of Hispaniola to France
export const JAMAICA = 1655;                          // taken from Spain by an English expedition
// New Netherland (and New Sweden, taken by the Dutch in 1655): [place, year, lon, lat, radius°]
export const DUTCH = [["오렌지 요새", 1624, -73.75, 42.65, 0.8], ['New Amsterdam', 1625, -74.01, 40.7, 0.8], ["에소퍼스(킹스턴)", 1652, -74.0, 41.93, 0.6],
  ["크리스티나 요새(뉴스웨덴, 1655년부터 네덜란드령)", 1638, -75.55, 39.74, 0.6]];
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
  { key: 'spain', name: "스페인", where: "플로리다, 뉴멕시코, 텍사스", base: "선교 기지와 프레시디오; 엔코미엔다와 레파르티미엔토", who: "군인, 수도사, 소수의 정착민" },
  { key: 'france', name: "프랑스", where: "세인트로렌스강, 오대호, 미시시피강", base: "모피 교역, 동맹, 혼인 관계, 예수회 선교", who: "소수: 상인, 사제, 군인" },
  { key: 'dutch', name: "네덜란드", where: "허드슨 계곡", base: "오렌지 요새를 통한 모피 교역; 패트룬 영지", who: "소수: 회사 상인, 소작농" },
  { key: 'england', name: "영국", where: "대서양 연안", base: "원주민에게서 빼앗은 땅의 농장; 원주민은 따로 떨어져 살았습니다", who: "다수: 가족, 하인, 종교 이주민" },
];

// ---------- 2.3 the regions: the colonies, founded in sequence ----------
export const REGION = { run: 40, from: 1600, to: 1754, flow: 2 };   // flow: years a degree, a colony's tiles rising outward from its first settlement (schematic)
export const regionYear = c => yearOf(c, REGION.run, REGION.from, REGION.to);
// [state, colony, year, founder or charter, kind in 1754, region]
export const COLONIES = [
  ['VA', "버지니아", 1607, "런던 버지니아 회사(1624년부터 왕령)", 'royal', 'ches'],
  ['MA', "매사추세츠", 1620, "1620년 플리머스의 필그림; 1630년 청교도(윈스럽)", "왕령(1691년부터)", 'ne'],
  ['NH', "뉴햄프셔", 1623, "어업과 교역소(1679년부터 왕령)", 'royal', 'ne'],
  ['MD', "메릴랜드", 1634, "가톨릭 신자를 위한 세실 캘버트, 볼티모어 경", 'proprietary', 'ches'],
  ['RI', "로드아일랜드", 1636, "추방된 뒤의 로저 윌리엄스", "특허장(자치)", 'ne'],
  ['CT', "코네티컷", 1636, "토머스 후커; 1639년 기본 질서", "특허장(자치)", 'ne'],
  ['NC', "노스캐롤라이나", 1663, "여덟 명의 영주에게 준 캐롤라이나 특허장(1729년부터 왕령)", 'royal', 'ches'],
  ['NY', "뉴욕", 1664, "네덜란드에게서 빼앗음; 요크 공작", "왕령(1685년부터)", 'mid'],
  ['NJ', "뉴저지", 1664, "버클리와 카터렛(1702년부터 왕령)", 'royal', 'mid'],
  ['SC', "사우스캐롤라이나", 1670, "캐롤라이나의 영주들; 찰스타운(1729년부터 왕령)", 'royal', 'south'],
  ['PA', "펜실베이니아", 1681, "퀘이커교도 윌리엄 펜, 찰스 2세로부터", 'proprietary', 'mid'],
  ['DE', "델라웨어", 1704, "펜의 하부 카운티; 1704년 독자적인 의회", "영주 식민지(펜)", 'mid'],
  ['GA', "조지아", 1732, "제임스 오글소프와 수탁자들(1752년부터 왕령)", "수탁자 통치, 이후 왕령", 'south'],
];
export const colonyYear = st => (COLONIES.find(c => c[0] === st) || [, , st === 'ME' ? 1630 : Infinity])[2];   // Maine: part of Massachusetts
export const REGIONS = [
  { key: 'ne', name: "뉴잉글랜드", crops: "물고기, 목재, 선박; 소규모 가족 농장", labor: "가족; 노예가 된 사람은 적음", ex: "타운 미팅; 청교도 마을" },
  { key: 'mid', name: "중부 식민지", crops: "밀과 그 밖의 곡물, 밀가루", labor: "가족, 소작농, 하인", ex: "가장 다양함: 네덜란드인, 영국인, 독일인, 스코틀랜드계 아일랜드인, 퀘이커교도" },
  { key: 'ches', name: "체서피크와 노스캐롤라이나", crops: 'tobacco', labor: "계약 하인, 이후 노예가 된 아프리카인", ex: "버지니아 시민 의회(1619): 농장주" },
  { key: 'south', name: "남부 대서양 연안", crops: "쌀과 인디고", labor: "노예가 된 아프리카인, 사우스캐롤라이나에서는 흑인이 다수", ex: "걸라 언어와 문화" },
  { key: 'bwi', name: "영국령 서인도 제도", crops: 'sugar', labor: "노예가 된 아프리카인, 압도적 다수", ex: "1627년 바베이도스; 1655년 자메이카" },
];
export const BURGESSES = 1619, HEADRIGHT = 50, MAYFLOWER = 1620, TOLERATION = 1649, FUNDAMENTAL = 1639, CHARTER_PRIV = 1701;
export const SC_BLACK_MAJORITY = 1708;                // South Carolina's population was majority Black by about 1708
export const foundedBy = y => COLONIES.filter(c => c[2] <= y).length;

// ---------- 2.4 transatlantic trade: the legs of the trade, with their cargoes ----------
export const TRADE = { run: 30 };
// [from, to, cargo, points ([lon, lat]), offset in the run]; the Middle Passage is one leg among them
export const LEGS = [
  { key: 'out', from: "영국", to: "서아프리카", cargo: "직물, 총, 철, 구슬", pts: [[-3, 51], [-14, 40], [-18, 22], [-12, 9], [-1, 5]], off: 0 },
  { key: 'mp', from: "서아프리카", to: "영국령 서인도 제도", cargo: "노예가 된 아프리카인(중간 항로)", pts: [[-1, 5], [-20, 7], [-45, 12], [-62, 15], [-77, 18]], off: 1 / 6 },
  { key: 'sugar', from: "서인도 제도", to: "영국", cargo: "설탕, 당밀", pts: [[-77, 18], [-70, 28], [-50, 40], [-25, 48], [-5, 50.5]], off: 2 / 6 },
  { key: 'molasses', from: "서인도 제도", to: "뉴잉글랜드", cargo: "당밀(럼주용)", pts: [[-77, 18], [-74, 26], [-72, 35], [-70.5, 41.5]], off: 3 / 6 },
  { key: 'rum', from: "뉴잉글랜드", to: "서아프리카", cargo: 'rum', pts: [[-70.5, 41.5], [-55, 35], [-30, 20], [-12, 10], [-1, 5]], off: 4 / 6 },
  { key: 'tobacco', from: "체서피크", to: "영국", cargo: "담배, 쌀, 인디고, 해군 물자", pts: [[-76, 37], [-60, 42], [-35, 49], [-5, 51]], off: 5 / 6 },
];
export const tradeU = (c, k) => frac(c / TRADE.run * 2 + LEGS[k].off);   // each ship makes its crossing twice a run
// the Navigation Acts and the laws of mercantilism (dates of passage)
export const ACTS = [
  [1651, "항해법", "영국과 그 식민지로 들어오는 물품은 영국 선박으로만 운송(네덜란드를 겨냥)"],
  [1660, "항해법", "열거 상품(설탕, 담배, 면화, 인디고 …)은 영국이나 그 식민지로만 수송"],
  [1663, "주요 물자법", "식민지로 가는 유럽 물품은 반드시 영국을 거쳐야 함"],
  [1673, "플랜테이션 관세법", "식민지 사이에서 수송되는 열거 상품에 관세; 아메리카에 세관원 배치"],
  [1696, "항해법", "해사 법원; 같은 해 무역 위원회 설치"],
  [1699, "양모법", "식민지 모직물 수출 금지"],
  [1732, "모자법", "식민지 모자 수출 금지"],
  [1733, "당밀법", "외국(프랑스)산 당밀에 갤런당 6펜스의 관세; 널리 회피됨"],
  [1750, "철법", "식민지에 새 절단 공장과 제철소 금지; 선철은 영국으로"],
];
export const DOMINION = { from: 1686, to: 1689, governor: "에드먼드 앤드로스 경" };
export const GLORIOUS = 1688;

// ---------- 2.5 interactions: conflicts and alliances, lit in turn ----------
export const MEET = { run: 60, from: 1607, to: 1754 };   // slow enough to read each event's note as it lights
export const meetYear = c => yearOf(c, MEET.run, MEET.from, MEET.to);
// [name, years, start, end, lon, lat, kind: 'war' | 'pact', note]
export const EVENTS = [
  ["제1차 영국–포와탄 전쟁", '1610–1614', 1610, 1614, -76.9, 37.4, 'war', "포카혼타스와 존 롤프의 결혼(1614)으로 끝남"],
  ["1622년 포와탄의 공격", '1622', 1622, 1632, -77.2, 37.5, 'war', "오페찬카노의 전사들이 식민지 주민 약 347명, 식민지의 4분의 1을 죽임"],
  ["피쿼트 전쟁", '1636–1638', 1636, 1638, -71.97, 41.36, 'war', "미스틱 학살(1637): 피쿼트족 약 400–700명 살해"],
  ["제3차 영국–포와탄 전쟁", '1644–1646', 1644, 1646, -77.0, 37.1, 'war', "오페찬카노가 붙잡혀 살해됨; 포와탄족은 조공국이 됨"],
  ["비버 전쟁", "1640년대경–1701", 1640, 1701, -77.5, 43.0, 'war', "하우데노사우니(이로쿼이)가 모피 교역을 두고 경쟁 부족과 싸움"],
  ["메타콤(필립 왕) 전쟁", '1675–1676', 1675, 1678, -71.27, 41.67, 'war', "열두 곳 가량의 마을이 파괴됨; 수천 명이 죽고 포로는 노예로 팔림"],
  ["베이컨의 반란", '1676', 1676, 1677, -76.78, 37.21, 'war', "너새니얼 베이컨의 추종자들이 원주민을 공격한 뒤 제임스타운을 불태움"],
  ["언약의 사슬", '1677', 1677, 1754, -73.75, 42.65, 'pact', "뉴욕과 하우데노사우니: 수십 년간 갱신된 동맹"],
  ["푸에블로 반란", '1680', 1680, 1692, -105.94, 35.69, 'war', "포페의 반란으로 스페인인들이 12년간 뉴멕시코에서 쫓겨남"],
  ["몬트리올 대평화", '1701', 1701, 1754, -73.57, 45.5, 'pact', "뉴프랑스와 39개 원주민 부족이 평화를 맺음"],
  ["터스카로라 전쟁", '1711–1715', 1711, 1715, -77.4, 35.6, 'war', "터스카로라족 패배; 많은 이들이 북쪽으로 가 하우데노사우니에 합류"],
  ["야마시 전쟁", '1715–1717', 1715, 1717, -80.7, 32.5, 'war', "사우스캐롤라이나가 거의 무너질 뻔함; 인디언 노예 무역 위축"],
  ["걷기 매입", '1737', 1737, 1754, -75.2, 40.65, 'pact', "펜실베이니아가 레나페(델라웨어)족의 땅 약 1.2 million 에이커를 차지함"],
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
  [1619, "버지니아", "“20여 명”의 아프리카인이 포인트 컴포트에 상륙", 'event'],
  [1661, "바베이도스", "노예법: 사우스캐롤라이나와 자메이카 노예법의 모델", 'law'],
  [1662, "버지니아", "아이는 어머니의 신분에 따라 노예 또는 자유인이 됨", 'law'],
  [1664, "메릴랜드", "평생(durante vita) 노예 상태, 그리고 그 자녀도", 'law'],
  [1667, "버지니아", "세례는 노예를 자유롭게 하지 않음", 'law'],
  [1691, "버지니아", "인종 간 결혼 금지; 해방된 사람은 떠나야 함", 'law'],
  [1705, "버지니아", "노예법: 노예가 된 사람은 재산", 'law'],
  [1712, "뉴욕", "뉴욕시에서 일어난 봉기", 'revolt'],
  [1738, 'Florida', "모세 요새: 탈출한 이들을 위한 자유 흑인 마을", 'revolt'],
  [1739, "사우스캐롤라이나", "스토노 반란", 'revolt'],
  [1740, "사우스캐롤라이나", "흑인법: 집회, 돈벌이, 글 배우기 금지", 'law'],
  [1741, "뉴욕", "음모 혐의: 수십 명 처형", 'revolt'],
];
export const STONO = { date: "1739년 9월 9일", river: "스토노강", miles: 20, leader: "제미(캐토라고도 불림)", start: 20, peak: 80, whites: '20–25', rebels: '35–50' };
export const GEORGIA_BAN = { banned: 1735, legal: 1751 };
export const ROYAL_AFRICAN = { chartered: 1672, monopolyEnds: 1698 };
export const SERVANTS = "2분의 1에서 3분의 2 사이";   // of white immigrants, 1630–1776, came under indenture (Library of Congress)

// ---------- 2.7 society and culture: Whitefield preaching, a press printing ----------
// phase: where in its run the scene starts, so the chapter's one still moment (main.js) finds the crowd full and the ship in
export const AWAKE = { run: 20, crowd: 120, heard: 30000, phase: 0.5 };   // Franklin: Whitefield could be heard by more than 30,000 (Philadelphia, 1739)
export const awakeU = c => frac(c / AWAKE.run + AWAKE.phase);
export const crowdF = c => { const u = awakeU(c); return AWAKE.crowd * (u < 0.5 ? smooth(0.02, 0.42, u) : 1 - smooth(0.6, 0.96, u)); };   // unrounded, for the figure
export const crowdAt = c => Math.round(crowdF(c));
export const PRESS = { per: 4 };                       // sheets per run: the press's platen comes down once a sheet
export const CULTURE = [
  [1636, "하버드 대학 설립"], [1647, "매사추세츠 학교법(50가구 마을은 학교를 둠)"], [1662, "절반의 언약"],
  [1687, "뉴턴, 『프린키피아』"], [1689, "로크, 『통치론』(1690년으로 표기)"], [1692, "세일럼 마녀 재판: 20명 처형"],
  [1693, "윌리엄 앤드 메리 대학"], [1701, "예일 대학"], [1704, "『보스턴 뉴스레터』, 식민지 최초의 장수 신문"],
  [1732, "프랭클린, 『가난한 리처드의 연감』(1733년판 창간호)"], [1734, "노샘프턴에서의 에드워즈의 부흥(1734–35)"], [1735, "젠거 재판"],
  [1739, "휫필드의 첫 대규모 미국 순회(1739–40)"], [1741, "에드워즈, “분노한 하나님의 손에 있는 죄인들”"], [1746, "뉴저지 대학(프린스턴), 신광파 대학"],
];
export const SALEM = { year: 1692, executed: 20, hanged: 19 };
export const ZENGER = { year: 1735, lawyer: "앤드루 해밀턴" };
export const KNOWLES = 1747;

// ---------- 2.8 the period on one strip: a timeline and the population curve ----------
export const LINE = { run: 30, from: 1600, to: 1760 };
export const lineYear = c => yearOf(c, LINE.run, LINE.from, LINE.to);
// [from, to, name, row]: row 0 settlement, 1 conflict with Native peoples, 2 imperial wars, 3 empire and trade, 4 culture
export const SPANS = [
  [1607, 1607, "제임스타운", 0], [1620, 1620, "플리머스", 0], [1630, 1630, "매사추세츠 만", 0], [1634, 1634, "메릴랜드", 0], [1664, 1664, "뉴욕", 0],
  [1681, 1681, "펜실베이니아", 0], [1732, 1732, "조지아", 0],
  [1622, 1622, "1622년의 공격", 1], [1636, 1638, "피쿼트 전쟁", 1], [1675, 1676, "메타콤 전쟁", 1], [1676, 1676, "베이컨", 1], [1680, 1692, "푸에블로 반란", 1], [1715, 1717, "야마시 전쟁", 1],
  [1689, 1697, "윌리엄 왕 전쟁", 2], [1702, 1713, "앤 여왕 전쟁", 2], [1744, 1748, "조지 왕 전쟁", 2], [1754, 1760, "프렌치 인디언 전쟁", 2],
  [1651, 1651, "항해법", 3], [1660, 1663, "1660년, 1663년의 법", 3], [1686, 1689, "뉴잉글랜드 자치령", 3], [1721, 1754, "유익한 방치", 3], [1733, 1733, "당밀법", 3],
  [1692, 1692, "세일럼", 4], [1730, 1745, "대각성 운동", 4], [1735, 1735, "젠거", 4], [1739, 1739, "스토노", 4],
];
export const WARS = [["윌리엄 왕 전쟁", 1689, 1697, "아우크스부르크 동맹 전쟁"], ["앤 여왕 전쟁", 1702, 1713, "스페인 왕위 계승 전쟁; 위트레흐트 조약"], ["조지 왕 전쟁", 1744, 1748, "오스트리아 왕위 계승 전쟁; 1745년 루이스버그 점령, 1748년 반환"], ["프렌치 인디언 전쟁", 1754, 1763, "7년 전쟁(1756–1763)"]];
export const ALBANY = 1754;
