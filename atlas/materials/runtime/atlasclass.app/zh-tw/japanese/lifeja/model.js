// Contemporary life (AP Japanese CED Unit 5, effective Fall 2026): everything the pages quote and the figure draws. The
// CED's skills, learning objectives and task types are its own; the student's day, the survey, the article, the ad, the
// conversation and the emails are written for Atlas and hypothetical, and the pages say so. Each scene reads one clock
// (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { day: 18, ppp: 15, sure: 20, chart: 16, give: 18, teiru: 16, phrases: 20, compare: 20, aizuchi: 16, promo: 16, story: 20, email: 20, write: 16 };
export const STILL = { day: 15, ppp: 11, sure: 17, chart: 12, give: 2, teiru: 4, phrases: 6, compare: 17, aizuchi: 11, promo: 9, story: 17, email: 9, write: 13 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'ja-JP';
// a turn's in-and-out: up from 0 to 1 early in the turn, back to 0 at its end
export const pulse = u => smooth(0.05, 0.2, u) * (1 - smooth(0.85, 1, u));

// ---------- the opener: one high-school student's weekday (hypothetical, a common pattern) ----------
// hours on a 24-hour clock
export const DAY = { from: 6, to: 23 };
export const BLOCKS = [
  { ja: '学校', read: 'がっこう', en: 'school', t0: 8.5, t1: 15.5, pal: 'blue' },
  { ja: '部活', read: 'ぶかつ', en: "社團活動", t0: 16, t1: 18.5, pal: 'red' },
  { ja: '塾', read: 'じゅく', en: "補習班", t0: 19.5, t1: 21.5, pal: 'blue' },
];
export const dayU = u => DAY.from + (DAY.to - DAY.from) * smooth(0.03, 0.9, u);
export const hm = h => `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;

// ---------- 3.A.1 school lunch (給食): students serve it and clean up themselves ----------
export const PPP = [
  { key: 'product', name: "產物", ja: '産物', eg: "給食，學校午餐：米飯、湯、一道主菜和牛奶，全班都一樣" },
  { key: 'practice', name: "練習", ja: '習慣', eg: "值日的學生（給食当番）穿上白色工作服為同學盛餐；午餐後大家一起打掃教室（掃除）" },
  { key: 'perspective', name: "觀點", ja: '考え方', eg: "學校教的是對群體負責，而不只是學科" },
];
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.4, u), c: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.C.3 inference: how sure is the speaker? (ordered from less to more sure; the heights show order only) ----------
export const SURE = [
  { ja: 'かもしれない', en: 'might', eg: '明日は雨が降るかもしれません。', h: 0.6 },
  { ja: 'そうだ', en: "看起來像（根據所見）", eg: '雨が降りそうです。', h: 1.0 },
  { ja: 'でしょう', en: 'probably', eg: '明日は雨が降るでしょう。', h: 1.4 },
  { ja: 'はずだ', en: "應該、預期會", eg: '天気予報によると、雨が降るはずです。', h: 1.8 },
];
export const CONVO = [
  ['A', 'あれ、ゆうと君、今日は部活に来なかったね。'],
  ['B', 'うん、昨日からずっとせきが出ていて…。熱はないんだけど。'],
  ['A', 'そう。じゃあ、明日の試合は無理かもしれないね。'],
  ['B', 'いや、出るよ。キャプテンだし、みんなに迷惑をかけたくないから。'],
];

// ---------- 1.C.2 article and chart: what students do after school (hypothetical survey) ----------
export const SURVEY = {
  title: "部活動に入っている高校生", n: 3000, en: "學校社團裡的高中生（虛構的 3,000 人調查）",
  rows: [['運動部', "運動社團", 52], ['文化部', "藝術或文化社團", 27], ['入っていない', "沒有社團", 21]],
};
export const ARTICLE = [
  '高校生三千人への調査で、約八割が部活動に入っていることがわかった。',
  '運動部が最も多く、半分を超えた。',
  '一方、部活動に入っていない生徒も、五人に一人ほどいる。',
  'その多くは、アルバイトや塾を理由に挙げている。',
  '最近は、週に二日以上休みを取る部活動も増えてきた。',
];
export const chartU = u => SURVEY.rows.map((_, i) => smooth(0.04 + 0.12 * i, 0.16 + 0.12 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const CHART_KEY = 2;
export const IN = SURVEY.rows[0][2] + SURVEY.rows[1][2];

// ---------- 2.A.1 giving and receiving: あげる, くれる, もらう (the direction is fixed by who is "in") ----------
// from → to: 0 me, 1 a friend; who the subject is
export const GIVE = [
  { s: '私は友だちに本をあげました。', v: 'あげる', from: 0, to: 1, en: "我給了朋友一本書。", rule: "向外給，離開我" },
  { s: '友だちが私に本をくれました。', v: 'くれる', from: 1, to: 0, en: "朋友給了我一本書。", rule: "朝內給予，給我（或我的群體）" },
  { s: '私は友だちに本をもらいました。', v: 'もらう', from: 1, to: 0, en: "我從朋友那裡收到一本書。", rule: "接受：接受者是主語" },
];

// ---------- 2.A.1 〜ている: an action going on, or the state a change left ----------
export const TEIRU = [
  { s: '今、テレビを見ています。', en: "我現在在看電視。", kind: 'an action in progress', t0: -0.5, t1: 0.5, ev: null },
  { s: '兄は結婚しています。', en: "我哥哥已婚。", kind: 'a state left by a change (he married, and still is)', t0: -0.7, t1: 0.9, ev: -0.7 },
];
export const teiruU = u => ({ k: u < 0.5 ? 0 : 1, v: smooth(0.1, 0.6, frac(u * 2)) * (1 - smooth(0.88, 1, frac(u * 2))) });

// ---------- 2.A.3 set phrases through a day (culturally relevant expressions) ----------
export const PHRASES = [
  { ja: 'いってきます', en: "我出門了（離家時說）", reply: 'いってらっしゃい', t: 7.5 },
  { ja: 'いただきます', en: "用餐前說", reply: '', t: 12.5 },
  { ja: 'おつかれさまでした', en: "辛苦了（社團活動或工作之後）", reply: 'おつかれさま', t: 18.5 },
  { ja: 'ただいま', en: "我回來了", reply: 'おかえりなさい', t: 19 },
  { ja: 'ごちそうさまでした', en: "用餐後說", reply: '', t: 20 },
];

// ---------- 3.A.2 comparing school life (Japan; many US schools) ----------
export const COMPARE = [
  { a: '4月に始まる', ae: "學年從 4 月開始", b: "學年從 8 月或 9 月開始" },
  { a: '生徒が掃除する', ae: "學生自己打掃學校", b: "由工友打掃" },
  { a: '制服がある', ae: "大多數高中有制服", b: "少數公立學校有制服" },
  { a: '部活は一年中', ae: "社團一年大部分時間都有活動", b: "許多運動按季節進行" },
  { a: '入学試験', ae: "高中以入學考試錄取", b: "公立高中依居住地區錄取" },
];
export const compareU = u => COMPARE.map((_, i) => smooth(0.06 + 0.16 * i, 0.16 + 0.16 * i, u) * (1 - smooth(0.92, 0.99, u)));

// ---------- 2.A.3 aizuchi: the listener's short replies that keep a conversation going ----------
export const AIZUCHI = [['はい', "嗯，我在聽"], ['ええ', "是（比較委婉）"], ['そうですね', "沒錯；我想想"], ['なるほど', "原來如此"], ['へえ', "咦，真的嗎（驚訝）"]];

// ---------- 1.C.2 promotional material: a ryokan's ad (written for Atlas; hypothetical) ----------
export const AD = [
  "山の宿　みどり荘",
  '露天風呂から、四季の山がご覧いただけます。',
  '夕食は、地元の野菜と川魚の和食です。',
  '平日のご宿泊は、一泊二食付きで一万二千円。',
  '駅から無料の送迎バスがあります（要予約）。',
  'ペットとごいっしょのお客様は、ご遠慮ください。',
];
export const adU = u => ({ a: smooth(0.06, 0.2, u), b: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });
export const AD_PRICE = 12000;

// ---------- the Story Narration (CED p. 103): four pictures, a beginning, a middle and an end ----------
export const STORY = {
  panels: [
    { en: "一個女孩醒來，看到時鐘：她遲到了。", ja: 'ある朝、はなさんが起きると、もう八時でした。', c: 'ある朝' },
    { en: "她嘴裡咬著吐司，跑向車站。", ja: 'それから、パンを食べながら駅まで走りました。', c: 'それから' },
    { en: "她一到，電車的門就關上了。", ja: 'すると、目の前で電車のドアが閉まってしまいました。', c: 'すると' },
    { en: "她爸爸開車過來，載她去學校。", ja: '最後に、お父さんが車で学校まで送ってくれました。', c: '最後に' },
  ],
  points: 8, rows: [["敘事發展", 3], ["組織", 2], ["語言掌控", 3]],
};
export const storyU = u => STORY.panels.map((_, i) => smooth(0.05 + 0.2 * i, 0.15 + 0.2 * i, u) * (1 - smooth(0.92, 0.99, u)));

// ---------- the Email Response: an email with two questions, and the reply's four parts ----------
export const MAIL = {
  from: '森あおい', subject: '週末の過ごし方',
  lines: [
    'お元気ですか。日本は毎日暑いです。',
    '私の学校では、最近、週末にボランティアをする人が増えています。',
    'エマさんの国の高校生は、週末にどんなことをしますか。',
    'エマさんは、週末と平日と、どちらのほうが好きですか。どうしてですか。',
    'お返事、楽しみにしています。',
  ],
  asks: [2, 3],
};
export const REPLY = [
  { ja: 'あいさつ', en: "問候：謝謝對方，用一行介紹自己", eg: 'メール、ありがとうございます。こちらも毎日暑いです。' },
  { ja: '一つ目の答え', en: "回答第一個問題，附上細節", eg: 'アメリカの高校生は、週末にアルバイトやスポーツをする人が多いです。' },
  { ja: '二つ目の答え', en: "回答第二個問題，附上理由", eg: '私は週末のほうが好きです。家族と料理をする時間があるからです。' },
  { ja: '結び', en: 'closing', eg: 'あおいさんの学校のボランティアについても、教えてください。では、また。' },
];
export const emailU = u => REPLY.map((_, k) => { const a = 0.04 + k * 0.22; return smooth(a, a + 0.06, u) * (1 - smooth(a + 0.18, a + 0.22, u)); });
export const WRITE = { minutes: 30, story: 15, email: 15, points: 8, weight: 7.5 };
export const writeU = u => smooth(0.04, 0.92, u) * WRITE.minutes;
