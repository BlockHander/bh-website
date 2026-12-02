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
const DUCAL = t => is(t, 'Poland', 'Russia', "리투아니아") && bx(t, 19.5, 22.9, 53.4, 55.4);   // Ducal (East) Prussia
const CLEVES = t => t.country === 'Germany' && bx(t, 6.0, 8.0, 51.1, 51.9);
const POMERANIA = t => t.country === 'Poland' && bx(t, 14.9, 17.8, 53.4, 54.85);   // Farther Pomerania, Brandenburg's from 1648
const STETTIN = t => is(t, 'Germany', 'Poland') && bx(t, 13.3, 14.95, 53.2, 54.0);    // Swedish until 1720
const SILESIA = t => t.country === 'Poland' && bx(t, 14.8, 18.9, 49.9, 51.85);
const SMOLENSK = t => t.country === 'Russia' && bx(t, 30.7, 34.6, 53.2, 55.9);
const INGRIA = t => t.country === 'Russia' && t.lon >= 23 && t.lon < 33.5 && t.lat > 58.7;   // Swedish 1617–1721
const TRANSCARPATHIA = t => t.country === 'Ukraine' && t.lon < 24.5 && t.lat < 48.6;   // Hungarian, not Polish
const PRUSSIA0 = t => BRANDENBURG(t) || DUCAL(t) || CLEVES(t);
const MUSCOVY = t => (t.country === 'Russia' && t.lon >= 23 && !SMOLENSK(t) && !INGRIA(t)) || (t.country === 'Ukraine' && t.lon >= 35.5 && t.lat >= 48);
const POLAND0 = t => (t.country === 'Poland' && t.lon >= 15 && !PRUSSIA0(t) && !POMERANIA(t) && !STETTIN(t) && !SILESIA(t)) || is(t, "리투아니아", 'Belarus')
  || (t.country === 'Ukraine' && t.lat >= 47.9 && t.lon < 35.5 && !TRANSCARPATHIA(t)) || (t.country === 'Latvia' && (t.lat < 56.85 || t.lon > 26.2)) || SMOLENSK(t);
