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
  ['I', "宗教、言論、出版、集会、請願", "連邦議会は、国教を樹立する法律、宗教の自由な実践を禁じる法律、言論または出版の自由、平穏に集会する権利、政府に請願する権利を制限する法律を制定してはならない。"],
  ['II', "武器を保有し携帯する権利", "武器を保有し携帯する個人の権利（Heller、2008年）。この権利は州も拘束する（McDonald、2010年）。"],
  ['III', "兵士の宿営の禁止", "平時には、所有者の同意なしに兵士を民家に宿営させてはならない。組み込まれたことはない：この条項をめぐる連邦最高裁の判例は生じていない。"],
  ['IV', "捜索と押収", "不合理な捜索・押収は禁じられ、令状には相当な理由が必要である。違法に押収された証拠は排除される（Mapp、1961年）。"],
  ['V', "大陪審、二重の危険、自己負罪、適正手続、収用", "同じ犯罪で二度裁かれたり、自己に不利な証人になることを強制されたり、適正な法の手続なしに生命・自由・財産を奪われたりしてはならない。"],
  ['VI', "迅速な公開裁判、陪審、弁護人", "刑事事件では、公平な陪審による迅速な公開裁判、証人と対面する権利、弁護人の援助を受ける権利が保障される（Gideon、1963年）。"],
  ['VII', "民事訴訟での陪審", "20ドルを超える連邦の民事訴訟における陪審裁判。組み込まれたことはない。"],
  ['VIII', "過大な保釈金や罰金、残虐で異常な刑罰の禁止", "過大な保釈金や罰金、残虐で異常な刑罰は禁じられる。罰金条項は、Timbs（2019年）以降、州も拘束する。"],
  ['IX', "人民に留保される権利", "いくつかの権利を列挙しても、人民が保持するほかの権利を否定するものではない。"],
  ['X', "州または人民に留保される権限", "合衆国に委任されておらず、州にも禁じられていない権限は、州または人民に留保される。"],
];
// one government action every BILL.each seconds, each stopped by the next amendment in turn
export const BILL = { each: 2.4 };
BILL.run = BILL.each * AMEND.length;
export const billAt = c => { const t = frac(c, BILL.run) * AMEND.length, k = Math.floor(t), u = t - k; return { k, push: ramp(0, 0.4, u) * (1 - ramp(0.78, 1, u)), hit: ramp(0.32, 0.42, u) * (1 - ramp(0.72, 0.8, u)) }; };

// ---------- 3.2 religion: the lane between the two clauses ----------
// x: −1 the Establishment wall (government sponsoring religion), +1 the Free Exercise wall (government burdening it).
// A case at ±1 is a government action that crossed the wall and was struck down.
export const RELIG = [
  { name: "Everson v. Board of Education", short: "Everson", year: 1947, x: -0.45, row: 0, act: "ニュージャージー州が、教会付属学校の生徒を含め、保護者のバス代を払い戻す", out: "合憲：警察や消防による保護のような一般的な給付である" },
  { name: "Engel v. Vitale", short: "Engel", year: 1962, x: -1, row: 1, act: "ニューヨーク州の教育委員会が、公立学校の授業で毎日唱えさせる祈りの文を作成する", out: "違憲、6対1：政府が作成した祈りは宗教の樹立にあたる" },
  { name: "Lemon v. Kurtzman", short: "Lemon", year: 1971, x: -1, row: 2, act: "州が教会付属学校の教員の給与の一部を負担する", out: "違憲：過度の関わり合い（Lemon テスト）" },
  { name: "Wisconsin v. Yoder", short: "Yoder", year: 1972, x: 1, row: 0, act: "ウィスコンシン州が、アーミッシュの子どもに8年生を過ぎても通学するよう義務づける", out: "適用上違憲、7対0（Douglas は一部反対）：アーミッシュの生活様式に負担を課す" },
  { name: "Employment Division v. Smith", short: "Smith", year: 1990, x: 0.45, row: 1, act: "オレゴン州が、宗教儀式でペヨーテを使って解雇された2人の男性に失業給付を認めない", out: "合憲、6対3：すべての人に適用される中立的な法律である" },
  { name: "Kennedy v. Bremerton", short: "Kennedy", year: 2022, x: 1, row: 2, act: "学区が、試合後にグラウンド中央でひとりで祈ったコーチを懲戒する", out: "違憲、6対3：Lemon は退けられ、歴史と伝統が基準となった" },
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
  { r: 0.45, a: 30, t: "群衆に建物を襲撃するようあおる行為（今まさに）" },
  { r: 1.75, a: 200, t: "暴力がいつか正当化されうると教えること" },
  { r: 2.35, a: 320, t: "クー・クラックス・クランの指導者の集会での演説（Brandenburg）" },
  { r: 2.8, a: 110, t: "徴兵への抵抗を呼びかけるビラ（Schenck）" },
];
export const testName = y => y < (TESTS.y0 + TESTS.y1) / 2 ? "明白かつ現在の危険" : "差し迫った違法行為";

