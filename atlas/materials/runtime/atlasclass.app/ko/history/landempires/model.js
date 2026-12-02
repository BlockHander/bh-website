// Land-based empires, c. 1450–1750: every date, number and name the pages, plates, readouts and questions use, and the
// clock of each scene. Pure functions; every loop closes on its scene's run. Dates: Britannica and the standard
// textbook chronology; areas: Taagepera's estimates as tabulated in Wikipedia's "List of largest empires"; Russia's
// population: Wikipedia, "Tsardom of Russia". The territories are schematic: regions of rule by modern country and a
// few lines of latitude and longitude, each spreading from a seed between two dates. Where historians differ the pages say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));

export const PERIOD = { from: 1450, to: 1750, examShare: '12–15%' };

// ---------- the five empires (pow keys) and their rulers ----------
export const EMP = {
  ot: { name: "오스만", full: "오스만 제국", capital: "이스탄불", faith: "수니파 이슬람", pal: 'red' },
  sa: { name: "사파비", full: "사파비 제국", capital: "타브리즈, 이어 카즈빈, 이어 이스파한", faith: "시아파(12이맘파) 이슬람", pal: 'red' },
  mu: { name: "무굴", full: "무굴 제국", capital: "아그라, 파테푸르 시크리, 라호르, 델리", faith: "수니파 이슬람 (힌두교도가 다수)", pal: 'red' },
  qi: { name: "청", full: "청 제국", capital: "베이징", faith: "유교 국가, 만주족 지배자, 티베트 불교 후원자", pal: 'blue' },
  ru: { name: "러시아", full: "러시아 (모스크바 대공국, 이어 러시아 제국)", capital: "모스크바, 이어 상트페테르부르크", faith: "정교회 기독교", pal: 'dark' },
};
export const RULERS = {
  mehmed: { name: "메흐메트 2세", r: [1451, 1481], emp: 'ot' }, selim: { name: "셀림 1세", r: [1512, 1520], emp: 'ot' }, suleyman: { name: "술레이만 1세", r: [1520, 1566], emp: 'ot' },
  ismail: { name: "이스마일 1세", r: [1501, 1524], emp: 'sa' }, abbas: { name: "아바스 1세", r: [1588, 1629], emp: 'sa' },
  babur: { name: "바부르", r: [1526, 1530], emp: 'mu' }, akbar: { name: "악바르", r: [1556, 1605], emp: 'mu' }, shahjahan: { name: "샤 자한", r: [1628, 1658], emp: 'mu' }, aurangzeb: { name: "아우랑제브", r: [1658, 1707], emp: 'mu' },
  kangxi: { name: "강희제", r: [1661, 1722], emp: 'qi' }, qianlong: { name: "건륭제", r: [1735, 1796], emp: 'qi' },
  ivan3: { name: "이반 3세", r: [1462, 1505], emp: 'ru' }, ivan4: { name: "이반 4세", r: [1533, 1584], emp: 'ru' }, peter: { name: "표트르 1세", r: [1682, 1725], emp: 'ru' },
};
export const reign = k => `${RULERS[k].r[0]}–${RULERS[k].r[1]}`;

