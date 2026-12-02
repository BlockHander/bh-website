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
  ['I', "宗教、言論、新聞、集會、請願", "國會不得制定設立國教或禁止信教自由的法律,也不得剝奪言論自由或新聞自由、和平集會的權利,以及向政府請願的權利。"],
  ['II', "持有與攜帶武器", "人民擁有持有並攜帶武器的個人權利(Heller,2008),此權利也約束各州(McDonald,2010)。"],
  ['III', "禁止強制駐軍民宅", "和平時期,未經屋主同意,士兵不得駐宿於民宅。從未納入適用於各州:最高法院尚未有相關案件。"],
  ['IV', "搜索與扣押", "不得進行不合理的搜索與扣押;搜索令須有合理依據。非法取得的證據不得採用(Mapp,1961)。"],
  ['V', "大陪審團、禁止雙重追訴、不自證己罪、正當程序、徵收", "任何人不得因同一罪行受兩次審判,不得被強迫作不利於自己的證人,未經正當法律程序,不得被剝奪生命、自由或財產。"],
  ['VI', "迅速公開審判、陪審團、律師協助", "在刑事案件中:有權接受公正陪審團的迅速公開審判、與證人對質,並有律師協助(Gideon,1963)。"],
  ['VII', "民事訴訟的陪審團", "涉及金額超過二十美元的聯邦民事訴訟,有權由陪審團審理。從未納入適用於各州。"],
  ['VIII', "不得要求過高的保釋金或處以過高的罰金,不得施以殘酷且異常的刑罰", "禁止過高的保釋金與罰金,以及殘酷且異常的刑罰。罰金條款自 Timbs(2019)起也約束各州。"],
  ['IX', "人民保留的權利", "列舉某些權利,不代表否定人民保有的其他權利。"],
  ['X', "保留給各州或人民的權力", "憲法未授予美國聯邦、也未禁止各州行使的權力,保留給各州或人民。"],
];
// one government action every BILL.each seconds, each stopped by the next amendment in turn
export const BILL = { each: 2.4 };
BILL.run = BILL.each * AMEND.length;
export const billAt = c => { const t = frac(c, BILL.run) * AMEND.length, k = Math.floor(t), u = t - k; return { k, push: ramp(0, 0.4, u) * (1 - ramp(0.78, 1, u)), hit: ramp(0.32, 0.42, u) * (1 - ramp(0.72, 0.8, u)) }; };

// ---------- 3.2 religion: the lane between the two clauses ----------
// x: −1 the Establishment wall (government sponsoring religion), +1 the Free Exercise wall (government burdening it).
// A case at ±1 is a government action that crossed the wall and was struck down.
export const RELIG = [
  { name: "Everson v. Board of Education", short: "Everson", year: 1947, x: -0.45, row: 0, act: "紐澤西州補貼家長的校車費用,包括教會學校的學生", out: "合憲:這是一般性的福利,如同警察與消防保護" },
  { name: "Engel v. Vitale", short: "Engel", year: 1962, x: -1, row: 1, act: "紐約州教育董事會撰寫禱詞,要求公立學校班級每天朗誦", out: "違憲,6 比 1:政府撰寫的禱詞構成設立國教" },
  { name: "Lemon v. Kurtzman", short: "Lemon", year: 1971, x: -1, row: 2, act: "各州支付部分教會學校教師的薪資", out: "違憲:過度牽連(Lemon 檢驗)" },
  { name: "Wisconsin v. Yoder", short: "Yoder", year: 1972, x: 1, row: 0, act: "威斯康辛州要求阿米什兒童上學到八年級以後", out: "適用於本案時違憲,7 比 0(Douglas 部分不同意):這加重了阿米什生活方式的負擔" },
  { name: "Employment Division v. Smith", short: "Smith", year: 1990, x: 0.45, row: 1, act: "奧勒岡州拒絕發給失業救濟金給兩名因宗教用途使用佩奧特而遭解僱的男子", out: "合憲,6 比 3:這是適用於所有人的中立法律" },
  { name: "Kennedy v. Bremerton", short: "Kennedy", year: 2022, x: 1, row: 2, act: "學區懲處一名在賽後獨自於場中央禱告的教練", out: "違憲,6 比 3:Lemon 檢驗被擱置,改以歷史與傳統為準" },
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
  { r: 0.45, a: 30, t: "煽動群眾攻擊建築物,就在當下" },
  { r: 1.75, a: 200, t: "宣揚暴力有朝一日可能正當" },
  { r: 2.35, a: 320, t: "三K黨領袖的集會演說(Brandenburg)" },
  { r: 2.8, a: 110, t: "呼籲抵制徵兵的傳單(Schenck)" },
];
export const testName = y => y < (TESTS.y0 + TESTS.y1) / 2 ? "明顯而立即的危險" : "迫在眉睫的非法行為";

