// Consequences of industrialization (AP World History Unit 6), c. 1750–1900: every date, number and name the pages,
// plates, readouts and questions use, and the clock of each scene. Pure functions; every loop closes on its scene's run.
// Sources are noted line by line; where historians disagree (deaths, migrant totals, output shares) the pages say
// "about" or "estimates vary". Regions of rule are drawn by modern country, spreading from a seed between two dates:
// a schematic of control, not a survey.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's year: holds at the start, runs forward, holds at the end, so the loop closes behind the fade
export const yearOf = (c, run, a, b, hold = 0.06) => a + (b - a) * smooth(hold, 0.86, frac(c / run));
const lerpSeries = (S, x) => { if (x <= S[0][0]) return S[0][1]; for (let i = 1; i < S.length; i++) if (x <= S[i][0]) { const [a, p] = S[i - 1], [b, q] = S[i]; return p + (q - p) * (x - a) / (b - a); } return S[S.length - 1][1]; };

export const UNIT = { n: 6, from: 1750, to: 1900, share: '12–15%' };
const C = (...names) => t => names.includes(t.country);

// ---------- the cover and 6.3: the scramble for Africa, 1870–1914 (Britannica, by country) ----------
// pow: br Britain, fr France, ot the other powers (Belgium's king, Germany, Portugal, Italy, Spain). The dates are the
// start of conquest or treaty and the year control was effective; a region's tiles fill from its seed between them.
export const AFR = { run: 30, from: 1870, to: 1914, resFrom: 1850, share1870: 10, share1914: 90 };   // about 10% of Africa under European rule in 1870, about 90% by 1914
export const afrYear = (c, res = 0) => yearOf(c, AFR.run, AFR.from + (AFR.resFrom - AFR.from) * res, AFR.to);
export const AFRICA = [
  // Britain
  { pow: 'br', name: "케이프 식민지, 나탈, 이어 보어인 공화국들", d0: 1806, d1: 1902, seed: [18.4, -33.9], where: C("남아프리카 공화국") },
  { pow: 'br', name: "바수톨란드 (레소토)", d0: 1868, d1: 1868, seed: [27.5, -29.3], where: C("레소토") },
  { pow: 'br', name: "스와질란드", d0: 1903, d1: 1906, seed: [31.1, -26.3], where: C('eSwatini') },
  { pow: 'br', name: "베추아날란드 (보츠와나)", d0: 1885, d1: 1895, seed: [25.9, -24.6], where: C("보츠와나") },
  { pow: 'br', name: "남로디지아 (짐바브웨)", d0: 1890, d1: 1897, seed: [29, -21], where: C("짐바브웨") },
  { pow: 'br', name: "북로디지아 (잠비아)", d0: 1891, d1: 1900, seed: [28, -15.4], where: C("잠비아") },
  { pow: 'br', name: "니아살란드 (말라위)", d0: 1891, d1: 1895, seed: [35, -15.8], where: C("말라위") },
  { pow: 'br', name: "이집트", d0: 1882, d1: 1882.6, seed: [29.9, 31.2], where: C("이집트") },
  { pow: 'br', name: "영국-이집트령 수단", d0: 1896, d1: 1899, seed: [31, 21.5], where: C("수단", "남수단") },
  { pow: 'br', name: "우간다", d0: 1890, d1: 1896, seed: [32.6, 0.3], where: C("우간다") },
  { pow: 'br', name: "영국령 동아프리카 (케냐)", d0: 1888, d1: 1900, seed: [39.7, -4], where: C("케냐") },
  { pow: 'br', name: "영국령 소말릴란드", d0: 1884, d1: 1887, seed: [45, 10.4], where: C("소말릴란드") },
  { pow: 'br', name: "라고스, 이어 나이지리아", d0: 1861, d1: 1903, seed: [3.4, 6.5], where: C('Nigeria') },
  { pow: 'br', name: "골드코스트와 아산티 (가나)", d0: 1874, d1: 1901, seed: [-1.25, 5.1], where: C("가나") },
  { pow: 'br', name: "시에라리온", d0: 1808, d1: 1896, seed: [-13.2, 8.5], where: C("시에라리온") },
  { pow: 'br', name: "감비아", d0: 1816, d1: 1894, seed: [-16.6, 13.45], where: C("감비아") },
  // France
  { pow: 'fr', name: "알제리", d0: 1830, d1: 1900, seed: [3.06, 36.75], where: C("알제리") },
  { pow: 'fr', name: "튀니지", d0: 1881, d1: 1882, seed: [10.2, 36.8], where: C("튀니지") },
  { pow: 'fr', name: 'Morocco', d0: 1907, d1: 1912, seed: [-7.6, 33.6], where: t => t.country === 'Morocco' && t.lat < 34.8 },
  { pow: 'fr', name: "세네갈", d0: 1854, d1: 1890, seed: [-16.5, 16], where: C("세네갈") },
  { pow: 'fr', name: "모리타니", d0: 1902, d1: 1912, seed: [-16, 18], where: C("모리타니") },
  { pow: 'fr', name: "프랑스령 수단 (말리)", d0: 1880, d1: 1898, seed: [-11.4, 14.4], where: C("말리") },
  { pow: 'fr', name: "기니", d0: 1880, d1: 1898, seed: [-13.7, 9.5], where: C("기니") },
  { pow: 'fr', name: "코트디부아르", d0: 1886, d1: 1898, seed: [-3.7, 5.2], where: C("코트디부아르") },
  { pow: 'fr', name: "오트볼타 (부르키나파소)", d0: 1895, d1: 1898, seed: [-1.5, 12.4], where: C("부르키나파소") },
  { pow: 'fr', name: "다호메이 (베냉)", d0: 1883, d1: 1894, seed: [2.6, 6.5], where: C("베냉") },
  { pow: 'fr', name: "니제르", d0: 1897, d1: 1912, seed: [2.1, 13.5], where: C("니제르") },
  { pow: 'fr', name: "차드", d0: 1897, d1: 1912, seed: [15, 12.1], where: C("차드") },
  { pow: 'fr', name: "우방기샤리 (중앙아프리카 공화국)", d0: 1889, d1: 1903, seed: [18.6, 4.4], where: C("중앙아프리카 공화국") },
  { pow: 'fr', name: "프랑스령 콩고와 가봉", d0: 1880, d1: 1890, seed: [9.45, 0.4], where: C("콩고", "가봉") },
  { pow: 'fr', name: "마다가스카르", d0: 1894, d1: 1897, seed: [46.3, -15.7], where: C("마다가스카르") },
  { pow: 'fr', name: "프랑스령 소말릴란드 (지부티)", d0: 1884, d1: 1888, seed: [43.1, 11.6], where: C("지부티") },
  // the other powers
  { pow: 'ot', who: "벨기에", name: "콩고 자유국 (레오폴드 2세의 소유), 1908년부터 벨기에령 콩고", d0: 1879, d1: 1895, seed: [13.05, -5.85], where: C("콩고민주공화국") },
  { pow: 'ot', who: "독일", name: "토고란트", d0: 1884, d1: 1899, seed: [1.2, 6.1], where: C("토고") },
  { pow: 'ot', who: "독일", name: "카메룬", d0: 1884, d1: 1907, seed: [9.7, 4.05], where: C("카메룬") },
  { pow: 'ot', who: "독일", name: "독일령 남서아프리카", d0: 1884, d1: 1894, seed: [15.15, -26.65], where: C("나미비아") },
  { pow: 'ot', who: "독일", name: "독일령 동아프리카", d0: 1885, d1: 1898, seed: [39.3, -6.8], where: C("탄자니아", "르완다", "부룬디") },
  { pow: 'ot', who: "포르투갈", name: "앙골라 (해안)", d0: 1575, d1: 1850, seed: [13.2, -8.8], where: t => t.country === 'Angola' && t.lon < 14.6 },
  { pow: 'ot', who: "포르투갈", name: "앙골라 (내륙)", d0: 1880, d1: 1915, seed: [15, -11], where: C('Angola') },
  { pow: 'ot', who: "포르투갈", name: "모잠비크", d0: 1880, d1: 1902, seed: [34.8, -19.8], where: C("모잠비크") },
  { pow: 'ot', who: "포르투갈", name: "포르투갈령 기니", d0: 1879, d1: 1915, seed: [-15.6, 11.85], where: C('Guinea-Bissau') },
  { pow: 'ot', who: "이탈리아", name: "에리트레아", d0: 1882, d1: 1890, seed: [42.7, 13], where: C("에리트레아") },
  { pow: 'ot', who: "이탈리아", name: "이탈리아령 소말릴란드", d0: 1889, d1: 1905, seed: [45.3, 2.05], where: C("소말리아") },
  { pow: 'ot', who: "이탈리아", name: "리비아 (오스만 제국에서 빼앗음)", d0: 1911, d1: 1912.5, seed: [13.2, 32.9], where: C("리비아") },
  { pow: 'ot', who: "스페인", name: "에스파냐령 사하라", d0: 1884, d1: 1912, seed: [-15.9, 23.7], where: C("서사하라") },
  { pow: 'ot', who: "스페인", name: "모로코 북부", d0: 1912, d1: 1913, seed: [-5.3, 35.6], where: t => t.country === 'Morocco' && t.lat >= 34.8 },
  { pow: 'ot', who: "스페인", name: "에스파냐령 기니", d0: 1858, d1: 1900, seed: [8.8, 3.75], where: C("적도 기니") },
];
export const INDEPENDENT = ["에티오피아", "라이베리아"];   // the two African states still independent in 1914
// the African countries (the map also shows southern Europe and Arabia)
export const AFRICAN = ["알제리", "튀니지", 'Morocco', "리비아", "이집트", "서사하라", "모리타니", "말리", "니제르", "차드", "수단", "에리트레아", "세네갈", "부르키나파소", "에티오피아", "감비아", 'Nigeria',
  "카메룬", 'Guinea-Bissau', "기니", "지부티", "베냉", "남수단", "소말리아", "가나", "토고", "소말릴란드", "코트디부아르", "중앙아프리카 공화국", "시에라리온", "라이베리아", "케냐",
  "콩고민주공화국", "우간다", "콩고", "적도 기니", "가봉", "상투메 프린시페", "르완다", "탄자니아", "부룬디", 'Angola', "잠비아", "말라위", "모잠비크", "마다가스카르", "짐바브웨",
  "나미비아", "보츠와나", "남아프리카 공화국", 'eSwatini', "레소토"];
