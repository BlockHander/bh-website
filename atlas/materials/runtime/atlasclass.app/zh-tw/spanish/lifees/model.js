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
  es: { name: "馬德里", es: "en Madrid", meals: [['desayuno', 7.5], ['comida', 14.5], ['merienda', 18], ['cena', 21.5]] },
  us: { name: "一個美國小鎮", es: "en un pueblo de EE. UU.", meals: [['breakfast', 7], ['lunch', 12], ['dinner', 18.5]] },
};
export const hourAt = u => DAY.from + (DAY.to - DAY.from) * smooth(0.04, 0.9, u);
export const clock = h => `${Math.floor(h)}:${String(Math.round((h % 1) * 60) % 60).padStart(2, '0')}`;
export const ESSENTIAL = [
  ["¿Cómo ha cambiado la vida contemporánea en los últimos 20 años?", "過去 20 年來，當代生活有什麼改變？"],
  ["¿Qué impacto tienen los valores culturales y las tradiciones en la vida contemporánea?", "文化價值與傳統對當代生活有什麼影響？"],
];
export const CONTEXTS = ["教育與職涯", "娛樂與媒體", "飲食與健康", "流行文化", "運動與休閒", "旅遊與觀光"];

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
    { line: 2, says: "solo ida（單程）", means: "盧西亞要離開家很長一段時間，也許一去不回" },
    { line: 4, says: "nadie habló（沒有人說話）", means: "家人很難過，或是在壓抑情緒" },
    { line: 3, says: "一盒 tortilla", means: "她的母親透過食物表達關心" },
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
  { es: "Inscríbete en la web antes del 10 de mayo.", en: "5 月 10 日前在網站上報名。" },
  { es: "Recoge tu dorsal el sábado, en el polideportivo.", en: "週六到運動中心領取你的比賽號碼。" },
  { es: "No estrenes zapatillas el día de la carrera.", en: "比賽當天不要穿全新的鞋子。" },
  { es: "Bebe agua antes de tener sed.", en: "在你口渴之前就先喝水。" },
  { es: "Si te mareas, para y avisa a un voluntario.", en: "如果你覺得頭暈，就停下來告訴志工。" },
];
export const STEP_INFER = 2;   // the step whose reason is left unsaid: break new shoes in first
export const guideU = u => STEPS.map((_, i) => smooth(0.04 + 0.15 * i, 0.14 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the subjunctive after doubt and denial ----------
// each trigger and the mood its clause takes; the clause is the same each time
export const DOUBT = [
  { t: "Creo que", mood: 'ind', en: "我認為" }, { t: "No creo que", mood: 'subj', en: "我不認為" },
  { t: "Es verdad que", mood: 'ind', en: "確實" }, { t: "Dudo que", mood: 'subj', en: "我懷疑" },
];
export const CLAUSE = { subj: "el horario", ind: 'es', sub: "sea", rest: 'sano' };
export const MORE_DOUBT = { subj: ["dudar que", "no creer que", "no pensar que", "no es verdad que", "no es cierto que", "negar que", "es posible que", 'quizás'], ind: ["creer que", "pensar que", "es verdad que", "es cierto que", "estar seguro de que", "no dudar que"] };
export const doubtU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, flip: smooth(0.15, 0.35, v) }; };

// ---------- the subjunctive after emotion; one subject takes the infinitive ----------
export const EMOTION = {
  two: { words: ["Me alegra", 'que', 'vengas', "a la fiesta"], en: "我很高興你來參加派對。" },
  one: { words: ["Me alegra", 'venir', "a la fiesta"], en: "我很高興能來參加派對。" },
  triggers: [["me alegra que", "我很高興"], ["siento que", "我很遺憾"], ["me sorprende que", "令我驚訝的是"], ["me molesta que", "讓我困擾的是"], ["tengo miedo de que", "我擔心"], ["es una pena que", "遺憾的是……"]],
};
export const emoU = u => ({ a: smooth(0.06, 0.2, u) * (1 - smooth(0.46, 0.54, u)), b: smooth(0.54, 0.68, u) * (1 - smooth(0.92, 1, u)) });

