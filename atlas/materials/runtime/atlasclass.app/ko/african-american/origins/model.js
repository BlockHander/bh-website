// Origins of the African Diaspora, ~900 BCE–16th century: every date, number and name the pages, plates, readouts and
// questions use, and the clock of each scene. Pure functions; every loop closes on its scene's run (30 s). The CED
// (AP African American Studies, effective Fall 2024, topics 1.1–1.11) sets the content; dates are Britannica's and
// UNESCO's unless noted. Regions drawn on the maps are schematic (the pages and plates say so).
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.78, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const yearText = y => y < 0 ? `${Math.round(-y)} BCE` : `${Math.round(y)}${y < 1000 ? ' CE' : ''}`;
export const RUN = 30;   // every scene's loop, s

// ---------- 1.1 the discipline (CED 1.1; SF State: the strike ran Nov 1968 – Mar 1969) ----------
export const FIELD = { strike: 1968, sfsu: 1968, campus: [1965, 1972], colleges: 1000, ncbs: 1975, hunter: 1972 };

// ---------- 1.2 the landscape: the CED's five climate zones (EK 1.2.A.1), and the five rivers (EK 1.2.A.2) ----------
// AFRICA: the countries of the continent, so Arabia and southern Europe on the same map stay plain land
export const AFRICA = new Set(["알제리", "튀니지", 'Morocco', "리비아", "이집트", "서사하라", "모리타니", "말리", "니제르", "차드", "수단", "에리트레아",
  "세네갈", "부르키나파소", 'Ethiopia', "감비아", 'Nigeria', "카메룬", 'Guinea-Bissau', "기니", "지부티", "베냉", "남수단", "소말리아", "가나",
  "토고", "소말릴란드", "코트디부아르", "중앙아프리카 공화국", "시에라리온", "라이베리아", 'Kenya', "콩고민주공화국", "우간다", "콩고", "적도 기니",
  "가봉", "상투메 프린시페", "르완다", "탄자니아", "부룬디", "앙골라", "잠비아", "말라위", 'Mozambique', 'Madagascar', 'Zimbabwe', 'Namibia',
  'Botswana', 'South Africa', 'eSwatini', "레소토"]);
