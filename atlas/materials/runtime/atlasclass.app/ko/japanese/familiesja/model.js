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
export const UNITS = ["가족과 공동체", "언어와 문화", "예술과 창의성", "과학과 기술", "현대 생활", "세계적 맥락"];
export const MODES = [
  { key: 'interpretive', name: "해석적", does: "읽고 듣는 것을 이해한다: 기사, 편지, 차트, 문학 텍스트, 안내 방송, 대화" },
  { key: 'interpersonal', name: "상호적", does: "누군가와 주고받는다: 시험에서는 프로젝트 질의응답(말하기)과 이메일 답장(쓰기)" },
  { key: 'presentational', name: "표현적", does: "청중을 위해 말하거나 쓴다: 프로젝트 발표와 이야기 서술" },
];
// Japan, about 124 million people (Statistics Bureau of Japan, 2024 estimate: 123.8 million); the regions the opener lights,
// cut from the asia map's Japan tiles by latitude and longitude (0.5° tiles, so the coasts are approximate)
export const PEOPLE = 124;
export const REGIONS = [
  { name: "홋카이도", ja: '北海道', read: 'ほっかいどう', in: t => t.lat >= 41.4 },
  { name: "혼슈", ja: '本州', read: 'ほんしゅう', in: t => t.lat < 41.4 && t.lat >= 33.4 && !(t.lon < 132.1 && t.lat < 33.95) && !(t.lon >= 132 && t.lon <= 134.9 && t.lat < 34.35) },
  { name: "시코쿠", ja: '四国', read: 'しこく', in: t => t.lon >= 132 && t.lon <= 134.9 && t.lat < 34.35 && t.lat >= 32.5 },
  { name: "규슈", ja: '九州', read: 'きゅうしゅう', in: t => t.lon < 132.1 && t.lat < 33.95 && t.lat >= 29 },
  { name: "오키나와", ja: '沖縄', read: 'おきなわ', in: t => t.lat < 29 },
];
export const mapU = u => REGIONS.map((_, i) => smooth(0.05 + 0.13 * i, 0.15 + 0.13 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const regionNow = u => { const r = mapU(u); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };

// ---------- 3.A.1 products, practices, perspectives (CED p. 103), with one example: the New Year ----------
export const PPP = [
  { key: 'product', name: "생성물", ja: '産物', def: "문화가 만드는 유형 또는 무형의 것: 음식, 옷, 도구, 건물, 이야기, 노래", eg: "おせち料理(오세치): 쌓은 옻칠 찬합에 담은 설날 음식" },
  { key: 'practice', name: "연습", ja: '習慣', def: "사회적 행동의 양식: 인사하고, 먹고, 축하하고, 차례를 지키는 방식", eg: "가족이 설날에 모여 함께 오세치를 먹고 신사에 참배한다(初詣)" },
  { key: 'perspective', name: "관점", ja: '考え方', def: "산물과 실천 밑에 있는 가치, 믿음, 태도", eg: "한 해는 함께, 깨끗하게, 좋은 덕담을 소리 내어 나누며 시작해야 한다" },
];
// the wishes the dishes carry (common explanations, as in any guide to osechi)
export const OSECHI = [['黒豆', 'くろまめ', "검은콩", "まめに: 부지런히 일하고 건강하게 지내기"], ['数の子', 'かずのこ', "청어알", "많은 알: 많은 자녀"], ['えび', 'えび', 'shrimp', "굽은 허리: 장수"]];
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.4, u), c: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.A.1 the three scripts: one sentence, its runs lit by script ----------
// 私はアメリカの高校生です。 I am an American high-school student. s: k kanji, h hiragana, t katakana
export const SCRIPT = [
  { w: '私', read: 'わたし', s: 'k' }, { w: 'は', s: 'h' }, { w: 'アメリカ', s: 't' }, { w: 'の', s: 'h' }, { w: '高校生', read: 'こうこうせい', s: 'k' }, { w: 'です。', s: 'h' },
];
export const SCRIPTS = [
  { key: 'k', name: "한자", ja: '漢字', does: "뜻을 나른다: 명사와 동사, 형용사의 어간", n: "일상에서 2,136자(상용한자표). AP 목록은 약 400자를 요구한다" },
  { key: 'h', name: "히라가나", ja: 'ひらがな', does: "문법을 나른다: 조사, 동사와 형용사의 어미, 흔한 한자가 없는 단어", n: "기본 글자 46개" },
  { key: 't', name: "가타카나", ja: 'カタカナ', does: "외래어와 외국 이름을 적고 강조를 더한다", n: "기본 글자 46개, 같은 소리" },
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
export const DAYS_EN = ["월", "Tue", "수", "목", "금", "Sat", "태양"];
export const GOMI = [
  { day: 0, ja: '燃えるごみ', read: 'もえるごみ', en: "타는 쓰레기", pal: 'red' },
  { day: 2, ja: 'プラスチック', en: 'plastics', pal: 'blue' },
  { day: 3, ja: '燃えるごみ', read: 'もえるごみ', en: "타는 쓰레기", pal: 'red' },
  { day: 4, ja: 'びん・缶', read: 'びん・かん', en: "병과 캔", pal: 'blue' },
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
  title: "家族と晩ご飯を食べる回数", n: 1000, en: "고등학생이 가족과 저녁을 먹는 빈도(학생 1,000명을 대상으로 한 가상의 설문)",
  rows: [['毎日', "매일", 38], ['週に4〜6回', "주 4–6회", 27], ['週に1〜3回', "주 1–3회", 24], ['ほとんどない', "거의 안 함", 11]],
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
  { w: '母', read: 'はは', p: 'は', role: 'topic', en: "어머니(~는)" },
  { w: '毎朝', read: 'まいあさ', p: '', role: 'time', en: "매일 아침" },
  { w: '台所', read: 'だいどころ', p: 'で', role: "행동이 일어나는 곳", en: "부엌에서" },
  { w: 'お弁当', read: 'おべんとう', p: 'を', role: 'object', en: "도시락" },
  { w: '作ります', read: 'つくります', p: null, role: 'verb', en: 'makes' },
];
export const ORDERS = [[0, 1, 2, 3, 4], [1, 3, 0, 2, 4], [2, 0, 1, 3, 4]];
export const PARTICLES = [
  { p: 'は', name: "wa", does: "주제: 문장이 무엇에 관한 것인지", eg: '母は先生です。', en: "어머니는 선생님입니다." },
  { p: 'が', name: "ga", does: "주어, 새로운 정보이거나 좋아함, 원함, 능력 뒤에 올 때", eg: '妹が来ました。', en: "여동생이 왔습니다." },
  { p: 'を', name: 'o', does: "행동의 직접 목적어", eg: 'お弁当を作ります。', en: "(그녀는) 도시락을 만듭니다." },
  { p: 'に', name: "ni", does: "한 지점: 시간, 목적지, 무언가가 있는 곳, 주는 상대", eg: '七時に学校に行きます。', en: "7시에 학교에 갑니다." },
  { p: 'で', name: 'de', does: "행동이 일어나는 곳, 또는 수단", eg: '公園でバスケをします。', en: "우리는 공원에서 농구를 합니다." },
];

// ---------- 2.A.1 wa and ga: the same subject, two questions ----------
export const WAGA = [
  { q: "だれが来ましたか。", qen: "누가 왔어요?", a: ['祖母', 'が', '来ました。'], en: "할머니가 오셨어요.(새로운 정보: 누가)" },
  { q: "おばあさんは？", qen: "할머니는요?", a: ['祖母', 'は', '来ませんでした。'], en: "할머니는 안 오셨어요.(주제, 이미 알려짐)" },
];
export const wagaU = u => ({ k: u < 0.5 ? 0 : 1, v: frac(u * 2) });

// ---------- 2.A.2 family words: my family (humble) and someone else's (honorific): uchi and soto ----------
// x, gen (0 grandparents, 1 parents, 2 children)
export const TREE = [
  { key: 'sofu', mine: '祖父', mr: 'そふ', yours: 'おじいさん', en: 'grandfather', x: -1.4, gen: 0 }, { key: 'sobo', mine: '祖母', mr: 'そぼ', yours: 'おばあさん', en: 'grandmother', x: 1.4, gen: 0 },
  { key: 'chichi', mine: '父', mr: 'ちち', yours: 'お父さん', en: 'father', x: -1.4, gen: 1 }, { key: 'haha', mine: '母', mr: 'はは', yours: 'お母さん', en: 'mother', x: 1.4, gen: 1 },
  { key: 'ani', mine: '兄', mr: 'あに', yours: 'お兄さん', en: "형, 오빠", x: -3.4, gen: 2 }, { key: 'me', mine: '私', mr: 'わたし', yours: '私', en: 'me', x: -1.0, gen: 2 },
  { key: 'imouto', mine: '妹', mr: 'いもうと', yours: '妹さん', en: "여동생", x: 1.2, gen: 2 }, { key: 'otouto', mine: '弟', mr: 'おとうと', yours: '弟さん', en: "남동생", x: 3.4, gen: 2 },
];
export const MORE = [['姉', 'あね', 'お姉さん', "누나, 언니"], ['両親', 'りょうしん', 'ご両親', 'parents'], ['家族', 'かぞく', 'ご家族', 'family'], ['夫', 'おっと', 'ご主人', 'husband'], ['娘', 'むすめ', '娘さん', 'daughter'], ['息子', 'むすこ', '息子さん', 'son']];
export const familyU = u => ({ soto: smooth(0.42, 0.58, u) * (1 - smooth(0.9, 1, u)) });

// ---------- 2.C.1 likes: が marks the thing liked; the thing changes, the particle doesn't ----------
export const SUKI = [
  { words: ['私', 'は', '夏祭り', 'が', '好きです。'], en: "여름 축제를 좋아합니다." },
  { words: ['私', 'は', '花火', 'が', '大好きです。'], en: "불꽃놀이를 아주 좋아합니다." },
];
export const LIKED = 2, GA = 3;
export const sukiU = u => ({ swap: smooth(0.42, 0.52, u), back: smooth(0.9, 1, u) });
export const OPINION = [['〜が好きです', "나는 …을(를) 좋아한다"], ['〜が大好きです', "나는 …을(를) 아주 좋아한다"], ['〜はあまり好きじゃないです', "나는 …을(를) 별로 좋아하지 않는다"], ['AよりBのほうが好きです', "A보다 B를 더 좋아한다"],
  ['〜と思います', "나는 …라고 생각한다"], ['〜と思いません', "나는 …라고 생각하지 않는다"], ['〜からです', "~하기 때문이다"], ['たとえば、〜', "예를 들어 …"]];

// ---------- 2.B.1 circumlocution: describe it with a clause before a noun ----------
export const GAP = { before: '土曜日に', after: 'をします。', missing: 'potluck', fill: ['みんなが', '料理を', '持ってくる', 'パーティー'] };
export const FRAMES = [['〜するものです', "…하는 것이다"], ['〜する人です', "…하는 사람이다"], ['〜するところです', "…하는 곳이다"],
  ['〜みたいなものです', "…와 비슷한 것이다"], ['〜の反対です', "…의 반대다"], ['つまり、〜', "다시 말해, …"]];
export const gapU = u => ({ ask: smooth(0.06, 0.18, u), fill: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 2.B.3 pronunciation: every mora takes one beat, long vowels and small っ included ----------
// a pair of words differing by one mora (at: the extra mora in the longer word)
export const MORA = [
  { a: ['お', 'ば', 'さ', 'ん'], b: ['お', 'ば', 'あ', 'さ', 'ん'], at: 2, en: ['aunt', 'grandmother'], why: "장음 ああ는 두 박자" },
  { a: ['き', 'て'], b: ['き', 'っ', 'て'], at: 1, en: ["오다(て형)", "우표"], why: "작은 っ는 소리 없는 박자, 멈춤" },
  { a: ['びょ', 'う', 'い', 'ん'], b: ['び', 'よ', 'う', 'い', 'ん'], at: 1, en: ['hospital', "미용실"], why: "びょ는 한 박자, び・よ는 두 박자" },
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
  en: ["왜 이 주제를 골랐습니까?", "조사한 자료 중 어느 것이 가장 도움이 되었고, 왜 그렇습니까?", "여러분 공동체의 행사와 비교하면 무엇이 같고 무엇이 다릅니까?", "그 공동체의 사람을 만난다면 무엇을 묻고 싶습니까?"],
  seconds: 40, plays: 2, points: 9, weight: 15,
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, out: smooth(0, 0.2, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- the exam's multiple choice (CED p. 104) ----------
export const EXAM = { sets: 11, per: 5, listening: { sets: 5, n: 25, minutes: 25 }, reading: { sets: 6, n: 30, minutes: 40 },
  listenTypes: ["음성과 도표", "음성 보도", "대화", "지시 안내", "표현"], readTypes: ["기사", "기사와 도표", "서신", "문학 텍스트", "홍보물"] };
export const setsU = u => [0, 1, 2, 3, 4].map(i => smooth(0.08 + 0.14 * i, 0.2 + 0.14 * i, u) * (1 - smooth(0.88, 0.98, u)));
