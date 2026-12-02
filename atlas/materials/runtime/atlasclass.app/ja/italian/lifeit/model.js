// Contemporary life (CED Unit 5, effective Fall 2026): everything the pages quote and the figure draws. The CED's
// skills, learning objectives, essential questions (p. 64) and contexts are its own; the story, survey, radio report,
// race guide, sentences and the Q&A are written for Atlas, and every number in them is hypothetical (the pages say so).
// Meal times are typical ranges, not rules. Each scene reads one clock (seconds); with reduced motion each holds its own
// still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { day: 24, infer: 16, chart: 16, guide: 20, doubt: 20, emotion: 16, future: 16, porpara: 16, register: 18, fix: 16, cite: 18, compare: 18, qa: 24 };
export const STILL = { day: 19, infer: 10, chart: 12, guide: 15, doubt: 8, emotion: 5, future: 12, porpara: 10, register: 14, fix: 11, cite: 14, compare: 15, qa: 4 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'it-IT';

// ---------- the opener: one day, two communities (typical times, hours from midnight) ----------
export const DAY = { from: 6, to: 24 };
export const MEALS = {
  it: { name: "イタリア", it: "in Italia", meals: [['colazione', 7.5], ['pranzo', 13], ['merenda', 16.5], ['cena', 20.5]] },
  us: { name: "アメリカの町", it: "in una cittadina degli Stati Uniti", meals: [['breakfast', 7], ['lunch', 12], ['dinner', 18.5]] },
};
export const hourAt = u => DAY.from + (DAY.to - DAY.from) * smooth(0.04, 0.9, u);
export const clock = h => `${Math.floor(h)}:${String(Math.round((h % 1) * 60) % 60).padStart(2, '0')}`;
export const ESSENTIAL = [
  ["Com’è cambiata la vita contemporanea negli ultimi 20 anni?", "現代の暮らしは、この20年でどう変わったか?"],
  ["Quale impatto hanno i valori e le tradizioni sulla vita contemporanea?", "文化的な価値観や伝統は、現代の暮らしにどんな影響を与えるか?"],
];
export const CONTEXTS = ["教育と職業", "娯楽とメディア", "食と健康", "ポップカルチャー", "スポーツと余暇", "旅行と観光"];

// ---------- 1.C.3 inference: a short narrative written for Atlas ----------
export const STORY = {
  lines: [
    "Giulia lasciò la valigia vicino alla porta e guardò la cucina per l’ultima volta.",
    "La tazzina di suo padre era al solito posto, accanto alla moka, come ogni mattina da vent’anni.",
    "Sul telefono brillava il biglietto aereo: solo andata.",
    "Sua madre le aveva preparato un pacchetto di panini, «perché sull’aereo si mangia male».",
    "In macchina, fino all’aeroporto, nessuno parlò.",
    "Al gate suo padre la abbracciò a lungo e le disse: «Chiamaci quando arrivi, anche se è tardi».",
  ],
  // what the text never says, and the lines that show it
  infer: [
    { line: 2, says: "solo andata（片道）", means: "ジュリアは長い間、もしかすると永遠に、家を離れようとしている" },
    { line: 4, says: "nessuno parlò（誰も話さなかった）", means: "家族は悲しんでいる、あるいは感情をこらえている" },
    { line: 3, says: "サンドイッチの包み", means: "母親は食べ物で思いやりを示している" },
  ],
};
export const inferU = u => ({ clue: smooth(0.06, 0.2, u), more: smooth(0.28, 0.44, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.C.2 conclusions: an audio report with a chart (both hypothetical, Bologna) ----------
export const SPORT = {
  title: "Giovani che fanno sport almeno tre volte alla settimana", place: "un sondaggio a 1.200 giovani di Bologna (ipotetico)", n: 1200,
  rows: [["12–14 anni", 71], ["15–17 anni", 54], ["18–20 anni", 38], ["21–24 anni", 31]],
};
export const REPORT = [
  ['A', "Secondo un sondaggio a milleduecento giovani bolognesi, con l’età si abbandona lo sport: sette ragazzi su dieci tra i dodici e i quattordici anni si allenano tre volte alla settimana; a vent’anni, meno di quattro."],
  ['B', "Io giocavo a pallavolo nella squadra del quartiere. Quando ho cominciato l’università e a lavorare in un bar il fine settimana, non ce la facevo più con gli orari."],
  ['A', "Gli allenatori propongono squadre miste per giovani adulti, con allenamenti la sera tardi. Alcune hanno già la lista d’attesa."],
];
export const REPORT_LANG = 'it-IT';
export const chartU = u => SPORT.rows.map((_, i) => smooth(0.04 + 0.1 * i, 0.16 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- instructional guidance: before your first fun run (written for Atlas) ----------
export const STEPS = [
  { it: "Iscriviti sul sito entro il 10 maggio.", en: "5月10日までにウェブサイトで申し込みましょう。" },
  { it: "Ritira il pettorale sabato, al palazzetto dello sport.", en: "土曜日に体育館でゼッケンを受け取りましょう。" },
  { it: "Non mettere scarpe nuove il giorno della corsa.", en: "レース当日は、おろしたての靴をはかないでください。" },
  { it: "Bevi acqua prima di avere sete.", en: "のどが渇く前に水を飲んでください。" },
  { it: "Se ti gira la testa, fermati e avvisa un volontario.", en: "めまいがしたら、止まってボランティアに知らせてください。" },
];
export const STEP_INFER = 2;   // the step whose reason is left unsaid: break new shoes in first
export const guideU = u => STEPS.map((_, i) => smooth(0.04 + 0.15 * i, 0.14 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the subjunctive after opinion and doubt (Italian: credo che takes it too) ----------
// each trigger and the mood its clause takes; the clause is the same each time
export const DOUBT = [
  { t: "So che", mood: 'ind', en: "私は〜ということを知っている" }, { t: "Credo che", mood: 'subj', en: "〜と思う" },
  { t: "È vero che", mood: 'ind', en: "〜は本当だ" }, { t: "Dubito che", mood: 'subj', en: "〜を疑う" },
];
export const CLAUSE = { subj: "la dieta", ind: 'è', sub: "sia", rest: 'sana' };
export const MORE_DOUBT = { subj: ["credere che", "pensare che", "dubitare che", "non essere sicuro che", "sembrare che", "è possibile che", "immaginare che", "sperare che"], ind: ["sapere che", "è vero che", "è certo che", "è chiaro che", "vedere che"] };
export const doubtU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, flip: smooth(0.15, 0.35, v) }; };

// ---------- the subjunctive after emotion; one subject takes di + infinitive ----------
export const EMOTION = {
  two: { words: ["Sono contento", 'che', "tu venga", "alla festa"], en: "あなたがパーティーに来てくれてうれしいです。" },
  one: { words: ["Sono contento", "di venire", "alla festa"], en: "パーティーに行けてうれしいです。" },
  triggers: [["sono contento che", "私は〜ということがうれしい"], ["mi dispiace che", "私は〜ということが残念だ"], ["mi sorprende che", "私は〜ということに驚く"], ["mi dà fastidio che", "私は〜ということが気にかかる"], ["ho paura che", "私は〜ではないかと恐れる"], ["è un peccato che", "〜は残念だ"]],
};
export const emoU = u => ({ a: smooth(0.06, 0.2, u) * (1 - smooth(0.46, 0.54, u)), b: smooth(0.54, 0.68, u) * (1 - smooth(0.92, 1, u)) });

// ---------- the future and the conditional ----------
export const FUT = ['parlerò', 'parlerai', 'parlerà', 'parleremo', 'parlerete', 'parleranno'];
export const COND = ['parlerei', 'parleresti', 'parlerebbe', 'parleremmo', 'parlereste', 'parlerebbero'];
export const PERSONS = ['io', 'tu', "lui, lei, Lei", 'noi', 'voi', 'loro'];
export const STEMS = [['avere', 'avr-'], ['andare', 'andr-'], ['potere', 'potr-'], ['fare', 'far-'], ['essere', 'sar-'], ['venire', 'verr-'], ['volere', 'vorr-'], ['sapere', 'sapr-']];
export const PLANS = [
  { t: 2, it: "L’anno prossimo studierò a Bologna.", en: "来年、私はボローニャで勉強します。", kind: 'future' },
  { t: 4, it: "Poi cercherò lavoro in un albergo.", en: "それから、ホテルで仕事を探します。", kind: 'future' },
  { t: 5.5, it: "Se avessi i soldi, viaggerei per tutta l’Italia.", en: "お金があれば、イタリア中を旅行するのに。", kind: 'conditional' },
];
export const futU = u => ({ a: smooth(0.05, 0.18, u), b: smooth(0.24, 0.38, u), c: smooth(0.46, 0.62, u), back: smooth(0.9, 0.98, u) });

// ---------- prepositions of place and movement (the scene keeps its Spanish-pilot key, porpara) ----------
export const PREP = [
  ['a', "都市へ、または都市で", "Vado a Napoli. Abito a Napoli.", "私はナポリへ行きます。私はナポリに住んでいます。"],
  ['in', "国、地域、大きな島へ、またはそこで", "Vado in Italia, in Toscana, in Sicilia.", "私はイタリアへ、トスカーナへ、シチリアへ行きます。"],
  ['in', "交通手段", "Viaggio in treno.", "私は電車で旅行します。"],
  ['da', 'from', "Parto da Milano alle otto.", "私は8時にミラノを出発します。"],
  ['da', "誰かの家へ、または家で", "Vado da Marco, poi dal medico.", "私はマルコの家へ行き、それから医者のところへ行きます。"],
  ['per', "〜を通って、通りかかって、〜へ向けて出発して", "Passo per Firenze. Parto per Napoli.", "私はフィレンツェを通ります。私はナポリへ向けて出発します。"],
  ['di', "出身、essere とともに", "Sono di Palermo.", "私はパレルモの出身です。"],
  ['su', 'on', "Il biglietto è sul tavolo.", "切符はテーブルの上にあります。"],
];
// the articulated prepositions: preposition + definite article, written as one word
export const ART = ['il', 'lo', 'la', 'i', 'gli', 'le'];
export const ARTIC = [['di', 'del', 'dello', 'della', 'dei', 'degli', 'delle'], ['a', 'al', 'allo', 'alla', 'ai', 'agli', 'alle'], ['da', 'dal', 'dallo', 'dalla', 'dai', 'dagli', 'dalle'],
  ['in', 'nel', 'nello', 'nella', 'nei', 'negli', 'nelle'], ['su', 'sul', 'sullo', 'sulla', 'sui', 'sugli', 'sulle']];
export const routeU = u => ({ go: smooth(0.06, 0.8, u), back: smooth(0.9, 0.98, u) });

// ---------- 2.A.4 register: how far apart, for whom ----------
export const SITUATIONS = [
  { who: "同い年の友人", it: "Vieni alla partita sabato?", form: 'tu', gap: 2.6 },
  { who: "試験の録音された対話相手", it: "Potrebbe ripetere la domanda, per favore?", form: "Lei（または質問に合わせる）", gap: 7 },
  { who: "面接官", it: "La ringrazio molto per il Suo tempo.", form: "Lei", gap: 8.4 },
];

// ---------- 2.B.2 self-correction: the slip stays (it was spoken), the repair follows ----------
export const FIX = { words: ["Ieri", "ho andato", 'scusa,', "sono andato", "al cinema con i miei cugini"], slip: 1, cue: 2, repair: 3 };
export const fixU = u => ({ slip: smooth(0.06, 0.2, u), cue: smooth(0.34, 0.46, u), repair: smooth(0.46, 0.6, u), back: smooth(0.9, 0.98, u) });
export const FILLERS = ['allora…', 'dunque…', 'cioè…', 'insomma…', 'diciamo…', "fammi pensare…"];

// ---------- 2.C.5 citing sources aloud ----------
export const CITES = [
  ["Secondo la fonte 1, …", "資料1によると、…"],
  ["Come dice l’articolo di…, …", "…による記事が述べているように、…"],
  ["Nell’intervista che ho ascoltato, …", "私が聞いたインタビューでは、…"],
  ["I dati del grafico mostrano che…", "グラフのデータは、…ことを示しています"],
];
export const citeU = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, on: smooth(0.1, 0.35, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 3.A.2 the cultural comparison: two communities, row by row ----------
export const COMPARE = {
  left: "多くのイタリアの学生の昼食", right: "アメリカの多くの高校での昼食",
  rows: [
    { kind: 'product', a: "家での il pranzo：primo（パスタ、米、またはスープ）、たいてい付け合わせつきの secondo、果物", b: "トレーの昼食、またはお弁当" },
    { kind: 'practice', a: "多くの中学校と高校は午後1時か2時ごろに終わり、生徒はその後に家で食べる", b: "カフェテリアで半時間ほど、授業のあいだに" },
    { kind: 'perspective', a: "食事は本当のひと休みで、食卓で分かち合う", b: "学校の1日は、授業や活動のための時間を重んじる" },
  ],
};
export const compareU = u => COMPARE.rows.map((_, i) => smooth(0.06 + 0.24 * i, 0.22 + 0.24 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the Project Q&A (CED p. 90; scoring guidelines pp. 123–131) ----------
export const QA = {
  intro: [['A', "Grazie per la tua presentazione sulla musica e i giovani. Ti farò quattro domande."]],
  qs: [
    "Come hai trovato le informazioni per la tua presentazione?",
    "Quale aspetto di quella musica ti sembra più importante per i giovani di quella comunità?",
    "In che cosa è simile o diversa dalla musica che ascoltano i giovani della tua comunità?",
    "Pensi che quella musica sarà ancora importante tra vent’anni? Perché?",
  ],
  seconds: 40, plays: 2, points: 9,
  rubric: [["課題の遂行", 2, "各質問に、適切かつ十分に答える"], ["文化の理解", 2, "少なくとも1つの答えで、文化の比較、または視点と産物・実践についての考察"],
    ["言語運用", 3, "多様な語彙と構文、妨げにならない誤り"], ["流暢さ", 2, "はっきりした発音、自然な速さとイントネーション"]],
  shape: ["答え", "理性", "例", "つなぐ"],
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, ask: smooth(0, 0.15, v) * (1 - smooth(0.85, 1, v)), sweep: smooth(0.2, 0.95, v) }; };
