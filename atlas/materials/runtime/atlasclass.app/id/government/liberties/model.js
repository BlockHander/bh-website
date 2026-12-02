// Civil liberties and civil rights: every date, case and number the pages quote and the figure draws. Each scene
// reads one clock (seconds) and loops on its own run; with reduced motion each holds its own still moment (STILL).
// The cases and dates are real (verified); the district grid of 3.12 is a hypothetical state, and says so.

export const frac = (c, run) => ((c % run) + run) % run / run;
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ramp = (a, b, u) => smooth((u - a) / (b - a));
export const STILL = { bill: 1.3, relig: 5.6, gate: 5, tests: 10.5, press: 8, guns: 12.5, balance: 2.4, incorp: 13.5, accused: 8.8, privacy: 12, brown: 9, chain: 3.6, long: 13.6, districts: 6, seats: 7 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;

// ---------- 3.1 the Bill of Rights: ten amendments, ratified December 15, 1791 ----------
export const RATIFIED = "15 Desember 1791";
export const AMEND = [
  ['I', "Agama, berbicara, pers, berkumpul, petisi", "Kongres tidak boleh menetapkan suatu agama atau melarang pelaksanaannya secara bebas, dan tidak boleh membatasi kebebasan berbicara atau kebebasan pers, hak untuk berkumpul secara damai, maupun hak untuk mengajukan petisi kepada pemerintah."],
  ['II', "Memiliki dan membawa senjata", "Hak individu untuk memiliki dan membawa senjata (Heller, 2008), yang mengikat negara bagian (McDonald, 2010)."],
  ['III', "Larangan menempatkan tentara di rumah warga", "Tidak ada tentara yang boleh ditempatkan di rumah warga pada masa damai tanpa persetujuan pemilik. Tidak pernah diinkorporasi: belum pernah ada kasus di Mahkamah Agung."],
  ['IV', "Penggeledahan dan penyitaan", "Tidak boleh ada penggeledahan dan penyitaan yang tidak wajar; surat perintah harus didasarkan pada dugaan kuat (probable cause). Bukti yang disita secara ilegal tidak dapat dipakai (Mapp, 1961)."],
  ['V', "Juri agung, larangan penuntutan ganda, hak untuk tidak memberatkan diri sendiri, proses hukum yang semestinya, pengambilalihan properti", "Tak seorang pun boleh diadili dua kali untuk pelanggaran yang sama, dipaksa menjadi saksi yang memberatkan dirinya sendiri, atau dirampas nyawa, kebebasan, atau hartanya tanpa proses hukum yang semestinya."],
  ['VI', "Pengadilan publik yang cepat, juri, penasihat hukum", "Dalam perkara pidana: pengadilan yang cepat dan terbuka oleh juri yang tidak berpihak, hak untuk berhadapan dengan saksi, dan bantuan penasihat hukum (Gideon, 1963)."],
  ['VII', "Juri dalam perkara perdata", "Pengadilan juri dalam gugatan perdata federal dengan nilai lebih dari dua puluh dolar. Tidak pernah diinkorporasi."],
  ['VIII', "Tidak ada jaminan atau denda yang berlebihan, tidak ada hukuman yang kejam dan tidak biasa", "Jaminan dan denda yang berlebihan, serta hukuman yang kejam dan tidak biasa, dilarang. Klausul denda mengikat negara bagian sejak Timbs (2019)."],
  ['IX', "Hak-hak yang dipegang rakyat", "Penyebutan beberapa hak tidak berarti menolak hak lain yang dimiliki rakyat."],
  ['X', "Kekuasaan yang diserahkan kepada negara bagian atau rakyat", "Kekuasaan yang tidak didelegasikan kepada Amerika Serikat dan tidak dilarang bagi negara bagian menjadi milik negara bagian atau rakyat."],
];
// one government action every BILL.each seconds, each stopped by the next amendment in turn
export const BILL = { each: 2.4 };
BILL.run = BILL.each * AMEND.length;
export const billAt = c => { const t = frac(c, BILL.run) * AMEND.length, k = Math.floor(t), u = t - k; return { k, push: ramp(0, 0.4, u) * (1 - ramp(0.78, 1, u)), hit: ramp(0.32, 0.42, u) * (1 - ramp(0.72, 0.8, u)) }; };

// ---------- 3.2 religion: the lane between the two clauses ----------
// x: −1 the Establishment wall (government sponsoring religion), +1 the Free Exercise wall (government burdening it).
// A case at ±1 is a government action that crossed the wall and was struck down.
export const RELIG = [
  { name: "Everson v. Board of Education", short: "Everson", year: 1947, x: -0.45, row: 0, act: "New Jersey mengganti ongkos bus orang tua, termasuk untuk murid sekolah gereja", out: "dibenarkan: manfaat umum, seperti perlindungan polisi dan pemadam kebakaran" },
  { name: "Engel v. Vitale", short: "Engel", year: 1962, x: -1, row: 1, act: "Dewan Regents New York menulis doa untuk dibacakan setiap hari di kelas sekolah negeri", out: "dibatalkan, 6–1: doa yang ditulis pemerintah merupakan penetapan agama" },
  { name: "Lemon v. Kurtzman", short: "Lemon", year: 1971, x: -1, row: 2, act: "negara bagian membayar sebagian gaji guru sekolah gereja", out: "dibatalkan: keterlibatan yang berlebihan (uji Lemon)" },
  { name: "Wisconsin v. Yoder", short: "Yoder", year: 1972, x: 1, row: 0, act: "Wisconsin mewajibkan anak-anak Amish bersekolah sampai lewat kelas delapan", out: "dibatalkan sebagaimana diterapkan, 7–0 (Douglas berbeda pendapat sebagian): aturan itu membebani cara hidup Amish" },
  { name: "Employment Division v. Smith", short: "Smith", year: 1990, x: 0.45, row: 1, act: "Oregon menolak tunjangan pengangguran bagi dua pria yang dipecat karena memakai peyote untuk keperluan agama", out: "dibenarkan, 6–3: hukum netral yang berlaku bagi semua orang" },
  { name: "Kennedy v. Bremerton", short: "Kennedy", year: 2022, x: 1, row: 2, act: "sebuah distrik sekolah menindak seorang pelatih karena berdoa sendirian di tengah lapangan setelah pertandingan", out: "dibatalkan, 6–3: Lemon dikesampingkan demi sejarah dan tradisi" },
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
  { r: 0.45, a: 30, t: "mendesak massa untuk menyerang sebuah gedung, saat ini" },
  { r: 1.75, a: 200, t: "mengajarkan bahwa kekerasan suatu hari mungkin dapat dibenarkan" },
  { r: 2.35, a: 320, t: "pidato pemimpin Klan dalam sebuah rapat umum (Brandenburg)" },
  { r: 2.8, a: 110, t: "selebaran yang mendesak perlawanan terhadap wajib militer (Schenck)" },
];
export const testName = y => y < (TESTS.y0 + TESTS.y1) / 2 ? "bahaya yang nyata dan sedang terjadi" : "tindakan melanggar hukum yang akan segera terjadi";

// ---------- 3.4 the Pentagon Papers: a prior restraint, lifted ----------
export const PRESS = { run: 16, down: 0.28, up: 0.64, n: 12, vote: '6–3', dates: ["13 Juni 1971", "15 Juni 1971", "30 Juni 1971"] };
export const pressGate = c => { const u = frac(c, PRESS.run); return ramp(PRESS.down, PRESS.down + 0.06, u) * (1 - ramp(PRESS.up, PRESS.up + 0.06, u)); };
export const pressPhase = c => { const u = frac(c, PRESS.run); return u < PRESS.down ? 0 : u < PRESS.up + 0.03 ? 1 : 2; };

// ---------- 3.5 the Second Amendment, case by case ----------
export const GUN = { y0: 2006, y1: 2026, run: 16 };
export const GUNCASES = [
  { name: "D.C. v. Heller", year: 2008, vote: '5–4', tiles: [[0, 0]], what: "hak individu untuk menyimpan pistol di rumah, terhadap hukum federal (District of Columbia)" },
  { name: "McDonald v. Chicago", year: 2010, vote: '5–4', tiles: [[1, 0]], what: "hak yang sama mengikat negara bagian dan kota, melalui Amendemen Keempat Belas" },
  { name: "NYSRPA v. Bruen", year: 2022, vote: '6–3', tiles: [[0, 1], [1, 1]], what: "hak itu mencakup membawa senjata di tempat umum; undang-undang senjata harus sesuai dengan tradisi sejarah bangsa" },
  { name: "United States v. Rahimi", year: 2024, vote: '8–1', tiles: [], what: "membenarkan pelucutan senjata orang yang berada di bawah perintah penahanan kekerasan dalam rumah tangga: hak itu memiliki batas yang didukung sejarah" },
];
export const gunYear = c => { const u = frac(c, GUN.run); return GUN.y0 + (GUN.y1 - GUN.y0) * ramp(0.04, 0.8, u); };
export const gunCase = y => GUNCASES.filter(k => k.year <= y).at(-1);

// ---------- 3.6 the balance: individual liberty against public order and safety ----------
export const BAL = [
  { name: "Schenck v. United States", year: 1919, side: -1, t: "selebaran menentang wajib militer pada masa perang", w: 'order' },
  { name: "Tinker v. Des Moines", year: 1969, side: 1, t: "ban lengan hitam di sekolah", w: 'liberty' },
  { name: "New York Times v. United States", year: 1971, side: 1, t: "menerbitkan Pentagon Papers", w: 'liberty' },
  { name: "Texas v. Johnson", year: 1989, side: 1, t: "membakar bendera sebagai protes", w: 'liberty' },
  { name: "Morse v. Frederick", year: 2007, side: -1, t: "spanduk “BONG HiTS 4 JESUS” pada acara sekolah", w: 'order' },
  { name: "United States v. Rahimi", year: 2024, side: -1, t: "senjata api, di bawah perintah penahanan kekerasan dalam rumah tangga", w: 'order' },
];
export const BALS = { each: 3.2 };
BALS.run = BALS.each * BAL.length;
export const balAt = c => { const t = frac(c, BALS.run) * BAL.length, k = Math.floor(t), u = t - k; return { k, drop: ramp(0.02, 0.3, u), tilt: BAL[k].side * ramp(0.25, 0.5, u) * (1 - ramp(0.85, 1, u)), fade: 1 - ramp(0.85, 0.97, u) }; };

// ---------- 3.7 selective incorporation: each right made binding on the states by its case ----------
export const FOURTEENTH = 1868;
export const INC = [
  ['V', "ganti rugi yang adil atas pengambilalihan", "Chicago, B. & Q. R.R. v. Chicago", 1897],
  ['I', 'speech', "Gitlow v. New York", 1925],
  ['I', 'press', "Near v. Minnesota", 1931],
  ['I', 'assembly', "De Jonge v. Oregon", 1937],
  ['I', "kebebasan menjalankan agama", "Cantwell v. Connecticut", 1940],
  ['I', 'establishment', "Everson v. Board of Education", 1947],
  ['IV', "aturan pengecualian", "Mapp v. Ohio", 1961],
  ['VIII', "hukuman yang kejam dan tidak biasa", "Robinson v. California", 1962],
  ['VI', 'counsel', "Gideon v. Wainwright", 1963],
  ['V', 'self-incrimination', "Malloy v. Hogan", 1964],
  ['VI', "juri dalam peradilan pidana", "Duncan v. Louisiana", 1968],
  ['V', "double jeopardy (larangan diadili dua kali)", "Benton v. Maryland", 1969],
  ['II', "memiliki dan membawa senjata", "McDonald v. Chicago", 2010],
  ['VIII', "denda yang berlebihan", "Timbs v. Indiana", 2019],
].map(([am, right, kase, year]) => ({ am, right, kase, year }));
export const NOT_INC = [['III', "penempatan tentara di rumah warga", "tidak ada kasus"], ['V', "dakwaan juri besar", "Hurtado, 1884"], ['VII', "juri perdata", "Bombolis, 1916"]].map(([am, right, why]) => ({ am, right, why }));
export const INCR = { y0: 1860, y1: 2030, run: 20 };
export const incYear = c => { const u = frac(c, INCR.run); return INCR.y0 + (2026 - INCR.y0) * ramp(0.03, 0.8, u); };
export const incCount = y => INC.filter(r => r.year <= y).length;
export const incLast = y => INC.filter(r => r.year <= y).at(-1);

// ---------- 3.8 the accused, stage by stage ----------
export const STAGES = [
  { am: 'IV', at: 'search', what: "bukti yang disita tanpa surat perintah atau dugaan kuat tidak dapat dipakai", kase: "Mapp v. Ohio, 1961" },
  { am: 'V', at: 'questioning', what: "sebelum diinterogasi dalam tahanan: hak untuk tetap diam dan hak atas pengacara", kase: "Miranda v. Arizona, 1966" },
  { am: 'VI', at: 'trial', what: "seorang pengacara, dibayar negara jika terdakwa tidak mampu", kase: "Gideon v. Wainwright, 1963" },
  { am: 'VIII', at: 'sentence', what: "tidak ada hukuman yang kejam dan tidak biasa, tidak ada denda yang berlebihan", kase: "Timbs v. Indiana, 2019" },
];
export const ACC = { run: 16 };
// where the accused is along the path (0 → 4 stations) and the stage reached
// how far along the four stations (0 → 4); the last tenth of the run fades back to the start
export const accAt = c => { const u = frac(c, ACC.run); return { s: Math.min(u / 0.88, 1) * 4, fade: ramp(0.9, 0.99, u) }; };
export const accStage = s => Math.min(Math.floor(s), 3);

// ---------- 3.9 privacy ----------
export const PRIV = [
  { name: "Griswold v. Connecticut", year: 1965, t: "hak privasi: pasangan suami istri boleh menggunakan alat kontrasepsi" },
  { name: "Roe v. Wade", year: 1973, vote: '7–2', t: "privasi, di bawah Klausul Proses Hukum yang Semestinya dalam Amendemen Keempat Belas, mencakup aborsi; kerangka trimester" },
  { name: "Planned Parenthood v. Casey", year: 1992, t: "inti Roe dipertahankan; trimester diganti dengan standar beban yang tidak semestinya (undue burden)" },
  { name: "Dobbs v. Jackson Women’s Health Organization", year: 2022, vote: "6–3 (5–4 untuk membatalkan)", t: "Roe dan Casey dibatalkan: Konstitusi tidak memberikan hak atas aborsi; persoalan ini kembali kepada rakyat dan wakil-wakil terpilih mereka" },
];
export const PRV = { y0: 1960, y1: 2030, run: 16 };
export const privYear = c => { const u = frac(c, PRV.run); return PRV.y0 + (2026 - PRV.y0) * ramp(0.03, 0.82, u); };

// ---------- 3.10 Brown: one wall comes down ----------
export const BROWN = { plessy: 1896, year: 1954, vote: '9–0', ii: 1955, run: 16, rows: 4, cols: 3 };
// u: 0–.25 separate; .25–.45 the wall sinks; .45–.8 desks rearranged into one room; then the loop fades back
export const brownAt = c => { const u = frac(c, BROWN.run); return { u, wall: ramp(0.22, 0.42, u), mix: ramp(0.42, 0.78, u), fade: ramp(0.9, 0.99, u), year: u < 0.22 ? BROWN.plessy : BROWN.year }; };

// ---------- 3.10–3.11 movement → law → court ----------
export const CHAIN = [
  { move: "Kampanye Birmingham, 1963", law: "Civil Rights Act, 1964", court: "dibenarkan: Heart of Atlanta Motel v. United States, 1964", short: "dikuatkan, 1964" },
  { move: "Pawai Selma ke Montgomery, 1965", law: "Voting Rights Act, 1965", court: "dibenarkan: South Carolina v. Katzenbach, 1966; rumus cakupannya dibatalkan: Shelby County v. Holder, 2013", short: "dikuatkan, 1966; formula dibatalkan, 2013" },
  { move: "gerakan perempuan", law: "Title IX, 1972", court: "ditegakkan melalui pengadilan dan lembaga federal", short: "ditegakkan di pengadilan" },
];
export const CH = { each: 5 };
CH.run = CH.each * CHAIN.length;
export const chainAt = c => { const t = frac(c, CH.run) * CHAIN.length, k = Math.floor(t), u = t - k; return { k, u, a: ramp(0.05, 0.4, u), b: ramp(0.45, 0.8, u), fade: 1 - ramp(0.88, 0.98, u) }; };

// ---------- 3.12 from emancipation to equal protection ----------
export const LONG = [   // L: the label's level on the board; r: label to the left of its pin, so no pin crosses a label
  { year: 1791, t: "Bill of Rights", L: 0 },
  { year: 1863, t: "Emancipation Proclamation", red: true, L: 1, r: true },
  { year: 1865, t: "Amendemen ke-13", red: true, L: 2, r: true },
  { year: 1868, t: "Amendemen ke-14", L: 3 },
  { year: 1870, t: "Amendemen ke-15", L: 2 },
  { year: 1896, t: "Plessy v. Ferguson", grey: true, L: 0 },
  { year: 1920, t: "Amandemen ke-19", L: 1 },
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
export const seatEra = y => y < SEATS.bakke ? "kuota: 16 kursi disisihkan" : y < SEATS.sffa ? "ras sebagai salah satu faktor di antara banyak faktor (Bakke, Grutter)" : "penerimaan yang mempertimbangkan ras dihentikan (SFFA)";
