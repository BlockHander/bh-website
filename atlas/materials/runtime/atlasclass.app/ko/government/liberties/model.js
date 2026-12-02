// Civil liberties and civil rights: every date, case and number the pages quote and the figure draws. Each scene
// reads one clock (seconds) and loops on its own run; with reduced motion each holds its own still moment (STILL).
// The cases and dates are real (verified); the district grid of 3.12 is a hypothetical state, and says so.

export const frac = (c, run) => ((c % run) + run) % run / run;
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ramp = (a, b, u) => smooth((u - a) / (b - a));
export const STILL = { bill: 1.3, relig: 5.6, gate: 5, tests: 10.5, press: 8, guns: 12.5, balance: 2.4, incorp: 13.5, accused: 8.8, privacy: 12, brown: 9, chain: 3.6, long: 13.6, districts: 6, seats: 7 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;

// ---------- 3.1 the Bill of Rights: ten amendments, ratified December 15, 1791 ----------
export const RATIFIED = "December 15, 1791";
export const AMEND = [
  ['I', "종교, 표현, 언론, 집회, 청원", "의회는 국교를 정하거나 종교의 자유로운 행사를 금지하는 법을 만들 수 없으며, 표현의 자유나 언론의 자유, 평화롭게 집회할 권리, 정부에 청원할 권리를 제한할 수 없습니다."],
  ['II', "무기를 소지하고 휴대할 권리", "무기를 소지하고 휴대할 개인의 권리(Heller, 2008)이며, 주에도 적용됩니다(McDonald, 2010)."],
  ['III', "군인 숙영 금지", "평시에는 소유자의 동의 없이 군인을 민가에 숙영시킬 수 없습니다. 편입된 적 없음: 관련 연방 대법원 사건이 없었습니다."],
  ['IV', "수색과 압수", "부당한 수색과 압수는 금지되며, 영장에는 상당한 이유가 필요합니다. 불법으로 압수한 증거는 배제됩니다(Mapp, 1961)."],
  ['V', "대배심, 이중 위험 금지, 자기부죄 금지, 적법 절차, 수용", "누구도 같은 범죄로 두 번 재판받거나, 자기에게 불리한 증인이 되도록 강요받거나, 적법한 절차 없이 생명, 자유, 재산을 박탈당하지 않습니다."],
  ['VI', "신속한 공개 재판, 배심, 변호인 조력", "형사 사건에서: 공정한 배심에 의한 신속한 공개 재판, 증인과 대면할 권리, 변호인의 조력을 받을 권리(Gideon, 1963)."],
  ['VII', "민사 소송의 배심", "20달러를 넘는 연방 민사 소송에서의 배심 재판. 편입된 적 없음."],
  ['VIII', "과도한 보석금이나 벌금, 잔혹하고 비정상적인 형벌 금지", "과도한 보석금과 벌금, 잔혹하고 비정상적인 형벌은 금지됩니다. 벌금 조항은 Timbs(2019) 이후 주에도 적용됩니다."],
  ['IX', "국민이 보유하는 권리", "일부 권리를 열거했다고 해서 국민이 가진 다른 권리를 부정하는 것은 아닙니다."],
  ['X', "주 또는 국민에게 유보된 권한", "연방에 위임되지 않았고 주에도 금지되지 않은 권한은 주 또는 국민에게 유보됩니다."],
];
// one government action every BILL.each seconds, each stopped by the next amendment in turn
export const BILL = { each: 2.4 };
BILL.run = BILL.each * AMEND.length;
export const billAt = c => { const t = frac(c, BILL.run) * AMEND.length, k = Math.floor(t), u = t - k; return { k, push: ramp(0, 0.4, u) * (1 - ramp(0.78, 1, u)), hit: ramp(0.32, 0.42, u) * (1 - ramp(0.72, 0.8, u)) }; };

// ---------- 3.2 religion: the lane between the two clauses ----------
// x: −1 the Establishment wall (government sponsoring religion), +1 the Free Exercise wall (government burdening it).
// A case at ±1 is a government action that crossed the wall and was struck down.
export const RELIG = [
  { name: "Everson v. Board of Education", short: "Everson", year: 1947, x: -0.45, row: 0, act: "뉴저지주가 부모의 버스 요금을 환급하며, 교회 부설 학교 학생도 포함됩니다", out: "합헌: 경찰과 소방 보호처럼 일반적인 혜택" },
  { name: "Engel v. Vitale", short: "Engel", year: 1962, x: -1, row: 1, act: "뉴욕주 평의회가 공립학교 수업에서 매일 낭독할 기도문을 작성합니다", out: "6대 1로 위헌: 정부가 작성한 기도문은 국교 수립에 해당" },
  { name: "Lemon v. Kurtzman", short: "Lemon", year: 1971, x: -1, row: 2, act: "주가 교회 부설 학교 교사 급여의 일부를 지급합니다", out: "위헌 판결: 과도한 정교 유착(레몬 테스트)" },
  { name: "Wisconsin v. Yoder", short: "Yoder", year: 1972, x: 1, row: 0, act: "위스콘신주가 아미시 아이들에게 8학년 이후에도 학교에 다닐 것을 요구함", out: "적용 위헌, 7–0(더글러스 판사는 일부 반대): 아미시의 생활 방식을 침해함" },
  { name: "Employment Division v. Smith", short: "Smith", year: 1990, x: 0.45, row: 1, act: "오리건주가 종교적 페요테 사용을 이유로 해고된 두 남성에게 실업 급여를 거부함", out: "합헌, 6–3: 모두에게 적용되는 중립적인 법" },
  { name: "Kennedy v. Bremerton", short: "Kennedy", year: 2022, x: 1, row: 2, act: "교육구가 경기 후 경기장 중앙에서 홀로 기도한 코치를 징계함", out: "위헌 판결, 6–3: 레몬 테스트를 폐기하고 역사와 전통을 기준으로 삼음" },
];
export const REL = { each: 3.5 };
REL.run = REL.each * RELIG.length;
export const relAt = c => { const t = frac(c, REL.run) * RELIG.length, k = Math.floor(t), u = t - k; return { k, go: ramp(0.05, 0.45, u) * (1 - ramp(0.82, 1, u)) }; };

// ---------- 3.3 Tinker: students through the schoolhouse gate ----------
export const TINKER = { year: 1969, vote: '7–2', run: 12, n: 8, bands: [1, 4, 6] };

// ---------- 3.3 from clear and present danger (Schenck, 1919) to imminent lawless action (Brandenburg, 1969) ----------
export const TESTS = { y0: 1919, y1: 1969, run: 14, R: 4, r0: 3.1, r1: 0.95 };
// the year shown at clock c: held at 1919, carried to 1969, held, carried back
export const testYear = c => { const u = frac(c, TESTS.run), w = ramp(0.12, 0.45, u) * (1 - ramp(0.8, 0.98, u)); return TESTS.y0 + (TESTS.y1 - TESTS.y0) * w; };
export const testR = y => TESTS.r0 + (TESTS.r1 - TESTS.r0) * (y - TESTS.y0) / (TESTS.y1 - TESTS.y0);
// four kinds of speech, at a distance from the centre that grows with how far the words are from causing harm now
export const PEGS = [
  { r: 0.45, a: 30, t: "군중에게 건물을 공격하라고 즉각 선동하는 행위" },
  { r: 1.75, a: 200, t: "폭력이 언젠가 정당화될 수 있다고 가르치는 것" },
  { r: 2.35, a: 320, t: "KKK 지도자의 집회 연설(Brandenburg)" },
  { r: 2.8, a: 110, t: "징병에 저항하라고 촉구하는 전단(Schenck)" },
];
export const testName = y => y < (TESTS.y0 + TESTS.y1) / 2 ? "명백하고 현존하는 위험" : "임박한 불법 행위";

// ---------- 3.4 the Pentagon Papers: a prior restraint, lifted ----------
export const PRESS = { run: 16, down: 0.28, up: 0.64, n: 12, vote: '6–3', dates: ["June 13, 1971", "June 15, 1971", "June 30, 1971"] };
export const pressGate = c => { const u = frac(c, PRESS.run); return ramp(PRESS.down, PRESS.down + 0.06, u) * (1 - ramp(PRESS.up, PRESS.up + 0.06, u)); };
export const pressPhase = c => { const u = frac(c, PRESS.run); return u < PRESS.down ? 0 : u < PRESS.up + 0.03 ? 1 : 2; };

// ---------- 3.5 the Second Amendment, case by case ----------
export const GUN = { y0: 2006, y1: 2026, run: 16 };
export const GUNCASES = [
  { name: "D.C. v. Heller", year: 2008, vote: '5–4', tiles: [[0, 0]], what: "연방법에 맞서 집에서 권총을 소지할 개인의 권리(컬럼비아 특별구)" },
  { name: "McDonald v. Chicago", year: 2010, vote: '5–4', tiles: [[1, 0]], what: "같은 권리가 수정헌법 제14조를 통해 주와 시에도 적용됨" },
  { name: "NYSRPA v. Bruen", year: 2022, vote: '6–3', tiles: [[0, 1], [1, 1]], what: "이 권리는 공공장소에서 총기를 휴대할 권리까지 확장됨. 총기법은 국가의 역사적 전통에 부합해야 함" },
  { name: "United States v. Rahimi", year: 2024, vote: '8–1', tiles: [], what: "가정폭력 접근금지 명령을 받은 사람의 총기 소지 금지를 합헌으로 판단함: 이 권리에는 역사가 뒷받침하는 한계가 있음" },
];
export const gunYear = c => { const u = frac(c, GUN.run); return GUN.y0 + (GUN.y1 - GUN.y0) * ramp(0.04, 0.8, u); };
export const gunCase = y => GUNCASES.filter(k => k.year <= y).at(-1);

// ---------- 3.6 the balance: individual liberty against public order and safety ----------
export const BAL = [
  { name: "Schenck v. United States", year: 1919, side: -1, t: "전시의 징병 반대 전단", w: 'order' },
  { name: "Tinker v. Des Moines", year: 1969, side: 1, t: "학교에서의 검은 완장", w: 'liberty' },
  { name: "New York Times v. United States", year: 1971, side: 1, t: "펜타곤 문서 게재", w: 'liberty' },
  { name: "Texas v. Johnson", year: 1989, side: 1, t: "항의의 뜻으로 국기를 불태우기", w: 'liberty' },
  { name: "Morse v. Frederick", year: 2007, side: -1, t: "학교 행사에서 내건 “BONG HiTS 4 JESUS” 현수막", w: 'order' },
  { name: "United States v. Rahimi", year: 2024, side: -1, t: "가정폭력 접근금지 명령을 받은 상태에서의 총기", w: 'order' },
];
export const BALS = { each: 3.2 };
BALS.run = BALS.each * BAL.length;
export const balAt = c => { const t = frac(c, BALS.run) * BAL.length, k = Math.floor(t), u = t - k; return { k, drop: ramp(0.02, 0.3, u), tilt: BAL[k].side * ramp(0.25, 0.5, u) * (1 - ramp(0.85, 1, u)), fade: 1 - ramp(0.85, 0.97, u) }; };

// ---------- 3.7 selective incorporation: each right made binding on the states by its case ----------
export const FOURTEENTH = 1868;
export const INC = [
  ['V', "수용에 대한 정당한 보상", "Chicago, B. & Q. R.R. v. Chicago", 1897],
  ['I', 'speech', "Gitlow v. New York", 1925],
  ['I', 'press', "Near v. Minnesota", 1931],
  ['I', 'assembly', "De Jonge v. Oregon", 1937],
  ['I', "종교의 자유로운 행사", "Cantwell v. Connecticut", 1940],
  ['I', 'establishment', "Everson v. Board of Education", 1947],
  ['IV', "위법수집증거 배제 원칙", "Mapp v. Ohio", 1961],
  ['VIII', "잔혹하고 비정상적인 형벌", "Robinson v. California", 1962],
  ['VI', 'counsel', "Gideon v. Wainwright", 1963],
  ['V', 'self-incrimination', "Malloy v. Hogan", 1964],
  ['VI', "형사 재판의 배심", "Duncan v. Louisiana", 1968],
  ['V', "이중 처벌 금지", "Benton v. Maryland", 1969],
  ['II', "무기 소지권", "McDonald v. Chicago", 2010],
  ['VIII', "과도한 벌금", "Timbs v. Indiana", 2019],
].map(([am, right, kase, year]) => ({ am, right, kase, year }));
export const NOT_INC = [['III', "군인 숙영", "관련 판례 없음"], ['V', "대배심 기소", "Hurtado, 1884"], ['VII', "민사 배심", "Bombolis, 1916"]].map(([am, right, why]) => ({ am, right, why }));
export const INCR = { y0: 1860, y1: 2030, run: 20 };
export const incYear = c => { const u = frac(c, INCR.run); return INCR.y0 + (2026 - INCR.y0) * ramp(0.03, 0.8, u); };
export const incCount = y => INC.filter(r => r.year <= y).length;
export const incLast = y => INC.filter(r => r.year <= y).at(-1);

// ---------- 3.8 the accused, stage by stage ----------
export const STAGES = [
  { am: 'IV', at: 'search', what: "영장이나 상당한 이유 없이 압수한 증거는 배제됨", kase: "Mapp v. Ohio, 1961" },
  { am: 'V', at: 'questioning', what: "구금 상태의 신문 전: 묵비권과 변호인의 조력을 받을 권리", kase: "Miranda v. Arizona, 1966" },
  { am: 'VI', at: 'trial', what: "피고인이 변호사를 선임할 형편이 안 되면 국가가 비용을 부담하는 변호인", kase: "Gideon v. Wainwright, 1963" },
  { am: 'VIII', at: 'sentence', what: "잔혹하고 비정상적인 형벌과 과도한 벌금의 금지", kase: "Timbs v. Indiana, 2019" },
];
export const ACC = { run: 16 };
// where the accused is along the path (0 → 4 stations) and the stage reached
// how far along the four stations (0 → 4); the last tenth of the run fades back to the start
export const accAt = c => { const u = frac(c, ACC.run); return { s: Math.min(u / 0.88, 1) * 4, fade: ramp(0.9, 0.99, u) }; };
export const accStage = s => Math.min(Math.floor(s), 3);

// ---------- 3.9 privacy ----------
export const PRIV = [
  { name: "Griswold v. Connecticut", year: 1965, t: "사생활의 권리: 부부는 피임 도구를 사용할 수 있음" },
  { name: "Roe v. Wade", year: 1973, vote: '7–2', t: "수정헌법 제14조의 적법 절차 조항에 따른 사생활의 권리가 낙태를 포함함. 삼분기 체계" },
  { name: "Planned Parenthood v. Casey", year: 1992, t: "로 판결의 핵심은 유지됨. 삼분기 체계는 부당한 부담 기준으로 대체됨" },
  { name: "Dobbs v. Jackson Women’s Health Organization", year: 2022, vote: "6–3 (판례 변경은 5–4)", t: "로 판결과 케이시 판결이 폐기됨: 헌법은 낙태할 권리를 부여하지 않으며, 이 문제는 국민과 그들이 선출한 대표에게 돌아감" },
];
export const PRV = { y0: 1960, y1: 2030, run: 16 };
export const privYear = c => { const u = frac(c, PRV.run); return PRV.y0 + (2026 - PRV.y0) * ramp(0.03, 0.82, u); };

// ---------- 3.10 Brown: one wall comes down ----------
export const BROWN = { plessy: 1896, year: 1954, vote: '9–0', ii: 1955, run: 16, rows: 4, cols: 3 };
// u: 0–.25 separate; .25–.45 the wall sinks; .45–.8 desks rearranged into one room; then the loop fades back
export const brownAt = c => { const u = frac(c, BROWN.run); return { u, wall: ramp(0.22, 0.42, u), mix: ramp(0.42, 0.78, u), fade: ramp(0.9, 0.99, u), year: u < 0.22 ? BROWN.plessy : BROWN.year }; };

// ---------- 3.10–3.11 movement → law → court ----------
export const CHAIN = [
  { move: "버밍햄 운동, 1963", law: "민권법, 1964", court: "합헌: Heart of Atlanta Motel v. United States, 1964", short: "합헌 판결, 1964" },
  { move: "셀마-몽고메리 행진, 1965", law: "투표권법, 1965", court: "합헌: South Carolina v. Katzenbach, 1966. 적용 범위 공식은 위헌: Shelby County v. Holder, 2013", short: "합헌 판결, 1966; 적용 공식 무효, 2013" },
  { move: "여성 운동", law: "Title IX, 1972", court: "법원과 연방 기관을 통해 집행됨", short: "법원에서 집행됨" },
];
export const CH = { each: 5 };
CH.run = CH.each * CHAIN.length;
export const chainAt = c => { const t = frac(c, CH.run) * CHAIN.length, k = Math.floor(t), u = t - k; return { k, u, a: ramp(0.05, 0.4, u), b: ramp(0.45, 0.8, u), fade: 1 - ramp(0.88, 0.98, u) }; };

// ---------- 3.12 from emancipation to equal protection ----------
export const LONG = [   // L: the label's level on the board; r: label to the left of its pin, so no pin crosses a label
  { year: 1791, t: "권리장전", L: 0 },
  { year: 1863, t: "노예 해방 선언", red: true, L: 1, r: true },
  { year: 1865, t: "수정헌법 제13조", red: true, L: 2, r: true },
  { year: 1868, t: "수정헌법 제14조", L: 3 },
  { year: 1870, t: "수정헌법 제15조", L: 2 },
  { year: 1896, t: "Plessy v. Ferguson", grey: true, L: 0 },
  { year: 1920, t: "수정헌법 제19조", L: 1 },
  { year: 1954, t: "Brown v. Board", L: 0, r: true },
  { year: 1964, t: "민권법", L: 2, r: true },
  { year: 1965, t: "투표권법", L: 3, r: true },
];
export const LNG = { y0: 1780, y1: 1975, run: 16 };
export const longYear = c => { const u = frac(c, LNG.run); return LNG.y0 + (LNG.y1 - LNG.y0) * ramp(0.03, 0.85, u); };

// ---------- 3.12 Shaw v. Reno: a hypothetical state of 12 × 8 precincts, four districts of 24 ----------
export const GRID = { w: 12, h: 8, run: 14 };
const band = x => Math.round(3 + 2.2 * Math.sin((x + 0.5) * 0.62));   // the lower row of the winding band
// the minority group lives along a winding band, with a few precincts elsewhere
export const MINOR = (() => {
  const s = new Set();
  for (let x = 0; x < GRID.w; x++) { const b = band(x); [b, b + 1].forEach((y, j) => { if ((x * 7 + j * 3) % 11 !== 4) s.add(`${x},${y}`); }); }
  [[1, 7], [10, 0], [5, 0], [9, 7]].forEach(([x, y]) => s.add(`${x},${y}`));
  return s;
})();
export const COMPACT = (() => { const s = new Set(); for (let x = 0; x < 3; x++) for (let y = 0; y < GRID.h; y++) s.add(`${x},${y}`); return s; })();
export const SNAKE = (() => { const s = new Set(); for (let x = 0; x < GRID.w; x++) { const b = band(x); s.add(`${x},${b}`); s.add(`${x},${b + 1}`); } return s; })();
const share = d => [...d].filter(k => MINOR.has(k)).length / d.size;
export const SH_COMPACT = share(COMPACT), SH_SNAKE = share(SNAKE), SH_ALL = MINOR.size / (GRID.w * GRID.h);
export const distU = c => { const u = frac(c, GRID.run); return ramp(0.15, 0.45, u) * (1 - ramp(0.7, 0.95, u)); };
export const SHAW = { year: 1993, vote: '5–4', callais: 2026 };

// ---------- 3.13 affirmative action: 100 seats ----------
export const SEATS = { n: 100, reserved: 16, bakke: 1978, grutter: 2003, sffa: 2023, run: 15 };
export const seatsAt = c => { const u = frac(c, SEATS.run); return { u, quota: 1 - ramp(0.25, 0.35, u), plus: ramp(0.3, 0.4, u) * (1 - ramp(0.62, 0.72, u)), year: u < 0.3 ? 1974 : u < 0.67 ? SEATS.bakke : SEATS.sffa, fade: ramp(0.92, 0.995, u) }; };
export const seatEra = y => y < SEATS.bakke ? "할당제: 16석을 따로 배정" : y < SEATS.sffa ? "인종은 여러 요소 중 하나(Bakke, Grutter)" : "인종 고려 입학 전형 폐지(SFFA)";
