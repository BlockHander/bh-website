// Families and communities (CED Unit 1, effective Fall 2026): everything the pages quote and the figure draws. The
// CED's skills and learning objectives are its own; the article, flyer, radio report, survey and family are written
// for Atlas and hypothetical, and the pages say so. Each scene reads one clock (seconds); with reduced motion each holds
// its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, ppp: 15, read: 16, chart: 16, agree: 20, board: 18, tree: 20, gustar: 16, gap: 16, stress: 18, qa: 20, sets: 16 };
export const STILL = { map: 18, ppp: 11, read: 9, chart: 12, agree: 18, board: 7, tree: 9, gustar: 12, gap: 11, stress: 4, qa: 9, sets: 11 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'es-ES';

// ---------- the course (CED pp. 6, 11–13, 89) ----------
export const UNITS = ["가족과 공동체", "언어와 문화", "예술과 창의성", "과학과 기술", "현대 생활", "세계적 맥락"];
export const MODES = [
  { key: 'interpretive', name: "해석적", does: "읽고 들은 것을 이해하기: 기사, 차트, 문학 텍스트, 음성 보도, 인터뷰" },
  { key: 'interpersonal', name: "상호적", does: "누군가와 주고받기: 시험에서는 프로젝트 질의응답" },
  { key: 'presentational', name: "표현적", does: "청중을 위해 말하거나 쓰기: 프로젝트 발표와 논증 에세이" },
];
// Spanish is an official language in these 20 countries and in Puerto Rico (a US territory); names as world/geo.js has them
export const HISPANIC = ["스페인", 'Mexico', "과테말라", "온두라스", "엘살바도르", "니카라과", "코스타리카", "파나마", "쿠바", 'Dominican Rep.',
  "푸에르토리코", "콜롬비아", "베네수엘라", "에콰도르", "페루", "볼리비아", "칠레", "아르헨티나", "파라과이", "우루과이", 'Eq. Guinea'];
export const COUNTRIES = HISPANIC.length - 1;
// the opener lights the Spanish-speaking world a region at a time
export const REGIONS = [
  { name: "스페인", es: "España", has: ["스페인"] },
  { name: 'Mexico', es: "México", has: ['Mexico'] },
  { name: "중앙아메리카", es: "Centroamérica", has: ["과테말라", "온두라스", "엘살바도르", "니카라과", "코스타리카", "파나마"] },
  { name: "카리브해", es: "el Caribe", has: ["쿠바", 'Dominican Rep.', "푸에르토리코"] },
  { name: "안데스", es: "los Andes", has: ["콜롬비아", "베네수엘라", "에콰도르", "페루", "볼리비아", "칠레"] },
  { name: "남부 원뿔 지역", es: "el Cono Sur", has: ["아르헨티나", "파라과이", "우루과이"] },
  { name: 'Equatorial Guinea', es: "Guinea Ecuatorial", has: ['Eq. Guinea'] },
];
export const mapU = u => REGIONS.map((_, i) => smooth(0.04 + 0.1 * i, 0.12 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const regionNow = u => { const r = mapU(u); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };

// ---------- 3.A.1 products, practices, perspectives (CED p. 6), with one example ----------
export const PPP = [
  { key: 'product', name: "생성물", es: 'producto', def: "유형 또는 무형의 인공물: 의복, 도구, 음식, 기념물, 미술 작품, 이야기", eg: "긴 일요일 식사와 그 요리" },
  { key: 'practice', name: "연습", es: 'práctica', def: "사회적 행동의 패턴: 사람들이 인사하고, 어울리고, 기념하는 방식", eg: "la sobremesa: 식사가 끝난 뒤 식탁에 남아 이야기하기" },
  { key: 'perspective', name: "관점", es: 'perspectiva', def: "산물과 실천 밑에 있는 가치, 믿음, 태도", eg: "가족과 함께하는 시간은 서둘러 다음 일로 가는 것보다 값지다" },
];
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.4, u), c: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.B.1 / 1.A.1 an article, written for Atlas (a hypothetical family) ----------
export const ARTICLE = {
  title: "Tres generaciones bajo un mismo techo",
  lines: [
    "En un piso del barrio de San Isidro viven tres generaciones de la familia Romero: los abuelos, Carmen y Luis; su hija Elena con su esposo, y los dos hijos de la pareja.",
    "Para ellos, vivir juntos no es un sacrificio, sino una manera de cuidarse unos a otros.",
    "Elena y su esposo trabajan hasta las siete de la tarde.",
    "Mientras tanto, la abuela recoge a los niños del colegio y los ayuda con los deberes.",
    "Luis, el abuelo, se encarga de la compra y conoce a todos los vendedores del mercado.",
    "Los gastos de la casa se dividen entre las dos parejas.",
    "Los domingos, la comida familiar empieza a las dos y la sobremesa a veces dura hasta las seis.",
    "«Aquí nadie está solo», dice Carmen. «Eso no se paga con dinero».",
  ],
  main: 1, details: [2, 3, 4, 5, 6],
};
// ---------- 1.B.1 promotional material, written for Atlas (a hypothetical community center) ----------
export const FLYER = {
  lines: [
    "Centro Comunitario La Ceiba",
    "Taller de cocina entre generaciones",
    "¿Tu abuela prepara el mejor arroz con pollo del barrio? ¡Que te enseñe la receta!",
    "Abuelos y nietos cocinan juntos platos de familia y los comparten al final.",
    "Sábados de 10:00 a 12:00 · del 4 al 25 de octubre",
    "Gratis. Inscripciones en la recepción o al 555 01 23.",
    "Plazas limitadas: 12 parejas de abuelo y nieto.",
  ],
  purpose: 2, pairs: 12,
};
export const readU = u => ({ main: smooth(0.06, 0.2, u), det: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.A.1 audio and chart: a radio report from Mexico with a survey (both hypothetical) ----------
export const SURVEY = {
  title: "¿Qué hacen las familias los domingos?", n: 800, place: "una encuesta a 800 familias de Puebla (hipotética)",
  rows: [["comer juntos", 64], ["visitar a otros parientes", 41], ["ir al parque o al mercado", 33], ["actividades del barrio", 23], ["hacer deporte", 18]],
};
export const REPORT = [
  ['A', "Buenas tardes. Según una encuesta reciente a ochocientas familias de Puebla, el domingo sigue siendo el día de la familia."],
  ['A', "Casi dos de cada tres familias dicen que su actividad principal es comer juntos."],
  ['B', "En mi casa la comida del domingo es sagrada. Vienen mis hermanos, mis sobrinos, todos. Y después, si hace buen tiempo, vamos al parque."],
  ['A', "Lo que sorprende es lo poco que participan en las actividades del barrio: menos de una familia de cada cuatro."],
  ['B', "Es que entre semana trabajamos mucho. El domingo queremos estar con los nuestros, sin horarios."],
];
export const REPORT_LANG = 'es-MX';   // the reporter and the resident speak Mexican Spanish
export const chartU = u => SURVEY.rows.map((_, i) => smooth(0.04 + 0.08 * i, 0.16 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const CHART_KEY = 3;   // the row the report singles out: the barrio's activities, under a quarter

// ---------- 2.A.1 agreement: article, noun, adjective and verb, in four forms ----------
// g: gender (m/f), n: number (s/p). The noun changes first; the others follow it.
export const FORMS = [
  { words: ["El", 'abuelo', 'cariñoso', 'cocina', 'paella'], g: 'm', n: 's' },
  { words: ["La", 'abuela', 'cariñosa', 'cocina', 'paella'], g: 'f', n: 's' },
  { words: ["Los", 'abuelos', 'cariñosos', 'cocinan', 'paella'], g: 'm', n: 'p' },
  { words: ["Las", 'abuelas', 'cariñosas', 'cocinan', 'paella'], g: 'f', n: 'p' },
];
export const NOUN = 1, AGREES = [0, 2], VERB = 3;
// within each form's turn: the noun flips, then the article, the adjective and the verb follow
export const agreeU = u => ({ noun: smooth(0.05, 0.2, u), art: smooth(0.22, 0.36, u), adj: smooth(0.38, 0.52, u), verb: smooth(0.54, 0.68, u) });

// ---------- 2.A.1 ser and estar, present tense ----------
export const PERSONS = ['yo', 'tú', "él, ella, usted", "nosotros, nosotras", "vosotros, vosotras", "ellos, ellas, ustedes"];
export const SER = ['soy', 'eres', 'es', 'somos', 'sois', 'son'];
export const ESTAR = ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'];
export const USES = [
  { verb: 'ser', use: 'origin', es: "Mi abuela es de Oaxaca.", en: "우리 할머니는 오악사카 출신이다." },
  { verb: 'estar', use: 'location', es: "Mi abuela está en Oaxaca.", en: "우리 할머니는 (지금) 오악사카에 계신다." },
  { verb: 'ser', use: "특성", es: "Mi primo es alegre.", en: "내 사촌은 쾌활한 사람이다." },
  { verb: 'estar', use: "상태", es: "Mi primo está cansado.", en: "내 사촌은 (오늘) 피곤하다." },
  { verb: 'ser', use: "행사가 열리는 곳", es: "La fiesta es en casa de mis tíos.", en: "파티는 이모와 이모부 집에서 열린다." },
  { verb: 'estar', use: "결과 또는 상태", es: "La mesa está puesta.", en: "식탁이 차려져 있다." },
];

// ---------- 2.A.2 family vocabulary: three generations ----------
// x, gen (0 grandparents, 1 parents, 2 children); a Spanish noun and its English gloss
export const TREE = [
  { key: 'abuelo', es: "el abuelo", en: 'grandfather', x: -1.4, gen: 0 }, { key: 'abuela', es: "la abuela", en: 'grandmother', x: 1.4, gen: 0 },
  { key: 'madre', es: "la madre", en: 'mother', x: -3.6, gen: 1 }, { key: 'padre', es: "el padre", en: 'father', x: -1.2, gen: 1 }, { key: 'tia', es: "la tía", en: 'aunt', x: 3.6, gen: 1 },
  { key: 'yo', es: 'yo', en: 'me', x: -4.2, gen: 2 }, { key: 'hermana', es: "la hermana", en: 'sister', x: -1.8, gen: 2 }, { key: 'primo', es: "el primo", en: 'cousin', x: 3.6, gen: 2 },
];
// the walk from "yo": each relative in turn, named as the speaker would
export const WALK = ['hermana', 'madre', 'abuela', 'tia', 'primo'];
export const MORE = [["el nieto, la nieta", "손자, 손녀"], ["el sobrino, la sobrina", "조카(남), 조카(여)"], ["el suegro, la suegra", "시아버지·장인, 시어머니·장모"],
  ["el cuñado, la cuñada", "형제·자매의 배우자, 처남·시동생 등"], ["el padrino, la madrina", "대부, 대모"], ["los compadres", "아이의 부모와 대부모가 서로를 부르는 말"]];

// ---------- 2.C.1 opinions with gustar: the verb agrees with what is liked ----------
export const GUSTAR = [
  { words: ["Me", 'gusta', 'la', 'fiesta', "del barrio"], n: 's', en: "나는 동네 파티를 좋아한다." },
  { words: ["Me", 'gustan', 'las', 'fiestas', "del barrio"], n: 'p', en: "나는 동네 파티들을 좋아한다." },
];
export const LIKED = 3, GVERB = 1;
export const gustarU = u => ({ swap: smooth(0.4, 0.5, u), follow: smooth(0.52, 0.64, u), back: smooth(0.9, 1, u) });
export const OPINION = ["Me gusta…", "Me encanta…", "Me molesta…", 'Prefiero…', "Creo que…", "Pienso que…", "En mi opinión,…", "Para mí,…"];

// ---------- 2.B.1 circumlocution: describe the word you don't have ----------
export const GAP = { before: ["Vamos a hacer", "el sábado."], missing: 'potluck', fill: ["una comida", 'donde', "cada uno", 'trae', "un plato"] };
export const FRAMES = [
  ["Es una cosa que se usa para…", "그것은 ...에 쓰는 물건이에요."], ["Es una persona que…", "~하는 사람입니다…"], ["Es un lugar donde…", "~하는 곳입니다…"],
  ["Es como…, pero…", "~와 비슷하지만…"], ["Es lo contrario de…", "~의 반대입니다…"], ["O sea,…", "제 말은, ..."],
];
export const gapU = u => ({ ask: smooth(0.06, 0.18, u), fill: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 2.B.3 pronunciation: syllables and stress ----------
// syl: the syllables; at: the stressed one; why: the rule
export const STRESS = [
  { word: 'familia', syl: ['fa', 'mi', 'lia'], at: 1, why: "모음으로 끝남: 끝에서 두 번째 음절에 강세, 악센트 부호 없음" },
  { word: 'ciudad', syl: ['ciu', 'dad'], at: 1, why: "n이나 s 이외의 자음으로 끝남: 마지막 음절에 강세, 악센트 부호 없음" },
  { word: 'corazón', syl: ['co', 'ra', 'zón'], at: 2, why: "n으로 끝나지만 마지막 음절에 강세: 악센트 부호가 그것을 보여 줌" },
  { word: 'sábado', syl: ['sá', 'ba', 'do'], at: 0, why: "끝에서 세 번째 음절에 강세: 항상 악센트 부호를 씀" },
];
export const VOWELS = ['a', 'e', 'i', 'o', 'u'];

// ---------- the Project Q&A (CED p. 91): four questions, each heard twice, 40 seconds to answer ----------
export const QA = {
  intro: [['A', "Hola. Gracias por tu presentación sobre las celebraciones familiares. Ahora te voy a hacer algunas preguntas."]],
  qs: [
    [['A', "¿Por qué elegiste esta comunidad para tu investigación?"]],
    [['A', "¿Qué fuente te ayudó más a entender el tema y por qué?"]],
    [['A', "¿Cómo se compara esta celebración con alguna tradición de tu comunidad?"]],
    [['A', "Si pudieras hablar con una persona de esa comunidad, ¿qué le preguntarías?"]],
  ],
  seconds: 40, plays: 2, points: 9,
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, out: smooth(0, 0.2, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- the exam's multiple choice (CED p. 92) ----------
export const EXAM = { sets: 11, per: 5, listening: { sets: 5, n: 25, minutes: 40 }, reading: { sets: 6, n: 30, minutes: 40 },
  listenTypes: ["음성과 도표", "음성 보도", "지시 안내", "인터뷰", "표현"], readTypes: ["기사", "기사와 도표", "문학 텍스트", "홍보물"] };
export const setsU = u => [0, 1, 2, 3, 4].map(i => smooth(0.08 + 0.14 * i, 0.2 + 0.14 * i, u) * (1 - smooth(0.88, 0.98, u)));