export const REGIMES = [
  { key: 'spain', kind: 'abs', y: 1610, name: 'Spain', text: "에스파냐의 합스부르크 왕들, 펠리페 3세와 펠리페 4세", where: t => t.country === 'Spain' },
  { key: 'habsburg', kind: 'abs', y: 1620, name: "오스트리아 합스부르크", text: "백산 전투: 합스부르크가 보헤미아 신분 대표들을 꺾다", where: t => is(t, "오스트리아", "체코", "슬로베니아", "슬로바키아") || SILESIA(t) },
  { key: 'dutch', kind: 'con', y: 1648, name: "네덜란드 공화국", text: "에스파냐가 네덜란드 공화국을 승인하다 (뮌스터 조약)", where: t => t.country === 'Netherlands' },
  { key: 'poland', kind: 'noble', y: 1652, name: "폴란드-리투아니아", text: "최초의 자유 거부권: 귀족 의원 한 명이 세임을 해산시키다", where: POLAND0 },
  { key: 'prussia', kind: 'abs', y: 1653, name: "브란덴부르크-프로이센", text: "대선제후가 신분 의회로부터 상비군을 위한 세금을 얻어 내다", where: PRUSSIA0 },
  { key: 'denmark', kind: 'abs', y: 1660, name: "덴마크-노르웨이", text: "프레데리크 3세가 세습 절대 군주가 되다 (왕법, 1665)", where: t => is(t, "덴마크", "노르웨이") },
  { key: 'france', kind: 'abs', y: 1661, name: 'France', text: "루이 14세가 친정을 시작하다", where: t => t.country === 'France' },
  { key: 'sweden', kind: 'abs', y: 1680, to: 1719, name: "스웨덴", text: "릭스다그가 카를 11세의 절대 통치를 받아들이다", where: t => is(t, "스웨덴", 'Finland') },
  { key: 'russia', kind: 'abs', y: 1689, name: 'Russia', text: "표트르 1세가 권력을 잡다", where: MUSCOVY },
  { key: 'england', kind: 'con', y: 1689, name: "잉글랜드 (1707년부터 그레이트브리튼)", text: "권리 장전: 의회 아래의 왕권", where: t => t.country === 'United Kingdom' },
];
export const SWEDEN_LIBERTY = 1719;   // the Age of Liberty: the Riksdag rules Sweden after Charles XII's death (1718)
export const GOV = { y0: 1610, y1: 1720 };
export const govYear = span(GOV.y0, GOV.y1);
export const regimeAt = y => latest(REGIMES, y);
// 3.1: challenges to the crowns, each pin rising in its year. kind: elite nobles and estates against a monarch (red),
// region a minority or regional identity against the dominant one (blue), treaty (dark)
export const CHALLENGES = [
  { key: 'prague', y: 1618, kind: 'region', name: "프라하", lon: 14.42, lat: 50.09, text: "프라하 창밖 투척 사건: 보헤미아의 개신교 신분 대표들이 합스부르크에 맞서다" },
  { key: 'rochelle', y: 1628, kind: 'elite', name: "라로셸", lon: -1.15, lat: 46.16, text: "리슐리외가 위그노의 요새를 빼앗다" },
  { key: 'edinburgh', y: 1638, kind: 'region', name: "에든버러", lon: -3.19, lat: 55.95, text: "스코틀랜드 국민 계약이 찰스 1세의 교회에 맞서다" },
  { key: 'barcelona', y: 1640, kind: 'elite', name: "바르셀로나", lon: 2.17, lat: 41.39, text: "카탈루냐가 펠리페 4세에 맞서 일으킨 반란 (1640–1652)" },
  { key: 'lisbon', y: 1640, kind: 'region', name: "리스본", lon: -9.14, lat: 38.72, text: "포르투갈이 에스파냐 왕관에서 떨어져 나가다" },
  { key: 'dublin', y: 1641, kind: 'region', name: "더블린", lon: -6.26, lat: 53.35, text: "아일랜드 가톨릭교도의 봉기" },
  { key: 'paris', y: 1648, kind: 'elite', name: "파리", lon: 2.35, lat: 48.86, text: "프롱드의 난: 법관과 귀족이 섭정에 맞서 일어나다 (1648–1653)" },
  { key: 'munster', y: 1648, kind: 'treaty', name: "뮌스터", lon: 7.63, lat: 51.96, text: "베스트팔렌 조약; 네덜란드의 독립 승인" },
  { key: 'warsaw', y: 1652, kind: 'elite', name: "바르샤바", lon: 21.01, lat: 52.23, text: "폴란드 세임에서 처음 쓰인 자유 거부권" },
  { key: 'rennes', y: 1675, kind: 'region', name: "브르타뉴", lon: -2.8, lat: 48.1, text: "루이 14세의 세금에 맞선 브르타뉴의 인지 소요 반란" },
  { key: 'hungary', y: 1703, kind: 'elite', name: "헝가리", lon: 21.0, lat: 47.9, text: "헝가리 귀족들이 프란시스 2세 라코치의 지휘 아래 봉기하다 (1703–1711)" },
];
export const challengeAt = y => latest(CHALLENGES, y);
export const WESTPHALIA = { y: 1648, war: [1618, 1648] };
export const RICHELIEU = { from: 1624, to: 1642 };
export const FRONDE = [1648, 1653];
export const HUS = 1415;

