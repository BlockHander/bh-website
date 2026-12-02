// Scientific, philosophical and political developments, c. 1648–1815: every date, number, work and state the pages,
// plates, readouts and questions use, and the clock of each scene. Pure functions; every loop closes on its scene's run.
// Regions are drawn on the hex map as rules on a tile's country and [lon, lat] (a polygon, a distance from a place): a
// schematic of who ruled where, not a survey. Dates are Britannica's unless noted; population figures are the
// historians' estimates named beside them.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));

export const PERIOD = { from: 1648, to: 1815 };
export const EXAM = '10–15%';
export const RUN = 30;                                   // every scene's run, s
export const STILL = 24;                                 // the reduced-motion moment: late in each run, all drawn
export const yearOf = (c, y0 = PERIOD.from, y1 = PERIOD.to) => y0 + (y1 - y0) * arc(frac(c / RUN));

// even–odd point in polygon on [lon, lat] pairs, and the distance in degrees (east–west shrunk by latitude), as maps.js
export function inPoly(poly, lon, lat) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++)
    if ((poly[i][1] > lat) !== (poly[j][1] > lat) && lon < (poly[j][0] - poly[i][0]) * (lat - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c;
  return c;
}
export const dist = (t, lon, lat) => Math.hypot((t.lon - lon) * Math.cos(t.lat * Math.PI / 180), t.lat - lat);
const tag = (f, cs) => Object.assign(f, cs && { cs: new Set(cs) });
const C = (...n) => tag(t => n.includes(t.country), n);
const P = poly => tag(t => inPoly(poly, t.lon, t.lat));
const near = (lon, lat, r) => tag(t => dist(t, lon, lat) < r);
const is = (c, f) => tag(t => t.country === c && f(t), [c]);
const any = (...fs) => tag(t => fs.some(f => f(t)), fs.every(f => f.cs) && fs.flatMap(f => [...f.cs]));
const and = (a, f) => tag(t => a(t) && f(t), a.cs && [...a.cs]);
export const pass = (w, t) => !w.cs || w.cs.has(t.country);

// ---------- the cover: royal and national academies and societies of science, by the year each was founded ----------
export const ACADEMIES = [
  { key: 'leopoldina', name: "레오폴디나", city: "슈바인푸르트", lon: 10.23, lat: 50.05, y: 1652 },
  { key: 'cimento', name: "치멘토 아카데미", city: "피렌체", lon: 11.26, lat: 43.77, y: 1657 },
  { key: 'royal-society', name: "왕립학회", city: "런던", lon: -0.13, lat: 51.51, y: 1660 },
  { key: 'academie', name: "프랑스 과학 아카데미", city: "파리", lon: 2.35, lat: 48.86, y: 1666 },
  { key: 'berlin', name: "베를린 과학 협회", city: "베를린", lon: 13.4, lat: 52.52, y: 1700 },
  { key: 'uppsala', name: "왕립 과학 협회", city: "웁살라", lon: 17.64, lat: 59.86, y: 1710 },
  { key: 'bologna', name: "과학 연구소", city: "볼로냐", lon: 11.34, lat: 44.49, y: 1714 },
  { key: 'petersburg', name: "과학 아카데미", city: "상트페테르부르크", lon: 30.32, lat: 59.94, y: 1724 },
  { key: 'stockholm', name: "스웨덴 왕립 과학 아카데미", city: "스톡홀름", lon: 18.07, lat: 59.33, y: 1739 },
  { key: 'copenhagen', name: "덴마크 왕립 아카데미", city: "코펜하겐", lon: 12.57, lat: 55.68, y: 1742 },
  { key: 'gottingen', name: "괴팅겐 아카데미", city: "괴팅겐", lon: 9.93, lat: 51.54, y: 1751 },
  { key: 'haarlem', name: "홀란트 과학 협회", city: "하를럼", lon: 4.64, lat: 52.38, y: 1752 },
  { key: 'munich', name: "바이에른 아카데미", city: "뮌헨", lon: 11.58, lat: 48.14, y: 1759 },
  { key: 'trondheim', name: "노르웨이 왕립 협회", city: "트론헤임", lon: 10.4, lat: 63.43, y: 1760 },
  { key: 'mannheim', name: "팔라틴 아카데미", city: "만하임", lon: 8.47, lat: 49.49, y: 1763 },
  { key: 'barcelona', name: "왕립 과학 예술 아카데미", city: "바르셀로나", lon: 2.17, lat: 41.39, y: 1764 },
  { key: 'brussels', name: "제국 왕립 아카데미", city: "브뤼셀", lon: 4.35, lat: 50.85, y: 1772 },
  { key: 'lisbon', name: "과학 아카데미", city: "리스본", lon: -9.14, lat: 38.72, y: 1779 },
  { key: 'turin', name: "왕립 과학 아카데미", city: "토리노", lon: 7.69, lat: 45.07, y: 1783 },
  { key: 'edinburgh', name: "에든버러 왕립학회", city: "에든버러", lon: -3.19, lat: 55.95, y: 1783 },
  { key: 'prague', name: "보헤미아 왕립 협회", city: "프라하", lon: 14.42, lat: 50.08, y: 1784 },
  { key: 'dublin', name: "아일랜드 왕립 아카데미", city: "더블린", lon: -6.26, lat: 53.35, y: 1785 },
];
export const RING = { r: 1.5, spread: 5 };              // degrees round each academy; years for its ring to fill
// the year a tile turns red: its nearest academy's founding, plus the time for the ring to reach it
export const arrival = t => { let y = Infinity; for (const a of ACADEMIES) { const d = dist(t, a.lon, a.lat); if (d < RING.r) y = Math.min(y, a.y + RING.spread * d / RING.r); } return y; };
export const academiesBy = y => ACADEMIES.filter(a => a.y <= y).length;

// ---------- 4.1 the works on one strip, 1450–1800 (k: ctx the earlier changes, sci the Scientific Revolution, enl the
// Enlightenment) ----------
export const STRIP = { from: 1440, to: 1800 };
export const WORKS = [
  { y: 1455, k: 'ctx', short: 'Gutenberg Bible', text: "구텐베르크가 금속 활자로 성경을 인쇄하다(1455년경)" },
  { y: 1492, k: 'ctx', short: "콜럼버스", text: "콜럼버스가 카리브해에 닿다" },
  { y: 1517, k: 'ctx', short: "루터", text: "루터의 반박문" },
  { y: 1543, k: 'sci', short: "코페르니쿠스", text: "코페르니쿠스, 《천구의 회전에 관하여》" },
  { y: 1543, k: 'sci', short: "베살리우스", text: "베살리우스, 《인체의 구조에 관하여》" },
  { y: 1609, k: 'sci', short: "케플러", text: "케플러, 《신천문학》: 화성의 궤도는 타원이다" },
  { y: 1610, k: 'sci', short: "갈릴레이", text: "갈릴레이, 《별의 전령》: 목성의 위성들" },
  { y: 1620, k: 'sci', short: "베이컨", text: "베이컨, 《신기관》: 실험에 바탕을 둔 귀납" },
  { y: 1628, k: 'sci', short: "하비", text: "하비, 《심장과 혈액의 운동에 관하여》" },
  { y: 1637, k: 'sci', short: "데카르트", text: "데카르트, 《방법서설》: 연역" },
  { y: 1648, k: 'ctx', short: "베스트팔렌", text: "베스트팔렌 조약이 삼십 년 전쟁을 끝내다" },
  { y: 1687, k: 'sci', short: "뉴턴", text: "뉴턴, 《프린키피아》: 만유인력" },
  { y: 1689, k: 'enl', short: "로크", text: "로크, 《통치론》" },
  { y: 1748, k: 'enl', short: "몽테스키외", text: "몽테스키외, 《법의 정신》" },
  { y: 1751, k: 'enl', short: "백과전서", text: "《백과전서》 제1권" },
  { y: 1762, k: 'enl', short: "루소", text: "루소, 《사회계약론》과 《에밀》" },
  { y: 1764, k: 'enl', short: "베카리아", text: "베카리아, 《범죄와 형벌》" },
  { y: 1776, k: 'enl', short: "Smith", text: "스미스, 《국부론》" },
  { y: 1792, k: 'enl', short: "울스턴크래프트", text: "울스턴크래프트, 《여권의 옹호》" },
];
export const work = s => WORKS.find(w => w.short === s);
export const workIn = y => { let e = null; for (const w of WORKS) if (w.y <= y + 1e-6) e = w; return e; };
export const LANES = { ctx: "이전의 변화", sci: "과학 혁명", enl: "계몽사상" };

// ---------- 4.2 the two models of the heavens, and Harvey's circulation ----------
// Periods are rounded so the loop closes: Earth 7.5 s a year, Mars 15 s (two years; the real Mars year is 1.88), so
// Earth laps Mars once every 15 s and Mars loops back once a lap. Orbits are circles; radii in astronomical units.
export const SKY = { earth: 7.5, mars: 15, rE: 1, rM: 1.52, marsYear: 1.88, t0: STILL };   // t0: an opposition (Earth between Sun and Mars)
export const angE = c => TAU * (c - SKY.t0) / SKY.earth, angM = c => TAU * (c - SKY.t0) / SKY.mars;
export const earthAt = c => [SKY.rE * Math.cos(angE(c)), SKY.rE * Math.sin(angE(c))];
export const marsAt = c => [SKY.rM * Math.cos(angM(c)), SKY.rM * Math.sin(angM(c))];
// Mars as seen from Earth: the geocentric picture is the same motion with Earth held still (deferent + epicycle)
export const marsFromEarth = c => { const e = earthAt(c), m = marsAt(c); return [m[0] - e[0], m[1] - e[1]]; };
export const marsLon = c => { const [x, y] = marsFromEarth(c); return Math.atan2(y, x); };
export const retrograde = c => { let d = marsLon(c + 0.01) - marsLon(c - 0.01); d = (d + 3 * Math.PI) % TAU - Math.PI; return d < 0; };
export const HEART = { lap: 10 };                       // s for blood to go round both loops: three laps a run
export const SCIENTISTS = [
  { name: "니콜라우스 코페르니쿠스", life: '1473–1543', work: "천구의 회전에 관하여", y: 1543, idea: "지구가 아니라 태양이 중심" },
  { name: "튀코 브라헤", life: '1546–1601', work: "우라니보르크에서의 관측", y: '1576–1597', idea: "맨눈으로 이룬 가장 정확한 행성 측정" },
  { name: "요하네스 케플러", life: '1571–1630', work: "신천문학", y: 1609, idea: "행성은 타원을 그리며 움직이고, 태양에 가까울수록 빠르다" },
  { name: "갈릴레오 갈릴레이", life: '1564–1642', work: "《별의 전령》; 《두 개의 주요 세계 체계에 관한 대화》", y: '1610; 1632', idea: "망원경: 목성의 위성들, 금성의 위상" },
  { name: "아이작 뉴턴", life: '1642–1727', work: "《자연철학의 수학적 원리》(프린키피아)", y: 1687, idea: "운동의 3법칙과 만유인력" },
  { name: "안드레아스 베살리우스", life: '1514–1564', work: "인체의 구조에 관하여", y: 1543, idea: "해부로 밝힌 해부학, 갈레노스의 오류를 바로잡다" },
  { name: "윌리엄 하비", life: '1578–1657', work: "심장과 혈액의 운동에 관하여", y: 1628, idea: "심장이 닫힌 순환 경로로 피를 내보낸다" },
  { name: "프랜시스 베이컨", life: '1561–1626', work: "신기관", y: 1620, idea: "귀납: 많은 관찰에서 일반 법칙을 끌어낸다" },
  { name: "르네 데카르트", life: '1596–1650', work: "방법서설", y: 1637, idea: "연역: 확실한 제1원리에서 이성으로 내려간다" },
];
export const GALILEO = { trial: 1633, dialogue: 1632, messenger: 1610 };

// ---------- 4.3 the salon and the Encyclopédie ----------
export const SALON = { turn: 5, guests: 5 };            // s each speaker holds the floor: the hostess and five guests, one round a run
export const ENCY = { from: 1751, to: 1772, textVols: 17, plateVols: 11, articles: '72,000', banned: 1759 };
// text volumes 1–7 came out one a year, 1751–1757; the privilege was revoked in 1759 and volumes 8–17 appeared together
// in 1765. The plates' eleven volumes came out 1762–1772 (spread evenly here: a schematic).
export const TEXT_YEARS = [1751, 1752, 1753, 1754, 1755, 1756, 1757, ...Array(10).fill(1765)];
export const PLATE_YEARS = Array.from({ length: 11 }, (_, i) => 1762 + i);
export const encyBy = y => ({ text: TEXT_YEARS.filter(v => v <= y).length, plates: PLATE_YEARS.filter(v => v <= y).length });
export const ENCY_RUN = { from: 1748, to: 1774 };
export const PHILOSOPHES = [
  { name: "존 로크", life: '1632–1704', work: "《통치론》; 《인간 지성론》", y: 1689, idea: "생명, 자유, 재산에 대한 자연권; 동의에 의한 정부; 백지 상태의 마음" },
  { name: "몽테스키외", life: '1689–1755', work: "법의 정신", y: 1748, idea: "권력 분립: 입법, 행정, 사법" },
  { name: "볼테르", life: '1694–1778', work: "《영국 서한》; 《캉디드》; 《관용론》", y: '1734; 1759; 1763', idea: "종교적 관용, 언론의 자유, 교회 권력에 대한 공격" },
  { name: "드니 디드로", life: '1713–1784', work: "《백과전서》(달랑베르와 함께)", y: '1751–1772', idea: "모든 지식을 이성으로 정리해 폭넓은 대중에게" },
  { name: "장 자크 루소", life: '1712–1778', work: "《사회계약론》; 《에밀》", y: 1762, idea: "일반 의지; 인민 주권; 여성에게는 따로 정해진 영역" },
  { name: "체사레 베카리아", life: '1738–1794', work: "《범죄와 형벌》", y: 1764, idea: "고문과 사형에 반대" },
  { name: "프랑수아 케네", life: '1694–1774', work: "경제표", y: 1758, idea: "중농주의자: 토지가 부의 원천; 자유방임" },
  { name: "애덤 스미스", life: '1723–1790', work: "국부론", y: 1776, idea: "자유 무역, 분업, 시장의 “보이지 않는 손”" },
  { name: "데이비드 흄", life: '1711–1776', work: "《인간 본성에 관한 논고》; 《자연 종교에 관한 대화》", y: '1739–1740; 1779', idea: "회의론: 기적과 인과 관계에 대한 의심" },
  { name: "메리 울스턴크래프트", life: '1759–1797', work: "여권의 옹호", y: 1792, idea: "여성도 남성처럼 이성적이며 같은 교육을 받을 자격이 있다" },
];

// ---------- 4.4 the new farming, the people, the town ----------
// the Norfolk four-course rotation: no fallow; a field moves on a step each year (four years a run)
export const NORFOLK = { years: 4 };
export const CROPS = [
  { key: 'wheat', name: 'wheat', h: 1, fodder: false },
  { key: 'turnips', name: "순무(겨울 사료)", h: 0.28, fodder: true },
  { key: 'barley', name: 'barley', h: 0.8, fodder: false },
  { key: 'clover', name: "클로버(사료; 질소를 고정한다)", h: 0.2, fodder: true },
];
export const FIELDS4 = ["밭 1", "밭 2", "밭 3", "밭 4"];
export const cropOf = (field, year) => (field + year) % 4;
export const farmNow = c => { const v = 4 * frac(c / RUN), k = Math.floor(v); return { k, w: v - k, crops: [0, 1, 2, 3].map(i => cropOf(i, k)) }; };
export const CROPPED = { three: 2 / 3, four: 1 };        // the share of arable in crops each year
// England's population (Wrigley and Schofield, The Population History of England, 1981), millions
export const ENGLAND = [[1701, 5.06], [1751, 5.77], [1801, 8.66]];
// London's population (E. A. Wrigley's estimates), people
export const LONDON = [[1700, 575000], [1750, 675000], [1801, 959000]];
export const TOWN = { from: 1700, to: 1801, houses: 30, walk: 10 };   // houses at the 1801 size; s for a migrant's walk: three a run
export const lerpData = (d, y) => { if (y <= d[0][0]) return d[0][1]; for (let i = 1; i < d.length; i++) if (y <= d[i][0]) return d[i - 1][1] + (d[i][1] - d[i - 1][1]) * (y - d[i - 1][0]) / (d[i][0] - d[i - 1][0]); return d[d.length - 1][1]; };
export const latest = (d, y) => { let r = null; for (const p of d) if (p[0] <= y + 1e-6) r = p; return r; };
export const MARSEILLE = { y: 1720, dead: '50,000', of: '90,000' };   // the last great plague of western Europe, 1720–1722: about 50,000 of Marseille's 90,000 people died (estimates vary)
export const MARRIAGE = { women: '25–26', men: '27–28', never: '10–20%' };   // the European marriage pattern, west of the Hajnal line: ages at first marriage; share never marrying
export const INOCULATION = { montagu: 1721, jenner: 1796 };

// ---------- 4.5 culture, the press and readers ----------
// signatures in French marriage registers (the Maggiolo survey, as Furet and Ozouf give it), percent able to sign
export const LITERACY = { periods: ['1686–1690', '1786–1790'], men: [29, 47], women: [14, 27] };
export const PRESS = { pull: 5 };                      // s per sheet: six a run
export const ART = [
  { name: "잔로렌초 베르니니", what: "성 베드로 대성당의 발다키노(1623–1634)와 열주랑(1656–1667)", style: 'Baroque' },
  { name: "디에고 벨라스케스", what: "라스 메니나스(시녀들)(1656), 에스파냐의 펠리페 4세를 위해 그림", style: 'Baroque' },
  { name: "J. S. 바흐와 G. F. 헨델", what: "교회 칸타타와 수난곡; 헨델의 메시아(1742)", style: 'Baroque' },
  { name: "렘브란트와 베르메르", what: "상인 구매자를 위한 네덜란드의 초상화, 단체 초상화, 일상 풍경화", style: 'Dutch Golden Age' },
  { name: "자크 루이 다비드", what: "호라티우스 형제의 맹세(1784)", style: 'Neoclassical' },
  { name: "자크 제르맹 수플로", what: "파리의 생트주느비에브 성당(1757년 착공), 1791년 판테옹이 됨", style: 'Neoclassical' },
];
export const NOVELS = [
  { who: "대니얼 디포", what: "로빈슨 크루소", y: 1719 }, { who: "새뮤얼 리처드슨", what: "파멜라", y: 1740 },
  { who: "헨리 필딩", what: "톰 존스", y: 1749 }, { who: "J. W. 폰 괴테", what: "젊은 베르터의 슬픔", y: 1774 },
  { who: "제인 오스틴", what: "오만과 편견", y: 1813 },
];

// ---------- 4.6 enlightened absolutism and the partitions of Poland (pow: prussia, habsburg, russia, poland) ----------
export const POWER = { from: 1740, to: 1800 };
// Poland-Lithuania in 1772, Courland (its vassal) and Polish Livonia with it
const PL1772 = [[16.9, 54.6], [18.4, 54.8], [19.4, 54.4], [19.5, 53.9], [19.8, 53.4], [21.0, 53.2], [22.0, 53.3], [22.8, 53.9], [22.8, 55.05], [21.3, 55.25],
  [21.1, 55.9], [21.0, 56.5], [21.6, 57.4], [22.6, 57.75], [23.5, 57.05], [24.0, 56.85], [25.85, 56.5], [26.4, 56.7], [27.2, 57.1], [28.2, 56.7], [28.3, 56.1],
  [28.8, 55.8], [30.8, 55.6], [31.6, 55.0], [31.3, 54.0], [31.8, 53.0], [31.0, 52.0], [30.5, 51.3], [30.5, 50.4], [31.3, 49.5], [31.0, 48.6], [29.5, 48.0],
  [28.0, 48.2], [26.5, 48.3], [24.8, 48.6], [23.0, 49.0], [22.4, 49.2], [20.5, 49.4], [19.3, 49.5], [18.9, 49.9], [18.6, 50.6], [18.3, 51.2], [17.5, 51.3],
  [16.6, 51.6], [16.0, 52.1], [15.6, 52.6], [16.0, 53.2], [16.6, 53.5]];
const EAST_PRUSSIA = [[19.4, 54.4], [19.9, 54.6], [20.5, 54.95], [21.1, 55.7], [21.3, 55.25], [22.8, 55.05], [22.8, 53.9], [22.0, 53.3], [21.0, 53.2], [19.8, 53.4], [19.5, 53.9]];
const BRANDENBURG = [[10.6, 52.0], [11.0, 52.9], [11.6, 53.1], [12.3, 53.3], [13.3, 53.6], [13.8, 53.9], [14.3, 54.0], [15.5, 54.25], [16.8, 54.65], [17.7, 54.8],
  [17.6, 54.2], [16.9, 54.6], [16.6, 53.5], [16.0, 53.2], [15.6, 52.6], [16.0, 52.1], [15.1, 51.9], [14.7, 51.6], [14.0, 51.6], [13.2, 51.7], [12.3, 51.8], [11.5, 51.8], [10.9, 51.8]];
// Poland's Ukrainian palatinates reach a little past the polygon's edge on the hex grid (Bukovina and Transcarpathia excepted)
const inPL = t => inPoly(PL1772, t.lon, t.lat) || (t.country === 'Ukraine' && t.lon < 29.5 && t.lat > 48.0 && !(t.lon < 24.6 && t.lat < 48.65) && !(t.lon > 25.0 && t.lon < 26.6 && t.lat < 48.6));
const pl = f => tag(t => inPL(t) && f(t));
const DANZIG = [18.65, 54.35], THORN = [18.6, 53.01];
const z72P = pl(t => t.lat > 52.9 && t.lon < 19.8 && dist(t, ...DANZIG) > 0.35 && dist(t, ...THORN) > 0.3);
const z72A = pl(t => t.lon > 19.4 && t.lon < 26.3 && t.lat < (t.lon < 21.4 ? 50.05 : 50.8));
const z72R = pl(t => (t.lat > 55.4 && t.lon > 25.8) || (t.lon > 29.3 && t.lat > 54.0) || (t.lon > 30.0 && t.lat > 52.4));
const z93P = pl(t => t.lon < 20.5 && t.lat > 50.6);
const z93R = pl(t => t.lon > 26.0);
const z95P = pl(t => t.lat > 52.0 && t.lat < 55.05 && t.lon < 23.6);
const z95A = pl(t => t.lat <= 52.0 && t.lon < 24.0);
const SILESIA = is('Poland', t => !inPL(t) && t.lat < 51.8 && t.lon > 14.9 && t.lon < 19.2);
const BUKOVINA = any(is('Ukraine', t => t.lat > 47.9 && t.lat < 48.6 && t.lon > 25.0 && t.lon < 26.6), is("루마니아", t => t.lat > 47.4 && t.lon > 25.0 && t.lon < 26.6));
export const PART = [1772, 1793, 1795];
export const POWERS = [
  // the partitions first (the first rule that holds for a tile at a year wins), then Silesia, then the standing states
  { key: 'p72', pow: 'prussia', a: 1772, where: z72P }, { key: 'a72', pow: 'habsburg', a: 1772, where: z72A }, { key: 'r72', pow: 'russia', a: 1772, where: any(z72R, is("벨라루스", t => !inPL(t))) },
  { key: 'p93', pow: 'prussia', a: 1793, where: z93P }, { key: 'r93', pow: 'russia', a: 1793, where: z93R },
  { key: 'p95', pow: 'prussia', a: 1795, where: z95P }, { key: 'a95', pow: 'habsburg', a: 1795, where: z95A }, { key: 'r95', pow: 'russia', a: 1795, where: pl(() => true) },
  { key: 'poland', pow: 'poland', where: pl(() => true) },
  { key: 'silesiaP', pow: 'prussia', seed: [16.9, 51.1], d0: 1740.95, d1: 1742, far: 2.6, where: SILESIA },   // invaded December 1740; ceded 1742
  { key: 'silesiaH', pow: 'habsburg', where: SILESIA },
  { key: 'eastPrussia', pow: 'prussia', where: P(EAST_PRUSSIA) },
  { key: 'brandenburg', pow: 'prussia', where: tag(t => (t.country === 'Germany' || t.country === 'Poland') && inPoly(BRANDENBURG, t.lon, t.lat) || (t.country === 'Poland' && !inPL(t) && t.lat >= 51.8), ['Germany', 'Poland']) },
  { key: 'westlands', pow: 'prussia', where: any(near(7.5, 51.45, 0.55), near(6.2, 51.75, 0.4), near(8.9, 52.3, 0.4)) },   // Mark, Cleves, Minden
  { key: 'eastFrisia', pow: 'prussia', a: 1744, where: near(7.3, 53.4, 0.5) },
  { key: 'bukovina', pow: 'habsburg', a: 1775, where: BUKOVINA },
  { key: 'habsburg', pow: 'habsburg', where: any(C("오스트리아", "체코", "슬로바키아", "헝가리", "슬로베니아", "크로아티아", "벨기에", "룩셈부르크"),
    is("루마니아", t => (t.lat > 45.4 && t.lon < 26.0) || (t.lon < 22.6 && t.lat > 44.6)), is("세르비아", t => t.lat > 44.9), is('Ukraine', t => t.lon < 24.6 && t.lat < 48.65), is("이탈리아", t => t.lat > 44.9 && t.lat < 46.6 && t.lon > 8.6 && t.lon < 11.0)) },
  { key: 'kuban', pow: 'russia', a: 1783, where: is('Russia', t => t.lat < 47.2 && t.lat > 44.5) },
  { key: 'russia', pow: 'russia', where: any(is('Russia', t => t.lat >= 47.2 && !(t.lon < 23.5 && t.lat < 55.5)), C("에스토니아"), is("라트비아", t => !inPL(t))) },
  { key: 'oldFinland', pow: 'russia', a: 1743, where: is("핀란드", t => t.lon > 26.8) },
  { key: 'hetmanate', pow: 'russia', where: is('Ukraine', t => !inPL(t) && t.lat > 47.5 && t.lon > 29.5) },
  { key: 'crimea', pow: 'russia', a: 1783, where: is('Ukraine', t => !inPL(t) && t.lon >= 31.5) },
  { key: 'yedisan', pow: 'russia', a: 1792, where: is('Ukraine', t => !inPL(t) && t.lon > 29.5) },
];
export const POWER_NAMES = { prussia: 'Prussia', habsburg: "합스부르크 군주국", russia: 'Russia', poland: 'Poland-Lithuania' };
export const MONARCHS = [
  { key: 'fw1', name: "프리드리히 빌헬름 1세", state: 'Prussia', a: 1713, b: 1740, enlightened: false, did: "“병사왕”: 군대를 약 80,000명으로 키우고 효율적이고 검소한 관료제를 만들었다" },
  { key: 'f2', name: "프리드리히 2세(대왕)", state: 'Prussia', a: 1740, b: 1786, enlightened: true, did: "슐레지엔을 차지; 대부분의 사법 고문을 폐지; 종교적 관용; 학교; 스스로를 국가의 “제1의 공복”이라 칭함; 농노제와 융커의 특권은 유지" },
  { key: 'mt', name: "마리아 테레지아", state: 'Habsburg monarchy', a: 1740, b: 1780, enlightened: false, did: "슐레지엔을 잃은 뒤 세금, 군대, 관료제를 개혁; 국가 초등학교를 시작(1774); 농민이 바쳐야 하는 로보트(부역)를 제한" },
  { key: 'j2', name: "요제프 2세", state: 'Habsburg monarchy', a: 1780, b: 1790, enlightened: true, did: "관용령(1781); 농노를 인신 속박에서 해방(1781); 명상 수도원을 폐쇄; 독일어를 통치 언어로" },
  { key: 'c2', name: "예카테리나 2세(대제)", state: 'Russia', a: 1762, b: 1796, enlightened: true, did: "볼테르와 디드로에게 편지를 씀; 훈령(나카즈, 1767)은 몽테스키외와 베카리아를 참고; 푸가초프의 반란(1773–1775) 뒤 귀족과 농노제를 강화" },
];
export const rulersAt = y => MONARCHS.filter(m => m.a <= y && y < m.b);
export const TOLERATION = [
  { y: 1689, where: "영국", what: "관용법: 프로테스탄트 비국교도의 예배 허용" },
  { y: 1781, where: 'Habsburg monarchy', what: "루터파, 칼뱅파, 정교회 신자를 위한 요제프 2세의 관용령" },
  { y: 1782, where: "빈과 하부 오스트리아", what: "유대인을 위한 요제프 2세의 관용령" },
  { y: 1787, where: "프랑스", what: "베르사유 칙령: 프로테스탄트의 시민적 지위" },
  { y: 1791, where: "프랑스", what: "유대인의 완전한 시민권" },
];
export const POWER_PLACES = [
  { key: 'berlin', name: "베를린", lon: 13.4, lat: 52.52, pal: 'red' }, { key: 'vienna', name: "빈", lon: 16.37, lat: 48.21, pal: 'blue' },
  { key: 'petersburg', name: "상트페테르부르크", lon: 30.32, lat: 59.94, pal: 'dark' }, { key: 'warsaw', name: "바르샤바", lon: 21.01, lat: 52.23, pal: 'paper' },
  { key: 'moscow', name: "모스크바", lon: 37.62, lat: 55.75, pal: 'dark' },
];

// ---------- 4.7 the causes and effects, as a web: col 0 the earlier changes, 1 the Scientific Revolution, 2 the
// Enlightenment, 3 its effects. The pulse runs one column a quarter of the run ----------
export const NODES = [
  { key: 'humanism', short: 'humanism', col: 0, row: 0, name: "르네상스 인문주의와 되찾은 고대 문헌" },
  { key: 'print', short: 'printing', col: 0, row: 1, name: "인쇄기" },
  { key: 'voyages', short: 'exploration', col: 0, row: 2, name: "탐험 항해: 새로운 땅, 식물, 민족" },
  { key: 'reform', short: "종교 개혁", col: 0, row: 3, name: "종교 개혁이 교회의 권위를 둘로 가르다" },
  { key: 'method', short: "새로운 방법", col: 1, row: 0.8, name: "관찰, 실험, 수학" },
  { key: 'laws', short: "자연 법칙", col: 1, row: 2.2, name: "자연 법칙: 뉴턴의 질서 잡힌 우주" },
  { key: 'society', short: "이성과 사회", col: 2, row: 0.5, name: "정부, 법, 경제에 적용된 이성" },
  { key: 'religion', short: "이신론과 관용", col: 2, row: 1.5, name: "이신론, 회의론, 관용을 옹호하는 논거" },
  { key: 'public', short: "독서하는 대중", col: 2, row: 2.5, name: "살롱, 커피하우스, 인쇄물: 독서하는 대중" },
  { key: 'absolutists', short: "계몽 절대주의", col: 3, row: 0, name: "계몽 절대주의" },
  { key: 'toleration', short: 'toleration', col: 3, row: 1, name: "종교적 소수자에 대한 관용" },
  { key: 'market', short: "자유무역", col: 3, row: 2, name: "중상주의에 맞선 자유 무역" },
  { key: 'revolution', short: 'revolutions', col: 3, row: 3, name: "미국 혁명과 프랑스 혁명" },
];
export const EDGES = [
  ['humanism', 'method'], ['print', 'method'], ['voyages', 'method'], ['reform', 'method'], ['print', 'laws'], ['humanism', 'laws'],
  ['method', 'society'], ['laws', 'society'], ['laws', 'religion'], ['method', 'religion'], ['laws', 'public'],
  ['society', 'absolutists'], ['religion', 'toleration'], ['society', 'market'], ['society', 'revolution'], ['public', 'revolution'], ['public', 'absolutists'],
];
export const causeNow = c => { const v = 3 * frac(c / RUN), k = Math.floor(v); return { k, w: v - k }; };   // k: which column the pulses leave
