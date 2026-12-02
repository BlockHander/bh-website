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
  it: { name: "意大利", it: "in Italia", meals: [['colazione', 7.5], ['pranzo', 13], ['merenda', 16.5], ['cena', 20.5]] },
  us: { name: "美国小镇", it: "in una cittadina degli Stati Uniti", meals: [['breakfast', 7], ['lunch', 12], ['dinner', 18.5]] },
};
export const hourAt = u => DAY.from + (DAY.to - DAY.from) * smooth(0.04, 0.9, u);
export const clock = h => `${Math.floor(h)}:${String(Math.round((h % 1) * 60) % 60).padStart(2, '0')}`;
export const ESSENTIAL = [
  ["Com’è cambiata la vita contemporanea negli ultimi 20 anni?", "过去 20 年当代生活发生了怎样的变化？"],
  ["Quale impatto hanno i valori e le tradizioni sulla vita contemporanea?", "文化价值观和传统对当代生活有什么影响？"],
];
export const CONTEXTS = ["教育与职业", "娱乐与媒体", "饮食与健康", "流行文化", "体育与休闲", "旅行与旅游"];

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
    { line: 2, says: "solo andata(单程)", means: "朱莉娅要离开家很长时间,也许是永远" },
    { line: 4, says: "nessuno parlò(没有人说话)", means: "家人很难过，或者在克制感情" },
    { line: 3, says: "一包三明治", means: "她的母亲通过食物表达关爱" },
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
  { it: "Iscriviti sul sito entro il 10 maggio.", en: "5 月 10 日前在网站上报名。" },
  { it: "Ritira il pettorale sabato, al palazzetto dello sport.", en: "星期六到体育馆领取你的号码布。" },
  { it: "Non mettere scarpe nuove il giorno della corsa.", en: "比赛当天不要穿全新的鞋。" },
  { it: "Bevi acqua prima di avere sete.", en: "不渴之前就要喝水。" },
  { it: "Se ti gira la testa, fermati e avvisa un volontario.", en: "如果你感到头晕，停下来告诉一位志愿者。" },
];
export const STEP_INFER = 2;   // the step whose reason is left unsaid: break new shoes in first
export const guideU = u => STEPS.map((_, i) => smooth(0.04 + 0.15 * i, 0.14 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the subjunctive after opinion and doubt (Italian: credo che takes it too) ----------
// each trigger and the mood its clause takes; the clause is the same each time
export const DOUBT = [
  { t: "So che", mood: 'ind', en: "我知道" }, { t: "Credo che", mood: 'subj', en: "我认为" },
  { t: "È vero che", mood: 'ind', en: "确实" }, { t: "Dubito che", mood: 'subj', en: "我怀疑" },
];
export const CLAUSE = { subj: "la dieta", ind: 'è', sub: "sia", rest: 'sana' };
export const MORE_DOUBT = { subj: ["credere che", "pensare che", "dubitare che", "non essere sicuro che", "sembrare che", "è possibile che", "immaginare che", "sperare che"], ind: ["sapere che", "è vero che", "è certo che", "è chiaro che", "vedere che"] };
export const doubtU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, flip: smooth(0.15, 0.35, v) }; };

// ---------- the subjunctive after emotion; one subject takes di + infinitive ----------
export const EMOTION = {
  two: { words: ["Sono contento", 'che', "tu venga", "alla festa"], en: "你来参加聚会，我很高兴。" },
  one: { words: ["Sono contento", "di venire", "alla festa"], en: "我能来参加聚会，我很高兴。" },
  triggers: [["sono contento che", "我很高兴"], ["mi dispiace che", "我很遗憾"], ["mi sorprende che", "令我惊讶的是"], ["mi dà fastidio che", "令我困扰的是"], ["ho paura che", "我担心"], ["è un peccato che", "可惜……"]],
};
export const emoU = u => ({ a: smooth(0.06, 0.2, u) * (1 - smooth(0.46, 0.54, u)), b: smooth(0.54, 0.68, u) * (1 - smooth(0.92, 1, u)) });

// ---------- the future and the conditional ----------
export const FUT = ['parlerò', 'parlerai', 'parlerà', 'parleremo', 'parlerete', 'parleranno'];
export const COND = ['parlerei', 'parleresti', 'parlerebbe', 'parleremmo', 'parlereste', 'parlerebbero'];
export const PERSONS = ['io', 'tu', "lui, lei, Lei", 'noi', 'voi', 'loro'];
export const STEMS = [['avere', 'avr-'], ['andare', 'andr-'], ['potere', 'potr-'], ['fare', 'far-'], ['essere', 'sar-'], ['venire', 'verr-'], ['volere', 'vorr-'], ['sapere', 'sapr-']];
export const PLANS = [
  { t: 2, it: "L’anno prossimo studierò a Bologna.", en: "明年我会在博洛尼亚学习。", kind: 'future' },
  { t: 4, it: "Poi cercherò lavoro in un albergo.", en: "然后我将在一家旅馆找工作。", kind: 'future' },
  { t: 5.5, it: "Se avessi i soldi, viaggerei per tutta l’Italia.", en: "如果我有钱,我会游遍整个意大利。", kind: 'conditional' },
];
export const futU = u => ({ a: smooth(0.05, 0.18, u), b: smooth(0.24, 0.38, u), c: smooth(0.46, 0.62, u), back: smooth(0.9, 0.98, u) });

