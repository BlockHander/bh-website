// Families and communities (AP Japanese CED Unit 1, effective Fall 2026): everything the pages quote and the figure
// draws. The CED's skills, learning objectives and task types are its own; the letter, the announcement, the radio
// report, the survey and the family are written for Atlas and hypothetical, and the pages say so. Each scene reads one
// clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 20, ppp: 15, scripts: 15, read: 16, gomi: 16, chart: 16, order: 16, waga: 16, family: 16, suki: 16, gap: 16, mora: 18, qa: 20, sets: 16 };
export const STILL = { map: 16, ppp: 11, scripts: 4, read: 9, gomi: 13, chart: 12, order: 3, waga: 3, family: 4, suki: 3, gap: 11, mora: 7, qa: 9, sets: 11 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'ja-JP';

// ---------- the course (CED pp. 13, 17–18, 101) ----------
export const UNITS = ["Keluarga dan Komuniti", "Bahasa dan Budaya", "Seni dan Kreativiti", "Sains dan Teknologi", "Kehidupan Kontemporari", "Konteks Global"];
export const MODES = [
  { key: 'interpretive', name: "Interpretatif", does: "memahami apa yang anda baca dan dengar: artikel, surat, carta, teks sastera, pengumuman, perbualan" },
  { key: 'interpersonal', name: "Interpersonal", does: "bertukar-tukar dengan seseorang: dalam peperiksaan, Soal Jawab Projek (lisan) dan Jawapan E-mel (bertulis)" },
  { key: 'presentational', name: "Persembahan", does: "bercakap atau menulis untuk khalayak: Pembentangan Projek dan Penceritaan Kisah" },
];
// Japan, about 124 million people (Statistics Bureau of Japan, 2024 estimate: 123.8 million); the regions the opener lights,
// cut from the asia map's Japan tiles by latitude and longitude (0.5° tiles, so the coasts are approximate)
export const PEOPLE = 124;
export const REGIONS = [
  { name: "Hokkaido", ja: '北海道', read: 'ほっかいどう', in: t => t.lat >= 41.4 },
  { name: "Honshu", ja: '本州', read: 'ほんしゅう', in: t => t.lat < 41.4 && t.lat >= 33.4 && !(t.lon < 132.1 && t.lat < 33.95) && !(t.lon >= 132 && t.lon <= 134.9 && t.lat < 34.35) },
  { name: "Shikoku", ja: '四国', read: 'しこく', in: t => t.lon >= 132 && t.lon <= 134.9 && t.lat < 34.35 && t.lat >= 32.5 },
  { name: "Kyushu", ja: '九州', read: 'きゅうしゅう', in: t => t.lon < 132.1 && t.lat < 33.95 && t.lat >= 29 },
  { name: "Okinawa", ja: '沖縄', read: 'おきなわ', in: t => t.lat < 29 },
];
export const mapU = u => REGIONS.map((_, i) => smooth(0.05 + 0.13 * i, 0.15 + 0.13 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const regionNow = u => { const r = mapU(u); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };

// ---------- 3.A.1 products, practices, perspectives (CED p. 103), with one example: the New Year ----------
export const PPP = [
  { key: 'product', name: "Hasil", ja: '産物', def: "sesuatu yang ketara atau tidak ketara yang dibuat oleh sesebuah budaya: makanan, pakaian, alat, bangunan, cerita, lagu", eg: "おせち料理 (osechi): hidangan Tahun Baharu yang dibungkus dalam kotak berlakuer bertindan" },
  { key: 'practice', name: "Latihan", ja: '習慣', def: "corak tingkah laku sosial: bagaimana orang menyapa, makan, meraikan, bergilir-gilir", eg: "keluarga berkumpul pada Hari Tahun Baharu, makan osechi bersama dan melawat kuil (初詣)" },
  { key: 'perspective', name: "Perspektif", ja: '考え方', def: "nilai, kepercayaan dan sikap di sebalik produk dan amalan", eg: "setahun harus bermula bersama-sama, dengan bersih, dengan harapan baik yang diucapkan dengan lantang" },
];
// the wishes the dishes carry (common explanations, as in any guide to osechi)
export const OSECHI = [['黒豆', 'くろまめ', "kacang hitam", "まめに: bekerja keras dan kekal sihat"], ['数の子', 'かずのこ', "telur ikan hering", "banyak telur: banyak anak"], ['えび', 'えび', 'shrimp', "belakang yang bongkok: umur panjang"]];
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.4, u), c: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.A.1 the three scripts: one sentence, its runs lit by script ----------
// 私はアメリカの高校生です。 I am an American high-school student. s: k kanji, h hiragana, t katakana
export const SCRIPT = [
  { w: '私', read: 'わたし', s: 'k' }, { w: 'は', s: 'h' }, { w: 'アメリカ', s: 't' }, { w: 'の', s: 'h' }, { w: '高校生', read: 'こうこうせい', s: 'k' }, { w: 'です。', s: 'h' },
];
export const SCRIPTS = [
  { key: 'k', name: "kanji", ja: '漢字', does: "membawa makna: kata nama dan batang kata kerja serta kata sifat", n: "2,136 dalam penggunaan harian (senarai jōyō); senarai AP meminta kira-kira 400" },
  { key: 'h', name: "hiragana", ja: 'ひらがな', does: "membawa tatabahasa: partikel, akhiran kata kerja dan kata sifat, serta perkataan tanpa kanji biasa", n: "46 tanda asas" },
  { key: 't', name: "katakana", ja: 'カタカナ', does: "mengeja kata pinjaman dan nama asing, dan menambah penekanan", n: "46 tanda asas, bunyi yang sama" },
];

// ---------- 1.B.1, 1.A.1 correspondence: a host mother's email, written for Atlas (a hypothetical family) ----------
export const LETTER = {
  from: '山田ゆみ', subject: 'ホームステイについて',
  lines: [
    'ケイトさん、はじめまして。山田ゆみです。',
    '来月からケイトさんがうちにホームステイすることになって、家族みんなでとても楽しみにしています。',
    'うちは五人家族です。夫と、高校生の娘と、小学生の息子と、夫の母がいます。',
    '夫の母は毎朝早く起きて、庭で野菜を作っています。',
    '晩ご飯はたいてい七時ごろ、家族みんなで食べます。',
    '来月の第一土曜日には近所の神社でお祭りがあるので、いっしょに行きましょう。',
    '何か食べられない物があったら、教えてくださいね。',
    '会えるのを楽しみにしています。',
  ],
  main: 1, details: [2, 3, 4, 5, 6], people: 5,
};
export const readU = u => ({ main: smooth(0.06, 0.2, u), det: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.A.1 instructional guidance: how the neighborhood puts out its rubbish (written for Atlas; hypothetical) ----------
// day 0 = Monday … 6 = Sunday; kind: what goes out; pal: red burnable, blue recyclable
export const DAYS = ['月', '火', '水', '木', '金', '土', '日'];
export const DAYS_EN = ["Isn", "Sel", "Rab", "Kha", "Jum", "Sab", "Matahari"];
export const GOMI = [
  { day: 0, ja: '燃えるごみ', read: 'もえるごみ', en: "sampah boleh bakar", pal: 'red' },
  { day: 2, ja: 'プラスチック', en: 'plastics', pal: 'blue' },
  { day: 3, ja: '燃えるごみ', read: 'もえるごみ', en: "sampah boleh bakar", pal: 'red' },
  { day: 4, ja: 'びん・缶', read: 'びん・かん', en: "botol dan tin", pal: 'blue' },
];
export const BY = 8;   // out by eight in the morning
export const NOTICE = [
  ['A', 'さくら町に引っ越してきた皆さん、ようこそ。ごみの出し方を説明します。'],
  ['A', '燃えるごみは、月曜日と木曜日です。'],
  ['A', 'プラスチックは水曜日、びんと缶は金曜日に出してください。'],
  ['A', 'ごみは、朝八時までに、公民館の前の決められた場所に出してください。'],
  ['A', '前の日の夜には出さないでください。カラスがごみを散らかしてしまいますから。'],
  ['A', 'わからないことがあったら、町内会の田中までどうぞ。'],
];
export const gomiU = u => ({ week: u, up: GOMI.map(g => smooth(0.04 + g.day * 0.12, 0.1 + g.day * 0.12, u) * (1 - smooth(0.9, 0.98, u))) });

// ---------- 1.A.2 / 1.A.1 audio and chart: a radio report with a survey (both hypothetical) ----------
export const SURVEY = {
  title: "家族と晩ご飯を食べる回数", n: 1000, en: "Kekerapan pelajar sekolah menengah makan malam bersama keluarga (tinjauan hipotetikal terhadap 1,000 pelajar)",
  rows: [['毎日', "setiap hari", 38], ['週に4〜6回', "4–6 kali seminggu", 27], ['週に1〜3回', "1–3 kali seminggu", 24], ['ほとんどない', "hampir tidak pernah", 11]],
};
export const REPORT = [
  ['A', '高校生千人に聞いたアンケートによると、毎日家族と晩ご飯を食べる人は、約四割でした。'],
  ['A', '一方、ほとんど家族と食べない人も、十人に一人ぐらいいます。'],
  ['B', 'うちは両親の仕事が遅いので、平日は一人で食べることが多いです。でも、日曜日の夜は必ずみんなで鍋を食べます。'],
  ['A', '部活や塾で帰りが遅くなることも、理由の一つのようです。'],
];
export const chartU = u => SURVEY.rows.map((_, i) => smooth(0.04 + 0.1 * i, 0.16 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const CHART_KEY = 3;   // the row the report singles out: almost never, about one in ten

// ---------- 2.A.1 word order and particles: the verb stays last, the particles travel with their nouns ----------
// 母は毎朝台所でお弁当を作ります。 My mother makes box lunches in the kitchen every morning.
// chunks: a noun (or time word) and its particle; the verb last
export const SENT = [
  { w: '母', read: 'はは', p: 'は', role: 'topic', en: "ibu saya (bagi)" },
  { w: '毎朝', read: 'まいあさ', p: '', role: 'time', en: "setiap pagi" },
  { w: '台所', read: 'だいどころ', p: 'で', role: "tempat perbuatan", en: "di dapur" },
  { w: 'お弁当', read: 'おべんとう', p: 'を', role: 'object', en: "bekal makan tengah hari" },
  { w: '作ります', read: 'つくります', p: null, role: 'verb', en: 'makes' },
];
export const ORDERS = [[0, 1, 2, 3, 4], [1, 3, 0, 2, 4], [2, 0, 1, 3, 4]];
export const PARTICLES = [
  { p: 'は', name: "wa", does: "topik: tentang apa ayat itu", eg: '母は先生です。', en: "Ibu saya seorang guru." },
  { p: 'が', name: "ga", does: "subjek, apabila ia maklumat baharu atau selepas kesukaan, kehendak, kebolehan", eg: '妹が来ました。', en: "Adik perempuan saya datang." },
  { p: 'を', name: 'o', does: "objek langsung sesuatu perbuatan", eg: 'お弁当を作ります。', en: "(Dia) membuat bekal makan tengah hari." },
  { p: 'に', name: "ni", does: "satu titik: masa, destinasi, tempat sesuatu wujud, orang yang diberi", eg: '七時に学校に行きます。', en: "Saya pergi ke sekolah pada pukul tujuh." },
  { p: 'で', name: 'de', does: "tempat sesuatu perbuatan berlaku, atau dengan cara apa", eg: '公園でバスケをします。', en: "Kami bermain bola keranjang di taman." },
];

// ---------- 2.A.1 wa and ga: the same subject, two questions ----------
export const WAGA = [
  { q: "だれが来ましたか。", qen: "Siapa yang datang?", a: ['祖母', 'が', '来ました。'], en: "Nenek saya datang. (maklumat baharu: siapa)" },
  { q: "おばあさんは？", qen: "Bagaimana dengan nenek anda?", a: ['祖母', 'は', '来ませんでした。'], en: "Nenek saya, dia tidak datang. (topik, sudah diketahui)" },
];
export const wagaU = u => ({ k: u < 0.5 ? 0 : 1, v: frac(u * 2) });

// ---------- 2.A.2 family words: my family (humble) and someone else's (honorific): uchi and soto ----------
// x, gen (0 grandparents, 1 parents, 2 children)
export const TREE = [
  { key: 'sofu', mine: '祖父', mr: 'そふ', yours: 'おじいさん', en: 'grandfather', x: -1.4, gen: 0 }, { key: 'sobo', mine: '祖母', mr: 'そぼ', yours: 'おばあさん', en: 'grandmother', x: 1.4, gen: 0 },
  { key: 'chichi', mine: '父', mr: 'ちち', yours: 'お父さん', en: 'father', x: -1.4, gen: 1 }, { key: 'haha', mine: '母', mr: 'はは', yours: 'お母さん', en: 'mother', x: 1.4, gen: 1 },
  { key: 'ani', mine: '兄', mr: 'あに', yours: 'お兄さん', en: "abang", x: -3.4, gen: 2 }, { key: 'me', mine: '私', mr: 'わたし', yours: '私', en: 'me', x: -1.0, gen: 2 },
  { key: 'imouto', mine: '妹', mr: 'いもうと', yours: '妹さん', en: "adik perempuan", x: 1.2, gen: 2 }, { key: 'otouto', mine: '弟', mr: 'おとうと', yours: '弟さん', en: "adik lelaki", x: 3.4, gen: 2 },
];
export const MORE = [['姉', 'あね', 'お姉さん', "kakak"], ['両親', 'りょうしん', 'ご両親', 'parents'], ['家族', 'かぞく', 'ご家族', 'family'], ['夫', 'おっと', 'ご主人', 'husband'], ['娘', 'むすめ', '娘さん', 'daughter'], ['息子', 'むすこ', '息子さん', 'son']];
export const familyU = u => ({ soto: smooth(0.42, 0.58, u) * (1 - smooth(0.9, 1, u)) });

// ---------- 2.C.1 likes: が marks the thing liked; the thing changes, the particle doesn't ----------
export const SUKI = [
  { words: ['私', 'は', '夏祭り', 'が', '好きです。'], en: "Saya suka perayaan musim panas." },
  { words: ['私', 'は', '花火', 'が', '大好きです。'], en: "Saya sangat suka bunga api." },
];
export const LIKED = 2, GA = 3;
export const sukiU = u => ({ swap: smooth(0.42, 0.52, u), back: smooth(0.9, 1, u) });
export const OPINION = [['〜が好きです', "Saya suka …"], ['〜が大好きです', "Saya sangat suka …"], ['〜はあまり好きじゃないです', "Saya tidak begitu suka …"], ['AよりBのほうが好きです', "Saya lebih suka B daripada A"],
  ['〜と思います', "Saya fikir bahawa …"], ['〜と思いません', "Saya tidak fikir bahawa …"], ['〜からです', "ia kerana …"], ['たとえば、〜', "contohnya, …"]];

// ---------- 2.B.1 circumlocution: describe it with a clause before a noun ----------
export const GAP = { before: '土曜日に', after: 'をします。', missing: 'potluck', fill: ['みんなが', '料理を', '持ってくる', 'パーティー'] };
export const FRAMES = [['〜するものです', "ia sesuatu yang …"], ['〜する人です', "ia seseorang yang …"], ['〜するところです', "ia tempat di mana …"],
  ['〜みたいなものです', "ia sesuatu seperti …"], ['〜の反対です', "ia bertentangan dengan …"], ['つまり、〜', "dengan kata lain, …"]];
export const gapU = u => ({ ask: smooth(0.06, 0.18, u), fill: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 2.B.3 pronunciation: every mora takes one beat, long vowels and small っ included ----------
// a pair of words differing by one mora (at: the extra mora in the longer word)
export const MORA = [
  { a: ['お', 'ば', 'さ', 'ん'], b: ['お', 'ば', 'あ', 'さ', 'ん'], at: 2, en: ['aunt', 'grandmother'], why: "vokal panjang ああ ialah dua rentak" },
  { a: ['き', 'て'], b: ['き', 'っ', 'て'], at: 1, en: ["datang (bentuk te)", "setem pos"], why: "っ kecil ialah rentak senyap, henti yang ditahan" },
  { a: ['びょ', 'う', 'い', 'ん'], b: ['び', 'よ', 'う', 'い', 'ん'], at: 1, en: ['hospital', "salun kecantikan"], why: "びょ ialah satu rentak; び・よ ialah dua" },
];

// ---------- the Project Q&A (CED p. 103): four questions, each heard twice, 40 seconds to answer ----------
export const QA = {
  intro: [['A', '発表、ありがとうございました。これから、いくつか質問をします。']],
  qs: [
    [['A', 'どうしてこのテーマを選びましたか。']],
    [['A', '調べた資料の中で、どの資料が一番役に立ちましたか。それはどうしてですか。']],
    [['A', 'あなたのコミュニティーの行事と比べて、どんなところが同じですか。どんなところが違いますか。']],
    [['A', 'もしその地域の人に会えたら、どんなことを聞いてみたいですか。']],
  ],
  en: ["Mengapa anda memilih topik ini?", "Antara sumber yang anda selidik, yang manakah paling membantu anda, dan mengapa?", "Berbanding dengan sesuatu acara dalam masyarakat anda sendiri, apakah yang sama dan apakah yang berbeza?", "Jika anda dapat bertemu seseorang dari masyarakat itu, apakah yang ingin anda tanyakan?"],
  seconds: 40, plays: 2, points: 9, weight: 15,
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, out: smooth(0, 0.2, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- the exam's multiple choice (CED p. 104) ----------
export const EXAM = { sets: 11, per: 5, listening: { sets: 5, n: 25, minutes: 25 }, reading: { sets: 6, n: 30, minutes: 40 },
  listenTypes: ["Audio dan Carta", "Laporan Audio", "Perbualan", "Panduan Arahan", "Persembahan"], readTypes: ["Artikel", "Artikel dan Carta", "Surat-menyurat", "Teks Sastera", "Bahan Promosi"] };
export const setsU = u => [0, 1, 2, 3, 4].map(i => smooth(0.08 + 0.14 * i, 0.2 + 0.14 * i, u) * (1 - smooth(0.88, 0.98, u)));
