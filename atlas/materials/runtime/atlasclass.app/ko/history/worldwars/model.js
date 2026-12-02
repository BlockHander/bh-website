// Period 7 (1890–1945) model: every number the pages, readouts, plates and questions quote, and every date the
// figure plays. Pure functions; each scene reads one clock (seconds) through the helpers below, and every loop closes
// on itself. Dates are decimal years (D(1898, 5, 1) = 1 May 1898). Sources in the comments; where the sources disagree
// the range is given and the text says so.
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const lin = (a, b, x) => clamp01((x - a) / (b - a));
const DAYS = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
export const D = (y, m = 1, d = 1) => y + (DAYS[m - 1] + d - 1) / 365;
const MON = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];
export const month = t => `${MON[Math.min(11, Math.floor(frac(t) * 12 + 1e-6))]} ${Math.floor(t)}`;
export const day = t => { const y = Math.floor(t), n = Math.round(frac(t) * 365); let m = 11; while (m > 0 && DAYS[m] > n) m--; return `${n - DAYS[m] + 1} ${MON[m]} ${y}`; };
// a date run: forward from d0 to d1 over most of the loop, a hold, then a quick, smooth rewind (nothing jumps)
export const playDate = (u, d0, d1, hold = 0.88) => d0 + (d1 - d0) * (u < hold ? lin(0.03, hold - 0.08, u) : 1 - smooth(hold, 0.995, u));
const ev = (list, t) => { let s = list[0]; for (const e of list) if (t >= e[0]) s = e; return s; };
// a scene's place in its loop; c is null under reduced motion, and the scene shows its chosen still moment
export const runU = (c, run, still = 0.6) => c == null ? still : frac(c / run);
// the u at which playDate shows `date` (for a still)
export const uFor = (d0, d1, date, hold = 0.88) => 0.03 + (hold - 0.11) * (date - d0) / (d1 - d0);

// ---------- Period 7 cover: 1890–1945 on the Atlantic, with the headline of each stretch ----------
export const COVER = { run: 40, from: 1890, to: 1945 };
export const coverYear = c => playDate(runU(c, COVER.run, uFor(COVER.from, COVER.to + 0.6, 1942.6)), COVER.from, COVER.to + 0.6);
export const HEAD = [
  [1890, "개척선 소멸 선언(1890년 인구 조사)"], [1898, "스페인과의 전쟁: 해외 제국의 탄생"], [1901, "시어도어 루스벨트: 혁신주의 시대"],
  [1914, "파나마 운하 개통"], [1917, "미국, 제1차 세계대전 참전"], [1919, "상원이 국제연맹 가입을 거부"],
  [1920, "1920년대: 라디오, 자동차, 이민 할당제"], [1929, "주가 대폭락: 대공황"], [1933, "뉴딜"],
  [1939, "유럽에서 전쟁 발발, 미국은 중립"], [1941, "진주만: 미국의 참전"], [1945, "승리, 그리고 국제연합"],
];
export const headline = t => ev(HEAD, t)[1];

// ---------- 7.2 the debate over empire (Senate votes on the Treaty of Paris, Senate.gov / history.state.gov) ----------
export const TREATY = { yea: 57, nay: 27, needed: 2 / 3, date: D(1899, 2, 6), price: 20e6 };   // 6 Feb 1899; $20 million to Spain
export const TREATY_NEED = Math.ceil((TREATY.yea + TREATY.nay) * TREATY.needed);         // 56 of the 84 voting
export const DEBATE = { run: 16 };
// the arguments, as the figure's blocks (weights are the figure's, not a measure)
export const PRO = [
  ['markets', "잉여 상품을 팔 새 시장(1890년대 불황)", 1.0],
  ["해군력", "머핸: 해군, 석탄 보급 기지, 운하", 1.0],
  ["닫힌 개척지", "터너, 1893년: 개척지는 사라졌다", 0.8],
  ["“문명화” 사명", "인종 이론, 사회진화론, 선교사", 0.9],
  ['rivals', "유럽과 일본이 아프리카와 아시아를 나누어 갖고 있었음", 0.8],
];
export const CON = [
  ['consent', "민족 자결: 피치자의 동의에 따른 정부", 1.0],
  ["헌법", "공화국이 식민지를 지배해서는 안 됨", 0.9],
  ['race', "비백인을 편입하는 데 대한 두려움", 0.8],
  ['tradition', "외국과의 얽힘을 경계한 워싱턴의 경고", 0.8],
  ['cost', "군대, 전쟁, 식민지 노동과의 경쟁", 0.6],
];
export const debateU = c => runU(c, DEBATE.run, 0.8);

