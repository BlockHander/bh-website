// The global tapestry, c. 1200–1450: every date, ruler, state and region the pages, plates, readouts and questions use,
// and the clock of each scene. Pure functions; every loop closes on its scene's run. Regions are drawn on the hex maps as
// rules on a tile's country and [lon, lat] (a polygon, a distance from a place): a schematic of who ruled where, not a
// survey. A state's tiles can spread from a seed between two dates (d0 at the seed, d1 at `far` degrees from it).
// Dates are Britannica's unless noted; "c." dates are traditional or disputed and the pages say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));

export const PERIOD = { from: 1200, to: 1450 };
export const EXAM = '8–10%';

// even–odd point in polygon on [lon, lat] pairs, and the distance in degrees (east–west shrunk by latitude), as maps.js
export function inPoly(poly, lon, lat) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++)
    if ((poly[i][1] > lat) !== (poly[j][1] > lat) && lon < (poly[j][0] - poly[i][0]) * (lat - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c;
  return c;
}
export const dist = (t, lon, lat) => Math.hypot((t.lon - lon) * Math.cos(t.lat * Math.PI / 180), t.lat - lat);
// each rule may carry cs (the countries it can hold) and bb ([lon0, lon1, lat0, lat1]), so a map's tiles are sorted
// against fifty rules quickly (pass, below)
const tag = (f, cs, bb) => Object.assign(f, cs && { cs: new Set(cs) }, bb && { bb });
const C = (...n) => tag(t => n.includes(t.country), n);
const P = poly => tag(t => inPoly(poly, t.lon, t.lat), null, [Math.min(...poly.map(p => p[0])), Math.max(...poly.map(p => p[0])), Math.min(...poly.map(p => p[1])), Math.max(...poly.map(p => p[1]))]);
const near = (lon, lat, r) => tag(t => dist(t, lon, lat) < r, null, [lon - 3 * r, lon + 3 * r, lat - r, lat + r]);
const is = (c, f) => tag(t => t.country === c && f(t), [c], f.bb);
const any = (...fs) => tag(t => fs.some(f => f(t)), fs.every(f => f.cs) && fs.flatMap(f => [...f.cs]),
  fs.every(f => f.bb) && [Math.min(...fs.map(f => f.bb[0])), Math.max(...fs.map(f => f.bb[1])), Math.min(...fs.map(f => f.bb[2])), Math.max(...fs.map(f => f.bb[3]))]);
// a quick test a tile must pass before a rule's own
export const pass = (w, t) => (!w.cs || w.cs.has(t.country)) && (!w.bb || (t.lon >= w.bb[0] && t.lon <= w.bb[1] && t.lat >= w.bb[2] && t.lat <= w.bb[3]));

// ---------- the period's events, by region (ea East Asia, di Dar al-Islam, sa South and Southeast Asia, am the Americas,
// af Africa, eu Europe). c: the date is approximate or traditional ----------
export const EVENTS = [
  { y: 1204, r: 'eu', short: "제4차 십자군", text: "제4차 십자군이 콘스탄티노폴리스를 약탈하다" },
  { y: 1206, r: 'ea', short: "칭기즈 칸", text: "테무진이 몽골의 칭기즈 칸으로 추대됨" },
  { y: 1206, r: 'sa', short: "델리 술탄국", text: "쿠틉 앗딘 아이바크가 델리 술탄국을 세우다" },
  { y: 1212, r: 'di', short: "라스 나바스", text: "그리스도교 왕들이 라스 나바스에서 알모하드 왕조를 물리치다" },
  { y: 1215, r: 'eu', short: "마그나 카르타", text: "귀족들이 존 왕에게 마그나 카르타를 받아들이게 하다" },
  { y: 1215, r: 'ea', short: "중도", text: "몽골이 금의 수도 중도(베이징)를 점령하다" },
  { y: 1219, r: 'di', short: "호라즘", text: "몽골이 호라즘을 침공하다(1219–1221)" },
  { y: 1220, r: 'am', c: 1, short: "마야판", text: "마야판이 마야의 중심 도시가 되다" },
  { y: 1227, r: 'ea', short: "서하", text: "몽골이 서하를 멸망시키다. 칭기즈 칸이 죽다" },
  { y: 1234, r: 'ea', short: "금 멸망", text: "금나라가 몽골에 멸망하다" },
  { y: 1235, r: 'af', c: 1, short: "순디아타", text: "순디아타 케이타가 소소를 물리치고 말리를 세우다" },
  { y: 1236, r: 'di', short: "코르도바", text: "카스티야가 코르도바를 차지하다" },
  { y: 1237, r: 'ea', short: "고려대장경", text: "고려가 대장경을 새기기 시작하다" },
  { y: 1248, r: 'di', short: "세비야", text: "카스티야가 세비야를 차지하다. 이슬람 이베리아는 그라나다로 줄어들다" },
  { y: 1250, r: 'di', short: "맘루크", text: "맘루크 병사들이 이집트에서 권력을 잡다" },
  { y: 1258, r: 'di', short: "바그다드", text: "훌라구가 바그다드를 약탈하다. 마지막 칼리프가 살해되다" },
  { y: 1260, r: 'di', short: "아인 잘루트", text: "맘루크가 아인 잘루트에서 몽골을 물리치다" },
  { y: 1270, r: 'af', short: "솔로몬 왕조", text: "예쿠노 암라크가 에티오피아의 솔로몬 왕조를 세우다" },
  { y: 1271, r: 'ea', short: "원", text: "쿠빌라이 칸이 원 왕조를 선포" },
  { y: 1274, r: 'ea', short: "일본, 1274", text: "몽골의 일본 침공이 실패하다" },
  { y: 1279, r: 'ea', short: "송의 멸망", text: "송의 마지막 군대가 야먼에서 궤멸하다" },
  { y: 1281, r: 'ea', short: "일본, 1281", text: "태풍이 몽골의 두 번째 일본 침공을 무너뜨리다" },
  { y: 1288, r: 'ea', short: "바익당", text: "다이비엣이 바익당에서 몽골을 물리치다" },
  { y: 1290, r: 'eu', short: "추방", text: "에드워드 1세가 유대인을 잉글랜드에서 추방하다" },
  { y: 1291, r: 'di', short: "아크레", text: "맘루크가 마지막 십자군 거점인 아크레를 점령하다" },
  { y: 1293, r: 'sa', short: "마자파힛", text: "라덴 위자야가 자바에 마자파힛을 세우다" },
  { y: 1293, r: 'ea', short: "대운하", text: "대운하가 원의 수도 대도에 이르다" },
  { y: 1295, r: 'di', short: "가잔", text: "일 칸국의 가잔이 이슬람으로 개종하다" },
  { y: 1297, r: 'sa', short: "파사이", text: "파사이의 이슬람 통치자 말릭 알살리흐가 죽다" },
  { y: 1299, r: 'di', c: 1, short: "오스만", text: "아나톨리아의 오스만 국가: 최초의 오스만인들" },
  { y: 1310, r: 'sa', short: "말리크 카푸르", text: "델리의 군대가 남쪽 마두라이까지 약탈하다(1310–1311)" },
  { y: 1313, r: 'di', short: "오즈벡", text: "오즈벡이 이슬람을 킵차크 칸국의 신앙으로 삼다" },
  { y: 1315, r: 'ea', short: 'exams', text: "원이 과거 시험을 부활시키다" },
  { y: 1324, r: 'af', short: 'hajj', text: "만사 무사가 메카로 가는 길에 카이로에 이르다" },
  { y: 1325, r: 'am', c: 1, short: "테노치티틀란", text: "멕시카가 테노치티틀란을 세우다" },
  { y: 1326, r: 'di', short: "부르사", text: "오스만이 부르사를 차지하다" },
  { y: 1331, r: 'af', short: "킬와", text: "이븐 바투타가 스와힐리 해안의 킬와를 방문하다" },
  { y: 1336, r: 'sa', short: "비자야나가라", text: "하리하라와 부카가 비자야나가라를 세우다" },
  { y: 1336, r: 'ea', short: "아시카가", text: "일본에서 아시카가 막부가 시작되다" },
  { y: 1337, r: 'eu', short: "백년 전쟁", text: "잉글랜드와 프랑스가 백년 전쟁을 시작하다" },
  { y: 1347, r: 'eu', short: "흑사병", text: "흑사병이 유럽에 이르다(1347–1351)" },
  { y: 1347, r: 'sa', short: "바흐마니", text: "바흐마니 술탄국이 데칸에서 분리되다" },
  { y: 1350, r: 'am', c: 1, short: "카호키아", text: "카호키아가 거의 버려지다" },
  { y: 1352, r: 'af', short: "이븐 바투타", text: "이븐 바투타가 말리를 방문하다(1352–1353)" },
  { y: 1354, r: 'di', short: "갈리폴리", text: "오스만이 갈리폴리에서 유럽으로 건너가다" },
  { y: 1368, r: 'ea', short: "명", text: "주원장이 명을 세우다. 원이 달아나다" },
  { y: 1370, r: 'di', short: "티무르", text: "티무르가 중앙아시아의 주인이 되다" },
  { y: 1378, r: 'eu', short: "교회 대분열", text: "교회 대분열: 두 교황이 맞서다(1378–1417)" },
  { y: 1381, r: 'eu', short: "농민 반란", text: "잉글랜드에서 농민 반란이 일어나다" },
  { y: 1389, r: 'di', short: "코소보", text: "오스만이 코소보에서 세르비아를 물리치다" },
  { y: 1390, r: 'af', c: 1, short: "콩고", text: "콩고 왕국이 세워지다" },
  { y: 1392, r: 'ea', short: "조선", text: "이성계가 한국에서 조선 왕조를 세우다" },
  { y: 1398, r: 'sa', short: "델리의 티무르", text: "티무르가 델리를 약탈하다" },
  { y: 1400, r: 'sa', c: 1, short: "말라카", text: "파라메스와라가 말라카를 세우다" },
  { y: 1402, r: 'di', short: "앙카라", text: "티무르가 앙카라에서 오스만을 물리치다" },
  { y: 1405, r: 'ea', short: "정화", text: "정화의 첫 항해(1405–1433)" },
  { y: 1421, r: 'ea', short: "베이징", text: "명의 수도가 베이징으로 옮겨 가다" },
  { y: 1428, r: 'am', short: "삼국 동맹", text: "테노치티틀란이 삼국 동맹을 맺다" },
  { y: 1431, r: 'sa', c: 1, short: "앙코르", text: "아유타야가 앙코르를 약탈하다" },
  { y: 1433, r: 'af', short: "팀북투", text: "투아레그 약탈자들이 말리로부터 팀북투를 빼앗다" },
  { y: 1438, r: 'am', c: 1, short: "파차쿠티", text: "파차쿠티가 잉카의 정복을 시작하다" },
  { y: 1441, r: 'am', c: 1, short: "마야판이 무너지다", text: "마야판이 파괴되다" },
  { y: 1443, r: 'ea', short: "한글", text: "세종의 학자들이 한글을 만들다" },
  { y: 1450, r: 'af', c: 1, short: "그레이트 짐바브웨", text: "그레이트짐바브웨가 버려지다" },
  { y: 1470, r: 'am', c: 1, short: "치무", text: "잉카가 치무를 정복하다" },
  { y: 1493, r: 'am', short: "와이나 카팍", text: "와이나 카팍이 잉카 제국을 전성기로 이끌다" },
  { y: 1502, r: 'am', short: "모테수마 2세", text: "모테수마 2세가 멕시카의 통치자가 되다" },
];
export const eventIn = (r, y) => { let e = null; for (const v of EVENTS) if ((!r || r.includes(v.r)) && v.y <= y + 1e-6) e = v; return e; };
export const ev = s => EVENTS.find(e => e.short === s).y;

// ---------- who ruled where, by the faith of the rulers: islam, asian (Buddhist, Hindu or Confucian), christ, mongol
// (Mongol rulers before they turned Muslim), local (rulers of local faiths). The first rule that holds for a tile at a
// year wins, so conquests come first. Shared by the cover (all of Afro-Eurasia), 1.2 (Dar al-Islam), 1.3 (South and
// Southeast Asia) and 1.5 (Africa); each colours the faiths its own way. r: a region a scene may leave out. ----------
export const FAITH = { islam: "이슬람 통치자", asian: "불교, 힌두교 또는 유교를 따르는 통치자", christ: "그리스도교 통치자", mongol: "몽골 통치자(이슬람으로 개종하기 전)", local: "토착 신앙의 통치자" };
const EUROPE = ["노르웨이", "스웨덴", "핀란드", "에스토니아", "라트비아", 'United Kingdom', "아일랜드", "덴마크", "독일", "폴란드", "네덜란드", "벨기에",
  "룩셈부르크", "프랑스", "체코", "오스트리아", "스위스", "이탈리아", "슬로베니아", "크로아티아", "보스니아 헤르체고비나", "세르비아", "몬테네그로", "코소보", "알바니아",
  "마케도니아", "그리스", "불가리아", "루마니아", "몰도바", "헝가리", "슬로바키아", "키프로스", "북키프로스", "조지아", "아르메니아", "스페인", "포르투갈", "벨라루스", "우크라이나"];
const HORDE = any(is("카자흐스탄", t => t.lon < 75 && t.lat > 45.5), is('Russia', t => t.lon > 38 && t.lon < 75 && (t.lat < 52 || (t.lat < 56.5 && t.lon > 46 && t.lon < 53))), is("우크라이나", t => t.lat < 47.5));
const IBERIA_S = tag(t => t.lat < 39.3, ["스페인", "포르투갈"]);
const CRUSADER = [[34.75, 32.0], [35.1, 32.0], [35.3, 33.1], [35.95, 34.6], [36.1, 35.6], [36.5, 36.3], [36.3, 36.6], [35.7, 36.6], [35.7, 35.6], [35.6, 34.5], [35.1, 33.1], [34.7, 32.3]];
const BAHMANI = [[73.2, 18.6], [74.5, 20.0], [77.5, 20.2], [79.8, 19.6], [81.0, 17.6], [79.5, 16.2], [77.5, 15.7], [75.2, 15.7], [73.8, 16.4], [73.3, 17.3]];
const MEWAR = [[73.0, 24.0], [73.4, 25.8], [75.0, 25.9], [75.6, 24.6], [74.6, 23.7]];
export const RULERS = [
  { key: 'constantinople', f: 'christ', where: near(28.97, 41.01, 0.7) },                                              // Byzantine to 1453
  { key: 'trebizond', f: 'christ', where: is("튀르키예", t => t.lat > 40.2 && t.lon > 37.5 && t.lon < 41.8) },           // the empire of Trebizond, 1204–1461
  { key: 'ottomanEurope', f: 'islam', seed: [26.67, 40.41], d0: 1354, d1: 1430, far: 6.5,                                 // from Gallipoli, 1354
    where: any(C("불가리아", "마케도니아", "코소보"), is("그리스", t => t.lat > 39), is("튀르키예", t => t.lon < 29.6 && t.lat > 40.4), is("세르비아", t => t.lat < 43.6)) },
  { key: 'crusader', f: 'christ', b: 1291, where: P(CRUSADER) },                                                        // the crusader coast, to the fall of Acre
  { key: 'cilicia', f: 'christ', b: 1375, where: is("튀르키예", t => t.lat > 36.5 && t.lat < 38.3 && t.lon > 33.8 && t.lon < 36.4) },   // Armenian Cilicia, to 1375
  { key: 'anatoliaWest', f: 'islam', seed: [31.2, 39.3], d0: 1280, d1: 1340, far: 3.8, where: is("튀르키예", t => t.lon < 31) },   // Turkish beyliks take Byzantine Anatolia
  { key: 'byzantium', f: 'christ', where: is("튀르키예", t => t.lon < 31 || (t.lon < 29.6 && t.lat > 40.4)) },
  { key: 'anatolia', f: 'islam', where: C("튀르키예") },                                                                  // Seljuks of Rum, then beyliks and Ottomans
  { key: 'granada', f: 'islam', where: is("스페인", t => t.lat < 37.7 && t.lon > -5.4 && t.lon < -1.9) },               // the Nasrid kingdom, 1232–1492
  { key: 'reconquista', f: 'christ', seed: [-3.7, 40.0], d0: 1212, d1: 1250, far: 4.8, where: IBERIA_S },
  { key: 'andalus', f: 'islam', where: IBERIA_S },
  { key: 'lithuania', f: 'local', b: 1387, where: C("리투아니아") },                                                    // pagan grand dukes, to 1387
  { key: 'volga', f: 'islam', b: 1236, where: is('Russia', t => t.lat > 52 && t.lat < 56.5 && t.lon > 46 && t.lon < 53) },   // Volga Bulgaria, Muslim since the 900s
  { key: 'horde', f: 'mongol', a: 1237, b: 1313, where: HORDE },                                                        // the Golden Horde, until Özbeg made Islam its faith
  { key: 'hordeIslam', f: 'islam', a: 1313, where: HORDE },
  { key: 'rus', f: 'christ', where: is('Russia', t => t.lon < 60) },
  { key: 'europe', f: 'christ', where: C(...EUROPE) },
  { key: 'mongolCA', f: 'mongol', seed: [68.3, 42.85], d0: 1219, d1: 1222, far: 10, b: 1330,                            // from Otrar, 1219; the Chagatai khans turned Muslim c. 1330
    where: any(C("우즈베키스탄", "타지키스탄", "키르기스스탄"), is("카자흐스탄", t => t.lat <= 45.5 && t.lon < 75)) },
  { key: 'mongolIran', f: 'mongol', seed: [61.8, 37.6], d0: 1220, d1: 1240, far: 12, b: 1295, where: C('Iran', "투르크메니스탄", "아프가니스탄", "아제르바이잔") },
  { key: 'mongolIraq', f: 'mongol', a: 1258, b: 1295, where: C("이라크") },
  { key: 'islamCore', f: 'islam', where: any(C('Iran', "이라크", "아프가니스탄", "아제르바이잔", "투르크메니스탄", "우즈베키스탄", "타지키스탄", "키르기스스탄", "파키스탄", "시리아",
    "요르단", "레바논", "이스라엘", "팔레스타인", "사우디아라비아", "예멘", "오만", "아랍에미리트", "카타르", "쿠웨이트", "바레인", "이집트", "모로코", "튀니지"),
    is("카자흐스탄", t => t.lat <= 45.5 && t.lon < 75), is("알제리", t => t.lat > 28), is("리비아", t => t.lat > 28), is("서사하라", t => t.lat > 24)) },
  { key: 'nubiaNorth', f: 'islam', a: 1320, where: is("수단", t => t.lat > 16) },                                      // Makuria under a Muslim king from c. 1320
  { key: 'nubia', f: 'christ', where: is("수단", t => t.lat > 12.5) },
  { key: 'adal', f: 'islam', where: any(C("지부티", "소말릴란드", "소말리아"), is("에티오피아", t => t.lon > 41.5 && t.lat > 7)) },   // Ifat, then Adal
  { key: 'ethiopia', f: 'christ', where: any(C("에리트레아"), is("에티오피아", t => t.lat > 8)) },
  { key: 'swahili', f: 'islam', where: any(near(40.12, -3.22, 0.75), near(39.67, -4.05, 0.75), near(39.2, -6.16, 0.75), near(39.51, -8.96, 0.85), near(41.1, -2.1, 0.6), near(34.8, -20.2, 0.75)) },
  { key: 'mali', f: 'islam', seed: [-8.4, 11.4], d0: 1235, d1: 1300, far: 9.5,
    where: tag(t => t.lat > 10.3 && t.lat < 17.5 && t.lon < 0.8, ["말리", "세네갈", "감비아", "모리타니", "기니", 'Guinea-Bissau', "부르키나파소", "니제르"]) },
  { key: 'kanem', f: 'islam', where: any(is("차드", t => t.lat > 12 && t.lat < 16.5 && t.lon < 19.5), is("니제르", t => t.lon > 11 && t.lat > 12.5 && t.lat < 15.5), is('Nigeria', t => t.lon > 11.5 && t.lat > 10.5), is("카메룬", t => t.lat > 10.5)) },
  { key: 'hausa', f: 'islam', a: 1360, where: any(is('Nigeria', t => t.lon > 6.5 && t.lon <= 11.5 && t.lat > 10.3), is("니제르", t => t.lon > 6.5 && t.lon <= 11 && t.lat > 12.8 && t.lat < 14.6)) },   // Kano's rulers Muslim from Yaji (1349–1385)
  { key: 'hausaCities', f: 'local', where: any(is('Nigeria', t => t.lon > 6.5 && t.lon <= 11.5 && t.lat > 10.3), is("니제르", t => t.lon > 6.5 && t.lon <= 11 && t.lat > 12.8 && t.lat < 14.6)) },
  { key: 'greatZimbabwe', f: 'local', seed: [30.93, -20.27], d0: 1220, d1: 1290, far: 4.5, b: 1450,
    where: any(is("짐바브웨", t => t.lat < -17.6), is("보츠와나", t => t.lon > 26.5 && t.lat > -22.5), is("모잠비크", t => t.lon < 33.4 && t.lat < -18 && t.lat > -22.5), is("남아프리카 공화국", t => t.lat > -23 && t.lon > 29)) },
  { key: 'mutapa', f: 'local', seed: [31.0, -16.6], d0: 1430, d1: 1450, far: 3.5, where: any(is("짐바브웨", t => t.lat >= -18.5), is("모잠비크", t => t.lon < 34 && t.lat > -18.5 && t.lat < -15)) },
  { key: 'kongo', f: 'local', seed: [14.25, -6.27], d0: 1390, d1: 1430, far: 3.5, where: any(is("앙골라", t => t.lat > -9.5 && t.lon < 17), is("콩고민주공화국", t => t.lon < 16.5 && t.lat < -4), is("콩고", t => t.lat < -4)) },
  { key: 'benin', f: 'local', where: is('Nigeria', t => t.lon > 5 && t.lon < 6.8 && t.lat > 5.7 && t.lat < 7.4) },     // Edo kingdom of Benin
  { key: 'ife', f: 'local', where: any(is('Nigeria', t => t.lon > 2.7 && t.lon <= 5 && t.lat > 7 && t.lat < 9), is("베냉", t => t.lon > 2.4 && t.lat > 7.5 && t.lat < 9)) },   // Ife and the Yoruba towns
  // South Asia
  { key: 'bahmani', f: 'islam', a: 1347, where: is("인도", P(BAHMANI)) },
  { key: 'vijayanagara', f: 'asian', seed: [76.46, 15.33], d0: 1336, d1: 1380, far: 7.5, where: is("인도", t => t.lat < 16.2) },
  { key: 'mewarLate', f: 'asian', a: 1326, where: is("인도", P(MEWAR)) },                                             // Mewar regained Chittor c. 1326
  { key: 'kashmir', f: 'islam', a: 1339, where: tag(t => t.lat > 32.8 && t.lon > 73.5 && t.lon < 77.5, ["인도", "파키스탄"]) },
  { key: 'delhiSouth', f: 'islam', a: 1310, b: 1336, where: is("인도", t => t.lat < 21.5 && t.lon < 81.5) },          // raids from 1310, revolts from 1335–1336
  { key: 'mewarEarly', f: 'asian', b: 1303, where: is("인도", P(MEWAR)) },                                            // Alauddin Khalji takes Chittor, 1303
  { key: 'delhiCentral', f: 'islam', seed: [76.0, 23.2], d0: 1297, d1: 1310, far: 6, where: is("인도", t => t.lat >= 21.5 && t.lat < 24.6 && t.lon < 85.5) },   // Gujarat 1299, Malwa 1305
  { key: 'delhi', f: 'islam', seed: [77.2, 28.6], d0: 1192, d1: 1215, far: 9, where: any(is("인도", t => t.lat >= 24.6 && t.lat <= 32.8 && t.lon < 85.5), C("파키스탄")) },
  { key: 'bengal', f: 'islam', seed: [88.14, 24.87], d0: 1204, d1: 1225, far: 4, where: any(is("인도", t => t.lon >= 85.5 && t.lat >= 21.5 && t.lat < 27.2 && !(t.lat > 25.5 && t.lon > 89.8)), is("방글라데시", t => t.lon < 91.3)) },
  { key: 'india', f: 'asian', where: C("인도", "네팔", "부탄", "스리랑카", "방글라데시") },
  // Southeast Asia
  { key: 'pasai', f: 'islam', a: 1290, where: is("인도네시아", t => t.lon < 98.5 && t.lat > 3.4) },
  { key: 'malacca', f: 'islam', a: 1414, where: is("말레이시아", t => t.lon < 104 && t.lat < 3.2 && t.lat > 1.2) },      // Malacca's ruler took up Islam c. 1414 (dates vary)
  { key: 'seAsia', f: 'asian', where: any(C("미얀마", "태국", "캄보디아", "라오스", "베트남"), is("말레이시아", t => t.lon < 104.5), is("인도네시아", t => t.lon < 106.2 || (t.lat < -5.8 && t.lon < 116))) },
  // East Asia (the cover only)
  { key: 'mongolia', f: 'mongol', r: 'ea', a: 1206, where: any(C("몽골"), is('China', t => t.lat > 41.5 && t.lon < 120 && t.lon > 96)) },
  { key: 'eastAsia', f: 'asian', r: 'ea', where: any(is('China', t => !(t.lon < 96 && t.lat > 35) && !(t.lat > 41.5 && t.lon < 120)), C("북한", "대한민국", "일본")) },
];

// ---------- the scenes' clocks: each runs its period once a run (the arc), then eases back ----------
export const RUN = 30;
export const yearOf = (c, y0 = PERIOD.from, y1 = PERIOD.to) => y0 + (y1 - y0) * arc(frac(c / RUN));

// ---------- the cover: cities of the period (pins), rising when founded ----------
export const CITIES = [
  { key: 'hangzhou', name: 'Hangzhou', lon: 120.2, lat: 30.25 }, { key: 'karakorum', name: "카라코룸", lon: 102.8, lat: 47.2, y: 1220 }, { key: 'delhi', name: "델리", lon: 77.2, lat: 28.6 },
  { key: 'baghdad', name: "바그다드", lon: 44.4, lat: 33.3 }, { key: 'cairo', name: "카이로", lon: 31.24, lat: 30.04 }, { key: 'constantinople', name: "콘스탄티노폴리스", lon: 28.97, lat: 41.01 },
  { key: 'venice', name: "베네치아", lon: 12.33, lat: 45.44 }, { key: 'timbuktu', name: "팀북투", lon: -3.0, lat: 16.77 }, { key: 'kilwa', name: "킬와", lon: 39.51, lat: -8.96 },
  { key: 'great-zimbabwe', name: "그레이트 짐바브웨", lon: 30.93, lat: -20.27, end: 1450 }, { key: 'angkor', name: "앙코르", lon: 103.87, lat: 13.41 }, { key: 'malacca', name: "말라카", lon: 102.25, lat: 2.2, y: 1400 },
  { key: 'samarkand', name: "사마르칸트", lon: 66.96, lat: 39.65 },
];

// ---------- 1.1 East Asia: the dynasties of China (pow: song and ming Chinese, yuan the Mongols, jin the Jurchen Jin and
// Tangut Xi Xia). The Huai River line: the Song–Jin border from 1142 ----------
const SONG = [[103.5, 32.5], [104.5, 33.1], [106.5, 33.3], [110, 33.3], [112, 32.9], [114, 32.2], [116, 32.3], [117.5, 33], [119.3, 33.8], [121, 32.9], [122.5, 31],
  [122.5, 29.5], [121, 26], [118, 23], [115, 22], [111, 20.8], [110.5, 18], [109, 17.8], [108, 20], [108, 21.5], [106.5, 22.3], [105.8, 23], [105.5, 24.5], [104.5, 25.5],
  [103.5, 27], [102.5, 28.5], [102, 30], [102.5, 31.5]];
const JIN = [[104, 33], [106.5, 33.3], [110, 33.3], [112, 32.9], [114, 32.2], [116, 32.3], [117.5, 33], [119.3, 33.8], [121, 32.9], [122.5, 34], [123, 39], [125, 40],
  [130.5, 42.5], [131, 45], [134.5, 48], [128, 50], [121, 49], [118, 45], [113, 42.5], [110, 41.5], [108, 39], [106, 36.5], [104.5, 35]];
const XIA = [[97, 39.5], [99, 41.5], [104, 42.2], [108, 40.5], [108, 38.5], [106.5, 36.2], [104.5, 35.4], [102.5, 36], [100, 37.5]];
const china = t => t.country === 'China';
const inSong = t => china(t) && inPoly(SONG, t.lon, t.lat), inJin = t => china(t) && inPoly(JIN, t.lon, t.lat) && !inPoly(XIA, t.lon, t.lat);
const inXia = t => china(t) && inPoly(XIA, t.lon, t.lat), inDali = t => china(t) && !inSong(t) && t.lon > 97.5 && t.lon < 105.5 && t.lat > 21 && t.lat < 29;
const chinaProper = t => china(t) && t.lon > 98.5 && !(t.lon < 103 && t.lat > 28.5 && t.lat < 37) && !(t.lat > 41 && t.lon < 118) && !(t.lat > 43.5);
export const CHINA = [
  { key: 'ming', pow: 'ming', seed: [118.8, 32.05], d0: 1356, d1: 1388, far: 14, where: chinaProper },                // from Nanjing, taken 1356; Yunnan 1382, Liaodong 1387
  { key: 'mongolia', pow: 'yuan', seed: [108.5, 47.5], d0: 1200, d1: 1206, far: 9, where: any(C("몽골"), is('China', t => t.lat > 41 && t.lon < 121 && t.lon > 96)) },
  { key: 'mXia', pow: 'yuan', seed: [106, 41.5], d0: 1209, d1: 1227, far: 9, where: inXia },
  { key: 'mJin', pow: 'yuan', seed: [114, 43], d0: 1211, d1: 1234, far: 11, where: inJin },                                // Zhongdu 1215, Kaifeng 1233, Caizhou 1234
  { key: 'mDali', pow: 'yuan', a: 1253, where: inDali },
  { key: 'mSong', pow: 'yuan', seed: [112.1, 32.0], d0: 1268, d1: 1279, far: 13, where: inSong },                          // from Xiangyang (siege 1268–1273) to Yamen
  { key: 'xia', pow: 'jin', where: inXia },
  { key: 'jin', pow: 'jin', where: inJin },
  { key: 'song', pow: 'song', where: inSong },
];
export const DYN = [
  { key: 'song', name: "남송", who: "한족", a: 1127, b: 1279, cap: "임안(항저우)" },
  { key: 'jin', name: "금", who: "여진", a: 1115, b: 1234, cap: "중도(베이징), 이후 카이펑" },
  { key: 'xia', name: "서하", who: "탕구트", a: 1038, b: 1227, cap: "흥경(인촨)" },
  { key: 'yuan', name: "원", who: "몽골", a: 1271, b: 1368, cap: "대도(베이징)" },
  { key: 'ming', name: "명", who: "한족", a: 1368, b: 1644, cap: "난징. 1421년부터 베이징" },
];
export const dynNow = y => y < 1234 ? "남쪽은 남송, 북쪽은 금" : y < 1271 ? "남송. 몽골이 북쪽을 차지함" : y < 1279 ? "원이 송을 정복하다" : y < 1368 ? "원(몽골)의 지배" : "명";
export const NEIGHBORS = [
  { place: "일본", a: "가마쿠라 막부", da: '1185–1333', b: "아시카가 막부", db: '1336–1573' },
  { place: "한국", a: "고려", da: '918–1392', b: "조선", db: '1392–1897' },
  { place: "베트남(다이비엣)", a: "쩐 왕조", da: '1225–1400', b: "명의 점령, 이후 레 왕조", db: '1407–1427; 1428–1789' },
];
// the Grand Canal: the southern reaches the Song used, and the Yuan's cut north to Dadu (1283–1293)
export const CANAL = {
  south: [[120.2, 30.25], [120.6, 31.3], [119.4, 32.4], [119.0, 33.5]],
  north: [[119.0, 33.5], [117.2, 34.3], [116.6, 35.4], [115.7, 36.85], [116.3, 37.45], [117.2, 39.1], [116.4, 39.9]],
  cut: [1283, 1293],
};
export const BARGE = 10;      // s per leg of the grain barge on the canal: three round trips a run
export const IRON = { y: 1078, tons: 125000 };                    // Hartwell's estimate of Song iron output
export const TRIPITAKA = { blocks: 81258, from: 1237, to: 1248 };   // UNESCO
export const CHAMPA = 1012;                                       // Emperor Zhenzong has Champa rice distributed
export const EXAMS = { yuan: 1315 };
export const capital = y => y < 1215 ? "중도(금)" : y < 1267 ? "중도(몽골)" : y < 1368 ? "대도(원의 수도)" : y < 1421 ? "베이핑(명)" : "베이징(명의 수도)";

// ---------- 1.2 Dar al-Islam ----------
export const STATES_DI = [
  { name: "룸 셀주크", a: 1077, b: 1308, where: "아나톨리아", note: "튀르크계 술탄. 1243년부터 몽골의 속국" },
  { name: "아이유브 왕조", a: 1171, b: 1250, where: "이집트, 시리아", note: "살라딘의 왕조. 십자군과 싸움" },
  { name: "델리 술탄국", a: 1206, b: 1526, where: "북인도", note: "힌두교도가 다수인 사회를 다스린 튀르크계 술탄" },
  { name: "나스르 왕조의 그라나다", a: 1232, b: 1492, where: "에스파냐 남부", note: "이베리아의 마지막 이슬람 국가" },
  { name: "맘루크 술탄국", a: 1250, b: 1517, where: "이집트, 시리아, 히자즈", note: "노예 병사에서 술탄이 된 이들" },
  { name: "일 칸국", a: 1256, b: 1335, where: "이란, 이라크", note: "몽골. 1295년부터 이슬람" },
  { name: "오스만", a: 1299, b: 1922, where: "아나톨리아, 발칸", note: "가지(이슬람 전사)들의 튀르크계 변경 국가" },
  { name: "티무르 왕조", a: 1370, b: 1507, where: "중앙아시아, 이란", note: "티무르의 정복과 그 후계자들" },
];
export const SCHOLARS = [
  { name: "이븐 루시드(아베로에스)", life: '1126–1198', what: "아리스토텔레스 주석서. 유럽에서 라틴어로 읽힘" },
  { name: "나시르 앗딘 알투시", life: '1201–1274', what: "삼각법. 행성 모형. 마라게 천문대(1259)" },
  { name: "루미", life: '1207–1273', what: "수피 시인. 추종자들이 메블레비 교단을 세움" },
  { name: "이븐 바투타", life: "1304–c. 1369", what: "1325–1354년 모로코에서 중국까지 이슬람 세계를 여행함" },
  { name: "이븐 할둔", life: '1332–1406', what: "《역사서설》(무깟디마, 1377): 왕조가 흥하고 망하는 이치에 관한 이론" },
];
// Hülegü's march on Baghdad, 1256–1258: Samarkand, Merv, Tus, Rey, Hamadan, Baghdad
export const HULEGU = { pts: [[66.96, 39.65], [61.8, 37.6], [59.6, 36.3], [55.0, 35.9], [51.4, 35.6], [48.5, 34.8], [46.2, 34.2], [44.4, 33.3]], from: 1256, to: 1258 };
export const DI_PLACES = [
  { key: 'baghdad', name: "바그다드", lon: 44.4, lat: 33.3, sub: "1258년 약탈됨" }, { key: 'cairo', name: "카이로", lon: 31.24, lat: 30.04, sub: "맘루크의 수도" },
  { key: 'maragheh', name: "마라게", lon: 46.27, lat: 37.39, y: 1259, sub: "알투시의 천문대" }, { key: 'konya', name: "코니아", lon: 32.48, lat: 37.87, sub: "셀주크의 수도. 루미" },
  { key: 'bursa', name: "부르사", lon: 29.06, lat: 40.18, y: 1326, sub: "오스만 최초의 수도" }, { key: 'granada', name: "그라나다", lon: -3.6, lat: 37.18, sub: "나스르 왕국" },
  { key: 'delhi', name: "델리", lon: 77.2, lat: 28.6, sub: "델리 술탄국" }, { key: 'samarkand', name: "사마르칸트", lon: 66.96, lat: 39.65, y: 1370, sub: "티무르의 수도" },
  { key: 'mecca', name: "메카", lon: 39.83, lat: 21.42, sub: "하즈(메카 순례)" },
];

// ---------- 1.3 South and Southeast Asia ----------
export const STATES_SA = [
  { name: "델리 술탄국", faith: 'Muslim', dates: '1206–1526', how: "튀르크 기병. 장교에게 주는 토지(이크타). 비무슬림에게 매기는 지즈야 세금" },
  { name: "비자야나가라", faith: "힌두", dates: '1336–1646', how: "무사 왕들, 사원 후원과 조공. 바흐마니 술탄과의 전쟁" },
  { name: "라지푸트 왕국들", faith: "힌두", dates: "c. 700년경부터", how: "델리에 맞서 라자스탄의 요새를 지킨 무사 씨족들" },
  { name: "스리비자야", faith: "불교", dates: "c. 650–c. 1300", how: "말라카 해협을 지나는 선박에서 거둔 통행세" },
  { name: "마자파힛", faith: 'Hindu-Buddhist', dates: "1293–c. 1527", how: "자바의 쌀과 해상 무역. 섬들의 조공" },
  { name: "크메르 제국", faith: "힌두교, 이후 불교", dates: '802–1431', how: "앙코르 주변의 관개 벼농사. 신왕(神王)" },
  { name: "싱할라 왕국들", faith: "불교", dates: "기원전 c. 400년대–1815", how: "스리랑카의 상좌부 불교 왕들" },
];
export const ANGKOR = { built: "c. 1113–1150", king: "수리야바르만 2세", god: "비슈누", ha: 160, jvii: "c. 1181–1218", sacked: 1431 };   // site area: about 160 hectares
// a merchant ship's round trip, Gujarat to Malacca and back: how Islam crossed the Bay of Bengal
export const VOYAGE = { pts: [[72.6, 21.6], [72.2, 17], [74.6, 12.5], [75.8, 9.6], [77.6, 7.4], [80.6, 5.6], [86, 5.6], [92, 5.6], [95.6, 5.9], [98.4, 4.6], [100.6, 3.4], [102.25, 2.05]], leg: 7.5 };   // s per leg: two round trips a run
export const SA_PLACES = [
  { key: 'delhi', name: "델리", lon: 77.2, lat: 28.6, pal: 'red' }, { key: 'hampi', name: "함피", lon: 76.46, lat: 15.33, y: 1336, pal: 'blue' },
  { key: 'pagan', name: "파간", lon: 94.86, lat: 21.17, pal: 'blue' }, { key: 'palembang', name: "팔렘방", lon: 104.75, lat: -2.99, pal: 'blue' },
  { key: 'trowulan', name: "트로울란", lon: 112.38, lat: -7.56, y: 1293, pal: 'blue' }, { key: 'malacca', name: "말라카", lon: 102.25, lat: 2.2, y: 1400, pal: 'red' },
  { key: 'pasai', name: "파사이", lon: 97.15, lat: 5.15, y: 1290, pal: 'red' },
];

// ---------- 1.4 the Americas (pow: aztec the Mexica and their allies, inca, other: the Maya, Tarascans, Tlaxcala, Chimú) ----------
export const AM = { from: 1200, to: 1525 };
const AZTEC = [[-101.0, 21.6], [-98.0, 22.4], [-97.0, 21.2], [-96.0, 19.5], [-94.5, 18.2], [-94.0, 16.3], [-92.5, 15.4], [-92.1, 14.5], [-93.5, 15.6], [-96.0, 15.6],
  [-98.5, 16.3], [-100.6, 17.2], [-101.5, 18.3], [-100.6, 19.2]];
const INCA = [[-81, -3], [-80.5, 1.5], [-77.5, 2.5], [-76.5, 1.5], [-77.3, -1], [-76, -5], [-74.5, -9], [-72.5, -11.5], [-69.5, -12.5], [-67.5, -14.5], [-64.2, -17.5],
  [-63.6, -22], [-64.5, -27], [-66, -31], [-68.3, -34], [-70, -36], [-73.2, -36], [-71.6, -30], [-70.2, -18], [-72, -17], [-76, -14], [-78, -10], [-80, -6.5], [-81.2, -5]];
export const AMER = [
  { key: 'tlaxcala', pow: 'other', where: near(-98.2, 19.35, 0.5) },                                                  // never conquered
  { key: 'tarascan', pow: 'other', a: 1300, where: is('Mexico', t => t.lon < -100.6 && t.lon > -103.8 && t.lat > 18.2 && t.lat < 20.8) },
  { key: 'aztecCity', pow: 'aztec', a: 1325, where: near(-99.13, 19.43, 0.45) },
  { key: 'aztec', pow: 'aztec', seed: [-99.13, 19.43], d0: 1428, d1: 1515, far: 7.5, where: is('Mexico', P(AZTEC)) },   // the Triple Alliance from 1428; Soconusco by c. 1500
  { key: 'maya', pow: 'other', where: any(is('Mexico', t => t.lon > -91.6 && t.lat > 17.6), C("벨리즈"), is("과테말라", t => t.lat > 15.4)) },
  { key: 'incaCity', pow: 'inca', where: near(-72, -13.5, 1.3) },                                                     // the kingdom of Cuzco, before Pachacuti
  { key: 'inca', pow: 'inca', seed: [-72, -13.5], d0: 1438, d1: 1527, far: 22, where: tag(P(INCA), ["페루", "에콰도르", "볼리비아", "칠레", "아르헨티나", "콜롬비아"]) },
  { key: 'chimu', pow: 'other', b: 1470, where: is("페루", t => t.lat > -10.5 && t.lat < -3.6 && t.lon < -77.6) },
];
export const MEXICA = { founded: 1325, alliance: 1428, provinces: 38, city: '150,000–250,000' };   // Codex Mendoza (1540s): 38 tributary provinces; Tenochtitlan's population: estimates vary
export const INCA_FACTS = { pachacuti: '1438–1471', topa: '1471–1493', huayna: '1493–1527', roads: 30000 };   // UNESCO, Qhapaq Ñan: about 30,000 km
// the Inca roads from Cuzco: the highland road north to Quito and south toward Santiago, grown with the empire
export const ROADS = {
  north: [[-72, -13.5], [-74.0, -13.6], [-75.5, -11.8], [-76.6, -9.9], [-78.5, -7.16], [-79.0, -2.9], [-78.5, -0.22]],
  south: [[-72, -13.5], [-69.5, -15.8], [-67.5, -18.5], [-65.7, -21.4], [-66.3, -24.5], [-67.6, -28.5], [-69.0, -32.0], [-70.65, -33.45]],
};
export const AM_PLACES = [
  { key: 'mayapan', name: "마야판", lon: -89.46, lat: 20.63, y: 1220, end: 1441, pal: 'dark' }, { key: 'tzintzuntzan', name: "친춘찬", lon: -101.58, lat: 19.63, y: 1320, pal: 'dark' },
  { key: 'chan-chan', name: "찬찬", lon: -79.07, lat: -8.1, pal: 'dark' }, { key: 'quito', name: "키토", lon: -78.5, lat: -0.22, y: 1490, pal: 'blue' },
];

// ---------- 1.5 Africa ----------
export const MALI = { founded: 1235, musa: "1312–1337년경", hajj: 1324, mosque: 1327, battuta: 1352 };   // Mansa Musa's reign: dates vary
export const ZIMBABWE = { from: "c. 1200", to: "c. 1450", wall: 250, height: 11, tower: 10, people: '10,000–20,000' };   // Great Enclosure: about 250 m round, up to 11 m high; conical tower about 10 m
export const LALIBELA = { churches: 11, reign: "c. 1181–1221", solomonic: 1270 };   // UNESCO: 11 rock-hewn churches
// Mansa Musa's road to Mecca (schematic): Niani, across the Sahara to Cairo, then by the pilgrim road to Mecca
export const HAJJ = { pts: [[-8.4, 11.4], [-6.0, 14.6], [-3.0, 16.77], [-0.5, 21.0], [0.3, 27.9], [8.5, 30.0], [18.0, 29.4], [25.5, 29.2], [31.24, 30.04], [34.0, 28.8], [36.6, 26.0], [39.0, 23.5], [39.83, 21.42]],
  grow: [1324, 1336], walk: 15 };   // s for the caravan's trip: two a run
export const AF_PLACES = [
  { key: 'niani', name: "니아니", lon: -8.4, lat: 11.4, y: 1235, pal: 'red' }, { key: 'kano', name: "카노", lon: 8.52, lat: 12.0, pal: 'blue' },
  { key: 'kilwa', name: "킬와", lon: 39.51, lat: -8.96, pal: 'red' }, { key: 'mombasa', name: "몸바사", lon: 39.67, lat: -4.05, pal: 'red' }, { key: 'mogadishu', name: "모가디슈", lon: 45.34, lat: 2.04, pal: 'red' },
  { key: 'mbanza-kongo', name: "음반자 콩고", lon: 14.25, lat: -6.27, y: 1390, pal: 'blue' }, { key: 'benin', name: "베냉", lon: 5.62, lat: 6.34, pal: 'blue' },
  { key: 'cairo', name: "카이로", lon: 31.24, lat: 30.04, pal: 'red' }, { key: 'mecca', name: "메카", lon: 39.83, lat: 21.42, pal: 'red' },
];

// ---------- 1.6 Europe: the manor's three fields in rotation, a year at a time (three years a run) ----------
export const MANOR = { run: 30, years: 3 };
export const FIELDS = ["북쪽 밭", "동쪽 밭", "남쪽 밭"];
export const ROLES = [
  { key: 'winter', name: "겨울 곡식(밀, 호밀)", short: "겨울 곡식", h: 1 },
  { key: 'spring', name: "봄 작물(귀리, 보리, 완두, 콩)", short: "봄 작물", h: 0.62 },
  { key: 'fallow', name: "휴경지, 방목과 거름 주기", short: 'fallow', h: 0 },
];
export const roleOf = (field, year) => (field + year) % 3;       // a field goes winter → spring → fallow → winter
export const manorNow = c => { const v = 3 * frac(c / MANOR.run), k = Math.floor(v); return { k, w: v - k, roles: [0, 1, 2].map(i => roleOf(i, k)) }; };
export const CROPPED = { two: 1 / 2, three: 2 / 3 };              // the share of arable in crops each year
export const FEUDAL = [
  { key: 'serfs', name: "농민과 농노", pal: 'red', n: 12, owes: "영주에게 바치는 노동, 지대, 공납", gets: "농사지을 땅, 보호" },
  { key: 'knights', name: 'knights', pal: 'paper', n: 6, owes: "군사 봉사", gets: "봉토(장원 하나)" },
  { key: 'lords', name: "영주와 주교", pal: 'blue', n: 4, owes: "국왕에게 충성, 기사, 조언", gets: "큰 봉토" },
  { key: 'king', name: "국왕", pal: 'blue', n: 1, owes: "보호. 교회의 도유를 받음", gets: "충성과 봉사" },
];
export const PLAGUE = { from: 1347, to: 1351, share: "삼분의 일에서 절반" };

// ---------- 1.7 comparison: states on one strip, by region; f is the rulers' faith (as on the cover) ----------
export const ROWS = [
  { key: 'ea', name: "동아시아" }, { key: 'di', name: "이슬람 세계(다르 알이슬람)" }, { key: 'sa', name: "남아시아, 동남아시아" },
  { key: 'am', name: "아메리카" }, { key: 'af', name: "아프리카" }, { key: 'eu', name: "유럽" },
];
export const BARS = [
  { r: 'ea', name: "남송", a: 1127, b: 1279, f: 'asian' }, { r: 'ea', name: "원", a: 1271, b: 1368, f: 'mongol' }, { r: 'ea', name: "명", a: 1368, b: 1644, f: 'asian' },
  { r: 'di', name: "아바스 왕조", a: 750, b: 1258, f: 'islam' }, { r: 'di', name: "맘루크", a: 1250, b: 1517, f: 'islam' }, { r: 'di', name: "일 칸국", a: 1256, b: 1335, f: 'mongol' },
  { r: 'di', name: "오스만", a: 1299, b: 1922, f: 'islam' },
  { r: 'sa', name: "델리 술탄국", a: 1206, b: 1526, f: 'islam' }, { r: 'sa', name: "크메르", a: 802, b: 1431, f: 'asian' },
  { r: 'sa', name: "마자파힛", a: 1293, b: 1527, f: 'asian' }, { r: 'sa', name: "비자야나가라", a: 1336, b: 1646, f: 'asian' },
  { r: 'am', name: "마야판", a: 1220, b: 1441, f: 'local' }, { r: 'am', name: "치무", a: 900, b: 1470, f: 'local' }, { r: 'am', name: "멕시카", a: 1325, b: 1521, f: 'local' },
  { r: 'am', name: "잉카 제국", a: 1438, b: 1533, f: 'local' },
  { r: 'af', name: "그레이트 짐바브웨", a: 1220, b: 1450, f: 'local' }, { r: 'af', name: "말리", a: 1235, b: 1600, f: 'islam' }, { r: 'af', name: "솔로몬 왕조의 에티오피아", a: 1270, b: 1974, f: 'christ' },
  { r: 'eu', name: "비잔티움", a: 330, b: 1453, f: 'christ' }, { r: 'eu', name: "신성 로마 제국", a: 962, b: 1806, f: 'christ' }, { r: 'eu', name: "나스르 왕조의 그라나다", a: 1232, b: 1492, f: 'islam' },
];
export const TIME = { from: 1200, to: 1450 };
