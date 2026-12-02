// Global contexts (CED Unit 6, effective Fall 2026): everything the pages quote and the figure draws. The CED's skills,
// learning objectives and Argumentative Essay scoring (pp. 89, 99–113) are its own; the reports, articles, charts and
// the worked essay are written for Atlas and hypothetical, and the pages say so. Real places on the map were checked:
// Venice and its Lagoon (UNESCO World Heritage, 1987); the Dolomites (UNESCO, 2009); Mount Etna (UNESCO, 2013), Europe's
// highest active volcano outside the Caucasus; Lake Lugano, shared by Italy and the canton of Ticino; La Boca in Buenos
// Aires, settled in the late nineteenth century largely by immigrants from Genoa and Liguria; New York's Little Italy, on
// Mulberry Street. Venice's MOSE flood barriers were first raised against a high tide on 3 October 2020. Italy's ZTL
// (zona a traffico limitato) closes historic centres to most private cars. Each scene reads one clock; reduced motion: STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, report: 16, cable: 16, link: 16, context: 16, real: 16, hypo: 16, imperf: 18, conn: 20, sources: 15, claims: 16, essay: 18, rubric: 15, timing: 16 };
export const STILL = { map: 14, report: 12, cable: 12, link: 12, context: 12, real: 10, hypo: 11, imperf: 7, conn: 6, sources: 11, claims: 12, essay: 13, rubric: 12, timing: 13 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'it-IT';

// ---------- the opener: Italy's natural world, and Italian communities across the ocean ([lon, lat], the country lit) ----------
export const PLACES = [
  { it: "Venezia e la sua laguna", en: "Venesia dan lagunanya", at: [12.33, 45.44], has: ["Italia"], what: "kota yang dibangun di atas pulau-pulau dalam laguna, dilindungi dari pasang tinggi oleh penghalang MOSE" },
  { it: "Le Dolomiti", en: "Dolomites", at: [11.85, 46.45], has: ["Italia"], what: "puncak-puncak batu kapur pucat Pegunungan Alpen timur, situs Warisan Dunia UNESCO sejak 2009" },
  { it: 'L’Etna', en: "Gunung Etna", at: [15.0, 37.75], has: ["Italia"], what: "gunung berapi aktif di Sisilia timur, situs UNESCO sejak 2013" },
  { it: "Il Lago di Lugano", en: "Danau Lugano", at: [8.95, 46.0], has: ["Swiss"], what: "danau yang dimiliki bersama oleh Italia dan kanton Ticino di Swiss" },
  { it: "La Boca, Buenos Aires", en: "La Boca, Buenos Aires", at: [-58.36, -34.63], has: ["Argentina"], what: "lingkungan pelabuhan yang sebagian besar dihuni emigran Genoa pada akhir abad kesembilan belas" },
  { it: "Little Italy, New York", en: "Little Italy, New York", at: [-74.0, 40.72], has: ['USA'], what: "lingkungan imigran Italia di Manhattan, di sekitar Mulberry Street" },
];
export const mapAt = u => { const n = PLACES.length, k = Math.min(Math.floor(u * n), n - 1), v = u * n - k; return { k, on: smooth(0, 0.15, v) * (1 - smooth(0.9, 1, v)) }; };

// ---------- 1.B.3 an audio report, heard twice (written for Atlas; the people are hypothetical) ----------
export const REPORT = [
  ['A', "A Venezia, quando arriva l’acqua alta, la sirena suona in tutta la città. Da qualche anno, però, il suono è diverso: significa che il MOSE si sta alzando."],
  ['A', "Le paratie mobili alle bocche di porto si sollevano e chiudono la laguna al mare."],
  ['B', "Mia nonna teneva gli stivali di gomma vicino alla porta tutto l’inverno. Io li metto molto meno. Ma l’acqua resta la nostra vicina di casa."],
  ['A', "Gli scienziati avvertono che, con l’aumento del livello del mare, le paratie dovranno alzarsi sempre più spesso."],
  ['B', "Non possiamo fermare il mare. Possiamo però imparare a convivere con lui."],
];
export const REPORT_LANG = 'it-IT';
// the two plays: the first for the gist (who, where, what problem), the second for details and attitude
export const PASSES = [
  { name: 'first play', listen: "garis besarnya: siapa, di mana, masalah apa", notes: ["Venezia", "acqua alta", "il MOSE"] },
  { name: "pemutaran kedua", listen: "rincian, angka, sikap para pembicara", notes: ["paratie mobili", "gli stivali della nonna", "sempre più spesso", "tono: realista ma sereno"] },
];
export const reportU = u => ({ a: smooth(0.04, 0.44, u), b: smooth(0.5, 0.9, u), back: smooth(0.94, 1, u) });

// ---------- 1.C.1 article and chart: a cable car (written for Atlas; the city and numbers are hypothetical) ----------
export const ARTICLE = {
  title: "La funivia che ha avvicinato la collina",
  lines: [
    "Per decenni i quartieri alti di Borgonuovo sono stati a più di un’ora dal centro in autobus.",
    "Tre anni fa la città ha inaugurato una funivia con quattro stazioni che collega quei quartieri alla metropolitana.",
    "Per Rosa Esposito, che lavora in un ospedale del centro, il cambiamento è stato enorme: «Adesso arrivo prima che sorga il sole, e torno in tempo per cenare con i miei figli».",
    "I commercianti vicino alle stazioni dicono che vendono di più, perché per la prima volta passano turisti nel quartiere.",
    "Non tutti sono contenti: alcuni abitanti delle zone senza stazione si lamentano che i soldi siano stati spesi solo in una parte della città.",
  ],
};
// minutes to the centre, before and after (hypothetical); `cable`: whether the quarter has a station
export const COMMUTE = [
  { quarter: "Le Colline", before: 68, after: 31, cable: true },
  { quarter: "San Rocco", before: 74, after: 29, cable: true },
  { quarter: "Belvedere", before: 61, after: 34, cable: true },
  { quarter: "La Valletta", before: 70, after: 66, cable: false },
];
export const cableU = u => ({ before: smooth(0.04, 0.24, u), after: smooth(0.36, 0.6, u), back: smooth(0.9, 1, u) });

// ---------- 1.C.2 connecting the two: each article claim tied to the chart row that bears it out ----------
export const LINKS = [
  { claim: "quartieri alti, più di un’ora", row: "sebelum: 61–74 menit" },
  { claim: "Rosa arriva prima", row: "sesudah: sekitar separuh waktu" },
  { claim: "zone senza stazione si lamentano", row: "La Valletta: 70 → 66" },
];
export const linkU = u => LINKS.map((_, i) => smooth(0.06 + 0.24 * i, 0.24 + 0.24 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.B.5 a word from its context ----------
export const CONTEXT = { words: ["Dopo mesi di", 'siccità', ", il governo ha dovuto", "razionare l’acqua", "nella capitale."], target: 1, clues: [0, 3], en: 'drought' };
export const contextU = u => ({ c0: smooth(0.1, 0.25, u), c1: smooth(0.3, 0.45, u), guess: smooth(0.55, 0.7, u), back: smooth(0.9, 1, u) });

// ---------- 2.A.1 se-clauses (il periodo ipotetico) ----------
// real: se + present → future (or a command); the condition may happen
export const REAL = { words: ["Se", 'piove', 'domani,', 'annulleremo', "la gita."], cond: 1, result: 3, en: "Jika besok hujan, kita akan membatalkan perjalanan." };
// unreal: the same sentence flipped: se + imperfect subjunctive → conditional
export const HYPO = [
  { words: ["Se", 'abbiamo', "più autobus,", "la gente", 'lascerà', 'l’auto.'], mood: "nyata: mungkin terjadi", en: "Jika kita punya lebih banyak bus, orang akan meninggalkan mobil." },
  { words: ["Se", 'avessimo', "più autobus,", "la gente", 'lascerebbe', 'l’auto.'], mood: "hipotetis: sekarang tidak demikian", en: "Seandainya kita punya lebih banyak bus, orang akan meninggalkan mobil." },
];
export const HCOND = 1, HRES = 4;
export const hypoU = u => ({ cond: smooth(0.2, 0.32, u), res: smooth(0.34, 0.46, u), back: smooth(0.86, 0.98, u) });
export const PAST = { it: "Se avessero costruito la metropolitana, oggi non ci sarebbe tanto traffico.", en: "Seandainya mereka membangun metro, tidak akan ada begitu banyak lalu lintas hari ini." };

// ---------- 2.A.1 the imperfect subjunctive: the imperfetto's stem (parla-vo) + -ssi, -ssi, -sse, -ssimo, -ste, -ssero ----------
export const PERSONS = ['io', 'tu', "lui, lei, Lei", 'noi', 'voi', 'loro'];
const END = ['ssi', 'ssi', 'sse', 'ssimo', 'ste', 'ssero'];
// pret: the form the stem comes from (the imperfetto's io form); essere is irregular (fossi)
export const VERBS = [
  { inf: 'parlare', pret: 'parlavo', stem: 'parla' },
  { inf: 'avere', pret: 'avevo', stem: 'ave' },
  { inf: 'essere', pret: 'irregular', stem: 'fo' },
];
export const imperf = (v, r) => v.stem + END[r];
export const TRIGGERS = [
  ["se + congiuntivo imperfetto", "Se fossi sindaco, farei più parchi."],
  ["magari + congiuntivo imperfetto (harapan yang kecil kemungkinannya sekarang)", "Magari ci fossero meno auto in centro!"],
  ["pemicu lampau + che", "Il governo ha chiesto che la gente risparmiasse acqua."],
  ["come se", "Parla come se conoscesse la città."],
];

// ---------- 2.D.2 connectors: one sentence frame, five relations ----------
export const CONN = [
  { a: "Il tram è caro;", c: 'tuttavia,', b: "la città ne ha bisogno.", rel: "kontras: tetapi, namun" },
  { a: "Il tram è veloce;", c: 'quindi', b: "molta gente lo usa.", rel: "akibat: oleh karena itu" },
  { a: "Il tram non inquina;", c: 'inoltre,', b: "è silenzioso.", rel: "tambahan: juga, lagi pula" },
  { a: "L’autobus arriva dappertutto;", c: "il tram, invece,", b: 'no.', rel: "kontras antara dua hal: di sisi lain" },
  { a: "Costruiranno il tram", c: 'sebbene', b: "costi di più.", rel: "konsesi: meskipun (+ congiuntivo)" },
];

// ---------- the worked essay (written for Atlas; its sources and numbers are hypothetical) ----------
export const PROMPT = "Le città dovrebbero chiudere il centro storico alle auto?";
export const STABLE = "Scrivi un saggio argomentativo per un corso universitario sul tema proposto nella seguente traccia:";
export const SOURCES = [
  { key: 'F1', it: "Fonte 1: audio", name: "laporan radio tentang sebuah kota yang menutup pusatnya", kind: 'audio' },
  { key: 'F2', it: "Fonte 2: articolo", name: "sebuah kolom opini yang menentang penutupan", kind: 'article' },
  { key: 'F3', it: "Fonte 3: grafico", name: "sebuah tabel kota sebelum dan sesudah", kind: 'chart' },
];
export const ESSAY_AUDIO = [
  ['A', "Due anni fa la città di Valdora ha chiuso il centro storico alle auto private."],
  ['B', "Io ho un negozio di scarpe in piazza. All’inizio pensavo che sarei fallito; oggi entra più gente, perché passeggia più tranquilla."],
  ['A', "I medici della città sono contenti che l’aria sia più pulita. Ma alcuni anziani si lamentano: l’autobus li lascia lontano da casa."],
];
export const ESSAY_ARTICLE = "Chiudere il centro è bello in cartolina. Ma chi abita in periferia e lavora di notte non ha né metro né autobus alle quattro del mattino. Per quell’infermiera, per quel fornaio, l’auto non è un capriccio: è l’unico modo per arrivare. Prima di vietare, le città dovrebbero offrire un’alternativa vera.";
export const CHART = [
  ["Biossido di azoto in centro (µg/m³, media annua)", 48, 31],
  ["Pedoni all’ora in via Roma", 1200, 2100],
  ["Negozi aperti in centro", 214, 223],
  ["Tempo medio dalla periferia con i mezzi pubblici (min)", 34, 41],
];
// claims and the sources that support each
export const CLAIMS = [
  { it: "L’aria migliora, e la salute pure.", srcs: ['F1', 'F3'] },
  { it: "I negozi non falliscono: guadagnano clienti.", srcs: ['F1', 'F3'] },
  { it: "Ma senza mezzi pubblici, la periferia ci perde.", srcs: ['F2', 'F3'] },
];
export const THESIS = "Le città dovrebbero chiudere il centro alle auto, a patto che prima migliorino i mezzi pubblici per chi abita lontano.";
export const PARAS = [
  { name: "Pendahuluan", it: `Poche misure dividono una città quanto chiudere il centro alle auto. Secondo me, ${THESIS[0].toLowerCase()}${THESIS.slice(1)}` },
  { name: "Klaim 1: kesehatan", it: "In primo luogo, l’aria migliora. Secondo il grafico (Fonte 3), il biossido di azoto in centro è sceso da 48 a 31 microgrammi per metro cubo, e i medici citati nel servizio (Fonte 1) sono contenti che l’aria sia più pulita. Insomma, la misura protegge la salute di chi vive e lavora in centro." },
  { name: "Klaim 2: toko-toko", it: "In secondo luogo, i negozi non falliscono. Il commerciante della Fonte 1 temeva di perdere clienti; oggi, invece, entra più gente. I dati lo confermano: i pedoni all’ora sono passati da 1.200 a 2.100 e i negozi aperti da 214 a 223." },
  { name: "Konsesi dan sanggahan", it: "È vero, come sostiene la Fonte 2, che chi lavora di notte in periferia dipende dall’auto, e il grafico mostra che il viaggio con i mezzi pubblici dalla periferia è salito da 34 a 41 minuti. Tuttavia, questo problema non giustifica le auto in centro: richiede autobus notturni e collegamenti migliori prima della chiusura." },
  { name: "Kesimpulan", it: "In conclusione, chiudere il centro migliora la salute e la vita della città. Se le città potenziassero prima i mezzi pubblici, nessuno dovrebbe scegliere tra un centro pulito e arrivare in tempo al lavoro." },
];
export const essayU = u => PARAS.map((_, k) => smooth(0.06 + 0.15 * k, 0.18 + 0.15 * k, u) * (1 - smooth(0.88, 0.98, u)));

// ---------- the rubric (CED pp. 105–113): rows and their maximum points ----------
export const RUBRIC = [
  { row: 'A', name: "Posisi", pts: 1, need: "sebuah posisi yang secara langsung menanggapi soal (posisi yang diberi kualifikasi tetap dihitung)" },
  { row: 'B', name: "Penggunaan sumber", pts: 2, need: "ketiga sumber, dipahami (dua sumber mendapat 1)" },
  { row: 'C', name: "Argumentasi", pts: 2, need: "klaim dijelaskan dengan bukti, bukan pengulangan informasi yang diberikan" },
  { row: 'D', name: "Organisasi", pts: 2, need: "paragraf yang logis dan penghubung kohesif yang memperlancar alur" },
  { row: 'E', name: "Penguasaan bahasa", pts: 3, need: "kosakata dan struktur yang bervariasi, tanpa kesalahan yang menghambat pemahaman" },
];
export const TOTAL = RUBRIC.reduce((a, r) => a + r.pts, 0);
export const rubricAt = u => { const n = RUBRIC.length, k = Math.min(Math.floor(u * n), n - 1); return { k, u: u * n - k }; };

// ---------- the 55 minutes: the CED's 6-minute countdown before the audio, then Atlas's suggested split ----------
export const MINUTES = 55, COUNTDOWN = 6;
export const PLAN = [
  { name: "baca soal dan sumber tertulis (hitung mundur)", min: COUNTDOWN, pal: 'blue' },
  { name: "dengarkan dua kali sambil mencatat", min: 5, pal: 'blue' },
  { name: "rencana: posisi, tiga klaim, sumber untuk masing-masing", min: 8, pal: 'red' },
  { name: "tulis", min: 30, pal: 'paper' },
  { name: "revisi: aksen, kesesuaian, penghubung", min: 6, pal: 'red' },
];
export const timingAt = u => u * MINUTES;
