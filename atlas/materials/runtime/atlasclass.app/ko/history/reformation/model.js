// Age of Reformation, c. 1450–1648: every date, number and name the pages, plates, readouts and questions use, and the
// clock of each scene. Pure functions; every loop closes on its scene's run. Dates: Britannica and the standard textbook
// chronology. The Thirty Years' War's toll: Britannica ("The Thirty Years' War and the Peace of Westphalia": a fall of
// 15–20 percent, from about 20 million to 16 or 17 million). Witch trials: Brian Levack, The Witch-Hunt in Early Modern
// Europe, 3rd ed. (2006): about 90,000 prosecutions and 45,000 executions, about three-quarters of the accused women.
// Luther in print: Mark U. Edwards Jr., Printing, Propaganda, and Martin Luther (1994). The territories are schematic:
// the official faith of each ruler, by modern country and a few lines of latitude and longitude, each spreading from a
// seed between two dates. Where historians differ the pages say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));

export const PERIOD = { from: 1450, to: 1648, examShare: '10–15%' };
export const TOPICS = [
  ['2.1', "16~17세기의 도전과 발전의 맥락"], ['2.2', "루터와 개신교 종교개혁"],
  ['2.3', "개신교 개혁의 지속"], ['2.4', "종교 전쟁"], ['2.5', "가톨릭 개혁"],
  ['2.6', "16세기의 사회와 정치"], ['2.7', "16세기의 미술: 매너리즘과 바로크 미술"],
  ['2.8', "종교개혁의 시대와 종교 전쟁의 인과 관계"],
];

// ---------- the dates the pages quote ----------
export const LUTHER = { born: 1483, theses: 1517, leipzig: 1519, treatises: 1520, bull: 1520, excommunicated: 1521, worms: 1521, testament: 1522, bible: 1534, married: 1525, died: 1546 };
export const GERMANY = { peasants: [1524, 1525], twelveArticles: 1525, confession: 1530, schmalkaldic: 1531, war: [1546, 1547], muhlberg: 1547, augsburg: 1555 };
export const SWISS = { zurich: 1523, kappel: 1531, marburg: 1529, institutes: 1536, geneva: 1541, ordinances: 1541, servetus: 1553, calvinDied: 1564, grebel: 1525, schleitheim: 1527, munster: [1534, 1535] };
export const ENGLAND = { supremacy: 1534, dissolution: [1536, 1541], prayerBook: 1549, mary: [1553, 1558], settlement: 1559, articles: 1563, scotland: 1560, tyndale: 1526, kingJames: 1611 };
export const FRANCE = { placards: 1534, vassy: 1562, wars: [1562, 1598], bartholomew: 1572, henrys: [1585, 1589], henry4: 1589, converts: 1593, nantes: 1598, henry4Died: 1610 };
export const HABSBURG = { charlesEmperor: 1519, charlesAbdicates: 1556, spain: 1516, pavia: 1525, mohacs: 1526, sackRome: 1527, vienna: 1529, cateau: 1559, lepanto: 1571, armada: 1588, portugal: [1580, 1640] };
export const DUTCH = { revolt: 1568, brill: 1572, utrecht: 1579, abjuration: 1581, truce: [1609, 1621], recognized: 1648 };
export const POLAND = { warsaw: 1573 };
export const THIRTY = { prague: 1618, whiteMountain: 1620, danish: [1625, 1629], restitution: 1629, gustavus: 1630, breitenfeld: 1631, lutzen: 1632, nordlingen: 1634, praguePeace: 1635, france: 1635, rocroi: 1643, westphalia: 1648 };
export const CATHOLIC = { consilium: 1537, ursulines: 1535, jesuits: 1540, inquisition: 1542, index: 1559, tridentineIndex: 1564, teresa: 1562, xavier: 1542, japan: 1549, gesu: 1584 };
export const SOCIETY = { pizan: 1405, malleus: 1486, carolina: 1532, poorLaw: 1601, bruegel: 1559 };
export const ART = [
  { key: 'parmigianino', who: "파르미자니노", what: "긴 목의 성모", when: "c. 1535–1540", style: 'Mannerist' },
  { key: 'greco', who: "엘 그레코", what: "오르가스 백작의 매장", when: '1586–1588', style: 'Mannerist' },
  { key: 'caravaggio', who: "카라바조", what: "성 마태오의 소명", when: '1599–1600', style: 'Baroque' },
  { key: 'gentileschi', who: "아르테미시아 젠틸레스키", what: "홀로페르네스의 목을 베는 유디트", when: "c. 1620", style: 'Baroque' },
  { key: 'rubens', who: "페테르 파울 루벤스", what: "마리 드 메디시스 연작", when: '1622–1625', style: 'Baroque' },
  { key: 'bernini', who: "잔로렌초 베르니니", what: "성 베드로 대성당의 발다키노", when: '1623–1634', style: 'Baroque' },
  { key: 'teresa', who: "잔로렌초 베르니니", what: "성녀 테레사의 환희", when: '1647–1652', style: 'Baroque' },
];
export const art = k => ART.find(a => a.key === k);

