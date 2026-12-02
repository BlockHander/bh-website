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
  { row: 'A', name: "Vị trí", max: 1, top: "nêu một lập trường trả lời trực tiếp đề bài" },
  { row: 'B', name: "Sử dụng nguồn", max: 2, top: "dùng cả ba nguồn để hỗ trợ lập trường, ít hoặc không hiểu sai" },
  { row: 'C', name: "Lập luận", max: 2, top: "đưa ra các luận điểm và giải thích bằng chứng cho thấy chúng ủng hộ quan điểm như thế nào" },
  { row: 'D', name: "Tổ chức", max: 2, top: "một cấu trúc logic, với các phương tiện liên kết làm mạch văn trôi chảy hơn" },
  { row: 'E', name: "Kiểm soát ngôn ngữ", max: 3, top: "vốn từ và cấu trúc rất đa dạng, không có lỗi nào cản trở việc hiểu" },
];
// a sample essay's scores, filled in row by row on the rubric board (written for Atlas)
export const SCORED = [1, 2, 2, 1, 2];
export const rubricU = u => ROWS.map((_, i) => smooth(0.06 + 0.15 * i, 0.18 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.B.5 a word from context ----------
export const CONTEXT = { words: ["Gli", 'agricoltori', 'irrigano', 'meno', 'perché', "un sensore", 'misura', 'l’umidità', "del terreno."],
  unknown: 2, cues: [1, 7, 8], gloss: "nước (ruộng của họ)", en: "Những người nông dân tưới ít nước hơn vì một cảm biến đo độ ẩm trong đất." };
export const contextU = u => ({ cue: [0, 1, 2].map(i => smooth(0.08 + 0.18 * i, 0.2 + 0.18 * i, u) * (1 - smooth(0.88, 0.98, u))), guess: smooth(0.66, 0.78, u) * (1 - smooth(0.88, 0.98, u)) });

// ---------- 1.B.5 word formation: prefix, root, ending ----------
export const PARTS = [
  { word: 'disconnettere', bits: ['dis', 'connett', 'ere'], en: "ngắt kết nối", why: "dis- làm ngược lại: connettere → disconnettere" },
  { word: 'riavviare', bits: ['ri', 'avvi', 'are'], en: "khởi động lại", why: "ri- (lại) + avviare (bắt đầu)" },
  { word: 'telelavoro', bits: ['tele', 'lavor', 'o'], en: "làm việc từ xa", why: "tele- (từ xa) + lavoro (công việc)" },
];
export const AFFIX = [['dis-', "hủy hoặc đảo ngược", "disattivare, disinstallare"], ["in-, im-", 'not', "insicuro, impossibile"], ['ri-', 'again', "riavviare, riciclare"],
  ['-zione', '-tion', "la connessione, l’applicazione"], ["-tore, -trice", "một người hoặc máy làm việc đó", "il ricercatore, la lavatrice"], ['-mente', '-ly', "rapidamente, facilmente"],
  ['-bile', '-able', "riciclabile, accessibile"], ["-ino, -one", "nhỏ, lớn", "il telefonino, il portone"]];

// ---------- 1.B.5 cognates and false friends ----------
// true: the look-alike means the same
export const COGNATES = [
  { it: "la tecnologia", looks: 'technology', means: 'technology', true: true },
  { it: 'l’applicazione', looks: 'application', means: "ứng dụng (app), đơn xin", true: true },
  { it: 'attuale', looks: 'actual', means: "hiện hành, đương thời", true: false },
  { it: "la fabbrica", looks: 'fabric', means: 'factory', true: false },
];
export const FALSE = [['attuale', "hiện hành (actual = reale, effettivo)"], ["la fabbrica", "nhà máy (fabric = la stoffa)"], ["la libreria", "hiệu sách, tủ sách (library = la biblioteca)"],
  ["i parenti", "họ hàng (parents = i genitori)"], ["la fattoria", "trang trại (factory = la fabbrica)"], ["la camera", "căn phòng (camera = la macchina fotografica)"], ['educato', "lịch sự (educated = istruito)"]];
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
  { it: "Consiglio che tu", en: "Tôi khuyên bạn rằng", subj: true, why: "một lời khuyên" },
  { it: "È importante che tu", en: "Điều quan trọng là bạn", subj: true, why: "một cách diễn đạt phán đoán không có chủ ngữ cụ thể" },
  { it: "Voglio che tu", en: "Tôi muốn bạn", subj: true, why: "một mong muốn, với chủ ngữ mới" },
  { it: "So che", en: "Tôi biết rằng bạn", subj: false, why: "một câu khẳng định sự thật: lối trực thuyết" },
];
export const CLAUSE = { ind: 'spegni', subj: 'spenga', stem: 3, rest: "il cellulare in classe." };
export const SUBJ_FORMS = [['parlare', 'parlo', 'parli'], ['prendere', 'prendo', 'prenda'], ['dormire', 'dormo', 'dorma'], ['finire', 'finisco', 'finisca'], ['venire', 'vengo', 'venga']];
export const SUBJ_IRREG = [['essere', 'sia'], ['avere', 'abbia'], ['andare', 'vada'], ['fare', 'faccia'], ['sapere', 'sappia'], ['stare', 'stia'], ['dare', 'dia']];
export const subjU = u => ({ throw: smooth(0.15, 0.4, u) * (1 - smooth(0.85, 1, u)) });

// ---------- 2.A.1 si: impersonal and passive ----------
export const SE = [
  { words: ["Si", 'vende', 'un', 'telefono', 'usato.'], n: 's', en: "Một chiếc điện thoại cũ đang được bán." },
  { words: ["Si", 'vendono', 'dei', 'telefoni', 'usati.'], n: 'p', en: "Những chiếc điện thoại cũ đang được bán." },
];
export const SE_VERB = 1, SE_NOUN = 3;
export const seU = u => ({ swap: smooth(0.4, 0.5, u), follow: smooth(0.52, 0.64, u), back: smooth(0.9, 1, u) });
export const SE_MORE = [["Qui si parla italiano.", "Ở đây người ta nói tiếng Ý."], ["Si cercano volontari.", "Cần tuyển tình nguyện viên."], ["Si dice che l’intelligenza artificiale cambierà il lavoro.", "Người ta nói rằng trí tuệ nhân tạo sẽ thay đổi công việc."], ["In questo laboratorio si lavora molto.", "Người ta làm việc chăm chỉ trong phòng thí nghiệm này."]];

// ---------- 2.D.1 the essay's paragraphs ----------
export const PARAS = [
  { name: "Introduzione", it: "presenta il tema e la tua posizione", role: "mở bài: chủ đề và lập trường của bạn (Hàng A)" },
  { name: "Argomento 1", it: "una ragione, con le prove di una fonte", role: "luận điểm 1, với bằng chứng từ một nguồn, được giải thích" },
  { name: "Argomento 2", it: "un’altra ragione, con un’altra fonte", role: "luận điểm 2, với một nguồn khác" },
  { name: "Argomento 3", it: "l’obiezione, e la tua risposta", role: "phía bên kia, được đáp lại: thường là nguồn thứ ba" },
  { name: "Conclusione", it: "riassume e chiude", role: "kết luận: lập trường, nhắc lại cùng các lý do" },
];
export const essayU = u => PARAS.map((_, i) => smooth(0.05 + 0.16 * i, 0.17 + 0.16 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.D.2 cohesive devices ----------
export const LINK = { a: "Il telelavoro fa risparmiare tempo.", pairs: [
  { c: 'Inoltre,', b: "riduce il traffico.", en: "in addition", does: 'adds' },
  { c: 'Tuttavia,', b: "può isolare i dipendenti.", en: 'however', does: 'contrasts' },
  { c: 'Quindi,', b: "molte aziende lo offrono.", en: 'therefore', does: "rút ra hệ quả" },
  { c: "Per esempio,", b: "nessuno perde ore in autobus.", en: "ví dụ", does: 'illustrates' },
] };
export const CONNECTORS = [["inoltre, anche", "in addition"], ["tuttavia, però", 'however'], ['invece', "on the other hand"], ["quindi, perciò", 'therefore'],
  ["poiché, dato che", "vì, bởi vì"], ["anche se, sebbene (+ congiuntivo)", 'although'], ["per esempio, cioè", "ví dụ, tức là"], ["in conclusione, insomma", "tóm lại"]];