// ---------- 7.3 the Spanish–American War, 1898, and the Philippine–American War, 1899–1902 ----------
export const WAR98 = { run: 30, d0: D(1898, 2, 1), d1: D(1902, 7, 15) };
// the date runs slowly through 1898 (two thirds of the loop) and quickly through the Philippine war
export const war98Date = c => {
  const u = runU(c, WAR98.run, 0.46), w = u < 0.88 ? lin(0.03, 0.8, u) : 1 - smooth(0.88, 0.995, u), k = 0.66, mid = D(1899, 2, 6);
  return w < k ? WAR98.d0 + (mid - WAR98.d0) * w / k : mid + (WAR98.d1 - mid) * (w - k) / (1 - k);
};
// NPS, Library of Congress (“The World of 1898”), history.state.gov
export const EV98 = [
  [D(1898, 2, 15), "USS 메인호가 아바나 항에서 폭발", 'maine', [-82.35, 23.14]],
  [D(1898, 4, 25), "의회가 전쟁을 선포(4월 21일부터 소급)", 'war', null],
  [D(1898, 5, 1), "듀이가 마닐라만에서 스페인 함대를 격파", 'manila', [120.9, 14.55]],
  [D(1898, 6, 20), "미국이 괌을 점령", 'guam', [144.8, 13.45]],
  [D(1898, 7, 1), "산티아고 외곽의 산후안 힐과 엘카네이", 'sanjuan', [-75.8, 20.03]],
  [D(1898, 7, 3), "산티아고 앞바다에서 스페인 함대 격파", 'santiago', [-76.2, 19.85]],
  [D(1898, 7, 7), "합동 결의로 하와이 병합", 'hawaii', [-157.9, 21.3]],
  [D(1898, 7, 25), "미군이 푸에르토리코의 과니카에 상륙", 'pr', [-66.9, 17.97]],
  [D(1898, 8, 12), 'armistice', 'arm', null],
  [D(1898, 8, 13), "마닐라 함락", 'manila2', null],
  [D(1898, 12, 10), "파리 조약 서명", 'paris', null],
  [D(1899, 2, 4), "마닐라에서 전투 발발: 필리핀-미국 전쟁", 'phwar', null],
  [D(1899, 2, 6), `상원이 ${TREATY.yea}-${TREATY.nay}로 조약을 비준`, 'ratify', null],
  [D(1901, 3, 23), "아기날도 체포", 'agui', null],
  [D(1902, 7, 4), "전쟁 종결 선언(남부에서는 전투가 계속됨)", 'over', null],
];
export const event98 = t => ev(EV98, t)[1];
// the war's cost (history.state.gov; Office of the Historian): US deaths in 1898 about 2,400 (fewer than 400 in combat);
// the Philippine–American War: over 4,200 US dead; Filipino dead about 20,000 combatants and 200,000 or more civilians
export const COST98 = { usDead: "약 2,400", combat: "400 미만", phUS: "4,200 이상", phFil: "20,000 이상", phCiv: "최대 200,000" };

// ---------- 7.3 the Panama Canal: New York to San Francisco (nautical miles, period figures, about 1913) ----------
export const CANAL = { horn: 13135, panama: 5262, opened: D(1914, 8, 15), zone: D(1903, 11, 18), cost: 375e6, workers: "약 5,600" };
export const CANAL_SAVE = CANAL.horn - CANAL.panama;