const HORN = ["소말리아", "소말릴란드", "지부티", "에리트레아"];
// the Sahel's edges, wavering a little with longitude rather than running dead straight
const N13 = t => 13.5 + 0.9 * Math.sin(t.lon * 0.31), N17 = t => 17.5 + 1.1 * Math.sin(t.lon * 0.23 + 1)
// a schematic of the zones by latitude and place (a climate map, much simplified): the first zone that claims a tile wins
export const ZONES = [
  { key: 'med', name: "지중해", pal: 'dark', lift: 0.05, life: "밀, 올리브, 포도 재배, 지중해의 항구",
    where: t => (['Morocco', "알제리", "튀니지", "리비아"].includes(t.country) && t.lat >= 32.5) || (t.country === 'Morocco' && t.lat >= 30.5 && t.lon < -6.5) || (t.country === 'South Africa' && t.lon < 21 && t.lat < -32.5) },
  { key: 'forest', name: "열대 우림", pal: 'blue', lift: 0.3, life: "콜라나무와 얌, 금은 북쪽으로 교역",
    where: t => (((t.lon - 19.5) / 11) ** 2 + ((t.lat - 0.3) / 5) ** 2 < 1) || (t.lat > 4 && t.lat < 8.3 && t.lon > -13.5 && t.lon < -1.5) || (t.lat > 4 && t.lat < 7 && t.lon > 3.5 && t.lon < 9.5) || (t.country === 'Madagascar' && t.lon > 48.6) },
  { key: 'desert', name: 'desert', pal: 'paper', lift: 0, life: "먹을 것과 물을 찾아 이동하는 유목 목축민, 소금은 남쪽으로 교역",
    where: t => (t.lat >= N17(t) && !HORN.includes(t.country)) || (t.country === 'Namibia' && t.lon < 16.5) },
  { key: 'sahel', name: "반건조 지대(사헬)", pal: 'base', lift: 0.08, life: "목축, 가축 교역",
    where: t => (t.lat >= N13(t) && t.lat < N17(t)) || HORN.includes(t.country) || (t.country === 'Ethiopia' && t.lon > 42) || (t.country === 'Kenya' && t.lat > 1.5 && t.lon > 36.5)
      || t.country === 'Botswana' || t.country === 'Namibia' || (t.country === 'South Africa' && t.lon < 26 && t.lat > -32.5) },
  { key: 'savanna', name: "사바나 초원", pal: 'red', lift: 0.16, life: "곡물(기장, 수수)과 소", where: () => true },
];
export const zoneOf = t => AFRICA.has(t.country) ? ZONES.find(z => z.where(t)).key : null;
// every zone stands throughout; each in turn rises higher for a moment (a slot of the run), then settles: the loop closes
const ZSLOT = i => 0.1 + 0.18 * i;
const zPulse = (u, i) => smooth(ZSLOT(i) - 0.07, ZSLOT(i), u) * (1 - smooth(ZSLOT(i) + 0.06, ZSLOT(i) + 0.13, u));
export const zoneU = (c, i) => 0.6 + 0.4 * zPulse(frac(c / RUN), i);
export const zoneNow = c => { const u = frac(c / RUN); let k = -1, best = 0.05; ZONES.forEach((z, i) => { const p = zPulse(u, i); if (p > best) { best = p; k = i; } }); return k < 0 ? null : ZONES[k]; };
// the five rivers of EK 1.2.A.2, [lon, lat] from source to sea (traced from a physical map, simplified)
// lengths: published figures vary by source (Zambezi 2,574–2,700 km, Orange 2,100–2,430 km); source: https://en.wikipedia.org/wiki/List_of_rivers_of_Africa
export const RIVERS = [
  { key: 'nile', name: "나일강", km: 6650, pts: [[33.2, 0.4], [32.4, 3.6], [31.6, 9.5], [32.5, 15.6], [34.0, 17.7], [33.3, 19.5], [30.5, 19.2], [31.3, 21.8], [32.9, 24.1], [32.6, 25.7], [31.2, 30.0], [31.0, 31.4]] },
  { key: 'niger', name: "니제르", km: 4180, pts: [[-10.3, 9.1], [-8.0, 12.6], [-6.3, 13.4], [-4.2, 14.5], [-3.0, 16.7], [0.0, 16.3], [2.1, 13.5], [4.6, 10.0], [6.7, 7.8], [6.0, 4.6]] },
  { key: 'congo', name: "콩고", km: 4700, pts: [[26.5, -11.0], [26.0, -6.0], [25.2, 0.5], [22.0, 2.0], [18.3, 0.0], [16.0, -2.5], [15.3, -4.3], [12.3, -6.0]] },
  { key: 'zambezi', name: "잠베지강", km: 2574, pts: [[24.0, -11.5], [23.4, -16.0], [25.9, -17.9], [28.8, -16.5], [33.6, -16.2], [36.3, -18.8]] },
  { key: 'orange', name: "Orange", km: 2200, pts: [[29.0, -29.4], [24.7, -29.6], [21.0, -28.6], [16.5, -28.6]] },
];
export const CONTINENT = { mkm2: 30.37, rank: 'second-largest', seas: ["홍해", "지중해", "대서양", "인도양"] };

// ---------- 1.3 the Bantu expansion, 1500 BCE – 500 CE (CED EK 1.3.A.2) ----------
// three waves, each spreading from its seed between d0 and d1 (schematic; the dates follow the common textbook account:
// out of the Nigeria–Cameroon borderland, down the Atlantic side through the forest; round its north and east to the Great
// Lakes; then south to southern Africa). Lands of other language families (the Horn, the Khoisan southwest) stay out.
export const BANTU = { home: [10.5, 6.2], y0: -1500, y1: 500, languages: 'hundreds', africaLangs: "약 2,000" };
const notBantu = t => !AFRICA.has(t.country) || t.lat > 6.5 - 0.12 * Math.max(t.lon - 10, 0) || HORN.includes(t.country) || t.country === 'Ethiopia' || t.country === 'Madagascar'
  || (t.country === 'Kenya' && t.lat > 0.5 && t.lon > 37) || (t.country === 'Namibia' && t.lon < 19) || (t.country === 'Botswana' && t.lon < 24.5)
  || (t.country === 'South Africa' && (t.lon < 25 || t.lat < -33.5)) || (t.lat > 4.5 && t.lon < 8.5);