// ---------- 3.4 the Pentagon Papers: a prior restraint, lifted ----------
export const PRESS = { run: 16, down: 0.28, up: 0.64, n: 12, vote: '6–3', dates: ["1971年6月13日", "1971年6月15日", "1971年6月30日"] };
export const pressGate = c => { const u = frac(c, PRESS.run); return ramp(PRESS.down, PRESS.down + 0.06, u) * (1 - ramp(PRESS.up, PRESS.up + 0.06, u)); };
export const pressPhase = c => { const u = frac(c, PRESS.run); return u < PRESS.down ? 0 : u < PRESS.up + 0.03 ? 1 : 2; };

// ---------- 3.5 the Second Amendment, case by case ----------
export const GUN = { y0: 2006, y1: 2026, run: 16 };
export const GUNCASES = [
  { name: "D.C. v. Heller", year: 2008, vote: '5–4', tiles: [[0, 0]], what: "連邦法（コロンビア特別区）に反して、自宅で拳銃を保有する個人の権利" },
  { name: "McDonald v. Chicago", year: 2010, vote: '5–4', tiles: [[1, 0]], what: "同じ権利が、修正第14条を通じて州や市も拘束する" },
  { name: "NYSRPA v. Bruen", year: 2022, vote: '6–3', tiles: [[0, 1], [1, 1]], what: "この権利は公共の場で銃を携帯することにも及ぶ。銃規制法は国の歴史的伝統に合致していなければならない" },
  { name: "United States v. Rahimi", year: 2024, vote: '8–1', tiles: [], what: "家庭内暴力の接近禁止命令を受けた者から武器を取り上げることを合憲とした：この権利には、歴史が支持する限界がある" },
];
export const gunYear = c => { const u = frac(c, GUN.run); return GUN.y0 + (GUN.y1 - GUN.y0) * ramp(0.04, 0.8, u); };
export const gunCase = y => GUNCASES.filter(k => k.year <= y).at(-1);

// ---------- 3.6 the balance: individual liberty against public order and safety ----------
export const BAL = [
  { name: "Schenck v. United States", year: 1919, side: -1, t: "戦時中の徴兵反対のビラ", w: 'order' },
  { name: "Tinker v. Des Moines", year: 1969, side: 1, t: "学校での黒い腕章", w: 'liberty' },
  { name: "New York Times v. United States", year: 1971, side: 1, t: "ペンタゴン・ペーパーズの公表", w: 'liberty' },
  { name: "Texas v. Johnson", year: 1989, side: 1, t: "抗議として国旗を燃やすこと", w: 'liberty' },
  { name: "Morse v. Frederick", year: 2007, side: -1, t: "学校行事での「BONG HiTS 4 JESUS」の横断幕", w: 'order' },
  { name: "United States v. Rahimi", year: 2024, side: -1, t: "家庭内暴力の接近禁止命令を受けた者の銃", w: 'order' },
];
export const BALS = { each: 3.2 };
BALS.run = BALS.each * BAL.length;
export const balAt = c => { const t = frac(c, BALS.run) * BAL.length, k = Math.floor(t), u = t - k; return { k, drop: ramp(0.02, 0.3, u), tilt: BAL[k].side * ramp(0.25, 0.5, u) * (1 - ramp(0.85, 1, u)), fade: 1 - ramp(0.85, 0.97, u) }; };

// ---------- 3.7 selective incorporation: each right made binding on the states by its case ----------
export const FOURTEENTH = 1868;
export const INC = [
  ['V', "収用に対する正当な補償", "Chicago, B. & Q. R.R. v. Chicago", 1897],
  ['I', 'speech', "Gitlow v. New York", 1925],
  ['I', 'press', "Near v. Minnesota", 1931],
  ['I', 'assembly', "De Jonge v. Oregon", 1937],
  ['I', "信教の自由な行使", "Cantwell v. Connecticut", 1940],
  ['I', 'establishment', "Everson v. Board of Education", 1947],
  ['IV', "証拠排除法則", "Mapp v. Ohio", 1961],
  ['VIII', "残虐で異常な刑罰", "Robinson v. California", 1962],
  ['VI', 'counsel', "Gideon v. Wainwright", 1963],
  ['V', 'self-incrimination', "Malloy v. Hogan", 1964],
  ['VI', "刑事裁判での陪審", "Duncan v. Louisiana", 1968],
  ['V', "二重の危険", "Benton v. Maryland", 1969],
  ['II', "武器の保有と携帯", "McDonald v. Chicago", 2010],
  ['VIII', "過大な罰金", "Timbs v. Indiana", 2019],
].map(([am, right, kase, year]) => ({ am, right, kase, year }));
export const NOT_INC = [['III', "兵士の宿営", "判例なし"], ['V', "大陪審による起訴", "Hurtado, 1884"], ['VII', "民事陪審", "Bombolis, 1916"]].map(([am, right, why]) => ({ am, right, why }));
export const INCR = { y0: 1860, y1: 2030, run: 20 };
export const incYear = c => { const u = frac(c, INCR.run); return INCR.y0 + (2026 - INCR.y0) * ramp(0.03, 0.8, u); };
export const incCount = y => INC.filter(r => r.year <= y).length;
export const incLast = y => INC.filter(r => r.year <= y).at(-1);