// ---------- the period's events (pow: who acted) ----------
export const EVENTS = [
  { y: 1453, pow: 'ot', short: "콘스탄티노폴리스", text: "메흐메트 2세의 대포 앞에 콘스탄티노플 함락" },
  { y: 1480, pow: 'ru', short: "우그라", text: "이반 3세, 킵차크 칸국에 대한 조공 중단" },
  { y: 1501, pow: 'sa', short: "이스마일", text: "타브리즈의 샤 이스마일 1세, 이란을 시아파로 만들다" },
  { y: 1514, pow: 'ot', short: "찰디란", text: "오스만의 총포가 찰디란에서 사파비를 격파" },
  { y: 1517, pow: 'ot', short: "카이로", text: "오스만, 맘루크 이집트 정복" },
  { y: 1526, pow: 'mu', short: "파니파트", text: "바부르는 파니파트에서, 오스만은 모하치에서 승리" },
  { y: 1529, pow: 'ot', short: "빈", text: "쉴레이만의 빈 포위 실패" },
  { y: 1547, pow: 'ru', short: 'tsar', text: "이반 4세, 차르로 즉위" },
  { y: 1552, pow: 'ru', short: "카잔", text: "이반 4세, 카잔 점령 (아스트라한, 1556)" },
  { y: 1556, pow: 'mu', short: "악바르", text: "악바르, 무굴 황제로 즉위" },
  { y: 1582, pow: 'ru', short: "시비르", text: "예르마크의 코사크, 시비르 점령" },
  { y: 1598, pow: 'sa', short: "이스파한", text: "아바스 1세, 이스파한을 수도로 삼다" },
  { y: 1616, pow: 'qi', short: "후금", text: "누르하치, 만주족의 후금을 세우다" },
  { y: 1639, pow: 'ru', short: "태평양", text: "코사크, 태평양에 이르다" },
  { y: 1644, pow: 'qi', short: "베이징", text: "만주족, 베이징 점령: 청" },
  { y: 1654, pow: 'ru', short: "페레야슬라우", text: "우크라이나의 코사크, 차르를 받아들이다" },
  { y: 1683, pow: 'qi', short: "타이완", text: "청, 타이완 점령; 오스만, 빈에서 실패" },
  { y: 1689, pow: 'ru', short: "네르친스크", text: "네르친스크 조약: 러시아와 청의 국경" },
  { y: 1699, pow: 'ot', short: "카를로비츠", text: "카를로비츠 조약: 오스만, 헝가리를 넘겨주다" },
  { y: 1707, pow: 'mu', short: "아우랑제브", text: "아우랑제브 사망; 무굴 제국 쇠퇴" },
  { y: 1721, pow: 'ru', short: 'empire', text: "표트르 1세, 러시아 제국 선포" },
  { y: 1722, pow: 'sa', short: "아프간", text: "아프간 반란군, 이스파한 점령" },
  { y: 1736, pow: 'sa', short: "나디르", text: "나디르 샤, 사파비 왕조를 끝내다" },
  { y: 1739, pow: 'mu', short: "카르날", text: "나디르 샤, 델리 약탈" },
];
export const ev = s => EVENTS.find(e => e.short === s).y;
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };

