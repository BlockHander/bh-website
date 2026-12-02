// Families and communities (CED Unit 1, effective Fall 2026): everything the pages quote and the figure draws. The
// CED's skills and learning objectives are its own; the article, flyer, radio report, survey and family are written
// for Atlas and hypothetical, and the pages say so. Each scene reads one clock (seconds); with reduced motion each holds
// its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, ppp: 15, read: 16, chart: 16, agree: 20, board: 18, tree: 20, gustar: 16, gap: 16, stress: 18, qa: 20, sets: 16 };
export const STILL = { map: 18, ppp: 11, read: 9, chart: 12, agree: 18, board: 7, tree: 9, gustar: 12, gap: 11, stress: 4, qa: 9, sets: 11 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'es-ES';

// ---------- the course (CED pp. 6, 11–13, 89) ----------
export const UNITS = ["परिवार और समुदाय", "भाषा और संस्कृति", "कला और रचनात्मकता", "विज्ञान और तकनीक", "समकालीन जीवन", "वैश्विक संदर्भ"];
export const MODES = [
  { key: 'interpretive', name: "व्याख्यात्मक (Interpretive)", does: "जो आप पढ़ते और सुनते हैं उसे समझना: लेख, चार्ट, साहित्यिक पाठ, ऑडियो रिपोर्ट, साक्षात्कार" },
  { key: 'interpersonal', name: "अंतर्वैयक्तिक (Interpersonal)", does: "किसी के साथ आदान-प्रदान: परीक्षा में, Project Q&A" },
  { key: 'presentational', name: "प्रस्तुतीय (Presentational)", does: "किसी श्रोता-वर्ग के लिए बोलना या लिखना: Project Presentation और Argumentative Essay" },
];
// Spanish is an official language in these 20 countries and in Puerto Rico (a US territory); names as world/geo.js has them
export const HISPANIC = ["स्पेन", 'Mexico', "ग्वाटेमाला", "होंडुरास", "अल सल्वाडोर", "निकारागुआ", "कोस्टा रिका", "पनामा", "क्यूबा", 'Dominican Rep.',
  "प्यूर्टो रिको", "कोलंबिया", "वेनेज़ुएला", "इक्वाडोर", "पेरू", "बोलीविया", "चिली", "अर्जेंटीना", "पैराग्वे", "उरुग्वे", 'Eq. Guinea'];
export const COUNTRIES = HISPANIC.length - 1;
// the opener lights the Spanish-speaking world a region at a time
export const REGIONS = [
  { name: "स्पेन", es: "España", has: ["स्पेन"] },
  { name: 'Mexico', es: "México", has: ['Mexico'] },
  { name: "मध्य अमेरिका", es: "Centroamérica", has: ["ग्वाटेमाला", "होंडुरास", "अल सल्वाडोर", "निकारागुआ", "कोस्टा रिका", "पनामा"] },
  { name: "कैरिबियन", es: "el Caribe", has: ["क्यूबा", 'Dominican Rep.', "प्यूर्टो रिको"] },
  { name: "एंडीज़", es: "los Andes", has: ["कोलंबिया", "वेनेज़ुएला", "इक्वाडोर", "पेरू", "बोलीविया", "चिली"] },
  { name: "दक्षिणी शंकु (Southern Cone)", es: "el Cono Sur", has: ["अर्जेंटीना", "पैराग्वे", "उरुग्वे"] },
  { name: 'Equatorial Guinea', es: "Guinea Ecuatorial", has: ['Eq. Guinea'] },
];
export const mapU = u => REGIONS.map((_, i) => smooth(0.04 + 0.1 * i, 0.12 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const regionNow = u => { const r = mapU(u); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };

// ---------- 3.A.1 products, practices, perspectives (CED p. 6), with one example ----------
export const PPP = [
  { key: 'product', name: "उत्पाद", es: 'producto', def: "एक मूर्त या अमूर्त वस्तु: कपड़े, औज़ार, भोजन, स्मारक, कलाकृति, कहानियाँ", eg: "लंबा रविवार का भोजन और उसके व्यंजन" },
  { key: 'practice', name: "अभ्यास", es: 'práctica', def: "सामाजिक व्यवहार का एक ढर्रा: लोग कैसे अभिवादन करते हैं, मेल-जोल रखते हैं, उत्सव मनाते हैं", eg: "la sobremesa: भोजन खत्म होने के बाद बातें करने के लिए मेज़ पर बैठे रहना" },
  { key: 'perspective', name: "दृष्टिकोण", es: 'perspectiva', def: "उत्पादों और प्रथाओं के नीचे के मूल्य, विश्वास और रवैये", eg: "परिवार के साथ बिताया समय अगली चीज़ की ओर भागने से ज़्यादा कीमती है" },
];
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.4, u), c: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.B.1 / 1.A.1 an article, written for Atlas (a hypothetical family) ----------
export const ARTICLE = {
  title: "Tres generaciones bajo un mismo techo",
  lines: [
    "En un piso del barrio de San Isidro viven tres generaciones de la familia Romero: los abuelos, Carmen y Luis; su hija Elena con su esposo, y los dos hijos de la pareja.",
    "Para ellos, vivir juntos no es un sacrificio, sino una manera de cuidarse unos a otros.",
    "Elena y su esposo trabajan hasta las siete de la tarde.",
    "Mientras tanto, la abuela recoge a los niños del colegio y los ayuda con los deberes.",
    "Luis, el abuelo, se encarga de la compra y conoce a todos los vendedores del mercado.",
    "Los gastos de la casa se dividen entre las dos parejas.",
    "Los domingos, la comida familiar empieza a las dos y la sobremesa a veces dura hasta las seis.",
    "«Aquí nadie está solo», dice Carmen. «Eso no se paga con dinero».",
  ],
  main: 1, details: [2, 3, 4, 5, 6],
};
// ---------- 1.B.1 promotional material, written for Atlas (a hypothetical community center) ----------
export const FLYER = {
  lines: [
    "Centro Comunitario La Ceiba",
    "Taller de cocina entre generaciones",
    "¿Tu abuela prepara el mejor arroz con pollo del barrio? ¡Que te enseñe la receta!",
    "Abuelos y nietos cocinan juntos platos de familia y los comparten al final.",
    "Sábados de 10:00 a 12:00 · del 4 al 25 de octubre",
    "Gratis. Inscripciones en la recepción o al 555 01 23.",
    "Plazas limitadas: 12 parejas de abuelo y nieto.",
  ],
  purpose: 2, pairs: 12,
};
export const readU = u => ({ main: smooth(0.06, 0.2, u), det: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.A.1 audio and chart: a radio report from Mexico with a survey (both hypothetical) ----------
export const SURVEY = {
  title: "¿Qué hacen las familias los domingos?", n: 800, place: "una encuesta a 800 familias de Puebla (hipotética)",
  rows: [["comer juntos", 64], ["visitar a otros parientes", 41], ["ir al parque o al mercado", 33], ["actividades del barrio", 23], ["hacer deporte", 18]],
};
export const REPORT = [
  ['A', "Buenas tardes. Según una encuesta reciente a ochocientas familias de Puebla, el domingo sigue siendo el día de la familia."],
  ['A', "Casi dos de cada tres familias dicen que su actividad principal es comer juntos."],
  ['B', "En mi casa la comida del domingo es sagrada. Vienen mis hermanos, mis sobrinos, todos. Y después, si hace buen tiempo, vamos al parque."],
  ['A', "Lo que sorprende es lo poco que participan en las actividades del barrio: menos de una familia de cada cuatro."],
  ['B', "Es que entre semana trabajamos mucho. El domingo queremos estar con los nuestros, sin horarios."],
];
export const REPORT_LANG = 'es-MX';   // the reporter and the resident speak Mexican Spanish
export const chartU = u => SURVEY.rows.map((_, i) => smooth(0.04 + 0.08 * i, 0.16 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const CHART_KEY = 3;   // the row the report singles out: the barrio's activities, under a quarter

// ---------- 2.A.1 agreement: article, noun, adjective and verb, in four forms ----------
// g: gender (m/f), n: number (s/p). The noun changes first; the others follow it.
export const FORMS = [
  { words: ["El", 'abuelo', 'cariñoso', 'cocina', 'paella'], g: 'm', n: 's' },
  { words: ["La", 'abuela', 'cariñosa', 'cocina', 'paella'], g: 'f', n: 's' },
  { words: ["Los", 'abuelos', 'cariñosos', 'cocinan', 'paella'], g: 'm', n: 'p' },
  { words: ["Las", 'abuelas', 'cariñosas', 'cocinan', 'paella'], g: 'f', n: 'p' },
];
export const NOUN = 1, AGREES = [0, 2], VERB = 3;
// within each form's turn: the noun flips, then the article, the adjective and the verb follow
export const agreeU = u => ({ noun: smooth(0.05, 0.2, u), art: smooth(0.22, 0.36, u), adj: smooth(0.38, 0.52, u), verb: smooth(0.54, 0.68, u) });

// ---------- 2.A.1 ser and estar, present tense ----------
export const PERSONS = ['yo', 'tú', "él, ella, usted", "nosotros, nosotras", "vosotros, vosotras", "ellos, ellas, ustedes"];
export const SER = ['soy', 'eres', 'es', 'somos', 'sois', 'son'];
export const ESTAR = ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'];
export const USES = [
  { verb: 'ser', use: 'origin', es: "Mi abuela es de Oaxaca.", en: "मेरी दादी ओआहाका की हैं।" },
  { verb: 'estar', use: 'location', es: "Mi abuela está en Oaxaca.", en: "मेरी दादी (अभी) ओआहाका में हैं।" },
  { verb: 'ser', use: "एक गुण", es: "Mi primo es alegre.", en: "मेरा चचेरा भाई खुशमिज़ाज इंसान है।" },
  { verb: 'estar', use: "एक हालत", es: "Mi primo está cansado.", en: "मेरा चचेरा भाई (आज) थका हुआ है।" },
  { verb: 'ser', use: "जहाँ कोई आयोजन होता है", es: "La fiesta es en casa de mis tíos.", en: "पार्टी मेरी चाची और चाचा के घर पर है।" },
  { verb: 'estar', use: "एक नतीजा या अवस्था", es: "La mesa está puesta.", en: "मेज़ लगी हुई है।" },
];

// ---------- 2.A.2 family vocabulary: three generations ----------
// x, gen (0 grandparents, 1 parents, 2 children); a Spanish noun and its English gloss
export const TREE = [
  { key: 'abuelo', es: "el abuelo", en: 'grandfather', x: -1.4, gen: 0 }, { key: 'abuela', es: "la abuela", en: 'grandmother', x: 1.4, gen: 0 },
  { key: 'madre', es: "la madre", en: 'mother', x: -3.6, gen: 1 }, { key: 'padre', es: "el padre", en: 'father', x: -1.2, gen: 1 }, { key: 'tia', es: "la tía", en: 'aunt', x: 3.6, gen: 1 },
  { key: 'yo', es: 'yo', en: 'me', x: -4.2, gen: 2 }, { key: 'hermana', es: "la hermana", en: 'sister', x: -1.8, gen: 2 }, { key: 'primo', es: "el primo", en: 'cousin', x: 3.6, gen: 2 },
];
// the walk from "yo": each relative in turn, named as the speaker would
export const WALK = ['hermana', 'madre', 'abuela', 'tia', 'primo'];
export const MORE = [["el nieto, la nieta", "पोता/नाती, पोती/नातिन"], ["el sobrino, la sobrina", "भतीजा/भांजा, भतीजी/भांजी"], ["el suegro, la suegra", "ससुर, सास"],
  ["el cuñado, la cuñada", "साला/देवर, भाभी/साली"], ["el padrino, la madrina", "धर्म-पिता, धर्म-माता"], ["los compadres", "किसी बच्चे के माता-पिता और धर्म-माता-पिता, एक-दूसरे के लिए"]];

// ---------- 2.C.1 opinions with gustar: the verb agrees with what is liked ----------
export const GUSTAR = [
  { words: ["Me", 'gusta', 'la', 'fiesta', "del barrio"], n: 's', en: "मुझे मोहल्ले की पार्टी पसंद है।" },
  { words: ["Me", 'gustan', 'las', 'fiestas', "del barrio"], n: 'p', en: "मुझे मोहल्ले की पार्टियाँ पसंद हैं।" },
];
export const LIKED = 3, GVERB = 1;
export const gustarU = u => ({ swap: smooth(0.4, 0.5, u), follow: smooth(0.52, 0.64, u), back: smooth(0.9, 1, u) });
export const OPINION = ["Me gusta…", "Me encanta…", "Me molesta…", 'Prefiero…', "Creo que…", "Pienso que…", "En mi opinión,…", "Para mí,…"];

// ---------- 2.B.1 circumlocution: describe the word you don't have ----------
export const GAP = { before: ["Vamos a hacer", "el sábado."], missing: 'potluck', fill: ["una comida", 'donde', "cada uno", 'trae', "un plato"] };
export const FRAMES = [
  ["Es una cosa que se usa para…", "यह एक चीज़ है जिसे आप… के लिए इस्तेमाल करते हैं"], ["Es una persona que…", "यह एक व्यक्ति है जो …"], ["Es un lugar donde…", "यह एक जगह है जहाँ …"],
  ["Es como…, pero…", "यह … जैसा है, पर …"], ["Es lo contrario de…", "यह … का उलटा है।"], ["O sea,…", "मेरा मतलब है,…"],
];
export const gapU = u => ({ ask: smooth(0.06, 0.18, u), fill: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 2.B.3 pronunciation: syllables and stress ----------
// syl: the syllables; at: the stressed one; why: the rule
export const STRESS = [
  { word: 'familia', syl: ['fa', 'mi', 'lia'], at: 1, why: "स्वर पर खत्म: उपांत्य अक्षर पर बलाघात, कोई लिखित एक्सेंट नहीं" },
  { word: 'ciudad', syl: ['ciu', 'dad'], at: 1, why: "n या s के अलावा किसी व्यंजन पर खत्म: अंतिम अक्षर पर बलाघात, कोई लिखित एक्सेंट नहीं" },
  { word: 'corazón', syl: ['co', 'ra', 'zón'], at: 2, why: "n पर खत्म, लेकिन बलाघात अंतिम अक्षर पर: एक्सेंट चिह्न यह दिखाता है" },
  { word: 'sábado', syl: ['sá', 'ba', 'do'], at: 0, why: "अंत से दो अक्षर पहले बलाघात: हमेशा एक्सेंट के साथ लिखा जाता है" },
];
export const VOWELS = ['a', 'e', 'i', 'o', 'u'];

// ---------- the Project Q&A (CED p. 91): four questions, each heard twice, 40 seconds to answer ----------
export const QA = {
  intro: [['A', "Hola. Gracias por tu presentación sobre las celebraciones familiares. Ahora te voy a hacer algunas preguntas."]],
  qs: [
    [['A', "¿Por qué elegiste esta comunidad para tu investigación?"]],
    [['A', "¿Qué fuente te ayudó más a entender el tema y por qué?"]],
    [['A', "¿Cómo se compara esta celebración con alguna tradición de tu comunidad?"]],
    [['A', "Si pudieras hablar con una persona de esa comunidad, ¿qué le preguntarías?"]],
  ],
  seconds: 40, plays: 2, points: 9,
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, out: smooth(0, 0.2, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- the exam's multiple choice (CED p. 92) ----------
export const EXAM = { sets: 11, per: 5, listening: { sets: 5, n: 25, minutes: 40 }, reading: { sets: 6, n: 30, minutes: 40 },
  listenTypes: ["Audio and Chart", "Audio Report", "Instructional Guidance", "साक्षात्कार", "प्रस्तुति"], readTypes: ["Article", "Article and Chart", "Literary Text", "Promotional Material"] };
export const setsU = u => [0, 1, 2, 3, 4].map(i => smooth(0.08 + 0.14 * i, 0.2 + 0.14 * i, u) * (1 - smooth(0.88, 0.98, u)));
