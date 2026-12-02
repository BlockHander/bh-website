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
export const UNITS = ["परिवार और समुदाय", "भाषा और संस्कृति", "कला और रचनात्मकता", "विज्ञान और तकनीक", "समकालीन जीवन", "वैश्विक संदर्भ"];
export const MODES = [
  { key: 'interpretive', name: "व्याख्यात्मक (Interpretive)", does: "जो आप पढ़ते और सुनते हैं उसे समझना: लेख, चार्ट, साहित्यिक पाठ, ऑडियो रिपोर्ट, साक्षात्कार" },
  { key: 'interpersonal', name: "अंतर्वैयक्तिक (Interpersonal)", does: "किसी के साथ आदान-प्रदान: परीक्षा में, Project Q&A" },
  { key: 'presentational', name: "प्रस्तुतीय (Presentational)", does: "किसी श्रोता-वर्ग के लिए बोलना या लिखना: Project Presentation और Argumentative Essay" },
];
// French is an official language of these 26 countries (constitutions as of 2026; names as world/geo.js has them).
// Monaco, the Comoros, the Seychelles and Vanuatu are too small for the map's tiles, so they are listed, not drawn.
// Between 2023 and 2025 Mali, Burkina Faso and Niger made national languages official and kept French as a working language.
// source: https://fr.allafrica.com/stories/202504080079.html (Niger, charte of 26 March 2025, art. 12)
export const OFF_MAP = ["Monaco", "कोमोरोस", "सेशेल्स", "वानुअतु"];
export const REGIONS = [
  { name: "यूरोप", fr: 'l’Europe', has: ["फ़्रांस", "बेल्जियम", "लक्ज़मबर्ग", "स्विट्ज़रलैंड"] },
  { name: "उत्तरी अमेरिका", fr: "l’Amérique du Nord", has: ["कनाडा"] },
  { name: "कैरिबियन", fr: "les Caraïbes", has: ["हैती"] },
  { name: "पश्चिम अफ़्रीका", fr: "l’Afrique de l’Ouest", has: ["सेनेगल", "गिनी", "कोत द'इवोआर", "टोगो", "बेनिन"] },
  { name: "मध्य अफ़्रीका", fr: "l’Afrique centrale", has: ["कैमरून", "चाड", 'Central African Rep.', "गैबॉन", "कांगो", 'Dem. Rep. Congo', 'Eq. Guinea', "रवांडा", "बुरुंडी"] },
  { name: "पूर्वी अफ़्रीका और हिंद महासागर", fr: "l’Afrique de l’Est et l’océan Indien", has: ["जिबूती", "मेडागास्कर"] },
];
export const COUNTRIES = REGIONS.reduce((n, r) => n + r.has.length, 0) + OFF_MAP.length;
// where French is widely used without being official (blue): the Maghreb, the three Sahel states, and Louisiana (a US state)
export const WIDE = { name: "व्यापक रूप से बोली जाती है, आधिकारिक नहीं", fr: "le français d’usage", has: ["मोरक्को", "अल्जीरिया", "ट्यूनीशिया", "माली", "बुर्किना फ़ासो", "नाइजर"], states: ['LA'] };
// OIF, La langue française dans le monde 2022: 321 million French speakers
export const SPEAKERS = 321;
export const mapU = u => REGIONS.map((_, i) => smooth(0.04 + 0.1 * i, 0.12 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const wideU = u => smooth(0.66, 0.74, u) * (1 - smooth(0.9, 0.98, u));
export const regionNow = u => { const r = mapU(u); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };

// ---------- 3.A.1 products, practices, perspectives (CED p. 6), with one example: a naming ceremony in Senegal ----------
export const PPP = [
  { key: 'product', name: "उत्पाद", fr: 'produit', def: "एक मूर्त या अमूर्त वस्तु: कपड़े, औज़ार, भोजन, स्मारक, कलाकृति, कहानियाँ", eg: "lakh, दही के साथ बाजरे का एक दलिया, जो मेहमानों के साथ बाँटा जाता है" },
  { key: 'practice', name: "अभ्यास", fr: 'pratique', def: "सामाजिक व्यवहार का एक ढर्रा: लोग कैसे अभिवादन करते हैं, मेल-जोल रखते हैं, उत्सव मनाते हैं", eg: "जन्म के आठवें दिन परिवार और पड़ोसी इकट्ठा होते हैं और बच्चे का नाम घोषित किया जाता है, अक्सर किसी रिश्तेदार का नाम" },
  { key: 'perspective', name: "दृष्टिकोण", fr: 'perspective', def: "उत्पादों और प्रथाओं के नीचे के मूल्य, विश्वास और रवैये", eg: "बच्चा पूरे परिवार और समुदाय का होता है, और एक नाम पीढ़ियों को जोड़ता है" },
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
export const BEAU = [["un beau garçon", "एक सुंदर लड़का"], ["un bel enfant", "एक सुंदर बच्चा (स्वर से पहले)"], ["une belle famille", "एक सुंदर परिवार"], ["de beaux souvenirs", "सुंदर यादें"]];

// ---------- 2.A.1 être and avoir, present tense ----------
export const PERSONS = ["je (j’)", 'tu', "il, elle, on", 'nous', 'vous', "ils, elles"];
export const ETRE = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'];
export const AVOIR = ['ai', 'as', 'a', 'avons', 'avez', 'ont'];
export const USES = [
  { verb: 'avoir', use: 'age', fr: "Ma cousine a seize ans.", en: "मेरा चचेरा भाई सोलह साल का है।" },
  { verb: 'avoir', use: "एक अनुभूति", fr: "J’ai faim. Nous avons froid.", en: "मुझे भूख लगी है। हमें ठंड लग रही है।" },
  { verb: 'avoir', use: "एक ज़रूरत", fr: "Tu as besoin d’aide ?", en: "क्या आपको मदद चाहिए?" },
  { verb: 'être', use: "एक पेशा (बिना उपपद के)", fr: "Mon oncle est infirmier.", en: "मेरे मामा नर्स हैं।" },
  { verb: 'être', use: 'origin', fr: "Ma grand-mère est de Port-au-Prince.", en: "मेरी नानी Port-au-Prince की हैं।" },
  { verb: 'être', use: "c’est + एक व्यक्ति", fr: "C’est mon parrain.", en: "वह मेरे धर्म-पिता हैं।" },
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
export const MORE = [["le petit-fils, la petite-fille", "पोता/नाती, पोती/नातिन"], ["le neveu, la nièce", "भतीजा/भांजा, भतीजी/भांजी"],
  ["le beau-père, la belle-mère", "ससुर या सौतेला पिता; सास या सौतेली माँ"], ["le demi-frère, la demi-sœur", "सौतेला/सगा आधा भाई, आधी बहन (अक्सर सौतेला भाई, सौतेली बहन भी)"],
  ["le parrain, la marraine", "धर्म-पिता, धर्म-माता"], ["le filleul, la filleule", "धर्म-पुत्र, धर्म-पुत्री"]];

// ---------- 2.C.1 opinions: after aimer, adorer, détester, préférer the noun takes the definite article ----------
export const LIKE = [
  { words: ["Nous", 'mangeons', 'des', 'crêpes'], en: "हम (कुछ) क्रेप खा रहे हैं।" },
  { words: ["Nous", 'adorons', 'les', 'crêpes'], en: "हमें क्रेप बहुत पसंद हैं (सभी, सामान्य रूप से)।" },
];
export const ART = 2, LVERB = 1;
export const likeU = u => ({ swap: smooth(0.4, 0.5, u), follow: smooth(0.52, 0.64, u), back: smooth(0.9, 1, u) });
export const OPINION = ['J’aime…', 'J’adore…', "Je déteste…", "Je préfère…", "Je pense que…", "Je trouve que…", "À mon avis,…", "Pour moi,…"];

// ---------- 2.B.1 circumlocution: describe the word you don't have ----------
export const GAP = { before: ["On organise", 'samedi.'], missing: 'potluck', fill: ["un repas", 'où', 'chacun', 'apporte', "un plat"] };
export const FRAMES = [
  ["C’est une chose qui sert à…", "यह एक चीज़ है जो … के लिए इस्तेमाल होती है।"], ["C’est une personne qui…", "यह एक व्यक्ति है जो …"], ["C’est un endroit où…", "यह एक जगह है जहाँ …"],
  ["C’est comme…, mais…", "यह … जैसा है, पर …"], ["C’est le contraire de…", "यह … का उलटा है।"], ["Enfin, je veux dire…", "मतलब, मैं कहना चाह रहा/रही हूँ कि …"],
];
export const gapU = u => ({ ask: smooth(0.06, 0.18, u), fill: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 2.B.3 pronunciation: four sound rules, each a word in spelled pieces with the piece the rule is about ----------
export const SOUNDS = [
  { word: 'petit', parts: ['pe', 'ti', 't'], at: 2, rule: "मौन अंतिम व्यंजन", why: "ज़्यादातर अंतिम व्यंजन मौन होते हैं: pe-ti" },
  { word: "les amis", parts: ['le', 's', 'a', 'mi', 's'], at: 1, rule: 'liaison', why: "liaison: les का मौन s, amis के स्वर से पहले, z की तरह बोला जाता है" },
  { word: 'pain', parts: ['p', 'ain'], at: 1, rule: "नासिक्य स्वर", why: "ain एक नासिक्य स्वर है; n ख़ुद नहीं बोला जाता" },
  { word: 'samedi', parts: ['sa', 'me', 'di'], at: 1, rule: "e caduc", why: "e caduc: बोलचाल में बिना बल वाला e गिर जाता है, sam-di" },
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
  listenTypes: ["Audio and Chart", "Audio Report", "Instructional Guidance", "साक्षात्कार", "प्रस्तुति"], readTypes: ["Article", "Article and Chart", "Literary Text", "Promotional Material"] };
export const setsU = u => [0, 1, 2, 3, 4].map(i => smooth(0.08 + 0.14 * i, 0.2 + 0.14 * i, u) * (1 - smooth(0.88, 0.98, u)));
