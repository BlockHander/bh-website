// Renaissance and exploration, c. 1450–1648: every date, number and name the pages, plates, readouts and questions use,
// and the clock of each scene. Pure functions; every loop closes on its scene's run (40 s unless said). Sources are noted
// line by line (Britannica unless said); where historians disagree the page says "about" or "estimates vary".
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const RUN = 40;
export const PERIOD = { from: 1450, to: 1648 };
export const EXAM = '10–15%';

// ---------- the cover and 1.5: Europe year by year on the europe map ----------
// pow: mon the new monarchies (red: Spain, France, England, Portugal); div the divided lands (blue: the Holy Roman
// Empire's many states and the Italian states); ott the Ottoman Empire (dark). Each region spreads from its seed between
// d0 and d1. Regions are modern countries cut by [lon, lat] boxes: a schematic of rule, not a survey. The first rule
// that holds a tile owns it, so the small regions come before the country that contains them.
export const COVER = { run: RUN };
export const coverYear = c => PERIOD.from + (PERIOD.to - PERIOD.from) * arc(frac(c / COVER.run));
const FR = (f) => t => t.country === 'France' && f(t), ES = f => t => t.country === 'Spain' && f(t), UK = f => t => t.country === 'United Kingdom' && f(t);
export const RULE = [
  // Spain: Castile and Aragon joined by the marriage of Isabella and Ferdinand (1469; Ferdinand king of Aragon 1479)
  { pow: 'mon', name: "그라나다", d0: 1492, d1: 1492, seed: [-3.6, 37.18], where: ES(t => t.lat < 37.7 && t.lon > -5.3 && t.lon < -1.7) },   // falls 2 January 1492
  { pow: 'mon', name: "나바라", d0: 1512, d1: 1512, seed: [-1.65, 42.8], where: ES(t => t.lon > -2.5 && t.lon < -1.0 && t.lat > 42.0 && t.lat < 43.4) },
  { pow: 'mon', name: "아라곤 왕국", d0: 1479, d1: 1479, seed: [-0.9, 41.65], where: ES(t => (t.lon > -1.2 && t.lat > 38.3) || (t.lon > -2.0 && t.lat > 40.4)) },
  { pow: 'mon', name: "카스티야", d0: 1400, d1: 1400, seed: [-4.0, 39.9], where: t => t.country === 'Spain' },
  { pow: 'mon', name: 'Portugal', d0: 1400, d1: 1400, seed: [-9.1, 38.7], where: t => t.country === 'Portugal' },
  // France: the crown gathers in the great fiefs
  { pow: 'div', name: "코르시카(제노바)", d0: 1400, d1: 1400, seed: [9.1, 42.2], where: FR(t => t.lon > 8.3) },
  { pow: 'div', name: "사부아", d0: 1400, d1: 1400, seed: [6.2, 45.6], where: FR(t => (t.lon > 5.8 && t.lat > 45.0 && t.lat < 46.5) || (t.lon > 6.8 && t.lat < 44.3)) },
  { pow: 'div', name: "알자스", d0: 1400, d1: 1400, lost: [1648, 'mon'], seed: [7.75, 48.58], where: FR(t => t.lon > 6.9 && t.lat > 47.4 && t.lat < 49.1) },   // Habsburg rights in Alsace to France at Westphalia
  { pow: 'div', name: "프랑슈콩테", d0: 1400, d1: 1400, seed: [6.0, 47.2], where: FR(t => t.lon > 5.2 && t.lat > 46.3 && t.lat < 48.0) },   // Spanish Habsburg until 1678
  { pow: 'div', name: "로렌", d0: 1400, d1: 1400, seed: [6.2, 48.7], where: FR(t => t.lon > 5.5 && t.lat >= 48.0) },
  { pow: 'mon', name: "부르고뉴", d0: 1477, d1: 1477, seed: [5.04, 47.32], where: FR(t => t.lon > 3.3 && t.lon < 5.5 && t.lat > 46.2 && t.lat < 48.0) },   // Louis XI seizes the duchy after Charles the Bold dies, 1477
  { pow: 'mon', name: "프로방스", d0: 1481, d1: 1481, seed: [5.45, 43.53], where: FR(t => t.lon > 4.6 && t.lat < 44.6) },
  { pow: 'mon', name: "브르타뉴", d0: 1491, d1: 1491, seed: [-1.68, 48.11], where: FR(t => t.lon < -1.0 && t.lat > 47.0) },   // Anne of Brittany marries Charles VIII, 1491
  { pow: 'mon', name: "가스코뉴", d0: 1453, d1: 1453, seed: [-0.58, 44.84], where: FR(t => t.lon < 0.8 && t.lat < 45.6 && t.lat > 43.2) },   // Bordeaux falls: the Hundred Years' War ends, 1453
  { pow: 'mon', name: 'France', d0: 1400, d1: 1400, seed: [2.35, 48.85], where: t => t.country === 'France' && t.lat > 41 },
  // the British Isles
  { pow: 'mon', name: "스코틀랜드", d0: 1603, d1: 1603, seed: [-3.19, 55.95], where: UK(t => t.lat > 55.3 || (t.lat > 54.95 && t.lon < -3.0)) },   // James VI becomes James I: the Union of the Crowns
  { pow: 'mon', name: 'Ireland', d0: 1541, d1: 1603, seed: [-6.26, 53.35], where: t => t.country === 'Ireland' || (t.country === 'United Kingdom' && t.lon < -5.4 && t.lat > 54.0) },   // Kingdom of Ireland 1541; Tudor conquest complete 1603
  { pow: 'mon', name: "잉글랜드와 웨일스", d0: 1400, d1: 1400, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' },
  // the divided lands
  { pow: 'div', name: "신성 로마 제국", d0: 1400, d1: 1400, seed: [10.9, 48.4], where: t => ["독일", "오스트리아", "체코", "스위스", "네덜란드", "벨기에", "슬로베니아"].includes(t.country) },
  { pow: 'div', name: "이탈리아 국가들", d0: 1400, d1: 1400, seed: [11.25, 43.77], where: t => t.country === 'Italy' },
  // the Ottomans
  { pow: 'ott', name: "오스만의 루멜리아와 아나톨리아", d0: 1400, d1: 1400, seed: [28.98, 41.0], where: t => ["튀르키예", "불가리아", "마케도니아"].includes(t.country) || (t.country === 'Greece' && t.lat > 35.7) },
  { pow: 'ott', name: 'Kosovo', d0: 1455, d1: 1455, seed: [21.2, 42.66], where: t => t.country === 'Kosovo' },
  { pow: 'ott', name: 'Serbia', d0: 1459, d1: 1459, seed: [20.46, 44.8], where: t => t.country === 'Serbia' },
  { pow: 'ott', name: "보스니아", d0: 1463, d1: 1463, seed: [18.4, 43.85], where: t => t.country === 'Bosnia and Herz.' },
  { pow: 'ott', name: "크림반도", d0: 1475, d1: 1475, seed: [34.1, 44.95], where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4 },   // the khanate a vassal, Caffa taken 1475
  { pow: 'ott', name: 'Albania', d0: 1479, d1: 1479, seed: [19.8, 41.33], where: t => t.country === 'Albania' },
  { pow: 'ott', name: 'Montenegro', d0: 1499, d1: 1499, seed: [19.26, 42.44], where: t => t.country === 'Montenegro' },
  { pow: 'ott', name: "시리아", d0: 1516, d1: 1517, seed: [36.3, 33.5], where: t => ["시리아", "레바논", "요르단"].includes(t.country) },
  { pow: 'ott', name: "알제", d0: 1516, d1: 1529, seed: [3.06, 36.75], where: t => t.country === 'Algeria' },
  { pow: 'ott', name: 'Hungary', d0: 1526, d1: 1541, seed: [18.7, 45.98], where: t => t.country === 'Hungary' && t.lat < 47.9 },   // Mohács 1526; Buda taken 1541
  { pow: 'ott', name: 'Iraq', d0: 1534, d1: 1536, seed: [44.4, 33.3], where: t => t.country === 'Iraq' },
  { pow: 'ott', name: 'Cyprus', d0: 1571, d1: 1571, seed: [33.4, 35.15], where: t => t.country === 'Cyprus' || t.country === 'N. Cyprus' },
  { pow: 'ott', name: "튀니스", d0: 1574, d1: 1574, seed: [10.18, 36.8], where: t => t.country === 'Tunisia' },
];
export const POW = { mon: "신흥 군주국", div: "분열된 땅들", ott: "오스만 제국" };
export const HUE = { mon: 'red', div: 'blue', ott: 'dark' };
export const EVENTS = [
  { y: 1453, text: "오스만이 콘스탄티노폴리스를 차지하다. 백년 전쟁이 끝나다" },
  { y: 1455, text: "구텐베르크 성경이 마인츠에서 인쇄되다(1455년경)" },
  { y: 1469, text: "카스티야의 이사벨이 아라곤의 페르난도와 결혼하다" },
  { y: 1477, text: "프랑스의 루이 11세가 부르고뉴를 차지하다" },
  { y: 1485, text: "헨리 7세가 튜더 왕조를 열다" },
  { y: 1492, text: "그라나다가 함락되다. 콜럼버스가 카스티야를 위해 출항하다" },
  { y: 1494, text: "프랑스가 이탈리아를 침공하다. 토르데시야스 조약" },
  { y: 1498, text: "다 가마가 바닷길로 인도에 도착하다" },
  { y: 1513, text: "마키아벨리가 군주론을 쓰다" },
  { y: 1517, text: "루터가 아흔다섯 개조 반박문을 게시하다" },
  { y: 1526, text: "오스만이 모하치에서 승리하다" },
  { y: 1534, text: "수장령: 헨리 8세가 잉글랜드 교회의 수장이 되다" },
  { y: 1555, text: "아우크스부르크 평화 조약" },
  { y: 1571, text: "오스만이 키프로스를 차지하다. 레판토" },
  { y: 1588, text: "에스파냐 무적 함대가 실패하다" },
  { y: 1598, text: "낭트 칙령" },
  { y: 1603, text: "스코틀랜드의 제임스 6세가 잉글랜드의 제임스 1세가 되다" },
  { y: 1609, text: "암스테르담 은행이 세워지다" },
  { y: 1618, text: "삼십 년 전쟁이 시작되다" },
  { y: 1648, text: "베스트팔렌 조약" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
// pins on the cover: centres of the Renaissance and of the new trade, rising in their year
export const HUBS = [
  { key: 'florence', name: "피렌체", y: 1450, lon: 11.25, lat: 43.77, what: "메디치 은행과 르네상스" },
  { key: 'mainz', name: "마인츠", y: 1455, lon: 8.27, lat: 50.0, what: "구텐베르크의 인쇄기(1455년경)" },
  { key: 'venice', name: "베네치아", y: 1494, lon: 12.34, lat: 45.44, what: "알두스 출판사(1494년경부터)" },
  { key: 'lisbon', name: "리스본", y: 1497, lon: -9.14, lat: 38.72, what: "다 가마가 인도로 출항, 1497" },
  { key: 'seville', name: "세비야", y: 1503, lon: -5.98, lat: 37.39, what: "무역관(카사 데 콘트라타시온), 1503" },
  { key: 'rome', name: "로마", y: 1506, lon: 12.48, lat: 41.9, what: "새 성 베드로 대성당 착공, 1506" },
  { key: 'antwerp', name: "안트베르펜", y: 1531, lon: 4.4, lat: 51.22, what: "새 거래소, 1531" },
  { key: 'london', name: "런던", y: 1600, lon: -0.13, lat: 51.5, what: "동인도 회사, 1600" },
  { key: 'amsterdam', name: "암스테르담", y: 1609, lon: 4.9, lat: 52.37, what: "암스테르담 은행, 1609" },
];

// ---------- 1.5 new monarchies: where the crowns took hold of tax, army, law and church ----------
export const MON = [
  { key: 'inquisition', name: "에스파냐 종교 재판소", y: 1478, lon: -5.98, lat: 37.39, text: "페르난도와 이사벨의 요청으로 교황 칙서에 의해 설립, 1478. 첫 재판소는 세비야에서 열렸다, 1480" },
  { key: 'granada', name: "그라나다 함락", y: 1492, lon: -3.6, lat: 37.18, text: "에스파냐의 마지막 이슬람 왕국이 무너지다. 세례를 거부한 유대인은 같은 해 추방되다" },
  { key: 'bologna', name: "볼로냐 정교 협약", y: 1516, lon: 11.34, lat: 44.49, text: "교황 레오 10세가 프랑수아 1세에게 프랑스의 주교와 수도원장을 임명하게 하다" },
  { key: 'prince', name: "군주론", y: 1513, lon: 11.25, lat: 43.77, text: "피렌체에서 관직을 잃은 마키아벨리가 권력의 지침서를 쓰다(1532년 인쇄)" },
  { key: 'supremacy', name: "수장령", y: 1534, lon: -0.13, lat: 51.5, text: "의회가 헨리 8세를 잉글랜드 교회의 최고 수장으로 삼다" },
  { key: 'augsburg', name: "아우크스부르크 평화 조약", y: 1555, lon: 10.9, lat: 48.37, text: "독일 제후는 저마다 자기 영지에서 루터파나 가톨릭을 고른다" },
  { key: 'bodin', name: "보댕의 국가론 6권", y: 1576, lon: 2.35, lat: 48.85, text: "장 보댕이 주권을 정의하다. 공동체의 절대적이고 영속적인 권력" },
  { key: 'nantes', name: "낭트 칙령", y: 1598, lon: -1.55, lat: 47.22, text: "앙리 4세가 위그노에게 정해진 곳에서의 예배의 자유를 허락하다" },
];
export const MON_FACTS = { starChamber: 1487, bookOfPrayer: 1549, henry7: 1485, elizabeth: [1558, 1603], francis1: [1515, 1547], isabella: [1474, 1504], ferdinand: [1479, 1516], bodin: 1576, grotius: 1625 };

// ---------- 1.1 context: a chart of years, ideas above the line, power below; before 1450 in grey ----------
export const CTX = { run: RUN, from: 1300, to: 1650 };
export const ctxYear = c => CTX.from + (CTX.to - CTX.from) * arc(frac(c / CTX.run), 0.03, 0.85, 0.9);
export const IDEAS = [
  { key: 'petrarch', a: 1304, b: 1374, name: "페트라르카", text: "사라진 라틴어 문헌을 찾아 나선 시인이자 학자" },
  { key: 'schism', a: 1378, b: 1417, name: "교회 대분열", text: "경쟁하는 교황이 둘, 이어 셋. 콘스탄츠 공의회에서 끝났다" },
  { key: 'dome', a: 1420, b: 1436, name: "브루넬레스키의 돔", text: "피렌체 대성당의 돔" },
  { key: 'bible', a: 1454, b: 1455, name: "구텐베르크 성경", text: "유럽에서 움직이는 금속 활자로 인쇄한 최초의 위대한 책" },
  { key: 'david', a: 1501, b: 1504, name: "미켈란젤로의 다비드", text: "피렌체 공화국을 위해 조각되었다" },
  { key: 'sistine', a: 1508, b: 1512, name: "시스티나 천장화", text: "교황 율리우스 2세를 위해 미켈란젤로가 그렸다" },
  { key: 'utopia', a: 1516, b: 1516, name: "유토피아, 그리스어 신약 성경", text: "토머스 모어의 유토피아와 에라스뮈스의 그리스어 신약 성경" },
  { key: 'luther', a: 1517, b: 1521, name: "루터", text: "아흔다섯 개조 반박문, 1517. 1521년 파문" },
  { key: 'trent', a: 1545, b: 1563, name: "트리엔트 공의회", text: "가톨릭 교회가 개신교에 답하다" },
];
export const POWER = [
  { key: 'hundred', a: 1337, b: 1453, name: "백년 전쟁", text: "잉글랜드와 프랑스" },
  { key: 'plague', a: 1347, b: 1351, name: "흑사병", text: "유럽 인구의 어쩌면 삼분의 일이 죽는다(추정치는 다양하다)" },
  { key: 'const', a: 1453, b: 1453, name: "콘스탄티노폴리스의 함락", text: "오스만이 비잔티움 제국을 끝내다" },
  { key: 'columbus', a: 1492, b: 1493, name: "콜럼버스", text: "카스티야를 위한 최초의 대서양 횡단 항해" },
  { key: 'italian', a: 1494, b: 1559, name: "이탈리아 전쟁", text: "프랑스와 에스파냐가 이탈리아를 두고 싸우다" },
  { key: 'mexico', a: 1519, b: 1521, name: "멕시코 정복", text: "코르테스와 원주민 동맹군이 테노치티틀란을 차지하다" },
  { key: 'augsburg', a: 1555, b: 1555, name: "아우크스부르크 평화 조약", text: "독일 제후들이 자기 영지의 종교를 고르다" },
  { key: 'dutch', a: 1568, b: 1648, name: "네덜란드 독립 전쟁", text: "북부 네덜란드가 에스파냐에서 떨어져 나오다" },
  { key: 'thirty', a: 1618, b: 1648, name: "삼십 년 전쟁", text: "베스트팔렌 조약으로 끝나다" },
];
export const ctxNow = y => [...IDEAS, ...POWER].filter(e => e.a <= y && y <= e.b + 0.5);
export const CONTEXT = { plague: "어쩌면 삼분의 일", constantinople: 1453, schism: [1378, 1417] };

// ---------- 1.2 perspective: Alberti's window. The eye at height EYE, D in front of the picture plane (z = 0); the floor
// runs back from it in square tiles. A floor point (x, 0, −d) seen through the plane lands at x′ = x·D/(D + d),
// y′ = EYE·d/(D + d): every orthogonal (a line straight back, x fixed) runs to the vanishing point (0, EYE). ----------
export const PERSP = { run: 20, eye: 1.6, D: 4, cols: 6, rows: 8, tile: 1 };
export const project = (x, d) => { const t = PERSP.D / (PERSP.D + d); return [x * t, PERSP.eye * (1 - t)]; };
// the ray walks back along the right-hand orthogonal, a row at a time, twice a run
export const perspD = c => PERSP.rows * smooth(0.05, 0.85, frac(2 * c / PERSP.run));
export const HUMANISTS = [
  { name: "페트라르카", life: '1304–1374', work: "키케로의 편지를 모으고 필사했다. 인문주의의 아버지라 불린다" },
  { name: "레오나르도 브루니", life: "1370–1444년경", work: "피렌체의 서기장. 피렌체 민중사. 시민적 인문주의" },
  { name: "레온 바티스타 알베르티", life: '1404–1472', work: "회화론(1435): 원근법의 규칙" },
  { name: "로렌초 발라", life: "1407–1457년경", work: "콘스탄티누스의 기증이 위조임을 증명했다(1440)" },
  { name: "마르실리오 피치노", life: '1433–1499', work: "메디치가를 위해 플라톤을 라틴어로 번역했다" },
  { name: "피코 델라 미란돌라", life: '1463–1494', work: "인간의 존엄성에 관한 연설(1486)" },
  { name: "발다사레 카스틸리오네", life: '1478–1529', work: "궁정인(1528)" },
];
export const ARTISTS = [
  { name: "필리포 브루넬레스키", life: '1377–1446', work: "피렌체 대성당의 돔. 선원근법을 보여 주었다(1415–1420년경)" },
  { name: "도나텔로", life: "1386–1466년경", work: "청동 다비드, 고대 이후 최초의 독립 나체상" },
  { name: "마사초", life: '1401–1428', work: "삼위일체(1427년경), 엄격한 원근법으로 그림" },
  { name: "레오나르도 다 빈치", life: '1452–1519', work: "최후의 만찬(1495–1498년경)" },
  { name: "미켈란젤로", life: '1475–1564', work: "다비드(1501–1504), 시스티나 예배당 천장화(1508–1512)" },
  { name: "라파엘로", life: '1483–1520', work: "아테네 학당(1509–1511), 교황 율리우스 2세를 위해" },
  { name: "안드레아 팔라디오", life: '1508–1580', work: "로마 모델에 바탕을 둔 별장. 건축 4서(1570)" },
];

// ---------- 1.3 the Northern Renaissance: centres on the europe map, and the travels that joined them ----------
export const NORTH = [
  { key: 'n-florence', name: "피렌체", side: 'it', lon: 11.25, lat: 43.77, who: "시작된 곳" },
  { key: 'n-venice', name: "베네치아", side: 'it', lon: 12.34, lat: 45.44, who: "인쇄업자, 화가, 알두스 출판사" },
  { key: 'n-rome', name: "로마", side: 'it', lon: 12.48, lat: 41.9, who: "르네상스 교황들" },
  { key: 'n-bruges', name: "브뤼허", side: 'no', lon: 3.22, lat: 51.21, who: "얀 판 에이크(1441년 사망): 유화, 세밀하게 관찰한 묘사" },
  { key: 'n-nuremberg', name: "뉘른베르크", side: 'no', lon: 11.08, lat: 49.45, who: "알브레히트 뒤러(1471–1528): 판화와 목판화" },
  { key: 'n-rotterdam', name: "로테르담", side: 'no', lon: 4.48, lat: 51.92, who: "에라스뮈스(1466–1536년경)가 여기서 태어났다" },
  { key: 'n-basel', name: "바젤", side: 'no', lon: 7.59, lat: 47.56, who: "프로벤이 인쇄한 에라스뮈스의 그리스어 신약 성경, 1516" },
  { key: 'n-london', name: "런던", side: 'no', lon: -0.13, lat: 51.5, who: "토머스 모어, 유토피아(1516)" },
  { key: 'n-antwerp', name: "안트베르펜", side: 'no', lon: 4.4, lat: 51.22, who: "대 피터르 브뤼헐(1525–1569년경): 농민의 삶" },
  { key: 'n-alcala', name: "알칼라", side: 'no', lon: -3.36, lat: 40.48, who: "시스네로스 추기경의 대학. 콤플루텐세 다국어 성경(1514–1517 인쇄)" },
  { key: 'n-bordeaux', name: "보르도", side: 'no', lon: -0.58, lat: 44.84, who: "몽테뉴, 수상록(1580)" },
  { key: 'n-amsterdam', name: "암스테르담", side: 'no', lon: 4.9, lat: 52.37, who: "렘브란트(1606–1669): 빛과 그림자 속의 평범한 사람들" },
];
export const TRAVELS = [
  { key: 'durer', who: "뒤러", text: "뉘른베르크에서 베네치아로, 1494–1495(그리고 다시 1505–1507)", pal: 'red', u: [0.04, 0.3],
    pts: [[11.08, 49.45], [11.5, 47.6], [11.9, 46.4], [12.34, 45.44]] },
  { key: 'erasmus', who: "에라스뮈스", text: "이탈리아, 1506–1509(1508년 베네치아에서 인쇄업자 알두스와), 이어 런던으로, 1509", pal: 'red', u: [0.3, 0.6],
    pts: [[12.34, 45.44], [9.5, 46.2], [7.6, 47.56], [6, 49.6], [4.4, 50.85], [1.8, 51], [-0.13, 51.5]] },
  { key: 'printers', who: "독일 인쇄업자들", text: "라인란트에서 로마 근처 수비아코로, 1465: 이탈리아 최초의 인쇄소", pal: 'blue', u: [0.6, 0.86],
    pts: [[8.27, 50.0], [8.6, 47.4], [9.6, 45.5], [11.2, 43.8], [13.1, 41.92]] },
];
export const travelU = (c, i) => { const [a, b] = TRAVELS[i].u; return smooth(a, b, frac(c / RUN)); };
export const travelWipe = c => smooth(0.9, 0.98, frac(c / RUN));
export const travelNow = c => { const u = frac(c / RUN); let k = 0; TRAVELS.forEach((v, i) => { if (u >= v.u[0]) k = i; }); return TRAVELS[k]; };
export const ERASMUS = { folly: 1511, greekNT: 1516 };

// ---------- 1.4 printing: a hand press, one impression per cycle ----------
// phases of a cycle (fractions): ink the type, lay the sheet, run the bed in, pull the bar, run out, lift the sheet
export const PRESS = { cycle: 10, run: 40 };
export const pressU = c => frac(c / PRESS.cycle);
export const pressPhase = u => u < 0.18 ? "활자에 잉크 바르기" : u < 0.32 ? "종이 얹기" : u < 0.42 ? "판대 밀어 넣기" : u < 0.62 ? "막대 당기기" : u < 0.74 ? "판대 빼내기" : "인쇄된 종이 들어 올리기";
export const pressCount = c => Math.floor(frac(c / PRESS.run) * PRESS.run / PRESS.cycle) + (pressU(c) >= 0.62 ? 1 : 0);   // 1–4 a run
// Spread of printing (Wikipedia, "Spread of the printing press"; first known printing in each town)
export const SPREAD = [
  { town: "마인츠", y: '1450s', who: "요하네스 구텐베르크" }, { town: "수비아코", y: '1465', who: "독일에서 온 스웨인하임과 판나르츠" },
  { town: "로마", y: '1467', who: "같은 동업자들" }, { town: "베네치아", y: '1469', who: "슈파이어의 요한" },
  { town: "파리", y: '1470', who: "소르본의 인쇄소" }, { town: "크라쿠프", y: '1473', who: '' },
  { town: "웨스트민스터", y: '1476', who: "윌리엄 캑스턴, 잉글랜드 최초의 인쇄업자" }, { town: "리스본", y: '1489', who: '' },
];
export const PRINT = { bible: "1455년경", towns: "약 240에서 270", copies: "20백만 이상", impressions: "1,500에서 3,600", caxtonChaucer: "1476년경" };

// ---------- 1.6 the caravel: what let it sail the open ocean, tacking into the wind ----------
export const SHIP = { run: 20 };
// heading swings across the wind: one tack each half run; the yard and the rudder follow
export const tack = c => Math.sin(TAU * c / SHIP.run);
export const TECHS = [
  { key: 'compass', name: "자침 나침반", from: "중국(1100년경에는 바다에서 사용됨)", use: "어떤 날씨에도 일정한 침로" },
  { key: 'rudder', name: "선미 중앙타", from: "처음엔 중국, 북유럽에는 1200년경까지", use: "큰 선체를 선미에서 조종하기" },
  { key: 'lateen', name: "삼각돛 장치", from: "인도양과 지중해", use: "바람에 더 가깝게 나아가는 삼각형 돛" },
  { key: 'astrolabe', name: "아스트롤라베와 사분의", from: "그리스, 이어 이슬람의 천문학", use: "태양이나 북극성의 높이: 위도" },
  { key: 'portolan', name: "포르톨라노 해도", from: "1200년대 후반부터의 지중해 지도 제작자들", use: "해안, 항구, 나침반 방위" },
  { key: 'guns', name: "화포와 화약", from: "중국에서 온 화약, 유럽에서 주조한 대포", use: "바다에서, 그리고 요새를 상대로 한 화력" },
];

// ---------- 1.7 rivals on the world stage: voyages, the Tordesillas line and colonies, year by year ----------
export const RIV = { run: RUN, from: 1480, to: 1648 };
export const rivYear = c => RIV.from + (RIV.to - RIV.from) * arc(frac(c / RIV.run), 0.03, 0.85, 0.9);
// lon may run past −180 (the drawing splits a route at the map's edge). pow: ib Iberian (red), at Atlantic rivals (blue)
export const VOY = [
  { key: 'dias', who: "바르톨로메우 디아스", pow: 'Portugal', side: 'ib', years: '1487–1488', y: 1487, what: "희망봉을 돎",
    pts: [[-9.1, 38.7], [-17, 28], [-19, 15], [-13, 5], [0, 2.5], [8, -2], [11, -15], [13.5, -26], [16.5, -34], [20, -36.5], [26.5, -34.5]] },
  { key: 'columbus', who: "크리스토퍼 콜럼버스", pow: "카스티야", side: 'ib', years: '1492–1493', y: 1492, what: "아시아를 향해 서쪽으로 항해하여 카리브해에 닿는다",
    pts: [[-6.9, 37.2], [-15.5, 28.1], [-35, 27], [-55, 25.5], [-74.5, 24], [-76, 21.5]] },
  { key: 'cabot', who: "존 카보트", pow: "영국", side: 'at', years: '1497', y: 1497, what: "뉴펀들랜드 또는 케이프브레턴에 도착",
    pts: [[-2.6, 51.4], [-12, 52], [-30, 53], [-45, 52], [-55.5, 49.5]] },
  { key: 'gama', who: "바스쿠 다 가마", pow: 'Portugal', side: 'ib', years: '1497–1499', y: 1497, what: "아프리카를 돌아 인도의 캘리컷에 닿다",
    pts: [[-9.1, 38.7], [-21, 16], [-26, -5], [-22, -27], [0, -38], [18, -37], [33, -30], [41, -15], [40.5, -3.2], [55, 6], [75.8, 11.25]] },
  { key: 'cabral', who: "페드루 알바르스 카브랄", pow: 'Portugal', side: 'ib', years: '1500', y: 1500, what: "인도로 가다가 브라질에 상륙한다",
    pts: [[-9.1, 38.7], [-18, 20], [-28, 0], [-34, -10], [-39.1, -16.4]] },
  { key: 'magellan', who: "페르디난드 마젤란과 후안 세바스티안 엘카노", pow: 'Spain', side: 'ib', years: '1519–1522', y: 1519, what: "최초의 세계 일주 항해",
    pts: [[-6.35, 36.8], [-16, 28], [-26, 5], [-35, -8], [-43.2, -22.9], [-57, -36], [-67.7, -49.3], [-70, -52.6], [-77, -51], [-80, -35], [-100, -20], [-140, -12], [-180, 5],
      [-215.3, 13.4], [-236.1, 10.3], [-232.6, 0.8], [-235, -9], [-270, -22], [-310, -35], [-340, -36.5], [-352, -22], [-368, 8], [-372, 25], [-366.35, 36.8]] },
  { key: 'cartier', who: "자크 카르티에", pow: 'France', side: 'at', years: '1534–1536', y: 1534, what: "세인트로렌스강을 거슬러 오른다",
    pts: [[-2.0, 48.65], [-15, 49], [-35, 50], [-52, 51.5], [-60, 49.5], [-68, 48.5], [-71.2, 46.8]] },
  { key: 'hudson', who: "헨리 허드슨", pow: "네덜란드 동인도 회사", side: 'at', years: '1609', y: 1609, what: "아시아로 가는 항로를 찾아 허드슨강을 거슬러 올라가다",
    pts: [[4.9, 52.4], [-4, 58.5], [-25, 57], [-45, 50], [-62, 43.5], [-74, 40.6], [-73.9, 42.6]] },
];
export const voyU = (v, y) => smooth(v.y, v.y + (v.key === 'magellan' ? 10 : 6), y);
export const voyNow = y => { let k = null; for (const v of VOY) if (v.y <= y) k = v; return k; };
export const MAGELLAN = { crew0: 270, ships0: 5, crew1: 18, mactan: 1521 };   // about 270 sailed in five ships; Victoria brought 18 home, 1522
export const TORDESILLAS = { y: 1494, leagues: 370, lon: -46.6, zaragoza: 1529 };   // 370 leagues west of the Cape Verde Islands (about 46° 37′ W)
// colonies and posts on the world map. pow as VOY's side. Regions and dates approximate: a schematic of claims
const USA = (...s) => t => s.includes(t.state) && t.lon > -81.5;
export const COLONIES = [
  { side: 'ib', name: "히스파니올라와 쿠바", d0: 1493, d1: 1514, seed: [-70, 19], where: t => ["쿠바", "아이티", "도미니카 공화국", "자메이카", "푸에르토리코"].includes(t.country) },
  { side: 'ib', name: "뉴스페인", d0: 1519, d1: 1550, seed: [-99.1, 19.4], where: t => t.country === 'Mexico' || ["과테말라", "엘살바도르", "온두라스", "니카라과", "코스타리카", "파나마"].includes(t.country) },
  { side: 'ib', name: "페루", d0: 1532, d1: 1560, seed: [-78.5, -9], where: t => ["페루", "에콰도르", "볼리비아", "콜롬비아", "베네수엘라"].includes(t.country) || (t.country === 'Chile' && t.lat > -38) },
  { side: 'ib', name: "라플라타강 유역", d0: 1537, d1: 1580, seed: [-57.6, -25.3], where: t => t.country === 'Paraguay' || (t.country === 'Argentina' && t.lat > -35) },
  { side: 'ib', name: 'Brazil', d0: 1500, d1: 1600, seed: [-39.1, -16.4], where: t => t.country === 'Brazil' && t.lon > -47 },
  { side: 'ib', name: "필리핀", d0: 1565, d1: 1600, seed: [121, 14.6], where: t => t.country === 'Philippines' },
  { side: 'ib', name: "플로리다", d0: 1565, d1: 1570, seed: [-81.3, 29.9], where: t => t.state === 'FL' },
  { side: 'at', name: "뉴프랑스", d0: 1608, d1: 1640, seed: [-71.2, 46.8], where: t => t.country === 'Canada' && t.lon > -80 && t.lon < -60 && t.lat > 43 && t.lat <= 50 },
  { side: 'at', name: "버지니아", d0: 1607, d1: 1640, seed: [-76.8, 37.2], where: USA('VA', 'MD') },
  { side: 'at', name: "뉴잉글랜드", d0: 1620, d1: 1640, seed: [-70.7, 42], where: USA('MA', 'CT', 'RI', 'NH', 'ME') },
  { side: 'at', name: "뉴네덜란드", d0: 1624, d1: 1630, seed: [-74, 40.7], where: USA('NY', 'NJ', 'DE') },
  { side: 'at', name: "네덜란드령 자바", d0: 1619, d1: 1640, seed: [106.8, -6.2], where: t => t.country === 'Indonesia' && t.lat < -5.5 && t.lon < 112 },
];
// the Portuguese commercial network (KC-1.3.III.A): forts and factories, each rising in its year
export const PT_POSTS = [
  { name: "엘미나", y: 1482, lon: -1.35, lat: 5.1 }, { name: "루안다", y: 1576, lon: 13.2, lat: -8.8 }, { name: "모잠비크", y: 1507, lon: 40.7, lat: -15.0 },
  { name: "고아", y: 1510, lon: 73.8, lat: 15.5 }, { name: "말라카", y: 1511, lon: 102.25, lat: 2.2 }, { name: "호르무즈", y: 1515, lon: 56.3, lat: 27.1 },
  { name: "마카오", y: 1557, lon: 113.5, lat: 22.2 },
];
export const COMPANIES = [
  { name: "영국 동인도 회사", y: 1600 }, { name: "네덜란드 동인도 회사(VOC)", y: 1602 }, { name: "네덜란드 서인도 회사", y: 1621 },
];

// ---------- 1.8 the Columbian Exchange and the Atlantic ports (atlantic map) ----------
// to: am (to the Americas, blue) or eu (to Europe, red). The CED's own lists.
export const EXCH = [
  { key: 'wheat', name: 'wheat', to: 'am', pts: [[-6, 37], [-30, 30], [-60, 22], [-96.1, 19.2]] },
  { key: 'tomato', name: "토마토", to: 'eu', pts: [[-96.1, 19.2], [-70, 28], [-40, 36], [-10, 38.5], [11, 43]] },
  { key: 'cattle', name: 'cattle', to: 'am', pts: [[-6, 37], [-35, 28], [-58, 20], [-70, 18.5]] },
  { key: 'potato', name: "감자", to: 'eu', pts: [[-72, -13.5], [-79, -5], [-79.5, 9], [-60, 25], [-30, 36], [-6, 37]] },
  { key: 'horse', name: "말", to: 'am', pts: [[-6, 37], [-45, 27], [-96.1, 19.2], [-104, 30], [-100, 40]] },
  { key: 'squash', name: 'squash', to: 'eu', pts: [[-90, 18], [-60, 30], [-30, 39], [-9, 39]] },
  { key: 'pig', name: "돼지", to: 'am', pts: [[-6, 37], [-30, 25], [-55, 18], [-75, 18]] },
  { key: 'maize', name: "옥수수", to: 'eu', pts: [[-75, 20], [-50, 30], [-25, 38], [-6, 37]] },
  { key: 'sheep', name: 'sheep', to: 'am', pts: [[-6, 37], [-40, 22], [-75, 12], [-90, 18]] },
  { key: 'tobacco', name: 'tobacco', to: 'eu', pts: [[-76.5, 37], [-50, 44], [-25, 49], [-3, 51]] },
  { key: 'pox', name: "천연두", to: 'am', pts: [[-6, 37], [-40, 28], [-75, 22], [-96.1, 19.2]] },
  { key: 'turkey', name: "칠면조", to: 'eu', pts: [[-99, 20], [-70, 30], [-40, 37], [-6, 37]] },
  { key: 'measles', name: 'measles', to: 'am', pts: [[-6, 37], [-35, 20], [-60, 5], [-75, -5], [-77, -12]] },
];
export const EX_T = { first: 0.03, step: 0.064, fly: 0.08 };
export const exU = (c, i) => { const s = EX_T.first + EX_T.step * i; return smooth(s, s + EX_T.fly, frac(c / RUN)); };
export const exNow = c => { const u = frac(c / RUN); let k = -1; EXCH.forEach((_, i) => { if (u >= EX_T.first + EX_T.step * i) k = i; }); return k < 0 ? null : EXCH[k]; };
export const exWipe = c => smooth(0.9, 0.98, frac(c / RUN));
// the ports: the Atlantic ones the trade made, the Mediterranean ones it left behind (CED examples and Britannica)
export const PORTS = [
  { key: 'lisbon', name: "리스본", sea: 'atl', lon: -9.14, lat: 38.72 }, { key: 'seville', name: "세비야", sea: 'atl', lon: -5.98, lat: 37.39 },
  { key: 'antwerp', name: "안트베르펜", sea: 'atl', lon: 4.4, lat: 51.22 }, { key: 'amsterdam', name: "암스테르담", sea: 'atl', lon: 4.9, lat: 52.37 },
  { key: 'london', name: "런던", sea: 'atl', lon: -0.13, lat: 51.5 }, { key: 'bristol', name: "브리스틀", sea: 'atl', lon: -2.6, lat: 51.45 },
  { key: 'venice', name: "베네치아", sea: 'med', lon: 12.34, lat: 45.44 }, { key: 'genoa', name: "제노바", sea: 'med', lon: 8.93, lat: 44.41 },
];
export const NATIVE = { fall: "어쩌면 90퍼센트", within: "약 한 세기", mexico: 1520 };   // estimates vary widely

// ---------- 1.9 the slave trade (atlantic map): embarkation to the plantation colonies ----------
// enslaved Africans embarked, by quarter century (SlaveVoyages estimates, as in AP World's chapter)
export const EMBARKED = [[1501, 1525, 13363], [1526, 1550, 50762], [1551, 1575, 61007], [1576, 1600, 152373], [1601, 1625, 352844], [1626, 1650, 315050]];
export const EMBARKED_SUM = EMBARKED.reduce((a, r) => a + r[2], 0);
export const EMBARKED_ALL = 12521337, LANDED_ALL = 10702656;   // 1501–1875, the same estimates
export const SL = { run: RUN, from: 1500, to: 1650 };
export const slYear = c => SL.from + (SL.to - SL.from) * arc(frac(c / SL.run), 0.03, 0.82, 0.9);
export const embarkedIn = y => EMBARKED.find(([a, b]) => y >= a && y <= b + 0.999) || null;
export const PASSAGES = [
  { key: 'luanda', from: "서중부 아프리카(루안다)", to: "브라질(살바도르)", period: 20, pts: [[13.2, -8.8], [0, -12], [-20, -14], [-38.5, -13]] },
  { key: 'benin', from: "베냉만", to: "브라질(페르남부쿠)", period: 20, pts: [[2.4, 6.3], [-10, 2], [-25, -4], [-34.9, -8.05]] },
  { key: 'gold', from: "황금 해안(엘미나)", to: "에스파냐령 아메리카(카르타헤나)", period: 40, pts: [[-1.35, 5.1], [-20, 8], [-45, 11], [-65, 12], [-75.5, 10.4]] },
  { key: 'senegambia', from: "세네감비아", to: "카리브해(히스파니올라)", period: 40, pts: [[-16.6, 14.5], [-35, 17], [-55, 18], [-69.9, 18.5]] },
];
export const passU = (k, c) => { const p = PASSAGES.find(q => q.key === k); return frac(c / p.period + (k === 'benin' ? 0.5 : k === 'senegambia' ? 0.5 : 0)); };
export const PLANT = [
  { key: 'brazil', name: "브라질의 설탕 해안", d0: 1530, seed: [-35, -8], where: t => t.country === 'Brazil' && t.lon > -41 && t.lat > -14.5 },
  { key: 'carib', name: "에스파냐령 카리브해", d0: 1510, seed: [-70, 19], where: t => ["쿠바", "아이티", "도미니카 공화국", "자메이카", "푸에르토리코"].includes(t.country) },
];
export const SLAVE_FACTS = { asiento: 1518, hawkins: [1562, 1569], saoTome: '1500s', brazilSugar: '1530s' };

// ---------- 1.10 the commercial revolution: a village's open fields, rotated, then enclosed ----------
export const FIELD = { run: 40 };
// years 1–3 of the rotation over u ∈ [0, 0.48); then the hedges rise (enclosure) and the sheep come; then back
export const fieldU = c => frac(c / FIELD.run);
export const rotYear = c => Math.min(2, Math.floor(3 * fieldU(c) / 0.48));
export const enclosed = c => { const u = fieldU(c); return smooth(0.5, 0.7, u) * (1 - smooth(0.92, 0.99, u)); };
export const CROPS = ["겨울 곡물(밀이나 호밀)", "봄 작물(보리, 귀리, 완두, 콩)", 'fallow'];
export const cropOf = (field, year) => CROPS[(field + year) % 3];
export const BANKING = [
  { name: "복식 부기", when: "이탈리아 상인들. 1494년 루카 파치올리가 인쇄" },
  { name: "메디치 은행", when: "1397–1494, 런던에서 로마까지 지점" },
  { name: "푸거 상회", when: "아우크스부르크. 야코프 푸거(1459–1525)가 합스부르크가에 돈을 빌려주었다" },
  { name: "안트베르펜 거래소", when: "새 거래소 건물, 1531" },
  { name: "영국 동인도 회사", when: "1600년 특허장" },
  { name: "네덜란드 동인도 회사", when: "1602년 특허장. 주식은 암스테르담에서 거래되었다" },
  { name: "암스테르담 은행", when: "1609년 설립" },
];
export const ECON = { priceRise: "대략 여섯 배", priceYears: 150, peasantsWar: [1524, 1525], kett: 1549, marriage: "이십 대 중반" };

// ---------- 1.11 causation: cards and the links between them; a pulse runs down each chain ----------
// col 0 causes, 1 the developments, 2 the consequences; chain: red the Renaissance, blue exploration
export const CARDS = [
  { key: 'texts', col: 0, row: 0, chain: 'red', name: "되찾은 고전 텍스트", sub: "페트라르카의 탐색. 1453년 이후의 그리스 학자들" },
  { key: 'wealth', col: 0, row: 1, chain: 'red', name: "부유하고 서로 경쟁하는 도시 국가들", sub: "후원자: 메디치가, 교황들" },
  { key: 'press', col: 0, row: 2, chain: 'red', name: "인쇄기", sub: "마인츠, 1450년대" },
  { key: 'spice', col: 0, row: 3, chain: 'blue', name: "향신료 무역의 중간 상인들", sub: "베네치아와 이슬람 상인들이 이익을 가져갔다" },
  { key: 'states', col: 0, row: 4, chain: 'blue', name: "신흥 군주국들이 경쟁한다", sub: "금, 영광, 신" },
  { key: 'tech', col: 0, row: 5, chain: 'blue', name: "선박과 기구", sub: "카라벨, 나침반, 아스트롤라베, 화포" },
  { key: 'ren', col: 1, row: 1, chain: 'red', name: "르네상스", sub: "인문주의. 예술의 자연주의" },
  { key: 'exp', col: 1, row: 4, chain: 'blue', name: "대항해 시대", sub: "항해, 제국, 무역" },
  { key: 'reform', col: 2, row: 0, chain: 'red', name: "종교 개혁", sub: "그리스도교 인문주의자들이 성경을 그리스어로 읽고 교회를 비판한다" },
  { key: 'secular', col: 2, row: 1.5, chain: 'red', name: "국가에 대한 세속적 사상", sub: "마키아벨리, 보댕" },
  { key: 'exch', col: 2, row: 3, chain: 'blue', name: "콜럼버스 교환", sub: "작물, 동물, 질병" },
  { key: 'slave', col: 2, row: 4, chain: 'blue', name: "대서양 노예 무역", sub: "플랜테이션을 위해" },
  { key: 'atl', col: 2, row: 5, chain: 'blue', name: "힘이 대서양으로 옮겨 간다", sub: "안트베르펜, 암스테르담, 런던" },
];
export const LINKS = [['texts', 'ren'], ['wealth', 'ren'], ['press', 'ren'], ['press', 'reform'], ['spice', 'exp'], ['states', 'exp'], ['tech', 'exp'],
  ['ren', 'reform'], ['ren', 'secular'], ['exp', 'exch'], ['exp', 'slave'], ['exp', 'atl'], ['exch', 'slave']];
export const CAUSE = { run: RUN };
// a link lights in turn: causes in, then effects out, a link every LINK_T of the run
export const LINK_T = 0.85 / LINKS.length;
export const linkU = (c, i) => smooth(0.03 + LINK_T * i, 0.03 + LINK_T * (i + 0.9), frac(c / CAUSE.run)) * (1 - smooth(0.92, 0.99, frac(c / CAUSE.run)));
export const linkNow = c => { const u = frac(c / CAUSE.run); let k = -1; LINKS.forEach((_, i) => { if (u >= 0.03 + LINK_T * i) k = i; }); return k < 0 || u > 0.92 ? null : LINKS[k]; };
export const card = k => CARDS.find(c => c.key === k);
