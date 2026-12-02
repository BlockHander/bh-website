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
  es: { name: "마드리드", es: "en Madrid", meals: [['desayuno', 7.5], ['comida', 14.5], ['merienda', 18], ['cena', 21.5]] },
  us: { name: "미국 소도시", es: "en un pueblo de EE. UU.", meals: [['breakfast', 7], ['lunch', 12], ['dinner', 18.5]] },
};
export const hourAt = u => DAY.from + (DAY.to - DAY.from) * smooth(0.04, 0.9, u);
export const clock = h => `${Math.floor(h)}:${String(Math.round((h % 1) * 60) % 60).padStart(2, '0')}`;
export const ESSENTIAL = [
  ["¿Cómo ha cambiado la vida contemporánea en los últimos 20 años?", "현대 생활은 지난 20년 동안 어떻게 변했는가?"],
  ["¿Qué impacto tienen los valores culturales y las tradiciones en la vida contemporánea?", "문화적 가치와 전통은 현대 생활에 어떤 영향을 미치는가?"],
];
export const CONTEXTS = ["교육과 진로", "오락과 미디어", "음식과 건강", "대중문화", "스포츠와 여가", "여행과 관광"];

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
    { line: 2, says: "solo ida (편도)", means: "루시아는 오랫동안, 어쩌면 영영 집을 떠난다" },
    { line: 4, says: "nadie habló (아무도 말하지 않았다)", means: "가족은 슬퍼하거나 감정을 참고 있습니다" },
    { line: 3, says: "토르티야 한 통", means: "어머니는 음식으로 마음을 보여 준다" },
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
  { es: "Inscríbete en la web antes del 10 de mayo.", en: "5월 10일 전에 웹사이트에서 신청하세요." },
  { es: "Recoge tu dorsal el sábado, en el polideportivo.", en: "토요일에 스포츠 센터에서 대회 번호표를 받으세요." },
  { es: "No estrenes zapatillas el día de la carrera.", en: "경주 당일에는 새 신발을 신지 마세요." },
  { es: "Bebe agua antes de tener sed.", en: "목마르기 전에 물을 마시세요." },
  { es: "Si te mareas, para y avisa a un voluntario.", en: "어지러우면 멈추고 자원봉사자에게 알리세요." },
];
export const STEP_INFER = 2;   // the step whose reason is left unsaid: break new shoes in first
export const guideU = u => STEPS.map((_, i) => smooth(0.04 + 0.15 * i, 0.14 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the subjunctive after doubt and denial ----------
// each trigger and the mood its clause takes; the clause is the same each time
export const DOUBT = [
  { t: "Creo que", mood: 'ind', en: "나는 ~라고 생각한다" }, { t: "No creo que", mood: 'subj', en: "나는 ~라고 생각하지 않는다" },
  { t: "Es verdad que", mood: 'ind', en: "~는 사실이다" }, { t: "Dudo que", mood: 'subj', en: "나는 ~인지 의심스럽다" },
];
export const CLAUSE = { subj: "el horario", ind: 'es', sub: "sea", rest: 'sano' };
export const MORE_DOUBT = { subj: ["dudar que", "no creer que", "no pensar que", "no es verdad que", "no es cierto que", "negar que", "es posible que", 'quizás'], ind: ["creer que", "pensar que", "es verdad que", "es cierto que", "estar seguro de que", "no dudar que"] };
export const doubtU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, flip: smooth(0.15, 0.35, v) }; };

// ---------- the subjunctive after emotion; one subject takes the infinitive ----------
export const EMOTION = {
  two: { words: ["Me alegra", 'que', 'vengas', "a la fiesta"], en: "네가 파티에 와서 기쁘다." },
  one: { words: ["Me alegra", 'venir', "a la fiesta"], en: "나는 파티에 가서 기쁘다." },
  triggers: [["me alegra que", "...해서 기쁘다"], ["siento que", "...해서 유감이다"], ["me sorprende que", "...라서 놀랍다"], ["me molesta que", "...라서 거슬린다"], ["tengo miedo de que", "...일까 봐 두렵다"], ["es una pena que", "~라니 유감이다"]],
};
export const emoU = u => ({ a: smooth(0.06, 0.2, u) * (1 - smooth(0.46, 0.54, u)), b: smooth(0.54, 0.68, u) * (1 - smooth(0.92, 1, u)) });