// ---------- 7.4 the Progressives: what passed, and when (NARA, Congress.gov) ----------
export const PROG = { run: 24, from: 1900, to: 1921 };
export const progYear = c => playDate(runU(c, PROG.run, 0.82), PROG.from, PROG.to);
// [year, short name, row: 0 cities & states, 1 national laws, 2 amendments, what it did]
export const REFORMS = [
  [D(1900, 9, 8), "갤버스턴", 0, "허리케인 이후의 위원회 정부(1901년)"],
  [D(1902, 6, 2), "오리건", 0, "주민 발의와 주민 투표"],
  [D(1903, 5, 1), "위스콘신", 0, "직접 예비선거: 라폴렛의 “위스콘신 아이디어”"],
  [D(1902, 6, 17), "뉴랜즈", 1, "뉴랜즈 개간법: 서부의 댐과 관개"],
  [D(1903, 2, 19), "엘킨스", 1, "엘킨스법: 철도 리베이트 금지"],
  [D(1906, 6, 29), "헵번", 1, "헵번법: 주간통상위원회가 철도 요금을 정할 수 있음"],
  [D(1906, 6, 30), "육류와 의약품", 1, "식육검사법, 순수식품의약품법"],
  [D(1913, 12, 23), "연방준비제도", 1, "연방준비법: 지역 은행 12곳과 이사회"],
  [D(1914, 9, 26), 'FTC', 1, "연방거래위원회법"],
  [D(1914, 10, 15), "클레이턴", 1, "클레이턴 반독점법: 노동조합은 트러스트가 아님"],
  [D(1916, 9, 1), 'Keating–Owen', 1, "아동노동법(1918년 해머 대 대젠하트 판결로 위헌 선언)"],
  [D(1913, 2, 3), '16th', 2, "연방 소득세"],
  [D(1913, 4, 8), '17th', 2, "유권자가 직접 뽑는 상원의원"],
  [D(1919, 1, 16), '18th', 2, "금주법(1920년 1월 시행)"],
  [D(1920, 8, 18), '19th', 2, "여성 참정권"],
];
export const AMEND = REFORMS.filter(r => r[2] === 2);
// the election of 1912 (National Archives, popular and electoral vote)
export const E1912 = [["윌슨(민주당)", 6296284, 435], ["T. 루스벨트(진보당)", 4122721, 88], ["태프트(공화당)", 3486242, 8], ["데브스(사회당)", 901551, 0]];
export const E1912_TOTAL = E1912.reduce((a, r) => a + r[1], 0);

// ---------- 7.5 World War I: the fronts, and the AEF crossing ----------
export const WWI = { run: 36, d0: D(1914, 8, 1), d1: D(1918, 11, 20) };
// the date runs quickly through 1914–16 and slowly through 1917–18, when the US is in it
export const wwiDate = c => {
  const u = runU(c, WWI.run, 0.774), w = u < 0.88 ? lin(0.03, 0.8, u) : 1 - smooth(0.88, 0.995, u), k = 0.3, mid = D(1917, 1, 1);
  return w < k ? WWI.d0 + (mid - WWI.d0) * w / k : mid + (WWI.d1 - mid) * (w - k) / (1 - k);
};
export const EV14 = [
  [D(1914, 8, 1), "유럽에서 전쟁 발발, 윌슨이 중립 선언", null],
  [D(1915, 5, 7), "독일 잠수함이 루시타니아호를 격침: 사망자 중 미국인 128명", [-8.55, 51.4]],
  [D(1916, 5, 4), "서식스 서약: 경고 없는 격침 중단", null],
  [D(1917, 2, 1), "독일이 무제한 잠수함전을 재개", null],
  [D(1917, 3, 1), "치머만 전보 공개", null],
  [D(1917, 4, 6), "미국이 독일에 선전포고", null],
  [D(1917, 6, 26), "첫 미국 원정군이 프랑스에 상륙", [-2.2, 47.27]],
  [D(1918, 1, 8), "윌슨의 14개조", null],
  [D(1918, 3, 3), "브레스트리토프스크 조약: 러시아가 전쟁에서 이탈", [23.7, 52.1]],
  [D(1918, 3, 21), "독일의 봄 공세", null],
  [D(1918, 5, 28), "캉티니: 미군의 첫 공세", [2.49, 49.66]],
  [D(1918, 6, 1), "샤토티에리와 벨로 숲", [3.4, 49.05]],
  [D(1918, 9, 12), 'St-Mihiel', [5.6, 48.92]],
  [D(1918, 9, 26), "뫼즈-아르곤 공세", [5.05, 49.25]],
  [D(1918, 11, 11), "휴전", null],
];
export const event14 = t => ev(EV14, t)[1];
// men sailed for France (Ayres, The War with Germany: A Statistical Summary, 1919): 194,000 by the end of 1917;
// 500,000 reached in May 1918; 1,000,000 before 1 July; 2,000,000 before the end of October; 2,086,000 in all
export const AEF_PTS = [[D(1917, 6, 1), 0], [D(1918, 1, 1), 194000], [D(1918, 5, 15), 500000], [D(1918, 7, 1), 1000000], [D(1918, 10, 28), 2000000], [D(1918, 11, 11), 2086000]];
export const aef = t => { if (t <= AEF_PTS[0][0]) return 0; for (let i = 1; i < AEF_PTS.length; i++) { const [a, x] = AEF_PTS[i - 1], [b, y] = AEF_PTS[i]; if (t <= b) return x + (y - x) * (t - a) / (b - a); } return AEF_PTS.at(-1)[1]; };
export const AEF = { overseas: 2086000, front: 1390000, peakMonth: 306000, fig: 50000 };   // fig: men per figure in the picture
// service and deaths (Department of Veterans Affairs, America’s Wars fact sheet)
export const WARS = {
  ww1: { served: 4734991, battle: 53402, other: 63114, dead: 116516 },
  ww2: { served: 16112566, battle: 291557, other: 113842, dead: 405399 },
};