// the scramble's turning points (Britannica)
export const AFR_EVENTS = [
  { y: 1869, text: "수에즈 운하 개통" },
  { y: 1879, text: "스탠리가 레오폴드 2세를 위해 콩고를 차지하다" },
  { y: 1882, text: "영국이 이집트를 점령하다" },
  { y: 1884, text: "베를린 회의, 1884–1885년" },
  { y: 1885, text: "레오폴드 2세의 콩고 자유국이 승인되다" },
  { y: 1896, text: "에티오피아가 아드와에서 이탈리아를 물리치다 (3월 1일)" },
  { y: 1898, text: "옴두르만, 파쇼다 사건" },
  { y: 1899, text: "남아프리카 (보어) 전쟁, 1899–1902년" },
  { y: 1908, text: "벨기에가 레오폴드 2세에게서 콩고를 넘겨받다" },
  { y: 1912, text: "모로코 분할, 이탈리아의 리비아 점령" },
];
export const afrEvent = y => AFR_EVENTS.filter(e => e.y <= y + 1e-6).pop() || null;
export const AFR_PLACES = [
  { name: "수에즈 운하", y: 1869, lon: 32.35, lat: 30.6 },
  { name: 'Adwa', y: 1896, lon: 38.9, lat: 14.17 },
  { name: "파쇼다", y: 1898, lon: 32.1, lat: 9.9 },
  { name: "킴벌리", y: 1871, lon: 24.77, lat: -28.74 },
];
export const BERLIN = { from: 1884, to: 1885, powers: 14 };   // 14 states sent delegates; no African ruler was invited
// 6.3: resistance in Africa, each rising in its year (Britannica)
export const RESIST = [
  { key: 'xhosa', name: "코사족의 소 도살", y: 1856, end: 1857, lon: 27.5, lat: -32.8, kind: 'millenarian', text: "농카우세의 예언: 소를 죽이면 죽은 이들이 일어나고 영국인이 쓸려 갈 것이라 했습니다. 수만 명이 굶어 죽었습니다." },
  { key: 'zulu', name: "줄루 왕국, 이산들와나", y: 1879, lon: 30.65, lat: -28.36, kind: 'direct', text: "줄루군은 이산들와나(1879년 1월 22일)에서 영국군 부대를 격파했지만, 그해 7월 울룬디에서 영국이 승리했습니다." },
  { key: 'mahdi', name: "마흐디 국가", y: 1881, end: 1898, lon: 32.48, lat: 15.65, kind: 'religious', text: "마흐디 무함마드 아마드는 이집트인과 영국인을 수단에서 몰아냈고(하르툼, 1885), 그의 국가는 1898년 옴두르만에서 무너졌습니다." },
  { key: 'samori', name: "사모리 투레", y: 1882, end: 1898, lon: -8.9, lat: 10.6, kind: 'direct', text: "사모리 투레의 와술루 제국은 그가 1898년 붙잡힐 때까지 16년 동안 프랑스와 싸웠습니다." },
  { key: 'adwa', name: "에티오피아, 아드와", y: 1896, lon: 38.9, lat: 14.17, kind: 'state', text: "근대식 소총으로 무장한 메넬리크 2세의 군대가 아드와에서 이탈리아를 물리쳤고, 에티오피아는 독립을 유지했습니다." },
  { key: 'asante', name: "야 아산테와", y: 1900, lon: -1.62, lat: 6.69, kind: 'direct', text: "아산티의 왕대비 야 아산테와는 영국에 맞서 황금 의자 전쟁을 이끌었습니다(1900)." },
];
export const resistNow = y => RESIST.filter(r => r.y <= y + 1e-6).pop() || null;