export const WAVES = [
  { key: 'west', name: "서쪽으로, 우림을 지나", d0: -1500, d1: -500, seed: [10.5, 6.2], where: t => t.lon < 26 && t.lat > -12 },
  { key: 'east', name: "동쪽으로 대호수 지역까지", d0: -1000, d1: 0, seed: [29.5, -1.5], where: t => t.lon >= 26 && t.lat > -12 },
  { key: 'south', name: "남쪽으로 남아프리카까지", d0: -300, d1: 500, seed: [28.5, -11], where: t => t.lat <= -12 },
].map(w => ({ ...w, where: (f => t => !notBantu(t) && f(t))(w.where) }));
// the streams as arrows (paths the waves took, simplified)
export const STREAMS = [
  { key: 'w', name: "서쪽 흐름", d0: -1500, d1: -400, pts: [[10.5, 6.2], [11.2, 1.5], [13.0, -3.5], [14.2, -8.5], [15.5, -13.0]] },
  { key: 'e', name: "동쪽 흐름", d0: -1300, d1: 400, pts: [[10.5, 6.2], [17.0, 4.6], [24.0, 3.4], [29.5, -0.5], [33.0, -4.5], [34.0, -10.0], [31.5, -17.0], [30.5, -25.0]] },
];
export const bantuYear = c => BANTU.y0 + (BANTU.y1 - BANTU.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
export const BANTU_TECH = ["철제 도구(괭이, 도끼)", 'bananas', 'yams', "곡물(기장, 수수)"];
export const BANTU_TODAY = ["스와힐리어", "키콩고어", "코사어", "줄루어"];

// ---------- 1.4 ancient societies: the Nile valley, Aksum and Nok on one strip ----------
export const ANC = { from: -3200, to: 1000 };
export const ancYear = c => ANC.from + (ANC.to - ANC.from) * arc(frac(c / RUN), 0.03, 0.85, 0.92);
// spans (c.): soc 'egypt' dark, 'nubia' red, 'aksum' blue, 'nok' ink. Nok: the CED's image range; ironworking from c. 500 BCE
export const SPANS = [
  { a: -3100, b: -30, name: "왕조 시대 이집트", soc: 'egypt' },
  { a: -2500, b: -1500, name: "케르마(누비아)", soc: 'nubia' },
  { a: -747, b: -656, name: "쿠시의 파라오(제25왕조)", soc: 'nubia' },
  { a: -300, b: 350, name: "Meroë", soc: 'nubia' },
  { a: -900, b: 200, name: "Nok", soc: 'nok' },
  { a: -100, b: 940, name: "악숨", soc: 'aksum' },
];
export const ANC_EVENTS = [
  { y: -3000, soc: 'nubia', short: "이집트와 누비아", text: "이집트와 누비아가 나일강을 따라 등장한다(기원전 3000년경)" },
  { y: -747, soc: 'nubia', short: "Piye", text: "쿠시(누비아)가 이집트를 정복한다: 제25왕조의 “Black Pharaohs”(검은 파라오)(기원전 750년경)" },
  { y: -656, soc: 'nubia', short: "쿠시로 돌아감", text: "쿠시의 왕들이 약 한 세기 뒤 이집트에서 물러난다" },
  { y: -500, soc: 'nok', short: "노크의 철", text: "오늘날의 나이지리아에 있던 노크: 철 제련과 테라코타 조각(기원전 500년경부터)" },
  { y: -300, soc: 'nubia', short: "Meroë", text: "메로에가 쿠시의 수도가 되어 자체 문자를 발전시킨다" },
  { y: -100, soc: 'aksum', short: "악숨", text: "악숨이 오늘날의 에리트레아와 에티오피아에서 일어난다(기원전 100년경)" },
  { y: 270, soc: 'aksum', short: 'coins', text: "악숨이 금, 은, 청동으로 자체 동전을 주조한다(200년대 후반부터)" },
  { y: 340, soc: 'aksum', short: "Ezana", text: "에자나 왕이 기독교를 받아들인다(330–340년경). 게에즈어 비문" },
];
export const ancEventAt = y => { let e = null; for (const v of ANC_EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const MEROE = { pyramids: 200, script: "메로에어" };   // about 200 pyramids at Meroë (UNESCO, Island of Meroë)
export const AKSUM = { stela: 24, greatStela: 33, coinsFrom: 270, ezana: 340 };   // m: the Obelisk of Aksum (returned from Rome 2005), the fallen Great Stele; source: https://en.wikipedia.org/wiki/Obelisk_of_Axum

// ---------- 1.5 the Sudanic empires (CED EK 1.5.A.1: Ghana 7th–13th c., Mali 13th–17th, Songhai 15th–16th) ----------
export const SUD = { y0: 650, y1: 1620 };
export const sudYear = c => SUD.y0 + (SUD.y1 - SUD.y0) * arc(frac(c / RUN), 0.03, 0.82, 0.9);
// each empire at its height, approximate; it grows out from its capital over `grow` years after d0 and shrinks back to it
// over `fade` years before d1. pal: Ghana dark, Mali red, Songhai blue
export const EMPIRES = [
  { key: 'ghana', name: "가나", d0: 700, d1: 1240, grow: 150, fade: 120, pal: 'dark', capital: "Koumbi Saleh", seed: [-7.96, 15.66],
    poly: [[-12.6, 14.2], [-12.2, 17.4], [-9.5, 18.6], [-6.5, 18.2], [-4.6, 16.6], [-5.6, 14.4], [-8.2, 13.2], [-11.2, 13.4]] },
  { key: 'mali', name: "말리", d0: 1235, d1: 1600, grow: 90, fade: 160, pal: 'red', capital: "니아니 (위치는 논란)", seed: [-8.4, 11.4],
    poly: [[-17.3, 14.8], [-16.6, 12.3], [-13.5, 11.2], [-11, 9.3], [-8, 8.8], [-5.5, 10], [-3.5, 11], [-1, 12.6], [1.2, 13.6], [2.6, 15.5], [1.8, 17.4], [-1, 18.2], [-4, 19.2], [-7, 18.4], [-10, 17.6], [-13.5, 17], [-16.4, 16.5]] },
  { key: 'songhai', name: "송하이", d0: 1464, d1: 1591, grow: 60, fade: 12, pal: 'blue', capital: "가오", seed: [-0.04, 16.27],
    poly: [[-12.2, 14.4], [-11.6, 17.0], [-8.0, 18.4], [-4.5, 20.4], [0.5, 21.2], [4.5, 19.6], [8.5, 17.4], [9.0, 14.2], [5.0, 12.0], [2.0, 12.0], [-1.0, 13.0], [-4.0, 12.4], [-7.5, 12.2], [-10.5, 13.2]] },
];
export const TOWNS = [
  { key: 'koumbi', name: "Koumbi Saleh", lon: -7.96, lat: 15.66, what: "아마도 가나의 수도" },
  { key: 'niani', name: "니아니", lon: -8.4, lat: 11.4, what: "말리의 수도로 여겨진다(위치에 논란이 있다)" },
  { key: 'timbuktu', name: "팀북투", lon: -3.0, lat: 16.77, what: "니제르강의 항구, 교역과 학문" },
  { key: 'gao', name: "가오", lon: -0.04, lat: 16.27, what: "송하이의 수도" },
  { key: 'djenne', name: "젠네", lon: -4.55, lat: 13.9, what: "니제르강 내륙 삼각주의 시장 도시" },
  { key: 'taghaza', name: "타가자", lon: -4.98, lat: 23.6, what: "사하라의 소금 광산" },
  { key: 'sijilmasa', name: "시질마사", lon: -4.27, lat: 31.28, what: "대상로의 북쪽 끝, 모로코" },
];
export const TOWN = Object.fromEntries(TOWNS.map(t => [t.key, [t.lon, t.lat]]));
export const CARAVANS = [
  { key: 'west', name: "시질마사 – 타가자 – 팀북투", pts: [TOWN.sijilmasa, [-4.6, 27.5], TOWN.taghaza, [-4.0, 20.0], TOWN.timbuktu] },
  { key: 'ghana', name: "Sijilmasa – Awdaghust – Koumbi Saleh", pts: [TOWN.sijilmasa, [-7.5, 27.0], [-10.4, 21.0], [-10.0, 17.6], TOWN.koumbi] },
  { key: 'east', name: "가오 – 타드메카 – 가다메스 – 트리폴리", pts: [TOWN.gao, [1.4, 19.0], [5.5, 24.5], [9.5, 30.1], [13.2, 32.9]] },
];
export const GOODS = { south: ['salt', 'copper', 'horses', 'cloth', 'books'], north: ['gold', 'ivory', "콜라 열매", "노예"] };
export const SUD_EVENTS = [
  { y: 700, short: "가나", text: "가나가 사하라 횡단 금 교역으로 번성한다(7–13세기)" },
  { y: 1068, short: 'al-Bakri', text: "코르도바의 알바크리가 가나의 왕과 금을 묘사한다" },
  { y: 1235, short: "순디아타", text: "순디아타 케이타가 말리 제국을 세운다(1235년경)" },
  { y: 1324, short: 'hajj', text: "말리의 만사 무사가 카이로를 거쳐 메카 순례(하지)를 떠난다(1324년)" },
  { y: 1352, short: 'Ibn Battuta', text: "이븐 바투타가 말리를 방문하다(1352–1353)" },
  { y: 1375, short: "카탈루냐 지도첩", text: "아브라함 크레스케스의 카탈루냐 지도첩은 만사 무사를 금관과 금빛 구를 든 모습으로 그린다" },
  { y: 1468, short: "Sunni Ali", text: "송하이의 소니 알리가 팀북투를 점령한다" },
  { y: 1493, short: "Askia", text: "아스키아 무함마드가 송하이를 통치한다(1493–1528년)" },
  { y: 1591, short: "Tondibi", text: "모로코 군대가 톤디비에서 송하이를 무찌른다(1591년)" },
];
export const sudEventAt = y => { let e = null; for (const v of SUD_EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const empireAt = y => EMPIRES.filter(e => y >= e.d0 && y < e.d1).map(e => e.name);
export const MUSA = { hajj: 1324, reign: "약 1312–1337년" };
export const CATALAN = { y: 1375, by: "Abraham Cresques", place: "마요르카" };

// ---------- 1.6–1.7 learning traditions; cosmologies and syncretism ----------
export const LEARN = { djinguereber: 1327, leo: 1510, leoPub: 1550, pory: 1600, ibnMali: 1352 };
// CED EK 1.7.A.2: about a quarter of the enslaved Africans who reached North America came from Christian societies in
// Africa, and about a quarter from Muslim societies
export const FAITH = { christian: 0.25, muslim: 0.25 };
export const SYNC = ["루이지애나 부두", "아이티 보두", "쿠바 레글라 데 오차-이파", "브라질 칸돔블레"];
// the braid: the two strands draw in over [0.05, 0.6] of the run, hold, and are taken back at the end
export const braidU = c => { const u = frac(c / RUN); return smooth(0.05, 0.6, u) * (1 - smooth(0.9, 0.98, u)); };

// ---------- 1.8 Great Zimbabwe and the Swahili Coast ----------
// Great Zimbabwe (UNESCO; Britannica): 12th–15th centuries; the Great Enclosure's outer wall about 250 m round, up to
// 11 m high and 5 m thick, of dry-laid granite blocks; the conical tower about 10 m high
// source: https://www.metmuseum.org/essays/great-zimbabwe (11 m); https://www.worldhistory.org/Great_Zimbabwe/ (tower 10 m)
export const ZIMB = { from: 1100, to: 1450, wall: 250, h: 11, thick: 5, tower: 10, pop: "10,000–18,000(추정치는 제각각이다)" };
export const SWAHILI = [
  { key: 'mogadishu', name: "모가디슈", lon: 45.34, lat: 2.04 },
  { key: 'malindi', name: "Malindi", lon: 40.12, lat: -3.22 },
  { key: 'mombasa', name: "몸바사", lon: 39.67, lat: -4.05 },
  { key: 'zanzibar', name: "잔지바르", lon: 39.19, lat: -6.16 },
  { key: 'kilwa', name: "킬와", lon: 39.51, lat: -8.96 },
  { key: 'sofala', name: "소팔라", lon: 34.8, lat: -20.2 },
];
export const PORTS = [
  { key: 'aden', name: "아덴", lon: 45.0, lat: 12.8 }, { key: 'hormuz', name: "호르무즈", lon: 56.3, lat: 27.1 },
  { key: 'cambay', name: "캄베이", lon: 72.6, lat: 22.3 }, { key: 'calicut', name: "캘리컷", lon: 75.78, lat: 11.25 },
];
export const GZ = [30.93, -20.27];   // Great Zimbabwe
export const DHOWS = [
  { key: 'india', name: "킬와 – 캘리컷", pts: [[39.8, -8.9], [41.5, -4.5], [48.0, 2.0], [60.0, 7.5], [72.0, 10.5], [75.4, 11.25]] },
  { key: 'arabia', name: "몸바사 – 아덴 – 호르무즈", pts: [[39.9, -4.1], [44.0, 1.0], [51.5, 11.8], [45.4, 12.4], [52.0, 14.5], [58.5, 21.0], [56.6, 26.4]] },
];
export const GOLD_PATH = [GZ, [32.5, -20.0], [34.6, -20.1]];   // overland to Sofala, then by sea north to Kilwa
export const GOLD_SEA = [[35.2, -20.2], [37.0, -17.5], [40.4, -14.0], [40.0, -10.5], [39.7, -9.0]];
export const SWA = { from: 1000, to: 1500, gama: 1498, kilwaSacked: 1505, mombasaSacked: 1505, fortJesus: 1593, name: "sawahil" };
// source: https://en.wikipedia.org/wiki/Battle_of_Mombasa_(1505) (Almeida sacked Kilwa and Mombasa, 1505); https://whc.unesco.org/en/list/1295 (Fort Jesus, 1593–1596)
export const MONSOON = { out: "북동 몬순, 11–3월경", home: "남서 몬순, 4–9월경" };
export const SWA_GOODS = { out: ['gold', 'ivory', 'copper', "소가죽"], in: ["면직물", 'beads', "중국 도자기", 'glassware'] };

// ---------- 1.9–1.10 Kongo; kinship and leadership ----------
export const KO = { y0: 1480, y1: 1665 };
export const koYear = c => KO.y0 + (KO.y1 - KO.y0) * arc(frac(c / RUN), 0.03, 0.82, 0.9);
// the kingdoms (approximate) and when each is drawn; pal red: African states; blue: Portugal's colony from Luanda
export const STATES = [
  { key: 'kongo', name: "콩고", d0: 1300, d1: 9999, seed: [14.24, -6.27], box: [12.2, 17.2, -8.4, -4.6] },
  { key: 'ndongo', name: 'Ndongo', d0: 1300, d1: 1626, seed: [15.0, -9.3], box: [14.0, 17.4, -10.6, -8.4] },
  { key: 'matamba', name: "Matamba", d0: 1631, d1: 9999, seed: [16.9, -9.0], box: [16.2, 18.8, -10.4, -7.2] },
  { key: 'benin', name: "베냉", d0: 1300, d1: 9999, seed: [5.62, 6.34], box: [4.6, 7.0, 5.4, 7.6] },
];
export const ANGOLA = { luanda: 1576, seed: [13.23, -8.84], box: [13.0, 16.4, -10.4, -8.4], by: 1650 };   // Portuguese Angola up the Kwanza, 1576–1650
export const KONGO = { baptism: 1491, joao: "Nzinga a Nkuwu (João I)", afonso: "Nzinga Mbemba (Afonso I)", afonsoReign: '1509–1542', letter: 1526, capital: "Mbanza Kongo (São Salvador)",
  goods: ['ivory', 'salt', 'copper', 'textiles'], toUS: 0.25 };
export const IDIA = { oba: "Esigie", war: "약 1515–1516년", festac: 1977, mask: "16세기" };
export const NJINGA = { born: 1583, queen: 1624, matamba: 1631, treaty: 1656, died: 1663, war: 30, after: 100, virginia: 1619 };
// source: https://en.wikipedia.org/wiki/Nzinga_of_Ndongo_and_Matamba (b. c. 1583; Ndongo 1624; Matamba 1631; treaty 1656; d. 1663)
export const KO_EVENTS = [
  { y: 1483, short: "Diogo Cão", text: "디오구 캉이 이끄는 포르투갈 배들이 콩고강에 도착한다" },
  { y: 1491, short: 'baptism', text: "콩고의 왕 은징가 아 은쿠우가 주앙 1세로 세례를 받고, 아들 은징가 음벰바는 아폰수가 된다" },
  { y: 1509, short: "Afonso I", text: "아폰수 1세가 콩고의 왕이 된다(1509–1542년)" },
  { y: 1515, short: "Idia", text: "베냉 최초의 이요바 이디아 여왕이 아들 에시기 오바가 이다 전쟁에서 이기도록 돕는다(1515–1516년경)" },
  { y: 1526, short: 'letter', text: "아폰수 1세가 포르투갈의 주앙 3세에게 노예무역에 관해 편지를 쓴다" },
  { y: 1576, short: "루안다", text: "포르투갈이 루안다를 세우고 은동고와 전쟁을 벌인다" },
  { y: 1619, short: "버지니아로", text: "은동고의 포로들이 영국령 버지니아로 끌려온 최초의 아프리카인에 속한다" },
  { y: 1624, short: "Njinga", text: "은징가가 은동고의 여왕이 된다" },
  { y: 1631, short: "Matamba", text: "은징가가 마탐바를 점령하고 그곳에서 통치한다" },
  { y: 1656, short: 'treaty', text: "은징가가 포르투갈과 화평을 맺는다" },
  { y: 1663, short: "은징가가 죽는다", text: "은징가가 죽고, 이후 한 세기 가까이 여성들이 마탐바를 통치한다" },
];
export const koEventAt = y => { let e = null; for (const v of KO_EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const MPINDA = [12.4, -6.1];

// ---------- 1.11 global Africans: Portugal, the Atlantic islands and Iberia (CED EK 1.11) ----------
export const IB = { y0: 1440, y1: 1580 };
export const ibYear = c => IB.y0 + (IB.y1 - IB.y0) * arc(frac(c / RUN), 0.03, 0.82, 0.9);
export const POSTS = [
  { key: 'lagos', name: "Lagos (Portugal)", y: 1444, lon: -8.67, lat: 37.1, pt: true, what: "포르투갈에서 아프리카 포로의 첫 공개 매매" },
  { key: 'arguin', name: "아르갱", y: 1448, lon: -16.5, lat: 20.6, what: "포르투갈의 교역 요새" },
  { key: 'capeverde', name: "Cabo Verde", y: 1462, lon: -23.5, lat: 15.1, what: "정착, 면화와 쪽 플랜테이션" },
  { key: 'elmina', name: "엘미나", y: 1482, lon: -1.35, lat: 5.08, what: "상조르제 다 미나: 금 교역" },
  { key: 'saotome', name: "상투메", y: 1493, lon: 6.7, lat: 0.3, what: "정착, 사탕수수 플랜테이션" },
];
export const LISBON = [-9.14, 38.72], SEVILLE = [-5.98, 37.39];
// by 1500 about 50,000 enslaved Africans removed to the Atlantic islands and Europe (CED EK 1.11.B.2); Lisbon's African
// share in the 1500s: the CED says 20 percent; other estimates put it near 10 percent
// source: CED (2025) Topic 1.11, https://apcentral.collegeboard.org/media/pdf/ap-african-american-studies-course-and-exam-description.pdf
export const REMOVED_1500 = 50000, LISBON_SHARE = { ced: 0.2, low: 0.1 };
// the stack of figures on the Lisbon quay, one per 5,000 removed: schematic, rising to ten by 1500
export const removedFigures = y => 10 * clamp01((y - 1444) / (1500 - 1444)) ** 1.6;
export const IB_PEOPLE = [
  { key: 'panasco', name: "João de Sá Panasco", what: "산티아고 기사단의 아프리카계 포르투갈 기사, Chafariz d’El-Rey에서 말을 탄 모습으로 나온다" },
  { key: 'latino', name: "Juan Latino", what: "1518년경 아프리카에서 태어나 노예가 되었다가 자유를 얻었고, 그라나다 대성당 학교에서 라틴어를 가르쳤다" },
];
export const IB_EVENTS = [
  { y: 1444, short: "Lagos", text: "아프리카 해안의 포로들이 포르투갈 라고스에서 팔린다" },
  { y: 1448, short: "아르갱", text: "포르투갈이 아르갱에 교역 요새를 세운다" },
  { y: 1462, short: "Cabo Verde", text: "포르투갈인이 카보베르데에 정착한다: 노예가 된 아프리카인이 일하는 플랜테이션" },
  { y: 1482, short: "엘미나", text: "포르투갈이 금 교역을 위해 상조르제 다 미나(엘미나)를 세운다" },
  { y: 1493, short: "상투메", text: "포르투갈인이 상투메에 정착한다: 사탕수수 플랜테이션, 아메리카의 본보기" },
  { y: 1500, short: '50,000', text: "약 50,000명의 노예가 된 아프리카인이 섬과 유럽으로 끌려갔다(CED)" },
  { y: 1570, short: "Chafariz", text: "Chafariz d’El-Rey 그림은 리스본에서 일하고 쉬는 아프리카인들을 보여 준다(1570–1580년)" },
];
export const ibEventAt = y => { let e = null; for (const v of IB_EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
