// Language and culture (CED Unit 2, effective Fall 2026): everything the pages quote and the figure draws. The CED's
// skills and learning objectives are its own. The poem is Verlaine's "Il pleure dans mon cœur" (Romances sans paroles,
// 1874), verbatim from the 1891 Léon Vanier edition on Wikisource:
// https://fr.wikisource.org/wiki/Romances_sans_paroles_(1891)/Il_pleure_dans_mon_cœur
// The article, survey, radio report, story and essay plan are written for Atlas and hypothetical; the pages say so.
// Regional facts (numbers, meals, phones, Québec words) are standard usage, noted where they are partial.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 20, reg: 18, nums: 20, article: 16, report: 16, poem: 16, line: 18, past: 18, idioms: 20, words: 20, marks: 16, essay: 20, sources: 16, compare: 16 };
export const STILL = { map: 13, reg: 14, nums: 14, article: 11, report: 11, poem: 11, line: 13, past: 5, idioms: 2, words: 2, marks: 11, essay: 13, sources: 12, compare: 12 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'fr-FR';
// French sets a (no-break) space before ? ! : ; and inside « »; written here with plain spaces and fixed by nb()
export const nb = s => s.replace(/ ([?!:;»])/g, ' $1').replace(/« /g, '« ');

// ---------- the opener: who says septante, who says soixante-dix (country names as world/geo.js has them) ----------
export const SEPTANTE = ["Belgium", "Switzerland"], SOIXANTE = ["Perancis"];
export const mapU = u => ({ sep: smooth(0.06, 0.22, u), soi: smooth(0.36, 0.52, u), back: smooth(0.9, 0.98, u) });

// ---------- 1.B.2 register as distance: three listeners, three gaps ----------
export const SITUATIONS = [
  { who: "à une amie", en: "kepada rakan", form: 'tu', gap: 2.4, fr: nb("Tu viens à la fête samedi ?") },
  { who: "à une voisine âgée", en: "kepada jiran yang lebih tua", form: 'vous', gap: 5.6, fr: nb("Vous venez à la fête samedi ?") },
  { who: "à la directrice", en: "kepada pengetua sekolah", form: 'vous', gap: 8, fr: nb("Madame, vous venez à la fête samedi ?") },
];

// ---------- 1.B.2 counting past sixty: France, Belgium, Switzerland ----------
// v: the number; w: [France, Belgium, French-speaking Switzerland]; huitante is said in Vaud, Valais and Fribourg
export const PLACES_N = ["Perancis", "Belgique", "Suisse"];
export const NUMS = [
  { v: 70, w: ['soixante-dix', 'septante', 'septante'] },
  { v: 71, w: ["soixante et onze", "septante et un", "septante et un"] },
  { v: 80, w: ['quatre-vingts', 'quatre-vingts', 'huitante'] },
  { v: 90, w: ['quatre-vingt-dix', 'nonante', 'nonante'] },
  { v: 99, w: ['quatre-vingt-dix-neuf', 'nonante-neuf', 'nonante-neuf'] },
];

// ---------- 1.B.2 an article and a chart (both hypothetical) ----------
export const ARTICLE = {
  title: nb("Au Québec, le « tu » est partout"),
  lines: [
    "Tu arrives à Montréal pour tes études ? Attends-toi à une surprise : ici, on se tutoie très vite.",
    "Au café, le serveur te dira souvent « tu », et certains professeurs t’inviteront à les tutoyer dès le premier cours.",
    "Pour beaucoup de Québécois, le « tu » n’est pas un manque de respect, mais une façon d’être chaleureux et égalitaire.",
    "Le « vous » reste pourtant utile : avec une personne âgée, dans une lettre officielle ou au travail, il montre de la politesse.",
    "Notre conseil : écoute d’abord, puis fais comme les gens autour de toi.",
    "Et si tu hésites, commence par « vous » : personne ne se fâchera d’un excès de politesse.",
  ].map(nb),
  audience: 0,
};
export const CHART = { title: nb("À qui dis-tu « vous » ?"), n: 500, place: "un sondage auprès de 500 jeunes de Montréal (hypothétique)",
  rows: [["à un inconnu âgé", 90], ["à un employeur", 84], ["à un professeur", 47], ["aux grands-parents", 12], ["aux parents", 3]] };
const bars = u => CHART.rows.map((_, i) => smooth(0.22 + 0.08 * i, 0.34 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const articleU = u => ({ aud: smooth(0.05, 0.18, u), bars: bars(u), back: smooth(0.9, 0.98, u) });

// ---------- 1.B.3 an audio report with two points of view (written for Atlas; Québec voices) ----------
export const REPORT = [
  ['A', "Faut-il dire « courriel » ou « e-mail » ? Aujourd’hui, deux invités qui ne sont pas d’accord."],
  ['B', "Les langues ont toujours emprunté des mots. « Sandwich » vient de l’anglais et personne ne s’en plaint. Ça ne m’inquiète pas du tout : le français n’a jamais été aussi vivant."],
  ['C', "Moi, ça m’inquiète. Quand on dit « faire un meeting » au lieu de « faire une réunion », on perd des mots qu’on avait déjà. C’est de la paresse."],
  ['B', "Bon, sur une chose, on est d’accord : l’important, c’est que tout le monde se comprenne."],
  ['C', "Ça, oui. Parler clairement, c’est la première chose."],
].map(([w, t]) => [w, nb(t)]);
export const REPORT_LANG = 'fr-CA';
export const VIEWS = [
  { who: "la linguiste", en: "ahli bahasa", tone: 'relaxed, optimistic', points: ["Bahasa sentiasa meminjam", "sandwich datang daripada bahasa Inggeris", "Bahasa Perancis berkembang pesat"] },
  { who: 'l’écrivain', en: "penulis", tone: 'worried, critical', points: ["Peminjaman menyingkirkan perkataan", "meeting untuk réunion", "Itu kemalasan"] },
];
export const AGREE = "yang penting ialah difahami";
export const reportU = u => ({ a: smooth(0.04, 0.3, u), b: smooth(0.3, 0.56, u), tie: smooth(0.6, 0.8, u), back: smooth(0.9, 0.98, u) });

// ---------- 1.B.3 a literary text: Verlaine, the whole poem (four stanzas; '' marks a stanza break) ----------
export const POEM = {
  who: "Paul Verlaine", title: "Il pleure dans mon cœur", book: "Romances sans paroles", year: 1874,
  epigraph: "Il pleut doucement sur la ville. (Arthur Rimbaud.)",
  lines: [
    "Il pleure dans mon cœur", "Comme il pleut sur la ville,", "Quelle est cette langueur", "Qui pénètre mon cœur ?", '',
    "Ô bruit doux de la pluie", "Par terre et sur les toits !", "Pour un cœur qui s’ennuie", "Ô le chant de la pluie !", '',
    "Il pleure sans raison", "Dans ce cœur qui s’écœure.", "Quoi ! nulle trahison ?", "Ce deuil est sans raison.", '',
    "C’est bien la pire peine", "De ne savoir pourquoi,", "Sans amour et sans haine,", "Mon cœur a tant de peine !",
  ].map(nb),
};
// the rain outside (blue) and the heart inside (red): the lines that name each
POEM.rain = POEM.lines.flatMap((l, i) => /pleut|pluie/.test(l) ? [i] : []);
POEM.heart = POEM.lines.flatMap((l, i) => /cœur|peine/.test(l) ? [i] : []);
export const poemU = u => ({ rain: smooth(0.06, 0.2, u), heart: smooth(0.4, 0.56, u), out: smooth(0.9, 0.98, u) });

// ---------- 1.B.3 narrating: imparfait for the scene, passé composé for the events (written for Atlas) ----------
// t: where each sits on the time line (−1 … 1); spans are [t0, t1], points one t
export const STORY = [
  { fr: "C’était le soir du 24 décembre.", verb: 'c’était', tense: 'imparfait', span: [-0.95, 0.95] },
  { fr: "Il faisait froid et toute la famille était chez mes grands-parents, à Québec.", verb: "faisait, était", tense: 'imparfait', span: [-0.85, 0.85] },
  { fr: "Ma grand-mère préparait la tourtière.", verb: 'préparait', tense: 'imparfait', span: [-0.75, 0.6] },
  { fr: "Tout à coup, quelqu’un a sonné.", verb: "a sonné", tense: "passé composé", at: -0.35 },
  { fr: "Mon oncle a ouvert la porte", verb: "a ouvert", tense: "passé composé", at: 0 },
  { fr: "et ma cousine est entrée : elle arrivait de Paris.", verb: "est entrée", tense: "passé composé", at: 0.35 },
].map(x => ({ ...x, fr: nb(x.fr) }));
export const lineU = u => ({ spans: [0, 1, 2].map(i => smooth(0.04 + 0.08 * i, 0.2 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u))),
  points: [3, 4, 5].map(i => smooth(0.4 + 0.12 * (i - 3), 0.48 + 0.12 * (i - 3), u) * (1 - smooth(0.9, 0.98, u))) });

// ---------- 2.A.1 the passé composé: with avoir (fêter) and with être (arriver) ----------
export const PERSONS = ['je', 'tu', "il, elle, on", 'nous', 'vous', "ils, elles"];
export const AVOIR = ['ai', 'as', 'a', 'avons', 'avez', 'ont'], ETRE = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'];
export const PC_AVOIR = AVOIR.map(a => `${a} fêté`);
export const PC_ETRE = ETRE.map((e, i) => `${e} arrivé${['(e)', '(e)', '(e)', '(e)s', '(e)(s)', '(e)s'][i]}`);
export const IMPF = ['fêtais', 'fêtais', 'fêtait', 'fêtions', 'fêtiez', 'fêtaient'];
// the verbs of motion and change of state that take être (and every reflexive verb)
export const WITH_ETRE = ['aller', 'venir', 'arriver', 'partir', 'entrer', 'sortir', 'monter', 'descendre', 'naître', 'mourir', 'rester', 'tomber', 'retourner', 'devenir', 'revenir', 'rentrer'];
export const CUES = { pc: ['hier', "hier soir", "l’année dernière", "tout à coup", "une fois"], impf: ['toujours', "chaque année", "tous les jours", "quand j’étais petit", "pendant que"] };

// ---------- 2.A.3 idioms, and one exclamation four ways ----------
export const IDIOMS = [
  { fr: ['avoir', 'le', 'cafard'], lit: 'to have the cockroach', means: "berasa murung" },
  { fr: ['coûter', "les yeux", "de la tête"], lit: 'to cost the eyes of the head', means: "berharga sebuah lengan dan kaki" },
  { fr: ['poser', 'un', 'lapin'], lit: 'to put down a rabbit', means: "mungkir janji kepada seseorang" },
  { fr: ['avoir', "un poil", "dans la main"], lit: 'to have a hair in the hand', means: "malas" },
  { fr: ['tomber', 'dans', "les pommes"], lit: 'to fall into the apples', means: "pengsan" },
];
export const COOL = [["C’est génial !", "Perancis, dan difahami di mana-mana"], ["C’est le fun !", "Québec"], ["C’est chouette !", "Belgium, dan Perancis juga"], ["On s’enjaille !", "Côte d’Ivoire: kami bergembira sepuasnya"]].map(([a, b]) => [nb(a), b]);

// ---------- 2.A.2 one thing, three words: France, Québec, Belgium ----------
export const PLACES = ["Perancis", "Québec", "Belgique"];
export const WORDS = [
  { en: 'breakfast', w: ["le petit-déjeuner", "le déjeuner", "le déjeuner"] },
  { en: 'lunch', w: ["le déjeuner", "le dîner", "le dîner"] },
  { en: 'dinner', w: ["le dîner", "le souper", "le souper"] },
  { en: "telefon bimbit", w: ["le portable", "le cellulaire", "le GSM"] },
  { en: 'weekend', w: ["le week-end", "la fin de semaine", "le week-end"] },
];
export const MORE = [['magasiner', "Québec", "pergi membeli-belah"], ["le courriel", "Québec, dan istilah rasmi Perancis", 'email'], ["le char", "Québec, tidak formal", 'car'],
  ["le natel", "Switzerland", "telefon bimbit"], ['l’essencerie', "Senegal", "stesen minyak"], ['s’enjailler', "Côte d’Ivoire", "bergembira sepuasnya"]];

// ---------- 2.B.5 written conventions: a sentence before and after ----------
export const MARKS = { wrong: ["Ou", 'est', 'la', 'fete', 'du', 'quartier', 'Samedi?'], right: ["Où", 'est', 'la', 'fête', 'du', 'quartier', "samedi ?"],
  fixes: [[0, "où dengan aksen bermaksud di mana; ou tanpa aksen bermaksud atau"], [3, "sirkumfleks pada fête"], [6, "hari menggunakan huruf kecil, dan ruang datang sebelum ?"]] };
export const marksU = u => ({ fix: [0, 1, 2].map(i => smooth(0.2 + 0.18 * i, 0.32 + 0.18 * i, u) * (1 - smooth(0.9, 0.98, u))) });

// ---------- 2.D.1 an essay's paragraphs, with the words that open them ----------
export const ESSAY = [
  { part: "Pengenalan dan pendirian", fr: "De nos jours," },
  { part: "Hujah pertama, dengan satu sumber", fr: "Tout d’abord," },
  { part: "Hujah kedua, dengan satu sumber", fr: "De plus," },
  { part: "Pihak yang lain, dan jawapan kepadanya", fr: 'Cependant,' },
  { part: "Kesimpulan", fr: "En conclusion," },
];
export const CONNECT = [["menambah", "de plus, aussi, en outre"], ["membezakan", "cependant, en revanche, pourtant"], ["menunjukkan akibat", "donc, par conséquent, c’est pourquoi"],
  ["memberi contoh", "par exemple, c’est-à-dire"], ["menyimpulkan", "en conclusion, en somme, pour conclure"]];
export const essayU = u => ESSAY.map((_, i) => smooth(0.06 + 0.15 * i, 0.16 + 0.15 * i, u) * (1 - smooth(0.88, 0.98, u)));

// ---------- 2.C.4 three sources tied into three claims ----------
export const SOURCES = [
  { name: "Source 1", kind: 'audio', claim: "Les emprunts enrichissent la langue.", cite: "Selon la linguiste de la source 1, …" },
  { name: "Source 2", kind: 'article', claim: "Mais ils peuvent remplacer des mots qui existent déjà.", cite: "Comme l’affirme l’article (source 2), …" },
  { name: "Source 3", kind: 'graphique', claim: "Les jeunes les utilisent plus que leurs parents.", cite: "D’après le graphique (source 3), …" },
];
export const sourcesU = u => SOURCES.map((_, i) => smooth(0.08 + 0.22 * i, 0.26 + 0.22 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 3.A.2 a cultural comparison: the Tabaski in Senegal and Thanksgiving in the United States ----------
// Tabaski is Senegal's name for Eid al-Adha (10 Dhu al-Hijja, so about 11 days earlier each year on the Gregorian calendar)
export const COMPARE = {
  left: "la Tabaski (Sénégal)", right: "Thanksgiving (États-Unis)",
  rows: [
    { aspect: 'when', l: "une fête mobile (lunaire)", r: "le 4e jeudi de novembre" },
    { aspect: "hidangan", l: "le mouton", r: "la dinde" },
    { aspect: "siapa yang berkumpul", l: "la famille élargie, les voisins", r: "la famille, les amis" },
    { aspect: "apa yang dikongsi", l: "la viande, avec les pauvres", r: "un repas de remerciement" },
  ],
};
export const compareU = u => COMPARE.rows.map((_, i) => smooth(0.08 + 0.18 * i, 0.22 + 0.18 * i, u) * (1 - smooth(0.9, 0.98, u)));
