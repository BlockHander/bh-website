// Contemporary life (CED Unit 5, effective Fall 2026): everything the pages quote and the figure draws. The CED's
// skills and learning objectives are its own; the story, survey, radio report, guide, sentences and the Q&A are written
// for Atlas, and every number in them is hypothetical (the pages say so). Real rules, checked 2026-11-13:
//   shop hours: set by each Land since the 2006 federalism reform; Bavaria's own law (from 1 Aug 2025) keeps shops shut
//     20:00–6:00 and all Sunday; the old federal law let bakeries open up to three hours on a Sunday
//     (de.wikipedia.org/wiki/Ladenschluss, from the laws it cites)
//   Sunday rest: Grundgesetz Art. 140 with Weimar Constitution Art. 139 ("Der Sonntag und die staatlich anerkannten
//     Feiertage bleiben als Tage der Arbeitsruhe und der seelischen Erhebung gesetzlich geschützt.")
//   noise: 32. BImSchV § 7: in residential areas machines such as lawn mowers may not run on Sundays and holidays at
//     all, nor 20:00–7:00 on working days
//   registration: Bundesmeldegesetz § 17 (register within two weeks of moving in), § 19 (the landlord's
//     Wohnungsgeberbestätigung)
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { day: 24, infer: 16, chart: 16, guide: 20, clause: 24, modal: 18, wechsel: 16, future: 16, register: 18, fix: 16, cite: 18, compare: 18, qa: 24 };
export const STILL = { day: 19, infer: 10, chart: 12, guide: 15, clause: 11, modal: 7, wechsel: 6, future: 12, register: 14, fix: 11, cite: 14, compare: 15, qa: 4 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'de-DE';

// ---------- the opener: a working day and a Sunday in a Bavarian town (typical times, hours from midnight) ----------
export const DAY = { from: 6, to: 24 };
export const DAYS = {
  work: { name: "Hari kerja", de: "ein Werktag", shops: [6, 20], events: [["Mittagessen", 12.5], ["Feierabend", 17], ["Abendbrot", 18.5], ["Ladenschluss", 20]] },
  sun: { name: "Hari Minggu", de: "ein Sonntag", shops: [8, 11], events: [["Spaziergang", 11.5], ["Kaffee und Kuchen", 15.5], ["Abendbrot", 18.5]] },
};
export const hourAt = u => DAY.from + (DAY.to - DAY.from) * smooth(0.04, 0.9, u);
export const clock = h => `${Math.floor(h)}:${String(Math.round((h % 1) * 60) % 60).padStart(2, '0')}`;
export const BAKERY_SUNDAY = 3;   // hours a bakery could open on a Sunday under the old federal law (Länder vary)
export const ESSENTIAL = [
  ["Wie hat sich das Alltagsleben in den letzten 20 Jahren verändert?", "Bagaimana kehidupan sehari-hari berubah dalam 20 tahun terakhir?"],
  ["Welchen Einfluss haben kulturelle Werte und Traditionen auf das heutige Leben?", "Pengaruh apa yang dimiliki nilai dan tradisi budaya terhadap kehidupan masa kini?"],
];
export const CONTEXTS = ["Pendidikan dan Karier", "Hiburan dan Media", "Makanan dan Kesehatan", "Budaya Pop", "Olahraga dan Waktu Luang", "Perjalanan dan Pariwisata"];

// ---------- 1.C.3 inference: a short narrative written for Atlas ----------
export const STORY = {
  lines: [
    "Am Freitagabend stellte Mia ihr Handy lautlos und legte es mit dem Display nach unten neben ihren Teller.",
    "Ihr Vater sah kurz hoch, sagte aber nichts.",
    "Seit Monaten hatte es beim Abendbrot fast jeden Abend Streit über die Bildschirmzeit gegeben.",
    "Heute erzählte Mia von der Klassenfahrt nach Dresden, bis ihr Tee kalt war.",
    "Als sie aufstand, schob ihr Vater ihr wortlos das letzte Stück Käse hin.",
    "Später hörte sie ihn in der Küche ein altes Lied summen, das sie seit Jahren nicht mehr von ihm gehört hatte.",
  ],
  // what the text never says, and the lines that show it
  infer: [
    { line: 0, says: "Handy lautlos, Display nach unten", means: "Mia memutuskan, atas kemauannya sendiri, untuk menyingkirkan ponselnya" },
    { line: 5, says: "ein altes Lied summen", means: "ayahnya bahagia dan lega" },
    { line: 4, says: "das letzte Stück Käse", means: "ia menunjukkan kasih sayang tanpa kata-kata" },
  ],
};
export const inferU = u => ({ clue: smooth(0.06, 0.2, u), more: smooth(0.28, 0.44, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.C.2 conclusions: an audio report with a chart (both hypothetical, Graz, Austria) ----------
export const BIKE = {
  title: "Schülerinnen und Schüler, die mit dem Rad zur Schule fahren", place: "jährliche Befragung an Grazer Schulen (hypothetisch)",
  rows: [['2014', 18], ['2017', 21], ['2020', 26], ['2023', 31]],
};
export const REPORT = [
  ['A', "In Graz fahren immer mehr Jugendliche mit dem Rad zur Schule: Vor knapp zehn Jahren war es nicht einmal jeder Fünfte, heute ist es fast jeder Dritte."],
  ['B', "Früher hat mich meine Mama jeden Tag mit dem Auto gebracht. Seit es den neuen Radweg am Fluss gibt, fahr ich allein, das geht sogar schneller."],
  ['A', "Die Stadt will bis zum nächsten Jahr drei weitere Radwege zu Schulen bauen. Eltern wünschen sich vor allem sichere Kreuzungen."],
];
export const REPORT_LANG = 'de-AT';   // a reporter and a student from Graz: Austrian German
export const chartU = u => BIKE.rows.map((_, i) => smooth(0.04 + 0.1 * i, 0.16 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.C.3 instructional guidance: registering at a new address in Germany (written for Atlas, real rules) ----------
export const STEPS = [
  { de: "Buchen Sie online einen Termin beim Bürgeramt.", en: "Buat janji temu di kantor pelayanan warga secara daring." },
  { de: "Melden Sie sich innerhalb von zwei Wochen nach dem Einzug an.", en: "Daftarkan diri dalam dua minggu setelah pindah." },
  { de: "Bringen Sie die Wohnungsgeberbestätigung Ihres Vermieters mit.", en: "Bawa konfirmasi dari pemilik rumah bahwa kamu tinggal di sana." },
  { de: "Nehmen Sie Ihren Personalausweis oder Reisepass mit.", en: "Bawa kartu identitas atau paspormu." },
  { de: "Bewahren Sie die Meldebescheinigung gut auf.", en: "Simpan surat keterangan pendaftaran di tempat yang aman." },
];
export const STEP_INFER = 4;   // the step whose reason is left unsaid: banks, employers and schools will ask for it
export const guideU = u => STEPS.map((_, i) => smooth(0.04 + 0.15 * i, 0.14 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.A.1 the verb at the end: denn keeps it second, weil, dass and ob send it to the end ----------
// one main clause, then a joining word and a clause whose words are subject, verb, rest; end: the verb goes last
export const MAIN = "Ich bleibe zu Hause,";
export const JOIN = [
  { w: 'denn', end: false, en: "Saya tinggal di rumah, sebab saya lelah.", kind: 'coordinating: the verb stays second' },
  { w: 'weil', end: true, en: "Saya tinggal di rumah karena saya lelah.", kind: 'subordinating: the verb goes to the end' },
];
export const CLAUSE = ['ich', 'bin', 'müde'];
export const VERB = 1;
// in each turn the joining word appears, then (for weil) the verb slides to the end, then it all settles back
export const clauseU = u => ({ join: smooth(0.04, 0.16, u), slide: smooth(0.28, 0.5, u) * (1 - smooth(0.86, 0.98, u)) });
export const SUBORD = [['weil', 'because'], ['dass', 'that'], ['ob', 'whether'], ['wenn', "jika, ketika, setiap kali"], ['obwohl', 'although'], ['als', "ketika (sekali, di masa lalu)"], ['damit', "agar"], ['bevor', 'before'], ['nachdem', 'after']];
export const COORD = [['und', 'and'], ['aber', 'but'], ['oder', 'or'], ['denn', "karena, sebab"], ['sondern', "melainkan"]];

// ---------- 2.A.1 modal verbs: the modal is second, the infinitive goes to the end ----------
export const PERSONS = ['ich', 'du', "er, sie, es", 'wir', 'ihr', "sie, Sie"];
export const MODALS = [
  { v: 'können', en: "dapat, mampu", f: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'] },
  { v: 'müssen', en: "harus, wajib", f: ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'] },
  { v: 'dürfen', en: "boleh, diizinkan", f: ['darf', 'darfst', 'darf', 'dürfen', 'dürft', 'dürfen'] },
];
export const MORE_MODALS = [
  { v: 'sollen', en: "sebaiknya, seharusnya", f: ['soll', 'sollst', 'soll', 'sollen', 'sollt', 'sollen'] },
  { v: 'wollen', en: "ingin, mau", f: ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'] },
  { v: 'möchten', en: "ingin sekali", f: ['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet', 'möchten'] },
];
// the Sunday rule as a sentence: modal second (red), infinitive last (blue)
export const RULE = { words: ["Am Sonntag", 'darf', 'man', "keinen Rasen", 'mähen'], modal: 1, inf: 4, en: "Pada hari Minggu kamu tidak boleh memotong rumput." };

// ---------- 2.A.1 two-way prepositions: wohin? takes the accusative, wo? the dative ----------
export const WECHSEL = ['an', 'auf', 'hinter', 'in', 'neben', 'über', 'unter', 'vor', 'zwischen'];
export const PUT = [
  { words: ["Ich", 'lege', "das Buch", 'in', 'die', "Tasche"], q: "Wohin?", kase: "Akkusativ", en: "Saya memasukkan buku itu ke dalam tas." },
  { words: ["Das Buch", 'liegt', 'jetzt', 'in', 'der', "Tasche"], q: "Wo?", kase: "Dativ", en: "Buku itu sekarang (terbaring) di dalam tas." },
];
export const ART = 4;   // the article tile, whose case changes
export const PAIRS = [['legen', 'liegen', "membaringkan / berbaring"], ['stellen', 'stehen', "menaruh berdiri / berdiri"], ['hängen', 'hängen', "menggantung (sesuatu) / tergantung"], ['setzen', 'sitzen', "mendudukkan / duduk"]];
// first half: the book travels into the bag (motion: accusative); second half: it rests there (location: dative)
export const wechselU = u => ({ fly: smooth(0.06, 0.4, u), rest: smooth(0.5, 0.56, u) * (1 - smooth(0.92, 1, u)), back: smooth(0.92, 1, u) });

// ---------- 2.A.1 the future: present + a time word, or werden + infinitive ----------
export const WERDEN = ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'];
export const PLANS = [
  { t: 1, de: "Morgen fahre ich nach Hamburg.", en: "Besok saya pergi ke Hamburg.", kind: 'present' },
  { t: 3, de: "Nach dem Abitur mache ich ein Praktikum.", en: "Setelah Abitur saya magang.", kind: 'present' },
  { t: 6, de: "In zehn Jahren werde ich in der Schweiz arbeiten.", en: "Sepuluh tahun lagi saya akan bekerja di Swiss.", kind: 'werden' },
];
export const futU = u => ({ a: smooth(0.05, 0.18, u), b: smooth(0.24, 0.38, u), c: smooth(0.46, 0.62, u), back: smooth(0.9, 0.98, u) });

// ---------- 2.A.4 register in writing: how far apart, for whom ----------
export const SITUATIONS = [
  { who: "seorang teman", open: "Liebe Anna,", close: "Viele Grüße", you: 'du', gap: 2.6 },
  { who: "guru yang kamu kenal", open: "Liebe Frau Weber,", close: "Viele Grüße", you: "Sie", gap: 5.6 },
  { who: "sebuah perusahaan atau kantor", open: "Sehr geehrte Damen und Herren,", close: "Mit freundlichen Grüßen", you: "Sie", gap: 8.4 },
];

// ---------- 2.B.2 self-correction: the slip stays (it was spoken), the repair follows ----------
export const FIX = { words: ["Gestern", 'habe', 'Entschuldigung,', 'bin', "ich nach Wien gefahren"], slip: 1, cue: 2, repair: 3 };
export const fixU = u => ({ slip: smooth(0.06, 0.2, u), cue: smooth(0.34, 0.46, u), repair: smooth(0.46, 0.6, u), back: smooth(0.9, 0.98, u) });
export const FILLERS = ['also…', "na ja…", "mal sehen…", "wie soll ich sagen…", "ich meine…", "genauer gesagt…"];

// ---------- 2.C.5 citing sources aloud ----------
export const CITES = [
  ["Laut Quelle 1 …", "Menurut sumber 1, …"],
  ["In dem Interview, das ich gehört habe, sagt …", "Dalam wawancara yang saya dengarkan, … mengatakan"],
  ["Die Grafik zeigt, dass …", "Grafik menunjukkan bahwa …"],
];
export const citeU = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, on: smooth(0.1, 0.35, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 3.A.2 the cultural comparison: two communities, row by row ----------
export const COMPARE = {
  left: "Hari Minggu di Jerman", right: "Hari Minggu di banyak kota di AS",
  rows: [
    { kind: 'product', a: "toko tutup sepanjang hari, menurut hukum; sebuah toko roti boleh buka beberapa jam di pagi hari", b: "toko dan pusat perbelanjaan buka, sering sepanjang hari" },
    { kind: 'practice', a: "berjalan-jalan, Kaffee und Kuchen bersama keluarga, tidak memotong rumput atau pekerjaan yang berisik", b: "mengurus keperluan, berbelanja, olahraga, pekerjaan halaman" },
    { kind: 'perspective', a: "Hari Minggu adalah hari istirahat yang dilindungi, dimiliki semua orang sekaligus", b: "Hari Minggu adalah waktu luang, yang dipakai setiap keluarga sesuai pilihannya" },
  ],
};
export const compareU = u => COMPARE.rows.map((_, i) => smooth(0.06 + 0.24 * i, 0.22 + 0.24 * i, u) * (1 - smooth(0.9, 0.98, u)));
// a voice from Zurich: in Switzerland too most shops close on Sundays (station and airport shops are the exception)
export const ZURICH = [['A', "Bei uns in Zürich ist am Sonntag fast alles zu, nur die Läden im Hauptbahnhof sind offen. Am Sonntag gehen wir meistens wandern oder an den See."]];
export const ZURICH_LANG = 'de-CH';

// ---------- the Project Q&A (CED p. 91; scoring guidelines) ----------
export const QA = {
  intro: [['A', "Danke für deine Präsentation über Vereine und Freizeit in Österreich. Ich stelle dir jetzt vier Fragen."]],
  qs: [
    "Wie hast du die Informationen für deine Präsentation gefunden?",
    "Was hat dich bei deiner Recherche am meisten überrascht?",
    "Wie unterscheidet sich die Freizeit der Jugendlichen dort von der Freizeit in deiner Gemeinde?",
    "Glaubst du, dass Vereine in zwanzig Jahren noch so wichtig sein werden? Warum oder warum nicht?",
  ],
  seconds: 40, plays: 2, points: 9,
  rubric: [["Pelaksanaan tugas", 2, "jawab setiap pertanyaan dengan tepat dan lengkap"], ["Pemahaman budaya", 2, "sebuah perbandingan budaya, atau refleksi tentang perspektif dan produk/praktik, dalam setidaknya satu jawaban"],
    ["Penguasaan bahasa", 3, "beragam kosakata dan struktur, kesalahan yang tidak menghambat"], ["Kefasihan", 2, "pelafalan yang jelas, kecepatan dan intonasi yang wajar"]],
  shape: ["Jawaban", "Akal Budi", "Contoh", "Hubungkan"],
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, ask: smooth(0, 0.15, v) * (1 - smooth(0.85, 1, v)), sweep: smooth(0.2, 0.95, v) }; };