// ---------- the future and the conditional ----------
export const FUT = ['hablaré', 'hablarás', 'hablará', 'hablaremos', 'hablaréis', 'hablarán'];
export const COND = ['hablaría', 'hablarías', 'hablaría', 'hablaríamos', 'hablaríais', 'hablarían'];
export const PERSONS = ['yo', 'tú', "él, ella, usted", 'nosotros', 'vosotros', "ellos, ustedes"];
export const STEMS = [['tener', 'tendr-'], ['salir', 'saldr-'], ['poder', 'podr-'], ['hacer', 'har-'], ['decir', 'dir-'], ['querer', 'querr-'], ['venir', 'vendr-'], ['saber', 'sabr-']];
export const PLANS = [
  { t: 2, es: "El año que viene estudiaré en Valencia.", en: "明年我會在瓦倫西亞讀書。", kind: 'future' },
  { t: 4, es: "Después buscaré trabajo en un hotel.", en: "然後我會在一家飯店找工作。", kind: 'future' },
  { t: 5.5, es: "Si tuviera dinero, viajaría por Sudamérica.", en: "如果我有錢，我會去南美洲旅行。", kind: 'conditional' },
];
export const futU = u => ({ a: smooth(0.05, 0.18, u), b: smooth(0.24, 0.38, u), c: smooth(0.46, 0.62, u), back: smooth(0.9, 0.98, u) });

// ---------- por and para ----------
export const PORPARA = [
  ['para', 'destination', "Salgo para Lima mañana.", "我明天動身前往利馬。"],
  ['para', "目的（+ 不定式）", "Estudio para ser médica.", "我讀書是為了（要）當醫生。"],
  ['para', 'deadline', "Lo necesito para el lunes.", "我星期一以前需要它。"],
  ['para', 'recipient', "Este regalo es para ti.", "這份禮物是給你的。"],
  ['por', "穿過、沿著", "Paseamos por el centro.", "我們走過市中心。"],
  ['por', 'cause', "Gracias por la invitación.", "謝謝你的邀請。"],
  ['por', "交換、價格", "Pagué diez euros por la entrada.", "我花了十歐元買票。"],
  ['por', 'means', "Hablamos por videollamada.", "我們用視訊通話聊天。"],
];
export const routeU = u => ({ go: smooth(0.06, 0.8, u), back: smooth(0.9, 0.98, u) });

// ---------- 2.A.4 register: how far apart, for whom ----------
export const SITUATIONS = [
  { who: "一位和你同齡的朋友", es: "¿Vienes al partido el sábado?", form: 'tú', gap: 2.6 },
  { who: "考試中錄音的對話者", es: "¿Podría repetir la pregunta, por favor?", form: "usted（或配合問題的形式）", gap: 7 },
  { who: "一位面試官", es: "Le agradezco mucho su tiempo.", form: 'usted', gap: 8.4 },
];

// ---------- 2.B.2 self-correction: the slip stays (it was spoken), the repair follows ----------
export const FIX = { words: ["Ayer", 'fue', 'perdón,', 'fui', "al cine con mis primos"], slip: 1, cue: 2, repair: 3 };
export const fixU = u => ({ slip: smooth(0.06, 0.2, u), cue: smooth(0.34, 0.46, u), repair: smooth(0.46, 0.6, u), back: smooth(0.9, 0.98, u) });
export const FILLERS = ['pues…', 'bueno…', "a ver…", "o sea…", "es decir…", "déjame pensar…"];

// ---------- 2.C.5 citing sources aloud ----------
export const CITES = [
  ["Según la fuente 1, …", "根據來源 1，……"],
  ["Como dice el artículo de…, …", "正如……所寫的文章所說，……"],
  ["En la entrevista que escuché, …", "在我聽的那段訪談中，……"],
  ["Los datos del gráfico muestran que…", "圖表的資料顯示……"],
];
export const citeU = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, on: smooth(0.1, 0.35, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 3.A.2 the cultural comparison: two communities, row by row ----------
export const COMPARE = {
  left: "西班牙的午餐", right: "許多美國高中的午餐",
  rows: [
    { kind: 'product', a: "el menú del día：前菜、主菜、甜點、麵包和一杯飲料，固定價格", b: "托盤午餐或自帶午餐" },
    { kind: 'practice', a: "坐下來吃一個小時或更久，通常是一天中的主餐", b: "在餐廳裡，兩堂課之間大約半小時" },
    { kind: 'perspective', a: "用餐是一段真正的停頓，與他人共享", b: "學校的一天看重上課和活動的時間" },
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
  rubric: [["任務執行", 2, "適當而完整地回答每個問題"], ["文化理解", 2, "至少在一個回答中，有文化比較，或對觀點與產品／習俗的反思"],
    ["語言掌控", 3, "多樣的詞彙和結構，錯誤不妨礙理解"], ["流暢度", 2, "清晰的發音，自然的語速和語調"]],
  shape: ["答案", "理性", "例子", "連結"],
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, ask: smooth(0, 0.15, v) * (1 - smooth(0.85, 1, v)), sweep: smooth(0.2, 0.95, v) }; };
