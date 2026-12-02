// Art and creativity (CED Unit 3, effective Fall 2026): everything the pages quote and the figure draws. The CED's
// skills and learning objectives are its own; the surveys, the museum's visitors, the article, the festival poster and
// the presentation are written for Atlas and hypothetical, and the pages say so. Facts about real places and works are
// sourced beside them. Each scene reads one clock (seconds); with reduced motion each holds its own still (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 20, ppp: 15, chart: 16, trend: 18, article: 18, poem: 16, poster: 16, rel: 16, trans: 16, comp: 18, reg: 16, research: 16, pres: 20, inton: 16 };
export const STILL = { map: 17, ppp: 11, chart: 12, trend: 14, article: 15, poem: 12, poster: 9, rel: 11, trans: 9, comp: 3, reg: 12, research: 12, pres: 17, inton: 12 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'es-ES';

// ---------- the opener: five places of artistic heritage (lon, lat) ----------
// Alhambra: Nasrid palaces of the 13th–14th centuries, Granada (UNESCO World Heritage 1984). Sagrada Família: Antoni
// Gaudí's basilica in Barcelona, begun 1882, still being built. Prado: opened in Madrid in 1819. Teotihuacan: the
// city of the Pyramid of the Sun, near Mexico City. Machu Picchu: the 15th-century Inca citadel above the Urubamba, Peru.
// source: https://whc.unesco.org/en/list/314 (Alhambra 1984) · https://sagradafamilia.org/en/history-of-the-temple (1882
// first stone, Gaudí from 1883) · https://inarea.com/en/19-november-the-prado-museum-opened-on-this-day-in-1819/
export const SITES = [
  { key: 'alhambra', name: "La Alhambra", where: "Granada, España", at: [-3.59, 37.18], what: "13वीं और 14वीं सदी के नस्रिद महल: तराशा हुआ गारा, टाइल और पानी" },
  { key: 'sagrada', name: "La Sagrada Família", where: "Barcelona, España", at: [2.17, 41.40], what: "अंतोनी गौदी की बेसिलिका, 1882 में शुरू और अब भी बन रही" },
  { key: 'prado', name: "El Museo del Prado", where: "Madrid, España", at: [-3.69, 40.41], what: "1819 में खुला: वेलाज़केज़, गोया, एल ग्रेको" },
  { key: 'teotihuacan', name: "Teotihuacan", where: "cerca de la Ciudad de México", at: [-98.84, 19.69], what: "पिरामिडों का नगर, जिनमें सूर्य का पिरामिड भी है, एज़्टेकों से सदियों पहले बना" },
  { key: 'machu', name: "माचू पिच्चू", where: "Cusco, Perú", at: [-72.55, -13.16], what: "उरुबांबा घाटी के ऊपर 15वीं सदी का इंका दुर्ग" },
];
export const mapU = u => SITES.map((_, i) => smooth(0.05 + 0.15 * i, 0.15 + 0.15 * i, u) * (1 - smooth(0.92, 0.99, u)));

// ---------- 3.A.1 art as a product: the Peruvian cajón ----------
// The cajón, a wooden box drum developed by Afro-Peruvian musicians on Peru's coast, was declared Cultural Heritage of
// the Nation by Peru's Instituto Nacional de Cultura on 2 August 2001.
// source: https://elperuano.pe/noticia/301614-cientos-de-personas-celebraron-el-dia-del-cajon-peruano-en-la-gran-cajoneada-2026
export const CAJON = { year: 2001 };
export const PPP = [
  { key: 'product', name: "उत्पाद", es: 'producto', eg: "el cajón: एक लकड़ी का डिब्बा जिस पर वादक बैठता है और हाथों से बजाता है" },
  { key: 'practice', name: "अभ्यास", es: 'práctica', eg: "इसे किसी peña में साथ बजाना, संगीत, भोजन और नृत्य की एक रात" },
  { key: 'perspective', name: "दृष्टिकोण", es: 'perspectiva', eg: "अफ़्रो-पेरूवियाई संगीत एक ऐसी विरासत है जिसे सँजोना और बाँटना चाहिए: पेरू ने 2001 में cajón को राष्ट्रीय विरासत घोषित किया" },
];
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.42, u), c: smooth(0.47, 0.62, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.A.2 data points: a survey and a radio report (both hypothetical) ----------
export const SURVEY = {
  title: "¿Qué música escuchan los jóvenes?", n: 1000, place: "una encuesta a 1.000 jóvenes de Madrid de 15 a 24 años (hipotética)",
  rows: [['pop', 62], ['reguetón', 58], ['rock', 31], ['flamenco', 12], ["música clásica", 9]],
};
export const REPORT = [
  ['A', "Pop y reguetón: eso es lo que más escuchan los jóvenes madrileños, según una encuesta a mil jóvenes de quince a veinticuatro años."],
  ['A', "Los dos géneros están casi empatados, con una diferencia de solo cuatro puntos."],
  ['B', "Yo escucho de todo, la verdad. Pero en casa de mis abuelos siempre suena flamenco, y eso no se olvida."],
  ['A', "El flamenco, en cambio, apenas llega al doce por ciento, aunque muchos jóvenes dicen que lo conocen por su familia."],
];
export const chartU = u => SURVEY.rows.map((_, i) => smooth(0.04 + 0.08 * i, 0.16 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const CHART_KEY = 3;   // the row the report sets against family memory: flamenco

// ---------- 1.A.2 a trend: a city museum's visitors, in thousands (hypothetical) ----------
export const TREND = { title: "Visitantes del Museo de Arte Popular (miles, hipotético)", years: [2019, 2020, 2021, 2022, 2023, 2024], v: [120, 35, 64, 98, 131, 142] };
export const trendU = u => TREND.v.map((_, i) => smooth(0.04 + 0.1 * i, 0.14 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const lowest = () => TREND.v.indexOf(Math.min(...TREND.v));
export const passed = () => TREND.v.findIndex((v, i) => i > 0 && v > TREND.v[0]);   // the first year above 2019's level

// ---------- 1.B.4 how an article is organized (written for Atlas; the muralists are real) ----------
// Mexican muralism: after the Revolution (1910–1920), from the early 1920s Diego Rivera, José Clemente Orozco and David
// Alfaro Siqueiros painted murals on public buildings for a public that could see its own history there.
export const ARTICLE = {
  title: "Un mural para todo el barrio",
  lines: [
    "Hace un año, la pared del mercado de San Juan era solo eso: una pared gris.",
    "Hoy, un mural de treinta metros cuenta la historia del barrio, desde los primeros vendedores hasta los niños que juegan en la plaza.",
    "La idea no es nueva: en los años veinte, después de la Revolución, pintores mexicanos como Diego Rivera, José Clemente Orozco y David Alfaro Siqueiros cubrieron edificios públicos con murales para que todo el pueblo pudiera ver su propia historia.",
    "Los vecinos de San Juan siguieron ese ejemplo: durante seis meses, artistas jóvenes entrevistaron a los comerciantes más viejos y convirtieron sus recuerdos en imágenes.",
    "«Ahora mi padre está en la pared, vendiendo naranjas como en 1970», dice Marta, que tiene un puesto de frutas.",
    "El mural demuestra que el arte no tiene que estar en un museo para ser de todos.",
  ],
  // what each sentence does in the structure
  roles: [['gancho', "शुरुआती खिंचाव: एक पहले"], ['presentación', "विषय: एक बाद में"], ['antecedentes', "पृष्ठभूमि: इतिहास"], ['desarrollo', "यह कैसे किया गया"], ['testimonio', "एक आवाज़"], ['conclusión', "मुख्य बात"]],
};

// ---------- 1.B.4 a literary text: Bécquer, Rima XXIII ----------
// Gustavo Adolfo Bécquer (1836–1870), Rimas, XXIII, verbatim from Obras escogidas, Project Gutenberg #53552
// (https://www.gutenberg.org/cache/epub/53552/pg53552.txt, fetched 2026-11-13); its old accent "á" kept as printed.
export const POEM = {
  who: "Gustavo Adolfo Bécquer, <i>Rimas</i>, XXIII (प्रकाशित 1871)",
  lines: ["Por una mirada, un mundo;", "Por una sonrisa, un cielo;", "Por un beso... ¡yo no sé", "Qué te diera por un beso!"],
  // the gradation: each line raises the gift; the third breaks the pattern
  climb: [1, 2, 3, 3],
};
export const poemU = u => [0, 1, 2, 3].map(i => smooth(0.05 + 0.15 * i, 0.15 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.B.4 promotional material: a festival poster (written for Atlas) ----------
export const POSTER = {
  lines: [
    "III Festival de Música del Barrio Alto",
    "Flamenco, cumbia, son cubano y mucho más",
    "Viernes 14 y sábado 15 de mayo · Plaza Mayor · de 18:00 a 23:00",
    "Entrada libre hasta completar el aforo",
    "Talleres gratuitos de cajón y guitarra para niños: sábado a las 17:00",
    "¿Tocas un instrumento? ¡Inscríbete en el escenario abierto antes del 1 de mayo!",
    "Organiza: Asociación Cultural Barrio Alto",
  ],
  call: 5,   // the line that asks the reader to act
};
export const posterU = u => ({ head: smooth(0.05, 0.2, u), info: smooth(0.25, 0.45, u), call: smooth(0.5, 0.65, u), back: smooth(0.9, 0.98, u) });

// ---------- 2.D.2 relative pronouns: two sentences become one ----------
// Frida Kahlo (1907–1954) was born and died in the Casa Azul in Coyoacán, Mexico City, now the Museo Frida Kahlo.
// source: https://www.mexicocity.cdmx.gob.mx/venues/frida-kahlo-museum-casa-azul/
export const REL = {
  a: "Frida Kahlo pintó muchos autorretratos.", b: "Frida Kahlo nació en la Casa Azul de Coyoacán.",
  joined: ["Frida Kahlo,", 'que', "nació en la Casa Azul,", 'pintó', "muchos autorretratos."],
  rel: 1, clause: 2,
};
export const relU = u => ({ drop: smooth(0.15, 0.4, u), que: smooth(0.4, 0.55, u), back: smooth(0.9, 0.99, u) });
export const RELATIVES = [
  ['que', "that, which, who: रोज़मर्रा वाला", "El cuadro que vimos es de Goya."],
  ["quien, quienes", "who, पूर्वसर्ग या अल्पविराम के बाद", "La pintora con quien hablé vive en Oaxaca."],
  ['donde', 'where', "Es la plaza donde tocan los mariachis."],
  ["lo que", "जो कुछ, वह चीज़ जो", "Lo que más me gusta es el color."],
  ["cuyo, cuya, cuyos, cuyas", "whose (जिसकी चीज़ है उससे नहीं, जो स्वामित्व में है उससे मेल खाता है)", "Es un artista cuyas obras están en el Prado."],
];

// ---------- 2.D.2 transitions, by job ----------
export const TRANS = [
  { job: 'adding', es: ['además', 'también', 'asimismo'] },
  { job: 'contrast', es: ["sin embargo", "en cambio", 'aunque'] },
  { job: "कारण और परिणाम", es: ["ya que", "por eso", "por lo tanto"] },
  { job: 'concluding', es: ["en conclusión", "en resumen", "para terminar"] },
];

// ---------- comparisons: two towers, one sentence each ----------
// heights of the hypothetical museum (left, fixed) and cathedral (right) in each turn
export const COMP = {
  left: 4, rights: [5.4, 4, 2.6],
  sentences: ["El museo es menos alto que la catedral.", "El museo es tan alto como la catedral.", "El museo es más alto que la catedral."],
  en: ["संग्रहालय गिरजाघर से कम ऊँचा है।", "संग्रहालय गिरजाघर जितना ऊँचा है।", "संग्रहालय गिरजाघर से ज़्यादा ऊँचा है।"],
};
export const IRREG = [['bueno', 'mejor', "el mejor"], ['malo', 'peor', "el peor"], ['joven', 'menor', "el menor"], ['viejo', 'mayor', "el mayor"]];

// ---------- 2.A.4 register: the same invitation to a friend and to a panel ----------
export const REG = [
  { gap: 2.2, who: "एक दोस्त", es: "¿Vienes a mi presentación? Te va a encantar.", form: 'tú' },
  { gap: 8, who: "निर्णायकों का पैनल", es: "¿Vienen ustedes a mi presentación? Les va a interesar.", form: 'ustedes' },
];
export const regU = u => ({ far: smooth(0.4, 0.55, u) * (1 - smooth(0.9, 0.99, u)) });

// ---------- 2.C.2 research: sources tied to the factors they support ----------
export const RESEARCH = {
  topic: "¿Cómo expresa la música la identidad de una comunidad?",
  sources: ["Fuente 1: una entrevista", "Fuente 2: un artículo", "Fuente 3: un gráfico"],
  factors: ["los instrumentos", "las letras", "las fiestas"],
};
export const researchU = u => [0, 1, 2].map(i => smooth(0.08 + 0.2 * i, 0.26 + 0.2 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the Project Presentation (CED pp. 91, 123–126) ----------
export const PRES = {
  prep: 3, talk: 3, factors: 3, points: 11, weight: '20%',
  rows: [["कार्य की पूर्ति", 2], ["सांस्कृतिक समझ", 2], ["संगठन", 2], ["भाषा-नियंत्रण", 3], ["प्रस्तुति", 2]],
  parts: [
    ["Introducción", "विषय, आपका चुना हुआ समुदाय, और आपके तीन कारक"],
    ["Factor 1", "एक कारक, आपके शोध से एक ख़ास उदाहरण, और वह क्या दिखाता है"],
    ["Factor 2", "दूसरा कारक: दृष्टिकोण जो किसी उत्पाद या प्रथा से जुड़ा है"],
    ["Factor 3", "तीसरा कारक, एक स्रोत का नाम लेते हुए"],
    ["Conclusión", "तीनों का सार क्या बनता है, और एक समापन-विचार"],
  ],
};
export const presU = u => PRES.parts.map((_, i) => smooth(0.04 + 0.17 * i, 0.16 + 0.17 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.B.4 intonation: one sentence, said as a statement and as a question ----------
// the syllables' pitch, 0 low – 1 high: a statement falls at the end, a yes/no question rises
export const TONE = {
  syl: ["Vie", 'nes', 'al', 'con', 'cier', 'to'],
  statement: [0.5, 0.45, 0.4, 0.45, 0.55, 0.1], question: [0.45, 0.4, 0.35, 0.35, 0.45, 1],
  forms: ["Vienes al concierto.", "¿Vienes al concierto?"],
};
export const tonU = u => smooth(0.4, 0.55, u) * (1 - smooth(0.9, 0.99, u));   // 0: statement, 1: question
