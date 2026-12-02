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
  us: { name: "một thị trấn Mỹ", es: "en un pueblo de EE. UU.", meals: [['breakfast', 7], ['lunch', 12], ['dinner', 18.5]] },
};
export const hourAt = u => DAY.from + (DAY.to - DAY.from) * smooth(0.04, 0.9, u);
export const clock = h => `${Math.floor(h)}:${String(Math.round((h % 1) * 60) % 60).padStart(2, '0')}`;
export const ESSENTIAL = [
  ["¿Cómo ha cambiado la vida contemporánea en los últimos 20 años?", "Đời sống đương đại đã thay đổi như thế nào trong 20 năm qua?"],
  ["¿Qué impacto tienen los valores culturales y las tradiciones en la vida contemporánea?", "Các giá trị và truyền thống văn hóa có tác động gì đến đời sống đương đại?"],
];
export const CONTEXTS = ["Giáo dục và Nghề nghiệp", "Giải trí và Truyền thông", "Ẩm thực và Sức khỏe", "Văn hóa đại chúng", "Thể thao và Giải trí", "Du lịch"];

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
    { line: 2, says: "solo ida (một chiều)", means: "Lucía rời nhà trong một thời gian dài, có lẽ mãi mãi" },
    { line: 4, says: "nadie habló (không ai nói)", means: "gia đình buồn, hoặc đang kìm nén cảm xúc" },
    { line: 3, says: "một hộp đựng tortilla", means: "mẹ cô thể hiện sự chăm sóc qua đồ ăn" },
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
  { es: "Inscríbete en la web antes del 10 de mayo.", en: "Hãy đăng ký trên trang web trước ngày 10 tháng 5." },
  { es: "Recoge tu dorsal el sábado, en el polideportivo.", en: "Hãy nhận số báo danh cuộc đua vào thứ Bảy tại trung tâm thể thao." },
  { es: "No estrenes zapatillas el día de la carrera.", en: "Đừng mang giày mới tinh vào ngày đua." },
  { es: "Bebe agua antes de tener sed.", en: "Hãy uống nước trước khi bạn khát." },
  { es: "Si te mareas, para y avisa a un voluntario.", en: "Nếu bạn thấy choáng váng, hãy dừng lại và báo cho một tình nguyện viên." },
];
export const STEP_INFER = 2;   // the step whose reason is left unsaid: break new shoes in first
export const guideU = u => STEPS.map((_, i) => smooth(0.04 + 0.15 * i, 0.14 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the subjunctive after doubt and denial ----------
// each trigger and the mood its clause takes; the clause is the same each time
export const DOUBT = [
  { t: "Creo que", mood: 'ind', en: "Tôi nghĩ rằng" }, { t: "No creo que", mood: 'subj', en: "Tôi không nghĩ rằng" },
  { t: "Es verdad que", mood: 'ind', en: "Đúng là" }, { t: "Dudo que", mood: 'subj', en: "Tôi nghi ngờ rằng" },
];
export const CLAUSE = { subj: "el horario", ind: 'es', sub: "sea", rest: 'sano' };
export const MORE_DOUBT = { subj: ["dudar que", "no creer que", "no pensar que", "no es verdad que", "no es cierto que", "negar que", "es posible que", 'quizás'], ind: ["creer que", "pensar que", "es verdad que", "es cierto que", "estar seguro de que", "no dudar que"] };
export const doubtU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, flip: smooth(0.15, 0.35, v) }; };

// ---------- the subjunctive after emotion; one subject takes the infinitive ----------
export const EMOTION = {
  two: { words: ["Me alegra", 'que', 'vengas', "a la fiesta"], en: "Tôi vui vì bạn sẽ đến bữa tiệc." },
  one: { words: ["Me alegra", 'venir', "a la fiesta"], en: "Tôi vui vì được đến bữa tiệc." },
  triggers: [["me alegra que", "Tôi vui là"], ["siento que", "Tôi tiếc là"], ["me sorprende que", "điều làm tôi ngạc nhiên là"], ["me molesta que", "điều làm tôi phiền là"], ["tengo miedo de que", "tôi sợ rằng"], ["es una pena que", "thật đáng tiếc rằng"]],
};
export const emoU = u => ({ a: smooth(0.06, 0.2, u) * (1 - smooth(0.46, 0.54, u)), b: smooth(0.54, 0.68, u) * (1 - smooth(0.92, 1, u)) });

// ---------- the future and the conditional ----------
export const FUT = ['hablaré', 'hablarás', 'hablará', 'hablaremos', 'hablaréis', 'hablarán'];
export const COND = ['hablaría', 'hablarías', 'hablaría', 'hablaríamos', 'hablaríais', 'hablarían'];
export const PERSONS = ['yo', 'tú', "él, ella, usted", 'nosotros', 'vosotros', "ellos, ustedes"];
export const STEMS = [['tener', 'tendr-'], ['salir', 'saldr-'], ['poder', 'podr-'], ['hacer', 'har-'], ['decir', 'dir-'], ['querer', 'querr-'], ['venir', 'vendr-'], ['saber', 'sabr-']];
export const PLANS = [
  { t: 2, es: "El año que viene estudiaré en Valencia.", en: "Năm sau tôi sẽ học ở Valencia.", kind: 'future' },
  { t: 4, es: "Después buscaré trabajo en un hotel.", en: "Rồi tôi sẽ tìm việc ở một khách sạn.", kind: 'future' },
  { t: 5.5, es: "Si tuviera dinero, viajaría por Sudamérica.", en: "Nếu có tiền, tôi sẽ đi du lịch khắp Nam Mỹ.", kind: 'conditional' },
];
export const futU = u => ({ a: smooth(0.05, 0.18, u), b: smooth(0.24, 0.38, u), c: smooth(0.46, 0.62, u), back: smooth(0.9, 0.98, u) });