// ---------- the regions each empire ruled (where: on a hex tile { country, lon, lat }). end: the years it was lost ----------
const is = (...cs) => t => cs.includes(t.country);
const IN = (t, lo0, lo1, la0, la1) => t.lon >= lo0 && t.lon < lo1 && t.lat >= la0 && t.lat < la1;
export const RULE = [
  // Ottoman
  { pow: 'ot', name: "콘스탄티노폴리스", d0: 1453, d1: 1453.5, seed: [28.98, 41.01], near: 0.8 },
  { pow: 'ot', name: "아나톨리아 서부와 트라키아", d0: 1400, d1: 1400, seed: [29, 40], where: t => t.country === 'Turkey' && t.lon < 32.5 },
  { pow: 'ot', name: "불가리아, 마케도니아, 그리스", d0: 1400, d1: 1400, seed: [25, 42], where: is("불가리아", "마케도니아", "그리스") },
  { pow: 'ot', name: "세르비아, 보스니아, 몬테네그로", d0: 1455, d1: 1499, seed: [20.9, 44.66], where: is("세르비아", "코소보", "보스니아 헤르체고비나", "몬테네그로") },
  { pow: 'ot', name: "아나톨리아 중부", d0: 1461, d1: 1474, seed: [32.5, 37.9], where: t => t.country === 'Turkey' && t.lon < 38 },
  { pow: 'ot', name: "알바니아", d0: 1468, d1: 1479, seed: [19.8, 41.3], where: is("알바니아") },
  { pow: 'ot', name: "크림 (속국인 칸국)", d0: 1475, d1: 1476, seed: [35.38, 45.03], where: t => t.country === 'Ukraine' && t.lat < 46.3 && t.lon > 32.5 },
  { pow: 'ot', name: "왈라키아와 몰다비아 (속국)", d0: 1476, d1: 1541, seed: [26.1, 44.4], where: is("루마니아", "몰도바") },
  { pow: 'ot', name: "아나톨리아 동부", d0: 1514, d1: 1516, seed: [38, 38.5], where: is('Turkey') },
  { pow: 'ot', name: "시리아와 팔레스타인", d0: 1516, d1: 1517, seed: [37.16, 36.2], where: is("시리아", "레바논", "이스라엘", "팔레스타인", "요르단") },
  { pow: 'ot', name: "이집트", d0: 1517, d1: 1517.6, seed: [31.24, 30.04], where: is("이집트") },
  { pow: 'ot', name: "히자즈 (메카와 메디나)", d0: 1517, d1: 1518, seed: [39.8, 21.4], where: t => t.country === 'Saudi Arabia' && t.lon < 41 && t.lat > 19 && t.lat < 29 },
  { pow: 'ot', name: "알제", d0: 1516, d1: 1529, seed: [3.06, 36.75], where: t => t.country === 'Algeria' && t.lat > 34.5 },
  { pow: 'ot', name: 'Hungary', d0: 1526, d1: 1541, e0: 1686, e1: 1699, seed: [18.68, 45.99], where: t => t.country === 'Hungary' && !(t.lat > 47.6 && t.lon < 19.5) },
  { pow: 'ot', name: "이라크", d0: 1534, d1: 1546, seed: [44.37, 33.31], where: is("이라크") },
  { pow: 'ot', name: 'Yemen', d0: 1538, d1: 1547, e0: 1630, e1: 1636, seed: [45.03, 12.8], where: t => t.country === 'Yemen' && t.lon < 46 },
  { pow: 'ot', name: "트리폴리", d0: 1551, d1: 1556, seed: [13.19, 32.89], where: t => t.country === 'Libya' && t.lat > 30 },
  { pow: 'ot', name: "키프로스", d0: 1570, d1: 1571, seed: [33.36, 35.18], where: is("키프로스", "북키프로스") },
  { pow: 'ot', name: "튀니스", d0: 1574, d1: 1575, seed: [10.18, 36.8], where: is("튀니지") },
  // Safavid
  { pow: 'sa', name: 'Iran', d0: 1501, d1: 1510, e0: 1722, e1: 1736, seed: [46.29, 38.08], where: is('Iran', "아제르바이잔", "아르메니아") },
  { pow: 'sa', name: "이라크", d0: 1508, d1: 1509, e0: 1534, e1: 1535, seed: [44.37, 33.31], where: is("이라크") },
  { pow: 'sa', name: "헤라트", d0: 1510, d1: 1511, e0: 1717, e1: 1722, seed: [62.2, 34.35], where: t => t.country === 'Afghanistan' && t.lon < 64.5 },
  // Mughal
  { pow: 'mu', name: "카불", d0: 1504, d1: 1505, e0: 1738, e1: 1740, seed: [69.17, 34.53], where: t => t.country === 'Afghanistan' && t.lon > 67.5 && t.lat > 33.3 },
  { pow: 'mu', name: "구자라트", d0: 1572, d1: 1573, e0: 1730, e1: 1750, seed: [72.58, 23.02], where: t => t.country === 'India' && t.lon < 73.8 && t.lat >= 20 && t.lat < 24.2 },
  { pow: 'mu', name: "카슈미르", d0: 1586, d1: 1587, seed: [74.8, 34.08], where: t => ['India', 'Pakistan', "시아첸 빙하"].includes(t.country) && t.lat >= 33 && t.lon < 76.5 },
  { pow: 'mu', name: "펀자브, 델리, 아그라", d0: 1526, d1: 1530, seed: [76.97, 29.39], where: t => (t.country === 'India' && IN(t, 70.5, 80.5, 26, 33)) || (t.country === 'Pakistan' && t.lon >= 69.5 && t.lat >= 28.5 && t.lat < 33) },
  { pow: 'mu', name: "라지푸타나와 말와", d0: 1558, d1: 1570, e0: 1730, e1: 1750, seed: [74.64, 26.45], where: t => t.country === 'India' && IN(t, 68, 80.5, 22, 26) },
  { pow: 'mu', name: "벵골과 비하르", d0: 1574, d1: 1576, e0: 1717, e1: 1740, seed: [85.1, 25.6], where: t => t.country === 'Bangladesh' || (t.country === 'India' && t.lon >= 80.5 && t.lon < 92 && t.lat >= 21.5 && !(t.lat > 26.2 && t.lon > 89.6)) },
  { pow: 'mu', name: "신드", d0: 1591, d1: 1592, e0: 1739, e1: 1745, seed: [67.9, 24.75], where: t => t.country === 'Pakistan' && t.lat < 28.5 && t.lon >= 66.5 },
  { pow: 'mu', name: "오리사", d0: 1590, d1: 1592, e0: 1741, e1: 1750, seed: [85.8, 20.3], where: t => t.country === 'India' && IN(t, 81, 88, 17.5, 21.5) },
  { pow: 'mu', name: "칸데시와 베라르", d0: 1595, d1: 1601, e0: 1724, e1: 1740, seed: [76.23, 21.31], where: t => t.country === 'India' && t.lat >= 19 && t.lat < 22 && t.lon < 81 },
  { pow: 'mu', name: "아흐마드나가르", d0: 1633, d1: 1636, e0: 1724, e1: 1740, seed: [74.74, 19.09], where: t => t.country === 'India' && t.lat >= 17.5 && t.lat < 19 && t.lon < 81 },
  { pow: 'mu', name: "비자푸르와 골콘다", d0: 1686, d1: 1687, e0: 1724, e1: 1740, seed: [75.71, 16.83], where: t => t.country === 'India' && t.lat >= 14 && t.lat < 17.5 },
  { pow: 'mu', name: "카르나틱", d0: 1690, d1: 1700, e0: 1724, e1: 1740, seed: [79.4, 12.25], where: t => t.country === 'India' && t.lat >= 10.5 && t.lat < 14 },
  // Qing
  { pow: 'qi', name: "만주", d0: 1616, d1: 1640, seed: [124.83, 41.7], where: t => (t.country === 'China' && t.lon >= 119 && t.lat >= 40.5) || (t.country === 'Russia' && t.lon >= 121 && t.lat < 54) },
  { pow: 'qi', name: "내몽골", d0: 1632, d1: 1636, seed: [111.7, 40.8], where: t => t.country === 'China' && t.lat >= 40.5 && t.lon >= 106 },
  { pow: 'qi', name: "중국 본토 (명의 영토)", d0: 1644, d1: 1662, seed: [116.4, 39.9], where: t => t.country === 'China' && t.lat < 40.5 && (t.lon >= 103 || (t.lon >= 98 && t.lat >= 36) || (t.lon >= 97.5 && t.lat < 29)) },
  { pow: 'qi', name: "타이완", d0: 1683, d1: 1684, seed: [120.2, 23], where: is("타이완") },
  { pow: 'qi', name: "몽골 (할하)", d0: 1688, d1: 1697, seed: [113, 46.5], where: is("몽골") },
  { pow: 'qi', name: "티베트 (보호국)", d0: 1720, d1: 1721, seed: [91.1, 29.65], where: t => t.country === 'China' && t.lat < 32 && t.lon >= 78 && t.lon < 103 },
  { pow: 'qi', name: "칭하이", d0: 1723, d1: 1724, seed: [101.78, 36.62], where: t => t.country === 'China' && t.lat < 39 && t.lon >= 89 && t.lon < 103 },
  // Russia (Kaliningrad, Prussian then, is left out)
  { pow: 'ru', name: "모스크바 대공국", d0: 1400, d1: 1400, seed: [37.62, 55.75], where: t => t.country === 'Russia' && IN(t, 33, 44, 53.5, 57.5) },
  { pow: 'ru', name: "이반 3세의 영토 확장: 노브고로드, 트베리, 북부", d0: 1462, d1: 1505, seed: [37.62, 55.75], where: t => t.country === 'Russia' && t.lon >= 27 && t.lon < 50 && t.lat >= 52 },
  { pow: 'ru', name: "남쪽 변경", d0: 1503, d1: 1600, seed: [37.62, 55.75], where: t => t.country === 'Russia' && t.lon >= 27 && t.lon < 44 && t.lat >= 50 },
  { pow: 'ru', name: "카잔과 아스트라한", d0: 1552, d1: 1557, seed: [49.1, 55.8], where: t => t.country === 'Russia' && t.lon >= 44 && t.lon < 56 && t.lat >= 45 },
  { pow: 'ru', name: "시베리아 서부", d0: 1582, d1: 1600, seed: [68.25, 58.2], where: t => t.country === 'Russia' && t.lon >= 56 && t.lon < 75 && t.lat >= 55 },
  { pow: 'ru', name: "시베리아 중부", d0: 1604, d1: 1630, seed: [84.95, 56.5], where: t => t.country === 'Russia' && t.lon >= 75 && t.lon < 100 && t.lat >= 52 },
  { pow: 'ru', name: "시베리아 동부, 태평양까지", d0: 1632, d1: 1649, seed: [129.7, 62], where: t => t.country === 'Russia' && t.lon >= 110 && t.lat >= 54 },
  { pow: 'ru', name: "바이칼호", d0: 1640, d1: 1666, seed: [104.3, 52.3], where: t => t.country === 'Russia' && t.lon >= 100 && t.lon < 121 && t.lat >= 49 },
  { pow: 'ru', name: "우크라이나 좌안", d0: 1654, d1: 1667, seed: [31.45, 50.07], where: t => t.country === 'Ukraine' && t.lon >= 31 && t.lat >= 48.5 },
  { pow: 'ru', name: "에스토니아와 리보니아", d0: 1710, d1: 1721, seed: [24.75, 59.44], where: t => t.country === 'Estonia' || (t.country === 'Latvia' && t.lon >= 24.5) },
  { pow: 'ru', name: "시베리아 남부의 스텝 요새", d0: 1716, d1: 1730, seed: [73.37, 54.98], where: t => t.country === 'Russia' && t.lon >= 56 && t.lon < 100 && t.lat < 55 },
];
// lifts, so neighbouring empires of one colour still part at an inked step
export const LIFT = { ot: 0.16, sa: 0.3, mu: 0.22, qi: 0.18, ru: 0.12 };

