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
  { name: "히메지성", ja: '姫路城', read: 'ひめじじょう', year: 1993, lon: 134.69, lat: 34.84, what: "나무 위에 흰 회반죽을 바른 성, 1600년대 초에 완성" },
  { name: "교토의 고도 유적", ja: '古都京都', read: 'こときょうと', year: 1994, lon: 135.77, lat: 35.01, what: "794년부터 이어진 수도의 사찰, 신사, 정원" },
  { name: "이쓰쿠시마 신사", ja: '厳島神社', read: 'いつくしまじんじゃ', year: 1996, lon: 132.32, lat: 34.30, what: "바다 위에 지은 신사, 물속에 서 있는 도리이" },
  { name: "나라의 고도 유적", ja: '古都奈良', read: 'ことなら', year: 1998, lon: 135.84, lat: 34.68, what: "700년대의 수도: 도다이지와 대불" },
  { name: "닛코의 신사와 사찰", ja: '日光', read: 'にっこう', year: 1999, lon: 139.60, lat: 36.76, what: "첫 도쿠가와 쇼군의 조각과 옻칠로 장식된 신사" },
];
export const mapU = u => SITES.map((_, i) => smooth(0.05 + 0.14 * i, 0.13 + 0.14 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 3.A.1 the tea ceremony: product, practice, perspective ----------
export const PPP = [
  { key: 'product', name: "생성물", ja: '茶碗', read: 'ちゃわん', eg: "찻사발, 흔히 손으로 빚어 소박하고 약간 고르지 않다" },
  { key: 'practice', name: "연습", ja: '茶道', read: 'さどう', eg: "차의 길: 주인이 정해진 동작으로 말차를 내고, 손님이 받아 사발을 감상한다" },
  { key: 'perspective', name: "관점", ja: '一期一会', read: 'いちごいちえ', eg: "한 번뿐인 시간, 한 번뿐인 만남: 모든 모임을 다시는 오지 않을 것처럼 대한다" },
];
export const teaU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.4, u), c: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.A.2 data points: a survey (hypothetical) ----------
export const SURVEY = {
  title: "高校生がやったことがある伝統文化", n: 500, en: "고등학생들이 해 본 전통 예술(500명을 대상으로 한 가상의 설문)",
  rows: [['折り紙', 'origami', 85], ['書道', 'calligraphy', 62], ['和太鼓', "다이코 북 연주", 27], ['茶道', "다도", 18], ['生け花', "꽃꽂이", 12]],
};
export const SURVEY_KEY = 3;   // the row the article discusses: under one in five has tried the tea ceremony
export const surveyU = u => SURVEY.rows.map((_, i) => smooth(0.04 + 0.1 * i, 0.16 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.A.2 patterns and trends: a museum's visitors by month (hypothetical) ----------
export const MUSEUM = {
  title: "みどり市美術館の来館者数", en: "미도리시 미술관의 월별 방문객(가상)",
  months: ['4月', '5月', '6月', '7月', '8月', '9月'], en_m: ["4월", "5월", "6월", "7월", "8월", "9월"],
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
  parts: [['hook', [0]], ['background', [1, 2]], ['problem', [3]], ['response', [4]], ["목소리", [5]], ['conclusion', [6]]],
  year: 2014,
};
export const articleU = u => { const n = ARTICLE.parts.length, k = Math.min(Math.floor(u * n), n - 1); return { k, v: u * n - k }; };

// ---------- 1.B.4 a literary text: Matsuo Bashō, 古池や蛙飛びこむ水の音 (1686), public domain; the standard text as
// printed in every anthology (e.g. Aozora Bunko's Bashō collections). Five, seven, five morae (on). ----------
export const HAIKU = {
  text: ["古池や", "蛙飛びこむ", "水の音"],
  kana: [['ふ', 'る', 'い', 'け', 'や'], ['か', 'わ', 'ず', 'と', 'び', 'こ', 'む'], ['み', 'ず', 'の', 'お', 'と']],
  en: ["오래된 연못", "개구리가 뛰어든다", "물소리"],
  poet: "마쓰오 바쇼", year: 1686, kigo: '蛙', season: 'spring', kireji: 'や',
};
export const haikuU = u => HAIKU.kana.map((_, i) => smooth(0.05 + 0.25 * i, 0.25 + 0.25 * i, u) * (1 - smooth(0.92, 0.99, u)));

// ---------- 1.B.4 how a kanji is built: two parts make one character ----------
export const KANJI = [
  { parts: ['亻', '木'], pn: ['person', 'tree'], k: '休', read: 'やすむ', en: "쉬다: 나무에 기댄 사람" },
  { parts: ['日', '月'], pn: ['sun', 'moon'], k: '明', read: 'あかるい', en: "밝다: 해와 달이 함께" },
  { parts: ['女', '子'], pn: ['woman', 'child'], k: '好', read: 'すき', en: "좋아하다: 여자와 아이" },
  { parts: ['田', '力'], pn: ["논", 'strength'], k: '男', read: 'おとこ', en: "남자: 논에서 쓰는 힘" },
  { parts: ['木', '木'], pn: ['tree', 'tree'], k: '林', read: 'はやし', en: "숲: 나무 두 그루(셋이면 森, 삼림)" },
];
export const kanjiU = u => ({ join: smooth(0.15, 0.45, u), back: smooth(0.85, 1, u) });

// ---------- 2.C.3 describing a work: い- and な-adjectives, three forms each ----------
export const ADJ = [
  { a: '美しい', kind: 'い', forms: ['美しい絵', '美しくない', '美しかった'], en: 'beautiful' },
  { a: '古い', kind: 'い', forms: ['古い寺', '古くない', '古かった'], en: 'old' },
  { a: 'いい', kind: 'い', forms: ['いい作品', 'よくない', 'よかった'], en: "좋다(불규칙)" },
  { a: '静か', kind: 'な', forms: ['静かな庭', '静かじゃない', '静かだった'], en: 'quiet' },
  { a: 'きれい', kind: 'な', forms: ['きれいな着物', 'きれいじゃない', 'きれいだった'], en: "예쁘다(い로 끝나지만 な형용사)" },
];
export const ADJ_COLS = ["명사 앞", 'not', 'was'];

// ---------- 2.D.2 noun-modifying clauses: the clause goes before the noun ----------
export const CLAUSES = [
  { clause: ['祖母が', '作った'], noun: '着物', en: "할머니가 만드신 기모노" },
  { clause: ['京都で', '見た'], noun: '庭', en: "내가 교토에서 본 정원" },
];
export const clauseU = u => ({ k: u < 0.5 ? 0 : 1, move: smooth(0.15, 0.4, frac(u * 2)), back: smooth(0.85, 1, frac(u * 2)) });

// ---------- 2.D.2 cohesive devices: connectors between sentences ----------
export const CONN = [
  { s: 'この寺は古いです。', c: null },
  { s: '庭も美しいです。', c: 'そして', en: "그리고, 또한" },
  { s: '人が多いです。', c: 'でも', en: 'but' },
  { s: '朝早く行きましょう。', c: 'だから', en: "그래서, 따라서" },
];
export const MORE_CONN = [['それに', "게다가, 더욱이"], ['しかし', "그러나(글말)"], ['たとえば', "예를 들면"], ['その結果', "as a result"], ['一方', "on the other hand"], ['つまり', "다시 말해"], ['まず・次に・最後に', "먼저, 다음에, 마지막으로"]];
export const connU = u => CONN.map((_, i) => smooth(0.05 + 0.2 * i, 0.15 + 0.2 * i, u) * (1 - smooth(0.92, 0.99, u)));

// ---------- 2.C.2 research: sources tied to the factors they support ----------
export const RESEARCH = [
  { src: 'an article', ja: '記事', factor: "역사: 공예가 시작된 과정" },
  { src: 'a chart', ja: 'グラフ', factor: "오늘날: 해마다 줄어드는 장인" },
  { src: 'an interview', ja: 'インタビュー', factor: "미래: 이를 배우는 젊은이들" },
];
export const researchU = u => ({ ties: RESEARCH.map((_, i) => smooth(0.1 + 0.2 * i, 0.25 + 0.2 * i, u) * (1 - smooth(0.9, 0.98, u))) });

// ---------- the Project Presentation (CED p. 103; project scoring pp. 133–141) ----------
export const PRES = {
  prep: 3, talk: 3, points: 11, weight: 20,
  parts: [
    { name: "서론", ja: 'はじめに', say: "これから、和紙について発表します。" },
    { name: "요인 1", ja: '一つ目', say: "まず、和紙の歴史について話します。" },
    { name: "요인 2", ja: '二つ目', say: "次に、職人が減っている理由を説明します。" },
    { name: "요인 3", ja: '三つ目', say: "三つ目に、若い人の新しい取り組みを紹介します。" },
    { name: "결론", ja: 'まとめ', say: "以上のことから、和紙は日本人の「物を大切にする」考え方を表していると思います。" },
  ],
  rows: [["과제 수행", 2], ["문화 이해", 2], ["조직", 2], ["언어 통제", 3], ["전달", 2]],
};
export const presU = u => { const n = PRES.parts.length, k = Math.min(Math.floor(u * n), n - 1), v = u * n - k; return { k, out: smooth(0, 0.25, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 2.A.4 register in a presentation: the three minutes, section by section (seconds) ----------
export const CLOCK = [
  { from: 0, to: 20, name: "도입부", say: "スミスと申します。これから、和紙について発表いたします。" },
  { from: 20, to: 150, name: "세 가지 요인", say: "まず、… 次に、… 最後に、…" },
  { from: 150, to: 170, name: "결론", say: "以上のことから、…と思います。" },
  { from: 170, to: 180, name: "맺음말", say: "以上です。ご清聴ありがとうございました。" },
];
export const clockU = u => ({ t: 180 * smooth(0.02, 0.9, u) });

// ---------- 2.B.4 intonation: そうですか, falling and rising ----------
export const TONE = { mora: ['そ', 'う', 'で', 'す', 'か'], fall: "아, 그렇군요.(내림: 소식을 받아들인다)", rise: "정말요? 그래요?(올림: 묻는다)" };
export const toneU = u => ({ k: u < 0.5 ? 0 : 1, v: frac(u * 2) });
