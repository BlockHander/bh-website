// Contemporary life (CED Unit 5, effective Fall 2026): everything the pages quote and the figure draws. The CED's
// skills and learning objectives are its own; the story, survey, radio report, race guide, sentences and the Q&A are
// written for Atlas, and every number in them is hypothetical (the pages say so). Meal times are typical ranges, not
// rules. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { day: 24, infer: 16, chart: 16, guide: 20, doubt: 20, emotion: 16, future: 16, porpara: 16, register: 18, fix: 16, cite: 18, compare: 18, qa: 24 };
export const STILL = { day: 19, infer: 10, chart: 12, guide: 15, doubt: 8, emotion: 5, future: 12, porpara: 10, register: 14, fix: 11, cite: 14, compare: 15, qa: 4 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'es-ES';

// ---------- the opener: one day, two communities (typical times, hours from midnight) ----------
export const DAY = { from: 6, to: 24 };
// source: https://www.menorca.info/actualidad/dudas-respuestas/2024/07/27/2210965/comes-cenas-esto-dicen-expertos-sobre-horarios-comidas.html (comida ~14–15 h, cena ~21–22 h)
export const MEALS = {
  es: { name: "Madrid", es: "en Madrid", meals: [['desayuno', 7.5], ['comida', 14.5], ['merienda', 18], ['cena', 21.5]] },
  us: { name: "sebuah kota di AS", es: "en un pueblo de EE. UU.", meals: [['breakfast', 7], ['lunch', 12], ['dinner', 18.5]] },
};
export const hourAt = u => DAY.from + (DAY.to - DAY.from) * smooth(0.04, 0.9, u);
export const clock = h => `${Math.floor(h)}:${String(Math.round((h % 1) * 60) % 60).padStart(2, '0')}`;
export const ESSENTIAL = [
  ["¿Cómo ha cambiado la vida contemporánea en los últimos 20 años?", "Bagaimana kehidupan kontemporer berubah dalam 20 tahun terakhir?"],
  ["¿Qué impacto tienen los valores culturales y las tradiciones en la vida contemporánea?", "Dampak apa yang dimiliki nilai dan tradisi budaya terhadap kehidupan kontemporer?"],
];
export const CONTEXTS = ["Pendidikan dan Karier", "Hiburan dan Media", "Makanan dan Kesehatan", "Budaya Pop", "Olahraga dan Waktu Luang", "Perjalanan dan Pariwisata"];

// ---------- 1.C.3 inference: a short narrative written for Atlas ----------
export const STORY = {
  lines: [
    "Lucía dejó la maleta junto a la puerta y miró la cocina por última vez.",
    "La taza de su padre seguía en el mismo sitio, con la cuchara dentro, como cada mañana desde hacía veinte años.",
    "En el móvil, el billete de avión brillaba: solo ida.",
    "Su madre le había preparado un táper con tortilla, «por si la comida del avión no vale nada».",
    "Nadie habló en el coche hasta el aeropuerto.",
    "En la puerta de embarque, su padre la abrazó largo rato y le dijo: «Llámanos cuando llegues, aunque sea tarde».",
  ],
  // what the text never says, and the lines that show it
  infer: [
    { line: 2, says: "solo ida (sekali jalan)", means: "Lucía meninggalkan rumah untuk waktu lama, mungkin selamanya" },
    { line: 4, says: "nadie habló (tak ada yang bicara)", means: "keluarga itu sedih, atau menahan perasaan" },
    { line: 3, says: "sekotak tortilla", means: "ibunya menunjukkan kepeduliannya lewat makanan" },
  ],
};
export const inferU = u => ({ clue: smooth(0.06, 0.2, u), more: smooth(0.28, 0.44, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.C.2 conclusions: an audio report with a chart (both hypothetical, Córdoba, Argentina) ----------
export const SPORT = {
  title: "Jóvenes que hacen deporte al menos tres veces por semana", place: "una encuesta a 1.200 jóvenes de Córdoba, Argentina (hipotética)", n: 1200,
  rows: [["12 a 14 años", 71], ["15 a 17 años", 54], ["18 a 20 años", 38], ["21 a 24 años", 31]],
};
export const REPORT = [
  ['A', "Según una encuesta a mil doscientos jóvenes cordobeses, el deporte se abandona con la edad: siete de cada diez chicos de doce a catorce años entrenan tres veces por semana; a los veinte, menos de cuatro."],
  ['B', "Yo jugaba al vóley en el club del barrio. Cuando empecé la facultad y a trabajar los fines de semana en un bar, ya no me daban los tiempos."],
  ['A', "Los entrenadores proponen clubes con horarios nocturnos y equipos mixtos para adultos jóvenes. Algunos ya tienen lista de espera."],
];
export const REPORT_LANG = 'es-AR';   // a reporter and a young woman from Córdoba: Argentine Spanish (the Córdoba accent)
export const chartU = u => SPORT.rows.map((_, i) => smooth(0.04 + 0.1 * i, 0.16 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- instructional guidance: before your first fun run (written for Atlas) ----------
export const STEPS = [
  { es: "Inscríbete en la web antes del 10 de mayo.", en: "Daftar di situs web sebelum 10 Mei." },
  { es: "Recoge tu dorsal el sábado, en el polideportivo.", en: "Ambil nomor lombamu hari Sabtu di pusat olahraga." },
  { es: "No estrenes zapatillas el día de la carrera.", en: "Jangan memakai sepatu yang benar-benar baru pada hari lomba." },
  { es: "Bebe agua antes de tener sed.", en: "Minumlah air sebelum kamu haus." },
  { es: "Si te mareas, para y avisa a un voluntario.", en: "Jika kamu merasa pusing, berhentilah dan beri tahu seorang relawan." },
];
export const STEP_INFER = 2;   // the step whose reason is left unsaid: break new shoes in first
export const guideU = u => STEPS.map((_, i) => smooth(0.04 + 0.15 * i, 0.14 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the subjunctive after doubt and denial ----------
// each trigger and the mood its clause takes; the clause is the same each time
export const DOUBT = [
  { t: "Creo que", mood: 'ind', en: "Saya pikir bahwa" }, { t: "No creo que", mood: 'subj', en: "Saya tidak mengira bahwa" },
  { t: "Es verdad que", mood: 'ind', en: "Memang benar bahwa" }, { t: "Dudo que", mood: 'subj', en: "Saya meragukan bahwa" },
];
export const CLAUSE = { subj: "el horario", ind: 'es', sub: "sea", rest: 'sano' };
export const MORE_DOUBT = { subj: ["dudar que", "no creer que", "no pensar que", "no es verdad que", "no es cierto que", "negar que", "es posible que", 'quizás'], ind: ["creer que", "pensar que", "es verdad que", "es cierto que", "estar seguro de que", "no dudar que"] };
export const doubtU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, flip: smooth(0.15, 0.35, v) }; };

// ---------- the subjunctive after emotion; one subject takes the infinitive ----------
export const EMOTION = {
  two: { words: ["Me alegra", 'que', 'vengas', "a la fiesta"], en: "Aku senang (bahwa) kamu datang ke pesta." },
  one: { words: ["Me alegra", 'venir', "a la fiesta"], en: "Aku senang bisa datang ke pesta." },
  triggers: [["me alegra que", "Aku senang bahwa"], ["siento que", "Aku menyesal bahwa"], ["me sorprende que", "Aku heran bahwa"], ["me molesta que", "Aku terganggu bahwa"], ["tengo miedo de que", "Aku takut bahwa"], ["es una pena que", "sayang sekali bahwa"]],
};
export const emoU = u => ({ a: smooth(0.06, 0.2, u) * (1 - smooth(0.46, 0.54, u)), b: smooth(0.54, 0.68, u) * (1 - smooth(0.92, 1, u)) });

// ---------- the future and the conditional ----------
export const FUT = ['hablaré', 'hablarás', 'hablará', 'hablaremos', 'hablaréis', 'hablarán'];
export const COND = ['hablaría', 'hablarías', 'hablaría', 'hablaríamos', 'hablaríais', 'hablarían'];
export const PERSONS = ['yo', 'tú', "él, ella, usted", 'nosotros', 'vosotros', "ellos, ustedes"];
export const STEMS = [['tener', 'tendr-'], ['salir', 'saldr-'], ['poder', 'podr-'], ['hacer', 'har-'], ['decir', 'dir-'], ['querer', 'querr-'], ['venir', 'vendr-'], ['saber', 'sabr-']];
export const PLANS = [
  { t: 2, es: "El año que viene estudiaré en Valencia.", en: "Tahun depan aku akan belajar di Valencia.", kind: 'future' },
  { t: 4, es: "Después buscaré trabajo en un hotel.", en: "Lalu saya akan mencari pekerjaan di sebuah hotel.", kind: 'future' },
  { t: 5.5, es: "Si tuviera dinero, viajaría por Sudamérica.", en: "Seandainya aku punya uang, aku akan bepergian keliling Amerika Selatan.", kind: 'conditional' },
];
export const futU = u => ({ a: smooth(0.05, 0.18, u), b: smooth(0.24, 0.38, u), c: smooth(0.46, 0.62, u), back: smooth(0.9, 0.98, u) });

// ---------- por and para ----------
export const PORPARA = [
  ['para', 'destination', "Salgo para Lima mañana.", "Besok aku berangkat ke Lima."],
  ['para', "tujuan (+ infinitif)", "Estudio para ser médica.", "Aku belajar (agar) menjadi dokter."],
  ['para', 'deadline', "Lo necesito para el lunes.", "Aku membutuhkannya paling lambat hari Senin."],
  ['para', 'recipient', "Este regalo es para ti.", "Hadiah ini untukmu."],
  ['por', "melalui, menyusuri", "Paseamos por el centro.", "Kami berjalan melalui pusat kota."],
  ['por', 'cause', "Gracias por la invitación.", "Terima kasih atas undangannya."],
  ['por', "pertukaran, harga", "Pagué diez euros por la entrada.", "Aku membayar sepuluh euro untuk tiketnya."],
  ['por', 'means', "Hablamos por videollamada.", "Kami berbicara lewat panggilan video."],
];
export const routeU = u => ({ go: smooth(0.06, 0.8, u), back: smooth(0.9, 0.98, u) });

// ---------- 2.A.4 register: how far apart, for whom ----------
export const SITUATIONS = [
  { who: "seorang teman seusiamu", es: "¿Vienes al partido el sábado?", form: 'tú', gap: 2.6 },
  { who: "lawan bicara yang direkam pada ujian", es: "¿Podría repetir la pregunta, por favor?", form: "usted (atau sesuaikan dengan pertanyaan)", gap: 7 },
  { who: "seorang pewawancara kerja", es: "Le agradezco mucho su tiempo.", form: 'usted', gap: 8.4 },
];

// ---------- 2.B.2 self-correction: the slip stays (it was spoken), the repair follows ----------
export const FIX = { words: ["Ayer", 'fue', 'perdón,', 'fui', "al cine con mis primos"], slip: 1, cue: 2, repair: 3 };
export const fixU = u => ({ slip: smooth(0.06, 0.2, u), cue: smooth(0.34, 0.46, u), repair: smooth(0.46, 0.6, u), back: smooth(0.9, 0.98, u) });
export const FILLERS = ['pues…', 'bueno…', "a ver…", "o sea…", "es decir…", "déjame pensar…"];

// ---------- 2.C.5 citing sources aloud ----------
export const CITES = [
  ["Según la fuente 1, …", "Menurut sumber 1, …"],
  ["Como dice el artículo de…, …", "Seperti dikatakan artikel oleh …, …"],
  ["En la entrevista que escuché, …", "Dalam wawancara yang saya dengarkan, …"],
  ["Los datos del gráfico muestran que…", "Data pada bagan menunjukkan bahwa …"],
];
export const citeU = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, on: smooth(0.1, 0.35, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 3.A.2 the cultural comparison: two communities, row by row ----------
export const COMPARE = {
  left: "makan siang di Spanyol", right: "makan siang di banyak SMA di AS",
  rows: [
    { kind: 'product', a: "el menú del día: hidangan pertama, hidangan kedua, pencuci mulut, roti, dan minuman dengan harga tetap", b: "makan siang di nampan atau bekal" },
    { kind: 'practice', a: "duduk selama satu jam atau lebih, sering kali makan utama hari itu", b: "sekitar setengah jam di kafetaria, di antara jam pelajaran" },
    { kind: 'perspective', a: "makan adalah jeda sungguhan, dibagi bersama orang lain", b: "hari sekolah menghargai waktu untuk pelajaran dan kegiatan" },
  ],
};
export const compareU = u => COMPARE.rows.map((_, i) => smooth(0.06 + 0.24 * i, 0.22 + 0.24 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the Project Q&A (CED p. 91, scoring guidelines pp. 128–131) ----------
export const QA = {
  intro: [['A', "Gracias por tu presentación sobre la música y los jóvenes. Te voy a hacer cuatro preguntas."]],
  qs: [
    "¿Cómo encontraste la información para tu presentación?",
    "¿Qué aspecto de esa música te parece más importante para los jóvenes de esa comunidad?",
    "¿En qué se parece o se diferencia de la música que escuchan los jóvenes de tu comunidad?",
    "¿Crees que esa música seguirá siendo importante dentro de veinte años? ¿Por qué?",
  ],
  seconds: 40, plays: 2, points: 9,
  rubric: [["Pelaksanaan tugas", 2, "jawab setiap pertanyaan dengan tepat dan lengkap"], ["Pemahaman budaya", 2, "sebuah perbandingan budaya, atau refleksi tentang perspektif dan produk/praktik, dalam setidaknya satu jawaban"],
    ["Penguasaan bahasa", 3, "beragam kosakata dan struktur, kesalahan yang tidak menghambat"], ["Kefasihan", 2, "pelafalan yang jelas, kecepatan dan intonasi yang wajar"]],
  shape: ["Jawaban", "Akal Budi", "Contoh", "Hubungkan"],
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, ask: smooth(0, 0.15, v) * (1 - smooth(0.85, 1, v)), sweep: smooth(0.2, 0.95, v) }; };