// ---------- 3.2 crown and Parliament, 1603 → 1721. tilt: −1 the crown has the upper hand, +1 Parliament. A schematic
// of who held power, not a measurement ----------
export const ENG = [
  { y: 1603, tilt: -0.5, short: "제임스 1세", text: "스코틀랜드의 제임스 6세가 잉글랜드의 제임스 1세가 되어 왕권신수설을 내세우다" },
  { y: 1625, tilt: -0.5, short: "찰스 1세", text: "찰스 1세가 왕이 되다" },
  { y: 1628, tilt: -0.2, short: "권리 청원", text: "의회의 권리 청원: 의회의 동의 없이는 과세 없고, 이유 없이는 투옥 없다" },
  { y: 1629, tilt: -0.85, short: "친정 시대", text: "찰스 1세가 의회를 해산하고 11년 동안 의회 없이 통치하다" },
  { y: 1640, tilt: -0.2, short: "장기 의회", text: "스코틀랜드와의 전쟁으로 찰스가 의회를 소집하게 되다: 장기 의회" },
  { y: 1642, tilt: 0, short: "내전", text: "내전: 왕당파(기사당)와 의회파(원두당)의 대결" },
  { y: 1645, tilt: 0.4, short: "네이즈비", text: "의회의 신형군이 네이즈비에서 승리하다" },
  { y: 1649, tilt: 0.85, short: "찰스 처형", text: "찰스 1세가 재판을 받고 참수되다 (1월 30일); 잉글랜드가 공화국이 되다" },
  { y: 1653, tilt: 0.1, short: "호국경 정치", text: "올리버 크롬웰이 군대의 지지를 받아 호국경으로 통치하다" },
  { y: 1660, tilt: -0.3, short: "왕정복고", text: "왕정복고: 찰스 2세가 왕으로 돌아오다" },
  { y: 1679, tilt: -0.1, short: "인신 보호법", text: "인신 보호법: 법정에 세우지 않고는 투옥할 수 없다" },
  { y: 1685, tilt: -0.6, short: "제임스 2세", text: "가톨릭교도 제임스 2세가 왕이 되어 상비군을 두다" },
  { y: 1688, tilt: 0.3, short: "명예혁명", text: "명예혁명: 제임스 2세가 달아나고, 윌리엄 3세와 메리 2세가 통치자로 초빙되다" },
  { y: 1689, tilt: 0.7, short: "권리장전", text: "권리 장전: 의회 없이는 과세도, 법의 정지도, 평시 상비군도 안 된다" },
  { y: 1701, tilt: 0.8, short: "왕위 계승법", text: "왕위 계승법: 의회가 개신교 왕위 계승을 정하다" },
  { y: 1707, tilt: 0.8, short: "연방", text: "합동법이 잉글랜드와 스코틀랜드를 그레이트브리튼으로 합치다" },
  { y: 1721, tilt: 0.9, short: "월폴", text: "로버트 월폴이 정부를 이끌다: 최초의 총리" },
];
export const CROWN = { y0: 1603, y1: 1721, gone: [1649, 1660], cromwell: [1653, 1658], personal: [1629, 1640], war: [1642, 1651] };
export const crownYear = span(CROWN.y0, CROWN.y1);
export const engAt = y => latest(ENG, y);
export const tiltAt = y => { let v = ENG[0].tilt; for (let i = 1; i < ENG.length; i++) v += (ENG[i].tilt - ENG[i - 1].tilt) * smooth(ENG[i].y - 0.5, ENG[i].y + 1, y); return v; };
export const STUART = { leviathan: 1651, twoTreatises: 1689, toleration: 1689, testAct: 1673, boe: 1694 };