// ---------- the cover: the five empires, year by year ----------
export const EMPS = { run: 36 };
export const coverYear = c => PERIOD.from + (PERIOD.to - PERIOD.from) * arc(frac(c / EMPS.run));
// capitals, rising in the year they became one (Moscow throughout)
export const CAPITALS = [
  { name: "모스크바", y: 1400, lon: 37.62, lat: 55.75, pow: 'ru' },
  { name: "이스탄불", y: 1453, lon: 28.98, lat: 41.01, pow: 'ot' },
  { name: "타브리즈", y: 1501, lon: 46.29, lat: 38.08, end: 1598, pow: 'sa' },
  { name: "이스파한", y: 1598, lon: 51.67, lat: 32.65, end: 1736, pow: 'sa' },
  { name: "아그라", y: 1526, lon: 78.01, lat: 27.18, pow: 'mu' },
  { name: "베이징", y: 1644, lon: 116.4, lat: 39.9, pow: 'qi' },
  { name: "상트페테르부르크", y: 1712, lon: 30.32, lat: 59.94, pow: 'ru' },   // founded 1703; the capital from 1712
];
// the empires standing in a year (an empire stands from its first region's date until its last region is lost)
export const rulingNow = y => Object.keys(EMP).filter(k => RULE.some(r => r.pow === k && r.d0 <= y && (r.e1 === undefined || y < r.e1)));

