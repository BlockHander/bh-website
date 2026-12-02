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
  { ja: '部活', read: 'ぶかつ', en: "동아리 활동", t0: 16, t1: 18.5, pal: 'red' },
  { ja: '塾', read: 'じゅく', en: "학원", t0: 19.5, t1: 21.5, pal: 'blue' },
];
export const dayU = u => DAY.from + (DAY.to - DAY.from) * smooth(0.03, 0.9, u);
export const hm = h => `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;

// ---------- 3.A.1 school lunch (給食): students serve it and clean up themselves ----------
export const PPP = [
  { key: 'product', name: "생성물", ja: '産物', eg: "給食, 급식: 밥, 국, 주요리, 우유를 학급 전체가 똑같이 먹습니다" },
  { key: 'practice', name: "연습", ja: '習慣', eg: "급식 당번(給食当番) 학생들이 흰 가운을 입고 반 친구들에게 배식하며, 점심 뒤에는 모두 교실을 청소합니다(掃除)" },
  { key: 'perspective', name: "관점", ja: '考え方', eg: "학교는 교과뿐 아니라 집단에 대한 책임도 가르친다" },
];
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.4, u), c: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.C.3 inference: how sure is the speaker? (ordered from less to more sure; the heights show order only) ----------
export const SURE = [
  { ja: 'かもしれない', en: 'might', eg: '明日は雨が降るかもしれません。', h: 0.6 },
  { ja: 'そうだ', en: "~인 것 같다(보이는 것으로 보아)", eg: '雨が降りそうです。', h: 1.0 },
  { ja: 'でしょう', en: 'probably', eg: '明日は雨が降るでしょう。', h: 1.4 },
  { ja: 'はずだ', en: "~일 것이다, ~하기로 되어 있다", eg: '天気予報によると、雨が降るはずです。', h: 1.8 },
];
export const CONVO = [
  ['A', 'あれ、ゆうと君、今日は部活に来なかったね。'],
  ['B', 'うん、昨日からずっとせきが出ていて…。熱はないんだけど。'],
  ['A', 'そう。じゃあ、明日の試合は無理かもしれないね。'],
  ['B', 'いや、出るよ。キャプテンだし、みんなに迷惑をかけたくないから。'],
];

// ---------- 1.C.2 article and chart: what students do after school (hypothetical survey) ----------
export const SURVEY = {
  title: "部活動に入っている高校生", n: 3000, en: "학교 동아리에 속한 고등학생(3,000명을 대상으로 한 가상의 조사)",
  rows: [['運動部', "운동 동아리", 52], ['文化部', "예술 또는 문화 동아리", 27], ['入っていない', "동아리 없음", 21]],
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
  { s: '私は友だちに本をあげました。', v: 'あげる', from: 0, to: 1, en: "나는 친구에게 책을 주었습니다.", rule: "바깥으로, 나에게서 멀어지는 주기" },
  { s: '友だちが私に本をくれました。', v: 'くれる', from: 1, to: 0, en: "친구가 나에게 책을 주었습니다.", rule: "나를(또는 우리 쪽을) 향해 안쪽으로 주기" },
  { s: '私は友だちに本をもらいました。', v: 'もらう', from: 1, to: 0, en: "나는 친구에게서 책을 받았습니다.", rule: "받기: 받는 사람이 주어" },
];

// ---------- 2.A.1 〜ている: an action going on, or the state a change left ----------
export const TEIRU = [
  { s: '今、テレビを見ています。', en: "나는 지금 TV를 보고 있습니다.", kind: 'an action in progress', t0: -0.5, t1: 0.5, ev: null },
  { s: '兄は結婚しています。', en: "우리 형(오빠)은 결혼한 상태입니다.", kind: 'a state left by a change (he married, and still is)', t0: -0.7, t1: 0.9, ev: -0.7 },
];
export const teiruU = u => ({ k: u < 0.5 ? 0 : 1, v: smooth(0.1, 0.6, frac(u * 2)) * (1 - smooth(0.88, 1, frac(u * 2))) });

// ---------- 2.A.3 set phrases through a day (culturally relevant expressions) ----------
export const PHRASES = [
  { ja: 'いってきます', en: "다녀오겠습니다(집을 나서며 하는 말)", reply: 'いってらっしゃい', t: 7.5 },
  { ja: 'いただきます', en: "식사 전에 하는 말", reply: '', t: 12.5 },
  { ja: 'おつかれさまでした', en: "수고했다는 인사(동아리나 일이 끝난 뒤)", reply: 'おつかれさま', t: 18.5 },
  { ja: 'ただいま', en: "다녀왔습니다", reply: 'おかえりなさい', t: 19 },
  { ja: 'ごちそうさまでした', en: "식사 후에 하는 말", reply: '', t: 20 },
];

// ---------- 3.A.2 comparing school life (Japan; many US schools) ----------
export const COMPARE = [
  { a: '4月に始まる', ae: "학년이 4월에 시작한다", b: "학년이 8월이나 9월에 시작한다" },
  { a: '生徒が掃除する', ae: "학생들이 학교를 청소한다", b: "관리 직원이 청소한다" },
  { a: '制服がある', ae: "대부분의 고등학교에 교복이 있다", b: "교복이 있는 공립학교는 소수이다" },
  { a: '部活は一年中', ae: "동아리가 1년 내내 모인다", b: "많은 운동부가 시즌별로 운영된다" },
  { a: '入学試験', ae: "고등학교는 입학시험으로 학생을 뽑는다", b: "공립 고등학교는 사는 곳에 따라 학생을 받는다" },
];
export const compareU = u => COMPARE.map((_, i) => smooth(0.06 + 0.16 * i, 0.16 + 0.16 * i, u) * (1 - smooth(0.92, 0.99, u)));

// ---------- 2.A.3 aizuchi: the listener's short replies that keep a conversation going ----------
export const AIZUCHI = [['はい', "네, 듣고 있어요"], ['ええ', "네(더 부드럽게)"], ['そうですね', "맞아요, 어디 보자"], ['なるほど', "그렇군요"], ['へえ', "아, 정말요?(놀람)"]];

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
    { en: "한 소녀가 일어나 시계를 보고 늦었다는 것을 안다.", ja: 'ある朝、はなさんが起きると、もう八時でした。', c: 'ある朝' },
    { en: "그녀는 입에 토스트를 문 채 역으로 달려간다.", ja: 'それから、パンを食べながら駅まで走りました。', c: 'それから' },
    { en: "그녀가 도착하자마자 열차 문이 닫힌다.", ja: 'すると、目の前で電車のドアが閉まってしまいました。', c: 'すると' },
    { en: "아버지가 차를 몰고 와서 그녀를 학교에 데려다 준다.", ja: '最後に、お父さんが車で学校まで送ってくれました。', c: '最後に' },
  ],
  points: 8, rows: [["서사 전개", 3], ["조직", 2], ["언어 통제", 3]],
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
  { ja: 'あいさつ', en: "인사: 감사를 전하고, 자신에 대해 한 줄", eg: 'メール、ありがとうございます。こちらも毎日暑いです。' },
  { ja: '一つ目の答え', en: "첫 번째 질문에 세부 내용과 함께 답하기", eg: 'アメリカの高校生は、週末にアルバイトやスポーツをする人が多いです。' },
  { ja: '二つ目の答え', en: "두 번째 질문에 이유와 함께 답하기", eg: '私は週末のほうが好きです。家族と料理をする時間があるからです。' },
  { ja: '結び', en: 'closing', eg: 'あおいさんの学校のボランティアについても、教えてください。では、また。' },
];
export const emailU = u => REPLY.map((_, k) => { const a = 0.04 + k * 0.22; return smooth(a, a + 0.06, u) * (1 - smooth(a + 0.18, a + 0.22, u)); });
export const WRITE = { minutes: 30, story: 15, email: 15, points: 8, weight: 7.5 };
export const writeU = u => smooth(0.04, 0.92, u) * WRITE.minutes;
