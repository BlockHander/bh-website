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
  it: { name: "Ý", it: "in Italia", meals: [['colazione', 7.5], ['pranzo', 13], ['merenda', 16.5], ['cena', 20.5]] },
  us: { name: "một thị trấn Mỹ", it: "in una cittadina degli Stati Uniti", meals: [['breakfast', 7], ['lunch', 12], ['dinner', 18.5]] },
};
export const hourAt = u => DAY.from + (DAY.to - DAY.from) * smooth(0.04, 0.9, u);
export const clock = h => `${Math.floor(h)}:${String(Math.round((h % 1) * 60) % 60).padStart(2, '0')}`;
export const ESSENTIAL = [
  ["Com’è cambiata la vita contemporanea negli ultimi 20 anni?", "Đời sống đương đại đã thay đổi như thế nào trong 20 năm qua?"],
  ["Quale impatto hanno i valori e le tradizioni sulla vita contemporanea?", "Các giá trị và truyền thống văn hóa có tác động gì đến đời sống đương đại?"],
];
export const CONTEXTS = ["Giáo dục và Nghề nghiệp", "Giải trí và Truyền thông", "Ẩm thực và Sức khỏe", "Văn hóa đại chúng", "Thể thao và Giải trí", "Du lịch"];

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
    { line: 2, says: "solo andata (một chiều)", means: "Giulia rời nhà trong một thời gian dài, có lẽ mãi mãi" },
    { line: 4, says: "nessuno parlò (không ai nói)", means: "gia đình buồn, hoặc đang kìm nén cảm xúc" },
    { line: 3, says: "một gói bánh mì kẹp", means: "mẹ cô thể hiện sự chăm sóc qua đồ ăn" },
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
  { it: "Iscriviti sul sito entro il 10 maggio.", en: "Đăng ký trên trang web trước ngày 10 tháng 5." },
  { it: "Ritira il pettorale sabato, al palazzetto dello sport.", en: "Nhận số áo thi đấu vào thứ Bảy ở nhà thi đấu." },
  { it: "Non mettere scarpe nuove il giorno della corsa.", en: "Đừng mang giày mới tinh vào ngày đua." },
  { it: "Bevi acqua prima di avere sete.", en: "Hãy uống nước trước khi bạn khát." },
  { it: "Se ti gira la testa, fermati e avvisa un volontario.", en: "Nếu bạn thấy choáng váng, hãy dừng lại và báo cho một tình nguyện viên." },
];
export const STEP_INFER = 2;   // the step whose reason is left unsaid: break new shoes in first
export const guideU = u => STEPS.map((_, i) => smooth(0.04 + 0.15 * i, 0.14 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the subjunctive after opinion and doubt (Italian: credo che takes it too) ----------
// each trigger and the mood its clause takes; the clause is the same each time
export const DOUBT = [
  { t: "So che", mood: 'ind', en: "Tôi biết rằng" }, { t: "Credo che", mood: 'subj', en: "Tôi nghĩ rằng" },
  { t: "È vero che", mood: 'ind', en: "Đúng là" }, { t: "Dubito che", mood: 'subj', en: "Tôi nghi ngờ rằng" },
];
export const CLAUSE = { subj: "la dieta", ind: 'è', sub: "sia", rest: 'sana' };
export const MORE_DOUBT = { subj: ["credere che", "pensare che", "dubitare che", "non essere sicuro che", "sembrare che", "è possibile che", "immaginare che", "sperare che"], ind: ["sapere che", "è vero che", "è certo che", "è chiaro che", "vedere che"] };
export const doubtU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, flip: smooth(0.15, 0.35, v) }; };

