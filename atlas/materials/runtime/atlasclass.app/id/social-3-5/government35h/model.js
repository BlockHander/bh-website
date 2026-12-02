// The Constitution and our government: every date, number and rule the pages, figure, readouts and plates use. Pure
// functions of the clock. C3 indicators taught (not shown to students): D2.Civ.1.3-5 (the roles of officials at each
// level), D2.Civ.3.3-5 (the origins of the Constitution), D2.Civ.4.3-5 (how the government is organized), D2.Civ.5.3-5
// (levels of government), D2.Civ.8–10.3-5 (rights and civic virtues). Sources: National Archives (the Constitution and
// the Bill of Rights, their text and dates; the Preamble quoted from its transcription; 39 signers, September 17,
// 1787; the ratification dates); Senate and House historians (100 senators, 435 representatives); the Supreme Court
// (9 justices); the 22nd Amendment (two terms) and the 26th (voting at 18, 1971).
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, u) => { const v = clamp01((u - a) / (b - a)); return v * v * (3 - 2 * v); };

export const RUN = 20;
export const STILL = 9;
export const U = c => frac(c / RUN);

// ---------- 6.1 from the Articles to the Constitution ----------
export const ARTICLES = { written: 1777, inForce: 1781 };
export const CONVENTION = { year: 1787, place: "Philadelphia", delegates: 55, signed: "17 September 1787", signers: 39 };
export const PREAMBLE = "We the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence, promote the general Welfare, and secure the Blessings of Liberty to ourselves and our Posterity, do ordain and establish this Constitution for the United States of America.";
export const NEEDED = 9;   // of 13 states, to put it in force
// the states in the order they ratified, with the date
export const RATIFY = [
  ['DE', "Delaware", "7 Des 1787"], ['PA', "Pennsylvania", "12 Des 1787"], ['NJ', "New Jersey", "18 Des 1787"], ['GA', "Georgia", "2 Jan 1788"],
  ['CT', "Connecticut", "9 Jan 1788"], ['MA', "Massachusetts", "6 Feb 1788"], ['MD', "Maryland", "28 Apr 1788"], ['SC', "South Carolina", "23 Mei 1788"],
  ['NH', "New Hampshire", "21 Jun 1788"], ['VA', "Virginia", "25 Jun 1788"], ['NY', "New York", "26 Jul 1788"], ['NC', "North Carolina", "21 Nov 1789"],
  ['RI', "Rhode Island", "29 Mei 1790"],
];
// how many have ratified at time c (out, hold, back)
export const ratified = c => { const u = U(c), w = u < 0.5 ? smooth(0.04, 0.42, u) : 1 - smooth(0.62, 0.96, u); return Math.floor(w * RATIFY.length + 1e-6); };
export const orderOf = st => RATIFY.findIndex(r => r[0] === (st === 'ME' ? 'MA' : st === 'VT' ? '' : st));

// ---------- 6.2 the three branches ----------
export const BRANCHES = [
  { key: 'leg', name: "Legislatif", who: "Kongres", job: "membuat undang-undang", parts: "Senat (100: 2 dari setiap negara bagian) dan House of Representatives (435, lebih banyak untuk negara bagian yang berpenduduk lebih banyak)" },
  { key: 'exe', name: "Eksekutif", who: "Presiden", job: "menjalankan hukum", parts: "Presiden, Wakil Presiden, dan departemen-departemen; satu masa jabatan 4 tahun, paling banyak dua masa jabatan" },
  { key: 'jud', name: "Yudikatif", who: "Supreme Court dan pengadilan federal lainnya", job: "menentukan arti undang-undang", parts: "9 hakim agung di Supreme Court, yang menjabat seumur hidup" },
];
export const SENATE = 100, HOUSE = 435, JUSTICES = 9, TERM = 4;
export const branchAt = c => Math.floor(U(c) * BRANCHES.length);

// ---------- 6.3 checks and balances: [from, to, the check] ----------
export const CHECKS = [
  ['exe', 'leg', "Presiden dapat memveto rancangan undang-undang yang disahkan Kongres.", 'veto'],
  ['leg', 'exe', "Kongres dapat membatalkan veto dengan dua pertiga suara dari setiap majelis.", 'override'],
  ['exe', 'jud', "Presiden memilih hakim federal.", "memilih hakim"],
  ['leg', 'jud', "Senat harus menyetujui para hakim.", "menyetujui hakim"],
  ['jud', 'leg', "Pengadilan dapat membatalkan undang-undang yang melanggar Konstitusi.", "membatalkan undang-undang"],
];
export const checkAt = c => Math.floor(U(c) * CHECKS.length);
export const flight = c => { const p = U(c) * CHECKS.length; return smooth(0.1, 0.75, p - Math.floor(p)); };

// ---------- 6.4 three levels ----------
export const LEVELS = [
  { key: 'federal', name: "Federal (nasional)", leader: "Presiden", laws: "Kongres", does: "mencetak uang, menjalankan angkatan bersenjata dan taman nasional, membuat perjanjian" },
  { key: 'state', name: "Negara bagian", leader: "gubernur", laws: "badan legislatif negara bagian", does: "mengeluarkan surat izin mengemudi, membangun jalan raya negara bagian, menetapkan aturan untuk sekolah" },
  { key: 'local', name: "Lokal (kota, kota kecil, atau kabupaten)", leader: "seorang wali kota atau pemimpin kabupaten", laws: "dewan kota atau dewan kabupaten", does: "menjalankan kepolisian dan pemadam kebakaran, perpustakaan, taman, dan pengangkutan sampah" },
];
export const levelAt = c => Math.floor(U(c) * LEVELS.length);

// ---------- 6.5 the Bill of Rights, 1791 ----------
export const BILL = { ratified: 1791, amendments: 10, total: 27, votingAge: 18, votingYear: 1971 };
export const RIGHTS = [
  "kebebasan beragama, berbicara, dan pers, berkumpul secara damai, dan meminta pemerintah memperbaiki kesalahan",
  "hak untuk memiliki dan membawa senjata",
  "tidak ada tentara yang ditempatkan di rumah warga pada masa damai tanpa persetujuan mereka",
  "tidak ada penggeledahan atau penyitaan yang tidak wajar",
  "perlakuan yang adil bagi orang yang dituduh melakukan kejahatan; tidak seorang pun harus berbicara melawan dirinya sendiri",
  "pengadilan yang cepat dan terbuka dengan juri dan seorang pengacara",
  "pengadilan dengan juri dalam banyak jenis perkara lain",
  "tidak ada hukuman yang kejam dan tidak biasa",
  "rakyat memiliki hak-hak lain di luar yang tercantum",
  "kekuasaan yang tidak diberikan kepada pemerintah nasional menjadi milik negara bagian atau rakyat",
];
export const FREEDOMS = ['religion', 'speech', 'press', 'assembly', 'petition'];
export const rightAt = c => Math.floor(U(c) * RIGHTS.length);
export const ord = n => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