// ---------- 7.6 the home front: the Great Migration ----------
export const MIGR = { run: 20, from: 1910, to: 1940, first: 1.6e6, second: 5e6 };   // NARA / Smithsonian NMAAHC: about 1.6 million left the South 1910–40, about 5 million more 1940–70
export const migrYear = c => playDate(runU(c, MIGR.run, uFor(MIGR.from, MIGR.to, 1925)), MIGR.from, MIGR.to);
// destinations in the figure: [city, lon, lat]; origins in the rural South
export const NORTH = [["시카고", -87.63, 41.88], ["디트로이트", -83.05, 42.33], ['New York', -73.95, 40.8], ["필라델피아", -75.16, 39.95], ["클리블랜드", -81.69, 41.5], ["피츠버그", -80.0, 40.44]];
// Mexicans crossing to the Southwest (1910–30), in the figure: from the central plateau to Texas and California
export const MEX = { from: [[-101.0, 22.15], [-103.4, 25.55], [-102.3, 21.9], [-100.3, 25.7]], to: [[-98.5, 29.42], [-106.49, 31.76], [-118.24, 34.05], [-112.07, 33.45]] };
export const SOUTH = [[-90.2, 32.3], [-86.8, 32.4], [-84.4, 32.8], [-81.0, 33.6], [-91.2, 30.5], [-88.0, 34.4], [-78.0, 35.5], [-94.5, 31.5]];
export const HOME = [
  ["전시산업위원회", "버나드 바루크: 우선순위, 가격, 생산량을 결정"],
  ["식량청", "허버트 후버: “고기 없는 월요일”, 자발적 배급"],
  ["전국전시노동위원회", "8시간 노동, 노조 인정, 파업 금지"],
  ["공보위원회", "조지 크릴: 포스터, 영화, 4분 연설단"],
  ["자유 공채", "국민에게서 약 $21.5 billion을 차입"],
];
export const LIBERTY = 21.5e9;   // US Treasury: the four Liberty Loans and the Victory Loan raised about $21.5 billion
export const DRAFT = { act: D(1917, 5, 18), registered: 24e6, drafted: 2.8e6 };   // Selective Service Act; NARA: about 24 million registered, 2.8 million inducted

// ---------- 7.7 the 1920s: the assembly line, the car, the radio ----------
export const FORD = { run: 12, n: 6, hours1913: 12.5, mins1914: 93, price1908: 850, price1925: 260, total: 15007033, wage: 5, wageYear: 1914 };   // The Henry Ford museum; 15,007,033 Model Ts by May 1927
export const CARS = { y1920: 8131522, y1929: 23120897 };   // registered passenger cars (Historical Statistics of the US, Q 148)
export const RADIO = { kdka: D(1920, 11, 2), share1930: 0.40 };   // KDKA Pittsburgh, election night 1920; 1930 census: about 40% of households owned a radio
export const fordU = c => runU(c, FORD.run, 0.37);