// ---------- the war's toll in the Holy Roman Empire (Britannica), and the witch trials (Levack) ----------
export const TOLL = { before: 20, after: [16, 17], pct: [15, 20] };   // million people; percent
export const WITCH = { peak: [1580, 1650], tried: 90000, executed: 45000, women: 0.75, oldExecuted: 60000 };
export const PRINT = { rivals: 17, span: [1518, 1525] };   // Edwards: Luther's German works outnumbered those of the next 17 publicists combined

// ---------- the map tiles ----------
const is = (...cs) => t => cs.includes(t.country);
const IN = (t, lo0, lo1, la0, la1) => t.lon >= lo0 && t.lon < lo1 && t.lat >= la0 && t.lat < la1;
const sparse = t => (t.r + 2 * t.c) % 3 === 0;   // every third tile: a mixed land (nobles, towns, pockets), drawn scattered
const westGer = t => t.lon < 8.6 && t.lat < 52.6;   // the Rhineland prince-bishops: Cologne, Trier, Mainz, Münster
const transyl = t => t.country === 'Romania' && t.lat >= 45.6 && t.lon < 25.8;
const crimea = t => t.country === 'Ukraine' && t.lat < 46.3 && t.lon > 32.5;
const palat = t => t.country === 'Germany' && IN(t, 7.5, 8.95, 49, 50.1);
const franche = t => t.country === 'France' && IN(t, 5.2, 7.2, 46.2, 47.9);
const milan = t => t.country === 'Italy' && IN(t, 8.5, 10.4, 44.7, 46.6);
const naples = t => t.country === 'Italy' && ((t.lat < 41.9 && t.lon > 13.3) || (t.lat < 41.2 && t.lon > 12.5) || t.lat < 38.4 || (t.lon < 10 && t.lat < 41.4));   // with Sicily and Sardinia
const royalHungary = t => ["슬로바키아", "크로아티아"].includes(t.country) || (t.country === 'Hungary' && (t.lon < 17.8 || t.lat >= 47.9));
const otHungary = t => t.country === 'Hungary' && !royalHungary(t);
const prussia = t => (t.country === 'Poland' && IN(t, 19.2, 22.9, 53.4, 56)) || (t.country === 'Russia' && t.lon < 23);

