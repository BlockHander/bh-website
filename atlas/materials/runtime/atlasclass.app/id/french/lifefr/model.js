// Contemporary life (CED Unit 5, effective Fall 2026): everything the pages quote and the figure draws. The CED's
// skills and learning objectives are its own; the story, survey, radio report, race guide, sentences and the Q&A are
// written for Atlas, and every number in them is hypothetical (the pages say so). Meal times are typical ranges, not
// rules. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { day: 24, infer: 16, chart: 16, guide: 20, doubt: 20, emotion: 16, future: 16, depuis: 18, register: 18, fix: 16, cite: 18, compare: 18, qa: 24 };
export const STILL = { day: 19, infer: 10, chart: 12, guide: 15, doubt: 8, emotion: 5, future: 12, depuis: 12, register: 14, fix: 11, cite: 14, compare: 15, qa: 4 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'fr-FR';

// ---------- the opener: one day, two communities (typical times, hours from midnight) ----------
export const DAY = { from: 6, to: 24 };
export const MEALS = {
  fr: { name: "Paris", fr: "à Paris", meals: [['petit-déjeuner', 7.5], ['déjeuner', 12.5], ['goûter', 16.5], ['dîner', 20]] },
  us: { name: "sebuah kota di AS", fr: "dans une petite ville américaine", meals: [['breakfast', 7], ['lunch', 12], ['dinner', 18.5]] },
};
export const hourAt = u => DAY.from + (DAY.to - DAY.from) * smooth(0.04, 0.9, u);
export const clock = h => `${Math.floor(h)}:${String(Math.round((h % 1) * 60) % 60).padStart(2, '0')}`;
// the CED's essential questions for Unit 5, in its own two languages (CED p. 63)
export const ESSENTIAL = [
  ["Comment la vie contemporaine a-t-elle changé au cours des vingt dernières années ?", "Bagaimana kehidupan kontemporer berubah dalam 20 tahun terakhir?"],
  ["Quel impact les valeurs et les traditions culturelles ont-elles sur la vie contemporaine ?", "Dampak apa yang dimiliki nilai dan tradisi budaya terhadap kehidupan kontemporer?"],
  ["Qu’est-ce qui influence l’interprétation et la perception de ce qui est valorisé dans la vie contemporaine ?", "Apa yang memengaruhi penafsiran dan persepsi seseorang tentang apa yang dihargai dalam kehidupan kontemporer?"],
];
export const CONTEXTS = ["Pendidikan dan Karier", "Hiburan dan Media", "Makanan dan Kesehatan", "Budaya Pop", "Olahraga dan Waktu Luang", "Perjalanan dan Pariwisata"];

// ---------- 1.C.3 inference: a short narrative written for Atlas (Dakar) ----------
export const STORY = {
  lines: [
    "Awa posa sa valise près de la porte et regarda la cour une dernière fois.",
    "Le fauteuil de sa grand-mère était à sa place, sous le manguier, comme chaque après-midi depuis vingt ans.",
    "Sur son téléphone, la carte d’embarquement pour Lyon brillait : un aller simple.",
    "Sa mère lui avait préparé une boîte de thiéboudienne, « au cas où la nourriture là-bas n’aurait pas de goût ».",
    "Personne ne parla dans la voiture jusqu’à l’aéroport.",
    "Devant la porte d’embarquement, son père la serra longtemps dans ses bras : « Appelle-nous quand tu arrives, même tard. »",
  ],
  // what the text never says, and the lines that show it
  infer: [
    { line: 2, says: "un aller simple (sekali jalan)", means: "Awa meninggalkan rumah untuk waktu yang lama, mungkin selamanya" },
    { line: 4, says: "personne ne parla (tak seorang pun berbicara)", means: "keluarga itu sedih, atau menahan perasaan" },
    { line: 3, says: "sekotak thiéboudienne", means: "ibunya menunjukkan kasih sayang lewat makanan dari rumah" },
  ],
};
export const inferU = u => ({ clue: smooth(0.06, 0.2, u), more: smooth(0.28, 0.44, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.C.2 conclusions: an audio report with a chart (both hypothetical, Quebec City) ----------
export const SPORT = {
  title: "Jeunes qui font du sport au moins trois fois par semaine", place: "un sondage auprès de 1 200 jeunes de la ville de Québec (hypothétique)", n: 1200,
  rows: [["12 à 14 ans", 71], ["15 à 17 ans", 58], ["18 à 20 ans", 39], ["21 à 24 ans", 30]],
};
export const REPORT = [
  ['A', "Selon un sondage auprès de mille deux cents jeunes de Québec, le sport s’abandonne avec l’âge : sept jeunes de douze à quatorze ans sur dix s’entraînent trois fois par semaine ; à vingt et un ans, moins d’un sur trois."],
  ['B', "Moi, je jouais au soccer dans l’équipe de mon quartier. Quand j’ai commencé le cégep et une job la fin de semaine, je n’avais plus le temps."],
  ['A', "Les entraîneurs proposent des ligues en soirée et des équipes mixtes pour les jeunes adultes. Certaines ont déjà une liste d’attente."],
];
export const REPORT_LANG = 'fr-CA';   // a reporter and a student from Quebec City: Quebec French (le cégep, une job, la fin de semaine)
export const chartU = u => SPORT.rows.map((_, i) => smooth(0.04 + 0.1 * i, 0.16 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- instructional guidance: before your first fun run in Dakar (written for Atlas) ----------
export const STEPS = [
  { fr: "Inscrivez-vous sur le site avant le 10 mai.", en: "Daftar di situs web sebelum 10 Mei." },
  { fr: "Récupérez votre dossard samedi, au stade.", en: "Ambil nomor lombamu pada hari Sabtu di stadion." },
  { fr: "Ne courez pas avec des chaussures neuves.", en: "Jangan berlari dengan sepatu yang masih baru." },
  { fr: "Buvez de l’eau avant d’avoir soif.", en: "Minumlah air sebelum kamu haus." },
  { fr: "Si vous avez des vertiges, arrêtez-vous et prévenez un bénévole.", en: "Jika kamu merasa pusing, berhentilah dan beri tahu seorang relawan." },
];
export const STEP_INFER = 2;   // the step whose reason is left unsaid: break new shoes in first
export const GUIDE_LANG = 'fr-SN';   // the organizer speaks Senegalese French
export const guideU = u => STEPS.map((_, i) => smooth(0.04 + 0.15 * i, 0.14 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the subjunctive after doubt and denial ----------
// each trigger and the mood its clause takes; the clause is the same each time
export const DOUBT = [
  { t: "Je crois que", mood: 'ind', en: "Saya pikir bahwa" }, { t: "Je ne crois pas que", mood: 'subj', en: "Saya tidak mengira bahwa" },
  { t: "Il est vrai que", mood: 'ind', en: "Memang benar bahwa" }, { t: "Je doute que", mood: 'subj', en: "Saya meragukan bahwa" },
];
export const CLAUSE = { subj: "cet horaire", ind: 'est', sub: "soit", rest: 'raisonnable' };
export const MORE_DOUBT = {
  subj: ["douter que", "ne pas croire que", "ne pas penser que", "il n’est pas vrai que", "ne pas être sûr que", "il est possible que", "il se peut que"],
  ind: ["croire que", "penser que", "il est vrai que", "il est certain que", "être sûr que", "il est probable que", "espérer que"],
};
export const doubtU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, flip: smooth(0.15, 0.35, v) }; };

// ---------- the subjunctive after emotion; one subject takes de + infinitive ----------
export const EMOTION = {
  two: { words: ["Je suis content", 'que', "tu viennes", "à la fête"], en: "Aku senang (bahwa) kamu datang ke pesta." },
  one: { words: ["Je suis content", "de venir", "à la fête"], en: "Aku senang bisa datang ke pesta." },
  triggers: [["être content que", "senang bahwa"], ["regretter que", "menyesal bahwa"], ["être surpris que", "terkejut bahwa"], ["être triste que", "sedih bahwa"], ["avoir peur que", "takut bahwa"], ["c’est dommage que", "sayang sekali bahwa"]],
};
// the present subjunctive: the ils form of the present, minus -ent, plus these endings
export const SUBJ_END = ['-e', '-es', '-e', '-ions', '-iez', '-ent'];
export const SUBJ_IRR = [['être', "que je sois"], ['avoir', "que j’aie"], ['aller', "que j’aille"], ['faire', "que je fasse"], ['pouvoir', "que je puisse"], ['savoir', "que je sache"], ['vouloir', "que je veuille"]];
export const emoU = u => ({ a: smooth(0.06, 0.2, u) * (1 - smooth(0.46, 0.54, u)), b: smooth(0.54, 0.68, u) * (1 - smooth(0.92, 1, u)) });

// ---------- the future and the conditional ----------
export const PERSONS = ['je', 'tu', "il, elle, on", 'nous', 'vous', "ils, elles"];
export const FUT = ['parlerai', 'parleras', 'parlera', 'parlerons', 'parlerez', 'parleront'];
export const COND = ['parlerais', 'parlerais', 'parlerait', 'parlerions', 'parleriez', 'parleraient'];
export const STEMS = [['être', 'ser-'], ['avoir', 'aur-'], ['aller', 'ir-'], ['faire', 'fer-'], ['pouvoir', 'pourr-'], ['venir', 'viendr-'], ['voir', 'verr-'], ['savoir', 'saur-']];
export const PLANS = [
  { t: 2, fr: "L’année prochaine, j’étudierai à Montréal.", en: "Tahun depan saya akan belajar di Montreal.", kind: 'future' },
  { t: 4, fr: "Ensuite, je chercherai du travail dans un hôtel.", en: "Lalu saya akan mencari pekerjaan di sebuah hotel.", kind: 'future' },
  { t: 5.5, fr: "Si j’avais de l’argent, je voyagerais en Afrique de l’Ouest.", en: "Seandainya saya punya uang, saya akan berkeliling Afrika Barat.", kind: 'conditional' },
];
export const futU = u => ({ a: smooth(0.05, 0.18, u), b: smooth(0.24, 0.38, u), c: smooth(0.46, 0.62, u), back: smooth(0.9, 0.98, u) });

// ---------- 2.A.2 depuis, pendant, il y a: one life on a time strip, in years from now ----------
export const SPAN = { from: -9, to: 1 };
export const TIMES = [
  { key: 'pendant', fr: "J’ai vécu à Dakar pendant cinq ans.", en: "Saya tinggal di Dakar selama lima tahun (dan itu sudah berlalu).", t0: -8, t1: -3, tense: "passé composé" },
  { key: 'ilya', fr: "Je suis arrivée à Lyon il y a trois ans.", en: "Saya tiba di Lyon tiga tahun yang lalu.", t0: -3, t1: -3, tense: "passé composé" },
  { key: 'depuis', fr: "J’habite à Lyon depuis trois ans.", en: "Saya sudah tinggal di Lyon selama tiga tahun (dan masih sampai sekarang).", t0: -3, t1: 0, tense: 'present' },
];
export const depU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.3, 0.42, u), c: smooth(0.5, 0.72, u), back: smooth(0.9, 0.98, u) });

// ---------- 2.A.4 register: how far apart, for whom ----------
export const SITUATIONS = [
  { who: "seorang teman seusiamu", fr: "Tu viens au match samedi ?", form: 'tu', gap: 2.6 },
  { who: "lawan bicara yang direkam pada ujian", fr: "Pourriez-vous répéter la question, s’il vous plaît ?", form: "vous (atau samakan dengan pertanyaannya)", gap: 7 },
  { who: "seorang pewawancara kerja", fr: "Je vous remercie de votre temps.", form: 'vous', gap: 8.4 },
];
// what drops in casual speech, and its careful form
export const CASUAL = [["je sais pas", "je ne sais pas"], ["on y va", "nous y allons"], ["t’as vu ?", "tu as vu ?"], ["ça marche", 'd’accord']];

// ---------- 2.B.2 self-correction: the slip stays (it was spoken), the repair follows ----------
export const FIX = { words: ['Hier,', "j’ai allé…", 'pardon,', "je suis allé", "au cinéma avec mes cousins"], slip: 1, cue: 2, repair: 3 };
export const fixU = u => ({ slip: smooth(0.06, 0.2, u), cue: smooth(0.34, 0.46, u), repair: smooth(0.46, 0.6, u), back: smooth(0.9, 0.98, u) });
export const FILLERS = ['alors…', 'bon…', "eh bien…", 'voyons…', 'disons…', 'c’est-à-dire…'];

// ---------- 2.C.5 citing sources aloud ----------
export const CITES = [
  ["Selon la source 1, …", "Menurut sumber 1, …"],
  ["Comme le dit l’article de…, …", "Seperti dikatakan artikel oleh …, …"],
  ["Dans l’interview que j’ai écoutée, …", "Dalam wawancara yang saya dengarkan, …"],
  ["Les données du graphique montrent que…", "Data pada bagan menunjukkan bahwa …"],
];
export const citeU = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, on: smooth(0.1, 0.35, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 3.A.2 the cultural comparison: two communities, row by row ----------
// source: https://www.legifrance.gouv.fr/loda/id/JORFTEXT000024614763 (art. 1: main dish, side, dairy, plus a starter and/or dessert)
// French school meals follow the arrêté of 30 September 2011 on school catering: four or five courses
export const COMPARE = {
  left: "makan siang di sebuah collège Prancis", right: "makan siang di banyak SMA di AS",
  rows: [
    { kind: 'product', a: "hidangan set di la cantine: empat atau lima sajian (hidangan pembuka, hidangan utama dan lauknya, keju atau yogurt, hidangan penutup)", b: "makan siang di nampan atau bekal" },
    { kind: 'practice', a: "istirahat siang yang panjang, sering satu setengah jam atau lebih, dimakan sambil duduk pada waktu yang ditetapkan", b: "sekitar setengah jam di kafetaria, di antara jam pelajaran" },
    { kind: 'perspective', a: "makan adalah bagian dari pendidikan: belajar makan dengan baik, bersama-sama", b: "hari sekolah menghargai waktu untuk pelajaran dan kegiatan" },
  ],
};
export const compareU = u => COMPARE.rows.map((_, i) => smooth(0.06 + 0.24 * i, 0.22 + 0.24 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the Project Q&A (CED p. 91, scoring guidelines pp. 128–131) ----------
export const QA = {
  intro: [['A', "Merci pour votre présentation sur la musique et les jeunes. Je vais vous poser quatre questions."]],
  qs: [
    "Comment avez-vous trouvé les informations pour votre présentation ?",
    "Quel aspect de cette musique vous semble le plus important pour les jeunes de cette communauté ?",
    "En quoi cette musique ressemble-t-elle à celle qu’écoutent les jeunes de votre communauté, ou en quoi est-elle différente ?",
    "Pensez-vous que cette musique sera toujours importante dans vingt ans ? Pourquoi ?",
  ],
  seconds: 40, plays: 2, points: 9,
  rubric: [["Pelaksanaan tugas", 2, "menjawab setiap pertanyaan dengan tepat, dengan informasi yang relevan dan lengkap"], ["Pemahaman budaya", 2, "sebuah perbandingan budaya, atau refleksi tentang perspektif dan produk/praktik, dalam setidaknya satu jawaban"],
    ["Penguasaan bahasa", 3, "beragam kosakata dan struktur, kesalahan yang tidak menghambat"], ["Kefasihan", 2, "pelafalan yang jelas, kecepatan dan intonasi yang wajar"]],
  shape: ["Jawaban", "Akal Budi", "Contoh", "Hubungkan"],
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, ask: smooth(0, 0.15, v) * (1 - smooth(0.85, 1, v)), sweep: smooth(0.2, 0.95, v) }; };