// ---------- 3.8 the accused, stage by stage ----------
export const STAGES = [
  { am: 'IV', at: 'search', what: "令状も相当な理由もなく押収された証拠は排除される", kase: "Mapp v. Ohio, 1961" },
  { am: 'V', at: 'questioning', what: "身柄拘束下での尋問の前に：黙秘する権利と弁護士を呼ぶ権利", kase: "Miranda v. Arizona, 1966" },
  { am: 'VI', at: 'trial', what: "弁護士。被告人に費用が払えない場合は国が負担する", kase: "Gideon v. Wainwright, 1963" },
  { am: 'VIII', at: 'sentence', what: "残虐で異常な刑罰の禁止、過大な罰金の禁止", kase: "Timbs v. Indiana, 2019" },
];
export const ACC = { run: 16 };
// where the accused is along the path (0 → 4 stations) and the stage reached
// how far along the four stations (0 → 4); the last tenth of the run fades back to the start
export const accAt = c => { const u = frac(c, ACC.run); return { s: Math.min(u / 0.88, 1) * 4, fade: ramp(0.9, 0.99, u) }; };
export const accStage = s => Math.min(Math.floor(s), 3);

// ---------- 3.9 privacy ----------
export const PRIV = [
  { name: "Griswold v. Connecticut", year: 1965, t: "プライバシーの権利：夫婦は避妊具を使用してよい" },
  { name: "Roe v. Wade", year: 1973, vote: '7–2', t: "修正第14条の適正手続条項に基づくプライバシーの権利は中絶に及ぶ。三期区分の枠組み" },
  { name: "Planned Parenthood v. Casey", year: 1992, t: "Roe の核心は維持され、三期区分は「過度の負担」基準に置き換えられた" },
  { name: "Dobbs v. Jackson Women’s Health Organization", year: 2022, vote: "6–3（判例変更は 5–4）", t: "Roe と Casey は覆された：憲法は中絶の権利を認めていない。この問題は人民とその選出された代表者に戻される" },
];
export const PRV = { y0: 1960, y1: 2030, run: 16 };
export const privYear = c => { const u = frac(c, PRV.run); return PRV.y0 + (2026 - PRV.y0) * ramp(0.03, 0.82, u); };

// ---------- 3.10 Brown: one wall comes down ----------
export const BROWN = { plessy: 1896, year: 1954, vote: '9–0', ii: 1955, run: 16, rows: 4, cols: 3 };
// u: 0–.25 separate; .25–.45 the wall sinks; .45–.8 desks rearranged into one room; then the loop fades back
export const brownAt = c => { const u = frac(c, BROWN.run); return { u, wall: ramp(0.22, 0.42, u), mix: ramp(0.42, 0.78, u), fade: ramp(0.9, 0.99, u), year: u < 0.22 ? BROWN.plessy : BROWN.year }; };

// ---------- 3.10–3.11 movement → law → court ----------
export const CHAIN = [
  { move: "バーミングハム運動、1963年", law: "公民権法、1964年", court: "合憲：Heart of Atlanta Motel v. United States、1964年", short: "合憲とされた、1964年" },
  { move: "セルマ～モンゴメリー行進、1965年", law: "投票権法、1965年", court: "合憲：South Carolina v. Katzenbach、1966年。適用対象の算定式は違憲：Shelby County v. Holder、2013年", short: "1966年に合憲、2013年に適用対象の算定式は違憲" },
  { move: "女性運動", law: "タイトルIX、1972年", court: "裁判所と連邦機関を通じて執行される", short: "裁判で執行された" },
];
export const CH = { each: 5 };
CH.run = CH.each * CHAIN.length;
export const chainAt = c => { const t = frac(c, CH.run) * CHAIN.length, k = Math.floor(t), u = t - k; return { k, u, a: ramp(0.05, 0.4, u), b: ramp(0.45, 0.8, u), fade: 1 - ramp(0.88, 0.98, u) }; };

// ---------- 3.12 from emancipation to equal protection ----------
export const LONG = [   // L: the label's level on the board; r: label to the left of its pin, so no pin crosses a label
  { year: 1791, t: "権利章典", L: 0 },
  { year: 1863, t: "奴隷解放宣言", red: true, L: 1, r: true },
  { year: 1865, t: "修正第13条", red: true, L: 2, r: true },
  { year: 1868, t: "修正第14条", L: 3 },
  { year: 1870, t: "修正第15条", L: 2 },
  { year: 1896, t: "Plessy v. Ferguson", grey: true, L: 0 },
  { year: 1920, t: "修正第19条", L: 1 },
  { year: 1954, t: "Brown v. Board", L: 0, r: true },
  { year: 1964, t: "公民権法", L: 2, r: true },
  { year: 1965, t: "投票権法", L: 3, r: true },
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
export const seatEra = y => y < SEATS.bakke ? "割当枠：16議席を確保" : y < SEATS.sffa ? "人種は多くの要素のうちの一つ（Bakke、Grutter）" : "人種を考慮した入学選考の終了（SFFA）";
