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
export const UNITS = ["Gia đình và Cộng đồng", "Ngôn ngữ và Văn hóa", "Nghệ thuật và Sáng tạo", "Khoa học và Công nghệ", "Đời sống Đương đại", "Bối cảnh Toàn cầu"];
export const MODES = [
  { key: 'interpretive', name: "Diễn giải", does: "hiểu những gì bạn đọc và nghe: bài báo, biểu đồ, văn bản văn học, bản tin âm thanh, phỏng vấn" },
  { key: 'interpersonal', name: "Tương tác", does: "trao đổi với một người: trong kỳ thi, là phần hỏi đáp về dự án" },
  { key: 'presentational', name: "Trình bày", does: "nói hoặc viết cho một đối tượng: phần Trình bày dự án và Bài luận nghị luận" },
];
// French is an official language of these 26 countries (constitutions as of 2026; names as world/geo.js has them).
// Monaco, the Comoros, the Seychelles and Vanuatu are too small for the map's tiles, so they are listed, not drawn.
// Between 2023 and 2025 Mali, Burkina Faso and Niger made national languages official and kept French as a working language.
// source: https://fr.allafrica.com/stories/202504080079.html (Niger, charte of 26 March 2025, art. 12)
export const OFF_MAP = ["Monaco", "Comoros", "Seychelles", "Vanuatu"];
export const REGIONS = [
  { name: "Châu Âu", fr: 'l’Europe', has: ["Pháp", "Bỉ", "Luxembourg", "Thụy Sĩ"] },
  { name: "Bắc Mỹ", fr: "l’Amérique du Nord", has: ["Canada"] },
  { name: "Vùng Caribe", fr: "les Caraïbes", has: ["Haiti"] },
  { name: "Tây Phi", fr: "l’Afrique de l’Ouest", has: ["Senegal", "Guinea", "Côte d'Ivoire", "Togo", "Benin"] },
  { name: "Trung Phi", fr: "l’Afrique centrale", has: ["Cameroon", "Chad", 'Central African Rep.', "Gabon", "Congo", 'Dem. Rep. Congo', 'Eq. Guinea', "Rwanda", "Burundi"] },
  { name: "Đông Phi và Ấn Độ Dương", fr: "l’Afrique de l’Est et l’océan Indien", has: ["Djibouti", "Madagascar"] },
];
export const COUNTRIES = REGIONS.reduce((n, r) => n + r.has.length, 0) + OFF_MAP.length;
// where French is widely used without being official (blue): the Maghreb, the three Sahel states, and Louisiana (a US state)
export const WIDE = { name: "Được nói rộng rãi, không chính thức", fr: "le français d’usage", has: ["Morocco", "Algeria", "Tunisia", "Mali", "Burkina Faso", "Niger"], states: ['LA'] };
// OIF, La langue française dans le monde 2022: 321 million French speakers
export const SPEAKERS = 321;
export const mapU = u => REGIONS.map((_, i) => smooth(0.04 + 0.1 * i, 0.12 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const wideU = u => smooth(0.66, 0.74, u) * (1 - smooth(0.9, 0.98, u));
export const regionNow = u => { const r = mapU(u); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };

// ---------- 3.A.1 products, practices, perspectives (CED p. 6), with one example: a naming ceremony in Senegal ----------
export const PPP = [
  { key: 'product', name: "Sản phẩm", fr: 'produit', def: "một vật thể hữu hình hoặc vô hình: quần áo, công cụ, thức ăn, công trình tưởng niệm, tác phẩm nghệ thuật, câu chuyện", eg: "lakh, món cháo kê với sữa đông, được chia cho khách" },
  { key: 'practice', name: "Luyện tập", fr: 'pratique', def: "một khuôn mẫu hành vi xã hội: cách người ta chào hỏi, giao tiếp, ăn mừng", eg: "vào ngày thứ tám sau khi sinh, gia đình và hàng xóm tụ họp và tên em bé được công bố, thường là tên của một người thân" },
  { key: 'perspective', name: "Góc nhìn", fr: 'perspective', def: "các giá trị, niềm tin và thái độ nằm dưới các sản phẩm và thực hành", eg: "một đứa trẻ thuộc về cả gia đình và cộng đồng, và một cái tên nối các thế hệ với nhau" },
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
export const BEAU = [["un beau garçon", "một cậu bé đẹp trai"], ["un bel enfant", "một đứa trẻ xinh đẹp (trước nguyên âm)"], ["une belle famille", "một gia đình đẹp"], ["de beaux souvenirs", "những kỷ niệm đẹp"]];

// ---------- 2.A.1 être and avoir, present tense ----------
export const PERSONS = ["je (j’)", 'tu', "il, elle, on", 'nous', 'vous', "ils, elles"];
export const ETRE = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'];
export const AVOIR = ['ai', 'as', 'a', 'avons', 'avez', 'ont'];
export const USES = [
  { verb: 'avoir', use: 'age', fr: "Ma cousine a seize ans.", en: "Anh họ tôi mười sáu tuổi." },
  { verb: 'avoir', use: "một cảm giác", fr: "J’ai faim. Nous avons froid.", en: "Tôi đói. Chúng tôi lạnh." },
  { verb: 'avoir', use: "một nhu cầu", fr: "Tu as besoin d’aide ?", en: "Bạn có cần giúp không?" },
  { verb: 'être', use: "một nghề nghiệp (không có mạo từ)", fr: "Mon oncle est infirmier.", en: "Chú tôi là y tá." },
  { verb: 'être', use: 'origin', fr: "Ma grand-mère est de Port-au-Prince.", en: "Bà tôi đến từ Port-au-Prince." },
  { verb: 'être', use: "c’est + một người", fr: "C’est mon parrain.", en: "Đó là cha đỡ đầu của tôi." },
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
export const MORE = [["le petit-fils, la petite-fille", "cháu trai, cháu gái (con của con)"], ["le neveu, la nièce", "cháu trai, cháu gái (con của anh chị em)"],
  ["le beau-père, la belle-mère", "cha vợ/cha chồng hoặc cha dượng; mẹ vợ/mẹ chồng hoặc mẹ kế"], ["le demi-frère, la demi-sœur", "anh/em trai cùng cha khác mẹ hoặc cùng mẹ khác cha, chị/em gái cùng cha khác mẹ hoặc cùng mẹ khác cha (thường cũng là anh/chị/em kế)"],
  ["le parrain, la marraine", "cha đỡ đầu, mẹ đỡ đầu"], ["le filleul, la filleule", "con trai đỡ đầu, con gái đỡ đầu"]];

// ---------- 2.C.1 opinions: after aimer, adorer, détester, préférer the noun takes the definite article ----------
export const LIKE = [
  { words: ["Nous", 'mangeons', 'des', 'crêpes'], en: "Chúng tôi đang ăn (một ít) bánh crêpe." },
  { words: ["Nous", 'adorons', 'les', 'crêpes'], en: "Chúng tôi yêu bánh crêpe (tất cả, nói chung)." },
];
export const ART = 2, LVERB = 1;
export const likeU = u => ({ swap: smooth(0.4, 0.5, u), follow: smooth(0.52, 0.64, u), back: smooth(0.9, 1, u) });
export const OPINION = ['J’aime…', 'J’adore…', "Je déteste…", "Je préfère…", "Je pense que…", "Je trouve que…", "À mon avis,…", "Pour moi,…"];

// ---------- 2.B.1 circumlocution: describe the word you don't have ----------
export const GAP = { before: ["On organise", 'samedi.'], missing: 'potluck', fill: ["un repas", 'où', 'chacun', 'apporte', "un plat"] };
export const FRAMES = [
  ["C’est une chose qui sert à…", "Đó là một thứ dùng để…"], ["C’est une personne qui…", "Đó là một người…"], ["C’est un endroit où…", "Đó là một nơi mà…"],
  ["C’est comme…, mais…", "Nó giống như…, nhưng…"], ["C’est le contraire de…", "Nó trái ngược với…"], ["Enfin, je veux dire…", "À, ý tôi là…"],
];
export const gapU = u => ({ ask: smooth(0.06, 0.18, u), fill: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 2.B.3 pronunciation: four sound rules, each a word in spelled pieces with the piece the rule is about ----------
export const SOUNDS = [
  { word: 'petit', parts: ['pe', 'ti', 't'], at: 2, rule: "phụ âm cuối câm", why: "hầu hết phụ âm cuối là câm: pe-ti" },
  { word: "les amis", parts: ['le', 's', 'a', 'mi', 's'], at: 1, rule: 'liaison', why: "nối âm: chữ s câm của les được đọc thành z trước nguyên âm của amis" },
  { word: 'pain', parts: ['p', 'ain'], at: 1, rule: "nguyên âm mũi", why: "ain là một nguyên âm mũi; bản thân chữ n không được đọc" },
  { word: 'samedi', parts: ['sa', 'me', 'di'], at: 1, rule: "e caduc", why: "e caduc: chữ e không nhấn rơi mất trong lời nói hằng ngày, sam-di" },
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
  listenTypes: ["Âm thanh và biểu đồ", "Bản tin âm thanh", "Hướng dẫn", "Phỏng vấn", "Trình bày"], readTypes: ["Bài báo", "Bài báo và biểu đồ", "Văn bản văn học", "Tài liệu quảng bá"] };
export const setsU = u => [0, 1, 2, 3, 4].map(i => smooth(0.08 + 0.14 * i, 0.2 + 0.14 * i, u) * (1 - smooth(0.88, 0.98, u)));
