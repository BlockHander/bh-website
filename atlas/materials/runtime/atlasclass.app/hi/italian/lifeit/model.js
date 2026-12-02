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
  it: { name: "इटली", it: "in Italia", meals: [['colazione', 7.5], ['pranzo', 13], ['merenda', 16.5], ['cena', 20.5]] },
  us: { name: "एक अमेरिकी क़स्बा", it: "in una cittadina degli Stati Uniti", meals: [['breakfast', 7], ['lunch', 12], ['dinner', 18.5]] },
};
export const hourAt = u => DAY.from + (DAY.to - DAY.from) * smooth(0.04, 0.9, u);
export const clock = h => `${Math.floor(h)}:${String(Math.round((h % 1) * 60) % 60).padStart(2, '0')}`;
export const ESSENTIAL = [
  ["Com’è cambiata la vita contemporanea negli ultimi 20 anni?", "पिछले 20 वर्षों में समकालीन जीवन कैसे बदला है?"],
  ["Quale impatto hanno i valori e le tradizioni sulla vita contemporanea?", "सांस्कृतिक मूल्यों और परंपराओं का समकालीन जीवन पर क्या प्रभाव पड़ता है?"],
];
export const CONTEXTS = ["शिक्षा और करियर", "मनोरंजन और मीडिया", "भोजन और स्वास्थ्य", "लोकप्रिय संस्कृति", "खेल और फ़ुरसत", "यात्रा और पर्यटन"];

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
    { line: 2, says: "solo andata (केवल जाने का)", means: "जूलिया लंबे समय के लिए घर छोड़ रही है, शायद हमेशा के लिए" },
    { line: 4, says: "nessuno parlò (किसी ने कुछ नहीं कहा)", means: "परिवार उदास है, या अपनी भावनाएँ रोके हुए है" },
    { line: 3, says: "सैंडविचों का एक पैकेट", means: "उसकी माँ खाने के ज़रिए अपनी परवाह दिखाती है" },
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
  { it: "Iscriviti sul sito entro il 10 maggio.", en: "10 मई तक वेबसाइट पर पंजीकरण करें।" },
  { it: "Ritira il pettorale sabato, al palazzetto dello sport.", en: "शनिवार को खेल-हॉल से अपना दौड़ नंबर लें।" },
  { it: "Non mettere scarpe nuove il giorno della corsa.", en: "दौड़ के दिन बिल्कुल नए जूते न पहनें।" },
  { it: "Bevi acqua prima di avere sete.", en: "प्यास लगने से पहले पानी पिएँ।" },
  { it: "Se ti gira la testa, fermati e avvisa un volontario.", en: "अगर चक्कर महसूस हो, तो रुकें और किसी स्वयंसेवक को बताएँ।" },
];
export const STEP_INFER = 2;   // the step whose reason is left unsaid: break new shoes in first
export const guideU = u => STEPS.map((_, i) => smooth(0.04 + 0.15 * i, 0.14 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the subjunctive after opinion and doubt (Italian: credo che takes it too) ----------
// each trigger and the mood its clause takes; the clause is the same each time
export const DOUBT = [
  { t: "So che", mood: 'ind', en: "मैं जानता हूँ कि" }, { t: "Credo che", mood: 'subj', en: "मुझे लगता है कि" },
  { t: "È vero che", mood: 'ind', en: "यह सच है कि" }, { t: "Dubito che", mood: 'subj', en: "मुझे संदेह है कि" },
];
export const CLAUSE = { subj: "la dieta", ind: 'è', sub: "sia", rest: 'sana' };
export const MORE_DOUBT = { subj: ["credere che", "pensare che", "dubitare che", "non essere sicuro che", "sembrare che", "è possibile che", "immaginare che", "sperare che"], ind: ["sapere che", "è vero che", "è certo che", "è chiaro che", "vedere che"] };
export const doubtU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, flip: smooth(0.15, 0.35, v) }; };