// ---------- 3.4 the Pentagon Papers: a prior restraint, lifted ----------
export const PRESS = { run: 16, down: 0.28, up: 0.64, n: 12, vote: '6–3', dates: ["June 13, 1971", "June 15, 1971", "June 30, 1971"] };
export const pressGate = c => { const u = frac(c, PRESS.run); return ramp(PRESS.down, PRESS.down + 0.06, u) * (1 - ramp(PRESS.up, PRESS.up + 0.06, u)); };
export const pressPhase = c => { const u = frac(c, PRESS.run); return u < PRESS.down ? 0 : u < PRESS.up + 0.03 ? 1 : 2; };

// ---------- 3.5 the Second Amendment, case by case ----------
export const GUN = { y0: 2006, y1: 2026, run: 16 };
export const GUNCASES = [
  { name: "D.C. v. Heller", year: 2008, vote: '5–4', tiles: [[0, 0]], what: "在家中持有手槍的個人權利,對抗聯邦法律(哥倫比亞特區)" },
  { name: "McDonald v. Chicago", year: 2010, vote: '5–4', tiles: [[1, 0]], what: "同一權利透過第十四修正案,也約束各州與各城市" },
  { name: "NYSRPA v. Bruen", year: 2022, vote: '6–3', tiles: [[0, 1], [1, 1]], what: "此權利延伸至在公共場所攜帶槍枝;槍枝法律必須符合國家的歷史傳統" },
  { name: "United States v. Rahimi", year: 2024, vote: '8–1', tiles: [], what: "維持對受家庭暴力保護令約束者的繳械:此權利有歷史所支持的限制" },
];
export const gunYear = c => { const u = frac(c, GUN.run); return GUN.y0 + (GUN.y1 - GUN.y0) * ramp(0.04, 0.8, u); };
export const gunCase = y => GUNCASES.filter(k => k.year <= y).at(-1);

// ---------- 3.6 the balance: individual liberty against public order and safety ----------
export const BAL = [
  { name: "Schenck v. United States", year: 1919, side: -1, t: "戰時散發反徵兵傳單", w: 'order' },
  { name: "Tinker v. Des Moines", year: 1969, side: 1, t: "在學校佩戴黑色臂章", w: 'liberty' },
  { name: "New York Times v. United States", year: 1971, side: 1, t: "刊登五角大廈文件", w: 'liberty' },
  { name: "Texas v. Johnson", year: 1989, side: 1, t: "焚燒國旗抗議", w: 'liberty' },
  { name: "Morse v. Frederick", year: 2007, side: -1, t: "學校活動上的「BONG HiTS 4 JESUS」橫幅", w: 'order' },
  { name: "United States v. Rahimi", year: 2024, side: -1, t: "受家庭暴力保護令約束者持有槍枝", w: 'order' },
];
export const BALS = { each: 3.2 };
BALS.run = BALS.each * BAL.length;
export const balAt = c => { const t = frac(c, BALS.run) * BAL.length, k = Math.floor(t), u = t - k; return { k, drop: ramp(0.02, 0.3, u), tilt: BAL[k].side * ramp(0.25, 0.5, u) * (1 - ramp(0.85, 1, u)), fade: 1 - ramp(0.85, 0.97, u) }; };

// ---------- 3.7 selective incorporation: each right made binding on the states by its case ----------
export const FOURTEENTH = 1868;
export const INC = [
  ['V', "徵收須給予公正補償", "Chicago, B. & Q. R.R. v. Chicago", 1897],
  ['I', 'speech', "Gitlow v. New York", 1925],
  ['I', 'press', "Near v. Minnesota", 1931],
  ['I', 'assembly', "De Jonge v. Oregon", 1937],
  ['I', "宗教自由實踐", "Cantwell v. Connecticut", 1940],
  ['I', 'establishment', "Everson v. Board of Education", 1947],
  ['IV', "非法證據排除法則", "Mapp v. Ohio", 1961],
  ['VIII', "殘酷且不尋常的刑罰", "Robinson v. California", 1962],
  ['VI', 'counsel', "Gideon v. Wainwright", 1963],
  ['V', 'self-incrimination', "Malloy v. Hogan", 1964],
  ['VI', "刑事審判的陪審團", "Duncan v. Louisiana", 1968],
  ['V', "一罪不二審", "Benton v. Maryland", 1969],
  ['II', "持有與攜帶武器", "McDonald v. Chicago", 2010],
  ['VIII', "過重罰金", "Timbs v. Indiana", 2019],
].map(([am, right, kase, year]) => ({ am, right, kase, year }));
export const NOT_INC = [['III', "強制駐軍民宅", "無相關案例"], ['V', "大陪審團起訴", "Hurtado, 1884"], ['VII', "民事陪審團", "Bombolis, 1916"]].map(([am, right, why]) => ({ am, right, why }));
export const INCR = { y0: 1860, y1: 2030, run: 20 };
export const incYear = c => { const u = frac(c, INCR.run); return INCR.y0 + (2026 - INCR.y0) * ramp(0.03, 0.8, u); };
export const incCount = y => INC.filter(r => r.year <= y).length;
export const incLast = y => INC.filter(r => r.year <= y).at(-1);