// ---------- 3.3 farming and the putting-out system ----------
// the Norfolk four-course rotation: each field turns to the next crop each year, so nothing lies fallow
export const ROTATION = [
  { key: 'wheat', name: 'wheat', role: "빵을 만들 곡식, 시장에 내다 팖" },
  { key: 'turnips', name: 'turnips', role: "겨울 사료: 가축이 겨울을 나게 하는 먹이, 그리고 그 거름" },
  { key: 'barley', name: 'barley', role: "맥주와 사료로 쓰는 곡식" },
  { key: 'clover', name: 'clover', role: "방목과 건초; 뿌리혹이 토양에 질소를 고정한다" },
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
export const SLAVE_FLAG = [["포르투갈과 브라질", 5848266], ["영국", 3259441], ['France', 1381404], ["에스파냐와 우루과이", 1061524], ["네덜란드", 554336], ["미국", 305326], ["덴마크와 발트해", 111040]];
export const LEGS = [
  { key: 'out', name: "유럽에서 아프리카로", cargo: "직물, 총, 철, 브랜디", pal: 'dark', pts: [[-3, 53.4], [-6, 48], [-12, 40], [-17, 28], [-18.5, 20], [-18, 14], [-14, 8], [-8, 4], [-1.2, 4.4], [2.1, 5.9]] },
  { key: 'middle', name: "중간 항로", cargo: "노예가 된 아프리카인", pal: 'red', pts: [[2.1, 5.9], [-5, 3], [-20, 5], [-40, 10], [-55, 13.5], [-65, 16.5], [-76.8, 17.6]] },
  { key: 'home', name: "아메리카에서 유럽으로", cargo: "설탕, 담배, 커피, 럼, 면화", pal: 'blue', pts: [[-76.8, 17.6], [-79.5, 23.5], [-78, 30], [-72, 36], [-55, 42], [-35, 47], [-15, 51], [-6, 51.8], [-3, 53.4]] },
];
export const BRAZIL_LEG = { key: 'south', name: "루안다에서 바이아로", cargo: "노예가 된 아프리카인", pts: [[13.2, -8.8], [5, -10], [-15, -13], [-30, -14], [-38.5, -13]] };
export const legAt = u => LEGS[Math.min(Math.floor(u * 3), 2)];
export const PLANTATIONS = t => is(t, "쿠바", "아이티", "도미니카 공화국", "자메이카", "푸에르토리코", "가이아나", "수리남") || (t.country === 'Brazil' && t.lat > -25 && t.lon > -50) || (t.country === 'USA' && ['VA', 'MD', 'NC', 'SC', 'GA'].includes(t.state));
export const POWERS = ['United Kingdom', 'France', 'Spain', "포르투갈", 'Netherlands'];
export const MERC = { navigation: 1651, colbert: [1665, 1683], eic: 1600, voc: 1602, frEic: 1664, asiento: 1713, coffeeLondon: 1652, calico: 1700 };

// ---------- 3.5 the Dutch Golden Age, 1595 → 1700 ----------
export const DUTCH = { utrecht: 1579, abjuration: 1581, voc: 1602, wic: 1621, wisselbank: 1609, truce: [1609, 1621], munster: 1648, rampjaar: 1672, mareLiberum: 1609, nightWatch: 1642, tulips: 1637, ethics: 1677, newAmsterdam: [1625, 1664], angloDutch: [[1652, 1654], [1665, 1667], [1672, 1674]], houtman: 1595 };
export const POSTS = [
  { key: 'ambon', y: 1605, name: "암본", lon: 128.18, lat: -3.7, text: "VOC의 첫 요새, 포르투갈로부터 빼앗음: 정향" },
  { key: 'batavia', y: 1619, name: "바타비아", lon: 106.83, lat: -6.13, text: "얀 피터르스존 쿤이 VOC의 아시아 본부를 세우다" },
  { key: 'zeelandia', y: 1624, name: "질란디아 요새", lon: 120.16, lat: 23.0, text: "타이완에 있던 네덜란드 기지 (1662년에 잃음)" },
  { key: 'dejima', y: 1641, name: "데지마", lon: 129.87, lat: 32.74, text: "일본과 무역할 수 있었던 유일한 유럽인" },
  { key: 'malacca', y: 1641, name: "말라카", lon: 102.25, lat: 2.19, text: "포르투갈로부터 빼앗음: 중국으로 가는 해협" },
  { key: 'cape', y: 1652, name: "케이프타운", lon: 18.42, lat: -33.92, text: "얀 판 리베이크의 보급 기지, 선단에 물자를 대기 위한 곳" },
  { key: 'colombo', y: 1656, name: "콜롬보", lon: 79.86, lat: 6.93, text: "포르투갈로부터 빼앗음: 실론의 계피" },
];
export const NL_ROUTES = [
  { key: 'baltic', y: 1595, name: "발트해 무역", short: "단치히의 곡물과 목재", pal: 'blue', pts: [[4.9, 52.4], [5.5, 53.6], [8.2, 56.5], [10.6, 57.9], [12.0, 56.6], [12.7, 55.6], [14.5, 55.0], [18.65, 54.4]] },
  { key: 'cape', y: 1595, name: "암스테르담에서 희망봉으로", short: "희망봉으로 가는 길", pal: 'red', pts: [[4.9, 52.4], [3, 51.6], [-1, 50.2], [-6, 48.5], [-12, 40], [-17, 28], [-19.5, 18], [-19, 8], [-12, 0], [0, -15], [10, -28], [18.4, -34]] },
  { key: 'east', y: 1611, name: "바타비아로 가는 브라우어 항로", short: "편서풍을 타고 동쪽으로", pal: 'red', pts: [[18.4, -34], [35, -35.3], [60, -35.5], [85, -35], [104, -28], [108, -15], [106.8, -6.1]] },
  { key: 'japan', y: 1641, name: "바타비아에서 데지마로", short: "일본으로", pal: 'red', pts: [[106.8, -6.1], [108, 2], [112, 9], [117, 17], [123, 25], [129.87, 32.74]] },
  { key: 'ceylon', y: 1656, name: "바타비아에서 말라카와 실론으로", short: "실론으로", pal: 'red', pts: [[106.8, -6.1], [104, 1], [102.3, 2.2], [97, 5.5], [88, 6], [79.9, 6.9]] },
];
export const NL = { y0: 1595, y1: 1700 };
export const nlYear = span(NL.y0, NL.y1);
export const routeU = (r, y) => smooth(r.y - 1, r.y + 1.5, y);
export const nlAt = y => latest([...POSTS, { y: DUTCH.voc, name: "암스테르담", text: "네덜란드 동인도 회사(VOC)가 특허장을 받다" }, { y: DUTCH.munster, name: "뮌스터", text: "에스파냐가 네덜란드 공화국을 승인하다" }].sort((a, b) => a.y - b.y), y);

// ---------- 3.6 Louis XIV's wars and the balance of power, 1648 → 1715 ----------
// France's gains, each French tile in its box taken in the treaty's year; the rest of today's France came later
export const GAINS = [
  { key: 'roussillon', y: 1659, name: "루시용", treaty: "피레네 조약", box: [1.6, 3.3, 42.2, 42.95] },
  { key: 'artois', y: 1659, name: "아르투아", treaty: "피레네 조약", box: [1.5, 2.3, 50.2, 50.9] },
  { key: 'flanders', y: 1668, name: "릴과 프랑스령 플랑드르", treaty: "엑스라샤펠 조약", box: [2.3, 4.4, 50.2, 51.2] },
  { key: 'hainaut', y: 1678, name: "캉브레와 발랑시엔", treaty: "네이메헌 조약", box: [2.45, 4.4, 49.85, 50.2] },
  { key: 'comte', y: 1678, name: "프랑슈콩테", treaty: "네이메헌 조약", box: [5.2, 7.1, 46.25, 48.0] },
];
export const LATER = [   // French only after Louis XIV
  { name: "로렌", y: 1766, box: [5.0, 7.0, 48.1, 49.6] }, { name: "코르시카", y: 1768, box: [8.3, 9.8, 41.2, 43.2] },
  { name: "사부아", y: 1860, box: [5.8, 7.8, 45.05, 46.45] }, { name: "니스", y: 1860, box: [6.85, 7.8, 43.6, 44.4] },
];
const inBox = (t, b) => bx(t, ...b);
export const gainOf = t => t.country === 'France' ? GAINS.find(g => inBox(t, g.box)) || null : null;
export const laterOf = t => t.country === 'France' ? LATER.find(g => inBox(t, g.box)) || null : null;
// the wars, and who stood against France (blue) and with it (dark)
export const WARS = [
  { key: 'devolution', a: 1667, b: 1668, name: "상속 전쟁", treaty: "엑스라샤펠, 1668", foes: ['Spain', "벨기에"], allies: [] },
  { key: 'dutchwar', a: 1672, b: 1678, name: "네덜란드 전쟁", treaty: "네이메헌, 1678", foes: ['Netherlands', 'Spain', "벨기에", "오스트리아", "체코"], allies: [] },
  { key: 'nineyears', a: 1688, b: 1697, name: "9년 전쟁", treaty: "라이스바이크, 1697", foes: ['Netherlands', 'United Kingdom', 'Spain', "벨기에", "오스트리아", "체코"], allies: [] },
  { key: 'succession', a: 1701, b: 1714, name: "에스파냐 왕위 계승 전쟁", treaty: "위트레흐트, 1713, 라슈타트, 1714", foes: ['Netherlands', 'United Kingdom', "오스트리아", "체코", "포르투갈"], allies: ['Spain'] },
];
export const STRASBOURG = { y: 1681, lon: 7.75, lat: 48.58 };
export const VIENNA = { y: 1683, day: "9월 12일", lon: 16.37, lat: 48.21, karlowitz: 1699 };
export const UTRECHT = { y: 1713, rastatt: 1714 };
export const LOUIS = { born: 1638, king: 1643, personal: 1661, court: 1682, nantes: 1685, died: 1715, colbert: [1665, 1683] };
export const BAL = { y0: 1648, y1: 1715 };
export const balYear = span(BAL.y0, BAL.y1);
export const warAt = y => WARS.find(w => y >= w.a && y < w.b + 1) || null;
export const warOn = (w, y) => smooth(w.a, w.a + 0.6, y) * (1 - smooth(w.b + 0.4, w.b + 1, y));
const BAL_EVENTS = [...GAINS.map(g => ({ y: g.y, text: `${g.treaty}: ${g.name}이(가) 프랑스로` })), { y: STRASBOURG.y, text: "프랑스가 스트라스부르를 차지하다" },
  { y: VIENNA.y, text: "오스만 군이 빈에서 패하다" }, { y: 1697, text: "라이스바이크 조약: 프랑스가 스트라스부르를 지키다" }, { y: UTRECHT.y, text: "위트레흐트 조약: 펠리페 5세가 에스파냐를 지키되, 프랑스와 결코 합치지 않기로 하다" }].sort((a, b) => a.y - b.y);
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
export const EAST_BASE = t => PRUSSIA0(t) ? 'prussia' : MUSCOVY(t) ? 'russia' : (is(t, "오스트리아", "체코", "슬로베니아", "슬로바키아") || SILESIA(t)) ? 'austria' : POLAND0(t) ? 'poland' : null;
// each step hands the tiles it holds to `to`; a partition (from: 'poland') takes only what Poland still holds
export const STEPS = [
  { y: 1648, to: 'prussia', text: "베스트팔렌 조약: 서포메른이 브란덴부르크로", where: POMERANIA },
  { y: 1667, to: 'russia', text: "안드루소보 휴전: 스몰렌스크, 키이우, 드니프로강 동쪽 우크라이나가 러시아로", where: t => SMOLENSK(t) || (t.country === 'Ukraine' && t.lon >= 30.4 && t.lon < 35.5 && t.lat >= 48) },
  { y: 1699, to: 'austria', text: "카를로비츠 조약: 오스만 제국이 헝가리와 트란실바니아를 내놓다", where: t => is(t, "헝가리", "크로아티아") || (t.country === 'Romania' && t.lat > 45.6 && t.lon < 26.5) },
  { y: 1720, to: 'prussia', text: "스톡홀름 조약: 슈테틴과 스웨덴령 포메른 남부가 프로이센으로", where: STETTIN },
  { y: 1721, to: 'russia', text: "니스타드 조약: 에스토니아, 리보니아, 잉그리아, 카렐리야 일부가 러시아로", where: t => t.country === 'Estonia' || (t.country === 'Latvia' && t.lat >= 56.85 && t.lon <= 26.2) || INGRIA(t) || (t.country === 'Finland' && t.lon > 27.3 && t.lat < 61.8) },
  { y: 1742, to: 'prussia', text: "베를린 조약: 프리드리히 2세가 실레시아를 지키다", where: SILESIA },
  { y: 1772, to: 'prussia', from: 'poland', text: "제1차 분할: 서프로이센이 프로이센으로", where: t => bx(t, 15.0, 19.7, 52.75, 54.95) },
  { y: 1772, to: 'russia', from: 'poland', text: "제1차 분할: 벨라루스 동부와 라트갈레가 러시아로", where: t => (t.country === 'Belarus' && t.lon >= 28) || (t.country === 'Latvia' && t.lon > 26.2) },
  { y: 1772, to: 'austria', from: 'poland', text: "제1차 분할: 갈리치아가 오스트리아로", where: t => (t.country === 'Poland' && bx(t, 19.0, 24.3, 49.0, 50.45)) || (t.country === 'Ukraine' && bx(t, 22.0, 26.3, 48.3, 50.6)) },
  { y: 1783, to: 'russia', text: "러시아가 흑해 연안과 크림반도를 차지하다 (1774–1792)", where: t => t.country === 'Ukraine' && t.lat < 47.9 },
  { y: 1793, to: 'prussia', from: 'poland', text: "제2차 분할: 단치히, 토룬, 대폴란드가 프로이센으로", where: t => t.country === 'Poland' && bx(t, 15.0, 20.1, 50.8, 52.75) },
  { y: 1793, to: 'russia', from: 'poland', text: "제2차 분할: 벨라루스 중부와 우안 우크라이나가 러시아로", where: t => (t.country === 'Belarus' && t.lon >= 25.6) || (t.country === 'Ukraine' && t.lon >= 26.2) },
  { y: 1795, to: 'prussia', from: 'poland', text: "제3차 분할: 바르샤바가 프로이센으로", where: t => t.country === 'Poland' && bx(t, 19.7, 23.9, 52.3, 54.5) },
  { y: 1795, to: 'austria', from: 'poland', text: "제3차 분할: 크라쿠프와 루블린이 오스트리아로", where: t => t.country === 'Poland' && bx(t, 19.0, 24.3, 49.0, 52.3) },
  { y: 1795, to: 'russia', from: 'poland', text: "제3차 분할: 리투아니아, 쿠를란트와 나머지가 러시아로; 폴란드가 사라지다", where: () => true },
];
// a tile's owners through time: [[year, owner], …], the first from the base
export function history(t) {
  const h = [[-Infinity, EAST_BASE(t)]];
  for (const s of STEPS) { const now = h[h.length - 1][1]; if (s.where(t) && (!s.from || now === s.from) && now !== s.to) h.push([s.y, s.to]); }
  return h;
}
export const POWERS3 = { prussia: { name: "프로이센", pal: 'red' }, russia: { name: 'Russia', pal: 'blue' }, austria: { name: "오스트리아", pal: 'dark' }, poland: { name: "폴란드-리투아니아", pal: 'paper' } };
export const PARTITIONS = [1772, 1793, 1795];
export const EAST = { y0: 1640, y1: 1795 };
export const eastYear = span(EAST.y0, EAST.y1);
const EAST_EVENTS = [{ y: 1640, text: "대선제후 프리드리히 빌헬름이 브란덴부르크-프로이센을 다스리다" }, { y: PETER.tsar, text: "표트르 1세가 차르가 되다" },
  { y: HOHENZOLLERN.kingdom, text: "프리드리히 1세가 프로이센의 왕으로 즉위하다" }, { y: PETER.stPete, text: "표트르가 상트페테르부르크를 세우다" }, { y: PETER.poltava, text: "표트르가 폴타바에서 스웨덴의 카를 12세를 물리치다" },
  { y: 1740, text: "프리드리히 2세가 실레시아를 침공하다; 마리아 테레지아의 왕위 계승 전쟁" }, { y: CATHERINE.from, text: "예카테리나 2세(대제)가 여제가 되다" },
  ...STEPS.filter((s, i) => STEPS.findIndex(q => q.y === s.y) === i).map(s => ({ y: s.y, text: s.y === 1772 ? "제1차 폴란드 분할" : s.y === 1793 ? "제2차 폴란드 분할" : s.y === 1795 ? "제3차 분할: 폴란드가 사라지다" : s.text }))].sort((a, b) => a.y - b.y);
export const eastAt = y => latest(EAST_EVENTS, y);
export const EAST_PINS = [
  { key: 'stpete', y: PETER.stPete, name: "상트페테르부르크", lon: 30.32, lat: 59.94, pal: 'blue' },
  { key: 'poltava', y: PETER.poltava, name: "폴타바", lon: 34.55, lat: 49.59, pal: 'blue' },
  { key: 'konigsberg', y: HOHENZOLLERN.kingdom, name: "쾨니히스베르크", lon: 20.51, lat: 54.71, pal: 'red' },
];