// ---------- 7.8 the 1920s: quotas (Emergency Quota Act 1921, FY1922; Immigration Act 1924, Proclamation of 30 June 1924) ----------
export const QUOTA = { run: 14 };
export const QUOTAS = [   // [country, 1921 quota, 1924 quota]
  ['Germany', 67607, 51227], ['Great Britain and Ireland', 77342, 34007 + 28567], ["스웨덴", 20042, 9561],
  ["이탈리아", 42057, 3845], ['Poland', 31146, 5982], ['Russia', 24405, 2248], ["그리스", 3294, 100],
];
export const QUOTA_TOTAL = { y1921: 357803, y1924: 164667 };
export const IMMIG = { y1907: 1285349, y1914: 1218480, y1921: 805228 };   // immigrants admitted (INS annual reports)
// 0: 1921, 1: 1924, and back, holding at each end long enough to read the bars
export const quotaW = c => { const u = runU(c, QUOTA.run, 0.5); return smooth(0.08, 0.42, u) * (1 - smooth(0.58, 0.92, u)); };

// ---------- 7.9 the Great Depression ----------
export const DEP = { run: 26 };
// the Dow Jones Industrial Average, closes (S&P Dow Jones Indices)
export const DOW = [[D(1929, 1, 2), 307.0], [D(1929, 9, 3), 381.17], [D(1929, 10, 28), 260.64], [D(1929, 10, 29), 230.07], [D(1929, 11, 13), 198.69],
  [D(1930, 4, 17), 294.07], [D(1930, 12, 31), 164.58], [D(1931, 6, 1), 121.7], [D(1931, 12, 31), 77.9], [D(1932, 7, 8), 41.22], [D(1932, 9, 7), 79.93], [D(1932, 12, 31), 59.93]];
export const DOW_FALL = 1 - 41.22 / 381.17;
// unemployment, % of the civilian labour force (Lebergott, in Historical Statistics of the US, D 86)
export const UNEMP = [[1929, 3.2], [1930, 8.7], [1931, 15.9], [1932, 23.6], [1933, 24.9], [1934, 21.7], [1935, 20.1], [1936, 16.9], [1937, 14.3], [1938, 19.0], [1939, 17.2], [1940, 14.6], [1941, 9.9]];
export const dowAt = t => { if (t <= DOW[0][0]) return DOW[0][1]; for (let i = 1; i < DOW.length; i++) { const [a, x] = DOW[i - 1], [b, y] = DOW[i]; if (t <= b) return x + (y - x) * (t - a) / (b - a); } return DOW.at(-1)[1]; };
export const depU = c => runU(c, DEP.run, 0.86);
export const depYear = c => playDate(depU(c), 1929, 1941.99);
export const BANKS = { failed: '≈ 9,000', years: '1930–33' };   // FDIC history: about 9,000 banks failed 1930–33
export const GDP = { fall: '≈ 25%' };   // BEA: real GDP fell by about a quarter, 1929–33
export const DUST = { years: '1931–39', okies: '300,000–400,000' };   // migrants from the southern Plains to California in the 1930s: estimates vary
export const BONUS = { vets: '15,000–20,000', date: D(1932, 7, 28) };

// ---------- 7.10 the New Deal: relief, recovery, reform ----------
export const ND = { run: 30, from: D(1933, 3, 4), to: D(1939, 1, 1) };
export const ndDate = c => playDate(runU(c, ND.run, 0.84), ND.from, ND.to);
// [date, name, column 0 relief / 1 recovery / 2 reform, what it did, date struck down by the Court or null]
export const AGENCIES = [
  [D(1933, 3, 9), "긴급은행법", 2, "건전한 은행부터 영업 재개: 은행 휴일 종료", null],
  [D(1933, 3, 31), 'CCC', 0, "민간자원보존단: 1933-42년에 청년 약 3 million명", null],
  [D(1933, 5, 12), 'FERA', 0, "연방긴급구제청: 주에 대한 보조금", null],
  [D(1933, 5, 12), 'AAA', 1, "농업조정법: 농민에게 보상해 생산량 감축", D(1936, 1, 6)],
  [D(1933, 5, 18), 'TVA', 1, "테네시강유역개발공사: 댐, 전력, 홍수 조절", null],
  [D(1933, 6, 16), 'NRA', 1, "국가부흥청(NIRA): 가격, 임금, 노동시간에 관한 산업 규약", D(1935, 5, 27)],
  [D(1933, 6, 17), 'PWA', 1, "공공사업청(NIRA): 댐, 다리, 학교", null],
  [D(1933, 6, 16), 'FDIC', 2, "글래스-스티걸: 예금 보호(처음에는 $2,500까지)", null],
  [D(1933, 11, 9), 'CWA', 0, "민간사업청: 겨울철 일자리 4 million개", null],
  [D(1934, 6, 6), 'SEC', 2, "증권거래위원회: 주식 시장 감독", null],
  [D(1934, 6, 27), 'FHA', 1, "연방주택청: 모기지 보증", null],
  [D(1935, 5, 6), 'WPA', 0, "공공사업진흥청: 1935-43년에 8.5 million명", null],
  [D(1935, 7, 5), "와그너법", 2, "단결권, 전국노동관계위원회", null],
  [D(1935, 8, 14), "사회보장", 2, "노령 연금, 실업 보험, 부양 아동 지원", null],
  [D(1938, 6, 25), "공정노동기준", 2, "최저임금(25¢), 주 40시간 근무, 아동노동 금지", null],
];
export const COURT = { plan: D(1937, 2, 5), max: 15, add: 6, killed: D(1937, 7, 22) };   // the court-packing plan: a new justice for each over 70½, up to 15; the Senate sent it back to committee, 22 July 1937
export const WPA_N = 8.5e6, CCC_N = 3e6;

