// Science and technology (CED Unit 4, effective Fall 2026): everything the pages quote and the figure draws. The CED's
// skills, learning objectives, essential questions and the Argumentative Essay's prompt wording, rows and points
// (Scoring Guidelines, pp. 105–113) are its own; every article, interview, chart, instruction and essay is written for
// Atlas, its people and numbers hypothetical, and the pages say so. The real facts (FACTS) are sourced below.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { sources: 18, context: 16, parts: 18, cognates: 16, chart: 16, interview: 18, steps: 20, commands: 16, subj: 24, se: 16, essay: 20, cohesion: 20, rubric: 20 };
export const STILL = { sources: 15, context: 12, parts: 3, cognates: 13, chart: 13, interview: 10, steps: 15, commands: 3, subj: 3, se: 12, essay: 17, cohesion: 7, rubric: 17 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'fr-FR';

// ---------- the unit (CED pp. 54–55) ----------
export const QUESTIONS = [
  ["Quels facteurs favorisent l’innovation et la découverte dans les sciences et la technologie ?", "Điều gì thúc đẩy đổi mới và khám phá?"],
  ["Comment la technologie peut-elle aider la communication mondiale ?", "Công nghệ có thể giúp giao tiếp toàn cầu ra sao?"],
  ["Quel est l’impact des avancements scientifiques ou technologiques sur la société ?", "Những tiến bộ khoa học và công nghệ tác động thế nào đến xã hội?"],
];
// real facts, checked 2026-11-13: nobelprize.org (Marie Curie, physics 1903 shared with Pierre Curie and Henri Becquerel;
// chemistry 1911, alone; the first person to win two); institutpasteur.fr (the rabies vaccine, first given to Joseph
// Meister on 6 July 1885); hydroquebec.com (founded 1944, its power almost all hydroelectric)
export const FACTS = [
  { who: "Marie Curie", what: "giải Nobel Vật lý 1903 (cùng nhận) và Hóa học 1911: người đầu tiên đoạt hai giải" },
  { who: "Louis Pasteur", what: "mũi vắc-xin dại đầu tiên tiêm cho một người, tại Paris, ngày 6 tháng 7 năm 1885" },
  { who: 'Hydro-Québec', what: "công ty điện lực công lập thành lập năm 1944, sản xuất gần như toàn bộ điện từ nước" },
  { who: "Tây Phi", what: "thanh toán bằng điện thoại (Orange Money, Wave), dùng ở các khu chợ từ Dakar đến Abidjan" },
];

// ---------- the Argumentative Essay (CED pp. 91, 105–113) ----------
export const ESSAY = { minutes: 55, points: 10, weight: '15%', countdown: 6, plays: 2,
  stem: "Vous rédigerez un essai argumentatif pour un cours universitaire sur le sujet suivant :",
  prompt: "Faut-il remplacer l’argent liquide par le paiement mobile ?" };
export const SOURCES = [
  { key: 's1', name: "Source 1", kind: 'audio', fr: "un reportage radio" },
  { key: 's2', name: "Source 2", kind: 'article', fr: "un article" },
  { key: 's3', name: "Source 3", kind: 'chart', fr: "une infographie" },
];
export const CLAIMS = ["Le paiement mobile est rapide et sûr.", "Beaucoup de personnes âgées préfèrent les espèces.", "Une panne de réseau peut bloquer tous les achats."];
export const POSITION = "Le paiement mobile doit compléter l’argent liquide, pas le remplacer.";
// one tie per source, in turn; then all three hold
export const sourcesU = u => [0, 1, 2].map(i => smooth(0.08 + 0.2 * i, 0.24 + 0.2 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const ROWS = [
  { row: 'A', name: "Vị trí", max: 1, top: "nêu một lập trường trả lời trực tiếp đề bài" },
  { row: 'B', name: "Sử dụng nguồn", max: 2, top: "dùng cả ba nguồn để hỗ trợ lập trường, ít hoặc không hiểu sai" },
  { row: 'C', name: "Lập luận", max: 2, top: "có các luận điểm và giải thích chúng hỗ trợ lập trường bằng bằng chứng ra sao" },
  { row: 'D', name: "Tổ chức", max: 2, top: "diễn tiến ý có logic, và dùng hiệu quả nhiều phương tiện liên kết" },
  { row: 'E', name: "Kiểm soát ngôn ngữ", max: 3, top: "từ vựng và cấu trúc đa dạng, lỗi không cản trở việc hiểu" },
];
// a sample essay's scores, filled in row by row on the rubric board (written for Atlas)
export const SCORED = [1, 2, 2, 1, 2];
export const rubricU = u => ROWS.map((_, i) => smooth(0.06 + 0.15 * i, 0.18 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.B.5 a word from context: fishing off Senegal (written for Atlas) ----------
export const CONTEXT = { words: ["Quand", "la houle", 'dépasse', "trois mètres,", "les pêcheurs", 'restent', "au port."],
  unknown: 1, cues: [3, 4, 6], gloss: "sóng cồn, sóng lớn", en: "Khi sóng cồn cao hơn ba mét, ngư dân ở lại cảng." };
export const contextU = u => ({ cue: [0, 1, 2].map(i => smooth(0.08 + 0.18 * i, 0.2 + 0.18 * i, u) * (1 - smooth(0.88, 0.98, u))), guess: smooth(0.66, 0.78, u) * (1 - smooth(0.88, 0.98, u)) });

// ---------- 1.B.5 word formation: prefix, root, ending ----------
export const PARTS = [
  { word: 'déconnecter', bits: ['dé', 'connect', 'er'], en: "ngắt kết nối", why: "dé- đảo ngược: connecter → déconnecter" },
  { word: 'rechargeable', bits: ['re', 'charge', 'able'], en: 'rechargeable', why: "re- (lại) + charger + -able" },
  { word: 'imprévisible', bits: ['im', 'prévis', 'ible'], en: 'unpredictable', why: "im- (không) + prévoir (đoán trước) + -ible" },
];
export const AFFIX = [["dé-, dés-", "hủy hoặc đảo ngược", "débrancher (rút phích cắm), désactiver"], ["in-, im-, ir-, il-", 'not', "inutile, impossible, irréversible, illisible"], ["re-, ré-", 'again', "redémarrer (khởi động lại), recycler"],
  ["-tion, -sion", "-tion, -sion", "l’innovation, la diffusion"], ["-eur, -euse; -teur, -trice", "người (hoặc máy) làm việc", "le chercheur, la chercheuse; l’inventrice; l’ordinateur"],
  ["-ment (trên tính từ)", '-ly', "rapidement, facilement"], ["-able, -ible", "-able, -ible", "recyclable, accessible"]];

// ---------- 1.B.5 cognates and faux amis ----------
// true: the look-alike means the same
export const COGNATES = [
  { fr: "la technologie", looks: 'technology', means: 'technology', true: true },
  { fr: "une application", looks: 'application', means: "ứng dụng (app), đơn xin", true: true },
  { fr: 'actuellement', looks: 'actually', means: "hiện nay, bây giờ", true: false },
  { fr: "la librairie", looks: 'library', means: 'bookstore', true: false },
];
export const FALSE = [['actuellement', "hiện nay (actually = en fait)"], ['éventuellement', "có thể, nếu cần (eventually = finalement)"], ["la librairie", "hiệu sách (library = la bibliothèque)"],
  ["assister à", "tham dự (to assist = aider)"], ['sensible', "nhạy cảm (sensible = raisonnable)"], ["le collège", "trường trung học cơ sở (college = l’université)"],
  ['rester', "ở lại (to rest = se reposer)"], ["une expérience", "một trải nghiệm, hoặc một thí nghiệm khoa học"]];
export const cognatesU = u => COGNATES.map((_, i) => smooth(0.06 + 0.18 * i, 0.2 + 0.18 * i, u) * (1 - smooth(0.88, 0.98, u)));

// ---------- 1.C.1 article and chart: a market in Thiès, Senegal (hypothetical) ----------
export const ARTICLE = {
  title: "Au marché de Thiès, on paie avec son téléphone",
  lines: [
    "Au marché central de Thiès, Awa vend des mangues et des arachides depuis vingt ans.",
    "Aujourd’hui, plus de deux clients sur trois la paient avec leur téléphone.",
    "Elle n’a plus besoin de chercher de la monnaie, et elle garde moins d’argent liquide sur elle.",
    "Pourtant, certains clients âgés continuent de payer en espèces : ils ne font pas confiance à l’écran.",
    "« Le téléphone ne remplace pas la confiance, il l’accompagne », dit-elle en souriant.",
  ],
  link: 1,
};
export const SURVEY = {
  title: "Comment les clients paient-ils au marché ?", place: "enquête auprès de 400 clients du marché de Thiès (hypothétique)",
  rows: [["paiement mobile", 68], ['espèces', 57], ["à crédit", 14], ["carte bancaire", 9]],
};
export const CHART_KEY = 0;   // the row the article's second sentence rounds to "plus de deux clients sur trois"
export const chartU = u => ({ bars: SURVEY.rows.map((_, i) => smooth(0.04 + 0.08 * i, 0.16 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u))), tie: smooth(0.5, 0.66, u) * (1 - smooth(0.88, 0.96, u)) });

// ---------- 1.C.1 an interview, in Belgian voices (written for Atlas; the engineer and her network are hypothetical) ----------
// the Vesdre valley floods of July 2021 are real (RTBF, Service public de Wallonie); the rest is invented
export const INTERVIEW = [
  ['A', "Bonjour. Nous recevons aujourd’hui Sophie Lambert, ingénieure à Liège, qui a conçu un réseau d’alerte pour les rivières. Sophie, comment est née l’idée ?"],
  ['B', "Après les inondations de juillet 2021 dans la vallée de la Vesdre. Beaucoup d’habitants ont été prévenus trop tard, parfois quand l’eau était déjà dans la rue."],
  ['A', "Et comment fonctionne votre réseau ?"],
  ['B', "Nous avons installé septante capteurs le long de la rivière. Ils mesurent le niveau de l’eau toutes les cinq minutes, et si elle monte trop vite, chaque habitant reçoit une alerte sur son GSM."],
  ['A', "Ce système coûte cher pour une petite commune ?"],
  ['B', "C’était notre défi. Les capteurs sont simples et les communes les partagent : une seule plateforme sert à toute la vallée."],
];
export const INTERVIEW_LANG = 'fr-BE';
export const interviewU = u => { const n = INTERVIEW.length, k = Math.min(Math.floor(u * n), n - 1), v = u * n - k; return { k, up: smooth(0, 0.25, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 2.C.3 instructional guidance: protect your account (written for Atlas; a Québec voice) ----------
export const STEPS = [
  { fr: "Crée un mot de passe d’au moins douze caractères.", verb: "Crée", neg: false },
  { fr: "Active la validation en deux étapes.", verb: 'Active', neg: false },
  { fr: "Ne partage jamais ton code, même avec tes amis.", verb: "Ne partage jamais", neg: true },
  { fr: "Mets à jour tes applications dès que ton cellulaire te le demande.", verb: "Mets à jour", neg: false },
  { fr: "Déconnecte-toi quand tu utilises un ordinateur public.", verb: 'Déconnecte-toi', neg: false },
];
export const STEPS_LANG = 'fr-CA';
export const stepsU = u => STEPS.map((_, i) => smooth(0.05 + 0.16 * i, 0.17 + 0.16 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.A.1 the imperative: tu, nous, vous, and the negative ----------
export const CMD_ROWS = ['tu', 'nous', 'vous', "ne … pas"];
export const CMD_VERBS = ['fermer', 'choisir', 'être'];
export const CMDS = [['ferme', 'choisis', 'sois'], ['fermons', 'choisissons', 'soyons'], ['fermez', 'choisissez', 'soyez'], ["ne fermez pas", "ne choisissez pas", "ne soyez pas"]];
export const IRREG = [['être', "sois, soyons, soyez"], ['avoir', "aie, ayons, ayez"], ['savoir', "sache, sachons, sachez"], ['vouloir', "veuille, veuillez"]];

// ---------- 2.A.1 the subjunctive: a trigger flips the clause ----------
// subj: the trigger takes the subjunctive; the clause's verb is then éteignes, else éteins
export const TRIG = [
  { fr: "Il faut que tu", en: "Bạn phải", subj: true, why: "sự cần thiết: il faut que" },
  { fr: "Je recommande que tu", en: "Tôi khuyên bạn nên", subj: true, why: "một lời khuyên" },
  { fr: "Je veux que tu", en: "Tôi muốn bạn", subj: true, why: "một mong muốn, với chủ ngữ mới" },
  { fr: "Il est vrai que tu", en: "Đúng là bạn", subj: false, why: "một câu khẳng định sự thật: lối trực thuyết" },
];
export const CLAUSE = { ind: 'éteins', subj: 'éteignes', rest: "ton portable en classe." };
// éteindre, present indicative and subjunctive, all six persons (the board lights them a person at a time)
export const PERSONS = ['je', 'tu', "il, elle, on", 'nous', 'vous', "ils, elles"];
export const IND = ['éteins', 'éteins', 'éteint', 'éteignons', 'éteignez', 'éteignent'];
export const SUBJ = ['éteigne', 'éteignes', 'éteigne', 'éteignions', 'éteigniez', 'éteignent'];
export const SUBJ_FORMS = [['parler', "ils parlent", "que je parle"], ['finir', "ils finissent", "que je finisse"], ['vendre', "ils vendent", "que je vende"], ['écrire', "ils écrivent", "que j’écrive"], ['partir', "ils partent", "que je parte"]];
export const SUBJ_IRREG = [['être', "que je sois"], ['avoir', "que j’aie"], ['aller', "que j’aille"], ['faire', "que je fasse"], ['pouvoir', "que je puisse"], ['savoir', "que je sache"], ['vouloir', "que je veuille"]];
export const subjU = u => ({ throw: smooth(0.15, 0.4, u) * (1 - smooth(0.85, 1, u)) });

// ---------- 2.A.1 on and the pronominal passive ----------
export const SE = [
  { words: ["Ce", 'téléphone', 'se', 'vend', 'bien.'], n: 's', en: "Chiếc điện thoại này bán chạy." },
  { words: ["Ces", 'téléphones', 'se', 'vendent', 'bien.'], n: 'p', en: "Những chiếc điện thoại này bán chạy." },
];
export const SE_VERB = 3, SE_NOUN = 1;
export const seU = u => ({ swap: smooth(0.4, 0.5, u), follow: smooth(0.52, 0.64, u), back: smooth(0.9, 1, u) });
// Curie's radium: announced to the Académie des sciences on 26 December 1898 (nobelprize.org, Marie Curie biographical)
export const SE_MORE = [["Ça se dit encore au Québec.", "Ở Québec người ta vẫn nói như vậy."], ["Ce mot ne se prononce pas comme il s’écrit.", "Từ này không được đọc đúng như cách viết."],
  ["On a découvert le radium en 1898.", "Radium được phát hiện năm 1898."], ["Ici, on parle français et wolof.", "Ở đây người ta nói tiếng Pháp và tiếng Wolof."], ["On dit que l’intelligence artificielle va changer le travail.", "Người ta nói trí tuệ nhân tạo sẽ thay đổi công việc."]];

// ---------- 2.D.1 the essay's paragraphs ----------
export const PARAS = [
  { name: "Mở bài", fr: "présente le sujet et votre position", role: "mở bài: chủ đề và lập trường của bạn (Hàng A)" },
  { name: "Argument 1", fr: "une raison, avec une preuve tirée d’une source", role: "luận điểm 1, với bằng chứng từ một nguồn, được giải thích" },
  { name: "Argument 2", fr: "une autre raison, avec une autre source", role: "luận điểm 2, với một nguồn khác" },
  { name: "Argument 3", fr: "l’objection, et votre réponse", role: "phía bên kia, được đáp lại: thường là nguồn thứ ba" },
  { name: "Kết luận", fr: "résume et conclut", role: "kết luận: lập trường, nhắc lại cùng các lý do" },
];
export const essayU = u => PARAS.map((_, i) => smooth(0.05 + 0.16 * i, 0.17 + 0.16 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.D.2 cohesive devices ----------
export const LINK = { a: "Le paiement mobile est rapide.", pairs: [
  { c: "De plus,", b: "il évite de transporter des espèces.", en: "in addition", does: 'adds' },
  { c: 'Cependant,', b: "il dépend du réseau.", en: 'however', does: 'contrasts' },
  { c: "C’est pourquoi", b: "beaucoup de commerçants l’acceptent.", en: "đó là lý do", does: "rút ra hệ quả" },
  { c: "Par exemple,", b: "on paie un taxi en quelques secondes.", en: "ví dụ", does: 'illustrates' },
] };
export const CONNECTORS = [["de plus, en outre", "in addition"], ["cependant, pourtant, toutefois", 'however'], ["en revanche, par contre", "on the other hand"], ["donc, c’est pourquoi, par conséquent", 'therefore'],
  ["puisque, car, étant donné que", "vì, bởi vì"], ["bien que (+ subjonctif)", 'although'], ["par exemple, c’est-à-dire", "ví dụ, tức là"], ["en conclusion, en somme, pour conclure", "tóm lại"]];