// ---------- the subjunctive after emotion; one subject takes di + infinitive ----------
export const EMOTION = {
  two: { words: ["Sono contento", 'che', "tu venga", "alla festa"], en: "मुझे ख़ुशी है कि आप पार्टी में आ रहे हैं।" },
  one: { words: ["Sono contento", "di venire", "alla festa"], en: "मुझे पार्टी में आने की ख़ुशी है।" },
  triggers: [["sono contento che", "मुझे ख़ुशी है कि"], ["mi dispiace che", "मुझे खेद है कि"], ["mi sorprende che", "मुझे आश्चर्य है कि"], ["mi dà fastidio che", "मुझे खटकता है कि"], ["ho paura che", "मुझे डर है कि"], ["è un peccato che", "अफ़सोस की बात है कि"]],
};
export const emoU = u => ({ a: smooth(0.06, 0.2, u) * (1 - smooth(0.46, 0.54, u)), b: smooth(0.54, 0.68, u) * (1 - smooth(0.92, 1, u)) });

// ---------- the future and the conditional ----------
export const FUT = ['parlerò', 'parlerai', 'parlerà', 'parleremo', 'parlerete', 'parleranno'];
export const COND = ['parlerei', 'parleresti', 'parlerebbe', 'parleremmo', 'parlereste', 'parlerebbero'];
export const PERSONS = ['io', 'tu', "lui, lei, Lei", 'noi', 'voi', 'loro'];
export const STEMS = [['avere', 'avr-'], ['andare', 'andr-'], ['potere', 'potr-'], ['fare', 'far-'], ['essere', 'sar-'], ['venire', 'verr-'], ['volere', 'vorr-'], ['sapere', 'sapr-']];
export const PLANS = [
  { t: 2, it: "L’anno prossimo studierò a Bologna.", en: "अगले साल मैं बोलोन्या में पढ़ूँगा।", kind: 'future' },
  { t: 4, it: "Poi cercherò lavoro in un albergo.", en: "फिर मैं एक होटल में काम ढूँढूँगा/ढूँढूँगी।", kind: 'future' },
  { t: 5.5, it: "Se avessi i soldi, viaggerei per tutta l’Italia.", en: "अगर मेरे पास पैसे होते, तो मैं पूरे इटली की यात्रा करता।", kind: 'conditional' },
];
export const futU = u => ({ a: smooth(0.05, 0.18, u), b: smooth(0.24, 0.38, u), c: smooth(0.46, 0.62, u), back: smooth(0.9, 0.98, u) });

// ---------- prepositions of place and movement (the scene keeps its Spanish-pilot key, porpara) ----------
export const PREP = [
  ['a', "किसी शहर को या शहर में", "Vado a Napoli. Abito a Napoli.", "मैं नेपल्स जा रहा हूँ। मैं नेपल्स में रहता हूँ।"],
  ['in', "किसी देश, क्षेत्र या बड़े द्वीप को या उसमें", "Vado in Italia, in Toscana, in Sicilia.", "मैं इटली जा रहा हूँ, तोस्काना जा रहा हूँ, सिसिली जा रहा हूँ।"],
  ['in', "परिवहन का एक साधन", "Viaggio in treno.", "मैं रेल से यात्रा करता हूँ।"],
  ['da', 'from', "Parto da Milano alle otto.", "मैं आठ बजे मिलान से निकलता हूँ।"],
  ['da', "किसी के घर को या घर पर", "Vado da Marco, poi dal medico.", "मैं मार्को के घर जा रहा हूँ, फिर डॉक्टर के पास।"],
  ['per', "से होकर, गुज़रते हुए; के लिए रवाना होना", "Passo per Firenze. Parto per Napoli.", "मैं फ़्लोरेंस से होकर गुज़रता हूँ। मैं नेपल्स के लिए निकलता हूँ।"],
  ['di', "मूल, essere के साथ", "Sono di Palermo.", "मैं पालेर्मो का हूँ।"],
  ['su', 'on', "Il biglietto è sul tavolo.", "टिकट मेज़ पर है।"],
];
// the articulated prepositions: preposition + definite article, written as one word
export const ART = ['il', 'lo', 'la', 'i', 'gli', 'le'];
export const ARTIC = [['di', 'del', 'dello', 'della', 'dei', 'degli', 'delle'], ['a', 'al', 'allo', 'alla', 'ai', 'agli', 'alle'], ['da', 'dal', 'dallo', 'dalla', 'dai', 'dagli', 'dalle'],
  ['in', 'nel', 'nello', 'nella', 'nei', 'negli', 'nelle'], ['su', 'sul', 'sullo', 'sulla', 'sui', 'sugli', 'sulle']];