// ---------- 7.11 interwar foreign policy: from the Neutrality Acts to Lend-Lease ----------
export const LEND = { run: 32, from: D(1935, 1, 1), to: D(1941, 12, 12) };
export const lendDate = c => playDate(runU(c, LEND.run, uFor(LEND.from, LEND.to, D(1941, 9, 20))), LEND.from, LEND.to);
export const LAWS = [
  [D(1935, 1, 1), "교전국에 무기 판매 금지(1935년 중립법, 8월부터)"],
  [D(1935, 8, 31), "중립법: 교전국에 무기 판매 금지"],
  [D(1936, 2, 29), "1936년 중립법: 교전국에 대한 대출 금지"],
  [D(1937, 5, 1), "1937년 중립법: 무기 외의 물품은 현금 지불, 자국 선박 운송"],
  [D(1939, 11, 4), "1939년 중립법: 무기 판매 허용, 현금 지불, 자국 선박 운송"],
  [D(1940, 9, 2), "구축함과 기지 교환: 낡은 구축함 50척을 영국에 제공"],
  [D(1941, 3, 11), "무기대여법: 무기를 빌려주거나 임대하거나 제공"],
  [D(1941, 8, 14), "대서양 헌장"],
  [D(1941, 9, 4), "그리어호 사건: “발견 즉시 사격”, 아이슬란드까지 미국 호위"],
  [D(1941, 12, 7), "진주만"],
  [D(1941, 12, 11), "독일과 이탈리아가 미국에 선전포고"],
];
export const law = t => ev(LAWS, t)[1];
export const LL = { total: 50.1e9, uk: 31.4e9, ussr: 11.3e9, destroyers: 50 };   // Office of the Historian: about $50 billion in all; Britain ~$31 billion, the USSR ~$11 billion
export const PEARL = { dead: 2403, senate: [82, 0], house: [388, 1] };   // NPS; Congress, 8 December 1941 (Jeannette Rankin the one vote against)
export const NAVAL = { ratio: [5, 5, 3, 1.75, 1.75], who: ['US', "영국", "일본", 'France', "이탈리아"], year: 1922 };   // Washington Naval Conference, Five-Power Treaty

// ---------- 7.12 mobilization: war production, and the incarceration of Japanese Americans ----------
export const MOB = { run: 24 };
// US military aircraft built (Army Air Forces Statistical Digest, as tabulated by Overy; counts vary with what is included)
export const PLANES = [[1940, 6019], [1941, 19433], [1942, 47836], [1943, 85898], [1944, 96318], [1945, 47717]];
export const PLANES_TOTAL = PLANES.reduce((a, r) => a + r[1], 0);
export const mobU = c => runU(c, MOB.run, uFor(1940, 1946, 1944.6));
export const mobYear = c => playDate(mobU(c), 1940, 1946);
export const EO9066 = { date: D(1942, 2, 19), n: 120000, citizens: 2 / 3, camps: 10, redress: 20000, redressYear: 1988 };   // NARA; Civil Liberties Act 1988
export const KOREMATSU = { date: D(1944, 12, 18), vote: [6, 3] };
// the ten War Relocation Authority camps (NPS)
export const CAMPS = [["맨저나", -118.15, 36.73], ["튤레이크", -121.48, 41.9], ["포스턴", -114.4, 33.99], ["길라강", -111.9, 33.08], ["토파즈", -112.83, 39.42],
  ["미니도카", -114.24, 42.68], ["하트 마운틴", -108.96, 44.67], ["그라나다", -102.32, 38.05], ["로워", -91.3, 33.77], ["제롬", -91.47, 33.4]];
