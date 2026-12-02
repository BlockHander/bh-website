// Families and communities (CED Unit 1, effective Fall 2026): everything the pages quote and the figure draws. The
// CED's skills and learning objectives are its own; the article, flyer, radio report, survey and family are written
// for Atlas and hypothetical, and the pages say so. Each scene reads one clock (seconds); with reduced motion each holds
// its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, ppp: 15, read: 16, chart: 16, agree: 20, board: 18, tree: 20, opinion: 16, gap: 16, sound: 18, qa: 20, sets: 16 };
export const STILL = { map: 20, ppp: 11, read: 9, chart: 12, agree: 18, board: 7, tree: 9, opinion: 12, gap: 11, sound: 4, qa: 9, sets: 11 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'fr-FR';
// French typography: a non-breaking space before ? ! : ; » and after «
export const nb = t => t.replace(/ ([?!:;»])/g, ' $1').replace(/« /g, '« ');

// ---------- the course (CED pp. 6, 23–24, 89) ----------
export const UNITS = ["가족과 공동체", "언어와 문화", "예술과 창의성", "과학과 기술", "현대 생활", "세계적 맥락"];
export const MODES = [
  { key: 'interpretive', name: "해석적", does: "읽고 들은 것을 이해하기: 기사, 차트, 문학 텍스트, 음성 보도, 인터뷰" },
  { key: 'interpersonal', name: "상호적", does: "누군가와 주고받기: 시험에서는 프로젝트 질의응답" },
  { key: 'presentational', name: "표현적", does: "청중을 위해 말하거나 쓰기: 프로젝트 발표와 논증 에세이" },
];
// French is an official language of these 26 countries (constitutions as of 2026; names as world/geo.js has them).
// Monaco, the Comoros, the Seychelles and Vanuatu are too small for the map's tiles, so they are listed, not drawn.
// Between 2023 and 2025 Mali, Burkina Faso and Niger made national languages official and kept French as a working language.
// source: https://fr.allafrica.com/stories/202504080079.html (Niger, charte of 26 March 2025, art. 12)
export const OFF_MAP = ["모나코", "코모로", "세이셸", "바누아투"];
export const REGIONS = [
  { name: "유럽", fr: 'l’Europe', has: ["프랑스", "벨기에", "룩셈부르크", "스위스"] },
  { name: "북아메리카", fr: "l’Amérique du Nord", has: ["캐나다"] },
  { name: "카리브해", fr: "les Caraïbes", has: ["아이티"] },
  { name: "서아프리카", fr: "l’Afrique de l’Ouest", has: ["세네갈", "기니", "코트디부아르", "토고", "베냉"] },
  { name: "중앙아프리카", fr: "l’Afrique centrale", has: ["카메룬", "차드", 'Central African Rep.', "가봉", "콩고", 'Dem. Rep. Congo', 'Eq. Guinea', "르완다", "부룬디"] },
  { name: "동아프리카와 인도양", fr: "l’Afrique de l’Est et l’océan Indien", has: ["지부티", "마다가스카르"] },
];
export const COUNTRIES = REGIONS.reduce((n, r) => n + r.has.length, 0) + OFF_MAP.length;
// where French is widely used without being official (blue): the Maghreb, the three Sahel states, and Louisiana (a US state)
export const WIDE = { name: "널리 쓰이지만 공용어는 아님", fr: "le français d’usage", has: ["모로코", "알제리", "튀니지", "말리", "부르키나파소", "니제르"], states: ['LA'] };
// OIF, La langue française dans le monde 2022: 321 million French speakers
export const SPEAKERS = 321;
export const mapU = u => REGIONS.map((_, i) => smooth(0.04 + 0.1 * i, 0.12 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const wideU = u => smooth(0.66, 0.74, u) * (1 - smooth(0.9, 0.98, u));
export const regionNow = u => { const r = mapU(u); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };

// ---------- 3.A.1 products, practices, perspectives (CED p. 6), with one example: a naming ceremony in Senegal ----------
export const PPP = [
  { key: 'product', name: "생성물", fr: 'produit', def: "유형 또는 무형의 인공물: 의복, 도구, 음식, 기념물, 미술 작품, 이야기", eg: "라크, 응고시킨 우유를 넣은 기장죽으로 손님들과 나누어 먹음" },
  { key: 'practice', name: "연습", fr: 'pratique', def: "사회적 행동의 패턴: 사람들이 인사하고, 어울리고, 기념하는 방식", eg: "아이가 태어난 지 8일째에 가족과 이웃이 모여 아기의 이름을 알리는데, 흔히 친척의 이름" },
  { key: 'perspective', name: "관점", fr: 'perspective', def: "산물과 실천 밑에 있는 가치, 믿음, 태도", eg: "아이는 가족과 공동체 전체에 속하고, 이름은 세대를 이어 줌" },
];
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.4, u), c: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.B.1 / 1.A.1 an article, written for Atlas (a hypothetical family in Dakar) ----------
export const ARTICLE = {
  title: "Trois générations sous le même toit",
  lines: [
    "À Dakar, dans le quartier de la Médina, la famille Diop partage la même maison depuis trois générations.",
    "Pour eux, vivre ensemble n’est pas une contrainte, mais une façon de prendre soin les uns des autres.",
    "Awa et son mari travaillent tous les deux jusqu’à dix-neuf heures.",
    "Pendant ce temps, la grand-mère va chercher les enfants à l’école et les aide à faire leurs devoirs.",
    "Le grand-père, Mamadou, fait les courses au marché, où il connaît tous les commerçants.",
    "Les dépenses de la maison sont partagées entre les deux couples.",
    "Le dimanche, le déjeuner commence à quatorze heures et la conversation dure souvent jusqu’au soir.",
    "« Ici, personne n’est seul », dit la grand-mère, Fatou. « Ça, l’argent ne peut pas l’acheter. »",
  ].map(nb),
  main: 1, details: [2, 3, 4, 5, 6],
};
// ---------- 1.B.1 promotional material, written for Atlas (a hypothetical community house in Brussels) ----------
export const FLYER = {
  lines: [
    "Maison de quartier Les Tilleuls",
    "Atelier de cuisine entre générations",
    "Ta grand-mère fait la meilleure carbonnade du quartier ? Viens apprendre sa recette avec elle !",
    "Grands-parents et petits-enfants cuisinent ensemble des plats de famille et les partagent à la fin.",
    "Le samedi de 10 h à 12 h · du 4 au 25 octobre",
    "Gratuit. Inscription à l’accueil ou au 02 555 01 23.",
    "Places limitées : 12 duos grand-parent et petit-enfant.",
  ].map(nb),
  purpose: 2, pairs: 12,
};
export const readU = u => ({ main: smooth(0.06, 0.2, u), det: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.A.1 audio and chart: a radio report from Québec with a survey (both hypothetical) ----------
export const SURVEY = {
  title: "Que font les familles le dimanche ?", n: 800, place: "un sondage auprès de 800 familles de la ville de Québec (hypothétique)",
  rows: [["manger ensemble", 64], ["rendre visite à la parenté", 41], ["aller au parc ou au marché", 33], ["activités de quartier", 23], ["faire du sport", 18]],
};
SURVEY.title = nb(SURVEY.title);
export const REPORT = [
  ['A', "Bonjour. Selon un sondage récent auprès de huit cents familles de la ville de Québec, le dimanche reste le jour de la famille."],
  ['A', "Près de deux familles sur trois disent que leur activité principale, c’est de manger ensemble."],
  ['B', "Chez nous, le souper du dimanche, c’est sacré. Mes frères viennent, mes neveux, tout le monde. Pis après, s’il fait beau, on va au parc."],
  ['A', "Ce qui surprend, c’est la faible participation aux activités de quartier : moins d’une famille sur quatre."],
  ['B', "C’est que la semaine, on travaille fort. Le dimanche, on veut être avec les nôtres, sans horaire."],
].map(([w, t]) => [w, nb(t)]);
export const REPORT_LANG = 'fr-CA';   // the reporter and the resident speak Québec French
export const chartU = u => SURVEY.rows.map((_, i) => smooth(0.04 + 0.08 * i, 0.16 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const CHART_KEY = 3;   // the row the report singles out: neighborhood activities, under a quarter

// ---------- 2.A.1 agreement: article, noun, adjective and verb, in four forms ----------
// g: gender (m/f), n: number (s/p). The noun changes first; the others follow it.
export const FORMS = [
  { words: ["Le", 'grand-père', 'généreux', 'cuisine', "le couscous"], g: 'm', n: 's' },
  { words: ["La", 'grand-mère', 'généreuse', 'cuisine', "le couscous"], g: 'f', n: 's' },
  { words: ["Les", 'grands-pères', 'généreux', 'cuisinent', "le couscous"], g: 'm', n: 'p' },
  { words: ["Les", 'grands-mères', 'généreuses', 'cuisinent', "le couscous"], g: 'f', n: 'p' },
];
export const NOUN = 1, AGREES = [0, 2], VERB = 3;
// within each form's turn: the noun flips, then the article, the adjective and the verb follow
export const agreeU = u => ({ noun: smooth(0.05, 0.2, u), art: smooth(0.22, 0.36, u), adj: smooth(0.38, 0.52, u), verb: smooth(0.54, 0.68, u) });
// beau, nouveau, vieux: a third masculine form before a vowel sound
export const BEAU = [["un beau garçon", "잘생긴 소년"], ["un bel enfant", "아름다운 아이(모음 앞)"], ["une belle famille", "아름다운 가족"], ["de beaux souvenirs", "아름다운 추억"]];

// ---------- 2.A.1 être and avoir, present tense ----------
export const PERSONS = ["je (j’)", 'tu', "il, elle, on", 'nous', 'vous', "ils, elles"];
export const ETRE = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'];
export const AVOIR = ['ai', 'as', 'a', 'avons', 'avez', 'ont'];
export const USES = [
  { verb: 'avoir', use: 'age', fr: "Ma cousine a seize ans.", en: "내 사촌은 열여섯 살입니다." },
  { verb: 'avoir', use: "감각", fr: "J’ai faim. Nous avons froid.", en: "나는 배가 고픕니다. 우리는 춥습니다." },
  { verb: 'avoir', use: "필요", fr: "Tu as besoin d’aide ?", en: "도움이 필요하세요?" },
  { verb: 'être', use: "직업(관사 없음)", fr: "Mon oncle est infirmier.", en: "삼촌은 간호사입니다." },
  { verb: 'être', use: 'origin', fr: "Ma grand-mère est de Port-au-Prince.", en: "할머니는 포르토프랭스 출신입니다." },
  { verb: 'être', use: "c’est + 사람", fr: "C’est mon parrain.", en: "저분은 제 대부입니다." },
].map(u => ({ ...u, fr: nb(u.fr) }));

// ---------- 2.A.2 family vocabulary: three generations ----------
// x, gen (0 grandparents, 1 parents, 2 children); a French noun and its English gloss
export const TREE = [
  { key: 'gpere', fr: "le grand-père", en: 'grandfather', x: -1.4, gen: 0 }, { key: 'gmere', fr: "la grand-mère", en: 'grandmother', x: 1.4, gen: 0 },
  { key: 'mere', fr: "la mère", en: 'mother', x: -3.6, gen: 1 }, { key: 'pere', fr: "le père", en: 'father', x: -1.2, gen: 1 }, { key: 'tante', fr: "la tante", en: 'aunt', x: 3.6, gen: 1 },
  { key: 'moi', fr: 'moi', en: 'me', x: -4.2, gen: 2 }, { key: 'soeur', fr: "la sœur", en: 'sister', x: -1.8, gen: 2 }, { key: 'cousin', fr: "le cousin", en: 'cousin', x: 3.6, gen: 2 },
];
// the walk from "moi": each relative in turn, named as the speaker would
export const WALK = ['soeur', 'mere', 'gmere', 'tante', 'cousin'];
export const MORE = [["le petit-fils, la petite-fille", "손자, 손녀"], ["le neveu, la nièce", "조카(남), 조카(여)"],
  ["le beau-père, la belle-mère", "장인, 시아버지 또는 의붓아버지. 장모, 시어머니 또는 의붓어머니"], ["le demi-frère, la demi-sœur", "이부 형제, 이부 자매(흔히 의붓형제, 의붓자매도 가리킴)"],
  ["le parrain, la marraine", "대부, 대모"], ["le filleul, la filleule", "대자, 대녀"]];

// ---------- 2.C.1 opinions: after aimer, adorer, détester, préférer the noun takes the definite article ----------
export const LIKE = [
  { words: ["Nous", 'mangeons', 'des', 'crêpes'], en: "우리는 크레프를 (조금) 먹고 있다." },
  { words: ["Nous", 'adorons', 'les', 'crêpes'], en: "우리는 크레프를 (전부, 일반적으로) 아주 좋아한다." },
];
export const ART = 2, LVERB = 1;
export const likeU = u => ({ swap: smooth(0.4, 0.5, u), follow: smooth(0.52, 0.64, u), back: smooth(0.9, 1, u) });
export const OPINION = ['J’aime…', 'J’adore…', "Je déteste…", "Je préfère…", "Je pense que…", "Je trouve que…", "À mon avis,…", "Pour moi,…"];

// ---------- 2.B.1 circumlocution: describe the word you don't have ----------
export const GAP = { before: ["On organise", 'samedi.'], missing: 'potluck', fill: ["un repas", 'où', 'chacun', 'apporte', "un plat"] };
export const FRAMES = [
  ["C’est une chose qui sert à…", "~에 쓰는 물건입니다…"], ["C’est une personne qui…", "~하는 사람입니다…"], ["C’est un endroit où…", "~하는 곳입니다…"],
  ["C’est comme…, mais…", "~와 비슷하지만…"], ["C’est le contraire de…", "~의 반대입니다…"], ["Enfin, je veux dire…", "음, 그러니까…"],
];
export const gapU = u => ({ ask: smooth(0.06, 0.18, u), fill: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 2.B.3 pronunciation: four sound rules, each a word in spelled pieces with the piece the rule is about ----------
export const SOUNDS = [
  { word: 'petit', parts: ['pe', 'ti', 't'], at: 2, rule: "발음하지 않는 어말 자음", why: "대부분의 어말 자음은 묵음: pe-ti" },
  { word: "les amis", parts: ['le', 's', 'a', 'mi', 's'], at: 1, rule: 'liaison', why: "연음: les의 묵음 s가 amis의 모음 앞에서 z로 발음됩니다" },
  { word: 'pain', parts: ['p', 'ain'], at: 1, rule: "비모음", why: "ain은 하나의 비모음이며 n 자체는 발음하지 않음" },
  { word: 'samedi', parts: ['sa', 'me', 'di'], at: 1, rule: "e caduc", why: "e caduc: 강세 없는 e는 일상 말에서 탈락합니다, sam-di" },
];
export const NASALS = [["an, en", 'enfant'], ['on', 'oncle'], ["in, ain, ein", "cousin, pain, plein"]];

// ---------- the Project Q&A (CED p. 91): four questions, each heard twice, 40 seconds to answer ----------
export const QA = {
  intro: [['A', "Bonjour. Merci pour votre présentation sur les fêtes de famille. Maintenant, je vais vous poser quelques questions."]],
  qs: [
    [['A', "Pourquoi avez-vous choisi cette communauté pour votre recherche ?"]],
    [['A', "Quelle source vous a le plus aidé à comprendre le sujet, et pourquoi ?"]],
    [['A', "Comment cette fête se compare-t-elle à une tradition de votre communauté ?"]],
    [['A', "Si vous pouviez parler à une personne de cette communauté, que lui demanderiez-vous ?"]],
  ].map(q => q.map(([w, t]) => [w, nb(t)])),
  seconds: 40, plays: 2, points: 9,
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, out: smooth(0, 0.2, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- the exam's multiple choice (CED p. 92) ----------
export const EXAM = { sets: 11, per: 5, listening: { sets: 5, n: 25, minutes: 40 }, reading: { sets: 6, n: 30, minutes: 40 },
  listenTypes: ["음성과 도표", "음성 보도", "지시 안내", "인터뷰", "표현"], readTypes: ["기사", "기사와 도표", "문학 텍스트", "홍보물"] };
export const setsU = u => [0, 1, 2, 3, 4].map(i => smooth(0.08 + 0.14 * i, 0.2 + 0.14 * i, u) * (1 - smooth(0.88, 0.98, u)));