// ---------- por and para ----------
export const PORPARA = [
  ['para', 'destination', "Salgo para Lima mañana.", "Ngày mai tôi đi Lima."],
  ['para', "mục đích (+ động từ nguyên mẫu)", "Estudio para ser médica.", "Tôi học để trở thành bác sĩ."],
  ['para', 'deadline', "Lo necesito para el lunes.", "Tôi cần nó trước thứ Hai."],
  ['para', 'recipient', "Este regalo es para ti.", "Món quà này dành cho bạn."],
  ['por', "xuyên qua, dọc theo", "Paseamos por el centro.", "Chúng tôi đi bộ qua khu trung tâm."],
  ['por', 'cause', "Gracias por la invitación.", "Cảm ơn vì lời mời."],
  ['por', "trao đổi, giá cả", "Pagué diez euros por la entrada.", "Tôi trả mười euro cho tấm vé."],
  ['por', 'means', "Hablamos por videollamada.", "Chúng tôi nói chuyện bằng cuộc gọi video."],
];
export const routeU = u => ({ go: smooth(0.06, 0.8, u), back: smooth(0.9, 0.98, u) });

// ---------- 2.A.4 register: how far apart, for whom ----------
export const SITUATIONS = [
  { who: "một người bạn cùng tuổi", es: "¿Vienes al partido el sábado?", form: 'tú', gap: 2.6 },
  { who: "người đối thoại được ghi âm trong kỳ thi", es: "¿Podría repetir la pregunta, por favor?", form: "usted (hoặc theo câu hỏi)", gap: 7 },
  { who: "một người phỏng vấn tuyển dụng", es: "Le agradezco mucho su tiempo.", form: 'usted', gap: 8.4 },
];

// ---------- 2.B.2 self-correction: the slip stays (it was spoken), the repair follows ----------
export const FIX = { words: ["Ayer", 'fue', 'perdón,', 'fui', "al cine con mis primos"], slip: 1, cue: 2, repair: 3 };
export const fixU = u => ({ slip: smooth(0.06, 0.2, u), cue: smooth(0.34, 0.46, u), repair: smooth(0.46, 0.6, u), back: smooth(0.9, 0.98, u) });
export const FILLERS = ['pues…', 'bueno…', "a ver…", "o sea…", "es decir…", "déjame pensar…"];

// ---------- 2.C.5 citing sources aloud ----------
export const CITES = [
  ["Según la fuente 1, …", "Theo nguồn 1, …"],
  ["Como dice el artículo de…, …", "Như bài báo của … nói, …"],
  ["En la entrevista que escuché, …", "Trong cuộc phỏng vấn mà tôi đã nghe, …"],
  ["Los datos del gráfico muestran que…", "Dữ liệu của biểu đồ cho thấy …"],
];
export const citeU = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, on: smooth(0.1, 0.35, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 3.A.2 the cultural comparison: two communities, row by row ----------
export const COMPARE = {
  left: "bữa trưa ở Tây Ban Nha", right: "bữa trưa ở nhiều trường trung học Mỹ",
  rows: [
    { kind: 'product', a: "el menú del día: món đầu, món chính, tráng miệng, bánh mì và đồ uống với giá cố định", b: "một bữa trưa khay hoặc một bữa trưa mang theo" },
    { kind: 'practice', a: "ngồi xuống một giờ hoặc hơn, thường là bữa chính trong ngày", b: "khoảng nửa tiếng trong căng-tin, giữa các tiết học" },
    { kind: 'perspective', a: "bữa ăn là một quãng nghỉ thật sự, được chia sẻ với người khác", b: "ngày học coi trọng thời gian cho các tiết học và hoạt động" },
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
  rubric: [["Thực hiện nhiệm vụ", 2, "trả lời mỗi câu hỏi một cách phù hợp và đầy đủ"], ["Hiểu biết văn hóa", 2, "một sự so sánh văn hóa, hoặc một suy ngẫm về các quan điểm và sản phẩm/thực hành, trong ít nhất một câu trả lời"],
    ["Kiểm soát ngôn ngữ", 3, "vốn từ và cấu trúc đa dạng, lỗi không gây cản trở"], ["Độ lưu loát", 2, "phát âm rõ ràng, tốc độ và ngữ điệu tự nhiên"]],
  shape: ["Đáp án", "Lý trí", "Ví dụ", "Kết nối"],
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, ask: smooth(0, 0.15, v) * (1 - smooth(0.85, 1, v)), sweep: smooth(0.2, 0.95, v) }; };