// ---------- the subjunctive after emotion; one subject takes di + infinitive ----------
export const EMOTION = {
  two: { words: ["Sono contento", 'che', "tu venga", "alla festa"], en: "Tôi vui vì bạn sẽ đến bữa tiệc." },
  one: { words: ["Sono contento", "di venire", "alla festa"], en: "Tôi vui vì được đến bữa tiệc." },
  triggers: [["sono contento che", "Tôi vui là"], ["mi dispiace che", "Tôi tiếc là"], ["mi sorprende che", "điều làm tôi ngạc nhiên là"], ["mi dà fastidio che", "điều làm tôi phiền là"], ["ho paura che", "tôi sợ rằng"], ["è un peccato che", "thật đáng tiếc rằng"]],
};
export const emoU = u => ({ a: smooth(0.06, 0.2, u) * (1 - smooth(0.46, 0.54, u)), b: smooth(0.54, 0.68, u) * (1 - smooth(0.92, 1, u)) });

// ---------- the future and the conditional ----------
export const FUT = ['parlerò', 'parlerai', 'parlerà', 'parleremo', 'parlerete', 'parleranno'];
export const COND = ['parlerei', 'parleresti', 'parlerebbe', 'parleremmo', 'parlereste', 'parlerebbero'];
export const PERSONS = ['io', 'tu', "lui, lei, Lei", 'noi', 'voi', 'loro'];
export const STEMS = [['avere', 'avr-'], ['andare', 'andr-'], ['potere', 'potr-'], ['fare', 'far-'], ['essere', 'sar-'], ['venire', 'verr-'], ['volere', 'vorr-'], ['sapere', 'sapr-']];
export const PLANS = [
  { t: 2, it: "L’anno prossimo studierò a Bologna.", en: "Năm sau tôi sẽ học ở Bologna.", kind: 'future' },
  { t: 4, it: "Poi cercherò lavoro in un albergo.", en: "Rồi tôi sẽ tìm việc ở một khách sạn.", kind: 'future' },
  { t: 5.5, it: "Se avessi i soldi, viaggerei per tutta l’Italia.", en: "Nếu có tiền, tôi sẽ đi khắp nước Ý.", kind: 'conditional' },
];
export const futU = u => ({ a: smooth(0.05, 0.18, u), b: smooth(0.24, 0.38, u), c: smooth(0.46, 0.62, u), back: smooth(0.9, 0.98, u) });

// ---------- prepositions of place and movement (the scene keeps its Spanish-pilot key, porpara) ----------
export const PREP = [
  ['a', "đến hoặc ở một thành phố", "Vado a Napoli. Abito a Napoli.", "Tôi đang đi Naples. Tôi sống ở Naples."],
  ['in', "đến hoặc ở một quốc gia, vùng hoặc đảo lớn", "Vado in Italia, in Toscana, in Sicilia.", "Tôi đang đi Ý, đi Tuscany, đi Sicily."],
  ['in', "một phương tiện giao thông", "Viaggio in treno.", "Tôi đi bằng tàu hỏa."],
  ['da', 'from', "Parto da Milano alle otto.", "Tôi rời Milan lúc tám giờ."],
  ['da', "đến hoặc ở nhà ai đó", "Vado da Marco, poi dal medico.", "Tôi đang đến nhà Marco, rồi đến chỗ bác sĩ."],
  ['per', "đi qua, ghé ngang; rời đi đến", "Passo per Firenze. Parto per Napoli.", "Tôi đi qua Florence. Tôi rời đi Naples."],
  ['di', "xuất xứ, với essere", "Sono di Palermo.", "Tôi đến từ Palermo."],
  ['su', 'on', "Il biglietto è sul tavolo.", "Tấm vé ở trên bàn."],
];
// the articulated prepositions: preposition + definite article, written as one word
export const ART = ['il', 'lo', 'la', 'i', 'gli', 'le'];
export const ARTIC = [['di', 'del', 'dello', 'della', 'dei', 'degli', 'delle'], ['a', 'al', 'allo', 'alla', 'ai', 'agli', 'alle'], ['da', 'dal', 'dallo', 'dalla', 'dai', 'dagli', 'dalle'],
  ['in', 'nel', 'nello', 'nella', 'nei', 'negli', 'nelle'], ['su', 'sul', 'sullo', 'sulla', 'sui', 'sugli', 'sulle']];
