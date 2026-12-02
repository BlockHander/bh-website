// Civil liberties and civil rights: every date, case and number the pages quote and the figure draws. Each scene
// reads one clock (seconds) and loops on its own run; with reduced motion each holds its own still moment (STILL).
// The cases and dates are real (verified); the district grid of 3.12 is a hypothetical state, and says so.

export const frac = (c, run) => ((c % run) + run) % run / run;
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ramp = (a, b, u) => smooth((u - a) / (b - a));
export const STILL = { bill: 1.3, relig: 5.6, gate: 5, tests: 10.5, press: 8, guns: 12.5, balance: 2.4, incorp: 13.5, accused: 8.8, privacy: 12, brown: 9, chain: 3.6, long: 13.6, districts: 6, seats: 7 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;

// ---------- 3.1 the Bill of Rights: ten amendments, ratified December 15, 1791 ----------
export const RATIFIED = "1791年12月15日";
export const AMEND = [
  ['I', "宗教、言论、新闻、集会、请愿", "国会不得设立国教或禁止信教自由,不得剥夺言论自由或新闻自由,不得剥夺人民和平集会和向政府请愿的权利。"],
  ['II', "持有和携带武器", "持有和携带武器的个人权利(Heller,2008),对各州也有约束力(McDonald,2010)。"],
  ['III', "禁止军队强行驻扎民宅", "和平时期,未经房主同意,不得在民宅中驻扎士兵。从未并入各州:没有出现过相关的最高法院案件。"],
  ['IV', "搜查与扣押", "不得进行不合理的搜查和扣押;搜查令须有合理根据。非法获取的证据应予排除(Mapp,1961)。"],
  ['V', "大陪审团、一罪不二审、不得自证其罪、正当程序、征收", "任何人不得因同一罪行被审判两次,不得被迫自证其罪,未经正当法律程序不得被剥夺生命、自由或财产。"],
  ['VI', "迅速公开审判、陪审团、律师协助", "在刑事案件中:迅速、公开、由公正陪审团进行的审判,与证人对质,以及获得律师协助(Gideon,1963)。"],
  ['VII', "民事诉讼中的陪审团", "涉及二十美元以上的联邦民事诉讼,享有陪审团审判。从未并入各州。"],
  ['VIII', "不得要求过高的保释金或处以过高的罚款,不得施以残酷和异常的刑罚", "禁止过高的保释金和罚款,以及残酷和异常的刑罚。自 Timbs 案(2019)起,罚款条款对各州有约束力。"],
  ['IX', "人民保留的权利", "列举某些权利,不得否定人民保留的其他权利。"],
  ['X', "保留给各州或人民的权力", "未授予合众国、也未禁止各州行使的权力,保留给各州或人民。"],
];
// one government action every BILL.each seconds, each stopped by the next amendment in turn
export const BILL = { each: 2.4 };
BILL.run = BILL.each * AMEND.length;
export const billAt = c => { const t = frac(c, BILL.run) * AMEND.length, k = Math.floor(t), u = t - k; return { k, push: ramp(0, 0.4, u) * (1 - ramp(0.78, 1, u)), hit: ramp(0.32, 0.42, u) * (1 - ramp(0.72, 0.8, u)) }; };

// ---------- 3.2 religion: the lane between the two clauses ----------
// x: −1 the Establishment wall (government sponsoring religion), +1 the Free Exercise wall (government burdening it).
// A case at ±1 is a government action that crossed the wall and was struck down.
export const RELIG = [
  { name: "Everson v. Board of Education", short: "Everson", year: 1947, x: -0.45, row: 0, act: "新泽西州为家长报销校车费,包括教会学校学生", out: "予以支持:这是普遍性福利,如同警察和消防保护" },
  { name: "Engel v. Vitale", short: "Engel", year: 1962, x: -1, row: 1, act: "纽约州评议会撰写祷词,供公立学校课堂每天诵读", out: "以 6 比 1 判定无效:政府撰写的祷词属于确立国教" },
  { name: "Lemon v. Kurtzman", short: "Lemon", year: 1971, x: -1, row: 2, act: "各州支付部分教会学校教师的薪水", out: "判定无效:过度牵连(Lemon 检验)" },
  { name: "Wisconsin v. Yoder", short: "Yoder", year: 1972, x: 1, row: 0, act: "威斯康星州要求阿米什儿童上学至八年级以后", out: "以 7 比 0 判定适用于本案时无效(Douglas 部分异议):它加重了阿米什人生活方式的负担" },
  { name: "Employment Division v. Smith", short: "Smith", year: 1990, x: 0.45, row: 1, act: "俄勒冈州拒绝向两名因宗教用途使用佩奥特碱而被解雇的男子发放失业救济", out: "以 6 比 3 予以支持:这是适用于所有人的中立法律" },
  { name: "Kennedy v. Bremerton", short: "Kennedy", year: 2022, x: 1, row: 2, act: "一所学区处分了一名在赛后独自在场中央祈祷的教练", out: "以 6 比 3 判定无效:Lemon 检验让位于历史和传统" },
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
  { r: 0.45, a: 30, t: "煽动人群攻击一栋建筑物,现在" },
  { r: 1.75, a: 200, t: "宣传暴力有朝一日可能是正当的" },
  { r: 2.35, a: 320, t: "三K党领袖的集会演讲(Brandenburg)" },
  { r: 2.8, a: 110, t: "呼吁抵制征兵的传单(Schenck)" },
];
export const testName = y => y < (TESTS.y0 + TESTS.y1) / 2 ? "明显而即刻的危险" : "煽动即刻非法行为";

// ---------- 3.4 the Pentagon Papers: a prior restraint, lifted ----------
export const PRESS = { run: 16, down: 0.28, up: 0.64, n: 12, vote: '6–3', dates: ["1971年6月13日", "1971年6月15日", "1971年6月30日"] };
export const pressGate = c => { const u = frac(c, PRESS.run); return ramp(PRESS.down, PRESS.down + 0.06, u) * (1 - ramp(PRESS.up, PRESS.up + 0.06, u)); };
export const pressPhase = c => { const u = frac(c, PRESS.run); return u < PRESS.down ? 0 : u < PRESS.up + 0.03 ? 1 : 2; };

// ---------- 3.5 the Second Amendment, case by case ----------
export const GUN = { y0: 2006, y1: 2026, run: 16 };
export const GUNCASES = [
  { name: "D.C. v. Heller", year: 2008, vote: '5–4', tiles: [[0, 0]], what: "在家中持有手枪的个人权利,对抗联邦法律(哥伦比亚特区)" },
  { name: "McDonald v. Chicago", year: 2010, vote: '5–4', tiles: [[1, 0]], what: "通过第十四修正案,同一权利对各州和城市也有约束力" },
  { name: "NYSRPA v. Bruen", year: 2022, vote: '6–3', tiles: [[0, 1], [1, 1]], what: "该权利扩及在公共场所携带枪支;枪支法律必须符合国家的历史传统" },
  { name: "United States v. Rahimi", year: 2024, vote: '8–1', tiles: [], what: "支持对受家庭暴力限制令约束的人收缴枪支:该权利的限度有历史依据" },
];
export const gunYear = c => { const u = frac(c, GUN.run); return GUN.y0 + (GUN.y1 - GUN.y0) * ramp(0.04, 0.8, u); };
export const gunCase = y => GUNCASES.filter(k => k.year <= y).at(-1);

// ---------- 3.6 the balance: individual liberty against public order and safety ----------
export const BAL = [
  { name: "Schenck v. United States", year: 1919, side: -1, t: "战时散发反征兵传单", w: 'order' },
  { name: "Tinker v. Des Moines", year: 1969, side: 1, t: "在学校佩戴黑色臂章", w: 'liberty' },
  { name: "New York Times v. United States", year: 1971, side: 1, t: "发表五角大楼文件", w: 'liberty' },
  { name: "Texas v. Johnson", year: 1989, side: 1, t: "焚烧国旗以示抗议", w: 'liberty' },
  { name: "Morse v. Frederick", year: 2007, side: -1, t: "学校活动上的“BONG HiTS 4 JESUS”横幅", w: 'order' },
  { name: "United States v. Rahimi", year: 2024, side: -1, t: "受家庭暴力限制令约束时持有枪支", w: 'order' },
];
export const BALS = { each: 3.2 };
BALS.run = BALS.each * BAL.length;
export const balAt = c => { const t = frac(c, BALS.run) * BAL.length, k = Math.floor(t), u = t - k; return { k, drop: ramp(0.02, 0.3, u), tilt: BAL[k].side * ramp(0.25, 0.5, u) * (1 - ramp(0.85, 1, u)), fade: 1 - ramp(0.85, 0.97, u) }; };

// ---------- 3.7 selective incorporation: each right made binding on the states by its case ----------
export const FOURTEENTH = 1868;
export const INC = [
  ['V', "征收财产的公正补偿", "Chicago, B. & Q. R.R. v. Chicago", 1897],
  ['I', 'speech', "Gitlow v. New York", 1925],
  ['I', 'press', "Near v. Minnesota", 1931],
  ['I', 'assembly', "De Jonge v. Oregon", 1937],
  ['I', "信教自由", "Cantwell v. Connecticut", 1940],
  ['I', 'establishment', "Everson v. Board of Education", 1947],
  ['IV', "非法证据排除规则", "Mapp v. Ohio", 1961],
  ['VIII', "残酷和异常的惩罚", "Robinson v. California", 1962],
  ['VI', 'counsel', "Gideon v. Wainwright", 1963],
  ['V', 'self-incrimination', "Malloy v. Hogan", 1964],
  ['VI', "刑事审判中的陪审团", "Duncan v. Louisiana", 1968],
  ['V', "双重危险", "Benton v. Maryland", 1969],
  ['II', "持有和携带武器", "McDonald v. Chicago", 2010],
  ['VIII', "过重罚金", "Timbs v. Indiana", 2019],
].map(([am, right, kase, year]) => ({ am, right, kase, year }));
export const NOT_INC = [['III', "军队驻扎民宅", "无相关案件"], ['V', "大陪审团起诉", "Hurtado,1884年"], ['VII', "民事陪审团", "Bombolis,1916年"]].map(([am, right, why]) => ({ am, right, why }));
export const INCR = { y0: 1860, y1: 2030, run: 20 };
export const incYear = c => { const u = frac(c, INCR.run); return INCR.y0 + (2026 - INCR.y0) * ramp(0.03, 0.8, u); };
export const incCount = y => INC.filter(r => r.year <= y).length;
export const incLast = y => INC.filter(r => r.year <= y).at(-1);

// ---------- 3.8 the accused, stage by stage ----------
export const STAGES = [
  { am: 'IV', at: 'search', what: "没有搜查令或合理根据而获取的证据应予排除", kase: "Mapp v. Ohio,1961年" },
  { am: 'V', at: 'questioning', what: "在羁押讯问之前:保持沉默和获得律师的权利", kase: "Miranda v. Arizona,1966年" },
  { am: 'VI', at: 'trial', what: "一名律师,被告无力聘请时由州政府付费", kase: "Gideon v. Wainwright,1963年" },
  { am: 'VIII', at: 'sentence', what: "不得施以残酷和异常的刑罚,不得处以过高的罚款", kase: "Timbs v. Indiana,2019年" },
];
export const ACC = { run: 16 };
// where the accused is along the path (0 → 4 stations) and the stage reached
// how far along the four stations (0 → 4); the last tenth of the run fades back to the start
export const accAt = c => { const u = frac(c, ACC.run); return { s: Math.min(u / 0.88, 1) * 4, fade: ramp(0.9, 0.99, u) }; };
export const accStage = s => Math.min(Math.floor(s), 3);

// ---------- 3.9 privacy ----------
export const PRIV = [
  { name: "Griswold v. Connecticut", year: 1965, t: "隐私权:已婚夫妇可以使用避孕药具" },
  { name: "Roe v. Wade", year: 1973, vote: '7–2', t: "根据第十四修正案的正当程序条款,隐私权涵盖堕胎;三阶段框架" },
  { name: "Planned Parenthood v. Casey", year: 1992, t: "保留 Roe 案的核心;以不当负担标准取代三阶段框架" },
  { name: "Dobbs v. Jackson Women’s Health Organization", year: 2022, vote: "6–3(推翻先例为5–4)", t: "Roe 案和 Casey 案被推翻:宪法并未赋予堕胎权;这一问题交还给人民及其选出的代表" },
];
export const PRV = { y0: 1960, y1: 2030, run: 16 };
export const privYear = c => { const u = frac(c, PRV.run); return PRV.y0 + (2026 - PRV.y0) * ramp(0.03, 0.82, u); };

// ---------- 3.10 Brown: one wall comes down ----------
export const BROWN = { plessy: 1896, year: 1954, vote: '9–0', ii: 1955, run: 16, rows: 4, cols: 3 };
// u: 0–.25 separate; .25–.45 the wall sinks; .45–.8 desks rearranged into one room; then the loop fades back
export const brownAt = c => { const u = frac(c, BROWN.run); return { u, wall: ramp(0.22, 0.42, u), mix: ramp(0.42, 0.78, u), fade: ramp(0.9, 0.99, u), year: u < 0.22 ? BROWN.plessy : BROWN.year }; };

// ---------- 3.10–3.11 movement → law → court ----------
export const CHAIN = [
  { move: "伯明翰运动,1963年", law: "《民权法案》,1964年", court: "予以支持:Heart of Atlanta Motel v. United States,1964 年", short: "被维持,1964年" },
  { move: "塞尔玛至蒙哥马利游行,1965年", law: "《选举权法》,1965年", court: "予以支持:South Carolina v. Katzenbach,1966 年;其适用范围公式被判无效:Shelby County v. Holder,2013 年", short: "被维持,1966年;公式被裁定无效,2013年" },
  { move: "妇女运动", law: "《第九条修正案》,1972年", court: "通过法院和联邦机构执行", short: "由法院强制执行" },
];
export const CH = { each: 5 };
CH.run = CH.each * CHAIN.length;
export const chainAt = c => { const t = frac(c, CH.run) * CHAIN.length, k = Math.floor(t), u = t - k; return { k, u, a: ramp(0.05, 0.4, u), b: ramp(0.45, 0.8, u), fade: 1 - ramp(0.88, 0.98, u) }; };

// ---------- 3.12 from emancipation to equal protection ----------
export const LONG = [   // L: the label's level on the board; r: label to the left of its pin, so no pin crosses a label
  { year: 1791, t: "《权利法案》", L: 0 },
  { year: 1863, t: "《解放黑奴宣言》", red: true, L: 1, r: true },
  { year: 1865, t: "第 13 修正案", red: true, L: 2, r: true },
  { year: 1868, t: "第 14 修正案", L: 3 },
  { year: 1870, t: "第 15 修正案", L: 2 },
  { year: 1896, t: "Plessy v. Ferguson", grey: true, L: 0 },
  { year: 1920, t: "第19修正案", L: 1 },
  { year: 1954, t: "Brown v. Board", L: 0, r: true },
  { year: 1964, t: "《民权法案》", L: 2, r: true },
  { year: 1965, t: "《投票权法案》", L: 3, r: true },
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
export const seatEra = y => y < SEATS.bakke ? "配额:预留 16 个席位" : y < SEATS.sffa ? "种族是众多因素之一(Bakke、Grutter)" : "考虑种族因素的招生被终止(SFFA)";
