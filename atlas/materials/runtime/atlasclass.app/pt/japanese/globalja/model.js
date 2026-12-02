// Global contexts (AP Japanese CED Unit 6, effective Fall 2026): everything the pages quote and the figure draws. The
// CED's skills, learning objectives and task types are its own; the survey, the radio report, the conversation and the
// article are written for Atlas and hypothetical, and the pages say so. Each scene reads one clock (seconds); with
// reduced motion each holds its own still moment (STILL).
// Facts and their sources: Japan's natural World Heritage sites and years (UNESCO World Heritage List, whc.unesco.org:
// Shirakami-Sanchi and Yakushima 1993, Shiretoko 2005, Ogasawara Islands 2011, Amami-Ōshima, Tokunoshima, northern
// Okinawa and Iriomote 2021); plastic shopping bags charged nationwide from July 1, 2020 (Ministry of Economy, Trade and
// Industry); mountain heights (Geospatial Information Authority of Japan: Fuji 3,776 m, Kitadake 3,193 m, Okuhotakadake
// 3,190 m); the Convention of Kanagawa (1854), the Meiji Restoration (1868), the Tokyo Olympics of 1964 and of 2021
// (the Games named Tokyo 2020, postponed a year); the Japanese school year starting in April (MEXT).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 18, ppp: 15, chart: 16, talk: 18, article: 16, cite: 16, reg: 18, keigo: 18, updown: 16, compare: 16, columns: 16, opinion: 16, history: 20, qa: 20 };
export const STILL = { map: 15, ppp: 11, chart: 12, talk: 4, article: 13, cite: 3, reg: 14, keigo: 3, updown: 4, compare: 12, columns: 13, opinion: 10, history: 12, qa: 11 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'ja-JP';

// ---------- the opener: Japan's five natural World Heritage sites, pinned in the order they were inscribed ----------
// source: https://whc.unesco.org/en/list/663 (Shirakami 1993), /662 (Yakushima 1993), /1193 (Shiretoko 2005), /1362 (Ogasawara 2011), /1574 (Amami–Okinawa 2021); 5 natural of 27: https://www.bunka.go.jp/english/policy/cultural_properties/introduction/world_heritage/
export const SITES = [
  { name: "Shirakami-Sanchi", ja: '白神山地', read: 'しらかみさんち', year: 1993, lon: 140.1, lat: 40.5, what: "floresta de faias" },
  { name: "Yakushima", ja: '屋久島', read: 'やくしま', year: 1993, lon: 130.5, lat: 30.35, what: "cedros antigos" },
  { name: "Shiretoko", ja: '知床', read: 'しれとこ', year: 2005, lon: 145.1, lat: 44.1, what: "gelo marinho, mar e terra" },
  { name: "Ilhas Ogasawara", ja: '小笠原諸島', read: 'おがさわらしょとう', year: 2011, lon: 142.2, lat: 27.1, what: "espécies de ilha que não existem em nenhum outro lugar" },
  { name: "Amami-Ōshima, Tokunoshima, norte de Okinawa e Iriomote", ja: '奄美・沖縄', read: 'あまみ・おきなわ', year: 2021, lon: 129.5, lat: 28.3, what: "floresta subtropical" },
];
export const mapU = u => SITES.map((_, i) => smooth(0.05 + 0.15 * i, 0.13 + 0.15 * i, u) * (1 - smooth(0.92, 0.99, u)));

// ---------- 3.A.1 もったいない: the furoshiki, wrapping and reusing, and the regret at waste ----------
export const PPP = [
  { key: 'product', name: "Produto", ja: '産物', eg: "風呂敷 (furoshiki), um tecido quadrado que embrulha um presente, uma marmita ou uma garrafa e depois se dobra para ser usado de novo" },
  { key: 'practice', name: "Praticar", ja: '習慣', eg: "embrulhar em tecido em vez de papel, levar a sua própria sacola, separar o lixo" },
  { key: 'perspective', name: "Perspectiva", ja: '考え方', eg: "もったいない: o pesar por desperdiçar algo que ainda tem uso" },
];
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.4, u), c: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.A.2 audio and chart: what people do for the environment (a hypothetical survey) ----------
export const BAG = 2020;   // shopping bags charged from July 1, 2020
export const SURVEY = {
  title: "環境のためにしていること（複数回答）", n: 1200, en: "O que as pessoas fazem pelo meio ambiente (uma pesquisa hipotética com 1,200 adultos; mais de uma resposta)",
  rows: [['ごみを分別する', "separar o lixo", 86], ['マイバッグを使う', "usar a própria sacola", 79], ['水筒を持ち歩く', "levar uma garrafa de água", 41], ['自転車や電車で移動する', "ir de bicicleta ou de trem", 33], ['地元の野菜を買う', "comprar legumes locais", 24]],
};
export const REPORT = [
  ['A', '千二百人に、環境のためにしていることを聞きました。一番多かったのは、ごみの分別で、八割を超えました。'],
  ['A', 'マイバッグを使う人も、約八割です。二〇二〇年にレジ袋が有料になってから、大きく増えました。'],
  ['B', '最初は面倒だと思いましたが、今はかばんにいつもマイバッグを入れています。'],
  ['A', '一方で、地元の野菜を買う人は、四人に一人ほどでした。'],
];
export const chartU = u => SURVEY.rows.map((_, i) => smooth(0.04 + 0.08 * i, 0.16 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const CHART_KEY = 1;   // the bag row: the report ties it to the 2020 charge

// ---------- 1.B.3 a conversation: two students on studying abroad (written for Atlas) ----------
// who: 0 Ken (for going), 1 Mai (doubtful)
export const TALK = [
  { who: 0, ja: '来年、一年間アメリカに留学しようと思っているんだ。' },
  { who: 1, ja: "えっ、本当？　でも、大学の受験はどうするの？" },
  { who: 0, ja: '帰ってきてから準備するよ。英語が話せるようになりたいし、いろいろな考え方を知りたいんだ。' },
  { who: 1, ja: 'そうか。私はちょっと心配だな。一年は長いよ。' },
  { who: 0, ja: '確かに大変だと思う。でも、今しかできない経験だから。' },
];
export const SPEAKERS = [{ ja: 'ケン', en: "Ken", view: "a favor de ir: o inglês e novas formas de pensar" }, { ja: 'まい', en: "Mai", view: "preocupada: as provas e um ano longo longe de casa" }];

// ---------- 1.B.4 an article's structure: problem, cause, efforts, the writer's view (written for Atlas) ----------
export const ARTICLE = {
  title: "海のプラスチックごみ",
  lines: [
    '今、世界の海にプラスチックごみが増えている。',
    '海に流れたプラスチックは細かくなり、魚や鳥が食べてしまうこともある。',
    'その多くは、町で捨てられたごみが川から海に流れたものだと言われている。',
    '日本では、二〇二〇年からレジ袋が有料になった。',
    'ペットボトルを回収して、新しいボトルを作る会社も増えている。',
    'しかし、一人一人が使う量を減らさなければ、問題は解決しないだろう。',
  ],
  parts: [{ name: "o problema", lines: [0, 1], pal: 'red' }, { name: "a causa", lines: [2], pal: 'dark' }, { name: "esforços até agora", lines: [3, 4], pal: 'blue' }, { name: "o ponto de vista do autor", lines: [5], pal: 'red' }],
};
export const articleU = u => ARTICLE.parts.map((_, i) => smooth(0.05 + 0.2 * i, 0.12 + 0.2 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.C.5 citing a source: 〜によると … 〜そうです ----------
export const CITE = [
  { src: '天気予報', read: 'てんきよほう', en: "a previsão do tempo", claim: ['明日は', '雨が', '降る'], cen: "amanhã vai chover" },
  { src: '新聞', read: 'しんぶん', en: "o jornal", claim: ['外国人の', '観光客が', '増えている'], cen: "os turistas estrangeiros estão aumentando" },
  { src: 'この調査', read: 'このちょうさ', en: "esta pesquisa", claim: ['八割の人が', '分別を', 'している'], cen: "oito em cada dez pessoas separam o lixo" },
];
export const citeU = u => ({ k: Math.min(Math.floor(u * 3), 2), v: frac(u * 3) });

// ---------- 2.A.4 register: one verb, three distances ----------
export const LEVELS = [
  { name: "simples", ja: '行く？', to: "um amigo ou a família", gap: 2.5 },
  { name: "polido (です・ます)", ja: '行きますか。', to: "um colega que você não conhece bem, um desconhecido", gap: 5.5 },
  { name: "honorífico (keigo)", ja: 'いらっしゃいますか。', to: "o convidado de um professor, um cliente, um entrevistador", gap: 9 },
];
// each turn starts from the last level's gap (the third's, at the wrap) and eases to its own, so the loop closes
export const regU = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k, p = LEVELS[(k + 2) % 3].gap; return { k, gap: p + (LEVELS[k].gap - p) * smooth(0, 0.25, v) }; };

// ---------- 2.A.4 honorific (sonkeigo) and humble (kenjōgo) verbs ----------
export const KEIGO = [
  { v: '行く・来る', en: "ir, vir", son: 'いらっしゃる', ken: 'まいる' },
  { v: 'いる', en: "estar (em algum lugar)", son: 'いらっしゃる', ken: 'おる' },
  { v: '言う', en: 'say', son: 'おっしゃる', ken: '申す' },
  { v: '食べる', en: 'eat', son: '召し上がる', ken: 'いただく' },
  { v: '見る', en: "ver, olhar", son: 'ご覧になる', ken: '拝見する' },
  { v: 'する', en: 'do', son: 'なさる', ken: 'いたす' },
];
export const READ = { 申す: 'もうす', 召し上がる: 'めしあがる', ご覧になる: 'ごらんになる', 拝見する: 'はいけんする' };

// ---------- 2.A.4 up and down: sonkeigo raises the other person; kenjōgo lowers yourself ----------
export const UPDOWN = [
  { ja: '先生は何時にいらっしゃいますか。', en: "A que horas o professor virá?", who: 1, dir: 1, form: "sonkeigo: a ação do professor, elevada" },
  { ja: '明日、私が先生の研究室にまいります。', en: "Amanhã eu irei ao seu escritório.", who: 0, dir: -1, form: "kenjōgo: a minha própria ação, rebaixada" },
];
export const updownU = u => ({ k: u < 0.5 ? 0 : 1, v: smooth(0.1, 0.35, frac(u * 2)) * (1 - smooth(0.85, 1, frac(u * 2))) });

// ---------- 2.A.1 comparison: より, のほうが, 一番 (heights from the Geospatial Information Authority) ----------
export const PEAKS = [
  { ja: '富士山', read: 'ふじさん', en: "Monte Fuji", m: 3776 },
  { ja: '北岳', read: 'きただけ', en: "Kitadake", m: 3193 },
  { ja: '奥穂高岳', read: 'おくほたかだけ', en: "Okuhotakadake", m: 3190 },
];
export const compareU = u => PEAKS.map((_, i) => smooth(0.01 + 0.1 * i, 0.09 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const lit = u => u > 0.5 && u < 0.9;   // when 一番 lights the tallest

// ---------- 3.A.2 a cultural comparison: school in Japan and in the US ----------
export const COMPARE = [
  { topic: "quem limpa a sala de aula", jp: '生徒が掃除する', us: "funcionários da limpeza", same: false },
  { topic: "merenda escolar", jp: '給食を教室で食べる', us: "a cantina", same: false },
  { topic: "o ano letivo começa", jp: '四月', us: "agosto ou setembro", same: false },
  { topic: "clubes depois da aula", jp: '部活動', us: "clubes e equipes", same: true },
];
export const columnsU = u => COMPARE.map((_, i) => smooth(0.06 + 0.18 * i, 0.2 + 0.18 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.D.1 an opinion, organized: position, reason, example, conclusion ----------
export const OPINION = [
  { ja: '私は、大学生は留学したほうがいいと思います。', en: "posição: 〜と思います", key: '意見' },
  { ja: 'なぜなら、ほかの国の考え方を知ることができるからです。', en: "motivo: なぜなら〜からです", key: '理由' },
  { ja: 'たとえば、私の兄はドイツに留学して、環境問題への考え方が変わりました。', en: "exemplo: たとえば", key: '例' },
  { ja: 'だから、若いうちに一度は外国で生活してみるべきだと思います。', en: "conclusão: だから", key: 'まとめ' },
];
export const opinionU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, out: smooth(0, 0.2, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 3.A.3 Japan and the world: four dates ----------
export const EVENTS = [
  { year: 1854, ja: '開国', read: 'かいこく', en: "a Convenção de Kanagawa abre os portos do Japão aos navios dos EUA" },
  { year: 1868, ja: '明治維新', read: 'めいじいしん', en: "a Restauração Meiji: um novo governo se propõe a modernizar o país" },
  { year: 1964, ja: '東京オリンピック', read: 'とうきょうオリンピック', en: "os primeiros Jogos Olímpicos na Ásia, com o Shinkansen inaugurado para eles" },
  { year: 2021, ja: '東京2020大会', read: 'とうきょうにせんにじゅうたいかい', en: "os Jogos de Tóquio 2020, realizados com um ano de atraso e sem espectadores na maioria dos locais" },
];
export const historyU = u => EVENTS.map((_, i) => smooth(0.01 + 0.12 * i, 0.07 + 0.12 * i, u) * (1 - smooth(0.92, 0.99, u)));

// ---------- the Project Q&A (CED p. 103), on a presentation about the environment ----------
export const QA = {
  intro: [['A', '発表、ありがとうございました。環境について、いくつか質問をします。']],
  qs: [
    [['A', 'この地域の取り組みの中で、一番効果があると思うものは何ですか。どうしてですか。']],
    [['A', '調べた資料の中で、一番おもしろかった情報を教えてください。']],
    [['A', 'あなたのコミュニティーの環境への取り組みと比べて、どうですか。']],
    [['A', 'この発表のために調べて、あなたの考えはどう変わりましたか。']],
  ],
  en: ["Entre os esforços desta região, qual você acha que funciona melhor, e por quê?", "Conte-me a informação mais interessante das fontes que você pesquisou.", "Como ela se compara aos esforços da sua própria comunidade pelo meio ambiente?", "Como o seu modo de pensar mudou ao pesquisar para esta apresentação?"],
  seconds: 40, plays: 2, points: 9, weight: 15,
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, out: smooth(0, 0.2, v) * (1 - smooth(0.85, 1, v)) }; };
