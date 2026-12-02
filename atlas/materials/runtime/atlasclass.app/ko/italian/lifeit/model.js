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
  it: { name: "이탈리아", it: "in Italia", meals: [['colazione', 7.5], ['pranzo', 13], ['merenda', 16.5], ['cena', 20.5]] },
  us: { name: "미국 소도시", it: "in una cittadina degli Stati Uniti", meals: [['breakfast', 7], ['lunch', 12], ['dinner', 18.5]] },
};
export const hourAt = u => DAY.from + (DAY.to - DAY.from) * smooth(0.04, 0.9, u);
export const clock = h => `${Math.floor(h)}:${String(Math.round((h % 1) * 60) % 60).padStart(2, '0')}`;
export const ESSENTIAL = [
  ["Com’è cambiata la vita contemporanea negli ultimi 20 anni?", "현대 생활은 지난 20년 동안 어떻게 변했는가?"],
  ["Quale impatto hanno i valori e le tradizioni sulla vita contemporanea?", "문화적 가치와 전통은 현대 생활에 어떤 영향을 미치는가?"],
];
export const CONTEXTS = ["교육과 진로", "오락과 미디어", "음식과 건강", "대중문화", "스포츠와 여가", "여행과 관광"];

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
    { line: 2, says: "solo andata(편도)", means: "줄리아는 오랫동안, 어쩌면 영영 집을 떠난다" },
    { line: 4, says: "nessuno parlò(아무도 말하지 않았다)", means: "가족은 슬퍼하거나 감정을 참고 있습니다" },
    { line: 3, says: "샌드위치 한 꾸러미", means: "어머니는 음식으로 마음을 보여 준다" },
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
  { it: "Iscriviti sul sito entro il 10 maggio.", en: "5월 10일까지 웹사이트에서 신청하세요." },
  { it: "Ritira il pettorale sabato, al palazzetto dello sport.", en: "토요일에 체육관에서 참가 번호를 받으세요." },
  { it: "Non mettere scarpe nuove il giorno della corsa.", en: "경주 당일에는 새 신발을 신지 마세요." },
  { it: "Bevi acqua prima di avere sete.", en: "목마르기 전에 물을 마시세요." },
  { it: "Se ti gira la testa, fermati e avvisa un volontario.", en: "어지러우면 멈추고 자원봉사자에게 알리세요." },
];
export const STEP_INFER = 2;   // the step whose reason is left unsaid: break new shoes in first
export const guideU = u => STEPS.map((_, i) => smooth(0.04 + 0.15 * i, 0.14 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the subjunctive after opinion and doubt (Italian: credo che takes it too) ----------
// each trigger and the mood its clause takes; the clause is the same each time
export const DOUBT = [
  { t: "So che", mood: 'ind', en: "나는 ...를 안다" }, { t: "Credo che", mood: 'subj', en: "나는 ~라고 생각한다" },
  { t: "È vero che", mood: 'ind', en: "~는 사실이다" }, { t: "Dubito che", mood: 'subj', en: "나는 ~인지 의심스럽다" },
];
export const CLAUSE = { subj: "la dieta", ind: 'è', sub: "sia", rest: 'sana' };
export const MORE_DOUBT = { subj: ["credere che", "pensare che", "dubitare che", "non essere sicuro che", "sembrare che", "è possibile che", "immaginare che", "sperare che"], ind: ["sapere che", "è vero che", "è certo che", "è chiaro che", "vedere che"] };
export const doubtU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, flip: smooth(0.15, 0.35, v) }; };

// ---------- the subjunctive after emotion; one subject takes di + infinitive ----------
export const EMOTION = {
  two: { words: ["Sono contento", 'che', "tu venga", "alla festa"], en: "네가 파티에 와서 기쁘다." },
  one: { words: ["Sono contento", "di venire", "alla festa"], en: "나는 파티에 가서 기쁘다." },
  triggers: [["sono contento che", "...해서 기쁘다"], ["mi dispiace che", "...해서 유감이다"], ["mi sorprende che", "...라서 놀랍다"], ["mi dà fastidio che", "...라서 거슬린다"], ["ho paura che", "...일까 봐 두렵다"], ["è un peccato che", "~라니 유감이다"]],
};
export const emoU = u => ({ a: smooth(0.06, 0.2, u) * (1 - smooth(0.46, 0.54, u)), b: smooth(0.54, 0.68, u) * (1 - smooth(0.92, 1, u)) });

// ---------- the future and the conditional ----------
export const FUT = ['parlerò', 'parlerai', 'parlerà', 'parleremo', 'parlerete', 'parleranno'];
export const COND = ['parlerei', 'parleresti', 'parlerebbe', 'parleremmo', 'parlereste', 'parlerebbero'];
export const PERSONS = ['io', 'tu', "lui, lei, Lei", 'noi', 'voi', 'loro'];
export const STEMS = [['avere', 'avr-'], ['andare', 'andr-'], ['potere', 'potr-'], ['fare', 'far-'], ['essere', 'sar-'], ['venire', 'verr-'], ['volere', 'vorr-'], ['sapere', 'sapr-']];
export const PLANS = [
  { t: 2, it: "L’anno prossimo studierò a Bologna.", en: "내년에 나는 볼로냐에서 공부할 것이다.", kind: 'future' },
  { t: 4, it: "Poi cercherò lavoro in un albergo.", en: "그다음 나는 호텔에서 일자리를 찾을 것이다.", kind: 'future' },
  { t: 5.5, it: "Se avessi i soldi, viaggerei per tutta l’Italia.", en: "돈이 있다면 나는 이탈리아 전역을 여행할 텐데.", kind: 'conditional' },
];
export const futU = u => ({ a: smooth(0.05, 0.18, u), b: smooth(0.24, 0.38, u), c: smooth(0.46, 0.62, u), back: smooth(0.9, 0.98, u) });

