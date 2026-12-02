// Art and creativity (AP Japanese CED Unit 3, effective Fall 2026): everything the pages quote and the figure draws.
// The CED's learning objectives and task types are its own. Real facts carry their source in a comment; the survey,
// the museum's visitors, the article on washi and the sample presentation are written for Atlas and hypothetical, and
// the pages say so. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 20, tea: 15, survey: 16, museum: 18, article: 20, haiku: 18, kanji: 20, adj: 20, clause: 16, conn: 16, research: 16, pres: 20, clock: 18, tone: 16 };
export const STILL = { map: 17, tea: 11, survey: 12, museum: 14, article: 15, haiku: 14, kanji: 9, adj: 2, clause: 5, conn: 14, research: 12, pres: 6, clock: 14, tone: 3 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'ja-JP';

// ---------- the opener: five places of artistic heritage, each a UNESCO World Heritage Site (whc.unesco.org: the year
// each was inscribed) ----------
// source: https://whc.unesco.org/en/list/661 (Himeji 1993), /688 (Kyoto 1994), /776 (Itsukushima 1996), /870 (Nara 1998), /913 (Nikko 1999)
export const SITES = [
  { name: "Castillo de Himeji", ja: '姫路城', read: 'ひめじじょう', year: 1993, lon: 134.69, lat: 34.84, what: "un castillo de yeso blanco sobre madera, terminado a comienzos de los años 1600" },
  { name: "Monumentos históricos de la antigua Kioto", ja: '古都京都', read: 'こときょうと', year: 1994, lon: 135.77, lat: 35.01, what: "templos, santuarios y jardines de la capital desde el año 794" },
  { name: "Santuario sintoísta de Itsukushima", ja: '厳島神社', read: 'いつくしまじんじゃ', year: 1996, lon: 132.32, lat: 34.30, what: "un santuario construido sobre el mar, con su puerta en el agua" },
  { name: "Monumentos históricos de la antigua Nara", ja: '古都奈良', read: 'ことなら', year: 1998, lon: 135.84, lat: 34.68, what: "la capital de los años 700: el Tōdai-ji y su Gran Buda" },
  { name: "Santuarios y templos de Nikko", ja: '日光', read: 'にっこう', year: 1999, lon: 139.60, lat: 36.76, what: "el santuario tallado y lacado del primer shogun Tokugawa" },
];
export const mapU = u => SITES.map((_, i) => smooth(0.05 + 0.14 * i, 0.13 + 0.14 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 3.A.1 the tea ceremony: product, practice, perspective ----------
export const PPP = [
  { key: 'product', name: "Producto", ja: '茶碗', read: 'ちゃわん', eg: "el tazón de té, a menudo hecho a mano, sencillo y un poco irregular" },
  { key: 'practice', name: "Práctica", ja: '茶道', read: 'さどう', eg: "el camino del té: el anfitrión prepara el matcha con movimientos establecidos, y el invitado lo recibe y admira el tazón" },
  { key: 'perspective', name: "Perspectiva", ja: '一期一会', read: 'いちごいちえ', eg: "una vez, un encuentro: trata cada reunión como si no fuera a repetirse jamás" },
];
export const teaU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.4, u), c: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.A.2 data points: a survey (hypothetical) ----------
export const SURVEY = {
  title: "高校生がやったことがある伝統文化", n: 500, en: "Artes tradicionales que han probado estudiantes de secundaria (una encuesta hipotética a 500 estudiantes)",
  rows: [['折り紙', 'origami', 85], ['書道', 'calligraphy', 62], ['和太鼓', "tambores taiko", 27], ['茶道', "ceremonia del té", 18], ['生け花', "arreglo floral", 12]],
};
export const SURVEY_KEY = 3;   // the row the article discusses: under one in five has tried the tea ceremony
export const surveyU = u => SURVEY.rows.map((_, i) => smooth(0.04 + 0.1 * i, 0.16 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.A.2 patterns and trends: a museum's visitors by month (hypothetical) ----------
export const MUSEUM = {
  title: "みどり市美術館の来館者数", en: "Visitantes del Museo de Arte de la ciudad de Midori por mes (hipotético)",
  months: ['4月', '5月', '6月', '7月', '8月', '9月'], en_m: ["abril", "mayo", "junio", "julio", "agosto", "septiembre"],
  n: [1200, 2100, 900, 1500, 2600, 1100],
};
export const PEAK = MUSEUM.n.indexOf(Math.max(...MUSEUM.n)), LOW = MUSEUM.n.indexOf(Math.min(...MUSEUM.n));
export const museumU = u => MUSEUM.n.map((_, i) => smooth(0.04 + 0.1 * i, 0.14 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.B.4 how an article is built: an article on washi, written for Atlas. Washi-making
// ("Washi, craftsmanship of traditional Japanese hand-made paper") was inscribed on UNESCO's Representative List of the
// Intangible Cultural Heritage of Humanity in 2014 (ich.unesco.org); kōzo (paper mulberry) bark is its usual fiber. ----------
// source: https://ich.unesco.org/en/RL/01001 (inscribed 2014, 9.COM)
export const ARTICLE = {
  title: "和紙の未来",
  lines: [
    '障子やちょうちん、手紙。和紙は昔から日本人の生活の中にありました。',
    '和紙は、こうぞなどの木の皮から、一枚ずつ手で作られる紙です。',
    '二〇一四年には、和紙を作る技術がユネスコの無形文化遺産に登録されました。',
    'しかし、和紙を作る職人の数は年々減っています。',
    'そこで、ある町では、若い人に和紙作りを教える教室を始めました。',
    '「紙をすくたびに、昔の人とつながる気がします」と、二十代の職人は話します。',
    '和紙の未来は、こうした若い手にかかっています。',
  ],
  // the part each line plays
  parts: [['hook', [0]], ['background', [1, 2]], ['problem', [3]], ['response', [4]], ["una voz", [5]], ['conclusion', [6]]],
  year: 2014,
};
export const articleU = u => { const n = ARTICLE.parts.length, k = Math.min(Math.floor(u * n), n - 1); return { k, v: u * n - k }; };

// ---------- 1.B.4 a literary text: Matsuo Bashō, 古池や蛙飛びこむ水の音 (1686), public domain; the standard text as
// printed in every anthology (e.g. Aozora Bunko's Bashō collections). Five, seven, five morae (on). ----------
export const HAIKU = {
  text: ["古池や", "蛙飛びこむ", "水の音"],
  kana: [['ふ', 'る', 'い', 'け', 'や'], ['か', 'わ', 'ず', 'と', 'び', 'こ', 'む'], ['み', 'ず', 'の', 'お', 'と']],
  en: ["un viejo estanque", "salta una rana", "el sonido del agua"],
  poet: "Matsuo Bashō", year: 1686, kigo: '蛙', season: 'spring', kireji: 'や',
};
export const haikuU = u => HAIKU.kana.map((_, i) => smooth(0.05 + 0.25 * i, 0.25 + 0.25 * i, u) * (1 - smooth(0.92, 0.99, u)));

// ---------- 1.B.4 how a kanji is built: two parts make one character ----------
export const KANJI = [
  { parts: ['亻', '木'], pn: ['person', 'tree'], k: '休', read: 'やすむ', en: "descansar: una persona apoyada en un árbol" },
  { parts: ['日', '月'], pn: ['sun', 'moon'], k: '明', read: 'あかるい', en: "brillante: el sol y la luna juntos" },
  { parts: ['女', '子'], pn: ['woman', 'child'], k: '好', read: 'すき', en: "gustar, querer: una mujer y un niño" },
  { parts: ['田', '力'], pn: ["campo de arroz", 'strength'], k: '男', read: 'おとこ', en: "varón: la fuerza en el campo de arroz" },
  { parts: ['木', '木'], pn: ['tree', 'tree'], k: '林', read: 'はやし', en: "arboleda: dos árboles (tres forman 森, bosque)" },
];
export const kanjiU = u => ({ join: smooth(0.15, 0.45, u), back: smooth(0.85, 1, u) });

// ---------- 2.C.3 describing a work: い- and な-adjectives, three forms each ----------
export const ADJ = [
  { a: '美しい', kind: 'い', forms: ['美しい絵', '美しくない', '美しかった'], en: 'beautiful' },
  { a: '古い', kind: 'い', forms: ['古い寺', '古くない', '古かった'], en: 'old' },
  { a: 'いい', kind: 'い', forms: ['いい作品', 'よくない', 'よかった'], en: "bueno (irregular)" },
  { a: '静か', kind: 'な', forms: ['静かな庭', '静かじゃない', '静かだった'], en: 'quiet' },
  { a: 'きれい', kind: 'な', forms: ['きれいな着物', 'きれいじゃない', 'きれいだった'], en: "bonito (un adjetivo en な a pesar de su い)" },
];
export const ADJ_COLS = ["ante un sustantivo", 'not', 'was'];

// ---------- 2.D.2 noun-modifying clauses: the clause goes before the noun ----------
export const CLAUSES = [
  { clause: ['祖母が', '作った'], noun: '着物', en: "el kimono (que) hizo mi abuela" },
  { clause: ['京都で', '見た'], noun: '庭', en: "el jardín (que) vi en Kioto" },
];
export const clauseU = u => ({ k: u < 0.5 ? 0 : 1, move: smooth(0.15, 0.4, frac(u * 2)), back: smooth(0.85, 1, frac(u * 2)) });

// ---------- 2.D.2 cohesive devices: connectors between sentences ----------
export const CONN = [
  { s: 'この寺は古いです。', c: null },
  { s: '庭も美しいです。', c: 'そして', en: "y, también" },
  { s: '人が多いです。', c: 'でも', en: 'but' },
  { s: '朝早く行きましょう。', c: 'だから', en: "así que, por lo tanto" },
];
export const MORE_CONN = [['それに', "además, es más"], ['しかし', "sin embargo (escrito)"], ['たとえば', "por ejemplo"], ['その結果', "as a result"], ['一方', "on the other hand"], ['つまり', "en otras palabras"], ['まず・次に・最後に', "primero, luego, por último"]];
export const connU = u => CONN.map((_, i) => smooth(0.05 + 0.2 * i, 0.15 + 0.2 * i, u) * (1 - smooth(0.92, 0.99, u)));

// ---------- 2.C.2 research: sources tied to the factors they support ----------
export const RESEARCH = [
  { src: 'an article', ja: '記事', factor: "historia: cómo empezó el oficio" },
  { src: 'a chart', ja: 'グラフ', factor: "hoy: cada año hay menos artesanos" },
  { src: 'an interview', ja: 'インタビュー', factor: "el futuro: jóvenes que lo aprenden" },
];
export const researchU = u => ({ ties: RESEARCH.map((_, i) => smooth(0.1 + 0.2 * i, 0.25 + 0.2 * i, u) * (1 - smooth(0.9, 0.98, u))) });

// ---------- the Project Presentation (CED p. 103; project scoring pp. 133–141) ----------
export const PRES = {
  prep: 3, talk: 3, points: 11, weight: 20,
  parts: [
    { name: "introducción", ja: 'はじめに', say: "これから、和紙について発表します。" },
    { name: "factor 1", ja: '一つ目', say: "まず、和紙の歴史について話します。" },
    { name: "factor 2", ja: '二つ目', say: "次に、職人が減っている理由を説明します。" },
    { name: "factor 3", ja: '三つ目', say: "三つ目に、若い人の新しい取り組みを紹介します。" },
    { name: "conclusión", ja: 'まとめ', say: "以上のことから、和紙は日本人の「物を大切にする」考え方を表していると思います。" },
  ],
  rows: [["Ejecución de la tarea", 2], ["Comprensión cultural", 2], ["Organización", 2], ["Control de la lengua", 3], ["Dicción", 2]],
};
export const presU = u => { const n = PRES.parts.length, k = Math.min(Math.floor(u * n), n - 1), v = u * n - k; return { k, out: smooth(0, 0.25, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 2.A.4 register in a presentation: the three minutes, section by section (seconds) ----------
export const CLOCK = [
  { from: 0, to: 20, name: "apertura", say: "スミスと申します。これから、和紙について発表いたします。" },
  { from: 20, to: 150, name: "tres factores", say: "まず、… 次に、… 最後に、…" },
  { from: 150, to: 170, name: "conclusión", say: "以上のことから、…と思います。" },
  { from: 170, to: 180, name: "cierre", say: "以上です。ご清聴ありがとうございました。" },
];
export const clockU = u => ({ t: 180 * smooth(0.02, 0.9, u) });

// ---------- 2.B.4 intonation: そうですか, falling and rising ----------
export const TONE = { mora: ['そ', 'う', 'で', 'す', 'か'], fall: "Ya veo. (descendente: asimilas la noticia)", rise: "¿De veras? ¿Así es? (ascendente: preguntas)" };
export const toneU = u => ({ k: u < 0.5 ? 0 : 1, v: frac(u * 2) });
