// Science and technology (CED Unit 4, effective Fall 2026): everything the pages quote and the figure draws. The CED's
// skills, learning objectives and the Argumentative Essay's rows and points (Scoring Guidelines, pp. 105–113) are its own;
// the essay's stable prompt is the CED's (p. 100). Every article, interview, chart, instruction and essay is written for
// Atlas, its people and numbers hypothetical, and the pages say so. Each scene reads one clock (seconds); with reduced
// motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { sources: 18, context: 16, parts: 18, cognates: 16, chart: 16, interview: 18, steps: 20, commands: 16, subj: 20, se: 16, essay: 20, cohesion: 20, rubric: 20 };
export const STILL = { sources: 15, context: 12, parts: 3, cognates: 13, chart: 13, interview: 10, steps: 15, commands: 3, subj: 3, se: 12, essay: 17, cohesion: 7, rubric: 17 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'it-IT';

// ---------- the Argumentative Essay (CED pp. 89, 99–100, 105–113) ----------
export const ESSAY = { minutes: 55, points: 10, weight: '15%', countdown: 6, plays: 2,
  stable: "Scrivi un saggio argomentativo per un corso universitario sul tema proposto nella seguente traccia:",
  prompt: "Le scuole dovrebbero vietare l’uso del cellulare durante le lezioni?" };
export const SOURCES = [
  { key: 'f1', name: "Fonte 1", kind: 'audio', it: "un servizio radiofonico" },
  { key: 'f2', name: "Fonte 2", kind: 'article', it: "un articolo" },
  { key: 'f3', name: "Fonte 3", kind: 'chart', it: "un grafico" },
];
export const CLAIMS = ["Il cellulare distrae gli studenti.", "Il cellulare serve per cercare informazioni in classe.", "Una regola chiara aiuta più di un divieto totale."];
export const POSITION = "Le scuole devono limitare il cellulare, non vietarlo.";
// one tie per source, in turn; then all three hold
export const sourcesU = u => [0, 1, 2].map(i => smooth(0.08 + 0.2 * i, 0.24 + 0.2 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const ROWS = [
  { row: 'A', name: "位置", max: 1, top: "課題に直接答える立場を示している" },
  { row: 'B', name: "資料の使い方", max: 2, top: "3つの資料をすべて使って立場を裏づけ、誤解はあってもわずか、またはない" },
  { row: 'C', name: "論証", max: 2, top: "主張を示し、それが立場をどう支えるかを証拠で説明している" },
  { row: 'D', name: "組織", max: 2, top: "論理的な構成で、流れをよくするつなぎの手段がある" },
  { row: 'E', name: "言語運用", max: 3, top: "幅広い語彙と構文があり、理解を妨げる誤りがない" },
];
// a sample essay's scores, filled in row by row on the rubric board (written for Atlas)
export const SCORED = [1, 2, 2, 1, 2];
export const rubricU = u => ROWS.map((_, i) => smooth(0.06 + 0.15 * i, 0.18 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.B.5 a word from context ----------
export const CONTEXT = { words: ["Gli", 'agricoltori', 'irrigano', 'meno', 'perché', "un sensore", 'misura', 'l’umidità', "del terreno."],
  unknown: 2, cues: [1, 7, 8], gloss: "(畑に)水をやる", en: "センサーが土の水分を測るので、農家は水やりを減らします。" };
export const contextU = u => ({ cue: [0, 1, 2].map(i => smooth(0.08 + 0.18 * i, 0.2 + 0.18 * i, u) * (1 - smooth(0.88, 0.98, u))), guess: smooth(0.66, 0.78, u) * (1 - smooth(0.88, 0.98, u)) });

// ---------- 1.B.5 word formation: prefix, root, ending ----------
export const PARTS = [
  { word: 'disconnettere', bits: ['dis', 'connett', 'ere'], en: "接続を切る", why: "dis- は打ち消す：connettere → disconnettere" },
  { word: 'riavviare', bits: ['ri', 'avvi', 'are'], en: "再起動する", why: "ri-（再び）＋ avviare（始める）" },
  { word: 'telelavoro', bits: ['tele', 'lavor', 'o'], en: "リモートワーク", why: "tele-（遠く）＋ lavoro（仕事）" },
];
export const AFFIX = [['dis-', "元に戻す、逆にする", "disattivare, disinstallare"], ["in-, im-", 'not', "insicuro, impossibile"], ['ri-', 'again', "riavviare, riciclare"],
  ['-zione', '-tion', "la connessione, l’applicazione"], ["-tore, -trice", "行う人や機械", "il ricercatore, la lavatrice"], ['-mente', '-ly', "rapidamente, facilmente"],
  ['-bile', '-able', "riciclabile, accessibile"], ["-ino, -one", "小さい、大きい", "il telefonino, il portone"]];

// ---------- 1.B.5 cognates and false friends ----------
// true: the look-alike means the same
export const COGNATES = [
  { it: "la tecnologia", looks: 'technology', means: 'technology', true: true },
  { it: 'l’applicazione', looks: 'application', means: "アプリケーション、アプリ", true: true },
  { it: 'attuale', looks: 'actual', means: "現在の、今日の", true: false },
  { it: "la fabbrica", looks: 'fabric', means: 'factory', true: false },
];
export const FALSE = [['attuale', "現在の（actual = reale, effettivo）"], ["la fabbrica", "工場（fabric = la stoffa）"], ["la libreria", "書店、本棚（library = la biblioteca）"],
  ["i parenti", "親戚（parents = i genitori）"], ["la fattoria", "農場（factory = la fabbrica）"], ["la camera", "部屋（camera = la macchina fotografica）"], ['educato', "礼儀正しい（educated = istruito）"]];
export const cognatesU = u => COGNATES.map((_, i) => smooth(0.06 + 0.18 * i, 0.2 + 0.18 * i, u) * (1 - smooth(0.88, 0.98, u)));

// ---------- 1.C.1 article and chart: a school in Bari (hypothetical) ----------
export const ARTICLE = {
  title: "Un liceo senza schermi… per un giorno",
  lines: [
    "Ogni giovedì, in un liceo di Bari, gli studenti lasciano il cellulare in una scatola quando entrano in classe.",
    "L’idea è nata dopo un sondaggio: quasi otto studenti su dieci usavano il telefono per i messaggi durante le lezioni.",
    "I professori dicono che il giovedì gli studenti partecipano di più e si distraggono di meno.",
    "Alcuni ragazzi però protestano: usano il cellulare per cercare le parole sul dizionario o l’orario dell’autobus.",
    "«Non vogliamo punire la tecnologia, ma imparare a usarla», spiega la preside.",
  ],
  link: 1,
};
export const SURVEY = {
  title: "Per che cosa usano il cellulare gli studenti durante le lezioni?", place: "un sondaggio a 500 studenti di Bari (ipotetico)",
  rows: [['messaggi', 78], ["social network", 61], ["cercare informazioni", 44], ["calcolatrice o agenda", 29], ['giochi', 17]],
};
export const CHART_KEY = 0;   // the row the article's second sentence rounds to "quasi otto su dieci"
export const chartU = u => ({ bars: SURVEY.rows.map((_, i) => smooth(0.04 + 0.08 * i, 0.16 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u))), tie: smooth(0.5, 0.66, u) * (1 - smooth(0.88, 0.96, u)) });

// ---------- 1.C.1 an interview, in Swiss Italian voices (written for Atlas; the engineer is hypothetical) ----------
export const INTERVIEW = [
  ['A', "Oggi è con noi l’ingegnera Chiara Ferrari, che ha creato un’app per i vigneti del Mendrisiotto, in Ticino. Chiara, com’è nata l’idea?"],
  ['B', "Mio nonno aveva una vigna e irrigava a occhio, come si è sempre fatto. Negli anni di siccità sprecava moltissima acqua."],
  ['A', "E che cosa fa esattamente l’app?"],
  ['B', "Alcuni sensori misurano l’umidità del terreno e l’app avvisa il viticoltore quando e quanto irrigare. Così si risparmia fino a un terzo dell’acqua."],
  ['A', "È cara per un piccolo produttore?"],
  ['B', "Era proprio questa la sfida. Per questo la offriamo alle cooperative: i vicini condividono i sensori e i costi."],
];
export const INTERVIEW_LANG = 'it-CH';
export const interviewU = u => { const n = INTERVIEW.length, k = Math.min(Math.floor(u * n), n - 1), v = u * n - k; return { k, up: smooth(0, 0.25, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 2.C.3 instructional guidance: protect your account (written for Atlas) ----------
export const STEPS = [
  { it: "Crea una password lunga, di almeno dodici caratteri.", verb: "Crea", neg: false },
  { it: "Attiva la verifica in due passaggi.", verb: "Attiva", neg: false },
  { it: "Non condividere il codice con nessuno, nemmeno con gli amici.", verb: "Non condividere", neg: true },
  { it: "Aggiorna le app appena il telefono te lo chiede.", verb: "Aggiorna", neg: false },
  { it: "Esci dall’account quando usi un computer pubblico.", verb: "Esci", neg: false },
];
export const STEPS_LANG = 'it-IT';
export const stepsU = u => STEPS.map((_, i) => smooth(0.05 + 0.16 * i, 0.17 + 0.16 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.A.1 the imperative: tu and Lei, affirmative and negative ----------
export const CMD_ROWS = ["tu, sì", "tu, no", "Lei, sì", "Lei, no"];
export const CMD_VERBS = ['spegnere', 'salvare', 'fare'];
export const CMDS = [['spegni', 'salva', "fa’ / fai"], ["non spegnere", "non salvare", "non fare"], ['spenga', 'salvi', 'faccia'], ["non spenga", "non salvi", "non faccia"]];
export const IRREG = [['fare', "fa’ / fai"], ['dare', "da’ / dai"], ['stare', "sta’ / stai"], ['andare', "va’ / vai"], ['dire', 'di’'], ['essere', 'sii'], ['avere', 'abbi'], ['sapere', 'sappi']];

// ---------- 2.A.1 the subjunctive: a trigger flips the clause ----------
// subj: the trigger takes the subjunctive; the clause's verb is then spenga, else spegni
export const TRIG = [
  { it: "Consiglio che tu", en: "私はあなたに…するよう勧めます", subj: true, why: "勧め" },
  { it: "È importante che tu", en: "あなたが…することが大切です", subj: true, why: "判断を表す非人称表現" },
  { it: "Voglio che tu", en: "〜してほしい", subj: true, why: "願望（新しい主語をとる）" },
  { it: "So che", en: "私はあなたが…することを知っています", subj: false, why: "事実を述べる：直説法" },
];
export const CLAUSE = { ind: 'spegni', subj: 'spenga', stem: 3, rest: "il cellulare in classe." };
export const SUBJ_FORMS = [['parlare', 'parlo', 'parli'], ['prendere', 'prendo', 'prenda'], ['dormire', 'dormo', 'dorma'], ['finire', 'finisco', 'finisca'], ['venire', 'vengo', 'venga']];
export const SUBJ_IRREG = [['essere', 'sia'], ['avere', 'abbia'], ['andare', 'vada'], ['fare', 'faccia'], ['sapere', 'sappia'], ['stare', 'stia'], ['dare', 'dia']];
export const subjU = u => ({ throw: smooth(0.15, 0.4, u) * (1 - smooth(0.85, 1, u)) });

// ---------- 2.A.1 si: impersonal and passive ----------
export const SE = [
  { words: ["Si", 'vende', 'un', 'telefono', 'usato.'], n: 's', en: "中古の携帯電話が売られています。" },
  { words: ["Si", 'vendono', 'dei', 'telefoni', 'usati.'], n: 'p', en: "中古の携帯電話が売られています。" },
];
export const SE_VERB = 1, SE_NOUN = 3;
export const seU = u => ({ swap: smooth(0.4, 0.5, u), follow: smooth(0.52, 0.64, u), back: smooth(0.9, 1, u) });
export const SE_MORE = [["Qui si parla italiano.", "ここではイタリア語が話されています。"], ["Si cercano volontari.", "ボランティアを募集しています。"], ["Si dice che l’intelligenza artificiale cambierà il lavoro.", "人工知能は仕事を変えると言われています。"], ["In questo laboratorio si lavora molto.", "この研究室ではよく働きます。"]];

// ---------- 2.D.1 the essay's paragraphs ----------
export const PARAS = [
  { name: "Introduzione", it: "presenta il tema e la tua posizione", role: "導入：話題と、あなたの立場（行A）" },
  { name: "Argomento 1", it: "una ragione, con le prove di una fonte", role: "主張1、資料からの根拠と、その説明つき" },
  { name: "Argomento 2", it: "un’altra ragione, con un’altra fonte", role: "主張2、別の資料つき" },
  { name: "Argomento 3", it: "l’obiezione, e la tua risposta", role: "反対側の意見とその反論：多くは3つ目の資料" },
  { name: "Conclusione", it: "riassume e chiude", role: "結論：立場を、理由とともにもう一度述べる" },
];
export const essayU = u => PARAS.map((_, i) => smooth(0.05 + 0.16 * i, 0.17 + 0.16 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.D.2 cohesive devices ----------
export const LINK = { a: "Il telelavoro fa risparmiare tempo.", pairs: [
  { c: 'Inoltre,', b: "riduce il traffico.", en: "in addition", does: 'adds' },
  { c: 'Tuttavia,', b: "può isolare i dipendenti.", en: 'however', does: 'contrasts' },
  { c: 'Quindi,', b: "molte aziende lo offrono.", en: 'therefore', does: "結果を導く" },
  { c: "Per esempio,", b: "nessuno perde ore in autobus.", en: "例", does: 'illustrates' },
] };
export const CONNECTORS = [["inoltre, anche", "in addition"], ["tuttavia, però", 'however'], ['invece', "on the other hand"], ["quindi, perciò", 'therefore'],
  ["poiché, dato che", "〜なので、〜だから"], ["anche se, sebbene (+ congiuntivo)", 'although'], ["per esempio, cioè", "たとえば、つまり"], ["in conclusione, insomma", "結論として"]];