// ---------- 3.1 the gunpowder battles on the map of the Islamic world ----------
export const GUNS = { run: 36, recoil: 4 };   // a cannon fires every run / 9 s: 4 s
export const gunYear = c => PERIOD.from + (PERIOD.to - PERIOD.from) * arc(frac(c / GUNS.run));
// win: the side that won (pow, or 'na' for Nader Shah); lose: whom it beat
export const BATTLES = [
  { key: 'const', y: 1453, name: "콘스탄티노폴리스", lon: 28.98, lat: 41.01, win: 'ot', lose: "비잔티움 제국", note: "우르반의 거포를 비롯한 오스만의 대포가 약 7주간의 포위 끝에 육지 성벽을 무너뜨린다" },
  { key: 'chaldiran', y: 1514, name: "찰디란", lon: 44.0, lat: 39.1, win: 'ot', lose: "사파비 왕조", note: "오스만의 야전포와 예니체리의 머스킷이 사파비 기병을 무너뜨린다" },
  { key: 'marj', y: 1516, name: "마르지 다비크", lon: 37.3, lat: 36.5, win: 'ot', lose: "맘루크", note: "오스만의 화력이 맘루크 술탄을 꺾고, 이듬해 이집트가 함락된다" },
  { key: 'mohacs', y: 1526, name: "모하치", lon: 18.68, lat: 45.99, win: 'ot', lose: 'Hungary', note: "쉴레이만의 군대가 헝가리군을 궤멸시키고 국왕 러요시 2세가 전사한다" },
  { key: 'panipat', y: 1526, name: "파니파트", lon: 76.97, lat: 29.39, win: 'mu', lose: "이브라힘 로디, 델리의 술탄", note: "바부르의 야전포와 화승총병이 수레 방벽 뒤에서 전투 코끼리를 거느린 훨씬 큰 군대를 물리친다" },
  { key: 'vienna', y: 1529, name: "빈", lon: 16.37, lat: 48.21, win: null, lose: "오스만 제국", note: "오스만의 포위는 실패하고, 1683년의 두 번째 포위도 그러하다: 오스만 유럽의 한계" },
  { key: 'karnal', y: 1739, name: "카르날", lon: 76.98, lat: 29.69, win: 'na', lose: "무굴 제국", note: "이란의 나디르 샤가 무굴군을 격파하고 델리를 약탈한다" },
];
export const battleAt = y => { let b = null; for (const v of BATTLES) if (v.y <= y + 1e-6) b = v; return b; };

