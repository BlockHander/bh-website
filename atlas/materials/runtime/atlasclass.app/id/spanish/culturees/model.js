// Language and culture (CED Unit 2, effective Fall 2026): everything the pages quote and the figure draws. The CED's
// skills and learning objectives are its own. The poem is Bécquer's Rima LIII, verbatim from the Project Gutenberg text
// of Obras escogidas (eBook #53552, its old spelling "á" kept): https://www.gutenberg.org/cache/epub/53552/pg53552.txt
// The article, survey, radio report, narrative and essay plan are written for Atlas and hypothetical; the pages say so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 20, reg: 18, vos: 20, article: 16, report: 16, poem: 16, line: 18, past: 18, idioms: 20, words: 20, marks: 16, essay: 20, sources: 16, compare: 16 };
export const STILL = { map: 14, reg: 14, vos: 6, article: 11, report: 11, poem: 11, line: 13, past: 5, idioms: 2, words: 6, marks: 11, essay: 13, sources: 12, compare: 12 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'es-ES';

// ---------- the opener: who says vos, who says vosotros (country names as world/geo.js has them) ----------
// general: vos is the everyday informal "you" across most of the country; partial: in some regions or registers only
// source: https://es.wikipedia.org/wiki/Voseo (regional voseo also in northern and southern Peru, western Panama and Chiapas)
export const VOSEO = {
  general: ["Argentina", "Uruguay", "Paraguay", "Guatemala", "Honduras", "El Salvador", "Nikaragua", "Kosta Rika"],
  partial: ["Kolombia", "Cile", "Bolivia", "Ekuador", "Venezuela", "Peru", "Panama", 'Mexico'],
  vosotros: ["Spanyol"],
};
export const mapU = u => ({ gen: smooth(0.06, 0.22, u), part: smooth(0.3, 0.46, u), vos: smooth(0.54, 0.7, u), back: smooth(0.9, 0.98, u) });

// ---------- 1.B.2 register as distance: three listeners, three gaps ----------
export const SITUATIONS = [
  { who: "a un amigo", en: "kepada teman", form: 'tú', gap: 2.4, es: "¿Vienes a la fiesta el sábado?" },
  { who: "a una vecina mayor", en: "kepada tetangga yang lebih tua", form: 'usted', gap: 5.6, es: "¿Viene usted a la fiesta el sábado?" },
  { who: "a la directora de la escuela", en: "kepada kepala sekolah", form: 'usted', gap: 8, es: "Señora directora, ¿viene usted a la fiesta el sábado?" },
];

// ---------- 1.B.2 the five forms of "you", present tense ----------
export const YOU = ['tú', 'vos', 'usted', "vosotros, vosotras", 'ustedes'];
export const VERBS = ['hablar', 'comer', 'ser'];
export const FORMS = [['hablas', 'comes', 'eres'], ['hablás', 'comés', 'sos'], ['habla', 'come', 'es'], ['habláis', 'coméis', 'sois'], ['hablan', 'comen', 'son']];
export const WHERE = ["informal, di mana-mana", "informal, di tempat voseo dipakai", "formal, di mana-mana", "jamak informal, Spanyol", "jamak, formal di mana-mana; semua jamak di benua Amerika"];

// ---------- 1.B.2 an article and a chart (both hypothetical) ----------
export const ARTICLE = {
  title: "Medellín: el «usted» que no marca distancia",
  lines: [
    "¿Vienes a estudiar a Medellín? Prepárate para una sorpresa: aquí el «usted» no siempre marca distancia.",
    "En muchas familias paisas, los hijos tratan de usted a sus padres, y los padres a sus hijos, con todo el cariño del mundo.",
    "Entre amigos, en cambio, oirás mucho el «vos»: «¿Vos qué querés tomar?».",
    "El «tú» también se oye, sobre todo entre jóvenes que hablan con gente de otras ciudades.",
    "Nuestro consejo: escucha primero y repite lo que oyes.",
    "Y si dudas, usa «usted»: nadie se va a ofender por un exceso de respeto.",
  ],
  audience: 0,
};
export const CHART = { title: "¿Con quién usas «usted»?", n: 500, place: "una encuesta a 500 jóvenes de Medellín (hipotética)",
  rows: [["con desconocidos", 92], ["con profesores", 88], ["con los abuelos", 41], ["con los padres", 23], ["con amigos", 4]] };
export const articleU = u => ({ aud: smooth(0.05, 0.18, u), bars: M5(u), back: smooth(0.9, 0.98, u) });
const M5 = u => CHART.rows.map((_, i) => smooth(0.22 + 0.08 * i, 0.34 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.B.3 an audio report with two points of view (written for Atlas) ----------
export const REPORT = [
  ['A', "¿Debemos decir «correo electrónico» o «email»? Hoy hablamos con dos personas que no están de acuerdo."],
  ['B', "Las lenguas siempre han tomado palabras prestadas. «Fútbol» viene del inglés y nadie se queja. No me preocupa nada: el español está más vivo que nunca."],
  ['C', "A mí sí me preocupa. Cuando decimos «hacer un meeting» en vez de «una reunión», perdemos palabras que ya teníamos. Es pura pereza."],
  ['B', "Bueno, en una cosa estamos de acuerdo: lo importante es que todos nos entiendan."],
  ['C', "Eso sí. Hablar claro es lo primero."],
];
export const VIEWS = [
  { who: "la lingüista", en: "ahli bahasa", tone: 'relaxed, optimistic', points: ["Bahasa selalu meminjam", "«Fútbol» berasal dari bahasa Inggris", "Bahasa Spanyol sedang berkembang pesat"] },
  { who: "el escritor", en: "the writer", tone: 'worried, critical', points: ["Peminjaman menyingkirkan kata", "«Meeting» untuk «reunión»", "Itu kemalasan"] },
];
export const AGREE = "yang penting adalah dimengerti";
export const reportU = u => ({ a: smooth(0.04, 0.3, u), b: smooth(0.3, 0.56, u), tie: smooth(0.6, 0.8, u), back: smooth(0.9, 0.98, u) });

// ---------- 1.B.3 a literary text: Bécquer, Rima LIII, its first two stanzas ----------
export const POEM = {
  who: "Gustavo Adolfo Bécquer", title: "Rima LIII", year: 1871,   // the Rimas were first published in 1871, after his death in 1870
  lines: [
    "Volverán las oscuras golondrinas", "En tu balcón sus nidos á colgar,", "Y otra vez con el ala á sus cristales", "Jugando llamarán;", '',
    "Pero aquellas que el vuelo refrenaban", "Tu hermosura y mi dicha al contemplar,", "Aquellas que aprendieron nuestros nombres...", "Ésas... ¡no volverán!",
  ],
  back: [0, 1, 2, 3], gone: [5, 6, 7, 8],
};
export const poemU = u => ({ back: smooth(0.06, 0.2, u), gone: smooth(0.4, 0.56, u), out: smooth(0.9, 0.98, u) });

// ---------- 1.B.3 narrating: imperfect for the scene, preterite for the events (written for Atlas) ----------
// t: where each sits on the time line (−1 … 1); spans are [t0, t1], points one t
export const STORY = [
  { es: "Era el 24 de diciembre.", verb: 'era', tense: 'imperfect', span: [-0.95, 0.95] },
  { es: "Hacía frío y toda la familia estaba en casa de los abuelos.", verb: "hacía, estaba", tense: 'imperfect', span: [-0.85, 0.85] },
  { es: "La abuela preparaba los tamales.", verb: 'preparaba', tense: 'imperfect', span: [-0.75, 0.6] },
  { es: "De repente, sonó el timbre.", verb: 'sonó', tense: 'preterite', at: -0.35 },
  { es: "Mi tío abrió la puerta", verb: 'abrió', tense: 'preterite', at: 0 },
  { es: "y entró mi prima, que llegaba de Madrid.", verb: 'entró', tense: 'preterite', at: 0.35 },
];
export const lineU = u => ({ spans: [0, 1, 2].map(i => smooth(0.04 + 0.08 * i, 0.2 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u))),
  points: [3, 4, 5].map(i => smooth(0.4 + 0.12 * (i - 3), 0.48 + 0.12 * (i - 3), u) * (1 - smooth(0.9, 0.98, u))) });

// ---------- 2.A.1 the two past tenses of celebrar ----------
export const PERSONS = ['yo', 'tú', "él, ella, usted", "nosotros, nosotras", "vosotros, vosotras", "ellos, ellas, ustedes"];
export const PRET = ['celebré', 'celebraste', 'celebró', 'celebramos', 'celebrasteis', 'celebraron'];
export const IMPF = ['celebraba', 'celebrabas', 'celebraba', 'celebrábamos', 'celebrabais', 'celebraban'];
export const CUES = { preterite: ['ayer', 'anoche', "el año pasado", "de repente", "una vez"], imperfect: ['siempre', "cada año", "todos los días", "de niño", 'mientras'] };

// ---------- 2.A.3 idioms, and one exclamation five ways ----------
export const IDIOMS = [
  { es: ['estar', "en las", 'nubes'], lit: 'to be in the clouds', means: "sedang melamun" },
  { es: ['tomar', 'el', 'pelo'], lit: 'to take the hair', means: "menarik kaki seseorang (menggoda)" },
  { es: ['costar', "un ojo", "de la cara"], lit: 'to cost an eye from the face', means: "berharga sebuah lengan dan sebuah kaki" },
  { es: ['ser', 'pan', 'comido'], lit: 'to be eaten bread', means: "jadi sepotong kue" },
  { es: ['meter', 'la', 'pata'], lit: 'to put in the paw', means: "memasukkan kaki (salah bicara)" },
];
export const COOL = [["¡Qué guay!", "Spanyol"], ["¡Qué padre!", 'Mexico'], ["¡Qué chévere!", "Venezuela, Kolombia, dan Karibia"], ["¡Qué bacán!", "Chile dan Peru"], ["¡Qué copado!", "Argentina"]];

// ---------- 2.A.2 one thing, three words: Spain, Mexico, Argentina ----------
export const PLACES = ["España", "México", "Argentina"];
export const WORDS = [
  { en: 'car', w: ["el coche", "el carro", "el auto"] },
  { en: "bus kota", w: ["el autobús", "el camión", "el colectivo"] },
  { en: 'juice', w: ["el zumo", "el jugo", "el jugo"] },
  { en: 'popcorn', w: ["las palomitas", "las palomitas", "el pochoclo"] },
  { en: 'computer', w: ["el ordenador", "la computadora", "la computadora"] },
];

// ---------- 2.B.5 written conventions: a sentence before and after ----------
export const MARKS = { wrong: ["Que", 'dia', 'es', 'la', 'fiesta', 'de', 'los', 'Mexicanos?'], right: ['¿Qué', 'día', 'es', 'la', 'fiesta', 'de', 'los', 'mexicanos?'],
  fixes: [[0, "tanda ¿ pembuka, dan aksen pada qué saat kata itu bertanya"], [1, "aksen pada día"], [7, "kewarganegaraan memakai huruf kecil"]] };
export const marksU = u => ({ fix: [0, 1, 2].map(i => smooth(0.2 + 0.18 * i, 0.32 + 0.18 * i, u) * (1 - smooth(0.9, 0.98, u))) });

// ---------- 2.D.1 an essay's paragraphs, with the words that join them ----------
export const ESSAY = [
  { part: "Pendahuluan dan posisi", es: "En primer lugar," },
  { part: "Argumen pertama, dengan sebuah sumber", es: 'Además,' },
  { part: "Argumen kedua, dengan sebuah sumber", es: "Por otro lado," },
  { part: "Sisi lain, dan jawabannya", es: "Sin embargo," },
  { part: "Kesimpulan", es: "En conclusión," },
];
export const CONNECT = [["menambahkan", "además, también, asimismo"], ["mempertentangkan", "sin embargo, en cambio, aunque"], ["menunjukkan hasil", "por lo tanto, así que, por eso"],
  ["memberi contoh", "por ejemplo, es decir"], ["menyimpulkan", "en conclusión, en resumen, para terminar"]];
export const essayU = u => ESSAY.map((_, i) => smooth(0.06 + 0.15 * i, 0.16 + 0.15 * i, u) * (1 - smooth(0.88, 0.98, u)));

// ---------- 2.C.4 three sources tied into three claims ----------
export const SOURCES = [
  { name: "Fuente 1", kind: 'audio', claim: "Las palabras prestadas enriquecen la lengua.", cite: "Según la lingüista de la Fuente 1, …" },
  { name: "Fuente 2", kind: 'artículo', claim: "Pero pueden desplazar palabras que ya existen.", cite: "Como afirma el artículo (Fuente 2), …" },
  { name: "Fuente 3", kind: 'gráfico', claim: "Los jóvenes las usan más que sus padres.", cite: "De acuerdo con el gráfico (Fuente 3), …" },
];
export const sourcesU = u => SOURCES.map((_, i) => smooth(0.08 + 0.22 * i, 0.26 + 0.22 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 3.A.2 a cultural comparison: Spain's Reyes and a US Christmas ----------
export const COMPARE = {
  left: "el Día de Reyes (España)", right: "la Navidad (Estados Unidos)",
  rows: [
    { aspect: "hari hadiah", l: "el 6 de enero", r: "el 25 de diciembre" },
    { aspect: "malam sebelumnya", l: "la cabalgata de los Reyes, el 5 de enero", r: "Nochebuena: los calcetines colgados" },
    { aspect: "siapa yang membawanya", l: "los Reyes Magos", r: "Sinterklas" },
    { aspect: "apa yang ditinggalkan anak-anak", l: "sus zapatos", r: "galletas y leche" },
  ],
};
export const compareU = u => COMPARE.rows.map((_, i) => smooth(0.08 + 0.18 * i, 0.22 + 0.18 * i, u) * (1 - smooth(0.9, 0.98, u)));