// ---------- prepositions of place and movement (the scene keeps its Spanish-pilot key, porpara) ----------
export const PREP = [
  ['a', "去某个城市或在某个城市", "Vado a Napoli. Abito a Napoli.", "我要去那不勒斯。我住在那不勒斯。"],
  ['in', "去某个国家、地区或大岛,或在那里", "Vado in Italia, in Toscana, in Sicilia.", "我要去意大利、托斯卡纳、西西里。"],
  ['in', "一种交通工具", "Viaggio in treno.", "我坐火车旅行。"],
  ['da', 'from', "Parto da Milano alle otto.", "我 8 点从米兰出发。"],
  ['da', "去某人家或在某人家", "Vado da Marco, poi dal medico.", "我要去马可家,然后去看医生。"],
  ['per', "经过,路过;动身前往", "Passo per Firenze. Parto per Napoli.", "我路过佛罗伦萨。我动身前往那不勒斯。"],
  ['di', "来源,与 essere 连用", "Sono di Palermo.", "我来自巴勒莫。"],
  ['su', 'on', "Il biglietto è sul tavolo.", "票在桌子上。"],
];
// the articulated prepositions: preposition + definite article, written as one word
export const ART = ['il', 'lo', 'la', 'i', 'gli', 'le'];
export const ARTIC = [['di', 'del', 'dello', 'della', 'dei', 'degli', 'delle'], ['a', 'al', 'allo', 'alla', 'ai', 'agli', 'alle'], ['da', 'dal', 'dallo', 'dalla', 'dai', 'dagli', 'dalle'],
  ['in', 'nel', 'nello', 'nella', 'nei', 'negli', 'nelle'], ['su', 'sul', 'sullo', 'sulla', 'sui', 'sugli', 'sulle']];
export const routeU = u => ({ go: smooth(0.06, 0.8, u), back: smooth(0.9, 0.98, u) });

// ---------- 2.A.4 register: how far apart, for whom ----------
export const SITUATIONS = [
  { who: "与你同龄的朋友", it: "Vieni alla partita sabato?", form: 'tu', gap: 2.6 },
  { who: "考试中的录音对话者", it: "Potrebbe ripetere la domanda, per favore?", form: "Lei(或与提问保持一致)", gap: 7 },
  { who: "面试官", it: "La ringrazio molto per il Suo tempo.", form: "Lei", gap: 8.4 },
];

// ---------- 2.B.2 self-correction: the slip stays (it was spoken), the repair follows ----------
export const FIX = { words: ["Ieri", "ho andato", 'scusa,', "sono andato", "al cinema con i miei cugini"], slip: 1, cue: 2, repair: 3 };
export const fixU = u => ({ slip: smooth(0.06, 0.2, u), cue: smooth(0.34, 0.46, u), repair: smooth(0.46, 0.6, u), back: smooth(0.9, 0.98, u) });
export const FILLERS = ['allora…', 'dunque…', 'cioè…', 'insomma…', 'diciamo…', "fammi pensare…"];

// ---------- 2.C.5 citing sources aloud ----------
export const CITES = [
  ["Secondo la fonte 1, …", "根据资料 1，……"],
  ["Come dice l’articolo di…, …", "正如……所写的文章所说，……"],
  ["Nell’intervista che ho ascoltato, …", "在我听的那段访谈中，……"],
  ["I dati del grafico mostrano che…", "图表的数据表明……"],
];
export const citeU = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, on: smooth(0.1, 0.35, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 3.A.2 the cultural comparison: two communities, row by row ----------
export const COMPARE = {
  left: "许多意大利学生的午餐", right: "许多美国高中的午餐",
  rows: [
    { kind: 'product', a: "il pranzo 在家吃:一道 primo(意面、米饭或汤),常常还有一道 secondo 配配菜,以及水果", b: "托盘午餐或自带午餐" },
    { kind: 'practice', a: "许多初中和高中在下午 1 点或 2 点前后放学,学生之后回家吃饭", b: "在自助餐厅大约半小时，在两节课之间" },
    { kind: 'perspective', a: "这顿饭是一次真正的停顿,大家围坐在餐桌旁一起吃", b: "学校的一天看重上课和活动的时间" },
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
  rubric: [["任务完成", 2, "恰当而完整地回答每个问题"], ["文化理解", 2, "至少在一个回答中做文化比较，或者思考观念与产品或实践的关系"],
    ["语言控制", 3, "词汇和结构多样，错误不妨碍理解"], ["流利度", 2, "发音清晰，语速和语调自然"]],
  shape: ["答案", "理性", "例子", "联系"],
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, ask: smooth(0, 0.15, v) * (1 - smooth(0.85, 1, v)), sweep: smooth(0.2, 0.95, v) }; };