export const COAST = [[-122.33, 47.6], [-122.68, 45.52], [-122.42, 37.77], [-121.49, 38.58], [-118.24, 34.05], [-117.16, 32.72]];
export const WOMEN = { y1940: 12e6, more: 6e6 };   // National WWII Museum: about 12 million women worked in 1940; more than 6 million joined them
export const UNEMP44 = 1.2;   // % (BLS), 1944
export const MILITARY = { y1939: 334473, y1945: 12055884 };   // active-duty personnel (DoD, Selected Manpower Statistics)
export const EO8802 = D(1941, 6, 25);
export const BRACERO = D(1942, 8, 4);

// ---------- 7.13 the war: Axis control of Europe and the Pacific, 1939–45 ----------
export const WW2 = { run: 44, d0: D(1939, 9, 1), d1: D(1945, 9, 5) };
export const ww2Date = c => playDate(runU(c, WW2.run, uFor(WW2.d0, WW2.d1, D(1942, 8, 15), 0.9)), WW2.d0, WW2.d1, 0.9);
export const EV39 = [
  [D(1939, 9, 1), "독일이 폴란드를 침공", 'eu', [19.0, 52.2]],
  [D(1940, 6, 22), "프랑스 함락", 'eu', [2.35, 48.86]],
  [D(1941, 6, 22), "독일이 소련을 침공", 'eu', null],
  [D(1941, 12, 7), "진주만", 'pac', [-157.95, 21.36]],
  [D(1942, 4, 9), "바탄 함락", 'pac', [120.5, 14.6]],
  [D(1942, 6, 4), "미드웨이: 일본 항공모함 4척 격침", 'pac', [-177.37, 28.2]],
  [D(1942, 8, 7), "과달카날", 'pac', [160.0, -9.5]],
  [D(1942, 11, 8), "횃불 작전: 북아프리카", 'eu', [-7.6, 33.6]],
  [D(1943, 2, 2), "스탈린그라드: 독일 제6군이 항복", 'eu', [44.5, 48.7]],
  [D(1943, 7, 10), "시칠리아", 'eu', [14.2, 37.4]],
  [D(1943, 11, 20), "타라와: 중부 태평양", 'pac', [172.98, 1.42]],
  [D(1944, 6, 6), "D-데이: 노르망디", 'eu', [-0.6, 49.35]],
  [D(1944, 6, 15), "사이판: 마리아나 제도", 'pac', [145.75, 15.18]],
  [D(1944, 10, 23), "레이테만", 'pac', [125.5, 11.0]],
  [D(1944, 12, 16), "벌지 전투", 'eu', [5.9, 50.2]],
  [D(1945, 2, 19), "이오지마", 'pac', [141.3, 24.78]],
  [D(1945, 4, 1), "오키나와", 'pac', [127.8, 26.3]],
  [D(1945, 5, 8), "유럽 전승일: 독일 항복", 'eu', [13.4, 52.52]],
  [D(1945, 8, 6), "히로시마, 8월 9일에는 나가사키", 'pac', [132.45, 34.4]],
  [D(1945, 9, 2), "일본이 항복문서에 서명", 'pac', [139.7, 35.4]],
];
export const event39 = t => ev(EV39, t)[1];
// estimates of the dead at Hiroshima and Nagasaki by the end of 1945 vary widely
export const ABOMB = { hiro: '70,000–140,000', naga: '40,000–74,000' };
export const WW2_DEAD = "70-85 million명";   // world, soldiers and civilians: estimates vary
export const HOLO = 6e6;                    // Jews murdered in the Holocaust (USHMM)