export const routeU = u => ({ go: smooth(0.06, 0.8, u), back: smooth(0.9, 0.98, u) });

// ---------- 2.A.4 register: how far apart, for whom ----------
export const SITUATIONS = [
  { who: "một người bạn cùng tuổi", it: "Vieni alla partita sabato?", form: 'tu', gap: 2.6 },
  { who: "người đối thoại được ghi âm trong kỳ thi", it: "Potrebbe ripetere la domanda, per favore?", form: "Lei (hoặc theo câu hỏi)", gap: 7 },
  { who: "một người phỏng vấn tuyển dụng", it: "La ringrazio molto per il Suo tempo.", form: "Lei", gap: 8.4 },
];

// ---------- 2.B.2 self-correction: the slip stays (it was spoken), the repair follows ----------
export const FIX = { words: ["Ieri", "ho andato", 'scusa,', "sono andato", "al cinema con i miei cugini"], slip: 1, cue: 2, repair: 3 };
export const fixU = u => ({ slip: smooth(0.06, 0.2, u), cue: smooth(0.34, 0.46, u), repair: smooth(0.46, 0.6, u), back: smooth(0.9, 0.98, u) });
export const FILLERS = ['allora…', 'dunque…', 'cioè…', 'insomma…', 'diciamo…', "fammi pensare…"];

// ---------- 2.C.5 citing sources aloud ----------
export const CITES = [
  ["Secondo la fonte 1, …", "Theo nguồn 1, …"],
  ["Come dice l’articolo di…, …", "Như bài báo của … nói, …"],
  ["Nell’intervista che ho ascoltato, …", "Trong cuộc phỏng vấn mà tôi đã nghe, …"],
  ["I dati del grafico mostrano che…", "Dữ liệu của biểu đồ cho thấy …"],
];
export const citeU = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, on: smooth(0.1, 0.35, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 3.A.2 the cultural comparison: two communities, row by row ----------
export const COMPARE = {
  left: "bữa trưa của nhiều học sinh Ý", right: "bữa trưa ở nhiều trường trung học Mỹ",
  rows: [
    { kind: 'product', a: "il pranzo ở nhà: một primo (mì ống, cơm hoặc súp), thường là một secondo kèm món ăn kèm, trái cây", b: "một bữa trưa khay hoặc một bữa trưa mang theo" },
    { kind: 'practice', a: "nhiều trường trung học cơ sở và phổ thông tan học khoảng 1 hoặc 2 giờ chiều, và học sinh ăn ở nhà sau đó", b: "khoảng nửa tiếng trong căng-tin, giữa các tiết học" },
    { kind: 'perspective', a: "bữa ăn là một quãng nghỉ thật sự, cùng ngồi ở bàn", b: "ngày học coi trọng thời gian cho các tiết học và hoạt động" },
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
  rubric: [["Thực hiện nhiệm vụ", 2, "trả lời mỗi câu hỏi một cách phù hợp và đầy đủ"], ["Hiểu biết văn hóa", 2, "một sự so sánh văn hóa, hoặc một suy ngẫm về các quan điểm và sản phẩm/thực hành, trong ít nhất một câu trả lời"],
    ["Kiểm soát ngôn ngữ", 3, "vốn từ và cấu trúc đa dạng, lỗi không gây cản trở"], ["Độ lưu loát", 2, "phát âm rõ ràng, tốc độ và ngữ điệu tự nhiên"]],
  shape: ["Đáp án", "Lý trí", "Ví dụ", "Kết nối"],
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, ask: smooth(0, 0.15, v) * (1 - smooth(0.85, 1, v)), sweep: smooth(0.2, 0.95, v) }; };
