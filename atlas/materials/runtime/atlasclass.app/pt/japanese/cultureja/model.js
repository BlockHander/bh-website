// Language and culture (AP Japanese CED Unit 2, effective Fall 2026): everything the pages quote and the figure draws.
// The CED's learning objectives and task types are its own; the flyer, the conversation, the email, the story and the
// essay sentences are written for Atlas and hypothetical, and the pages say so. Each scene reads one clock (seconds);
// with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 18, reg: 18, promo: 16, views: 16, loan: 20, te: 24, chain: 16, day: 18, genko: 20, ne: 16, email: 20, story: 20, rubric: 16 };
export const STILL = { map: 14, reg: 14, promo: 9, views: 12, loan: 2, te: 4, chain: 13, day: 14, genko: 3, ne: 3, email: 6, story: 17, rubric: 5 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'ja-JP';

// ---------- the opener: Japanese in the world (CED context 世界の中の日本語) ----------
// communities of Japanese descent, with the year organized emigration began: Hawai‘i 1885 (the government-contract
// emigrants, kan’yaku imin), Peru 1899 (the Sakura Maru), Brazil 1908 (the Kasato Maru at Santos). Brazil has the largest
// population of Japanese descent outside Japan.
// source: https://www.mofa.go.jp/policy/other/bluebook/1985/1985-3-5.htm (Hawai‘i 1885); https://ndl.go.jp/brasil/e/s2/s2_2.html (Kasato Maru 1908)
// Country names as world/geo.js has them; lon, lat place the label.
export const ABROAD = [
  { name: 'Peru', ja: 'ペルー', year: 1899, where: t => t.country === 'Peru', lon: -92, lat: -12 },
  { name: 'Brazil', ja: 'ブラジル', year: 1908, where: t => t.country === 'Brazil', lon: -45, lat: -4 },
];
// Hawai‘i (1885) lies off this crop of the map; the page names it
export const HAWAII = { name: "Havaí", ja: 'ハワイ', year: 1885 };
export const mapU = u => ({ jp: smooth(0.04, 0.14, u) * (1 - smooth(0.9, 0.98, u)), out: ABROAD.map((_, i) => smooth(0.25 + 0.25 * i, 0.35 + 0.25 * i, u) * (1 - smooth(0.9, 0.98, u))) });

// ---------- 2.A.4 register: three levels of politeness, three distances ----------
// the same question, "Are you going (too)?", to three listeners; gap: the distance the figure stands them apart
export const LEVELS = [
  { key: 'plain', name: "forma simples", ja: '普通体', read: 'ふつうたい', to: "um amigo próximo, a família", say: "行く？", en: 'Going?', gap: 2.4 },
  { key: 'polite', name: "forma です・ます", ja: '丁寧体', read: 'ていねいたい', to: "um colega que você não conhece bem, uma família anfitriã, a maioria dos adultos", say: "行きますか。", en: "Você vai?", gap: 5.4 },
  { key: 'keigo', name: "keigo (honorífico)", ja: '敬語', read: 'けいご', to: "um professor, um cliente, um entrevistador", say: "先生もいらっしゃいますか。", en: "O senhor também vai, professor?", gap: 8.4 },
];
// honorific (raise the other) and humble (lower yourself) verbs, beside the polite form
export const KEIGO = [
  { plain: '行く・来る', polite: '行きます・来ます', hon: 'いらっしゃいます', hum: 'まいります', en: "ir, vir" },
  { plain: 'いる', polite: 'います', hon: 'いらっしゃいます', hum: 'おります', en: "estar (em algum lugar)" },
  { plain: '言う', polite: '言います', hon: 'おっしゃいます', hum: '申します', en: 'say' },
  { plain: '食べる', polite: '食べます', hon: '召し上がります', hum: 'いただきます', en: 'eat' },
  { plain: '見る', polite: '見ます', hon: 'ご覧になります', hum: '拝見します', en: "ver, olhar" },
  { plain: 'する', polite: 'します', hon: 'なさいます', hum: 'いたします', en: 'do' },
];

// ---------- 1.B.2 the intended audience: promotional material, written for Atlas (hypothetical) ----------
export const FLYER = {
  lines: [
    "みどり市立図書館　夏休み書道教室",
    '小学生のみなさん、筆で大きな字を書いてみませんか。',
    'はじめての人も大丈夫です。先生がやさしく教えます。',
    '日時：八月三日（土）午前十時〜十一時半',
    '持ち物：なし（筆と紙は図書館で用意します）',
    '保護者の方も、いっしょにご参加いただけます。',
    'もうしこみ：七月二十五日までに、図書館のカウンターへ',
  ],
  audience: 1, also: 5,
};
export const promoU = u => ({ aud: smooth(0.06, 0.2, u), also: smooth(0.4, 0.55, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.B.3 two points of view: a conversation between two students (written for Atlas) ----------
export const CONVO = [
  ['A', 'ねえ、来週から駅前のカフェでアルバイトを始めるんだ。でも、敬語が心配で。'],
  ['B', 'え、敬語なんて、マニュアルを覚えればいいんじゃない？'],
  ['A', 'そうかなあ。お客さんにちゃんと話せないと、失礼だと思うんだよね。'],
  ['B', 'まあ、難しいのはわかるよ。でも、友だちと話すときは使わないし、毎日練習するのは大変だよ。'],
  ['A', 'うん、難しいよね。でも、アルバイトをすれば、自然に上手になると思う。'],
];
export const VIEWS = [
  { who: "Aya (A)", ja: 'アヤ', points: ["o keigo é difícil", "ela se preocupa em ser grosseira", "o trabalho vai ensiná-lo"] },
  { who: "Ken (B)", ja: 'ケン', points: ["o keigo é difícil", "um roteiro basta", "a prática é um fardo"] },
];
export const AGREE = 0;   // the one point both make
export const viewsU = u => ({ a: smooth(0.05, 0.3, u), b: smooth(0.3, 0.55, u), tie: smooth(0.6, 0.75, u), back: smooth(0.9, 0.98, u) });

// ---------- 2.A.2 katakana loanwords and where they came from ----------
export const LOANS = [
  { w: 'パン', en: 'bread', from: "Português", src: 'pão' },
  { w: 'コーヒー', en: 'coffee', from: "Holandeses", src: 'koffie' },
  { w: 'アルバイト', en: "emprego de meio período", from: "Alemã", src: 'Arbeit (work)' },
  { w: 'テレビ', en: 'TV', from: "inglês, abreviado", src: 'television' },
  { w: 'サラリーマン', en: "funcionário de escritório", from: "feito no Japão com palavras inglesas", src: 'salary + man' },
];

// ---------- 2.A.1 the te-form: one rule per dictionary-form ending ----------
export const TE = [
  { rule: "う・つ・る → って", dict: '買う', te: '買って', en: 'buy' },
  { rule: "む・ぶ・ぬ → んで", dict: '読む', te: '読んで', en: 'read' },
  { rule: "く → いて", dict: '書く', te: '書いて', en: 'write' },
  { rule: "ぐ → いで", dict: '泳ぐ', te: '泳いで', en: 'swim' },
  { rule: "す → して", dict: '話す', te: '話して', en: 'speak' },
  { rule: 'exception', dict: '行く', te: '行って', en: 'go' },
  { rule: "verbos em る: tire る", dict: '食べる', te: '食べて', en: 'eat' },
  { rule: 'irregular', dict: 'する・来る', te: 'して・来て', en: "fazer, vir" },
];

// ---------- 2.A.1 verb chains: te-forms link the actions; the last verb carries the tense ----------
export const CHAIN = [
  { w: '朝起きて', en: "acordei de manhã," }, { w: '顔を洗って', en: "lavei o rosto," },
  { w: 'ご飯を食べて', en: "tomei o café da manhã" }, { w: '学校に行きました。', en: "e fui para a escola." },
];
export const chainU = u => CHAIN.map((_, i) => smooth(0.05 + 0.18 * i, 0.15 + 0.18 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.A.3 culturally relevant expressions: the set phrases of one day (hours from 6 to 22) ----------
export const DAY = [
  { h: 7, say: "いただきます", en: "antes de comer: recebo com humildade", reply: '' },
  { h: 8, say: "いってきます", en: "saindo de casa: vou e volto", reply: 'いってらっしゃい' },
  { h: 16, say: "お疲れさまでした", en: "depois do clube ou do trabalho: obrigado pelo seu esforço", reply: 'お疲れさまでした' },
  { h: 18, say: "ただいま", en: "chegando em casa: voltei", reply: 'おかえりなさい' },
  { h: 20, say: "ごちそうさまでした", en: "depois de comer: obrigado pela refeição", reply: '' },
  { h: 22, say: "おやすみなさい", en: "boa noite", reply: 'おやすみ' },
];
export const dayU = u => ({ now: 6 + 16 * smooth(0.02, 0.9, u), up: DAY.map(d => smooth((d.h - 6) / 16 * 0.88 - 0.03, (d.h - 6) / 16 * 0.88 + 0.04, u) * (1 - smooth(0.92, 0.99, u))) });

// ---------- 2.B.5 written conventions: genkō yōshi, one character per square (horizontal) ----------
// a short diary entry, written for Atlas; '' an empty square
export const GENKO = [
  ['　', 'き', 'の', 'う', '、', '友', 'だ', 'ち', 'と', '買'],
  ['い', '物', 'に', '行', 'っ', 'て', 'き', 'ま', 'し', 'た。'],
  ['「', 'ま', 'た', '行', 'こ', 'う', 'ね', '。」', '', ''],
];
// the rules, each with the square that shows it: [row, col]
export const RULES = [
  { at: [0, 0], rule: "comece um parágrafo um quadrado para dentro" },
  { at: [0, 4], rule: "uma vírgula 、 ou um ponto final 。 ocupa um quadrado só seu" },
  { at: [1, 4], rule: "っ, ゃ, ゅ, ょ pequenos ocupam um quadrado só seu" },
  { at: [1, 9], rule: "nunca comece uma linha com 。 ou 、: divida o último quadrado da linha de cima" },
  { at: [2, 7], rule: "。 e um 」 de fechamento dividem um quadrado" },
];

// ---------- 1.B.3 tone: the sentence-final particles ね and よ ----------
export const NE = [
  { words: ['この絵', 'は', 'きれい', 'です', 'ね'], end: 'ね', does: "convida à concordância: você também vê, não é?", en: "Esta imagem é bonita, não é?" },
  { words: ['この絵', 'は', 'きれい', 'です', 'よ'], end: 'よ', does: "diz algo novo ao ouvinte: estou te avisando", en: "Esta imagem é bonita, sabe?" },
];
export const neU = u => ({ k: u < 0.5 ? 0 : 1, v: frac(u * 2) });

// ---------- 2.D.1 the Email Response (CED pp. 103, 119–122): its parts ----------
export const EMAIL = {
  from: '高橋はじめ', subject: '季節のイベント',
  parts: [
    { name: "saudação", ja: 'はじめさん、お元気ですか。メール、ありがとうございました。' },
    { name: "resposta 1", ja: '私の町では、秋にりんご祭りがあります。屋台でアップルパイを売ったり、音楽を演奏したりします。' },
    { name: "resposta 2", ja: '私はこのお祭りが一番好きです。家族みんなで行けるし、木の葉の色がとてもきれいだからです。' },
    { name: "uma pergunta de volta", ja: 'はじめさんは、お花見とお月見と、どちらのほうが好きですか。' },
    { name: "fechamento", ja: 'では、お返事を楽しみにしています。' },
  ],
  points: 8, rows: [['Message development', 3], ['Organization', 2], ["Controle da língua", 3]],
};
export const emailU = u => { const k = Math.min(Math.floor(u * 5), 4), v = u * 5 - k; return { k, out: smooth(0, 0.25, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 2.D.1 the Story Narration: four pictures, joined (a story written for Atlas) ----------
export const STORY = [
  { join: 'まず', read: 'まず', en: 'first', ja: 'まず、ケンさんは天気予報を見ないで、かさを持たずに家を出ました。', pic: "Ken sai de casa sem guarda-chuva" },
  { join: 'それから', read: 'それから', en: "depois disso", ja: 'それから、学校の帰りに急に雨が降ってきました。', pic: "começa a chover no caminho de volta" },
  { join: 'すると', read: 'すると', en: "nesse momento", ja: 'すると、クラスメートのユミさんが「いっしょに入らない？」と言って、かさに入れてくれました。', pic: "uma colega oferece o guarda-chuva dela" },
  { join: '最後に', read: 'さいごに', en: 'finally', ja: '最後に、ケンさんはユミさんを家まで送って、「ありがとう」とお礼を言いました。', pic: "ele a leva até em casa e agradece" },
];
export const storyU = u => STORY.map((_, i) => smooth(0.04 + 0.2 * i, 0.14 + 0.2 * i, u) * (1 - smooth(0.92, 0.99, u)));

// ---------- the writing tasks: 30 minutes for both, 8 points each (CED p. 101, Scoring Guidelines pp. 115–122) ----------
export const WRITING = { minutes: 30, weight: 7.5, tasks: [
  { name: "Narração de história", rows: [["Desenvolvimento da narrativa", 3], ['Organization', 2], ["Controle da língua", 3]] },
  { name: "Resposta por e-mail", rows: [['Message development', 3], ['Organization', 2], ["Controle da língua", 3]] },
] };
export const POINTS = WRITING.tasks.map(t => t.rows.reduce((a, r) => a + r[1], 0));
export const rubricU = u => ({ k: u < 0.5 ? 0 : 1, v: frac(u * 2) });