// ---------- prepositions of place and movement (the scene keeps its Spanish-pilot key, porpara) ----------
export const PREP = [
  ['a', "도시로 또는 도시에서", "Vado a Napoli. Abito a Napoli.", "나는 나폴리에 간다. 나는 나폴리에 산다."],
  ['in', "나라, 지방, 큰 섬으로 또는 그곳에서", "Vado in Italia, in Toscana, in Sicilia.", "나는 이탈리아에, 토스카나에, 시칠리아에 간다."],
  ['in', "교통수단", "Viaggio in treno.", "나는 기차로 여행한다."],
  ['da', 'from', "Parto da Milano alle otto.", "나는 8시에 밀라노에서 출발한다."],
  ['da', "누군가의 집으로 또는 집에서", "Vado da Marco, poi dal medico.", "나는 마르코의 집에 갔다가 병원에 간다."],
  ['per', "~을 지나서, 거쳐서, ~을 향해 떠남", "Passo per Firenze. Parto per Napoli.", "나는 피렌체를 지나간다. 나는 나폴리로 떠난다."],
  ['di', "출신, essere와 함께", "Sono di Palermo.", "나는 팔레르모 출신이다."],
  ['su', 'on', "Il biglietto è sul tavolo.", "표는 탁자 위에 있다."],
];
// the articulated prepositions: preposition + definite article, written as one word
export const ART = ['il', 'lo', 'la', 'i', 'gli', 'le'];
export const ARTIC = [['di', 'del', 'dello', 'della', 'dei', 'degli', 'delle'], ['a', 'al', 'allo', 'alla', 'ai', 'agli', 'alle'], ['da', 'dal', 'dallo', 'dalla', 'dai', 'dagli', 'dalle'],
  ['in', 'nel', 'nello', 'nella', 'nei', 'negli', 'nelle'], ['su', 'sul', 'sullo', 'sulla', 'sui', 'sugli', 'sulle']];
export const routeU = u => ({ go: smooth(0.06, 0.8, u), back: smooth(0.9, 0.98, u) });

// ---------- 2.A.4 register: how far apart, for whom ----------
export const SITUATIONS = [
  { who: "또래 친구", it: "Vieni alla partita sabato?", form: 'tu', gap: 2.6 },
  { who: "시험에서 녹음된 대화 상대", it: "Potrebbe ripetere la domanda, per favore?", form: "Lei(또는 질문에 맞추기)", gap: 7 },
  { who: "면접관", it: "La ringrazio molto per il Suo tempo.", form: "Lei", gap: 8.4 },
];

// ---------- 2.B.2 self-correction: the slip stays (it was spoken), the repair follows ----------
export const FIX = { words: ["Ieri", "ho andato", 'scusa,', "sono andato", "al cinema con i miei cugini"], slip: 1, cue: 2, repair: 3 };
export const fixU = u => ({ slip: smooth(0.06, 0.2, u), cue: smooth(0.34, 0.46, u), repair: smooth(0.46, 0.6, u), back: smooth(0.9, 0.98, u) });
export const FILLERS = ['allora…', 'dunque…', 'cioè…', 'insomma…', 'diciamo…', "fammi pensare…"];

// ---------- 2.C.5 citing sources aloud ----------
export const CITES = [
  ["Secondo la fonte 1, …", "자료 1에 따르면, …"],
  ["Come dice l’articolo di…, …", "…가 쓴 기사에서 말하듯이, …"],
  ["Nell’intervista che ho ascoltato, …", "내가 들은 인터뷰에서는, …"],
  ["I dati del grafico mostrano che…", "차트의 자료는 …를 보여 줍니다"],
];
export const citeU = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, on: smooth(0.1, 0.35, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 3.A.2 the cultural comparison: two communities, row by row ----------
export const COMPARE = {
  left: "많은 이탈리아 학생의 점심", right: "미국 많은 고등학교의 점심",
  rows: [
    { kind: 'product', a: "집에서의 il pranzo: primo(파스타, 쌀, 수프), 흔히 곁들임이 있는 secondo, 과일", b: "식판 점심이나 도시락" },
    { kind: 'practice', a: "많은 중학교와 고등학교가 오후 1시나 2시쯤 끝나고, 학생들은 그 뒤에 집에서 먹는다", b: "수업 사이에 구내식당에서 반 시간쯤" },
    { kind: 'perspective', a: "식사는 진짜 휴식이며 식탁에서 함께 나눈다", b: "학교 일과는 수업과 활동의 시간을 중시함" },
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
  rubric: [["과제 수행", 2, "각 질문에 알맞고 충분하게 답하기"], ["문화 이해", 2, "적어도 한 답에서 문화 비교, 또는 관점과 산물/실천에 대한 성찰"],
    ["언어 통제", 3, "다양한 어휘와 구조, 이해를 방해하지 않는 오류"], ["유창성", 2, "또렷한 발음, 자연스러운 속도와 억양"]],
  shape: ["정답", "이성", "예시", "연결"],
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, ask: smooth(0, 0.15, v) * (1 - smooth(0.85, 1, v)), sweep: smooth(0.2, 0.95, v) }; };