export const routeU = u => ({ go: smooth(0.06, 0.8, u), back: smooth(0.9, 0.98, u) });

// ---------- 2.A.4 register: how far apart, for whom ----------
export const SITUATIONS = [
  { who: "आपकी उम्र का एक दोस्त", it: "Vieni alla partita sabato?", form: 'tu', gap: 2.6 },
  { who: "परीक्षा में रिकॉर्ड किया हुआ वार्ताकार", it: "Potrebbe ripetere la domanda, per favore?", form: "Lei (या प्रश्न से मेल खाएँ)", gap: 7 },
  { who: "नौकरी का साक्षात्कार लेने वाला", it: "La ringrazio molto per il Suo tempo.", form: "Lei", gap: 8.4 },
];

// ---------- 2.B.2 self-correction: the slip stays (it was spoken), the repair follows ----------
export const FIX = { words: ["Ieri", "ho andato", 'scusa,', "sono andato", "al cinema con i miei cugini"], slip: 1, cue: 2, repair: 3 };
export const fixU = u => ({ slip: smooth(0.06, 0.2, u), cue: smooth(0.34, 0.46, u), repair: smooth(0.46, 0.6, u), back: smooth(0.9, 0.98, u) });
export const FILLERS = ['allora…', 'dunque…', 'cioè…', 'insomma…', 'diciamo…', "fammi pensare…"];

// ---------- 2.C.5 citing sources aloud ----------
export const CITES = [
  ["Secondo la fonte 1, …", "स्रोत 1 के अनुसार, …"],
  ["Come dice l’articolo di…, …", "जैसा … का लेख कहता है, …"],
  ["Nell’intervista che ho ascoltato, …", "जो साक्षात्कार मैंने सुना, उसमें …"],
  ["I dati del grafico mostrano che…", "चार्ट के आँकड़े दिखाते हैं कि …"],
];
export const citeU = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, on: smooth(0.1, 0.35, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 3.A.2 the cultural comparison: two communities, row by row ----------
export const COMPARE = {
  left: "कई इतालवी छात्रों का दोपहर का भोजन", right: "कई अमेरिकी हाई स्कूलों में दोपहर का खाना",
  rows: [
    { kind: 'product', a: "il pranzo घर पर: एक primo (पास्ता, चावल या सूप), अक्सर साथ की सब्ज़ी के साथ एक secondo, फल", b: "एक ट्रे वाला या घर से लाया गया दोपहर का खाना" },
    { kind: 'practice', a: "कई मिडिल और हाई स्कूल दोपहर 1 या 2 बजे के आसपास ख़त्म होते हैं, और छात्र उसके बाद घर पर खाते हैं", b: "कक्षाओं के बीच कैफ़ेटेरिया में लगभग आधा घंटा" },
    { kind: 'perspective', a: "भोजन एक असली विराम है, मेज़ पर साझा किया हुआ", b: "स्कूल का दिन कक्षाओं और गतिविधियों के लिए समय को महत्व देता है" },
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
  rubric: [["कार्य-निष्पादन", 2, "हर प्रश्न का उपयुक्त और पूरा उत्तर देना"], ["सांस्कृतिक समझ", 2, "कम से कम एक उत्तर में एक सांस्कृतिक तुलना, या दृष्टिकोणों और उत्पादों/प्रथाओं पर चिंतन"],
    ["भाषा-नियंत्रण", 3, "शब्दावली और संरचनाओं की विविधता, ऐसी ग़लतियाँ जो समझ में बाधा न डालें"], ["प्रवाह", 2, "स्पष्ट उच्चारण, स्वाभाविक गति और स्वर-उतार-चढ़ाव"]],
  shape: ["उत्तर", "तर्क", "उदाहरण", "जोड़"],
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, ask: smooth(0, 0.15, v) * (1 - smooth(0.85, 1, v)), sweep: smooth(0.2, 0.95, v) }; };