// ---------- 7.14 postwar diplomacy ----------
export const POST = { run: 18 };
export const postU = c => runU(c, POST.run, 0.8);
export const CONF = [
  ["대서양 헌장", D(1941, 8, 14), "루스벨트와 처칠: 민족 자결, 개방 무역, 영토 불확장"],
  ["테헤란", D(1943, 11, 28), "3거두가 프랑스에 제2전선을 열기로 합의"],
  ["브레턴우즈", D(1944, 7, 1), "국제통화기금과 세계은행, 달러가 중심"],
  ["덤바턴 오크스", D(1944, 8, 21), "국제연합 설립안"],
  ["얄타", D(1945, 2, 4), "독일 분할 점령, 동유럽의 자유 선거 약속, 소련의 대일전 참전"],
  ["샌프란시스코", D(1945, 4, 25), "50개국이 6월 26일 서명한 유엔 헌장"],
  ["포츠담", D(1945, 7, 17), "트루먼, 스탈린, 애틀리: 독일 점령, 일본에 항복 요구"],
];
export const UN = { charter: D(1945, 6, 26), founding: 51, signed: 50, force: D(1945, 10, 24), senate: [89, 2], approved: D(1945, 7, 28), council: 11, permanent: ['US', 'USSR', 'UK', 'France', 'China'] };

// ---------- 7.15 the period at a glance ----------
const FACTS_V = [49, 35];   // Senate, 19 March 1920 (FACTS.versailles1920)
export const TL = { run: 30, from: 1890, to: 1946 };
export const tlYear = c => playDate(runU(c, TL.run, 0.85), TL.from, TL.to);
export const ERAS = [   // [from, to, name, row]
  [1898.3, 1898.62, "스페인과의 전쟁", 0], [1899.1, 1902.5, "필리핀 전쟁", 0], [1917.26, 1918.86, "제1차 세계대전(미국)", 0], [1941.93, 1945.67, "제2차 세계대전(미국)", 0],
  [1901.7, 1917.3, "혁신주의 시대", 1], [1933.2, 1939.0, "뉴딜", 1],
  [1893.3, 1897.5, "1890년대 불황", 2], [1920, 1929.8, "1920년대 호황", 2], [1929.8, 1941.0, "대공황", 2],
];
// inaugurations (4 March, until 1937's 20 January) and successions on a death (McKinley, Harding, F. Roosevelt)
export const PRES = [[D(1889, 3, 4), "B. 해리슨"], [D(1893, 3, 4), "클리블랜드"], [D(1897, 3, 4), 'McKinley'], [D(1901, 9, 14), 'T. Roosevelt'], [D(1909, 3, 4), "태프트"], [D(1913, 3, 4), "윌슨"],
  [D(1921, 3, 4), "하딩"], [D(1923, 8, 2), "쿨리지"], [D(1929, 3, 4), "후버"], [D(1933, 3, 4), "F. 루스벨트"], [D(1945, 4, 12), "트루먼"]];
// the argument over the nation's role in the world, three times in the Senate: the Treaty of Paris, Versailles, the UN Charter
export const ROLE = [[TREATY.date, "1899년: 제국", `파리 조약 비준, ${TREATY.yea}-${TREATY.nay}`], [D(1920, 3, 19), "1920년: 국제연맹 불가입", `베르사유 조약 부결, ${FACTS_V[0]}-${FACTS_V[1]}`], [UN.approved, "1945년: 유엔", `유엔 헌장 승인, ${UN.senate.join('–')}`]];
export const president = y => ev(PRES, y)[1];

// ---------- other figures the text quotes ----------
export const FACTS = {
  maine: "250 이상",             // NHHC: 266 of 355 aboard died, most at once
  lusitania: [1198, 128],             // dead; of them Americans (NARA / NHHC)
  versailles1920: FACTS_V,            // Senate, 19 March 1920: short of two thirds
  warVote1917: { senate: [82, 6], house: [373, 50] },
  triangle: 146,                      // Triangle Shirtwaist fire, 25 March 1911 (Cornell ILR / NYC)
  trAcres: 230e6,                     // NPS: public land Theodore Roosevelt protected, about 230 million acres
  strikers1919: 4e6,                  // about 4 million workers struck in 1919 (BLS)
  flu: 675000,                        // CDC: US deaths in the 1918–19 influenza pandemic, about 675,000
  ev1932: [472, 59], ev1936: [523, 8], states1936: 46,
  detroit1943: 34,                    // dead in the Detroit riot, June 1943
  blackServed: 1e6,                   // about a million African Americans served in WWII (NARA)
  klan: "2-5 million명",             // estimates of 1920s membership vary
  scopesFine: 100,
  sovietDead: "20 million명 이상", // estimates of Soviet war deaths range from about 20 to 27 million
  laws100: 15,                        // major laws of the Hundred Days
};