// ---------- 3.2 administration ----------
export const ADMIN = { run: 24, boys: 6, sacks: 3 };   // six boys walk each run; a harvest is split three times a run
export const DEVSHIRME = { firstRecord: 1438, ages: [8, 20], muslimsAdmitted: 1594, endedBy: 1648 };   // levies every few years; Muslims allowed into the corps 1594; Christian levies had lapsed by about the 1640s
export const STATE_SHARE = 1 / 3;   // Akbar's land revenue: one-third of the average produce (the zabt, Todar Mal's survey, c. 1580)
export const TAX = { zabt: 1580, malikane: 1695, kangxiFreeze: 1712, tableOfRanks: 1722, ranks: 14, queue: 1645, versailles: 1682 };
export const TAJ = { from: 1632, to: 1653 };   // the Taj Mahal, Agra: begun 1632, the complex finished about 1653
export const tajYear = c => TAJ.from + (TAJ.to - TAJ.from) * arc(frac(c / ADMIN.run), 0.04, 0.7, 0.9);
export const boyU = (c, k) => frac(c / ADMIN.run + k / ADMIN.boys);
export const sackU = (c, k) => frac(3 * c / ADMIN.run + k / ADMIN.sacks);

// ---------- 3.3 belief systems: the faith of each ruling state, 1490–1650 ----------
export const FAITH = { run: 36, from: 1490, to: 1650 };
export const faithYear = c => FAITH.from + (FAITH.to - FAITH.from) * arc(frac(c / FAITH.run));
// kind: the faith; side: 'new' (red: the breakaways), 'old' (blue: the establishments), 'orth' (dark: Orthodox)
export const CREEDS = {
  protestant: { name: "개신교", side: 'new' }, catholic: { name: "가톨릭", side: 'old' },
  shia: { name: "시아파 이슬람", side: 'new' }, sunni: { name: "수니파 이슬람", side: 'old' },
  sikh: { name: "시크교", side: 'new' }, orthodox: { name: "정교회 기독교", side: 'orth' },
};
const CATHOLIC = ["스페인", "포르투갈", "프랑스", "이탈리아", "벨기에", "네덜란드", "룩셈부르크", 'Germany', "오스트리아", 'Switzerland', "체코", "슬로바키아", "폴란드", "리투아니아", 'Latvia', 'Estonia', "아일랜드", 'United Kingdom', "덴마크", "노르웨이", "스웨덴", "핀란드", "크로아티아", "슬로베니아", 'Hungary'];
export const FAITHS = [
  // the Reformation: Protestant churches established by law, region by region (Peace of Augsburg 1555; the Dutch Republic 1581)
  { creed: 'protestant', name: "작센과 북부 독일", d0: 1517, d1: 1545, seed: [12.65, 51.87], where: t => t.country === 'Germany' && t.lat >= 50.3 },
  { creed: 'protestant', name: "취리히, 베른, 제네바", d0: 1523, d1: 1541, seed: [8.54, 47.37], where: t => t.country === 'Switzerland' && (t.lat > 47.1 || t.lon < 7.2) },
  { creed: 'protestant', name: "리보니아 (리가, 탈린)", d0: 1523, d1: 1530, seed: [24.1, 56.95], where: is('Estonia', 'Latvia') },
  { creed: 'protestant', name: "스웨덴과 핀란드", d0: 1527, d1: 1540, seed: [18.07, 59.33], where: is("스웨덴", "핀란드") },
  { creed: 'protestant', name: "영국", d0: 1534, d1: 1559, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' && t.lat < 55 && t.lon > -5.4 },
  { creed: 'protestant', name: "덴마크와 노르웨이", d0: 1536, d1: 1540, seed: [12.57, 55.68], where: is("덴마크", "노르웨이") },
  { creed: 'protestant', name: "스코틀랜드", d0: 1560, d1: 1561, seed: [-3.19, 55.95], where: t => t.country === 'United Kingdom' && t.lat >= 55 },
  { creed: 'protestant', name: "네덜란드 공화국", d0: 1572, d1: 1581, seed: [4.9, 52.37], where: is("네덜란드") },
  { creed: 'catholic', name: "가톨릭 유럽", d0: 1400, d1: 1400, seed: [12.5, 41.9], where: t => CATHOLIC.includes(t.country) && !(t.country === 'Hungary' && t.lon > 18 && t.lat < 47.6) },
  // Shia Iran: Ismail's conversion of a mostly Sunni country, from Tabriz
  { creed: 'shia', name: "사파비 이란", d0: 1501, d1: 1512, seed: [46.29, 38.08], where: is('Iran', "아제르바이잔") },
  // the Punjab, where Guru Nanak taught (from about 1499) and Amritsar's Harmandir Sahib received the Adi Granth (1604)
  { creed: 'sikh', name: "펀자브", d0: 1499, d1: 1604, seed: [75.0, 31.9], where: t => ['India', 'Pakistan'].includes(t.country) && IN(t, 71.5, 77.5, 29.5, 32.8) },
  { creed: 'sunni', name: "오스만 영토", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', "그리스", "불가리아", "마케도니아", "세르비아", "코소보", "보스니아 헤르체고비나", "알바니아", "몬테네그로", "시리아", "레바논", "이스라엘", "팔레스타인", "요르단", "이라크", "이집트", 'Libya', "튀니지", 'Algeria', "키프로스", "북키프로스"].includes(t.country) || (t.country === 'Hungary' && t.lon > 18 && t.lat < 47.6) || (t.country === 'Saudi Arabia' && t.lon < 41 && t.lat > 19) },
  { creed: 'sunni', name: "사파비 이전의 이란", d0: 1400, d1: 1400, e0: 1501, e1: 1512, seed: [46.29, 38.08], where: is('Iran', "아제르바이잔") },
  { creed: 'sunni', name: "모로코, 아라비아, 중앙아시아", d0: 1400, d1: 1400, seed: [-6.8, 34], where: is("모로코", "서사하라", 'Saudi Arabia', 'Yemen', "오만", "아랍에미리트", "카타르", "쿠웨이트", "우즈베키스탄", "투르크메니스탄", "타지키스탄", "키르기스스탄", 'Afghanistan') },
  { creed: 'sunni', name: "무굴(그 이전에는 델리) 영토", d0: 1400, d1: 1400, seed: [77.2, 28.6], where: t => t.country === 'Bangladesh' || t.country === 'Pakistan' || (t.country === 'India' && t.lat >= 21.5 && t.lon < 92 && !(t.lat > 26.2 && t.lon > 89.6) && !(t.lat > 33 && t.lon > 76.5)) },
  { creed: 'orthodox', name: 'Russia', d0: 1400, d1: 1400, seed: [37.62, 55.75], where: t => t.country === 'Russia' && t.lon >= 27 && t.lon < 60 && t.lat >= 50 },
  { creed: 'orthodox', name: "왈라키아와 몰다비아", d0: 1400, d1: 1400, seed: [26.1, 44.4], where: is("루마니아", "몰도바") },
];
// the places the page names, rising as the year reaches them
export const SITES = [
  { key: 'rome', name: "로마", y: 1400, lon: 12.5, lat: 41.9, creed: 'catholic' },
  { key: 'istanbul', name: "이스탄불", y: 1400, lon: 28.98, lat: 41.01, creed: 'sunni' },
  { key: 'tabriz', name: "타브리즈", y: 1501, lon: 46.29, lat: 38.08, creed: 'shia' },
  { key: 'wittenberg', name: "비텐베르크", y: 1517, lon: 12.65, lat: 51.87, creed: 'protestant' },
  { key: 'london', name: "런던", y: 1534, lon: -0.13, lat: 51.5, creed: 'protestant' },
  { key: 'geneva', name: "제네바", y: 1541, lon: 6.14, lat: 46.2, creed: 'protestant' },
  { key: 'trent', name: "트리엔트", y: 1545, lon: 11.12, lat: 46.07, creed: 'catholic' },
  { key: 'fatehpur-sikri', name: "파테푸르 시크리", y: 1575, lon: 77.67, lat: 27.09, creed: 'sunni' },
  { key: 'amritsar', name: "암리차르", y: 1604, lon: 74.87, lat: 31.63, creed: 'sikh' },
];
export const REFORM = { luther: 1517, worms: 1521, augsburg: 1555, trentFrom: 1545, trentTo: 1563, jesuits: 1540, supremacy: 1534, calvin: 1541, nantes: 1598, war: [1618, 1648] };
export const ISLAM = { ismail: 1501, chaldiran: 1514, ibadatKhana: 1575, dinIlahi: 1582, jizyaEnd: 1564, jizyaBack: 1679 };
export const SIKH = { nanak: [1469, 1539], adiGranth: 1604, arjan: 1606, khalsa: 1699 };
export const FAITH_NOW = y => FAITHS.filter(r => r.d0 > 1450 && r.d0 <= y).sort((a, b) => a.d0 - b.d0).map(r => r.name);

// ---------- 3.4 comparison: the empires on one strip, and their size ----------
export const COMP = { run: 30, from: 1450, to: 1750 };
export const compYear = c => COMP.from + (COMP.to - COMP.from) * arc(frac(c / COMP.run), 0.03, 0.85, 0.9);
// dynasties' dates (a: founded, b: ended; the strip shows 1450–1750)
export const SPANS = [
  { pow: 'ot', a: 1299, b: 1922, name: "오스만 왕조, 1299년경–1922" },
  { pow: 'sa', a: 1501, b: 1736, name: "사파비 왕조, 1501–1736" },
  { pow: 'mu', a: 1526, b: 1857, name: "무굴 왕조, 1526–1857 (수르 왕조 시기 1540–1555)" },
  { pow: 'qi', a: 1616, b: 1912, name: "1616년부터 후금, 1636년 청으로 국호 변경; 1644–1912년 중국의 지배자" },
  { pow: 'ru', a: 1400, b: 1917, name: "모스크바 대공, 이후 차르(1547년부터)와 황제(1721년부터), 1917년까지" },
];
// greatest extent, million km² (Taagepera); Russia's at 1750, a range (14–17) whose middle is drawn
export const AREA = [
  { pow: 'ot', km2: 5.2, y: 1683 }, { pow: 'sa', km2: 2.9, y: 1630 }, { pow: 'mu', km2: 4.0, y: 1690 },
  { pow: 'qi', km2: 14.7, y: 1790 }, { pow: 'ru', km2: 15.5, y: 1750, range: [14, 17] },
];
export const RUSSIA = { area1533: 2.8, area1584: 5.4, pop: [[1500, 6], [1600, 12], [1646, 14], [1719, 15.7]] };   // million km², million people
export const barU = (c, i) => { const u = frac(c / COMP.run); return smooth(0.05 + 0.1 * i, 0.15 + 0.1 * i, u) * (1 - smooth(0.92, 0.99, u)); };