// the cover: the official faith of each land, 1500–1648 (creed keys: prot red, cath blue, orth dark, islam dark)
export const CONF = { run: 36, from: 1500, to: 1648 };
export const confYear = c => CONF.from + (CONF.to - CONF.from) * arc(frac(c / CONF.run));
export const CREEDS = {
  prot: { name: "개신교", title: "개신교 교회", sub: "1517년부터 지역별로 자리 잡음" },
  cath: { name: "가톨릭", title: "가톨릭 교회", sub: "1500년 서방 그리스도교권 전체" },
  orth: { name: "정교회", title: "정교회 기독교", sub: "모스크바 대공국, 오스만 지배 아래의 그리스도교도" },
  islam: { name: "무슬림", title: "오스만과 이슬람 땅", sub: "술탄의 제국과 북아프리카" },
};
// mixed: the Protestants were a minority or a nobility among Catholics, so both show (the Protestant tiles scattered)
export const FAITHS = [
  { creed: 'prot', name: "작센과 북부 독일", d0: 1520, d1: 1555, seed: [12.65, 51.87], where: t => t.country === 'Germany' && t.lat >= 50.3 && !westGer(t) },
  { creed: 'prot', name: "프로이센 공국", d0: 1525, d1: 1526, seed: [20.51, 54.71], where: prussia },
  { creed: 'prot', name: "취리히, 베른, 바젤, 제네바", d0: 1523, d1: 1536, seed: [8.54, 47.37], where: t => t.country === 'Switzerland' && (t.lat > 47.1 || t.lon < 7.4) },
  { creed: 'prot', name: "리보니아 (리가, 탈린)", d0: 1523, d1: 1530, seed: [24.1, 56.95], where: is("에스토니아", "라트비아") },
  { creed: 'prot', name: "스웨덴과 핀란드", d0: 1527, d1: 1544, seed: [18.07, 59.33], where: is("스웨덴", "핀란드") },
  { creed: 'prot', name: "뷔르템베르크와 팔츠", d0: 1534, d1: 1563, seed: [9.18, 48.78], where: t => t.country === 'Germany' && IN(t, 7.5, 10.2, 48.3, 50.3) },
  { creed: 'prot', name: "잉글랜드와 웨일스", d0: 1534, d1: 1559, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' && t.lat < 55 && t.lon > -5.4 },
  { creed: 'prot', name: "덴마크와 노르웨이", d0: 1536, d1: 1537, seed: [12.57, 55.68], where: is("덴마크", "노르웨이") },
  { creed: 'prot', name: "스코틀랜드", d0: 1560, d1: 1561, seed: [-3.19, 55.95], where: t => t.country === 'United Kingdom' && t.lat >= 55 },
  { creed: 'prot', name: "네덜란드 공화국", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("네덜란드") },
  { creed: 'prot', name: "보헤미아", d0: 1520, d1: 1550, e0: 1620, e1: 1627, seed: [14.42, 50.09], where: is('Czechia') },
  { creed: 'prot', name: "오스트리아 귀족", mixed: true, d0: 1525, d1: 1560, e0: 1598, e1: 1628, seed: [16.37, 48.21], where: t => t.country === 'Austria' && sparse(t) },
  { creed: 'prot', name: "위그노의 프랑스", mixed: true, d0: 1555, d1: 1572, seed: [-1.15, 46.16], where: t => t.country === 'France' && t.lat > 43 && t.lat < 46.6 && t.lon < 4.6 && sparse(t) },
  { creed: 'prot', name: "폴란드와 리투아니아 귀족", mixed: true, d0: 1548, d1: 1573, e0: 1600, e1: 1648, seed: [21.01, 52.23], where: t => ['Poland', "리투아니아"].includes(t.country) && !prussia(t) && sparse(t) },
  { creed: 'prot', name: "트란실바니아와 헝가리 동부", mixed: true, d0: 1545, d1: 1568, seed: [23.6, 46.77], where: t => (transyl(t) || (t.country === 'Hungary' && t.lon > 20.4)) && sparse(t) },
  { creed: 'cath', name: "서방 그리스도교권", d0: 1400, d1: 1400, seed: [12.5, 41.9], where: t => ['Spain', "포르투갈", 'France', 'Italy', 'Belgium', "네덜란드", "아일랜드", 'Germany', 'Austria', 'Switzerland', 'Czechia', "슬로바키아", 'Poland', "리투아니아", "라트비아", "에스토니아", 'United Kingdom', "덴마크", "노르웨이", "스웨덴", "핀란드", "크로아티아", "슬로베니아", 'Hungary'].includes(t.country) || prussia(t) || transyl(t) },
  { creed: 'orth', name: "정교회 땅", d0: 1400, d1: 1400, seed: [37.62, 55.75], where: t => (['Russia', "벨라루스", 'Ukraine', 'Moldova', 'Romania', "불가리아", "세르비아", "마케도니아", 'Greece', "몬테네그로", "조지아", "아르메니아", "키프로스", "북키프로스"].includes(t.country) && !prussia(t) && !transyl(t) && !crimea(t)) },
  { creed: 'islam', name: "이슬람 땅", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', "알바니아", "보스니아 헤르체고비나", "코소보", "모로코", 'Algeria', "튀니지", "시리아", "레바논", "요르단", "이라크", 'Iran', "아제르바이잔", "카자흐스탄"].includes(t.country) || crimea(t) },
];
export const CONF_SITES = [
  { key: 'rome', name: "로마", y: 1400, lon: 12.5, lat: 41.9, creed: 'cath' },
  { key: 'wittenberg', name: "비텐베르크", y: 1517, lon: 12.65, lat: 51.87, creed: 'prot' },
  { key: 'zurich', name: "취리히", y: 1523, lon: 8.54, lat: 47.37, creed: 'prot' },
  { key: 'geneva', name: "제네바", y: 1541, lon: 6.14, lat: 46.2, creed: 'prot' },
  { key: 'trent', name: "트리엔트", y: 1545, lon: 11.12, lat: 46.07, creed: 'cath' },
  { key: 'augsburg', name: "아우크스부르크", y: 1555, lon: 10.9, lat: 48.37, creed: 'cath' },
  { key: 'munster', name: "뮌스터", y: 1648, lon: 7.63, lat: 51.96, creed: 'cath' },
];
export const FAITH_NOW = y => FAITHS.filter(r => r.creed === 'prot' && r.d0 <= y).sort((a, b) => a.d0 - b.d0).map(r => r.name);
export const protLost = y => FAITHS.filter(r => r.creed === 'prot' && r.e0 !== undefined && r.e0 <= y).map(r => r.name);

// ---------- 2.1 the political map: Charles V's inheritance, France, and the Ottomans, 1480–1560 ----------
export const CTX = { run: 36, from: 1480, to: 1560 };
export const ctxYear = c => CTX.from + (CTX.to - CTX.from) * arc(frac(c / CTX.run));
export const POWERS = {
  hab: { name: "합스부르크", title: "합스부르크 영토", sub: "카를 5세의 상속지, 1519–1556년 황제" },
  fra: { name: 'France', title: "프랑스 왕국", sub: "발루아 왕가, 합스부르크의 경쟁자" },
  ott: { name: "오스만", title: "오스만 제국", sub: "쉴레이만 1세, 1520–1566년 술탄" },
};
export const RULE = [
  { pow: 'hab', name: "오스트리아(합스부르크 세습 영지)", d0: 1400, d1: 1400, seed: [16.37, 48.21], where: is('Austria', "슬로베니아") },
  { pow: 'hab', name: "부르고뉴령 네덜란드", d0: 1482, d1: 1483, seed: [4.35, 50.85], where: is("네덜란드", 'Belgium') },
  { pow: 'hab', name: "프랑슈콩테", d0: 1493, d1: 1494, seed: [6.02, 47.24], where: franche },
  { pow: 'hab', name: "에스파냐, 나폴리, 시칠리아, 사르데냐", d0: 1516, d1: 1518, seed: [-4.72, 41.65], where: t => t.country === 'Spain' || naples(t) },
  { pow: 'hab', name: "보헤미아와 왕령 헝가리", d0: 1526, d1: 1527, seed: [14.42, 50.09], where: t => t.country === 'Czechia' || royalHungary(t) },
  { pow: 'hab', name: "밀라노", d0: 1535, d1: 1536, seed: [9.19, 45.46], where: milan },
  { pow: 'fra', name: 'France', d0: 1400, d1: 1400, seed: [2.35, 48.86], where: t => t.country === 'France' && !franche(t) && !(t.lon < -1 && t.lat > 47) },
  { pow: 'fra', name: "브르타뉴", d0: 1491, d1: 1492, seed: [-1.68, 48.11], where: t => t.country === 'France' && t.lon < -1 && t.lat > 47 },
  { pow: 'ott', name: "아나톨리아, 트라키아, 그리스, 불가리아", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', 'Greece', "불가리아", "마케도니아"].includes(t.country) && !(t.country === 'Turkey' && t.lon > 38) },
  { pow: 'ott', name: "세르비아, 보스니아, 알바니아", d0: 1459, d1: 1479, seed: [20.46, 44.82], where: is("세르비아", "코소보", "보스니아 헤르체고비나", "알바니아", "몬테네그로") },
  { pow: 'ott', name: "크림 (속국인 칸국)", d0: 1475, d1: 1476, seed: [34.1, 44.95], where: crimea },
  { pow: 'ott', name: "왈라키아와 몰다비아 (속국)", d0: 1476, d1: 1504, seed: [26.1, 44.43], where: t => (t.country === 'Romania' && !transyl(t)) || t.country === 'Moldova' },
  { pow: 'ott', name: "동아나톨리아와 시리아", d0: 1514, d1: 1517, seed: [37.16, 36.2], where: t => ['Turkey', "시리아", "레바논", "요르단"].includes(t.country) },
  { pow: 'ott', name: "알제", d0: 1516, d1: 1529, seed: [3.06, 36.75], where: t => t.country === 'Algeria' && t.lat > 34.5 },
  { pow: 'ott', name: "로도스", d0: 1522, d1: 1523, seed: [28.22, 36.43], where: t => t.country === 'Greece' && t.lon > 27.6 && t.lat < 36.6 },
  { pow: 'ott', name: "헝가리 중부", d0: 1526, d1: 1543, seed: [18.68, 45.99], where: otHungary },
  { pow: 'ott', name: "이라크", d0: 1534, d1: 1535, seed: [44.37, 33.31], where: is("이라크") },
  { pow: 'ott', name: "트란실바니아(속국)", d0: 1541, d1: 1542, seed: [23.6, 46.77], where: transyl },
];
export const CTX_SITES = [
  { key: 'worms', name: "보름스", y: 1521, lon: 8.36, lat: 49.63, pow: 'hab', note: "황제 앞의 루터" },
  { key: 'pavia', name: "파비아", y: 1525, lon: 9.16, lat: 45.19, pow: 'hab', note: "카를 5세의 군대가 프랑수아 1세를 사로잡다" },
  { key: 'mohacs', name: "모하치", y: 1526, lon: 18.68, lat: 45.99, pow: 'ott', note: "쉴레이만이 헝가리군을 격파하다" },
  { key: 'rome', name: "로마", y: 1527, lon: 12.5, lat: 41.9, pow: 'hab', note: "급료를 받지 못한 카를 5세의 병사들이 도시를 약탈하다" },
  { key: 'vienna', name: "빈", y: 1529, lon: 16.37, lat: 48.21, pow: 'ott', note: "오스만의 포위가 실패하다" },
];
export const ctxEvent = y => { let e = null; for (const v of CTX_SITES) if (v.y <= y + 1e-6) e = v; return e; };
export const ruledNow = (pow, y) => RULE.filter(r => r.pow === pow && r.d0 > CTX.from && r.d0 <= y).map(r => r.name);

// ---------- 2.2 Luther: the indulgence, the theses, the press ----------
export const PRESS = { run: 24, coins: 3, sheets: 6 };   // three coins drop each run; the press pulls a sheet every 4 s
export const coinU = (c, k) => frac(PRESS.coins * c / PRESS.run + k / PRESS.coins);
export const pullU = c => frac(PRESS.sheets * c / PRESS.run);
export const sheetU = (c, k) => frac(c / PRESS.run + k / PRESS.sheets);
// the year shown: 1517 → 1525 over the run, the pamphlets multiplying
export const pressYear = c => LUTHER.theses + (PRINT.span[1] - LUTHER.theses) * arc(frac(c / PRESS.run), 0.04, 0.85, 0.92);
export const DOCTRINE = [
  { key: 'faith', name: "오직 믿음으로만 구원받음", old: "믿음과 선행, 성사를 통해" },
  { key: 'scripture', name: "오직 성경만", old: "성경과 교회의 전통, 교황과 공의회가 해석함" },
  { key: 'priesthood', name: "만인 사제설", old: "구별된 사제가 은총을 중개함" },
  { key: 'sacraments', name: "두 가지 성사: 세례와 성찬", old: "일곱 성사" },
];

// ---------- 2.3 the branches of Protestantism, 1517–1600 (lut blue, ref red, ang dark) ----------
export const BRANCH = { run: 36, from: 1517, to: 1600 };
export const branchYear = c => BRANCH.from + (BRANCH.to - BRANCH.from) * arc(frac(c / BRANCH.run));
export const BRANCHES = {
  lut: { name: "루터교", title: "루터교회", sub: "독일, 스칸디나비아, 발트" },
  ref: { name: "개혁교", title: "개혁교회(칼뱅파)", sub: "취리히와 제네바에서 밖으로" },
  ang: { name: "성공회", title: "영국 국교회", sub: "군주가 최고 통치자" },
};
export const BRANCH_RULE = [
  { br: 'lut', name: "작센과 북부 독일", d0: 1520, d1: 1555, seed: [12.65, 51.87], where: t => t.country === 'Germany' && t.lat >= 50.3 && !westGer(t) },
  { br: 'lut', name: "프로이센 공국", d0: 1525, d1: 1526, seed: [20.51, 54.71], where: prussia },
  { br: 'lut', name: "리보니아", d0: 1523, d1: 1530, seed: [24.1, 56.95], where: is("에스토니아", "라트비아") },
  { br: 'lut', name: "스웨덴과 핀란드", d0: 1527, d1: 1544, seed: [18.07, 59.33], where: is("스웨덴", "핀란드") },
  { br: 'lut', name: "뷔르템베르크", d0: 1534, d1: 1536, seed: [9.18, 48.78], where: t => t.country === 'Germany' && IN(t, 7.5, 10.2, 48.3, 50.3) && !palat(t) },
  { br: 'lut', name: "덴마크와 노르웨이", d0: 1536, d1: 1537, seed: [12.57, 55.68], where: is("덴마크", "노르웨이") },
  { br: 'ref', name: "취리히, 베른, 바젤, 제네바", d0: 1523, d1: 1541, seed: [8.54, 47.37], where: t => t.country === 'Switzerland' && (t.lat > 47.1 || t.lon < 7.4) },
  { br: 'ref', name: "트란실바니아와 헝가리 동부", mixed: true, d0: 1545, d1: 1568, seed: [23.6, 46.77], where: t => (transyl(t) || (t.country === 'Hungary' && t.lon > 20.4)) && sparse(t) },
  { br: 'ref', name: "폴란드와 리투아니아 귀족", mixed: true, d0: 1550, d1: 1573, seed: [21.01, 52.23], where: t => ['Poland', "리투아니아"].includes(t.country) && !prussia(t) && sparse(t) },
  { br: 'ref', name: "프랑스의 위그노", mixed: true, d0: 1555, d1: 1572, seed: [-1.15, 46.16], where: t => t.country === 'France' && t.lat > 43 && t.lat < 46.6 && t.lon < 4.6 && sparse(t) },
  { br: 'ref', name: "스코틀랜드", d0: 1560, d1: 1561, seed: [-3.19, 55.95], where: t => t.country === 'United Kingdom' && t.lat >= 55 },
  { br: 'ref', name: "팔츠", d0: 1563, d1: 1564, seed: [8.69, 49.4], where: palat },
  { br: 'ref', name: "네덜란드 공화국", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("네덜란드") },
  { br: 'ang', name: "잉글랜드와 웨일스", d0: 1534, d1: 1559, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' && t.lat < 55 && t.lon > -5.4 },
];
// the radicals and the reformers' cities (kind: 'ana' Anabaptist, else the branch)
export const BRANCH_SITES = [
  { key: 'wittenberg', name: "비텐베르크", y: 1517, lon: 12.65, lat: 51.87, br: 'lut' },
  { key: 'zurich', name: "취리히", y: 1523, lon: 8.54, lat: 47.37, br: 'ref' },
  { key: 'zurich-ana', name: "최초의 성인 세례", y: 1525, lon: 8.54, lat: 47.37, br: 'ana' },
  { key: 'schleitheim', name: "슐라이트하임", y: 1527, lon: 8.48, lat: 47.75, br: 'ana' },
  { key: 'munster', name: "뮌스터", y: 1534, lon: 7.63, lat: 51.96, br: 'ana' },
  { key: 'geneva', name: "제네바", y: 1541, lon: 6.14, lat: 46.2, br: 'ref' },
  { key: 'edinburgh', name: "에든버러", y: 1560, lon: -3.19, lat: 55.95, br: 'ref' },
  { key: 'warsaw', name: "바르샤바", y: 1573, lon: 21.01, lat: 52.23, br: 'ref' },
];
export const branchNow = (br, y) => BRANCH_RULE.filter(r => r.br === br && r.d0 <= y).map(r => r.name);

// ---------- 2.4 the wars of religion, 1555–1648 ----------
export const WARS = { run: 40, from: 1555, to: 1648, recoil: 5 };
export const warYear = c => WARS.from + (WARS.to - WARS.from) * arc(frac(c / WARS.run), 0.03, 0.86, 0.92);
export const SIDES = {
  hab: { name: "합스부르크", title: "합스부르크 영토", sub: "에스파냐와 오스트리아 계열, 가톨릭 통일의 수호자" },
  dut: { name: "네덜란드", title: "네덜란드 공화국", sub: "1568년부터 펠리페 2세에 맞선 반란군, 1648년 독립" },
  ott: { name: "오스만", title: "오스만 제국", sub: "육지와 바다에서 합스부르크와 전쟁 중" },
};
export const WAR_RULE = [
  { side: 'hab', name: "에스파냐, 나폴리, 시칠리아, 사르데냐, 밀라노", d0: 1400, d1: 1400, seed: [-3.7, 40.42], where: t => t.country === 'Spain' || naples(t) || milan(t) },
  { side: 'hab', name: "에스파냐령 네덜란드와 프랑슈콩테", d0: 1400, d1: 1400, seed: [4.35, 50.85], where: t => t.country === 'Belgium' || franche(t) },
  { side: 'hab', name: "네덜란드 북부", d0: 1400, d1: 1400, e0: 1572, e1: 1581, seed: [4.16, 51.9], where: is("네덜란드") },
  { side: 'hab', name: "포르투갈", d0: 1580, d1: 1581, e0: 1640, e1: 1641, seed: [-9.14, 38.72], where: is("포르투갈") },
  { side: 'hab', name: "오스트리아, 보헤미아, 왕령 헝가리", d0: 1400, d1: 1400, seed: [16.37, 48.21], where: t => ['Austria', "슬로베니아", 'Czechia'].includes(t.country) || royalHungary(t) },
  { side: 'dut', name: "연합주", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("네덜란드") },
  { side: 'ott', name: "오스만 영토", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', 'Greece', "불가리아", "마케도니아", "세르비아", "코소보", "보스니아 헤르체고비나", "알바니아", "몬테네그로", "시리아", "레바논", "요르단", "이라크"].includes(t.country) || otHungary(t) || crimea(t) || (t.country === 'Algeria' && t.lat > 34.5) || (t.country === 'Romania' && !transyl(t)) || t.country === 'Moldova' },
  { side: 'ott', name: "키프로스", d0: 1570, d1: 1571, seed: [33.36, 35.18], where: is("키프로스", "북키프로스") },
  { side: 'ott', name: "튀니스", d0: 1574, d1: 1575, seed: [10.18, 36.8], where: is("튀니지") },
];
// win: 'pro' the side against the Habsburgs (Protestants, rebels, and Catholic France from 1635), 'cat' the Habsburg and
// Catholic side, null an event that is no battle (a massacre, a defenestration, a peace)
export const BATTLES = [
  { key: 'vassy', y: 1562, name: "바시", lon: 4.95, lat: 48.5, win: null, war: "프랑스 종교 전쟁", note: "기즈 공의 부하들이 예배 중인 위그노를 죽이다; 프랑스 종교 전쟁이 시작되다" },
  { key: 'heiligerlee', y: 1568, name: "헤일리헤를레", lon: 7.0, lat: 53.15, win: 'pro', war: "네덜란드 독립 전쟁", note: "루이 폰 나사우의 반란군이 에스파냐군을 꺾다: 네덜란드 독립 전쟁의 첫 승리" },
  { key: 'lepanto', y: 1571, name: "레판토", lon: 21.0, lat: 38.25, win: 'cat', war: "합스부르크-오스만 전쟁", note: "에스파냐와 베네치아가 이끈 신성 동맹의 갤리선들이 오스만 함대를 격파하다" },
  { key: 'bartholomew', y: 1572, name: "성 바르톨로메오 축일", lon: 2.35, lat: 48.86, win: null, war: "프랑스 종교 전쟁", note: "궁정이 부추긴 가톨릭 군중이 파리에서, 이어 지방에서 위그노를 학살하다" },
  { key: 'armada', y: 1588, name: "무적함대", lon: 1.6, lat: 50.9, win: 'pro', war: "영국·에스파냐 전쟁", note: "펠리페 2세의 함대가 잉글랜드에 군대를 실어 나르지 못하고 스코틀랜드와 아일랜드를 돌아 귀환하다 난파하다" },
  { key: 'nantes', y: 1598, name: "낭트", lon: -1.55, lat: 47.22, win: null, war: "프랑스 종교 전쟁", note: "앙리 4세의 칙령이 위그노에게 정해진 곳과 요새 도시에서 예배의 자유를 허락하다" },
  { key: 'prague', y: 1618, name: "프라하", lon: 14.42, lat: 50.09, win: null, war: "삼십 년 전쟁", note: "보헤미아 개신교 귀족들이 황제의 대리인 둘과 그 서기를 프라하 성의 창밖으로 내던지다: 반란이 시작되다" },
  { key: 'whitemountain', y: 1620, name: "백산", lon: 14.32, lat: 50.08, win: 'cat', war: "삼십 년 전쟁", note: "황제와 가톨릭 동맹의 군대가 보헤미아 반란군을 격파하다; 보헤미아가 다시 가톨릭이 되다" },
  { key: 'lutter', y: 1626, name: "루터", lon: 10.27, lat: 51.98, win: 'cat', war: "삼십 년 전쟁", note: "틸리의 가톨릭 동맹군이 덴마크의 크리스티안 4세를 꺾다" },
  { key: 'breitenfeld', y: 1631, name: "브라이텐펠트", lon: 12.37, lat: 51.4, win: 'pro', war: "삼십 년 전쟁", note: "부분적으로 가톨릭 프랑스의 자금을 받은 스웨덴의 구스타브 아돌프가 틸리를 대파하다" },
  { key: 'lutzen', y: 1632, name: "뤼첸", lon: 12.14, lat: 51.24, win: 'pro', war: "삼십 년 전쟁", note: "스웨덴군이 발렌슈타인을 꺾지만 구스타브 아돌프가 전사하다" },
  { key: 'nordlingen', y: 1634, name: "네르틀링겐", lon: 10.49, lat: 48.85, win: 'cat', war: "삼십 년 전쟁", note: "에스파냐군과 황제군이 스웨덴군을 궤멸시키다; 프랑스가 1635년 공공연히 참전하다" },
  { key: 'rocroi', y: 1643, name: "로크루아", lon: 4.52, lat: 49.93, win: 'pro', war: "프랑스-에스파냐 전쟁", note: "가톨릭 프랑스가 에스파냐 보병을 꺾다: 가톨릭 강국이 합스부르크를 이기다" },
  { key: 'westphalia', y: 1648, name: "베스트팔렌", lon: 7.85, lat: 52.12, win: null, war: "삼십 년 전쟁", note: "뮌스터와 오스나브뤼크에서 체결된 조약들이 삼십 년 전쟁과 팔십 년 전쟁을 끝내다" },
];
export const battleAt = y => { let b = null; for (const v of BATTLES) if (v.y <= y + 1e-6) b = v; return b; };
// the Armada's course: Lisbon, up the Channel, round Scotland and Ireland (the wrecks on the Irish coast)
export const ARMADA_ROUTE = [[-9.3, 38.6], [-9.8, 42.5], [-6.5, 48.2], [-3.5, 50.0], [1.6, 50.9], [3.0, 53.5], [2.0, 57.5], [-2.0, 59.6], [-7.5, 58.5], [-10.5, 55.0], [-10.8, 52.0]];
export const ARMADA = { from: 1588, to: 1589 };

// ---------- 2.5 the Council of Trent, 1545–1563, and the Jesuits ----------
export const TRENT = { run: 36, from: 1545, to: 1563, sessions: 25, opened: "1545년 12월 13일", closed: "1563년 12월 4일" };
// the council's three periods, and the sessions each held (9 and 10 at Bologna, 1547)
export const PERIODS = [{ a: 1545.95, b: 1547.4, s: [1, 10], pope: "바오로 3세" }, { a: 1551.3, b: 1552.3, s: [11, 16], pope: "율리오 3세" }, { a: 1562.05, b: 1563.95, s: [17, 25], pope: "비오 4세" }];
// the sessions the pages name, with the decree each passed
export const DECREES = [
  { s: 4, y: 1546.27, name: "성경과 전통; 라틴어 불가타 성경이 권위 있는 성경" },
  { s: 6, y: 1547.03, name: "칭의: 하느님의 은총으로 믿음 안에서 받고 선행으로 이루어 감" },
  { s: 7, y: 1547.17, name: "일곱 성사" },
  { s: 13, y: 1551.78, name: "성체성사: 실체 변화" },
  { s: 22, y: 1562.7, name: "미사는 희생 제사" },
  { s: 23, y: 1563.54, name: "사제를 양성하는 신학교를 모든 교구에 설치" },
  { s: 25, y: 1563.92, name: "연옥, 성인, 성상, 면죄부(판매의 남용은 단죄됨)" },
];
export const trentYear = c => TRENT.from + (TRENT.to + 1 - TRENT.from) * arc(frac(c / TRENT.run), 0.03, 0.85, 0.93);
// the session reached in a year: through each period the sessions are spread evenly
export const sessionAt = y => { let n = 0; for (const p of PERIODS) n = y >= p.b ? p.s[1] : y > p.a ? Math.max(n, p.s[0] - 1 + Math.floor((p.s[1] - p.s[0] + 1) * (y - p.a) / (p.b - p.a))) : n; return n; };
export const inSession = y => PERIODS.findIndex(p => y >= p.a && y < p.b);
export const decreeAt = y => { let d = null; for (const v of DECREES) if (v.y <= y) d = v; return d; };
export const JESUITS = { walkers: 6, routes: ["아시아(1542년 고아, 1549년 일본)", "아메리카", "개신교 유럽"] };
export const jesuitU = (c, k) => frac(2 * c / TRENT.run + k / JESUITS.walkers);

// ---------- 2.6 society: a year in a town, by its calendar ----------
export const YEAR = { run: 24 };
export const MONTHS = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];
export const monthOf = c => 12 * frac(c / YEAR.run);   // 0 → 12 over the run
// the season each month belongs to, on the religious and agricultural calendar
export const SEASONS = [
  { a: 0, b: 1.2, name: "겨울: 실내에서 실을 잣고 타작함" }, { a: 1.2, b: 2, name: "사순절 전의 사육제" }, { a: 2, b: 3.4, name: "사순절: 금식, 잔치 없음" },
  { a: 3.4, b: 5.5, name: "부활절과 파종" }, { a: 5.5, b: 6, name: "성 요한 전야(하지) 모닥불" }, { a: 6, b: 7, name: "건초 만들기" },
  { a: 7, b: 9, name: "수확" }, { a: 9, b: 10.5, name: "추수 잔치와 교구 수호성인 축일" }, { a: 10.5, b: 12, name: "대림절, 이어 성탄절" },
];
export const seasonAt = m => SEASONS.find(s => m >= s.a && m < s.b) || SEASONS[0];
export const carnival = m => smooth(1.15, 1.35, m) * (1 - smooth(1.85, 2.05, m));
export const harvest = m => smooth(6.9, 7.2, m) * (1 - smooth(8.8, 9.1, m));
export const ESTATES = [
  { key: 'clergy', name: "제1신분: 성직자", n: 2, note: "교회 법정, 십일조, 많은 세금 면제" },
  { key: 'nobles', name: "제2신분: 귀족", n: 4, note: "토지, 작위, 관직, 직접세 면제" },
  { key: 'commons', name: "제3신분: 그 밖의 모든 사람", n: 9, note: "농민(대다수), 장인, 상인: 이들이 세금을 냈다" },
];

// ---------- 2.7 art: Renaissance balance, Mannerist distortion, Baroque drama ----------
export const ARTS = { run: 24 };
export const stretch = c => sweep(c, 1, 1.55, ARTS.run);   // the Mannerist figure elongates and returns
export const twist = c => sweep(c, 0, 0.9, ARTS.run);       // and twists
export const rise = c => arc(frac(c / ARTS.run), 0.05, 0.6, 0.9);   // the baldachin's canopy comes down onto its columns

// ---------- 2.8 causation: causes, the Reformation, its effects ----------
export const CAUSE = { run: 24, pulses: 3 };
// col: 0 the long-term causes, 1 the break, 2 the effects, 3 the outcome. kind: 'rel' (red) religious, 'pol' (blue) political and economic
export const NODES = [
  { key: 'abuses', col: 0, row: 0, kind: 'rel', name: "교회의 폐단", note: "면죄부, 성직 매매, 부재 성직자와 세속적인 성직자, 르네상스 교황들" },
  { key: 'humanism', col: 0, row: 1, kind: 'rel', name: "그리스도교 인문주의", note: "에라스뮈스의 그리스어 신약성경(1516): 원전으로 돌아가라" },
  { key: 'press', col: 0, row: 2, kind: 'rel', name: "인쇄기", note: "값싼 소책자와 자국어 성경이 사상을 빠르게 퍼뜨림" },
  { key: 'princes', col: 0, row: 3, kind: 'pol', name: "제후들의 야심", note: "교회 땅, 수입, 황제와 교황으로부터의 독립" },
  { key: 'rivals', col: 0, row: 4, kind: 'pol', name: "합스부르크의 경쟁자들", note: "프랑스와 오스만이 카를 5세가 루터파를 짓누르지 못하게 함" },
  { key: 'luther', col: 1, row: 2, kind: 'rel', name: "루터의 결별, 1517–1521", note: "논제, 1520년의 논문들, 보름스 제국 의회" },
  { key: 'churches', col: 2, row: 0.5, kind: 'pol', name: "국가 교회", note: "제후, 왕, 도시 참사회가 종교를 장악하다" },
  { key: 'radicals', col: 2, row: 1.75, kind: 'rel', name: "급진파와 반란", note: "재세례파; 농민 전쟁, 1524–1525" },
  { key: 'catholic', col: 2, row: 3, kind: 'rel', name: "가톨릭 개혁", note: "트렌토와 예수회: 분열을 고착시킨 쇄신" },
  { key: 'wars', col: 2, row: 4.25, kind: 'pol', name: "종교 전쟁", note: "프랑스, 네덜란드, 삼십 년 전쟁" },
  { key: 'westphalia', col: 3, row: 2.4, kind: 'pol', name: "베스트팔렌, 1648", note: "주권 국가; 하나의 그리스도교 세계라는 이상의 종말" },
];
export const EDGES = [['abuses', 'luther'], ['humanism', 'luther'], ['press', 'luther'], ['princes', 'luther'], ['rivals', 'luther'],
  ['luther', 'churches'], ['luther', 'radicals'], ['luther', 'catholic'], ['luther', 'wars'], ['princes', 'churches'], ['rivals', 'wars'],
  ['churches', 'westphalia'], ['catholic', 'westphalia'], ['wars', 'westphalia']];
export const pulseU = (c, k) => frac(c / CAUSE.run * 2 + k / CAUSE.pulses);
export const PRACTICE = {};   // the paid questions are in problems/reformation.mjs