// ---------- 6.1 rationales: Europe's share of the world's land, and the motives ----------
// Fieldhouse's figures, as quoted by Headrick (The Tools of Empire, 1981): land occupied or controlled by Europeans and
// their descendants (including former colonies such as the Americas), percent of the world's land surface
export const LANDSHARE = [[1800, 35], [1878, 67], [1914, 84]];
export const WHY = { run: 30 };
export const MOTIVES = [
  { key: 'econ', name: "경제", what: "산업에 필요한 원료, 시장, 투자처" },
  { key: 'ideas', name: "이념", what: "'문명화의 사명', 선교사, 사회 진화론" },
  { key: 'nation', name: "민족주의", what: "위신, 경쟁, 항구와 석탄 보급소" },
  { key: 'tools', name: "수단", what: "증기선, 키니네, 후장총, 맥심 기관총" },
];
export const motiveU = (c, i) => { const u = frac(c / WHY.run); return smooth(0.03 + 0.14 * i, 0.13 + 0.14 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const motiveNow = c => { const u = frac(c / WHY.run); let k = 0; MOTIVES.forEach((m, i) => { if (u >= 0.03 + 0.14 * i) k = i; }); return MOTIVES[k]; };
export const barU = (c, i) => { const u = frac(c / WHY.run); return smooth(0.1 + 0.16 * i, 0.24 + 0.16 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const IDEAS = {
  spencer: { who: "허버트 스펜서", y: 1864, what: "'적자생존'" },
  kipling: { who: "러디어드 키플링", y: 1899, what: "'백인의 짐'" },
  ferry: { y: 1885, who: "쥘 페리" },          // his speech on colonial policy to the Chamber of Deputies, 28 July 1885
  maxim: 1884, quinine: 1820,                      // the Maxim gun demonstrated in 1884; quinine isolated in 1820 (Pelletier and Caventou)
};

// ---------- 6.2 state expansion in Asia and the Pacific, 1750–1914 ----------
// Each area's tiles take the date of the nearest of its seeds (Britannica): British India annexed piece by piece,
// French Indochina, the Dutch East Indies, Russia's Central Asia, Japan's Taiwan and Korea; the Philippines Spanish,
// then American from 1898. pow: br, fr, ot (Netherlands, Russia, Japan, the US), old (Spain and Portugal)
export const ASIA = { run: 30, from: 1750, to: 1914 };
export const asiaYear = c => yearOf(c, ASIA.run, ASIA.from, ASIA.to);
export const ASIA_RULE = [
  { pow: 'br', name: "영국령 인도", where: C("인도", "파키스탄", "방글라데시"), seeds: [
    [88.4, 22.6, 1757, "벵골 (플라시)"], [85.5, 25.5, 1765, "비하르"], [80.3, 13.1, 1792, "카르나틱"], [76.6, 12.3, 1799, "마이소르"], [78.5, 10.5, 1801, "남쪽 끝"],
    [77.2, 28.6, 1803, "델리"], [72.9, 19.1, 1818, "마라타 지역"], [78.2, 22.5, 1818, "중부 인도"], [74, 26.5, 1818, "라지푸타나"], [92, 26.2, 1826, "아삼"],
    [68.4, 25.4, 1843, "신드"], [74.3, 31.5, 1849, "펀자브"], [75, 34, 1846, "카슈미르"], [81, 26.8, 1856, "아와드"], [70, 31, 1849, "변경 지대"]] },
  { pow: 'br', name: "실론", where: C("스리랑카"), seeds: [[79.9, 6.9, 1796, "실론"]] },
  { pow: 'br', name: "버마", where: C("미얀마"), seeds: [[93.5, 20.2, 1826, "아라칸"], [98.4, 14, 1826, "테나세림"], [96.2, 16.8, 1852, "하부 버마"], [96.1, 21.9, 1885, "상부 버마"], [97, 25.4, 1886, "북부"]] },
  { pow: 'br', name: "말라야와 보르네오", where: t => ["말레이시아", "싱가포르", "브루나이"].includes(t.country), seeds: [[100.3, 5.4, 1786, "페낭"], [103.8, 1.35, 1819, "싱가포르"], [101.7, 3.1, 1874, "말레이 연방들"], [102.5, 5, 1909, "북부 주들"], [113, 3, 1888, "사라왁, 브루나이, 북보르네오"]] },
  { pow: 'fr', name: "프랑스령 인도차이나", where: C("베트남", "캄보디아", "라오스"), seeds: [[106.7, 10.8, 1859, "사이공, 코친차이나"], [104.9, 11.6, 1863, "캄보디아"], [107.6, 16.5, 1883, "안남"], [105.8, 21, 1884, "통킹"], [102.6, 18, 1893, "라오스"]] },
  { pow: 'ot', who: "네덜란드", name: "네덜란드령 동인도", where: C("인도네시아"), seeds: [[106.8, -6.2, 1750, "바타비아"], [110.4, -7.5, 1830, "자바 (자바 전쟁 이후)"], [100.4, -0.9, 1838, "서수마트라"], [104, -3, 1860, "남수마트라"],
    [113, -1, 1860, "보르네오"], [128, -3.5, 1750, "몰루카 제도"], [120, -2, 1905, "술라웨시"], [95.3, 5.4, 1904, "아체"], [115.2, -8.5, 1908, "발리"], [138, -4, 1898, "서뉴기니"], [121, -9.5, 1910, "소순다 열도"]] },
  { pow: 'ot', who: "독일과 영국", name: "뉴기니", where: C("파푸아뉴기니"), seeds: [[147, -6, 1884, "뉴기니"]] },
  { pow: 'ot', who: 'Russia', name: "러시아령 중앙아시아", where: C("카자흐스탄", "우즈베키스탄", "키르기스스탄", "타지키스탄", "투르크메니스탄"), seeds: [[72, 50, 1822, "카자흐 초원"], [76.9, 43.25, 1854, "베르니 (알마티)"],
    [69.3, 41.3, 1865, "타슈켄트"], [67, 39.65, 1868, "사마르칸트"], [71.8, 40.4, 1876, "코칸드"], [68.8, 38.6, 1868, "부하라 (보호국)"], [61.8, 37.6, 1884, "메르브"], [74.6, 42.9, 1867, "키르기스 지역"]] },
  { pow: 'ot', who: 'Russia', name: "러시아 극동", where: t => t.country === 'Russia' && t.lon > 127 && t.lat < 54, seeds: [[132, 47, 1858, "아무르"], [131.9, 43.1, 1860, "블라디보스토크"]] },
  { pow: 'ot', who: "일본", name: 'Taiwan', where: C('Taiwan'), seeds: [[121, 23.7, 1895, 'Taiwan']] },
  { pow: 'ot', who: "일본", name: "한국", where: C("북한", "대한민국"), seeds: [[126.98, 37.57, 1905, "한국 (1905년 보호국, 1910년 병합)"]] },
  { pow: 'ot', who: "미국", name: "필리핀", where: C("필리핀"), seeds: [[121, 14.6, 1898, "필리핀"]] },
  { pow: 'old', who: "스페인", name: "에스파냐령 필리핀", where: C("필리핀"), seeds: [[121, 14.6, 1571, "마닐라"]], until: 1898 },
  { pow: 'old', who: "포르투갈", name: "포르투갈령 티모르", where: C('Timor-Leste'), seeds: [[125.6, -8.55, 1702, "딜리"]] },
];
export const RUSSIA_OLD = 1700;   // Siberia: Russian since the 1600s
export const ASIA_PLACES = [
  { key: 'plassey', name: "플라시", y: 1757, lon: 88.25, lat: 23.8, pow: 'br' },
  { key: 'singapore', name: "싱가포르", y: 1819, lon: 103.8, lat: 1.35, pow: 'br' },
  { key: 'hong-kong', name: "홍콩", y: 1842, lon: 114.17, lat: 22.3, pow: 'br' },
  { key: 'meerut-1857', name: "메러트, 1857", y: 1857, lon: 77.7, lat: 29, pow: 'br' },
  { key: 'saigon', name: "사이공", y: 1859, lon: 106.7, lat: 10.8, pow: 'fr' },
  { key: 'tashkent', name: "타슈켄트", y: 1865, lon: 69.3, lat: 41.3, pow: 'ot' },
  { key: 'seoul', name: "서울", y: 1910, lon: 126.98, lat: 37.57, pow: 'ot' },
];
export const ASIA_EVENTS = [
  { y: 1757, text: "동인도 회사가 플라시에서 승리하다" },
  { y: 1765, text: "회사가 벵골에서 세금을 거둘 권리를 얻다" },
  { y: 1799, text: "마이소르가 무너지다 (티푸 술탄 전사)" },
  { y: 1818, text: "마라타 세력이 패배하다" },
  { y: 1825, text: "네덜란드 지배에 맞선 자바 전쟁 (1825–1830)" },
  { y: 1830, text: "자바의 강제 재배 제도" },
  { y: 1849, text: "영국이 펀자브를 병합하다" },
  { y: 1857, text: "인도 대반란, 1857–1858" },
  { y: 1858, text: "인도의 영국 왕실 통치: 영국령 인도 제국" },
  { y: 1862, text: "프랑스가 코친차이나를 차지하다" },
  { y: 1865, text: "러시아가 타슈켄트를 차지하다" },
  { y: 1876, text: "빅토리아가 인도 황제가 되다" },
  { y: 1885, text: "영국이 상부 버마를 정복하다" },
  { y: 1887, text: "프랑스가 인도차이나 연방을 세우다" },
  { y: 1895, text: "일본이 타이완을 차지하다" },
  { y: 1898, text: "미국이 하와이와 필리핀을 차지하다" },
  { y: 1910, text: "일본이 한국을 병합하다" },
];
export const asiaEvent = y => ASIA_EVENTS.filter(e => e.y <= y + 1e-6).pop() || null;
export const INDIA = { plassey: 1757, revolt: [1857, 1858], raj: 1858, empress: 1876, congress: 1885 };   // the Indian National Congress: 1885

// ---------- 6.4 export economies: a raw material each, carried to the industrial core, finished goods back ----------
// (Britannica; the regions are the classic examples the course names: cotton, rubber, palm oil, sugar, wheat, meat,
// guano, metals and minerals)
export const ECON = { run: 30 };
export const EXPORTS = [
  { key: 'cotton', name: 'cotton', where: "이집트, 인도, 미국 남부", at: [[31, 30.2], [77, 21], [-87, 33]], cty: ["이집트", "인도"], states: ['MS', 'AL', 'GA', 'SC', 'LA', 'TX', 'AR', 'TN'] },
  { key: 'rubber', name: 'rubber', where: "콩고, 아마존", at: [[23, -2], [-60, -3.1]], cty: ["콩고민주공화국"], poly: [[-70, 1], [-50, 1], [-50, -9], [-70, -9]], polyCty: "브라질" },
  { key: 'palm', name: "팜유", where: "서아프리카", at: [[7, 6]], cty: ['Nigeria', "가나", "베냉", "토고", "코트디부아르", "시에라리온"] },
  { key: 'sugar', name: 'sugar', where: "쿠바, 하와이, 자바", at: [[-79, 22], [110.4, -7.3]], cty: ["쿠바"], poly: [[105, -6], [115, -6], [115, -9], [105, -9]], polyCty: "인도네시아" },
  { key: 'wheat', name: "밀과 쇠고기", where: "아르헨티나, 오스트레일리아", at: [[-61, -34], [146, -33]], cty: ["아르헨티나", "우루과이"], poly: [[138, -26], [154, -26], [154, -39], [138, -39]], polyCty: "오스트레일리아" },
  { key: 'guano', name: "구아노와 질산염", where: "페루, 칠레", at: [[-76.2, -13.6], [-69.9, -21]], cty: ["페루", "칠레"] },
  { key: 'minerals', name: "금, 다이아몬드, 구리", where: "남아프리카, 칠레, 잠비아", at: [[28, -26.2], [24.77, -28.74]], cty: ["남아프리카 공화국"] },
];
export const CORE = ['United Kingdom', "프랑스", "독일", "벨기에", "네덜란드"];
export const CORE_US = ['NY', 'PA', 'NJ', 'MA', 'CT', 'RI', 'OH', 'MI', 'IL', 'IN', 'WI', 'MD', 'DE', 'NH', 'VT', 'ME'];
export const LONDON = [-0.1, 51.5];
export const EX_T = { first: 0.04, step: 0.1, fly: 0.12, back: 0.8 };   // each commodity's slot in the run; finished goods go back out at 0.8
export const exportU = (c, i) => { const s = EX_T.first + EX_T.step * i; return smooth(s, s + EX_T.fly, frac(c / ECON.run)); };
export const goodsU = c => smooth(EX_T.back, EX_T.back + 0.1, frac(c / ECON.run));
export const exportNow = c => { const u = frac(c / ECON.run); if (u >= EX_T.back) return null; let k = 0; EXPORTS.forEach((e, i) => { if (u >= EX_T.first + EX_T.step * i) k = i; }); return EXPORTS[k]; };
// shares of world manufacturing output, percent (Bairoch 1982, as tabulated by Paul Kennedy, The Rise and Fall of the
// Great Powers, 1987, table 6). Other historians think Asia's early shares too high, but the direction is not disputed.
export const MFG_YEARS = [1750, 1800, 1830, 1860, 1880, 1900];
export const MFG = {
  china: [32.8, 33.3, 29.8, 19.7, 12.5, 6.2],
  india: [24.5, 19.7, 17.6, 8.6, 2.8, 1.7],
  uk: [1.9, 4.3, 9.5, 19.9, 22.9, 18.5],
  us: [0.1, 0.8, 2.4, 7.2, 14.7, 23.6],
};
export const mfgAt = (k, y) => MFG[k][MFG_YEARS.indexOf(y)];
export const SUEZ = { opened: 1869, shares: 1875, egyptDebt: 1876 };   // Britain bought Egypt's canal shares in 1875; the Caisse de la Dette, 1876
export const KIMBERLEY = 1871, RAND = 1886, DEBEERS = 1888;

// ---------- 6.5 economic imperialism in China: opium in, silver out, the treaty ports, the spheres ----------
export const CHINA = { run: 30, from: 1800, to: 1900 };
export const chinaYear = c => yearOf(c, CHINA.run, CHINA.from, CHINA.to);
// opium chests imported a year: about 4,500 in 1800, about 10,000 in the 1820s, about 40,000 by 1838 (Britannica;
// estimates vary). Drawn one chest per thousand.
export const OPIUM = [[1800, 4500], [1825, 10000], [1838, 40000]];
export const opiumAt = y => y > 1839 ? null : Math.exp(lerpSeries(OPIUM.map(([a, b]) => [a, Math.log(b)]), y));
export const LIN = { y: 1839, chests: 20283, place: "후먼" };   // Lin Zexu destroyed 20,283 chests at Humen, June 1839
export const OPIUM_WARS = [{ n: "제1차", from: 1839, to: 1842, treaty: "난징 조약 (1842)" }, { n: "제2차", from: 1856, to: 1860, treaty: "톈진 조약 (1858), 베이징 협약 (1860)" }];
export const NANJING = { y: 1842, indemnity: 21, ports: 5, cede: "홍콩" };   // 21 million silver dollars; five ports; Hong Kong ceded
export const PORTS = [
  { name: "광저우 (광둥)", y: 1842, lon: 113.26, lat: 23.13 }, { name: "샤먼 (아모이)", y: 1842, lon: 118.08, lat: 24.48 }, { name: "푸저우", y: 1842, lon: 119.3, lat: 26.08 },
  { name: "닝보", y: 1842, lon: 121.55, lat: 29.87 }, { name: "상하이", y: 1842, lon: 121.47, lat: 31.23 },
  { name: "톈진", y: 1860, lon: 117.2, lat: 39.13 }, { name: "한커우", y: 1861, lon: 114.3, lat: 30.6 }, { name: "잉커우 (뉴좡)", y: 1861, lon: 122.2, lat: 40.7 },
];
// spheres of influence, about 1898 (Britannica): rough polygons over the provinces, [lon, lat]
export const SPHERES = [
  { pow: 'br', name: "영국: 양쯔강 유역", y: 1898, poly: [[102, 33.5], [112, 33.5], [118.5, 34.5], [122.5, 32.5], [122.5, 28.5], [117, 28], [113, 25.3], [108, 26], [102, 26.5], [97.5, 28.5], [99, 32]] },
  { pow: 'fr', name: "프랑스: 윈난, 광시, 광저우만", y: 1897, poly: [[97.5, 28.5], [102, 26.5], [108, 26], [111.5, 24], [111.5, 21], [106, 21.5], [101, 21], [97.5, 24]] },
  { pow: 'ot', who: "독일", name: "독일: 산둥", y: 1898, poly: [[114.8, 36.2], [115.5, 38.3], [118.5, 38.4], [122.8, 37.6], [121, 35.4], [118.5, 34.4], [116, 34.6]] },
  { pow: 'ot', who: 'Russia', name: "러시아: 만주", y: 1898, poly: [[119, 40.5], [121, 38.7], [123, 39.6], [125, 40.2], [131, 42.5], [135, 48.5], [127, 53.6], [119, 53.4], [117, 47]] },
  { pow: 'ot', who: "일본", name: "일본: 푸젠", y: 1898, poly: [[115.8, 24.6], [117, 23.5], [120.5, 26.5], [120.5, 28], [118.2, 28.3], [116.4, 26.5]] },
];
export const CHINA_EVENTS = [
  { y: 1800, text: "인도산 아편이 광저우로, 대금은 은으로 지불" },
  { y: 1839, text: "임칙서가 20,283상자를 폐기하다" },
  { y: 1840, text: "제1차 아편 전쟁 (1839–1842)" },
  { y: 1842, text: "난징 조약: 홍콩, 항구 다섯 곳" },
  { y: 1850, text: "태평천국 운동 (1850–1864)" },
  { y: 1856, text: "제2차 아편 전쟁 (1856–1860)" },
  { y: 1860, text: "베이징 협약: 항구가 더 열리다" },
  { y: 1895, text: "일본이 중국을 이기다, 타이완 할양" },
  { y: 1898, text: "열강이 세력권을 나누다" },
  { y: 1899, text: "미국의 '문호 개방' 통첩" },
];
export const chinaEvent = y => CHINA_EVENTS.filter(e => e.y <= y + 1e-6).pop() || null;
export const OPIUM_ROUTE = [[88.3, 22.5], [89, 19.5], [92, 14], [95, 8.5], [98.3, 5.8], [100.8, 3], [103.9, 1.2], [106, 4.5], [109.3, 11], [111.5, 17], [113.6, 22.2]];
export const CANTON = [113.26, 23.13], CALCUTTA = [88.35, 22.55];
export const LATAM = { britishInvest: "철도, 항만, 광산, 대출", bananas: 1899 };   // United Fruit: 1899

// ---------- 6.6 and 6.7 migration: McKeown's three great circuits, the coerced routes, the enclaves ----------
// Adam McKeown, "Global Migration, 1846–1940," Journal of World History 15 (2004): long-distance migrants, millions
export const CIRCUITS = [
  { key: 'atl', name: "아메리카로 간 유럽인", lo: 55, hi: 58, pal: 'red', routes: [
    [[-8, 53.3], [-30, 50], [-55, 44], [-71.06, 42.36]], [[10, 53.5], [0, 50.5], [-30, 45], [-74, 40.7]], [[24, 57], [0, 57.5], [-40, 52], [-71.2, 46.8]],
    [[14.3, 40.8], [-6, 36], [-18, 30], [-30, 18], [-46.3, -23.9]], [[14.3, 40.8], [-6, 36], [-18, 30], [-30, 8], [-58.4, -34.6]]] },
  { key: 'south', name: "동남아시아, 인도양 연안, 남태평양으로 간 인도인과 중국 남부 사람", short: "동남아시아로 간 인도인과 중국 남부 사람", lo: 48, hi: 52, pal: 'blue', routes: [
    [[88.3, 22.5], [92, 17], [96.2, 16.8]], [[80.3, 13.1], [90, 6], [100.3, 5.4], [101.7, 3.1]], [[113.3, 23.1], [110, 12], [103.8, 1.35]],
    [[118.1, 24.5], [120, 18], [120.97, 14.6]], [[113.3, 23.1], [109, 5], [106.8, -6.2]], [[80.3, 13.1], [70, -5], [57.5, -20.2]]] },
  { key: 'north', name: "만주, 시베리아, 중앙아시아로 간 동북아시아인과 러시아인", short: "만주, 시베리아, 중앙아시아로", lo: 46, hi: 51, pal: 'dark', routes: [
    [[117, 36.5], [121, 40], [123.4, 41.8], [126.6, 45.8]], [[37.6, 55.75], [60, 56], [82.9, 55]], [[30.5, 50.4], [50, 48], [69.3, 41.3]], [[37.6, 55.75], [70, 54], [104.3, 52.3]]] },
];
export const MCKEOWN = { from: 1846, to: 1940 };
// coerced and contract labor (Northrup, Indentured Labor in the Age of Imperialism, 1995; Britannica)
export const BOUND = [
  { key: 'india', name: "계약 노동자 인도인", to: "모리셔스, 카리브해, 나탈, 피지", y0: 1834, y1: 1917, routes: [
    [[80.3, 13.1], [60, -15], [20, -37], [-10, -15], [-40, 0], [-61.2, 10.6]], [[80.3, 13.1], [55, -15], [31, -29.9]], [[80.3, 13.1], [100, -15], [120, -37], [155, -35], [178.4, -18.1]]] },
  { key: 'china', name: "중국인 계약 노동자", to: "쿠바와 페루", y0: 1847, y1: 1874, routes: [
    [[113.3, 23.1], [106, -7], [60, -32], [20, -37], [-20, -5], [-60, 15], [-82.4, 23.1]]] },
  { key: 'convict', name: "영국인 죄수", to: "오스트레일리아", y0: 1788, y1: 1868, routes: [
    [[-0.1, 51.5], [-20, 20], [0, -30], [20, -38], [80, -40], [115, -35], [151.2, -33.9]]] },
];
export const CONVICTS = 162000;   // transported to Australia, 1788–1868 (about)
export const CUBA_CHINESE = 125000, PERU_CHINESE = 100000;   // about, 1847–1874
export const INDIAN_INDENTURED = 1.3;   // millions, about (Northrup)
export const MIG = { run: 30 };
export const IRELAND = { c1841: 8175124, c1851: 6552385, died: 1, left: 1 };   // census of Ireland; the famine, 1845–1852: about a million died, a million or more emigrated
export const WORLDPOP = [[1800, 1.0], [1900, 1.6]];   // billions, about (UN estimates)
// 6.7: enclaves (red) and receiving societies' restrictions (blue), each rising in its year
export const ENCLAVES = [
  { key: 'chinatown-san-francisco', name: "샌프란시스코 차이나타운", y: 1850, lon: -122.4, lat: 37.8 },
  { key: 'irish-boston-and-new-york', name: "보스턴과 뉴욕의 아일랜드인", y: 1847, lon: -71.06, lat: 42.36 },
  { key: 'italians-in-buenos-aires', name: "부에노스아이레스의 이탈리아인", y: 1880, lon: -58.4, lat: -34.6 },
  { key: 'indians-in-natal-and-trinidad', name: "나탈과 트리니다드의 인도인", y: 1860, lon: 31, lat: -29.9 },
  { key: 'chinese-in-singapore-and-malaya', name: "싱가포르와 말라야의 중국인", y: 1850, lon: 103.8, lat: 1.35 },
  { key: 'japanese-in-hawaii', name: "하와이의 일본인", y: 1885, lon: -157.8, lat: 21.3 },
];
export const LIMITS = [
  { name: "중국인 배척법, 미국", y: 1882, lon: -77, lat: 38.9 },
  { name: "백호주의 (이민 제한법)", y: 1901, lon: 145, lat: -37.8 },
];
export const migU = (c, i) => { const u = frac(c / MIG.run); return smooth(0.04 + 0.12 * i, 0.2 + 0.12 * i, u) * (1 - smooth(0.92, 0.99, u)); };
export const EFF = { run: 30, from: 1840, to: 1910 };
export const effYear = c => yearOf(c, EFF.run, EFF.from, EFF.to);

// ---------- 6.8 causation: the age on one line, causes joined to their effects ----------
// [year, short name, row (0 industry and trade, 1 empire and resistance, 2 people on the move), its cause (index) or −1]
export const EVENTS = [
  [1757, "플라시", 1, -1],
  [1769, "와트의 증기 기관", 0, -1],
  [1780, "투팍 아마루 2세", 1, -1],
  [1788, "오스트레일리아로 간 죄수", 2, -1],
  [1830, "자바의 강제 재배 제도", 0, -1],
  [1834, "인도인 계약 노동", 2, -1],
  [1839, "아편 전쟁", 1, 0],
  [1842, "조약항", 0, 6],
  [1845, "아일랜드 대기근", 2, -1],
  [1857, "인도 대반란", 1, 0],
  [1858, "영국령 인도 제국", 1, 9],
  [1869, "수에즈 운하", 0, 1],
  [1876, "냉동선", 0, 1],
  [1882, "중국인 배척법", 2, -1],
  [1884, "베를린 회의", 1, 11],
  [1896, 'Adwa', 1, 14],
  [1898, "중국의 세력권", 0, 7],
].map(([y, name, row, cause]) => ({ y, name, row, cause }));
export const CAUSE = { run: 30, from: 1750, to: 1902 };
export const causeYear = c => yearOf(c, CAUSE.run, CAUSE.from, CAUSE.to);
// the region a power last began to take by year y (for the plates)
export const afrLatest = (pow, y) => { let best = null; for (const r of AFRICA) if (r.pow === pow && r.d0 <= y && r.d0 >= 1860 && (!best || r.d0 >= best.d0)) best = r; return best; };