// ---------- the future and the conditional ----------
export const FUT = ['hablaré', 'hablarás', 'hablará', 'hablaremos', 'hablaréis', 'hablarán'];
export const COND = ['hablaría', 'hablarías', 'hablaría', 'hablaríamos', 'hablaríais', 'hablarían'];
export const PERSONS = ['yo', 'tú', "él, ella, usted", 'nosotros', 'vosotros', "ellos, ustedes"];
export const STEMS = [['tener', 'tendr-'], ['salir', 'saldr-'], ['poder', 'podr-'], ['hacer', 'har-'], ['decir', 'dir-'], ['querer', 'querr-'], ['venir', 'vendr-'], ['saber', 'sabr-']];
export const PLANS = [
  { t: 2, es: "El año que viene estudiaré en Valencia.", en: "내년에 나는 발렌시아에서 공부할 것이다.", kind: 'future' },
  { t: 4, es: "Después buscaré trabajo en un hotel.", en: "그다음 나는 호텔에서 일자리를 찾을 것이다.", kind: 'future' },
  { t: 5.5, es: "Si tuviera dinero, viajaría por Sudamérica.", en: "돈이 있다면 나는 남아메리카를 여행할 텐데.", kind: 'conditional' },
];
export const futU = u => ({ a: smooth(0.05, 0.18, u), b: smooth(0.24, 0.38, u), c: smooth(0.46, 0.62, u), back: smooth(0.9, 0.98, u) });

// ---------- por and para ----------
export const PORPARA = [
  ['para', 'destination', "Salgo para Lima mañana.", "나는 내일 리마로 떠난다."],
  ['para', "목적(+ 동사원형)", "Estudio para ser médica.", "나는 의사가 되기 위해 공부한다."],
  ['para', 'deadline', "Lo necesito para el lunes.", "월요일까지 그것이 필요하다."],
  ['para', 'recipient', "Este regalo es para ti.", "이 선물은 너를 위한 것이다."],
  ['por', "~를 지나, ~를 따라", "Paseamos por el centro.", "우리는 시내를 걸어 다녔다."],
  ['por', 'cause', "Gracias por la invitación.", "초대해 줘서 고마워."],
  ['por', "교환, 가격", "Pagué diez euros por la entrada.", "나는 표 값으로 10유로를 냈다."],
  ['por', 'means', "Hablamos por videollamada.", "우리는 화상 통화로 이야기했다."],
];
export const routeU = u => ({ go: smooth(0.06, 0.8, u), back: smooth(0.9, 0.98, u) });

// ---------- 2.A.4 register: how far apart, for whom ----------
export const SITUATIONS = [
  { who: "또래 친구", es: "¿Vienes al partido el sábado?", form: 'tú', gap: 2.6 },
  { who: "시험에서 녹음된 대화 상대", es: "¿Podría repetir la pregunta, por favor?", form: "usted (또는 질문에 맞춘 형태)", gap: 7 },
  { who: "면접관", es: "Le agradezco mucho su tiempo.", form: 'usted', gap: 8.4 },
];

// ---------- 2.B.2 self-correction: the slip stays (it was spoken), the repair follows ----------
export const FIX = { words: ["Ayer", 'fue', 'perdón,', 'fui', "al cine con mis primos"], slip: 1, cue: 2, repair: 3 };
export const fixU = u => ({ slip: smooth(0.06, 0.2, u), cue: smooth(0.34, 0.46, u), repair: smooth(0.46, 0.6, u), back: smooth(0.9, 0.98, u) });
export const FILLERS = ['pues…', 'bueno…', "a ver…", "o sea…", "es decir…", "déjame pensar…"];

// ---------- 2.C.5 citing sources aloud ----------
export const CITES = [
  ["Según la fuente 1, …", "자료 1에 따르면, …"],
  ["Como dice el artículo de…, …", "…가 쓴 기사에서 말하듯이, …"],
  ["En la entrevista que escuché, …", "내가 들은 인터뷰에서는, …"],
  ["Los datos del gráfico muestran que…", "차트의 자료는 …를 보여 줍니다"],
];
export const citeU = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, on: smooth(0.1, 0.35, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 3.A.2 the cultural comparison: two communities, row by row ----------
export const COMPARE = {
  left: "스페인의 점심 식사", right: "미국 많은 고등학교의 점심",
  rows: [
    { kind: 'product', a: "el menú del día: 첫 번째 코스, 두 번째 코스, 후식, 빵, 음료가 정해진 가격에 나옴", b: "식판 점심이나 도시락" },
    { kind: 'practice', a: "한 시간 이상 앉아서 먹으며, 대개 하루의 주 식사", b: "수업 사이에 구내식당에서 반 시간쯤" },
    { kind: 'perspective', a: "식사가 다른 사람과 나누는 진짜 휴식이다", b: "학교 일과는 수업과 활동의 시간을 중시함" },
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
  rubric: [["과제 수행", 2, "각 질문에 알맞고 충분하게 답하기"], ["문화 이해", 2, "적어도 한 답에서 문화 비교, 또는 관점과 산물/실천에 대한 성찰"],
    ["언어 통제", 3, "다양한 어휘와 구조, 이해를 방해하지 않는 오류"], ["유창성", 2, "또렷한 발음, 자연스러운 속도와 억양"]],
  shape: ["정답", "이성", "예시", "연결"],
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, ask: smooth(0, 0.15, v) * (1 - smooth(0.85, 1, v)), sweep: smooth(0.2, 0.95, v) }; };
