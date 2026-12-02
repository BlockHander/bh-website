// Art and creativity (CED Unit 3, effective Fall 2026): everything the pages quote and the figure draws. The CED's
// skills and learning objectives are its own; the survey, the museum's visitors, the article, the festival poster and
// the presentation are written for Atlas and hypothetical, and the pages say so. Facts about real places and works are
// sourced beside them. Each scene reads one clock (seconds); with reduced motion each holds its own still (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 20, ppp: 15, chart: 16, trend: 18, article: 18, poem: 18, poster: 16, rel: 16, trans: 16, comp: 18, reg: 16, research: 16, pres: 20, inton: 16 };
export const STILL = { map: 17, ppp: 11, chart: 12, trend: 14, article: 15, poem: 14, poster: 9, rel: 11, trans: 9, comp: 3, reg: 12, research: 12, pres: 17, inton: 12 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'fr-FR';

// ---------- the opener: five places of art and festivals in the French-speaking world (lon, lat) ----------
// The Louvre opened as a public museum on 10 August 1793. The Centre d'Art in Port-au-Prince was founded in 1944 (DeWitt
// Peters with Haitian artists; Hector Hyppolite among its first painters). Dak'Art is Dakar's biennial of contemporary
// African art. FESPACO, the Pan-African film festival of Ouagadougou, was founded in 1969 and is held every two years.
// The Festival international de jazz de Montréal was first held in 1980.
export const SITES = [
  { key: 'louvre', name: "Le Louvre", where: "Paris, France", at: [2.34, 48.86], what: "1793년에 공공 박물관으로 문을 연 왕궁" },
  { key: 'centre', name: "Le Centre d’Art", where: "Port-au-Prince, Haïti", at: [-72.34, 18.54], what: "1944년에 설립, 엑토르 이폴리트 같은 아이티 화가들이 처음 작품을 선보인 곳" },
  { key: 'dakart', name: "La Biennale de Dakar", where: "Dakar, Sénégal", at: [-17.45, 14.69], what: "다크아르, 현대 아프리카 미술 비엔날레" },
  { key: 'fespaco', name: "Le FESPACO", where: "Ouagadougou, Burkina Faso", at: [-1.52, 12.37], what: "1969년에 시작되어 2년마다 열리는 범아프리카 영화제" },
  { key: 'jazz', name: "Le Festival de jazz", where: "Montréal, Québec (Canada)", at: [-73.57, 45.51], what: "1980년에 처음 열린 몬트리올 국제 재즈 페스티벌" },
];
export const mapU = u => SITES.map((_, i) => smooth(0.05 + 0.15 * i, 0.15 + 0.15 * i, u) * (1 - smooth(0.92, 0.99, u)));

// ---------- 3.A.1 art as a product: the kora of the Mande griots ----------
// The kora: a 21-string harp-lute of the Mande peoples (Mali, Senegal, Guinea, The Gambia), its body a large calabash
// covered with cowhide, played by the jeli (griots), hereditary musicians who keep family lineages and histories such
// as the epic of Sundiata in song and speech.
export const KORA = { strings: 21 };
export const PPP = [
  { key: 'product', name: "생성물", fr: "le produit", eg: "코라, 가죽을 씌운 조롱박, 긴 목, 21개의 현" },
  { key: 'practice', name: "연습", fr: "la pratique", eg: "그리오가 세례식이나 결혼식에서 한 가문의 계보와 찬사를 노래함" },
  { key: 'perspective', name: "관점", fr: "la perspective", eg: "역사와 가족의 기억은 말하고 노래하는 말 속에 살아 있고, 그리오가 그 지킴이임" },
];
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.42, u), c: smooth(0.47, 0.62, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.A.2 data points: a survey and a radio report from Québec (both hypothetical) ----------
export const SURVEY = {
  title: "Quelles sorties culturelles font les jeunes ?", n: 1000, place: "une enquête auprès de 1 000 jeunes Québécois de 15 à 24 ans (hypothétique)",
  rows: [["le cinéma", 71], ["les concerts", 54], ["les festivals", 46], ["les musées", 28], ["le théâtre", 17]],
};
export const REPORT = [
  ['A', "Le cinéma arrive en tête des sorties culturelles des jeunes Québécois, selon une enquête auprès de mille jeunes de quinze à vingt-quatre ans."],
  ['A', "Plus de sept jeunes sur dix disent y être allés au cours de la dernière année."],
  ['B', "Moi, l’été, je fais tous les festivals de Montréal. C’est gratuit, c’est dehors, pis tout le monde est là !"],
  ['A', "Les musées, eux, n’attirent que vingt-huit pour cent des jeunes, même si beaucoup les ont découverts avec l’école."],
];
export const REPORT_LANG = 'fr-CA';   // a Montréal reporter and a young Montrealer
export const chartU = u => SURVEY.rows.map((_, i) => smooth(0.04 + 0.08 * i, 0.16 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const CHART_KEY = 3;   // the row the report singles out: museums

// ---------- 1.A.2 a trend: a city art museum's visitors, in thousands (hypothetical) ----------
export const TREND = { title: "Visiteurs du musée d’art de la ville (milliers, hypothétique)", years: [2019, 2020, 2021, 2022, 2023, 2024], v: [86, 22, 47, 71, 93, 104] };
export const trendU = u => TREND.v.map((_, i) => smooth(0.04 + 0.1 * i, 0.14 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const lowest = () => TREND.v.indexOf(Math.min(...TREND.v));
export const passed = () => TREND.v.findIndex((v, i) => i > 0 && v > TREND.v[0]);   // the first year above 2019's level

// ---------- 1.B.4 how an article is organized (written for Atlas; the street and Nadia are hypothetical) ----------
// Brussels' comic-strip murals (the Parcours BD) have covered city walls since the early 1990s.
export const ARTICLE = {
  title: "Une fresque pour tout le quartier",
  lines: [
    "Il y a un an, le mur de l’école de la rue des Tilleuls n’était qu’un grand mur gris.",
    "Aujourd’hui, une fresque de vingt mètres y raconte l’histoire du quartier, des anciens commerçants aux enfants qui jouent sur la place.",
    "L’idée n’est pas nouvelle : depuis le début des années 1990, Bruxelles couvre ses façades de fresques tirées de la bande dessinée, pour que l’art soit dans la rue et pas seulement dans les musées.",
    "Les habitants ont suivi cet exemple : pendant six mois, de jeunes artistes ont interrogé les plus anciens commerçants et ont transformé leurs souvenirs en images.",
    "« Maintenant, mon père est sur le mur, en train de vendre des oranges comme en 1975 », raconte Nadia, qui tient un stand de fruits.",
    "La fresque montre que l’art n’a pas besoin d’être dans un musée pour appartenir à tout le monde.",
  ],
  // what each sentence does in the structure
  roles: [['l’accroche', "도입: 이전"], ["le sujet", "주제: 이후"], ["le contexte", "배경: 전통"], ["le développement", "어떻게 이루어졌는가"], ["le témoignage", "목소리"], ["la conclusion", "요점"]],
};

// ---------- 1.B.4 a literary text: Victor Hugo, « Demain, dès l’aube… » ----------
// Les Contemplations (1856), book IV, XIV, dated 3 September 1847, the eve of the fourth anniversary of his daughter
// Léopoldine's death at Villequier (4 September 1843). Verbatim from Wikisource, Les Contemplations, Nelson, 1911, p. 253
// (https://fr.wikisource.org/wiki/Les_Contemplations/«_Demain,_dès_l’aube,_à_l’heure_où_blanchit_la_campagne_»,
// fetched 2026-11-13).
export const POEM = {
  who: "Victor Hugo, <i>Les Contemplations</i>, IV, XIV (1856)",
  stanzas: [
    ["Demain, dès l’aube, à l’heure où blanchit la campagne,", "Je partirai. Vois-tu, je sais que tu m’attends.", "J’irai par la forêt, j’irai par la montagne.", "Je ne puis demeurer loin de toi plus longtemps."],
    ["Je marcherai les yeux fixés sur mes pensées,", "Sans rien voir au dehors, sans entendre aucun bruit,", "Seul, inconnu, le dos courbé, les mains croisées,", "Triste, et le jour pour moi sera comme la nuit."],
    ["Je ne regarderai ni l’or du soir qui tombe,", "Ni les voiles au loin descendant vers Harfleur,", "Et quand j’arriverai, je mettrai sur ta tombe", "Un bouquet de houx vert et de bruyère en fleur."],
  ],
  // each stanza a stage of the walk, told in the future tense; the turn is the line that names the grave
  stage: ["je partirai", "je marcherai", "ta tombe"],
  turn: [2, 2],   // stanza, line
};
export const poemU = u => [0, 1, 2].map(i => smooth(0.05 + 0.22 * i, 0.17 + 0.22 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.B.4 promotional material: a festival poster (written for Atlas; the festival is hypothetical) ----------
export const POSTER = {
  lines: [
    "3e Festival des arts de Belle-Rive",
    "Musique, danse, conte et peinture en plein air",
    "Samedi 14 et dimanche 15 juin · Parc des Érables · de 14 h à 22 h",
    "Entrée libre dans la limite des places disponibles",
    "Ateliers gratuits de djembé et de peinture pour les enfants : samedi à 15 h",
    "Vous jouez d’un instrument ? Inscrivez-vous à la scène ouverte avant le 1er juin !",
    "Organisé par l’Association culturelle de Belle-Rive",
  ],
  call: 5,   // the line that asks the reader to act
};
export const posterU = u => ({ head: smooth(0.05, 0.2, u), info: smooth(0.25, 0.45, u), call: smooth(0.5, 0.65, u), back: smooth(0.9, 0.98, u) });

// ---------- 2.D.2 relative pronouns: two sentences become one ----------
export const REL = {
  a: "Le griot joue de la kora.", b: "Le griot raconte l’histoire de la famille.",
  second: ["Le griot", "raconte l’histoire de la famille."],
  joined: ["Le griot,", 'qui', "raconte l’histoire de la famille,", 'joue', "de la kora."],
  rel: 1, clause: 2,
};
export const relU = u => ({ drop: smooth(0.15, 0.4, u), que: smooth(0.4, 0.55, u), back: smooth(0.9, 0.99, u) });
export const RELATIVES = [
  ['qui', "누가, 어느 것이, 무엇이: 그 절의 주어", "L’artiste qui expose ici vient de Dakar."],
  ["que (qu’)", "누구를, 어느 것을, 무엇을: 그 절의 목적어", "Le tableau que nous avons vu est immense."],
  ['dont', "그것의, 그 …의: de + 명사를 대신함", "C’est le peintre dont je t’ai parlé."],
  ['où', "어디, 그리고 시간 뒤에는 언제", "C’est la ville où le festival a lieu."],
  ["ce qui, ce que", "무엇, 그것인 것", "Ce qui me plaît, c’est la couleur."],
];

// ---------- 2.D.2 transitions, by job ----------
export const TRANS = [
  { job: 'adding', fr: ["de plus", "en outre", 'également'] },
  { job: 'contrast', fr: ['cependant', "en revanche", 'pourtant'] },
  { job: "원인과 결과", fr: ['puisque', "c’est pourquoi", 'donc'] },
  { job: 'concluding', fr: ["en conclusion", 'bref', "pour conclure"] },
];

// ---------- 2.A.1 comparisons: two towers, one sentence each ----------
// heights of the hypothetical museum (left, fixed) and cathedral (right) in each turn
export const COMP = {
  left: 4, rights: [5.4, 4, 2.6],
  sentences: ["Le musée est moins haut que la cathédrale.", "Le musée est aussi haut que la cathédrale.", "Le musée est plus haut que la cathédrale."],
  en: ["박물관은 대성당보다 덜 높습니다.", "박물관은 대성당만큼 높습니다.", "박물관은 대성당보다 더 높습니다."],
};
export const IRREG = [['bon', 'meilleur', "le meilleur"], ['bien', 'mieux', "le mieux"], ['mauvais', "pire (또는 plus mauvais)", "le pire"]];

// ---------- 2.A.4 register: the same invitation to a friend and to a jury ----------
export const REG = [
  { gap: 2.2, who: "친구", fr: "Tu viens à ma présentation ? Ça va te plaire.", form: 'tu' },
  { gap: 8, who: "심사위원단", fr: "Viendrez-vous à ma présentation ? Elle devrait vous intéresser.", form: 'vous' },
];
export const regU = u => ({ far: smooth(0.4, 0.55, u) * (1 - smooth(0.9, 0.99, u)) });

// ---------- 2.C.2 research: sources tied to the factors they support ----------
// the topic echoes the unit's essential question (CED p. 43): Comment l'art est-il utilisé pour raconter ou documenter l'histoire ?
export const RESEARCH = {
  topic: "Comment l’art raconte-t-il l’histoire d’une communauté ?",
  sources: ["Source 1 : une interview", "Source 2 : un article", "Source 3 : un graphique"],
  factors: ["la parole des griots", "les fresques", "les festivals"],
};
export const researchU = u => [0, 1, 2].map(i => smooth(0.08 + 0.2 * i, 0.26 + 0.2 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the Project Presentation (CED pp. 91, 119–126) ----------
export const PRES = {
  prep: 3, talk: 3, factors: 3, points: 11, weight: '20%',
  rows: [["과제 완성도", 2], ["문화 이해", 2], ["조직", 2], ["언어 통제", 3], ["전달", 2]],
  parts: [
    ["서론", "주제, 고른 공동체, 세 가지 요인"],
    ["Premier facteur", "하나의 요인, 조사에서 나온 구체적인 예, 그것이 보여 주는 것"],
    ["Deuxième facteur", "두 번째 요인: 산물이나 관행과 연결된 관점"],
    ["Troisième facteur", "세 번째 요인, 출처를 밝힘"],
    ["결론", "세 가지를 합친 의미와 마무리 생각"],
  ],
};
export const presU = u => PRES.parts.map((_, i) => smooth(0.04 + 0.17 * i, 0.16 + 0.17 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.B.4 intonation: one sentence, said as a statement and as a question ----------
// the syllables' pitch, 0 low – 1 high: a statement falls at the end of the group, a yes/no question rises
export const TONE = {
  syl: ["Tu", 'viens', 'au', 'con', 'cert'],
  statement: [0.5, 0.55, 0.5, 0.55, 0.12], question: [0.45, 0.45, 0.4, 0.5, 1],
  forms: ["Tu viens au concert.", "Tu viens au concert ?"],
};
export const tonU = u => smooth(0.4, 0.55, u) * (1 - smooth(0.9, 0.99, u));   // 0: statement, 1: question
