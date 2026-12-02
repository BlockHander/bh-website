// Civil liberties and civil rights: every date, case and number the pages quote and the figure draws. Each scene
// reads one clock (seconds) and loops on its own run; with reduced motion each holds its own still moment (STILL).
// The cases and dates are real (verified); the district grid of 3.12 is a hypothetical state, and says so.

export const frac = (c, run) => ((c % run) + run) % run / run;
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ramp = (a, b, u) => smooth((u - a) / (b - a));
export const STILL = { bill: 1.3, relig: 5.6, gate: 5, tests: 10.5, press: 8, guns: 12.5, balance: 2.4, incorp: 13.5, accused: 8.8, privacy: 12, brown: 9, chain: 3.6, long: 13.6, districts: 6, seats: 7 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;

// ---------- 3.1 the Bill of Rights: ten amendments, ratified December 15, 1791 ----------
export const RATIFIED = "15 Disember 1791";
export const AMEND = [
  ['I', "Agama, ucapan, akhbar, perhimpunan, petisyen", "Kongres tidak boleh menubuhkan agama atau melarang amalannya secara bebas, dan tidak boleh menyekat kebebasan bersuara atau akhbar, hak berhimpun secara aman, atau hak mengemukakan petisyen kepada kerajaan."],
  ['II', "Memiliki dan membawa senjata", "Hak individu untuk memiliki dan membawa senjata (Heller, 2008), yang mengikat negeri-negeri (McDonald, 2010)."],
  ['III', "Tiada penempatan tentera di rumah", "Tiada askar boleh ditempatkan di dalam rumah pada masa aman tanpa persetujuan pemilik. Tidak pernah diperbadankan: tiada kes Mahkamah Agung timbul."],
  ['IV', "Pemeriksaan dan rampasan", "Tiada pemeriksaan dan rampasan yang tidak munasabah; waran memerlukan sebab yang munasabah. Bukti yang dirampas secara haram dikecualikan (Mapp, 1961)."],
  ['V', "Juri besar, bahaya berganda, mengaitkan diri sendiri, proses wajar, pengambilan harta", "Tiada sesiapa boleh dibicarakan dua kali bagi kesalahan yang sama, dipaksa menjadi saksi terhadap dirinya sendiri, atau dilucutkan nyawa, kebebasan atau harta tanpa proses undang-undang yang wajar."],
  ['VI', "Perbicaraan awam yang segera, juri, peguam", "Dalam kes jenayah: perbicaraan yang pantas dan terbuka oleh juri yang tidak berat sebelah, hak menghadapi saksi, dan bantuan peguam (Gideon, 1963)."],
  ['VII', "Juri dalam guaman sivil", "Perbicaraan juri dalam guaman sivil persekutuan melebihi dua puluh dolar. Tidak pernah diperbadankan."],
  ['VIII', "Tiada jaminan atau denda yang keterlaluan, tiada hukuman yang kejam dan luar biasa", "Jaminan dan denda yang keterlaluan, serta hukuman yang kejam dan luar biasa, adalah dilarang. Fasal denda mengikat negeri sejak Timbs (2019)."],
  ['IX', "Hak yang dikekalkan oleh rakyat", "Penyenaraian beberapa hak tidak menafikan hak lain yang dimiliki rakyat."],
  ['X', "Kuasa yang diperuntukkan kepada negeri atau rakyat", "Kuasa yang tidak diserahkan kepada Amerika Syarikat, dan tidak dilarang kepada negeri, diperuntukkan kepada negeri atau rakyat."],
];
// one government action every BILL.each seconds, each stopped by the next amendment in turn
export const BILL = { each: 2.4 };
BILL.run = BILL.each * AMEND.length;
export const billAt = c => { const t = frac(c, BILL.run) * AMEND.length, k = Math.floor(t), u = t - k; return { k, push: ramp(0, 0.4, u) * (1 - ramp(0.78, 1, u)), hit: ramp(0.32, 0.42, u) * (1 - ramp(0.72, 0.8, u)) }; };

// ---------- 3.2 religion: the lane between the two clauses ----------
// x: −1 the Establishment wall (government sponsoring religion), +1 the Free Exercise wall (government burdening it).
// A case at ±1 is a government action that crossed the wall and was struck down.
export const RELIG = [
  { name: "Everson v. Board of Education", short: "Everson", year: 1947, x: -0.45, row: 0, act: "New Jersey membayar balik tambang bas ibu bapa, termasuk murid sekolah gereja", out: "dikekalkan: manfaat am, seperti perlindungan polis dan bomba" },
  { name: "Engel v. Vitale", short: "Engel", year: 1962, x: -1, row: 1, act: "Regents New York menulis doa untuk dibaca setiap hari oleh kelas sekolah awam", out: "dibatalkan, 6–1: doa yang ditulis kerajaan ialah penubuhan agama" },
  { name: "Lemon v. Kurtzman", short: "Lemon", year: 1971, x: -1, row: 2, act: "negeri membayar sebahagian gaji guru sekolah gereja", out: "dibatalkan: keterlibatan berlebihan (ujian Lemon)" },
  { name: "Wisconsin v. Yoder", short: "Yoder", year: 1972, x: 1, row: 0, act: "Wisconsin mewajibkan kanak-kanak Amish bersekolah melepasi gred lapan", out: "dibatalkan seperti yang dikenakan, 7–0 (Douglas membantah sebahagian): ia membebankan cara hidup Amish" },
  { name: "Employment Division v. Smith", short: "Smith", year: 1990, x: 0.45, row: 1, act: "Oregon menafikan faedah pengangguran kepada dua lelaki yang dipecat kerana menggunakan peyote untuk tujuan agama", out: "dikekalkan, 6–3: undang-undang neutral yang terpakai kepada semua orang" },
  { name: "Kennedy v. Bremerton", short: "Kennedy", year: 2022, x: 1, row: 2, act: "sebuah daerah sekolah mendisiplinkan seorang jurulatih kerana berdoa seorang diri di tengah padang selepas perlawanan", out: "dibatalkan, 6–3: Lemon diketepikan demi sejarah dan tradisi" },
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
  { r: 0.45, a: 30, t: "menggesa orang ramai menyerang sebuah bangunan, sekarang juga" },
  { r: 1.75, a: 200, t: "mengajar bahawa keganasan mungkin suatu hari nanti wajar" },
  { r: 2.35, a: 320, t: "ucapan perhimpunan seorang pemimpin Klan (Brandenburg)" },
  { r: 2.8, a: 110, t: "risalah yang menggesa penentangan terhadap kerahan tenaga tentera (Schenck)" },
];
export const testName = y => y < (TESTS.y0 + TESTS.y1) / 2 ? "bahaya jelas dan nyata" : "tindakan melanggar undang-undang yang akan berlaku";

// ---------- 3.4 the Pentagon Papers: a prior restraint, lifted ----------
export const PRESS = { run: 16, down: 0.28, up: 0.64, n: 12, vote: '6–3', dates: ["13 Jun 1971", "15 Jun 1971", "30 Jun 1971"] };
export const pressGate = c => { const u = frac(c, PRESS.run); return ramp(PRESS.down, PRESS.down + 0.06, u) * (1 - ramp(PRESS.up, PRESS.up + 0.06, u)); };
export const pressPhase = c => { const u = frac(c, PRESS.run); return u < PRESS.down ? 0 : u < PRESS.up + 0.03 ? 1 : 2; };

// ---------- 3.5 the Second Amendment, case by case ----------
export const GUN = { y0: 2006, y1: 2026, run: 16 };
export const GUNCASES = [
  { name: "D.C. v. Heller", year: 2008, vote: '5–4', tiles: [[0, 0]], what: "hak individu untuk menyimpan pistol di rumah, bertentangan dengan undang-undang persekutuan (District of Columbia)" },
  { name: "McDonald v. Chicago", year: 2010, vote: '5–4', tiles: [[1, 0]], what: "hak yang sama mengikat negeri dan bandar, melalui Pindaan Keempat Belas" },
  { name: "NYSRPA v. Bruen", year: 2022, vote: '6–3', tiles: [[0, 1], [1, 1]], what: "hak itu meliputi membawa senjata api di khalayak ramai; undang-undang senjata api mesti selaras dengan tradisi sejarah negara" },
  { name: "United States v. Rahimi", year: 2024, vote: '8–1', tiles: [], what: "mengekalkan pelucutan senjata seseorang di bawah perintah sekatan keganasan rumah tangga: hak itu mempunyai had yang disokong oleh sejarah" },
];
export const gunYear = c => { const u = frac(c, GUN.run); return GUN.y0 + (GUN.y1 - GUN.y0) * ramp(0.04, 0.8, u); };
export const gunCase = y => GUNCASES.filter(k => k.year <= y).at(-1);

// ---------- 3.6 the balance: individual liberty against public order and safety ----------
export const BAL = [
  { name: "Schenck v. United States", year: 1919, side: -1, t: "risalah menentang kerahan tenaga semasa perang", w: 'order' },
  { name: "Tinker v. Des Moines", year: 1969, side: 1, t: "lilitan lengan hitam di sekolah", w: 'liberty' },
  { name: "New York Times v. United States", year: 1971, side: 1, t: "menerbitkan Pentagon Papers", w: 'liberty' },
  { name: "Texas v. Johnson", year: 1989, side: 1, t: "membakar bendera sebagai bantahan", w: 'liberty' },
  { name: "Morse v. Frederick", year: 2007, side: -1, t: "sepanduk “BONG HiTS 4 JESUS” di acara sekolah", w: 'order' },
  { name: "United States v. Rahimi", year: 2024, side: -1, t: "senjata api, di bawah perintah sekatan keganasan rumah tangga", w: 'order' },
];
export const BALS = { each: 3.2 };
BALS.run = BALS.each * BAL.length;
export const balAt = c => { const t = frac(c, BALS.run) * BAL.length, k = Math.floor(t), u = t - k; return { k, drop: ramp(0.02, 0.3, u), tilt: BAL[k].side * ramp(0.25, 0.5, u) * (1 - ramp(0.85, 1, u)), fade: 1 - ramp(0.85, 0.97, u) }; };

// ---------- 3.7 selective incorporation: each right made binding on the states by its case ----------
export const FOURTEENTH = 1868;
export const INC = [
  ['V', "pampasan yang adil untuk pengambilan harta", "Chicago, B. & Q. R.R. v. Chicago", 1897],
  ['I', 'speech', "Gitlow v. New York", 1925],
  ['I', 'press', "Near v. Minnesota", 1931],
  ['I', 'assembly', "De Jonge v. Oregon", 1937],
  ['I', "kebebasan beragama", "Cantwell v. Connecticut", 1940],
  ['I', 'establishment', "Everson v. Board of Education", 1947],
  ['IV', "peraturan pengecualian", "Mapp v. Ohio", 1961],
  ['VIII', "hukuman yang kejam dan luar biasa", "Robinson v. California", 1962],
  ['VI', 'counsel', "Gideon v. Wainwright", 1963],
  ['V', 'self-incrimination', "Malloy v. Hogan", 1964],
  ['VI', "juri dalam perbicaraan jenayah", "Duncan v. Louisiana", 1968],
  ['V', "bahaya berganda", "Benton v. Maryland", 1969],
  ['II', "memiliki dan membawa senjata", "McDonald v. Chicago", 2010],
  ['VIII', "denda yang keterlaluan", "Timbs v. Indiana", 2019],
].map(([am, right, kase, year]) => ({ am, right, kase, year }));
export const NOT_INC = [['III', "penempatan tentera di rumah", "tiada kes"], ['V', "dakwaan juri besar", "Hurtado, 1884"], ['VII', "juri sivil", "Bombolis, 1916"]].map(([am, right, why]) => ({ am, right, why }));
export const INCR = { y0: 1860, y1: 2030, run: 20 };
export const incYear = c => { const u = frac(c, INCR.run); return INCR.y0 + (2026 - INCR.y0) * ramp(0.03, 0.8, u); };
export const incCount = y => INC.filter(r => r.year <= y).length;
export const incLast = y => INC.filter(r => r.year <= y).at(-1);

// ---------- 3.8 the accused, stage by stage ----------
export const STAGES = [
  { am: 'IV', at: 'search', what: "bukti yang dirampas tanpa waran atau sebab munasabah dikecualikan", kase: "Mapp v. Ohio, 1961" },
  { am: 'V', at: 'questioning', what: "sebelum soal siasat dalam tahanan: hak untuk berdiam diri dan mendapatkan peguam", kase: "Miranda v. Arizona, 1966" },
  { am: 'VI', at: 'trial', what: "seorang peguam, dibayar oleh negeri jika tertuduh tidak mampu", kase: "Gideon v. Wainwright, 1963" },
  { am: 'VIII', at: 'sentence', what: "tiada hukuman kejam dan luar biasa, tiada denda berlebihan", kase: "Timbs v. Indiana, 2019" },
];
export const ACC = { run: 16 };
// where the accused is along the path (0 → 4 stations) and the stage reached
// how far along the four stations (0 → 4); the last tenth of the run fades back to the start
export const accAt = c => { const u = frac(c, ACC.run); return { s: Math.min(u / 0.88, 1) * 4, fade: ramp(0.9, 0.99, u) }; };
export const accStage = s => Math.min(Math.floor(s), 3);

// ---------- 3.9 privacy ----------
export const PRIV = [
  { name: "Griswold v. Connecticut", year: 1965, t: "hak privasi: pasangan suami isteri boleh menggunakan alat perancang keluarga" },
  { name: "Roe v. Wade", year: 1973, vote: '7–2', t: "privasi, di bawah Klausa Proses Wajar Pindaan Keempat Belas, meliputi pengguguran; satu rangka kerja trimester" },
  { name: "Planned Parenthood v. Casey", year: 1992, t: "inti Roe dikekalkan; trimester digantikan dengan piawaian beban yang tidak wajar" },
  { name: "Dobbs v. Jackson Women’s Health Organization", year: 2022, vote: "6–3 (5–4 untuk membatalkan)", t: "Roe dan Casey dibatalkan: Perlembagaan tidak memberikan hak untuk menggugurkan kandungan; isu itu dikembalikan kepada rakyat dan wakil rakyat yang mereka pilih" },
];
export const PRV = { y0: 1960, y1: 2030, run: 16 };
export const privYear = c => { const u = frac(c, PRV.run); return PRV.y0 + (2026 - PRV.y0) * ramp(0.03, 0.82, u); };

// ---------- 3.10 Brown: one wall comes down ----------
export const BROWN = { plessy: 1896, year: 1954, vote: '9–0', ii: 1955, run: 16, rows: 4, cols: 3 };
// u: 0–.25 separate; .25–.45 the wall sinks; .45–.8 desks rearranged into one room; then the loop fades back
export const brownAt = c => { const u = frac(c, BROWN.run); return { u, wall: ramp(0.22, 0.42, u), mix: ramp(0.42, 0.78, u), fade: ramp(0.9, 0.99, u), year: u < 0.22 ? BROWN.plessy : BROWN.year }; };

// ---------- 3.10–3.11 movement → law → court ----------
export const CHAIN = [
  { move: "Kempen Birmingham, 1963", law: "Akta Hak Sivil, 1964", court: "dikekalkan: Heart of Atlanta Motel v. United States, 1964", short: "disahkan, 1964" },
  { move: "Perarakan Selma ke Montgomery, 1965", law: "Akta Hak Mengundi, 1965", court: "dikekalkan: South Carolina v. Katzenbach, 1966; formula liputannya dibatalkan: Shelby County v. Holder, 2013", short: "disahkan, 1966; formula dibatalkan, 2013" },
  { move: "gerakan wanita", law: "Title IX, 1972", court: "dikuatkuasakan melalui mahkamah dan agensi persekutuan", short: "dikuatkuasakan di mahkamah" },
];
export const CH = { each: 5 };
CH.run = CH.each * CHAIN.length;
export const chainAt = c => { const t = frac(c, CH.run) * CHAIN.length, k = Math.floor(t), u = t - k; return { k, u, a: ramp(0.05, 0.4, u), b: ramp(0.45, 0.8, u), fade: 1 - ramp(0.88, 0.98, u) }; };

// ---------- 3.12 from emancipation to equal protection ----------
export const LONG = [   // L: the label's level on the board; r: label to the left of its pin, so no pin crosses a label
  { year: 1791, t: "Rang Undang-Undang Hak", L: 0 },
  { year: 1863, t: "Proklamasi Pembebasan", red: true, L: 1, r: true },
  { year: 1865, t: "Pindaan ke-13", red: true, L: 2, r: true },
  { year: 1868, t: "Pindaan ke-14", L: 3 },
  { year: 1870, t: "Pindaan ke-15", L: 2 },
  { year: 1896, t: "Plessy v. Ferguson", grey: true, L: 0 },
  { year: 1920, t: "Pindaan ke-19", L: 1 },
  { year: 1954, t: "Brown v. Board", L: 0, r: true },
  { year: 1964, t: "Akta Hak Sivil", L: 2, r: true },
  { year: 1965, t: "Akta Hak Mengundi", L: 3, r: true },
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
export const seatEra = y => y < SEATS.bakke ? "kuota: 16 kerusi diketepikan" : y < SEATS.sffa ? "bangsa satu faktor antara banyak faktor (Bakke, Grutter)" : "kemasukan yang mengambil kira kaum ditamatkan (SFFA)";