// ---------- 3.8 the accused, stage by stage ----------
export const STAGES = [
  { am: 'IV', at: 'search', what: "無搜索令或合理依據而扣押的證據不得採用", kase: "Mapp v. Ohio, 1961" },
  { am: 'V', at: 'questioning', what: "在拘留訊問之前:有權保持緘默並請律師", kase: "Miranda v. Arizona, 1966" },
  { am: 'VI', at: 'trial', what: "有權獲得律師協助,被告無力負擔時由州政府支付", kase: "Gideon v. Wainwright, 1963" },
  { am: 'VIII', at: 'sentence', what: "不得施以殘酷且異常的刑罰,不得處以過高的罰金", kase: "Timbs v. Indiana, 2019" },
];
export const ACC = { run: 16 };
// where the accused is along the path (0 → 4 stations) and the stage reached
// how far along the four stations (0 → 4); the last tenth of the run fades back to the start
export const accAt = c => { const u = frac(c, ACC.run); return { s: Math.min(u / 0.88, 1) * 4, fade: ramp(0.9, 0.99, u) }; };
export const accStage = s => Math.min(Math.floor(s), 3);

// ---------- 3.9 privacy ----------
export const PRIV = [
  { name: "Griswold v. Connecticut", year: 1965, t: "隱私權:已婚夫妻可以使用避孕用品" },
  { name: "Roe v. Wade", year: 1973, vote: '7–2', t: "依第十四修正案的正當程序條款,隱私權涵蓋墮胎;採三孕期架構" },
  { name: "Planned Parenthood v. Casey", year: 1992, t: "保留 Roe 案的核心;以不當負擔標準取代三孕期架構" },
  { name: "Dobbs v. Jackson Women’s Health Organization", year: 2022, vote: "6–3(推翻時為 5–4)", t: "推翻 Roe 案與 Casey 案:憲法並未賦予墮胎權;此問題交還給人民及其民選代表" },
];
export const PRV = { y0: 1960, y1: 2030, run: 16 };
export const privYear = c => { const u = frac(c, PRV.run); return PRV.y0 + (2026 - PRV.y0) * ramp(0.03, 0.82, u); };

// ---------- 3.10 Brown: one wall comes down ----------
export const BROWN = { plessy: 1896, year: 1954, vote: '9–0', ii: 1955, run: 16, rows: 4, cols: 3 };
// u: 0–.25 separate; .25–.45 the wall sinks; .45–.8 desks rearranged into one room; then the loop fades back
export const brownAt = c => { const u = frac(c, BROWN.run); return { u, wall: ramp(0.22, 0.42, u), mix: ramp(0.42, 0.78, u), fade: ramp(0.9, 0.99, u), year: u < 0.22 ? BROWN.plessy : BROWN.year }; };

// ---------- 3.10–3.11 movement → law → court ----------
export const CHAIN = [
  { move: "伯明罕運動,1963", law: "《民權法案》,1964", court: "合憲:Heart of Atlanta Motel v. United States,1964", short: "獲維持,1964" },
  { move: "塞爾瑪到蒙哥馬利大遊行,1965", law: "《投票權法案》,1965", court: "合憲:South Carolina v. Katzenbach,1966;其涵蓋公式被宣告違憲:Shelby County v. Holder,2013", short: "獲維持,1966;公式被推翻,2013" },
  { move: "婦女運動", law: "《教育修正案第九條》(Title IX),1972", court: "透過法院與聯邦機構執行", short: "由法院執行" },
];
export const CH = { each: 5 };
CH.run = CH.each * CHAIN.length;
export const chainAt = c => { const t = frac(c, CH.run) * CHAIN.length, k = Math.floor(t), u = t - k; return { k, u, a: ramp(0.05, 0.4, u), b: ramp(0.45, 0.8, u), fade: 1 - ramp(0.88, 0.98, u) }; };

// ---------- 3.12 from emancipation to equal protection ----------
export const LONG = [   // L: the label's level on the board; r: label to the left of its pin, so no pin crosses a label
  { year: 1791, t: "權利法案", L: 0 },
  { year: 1863, t: "《解放奴隸宣言》", red: true, L: 1, r: true },
  { year: 1865, t: "第 13 條修正案", red: true, L: 2, r: true },
  { year: 1868, t: "第 14 條修正案", L: 3 },
  { year: 1870, t: "第 15 條修正案", L: 2 },
  { year: 1896, t: "Plessy v. Ferguson", grey: true, L: 0 },
  { year: 1920, t: "第 19 號憲法修正案", L: 1 },
  { year: 1954, t: "Brown v. Board", L: 0, r: true },
  { year: 1964, t: "Civil Rights Act", L: 2, r: true },
  { year: 1965, t: "Voting Rights Act", L: 3, r: true },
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
export const seatEra = y => y < SEATS.bakke ? "配額制:保留 16 個名額" : y < SEATS.sffa ? "種族是眾多考量因素之一(Bakke、Grutter)" : "考量種族的招生制度終止(SFFA)";
