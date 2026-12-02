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
  { name: "हिमेजी क़िला", ja: '姫路城', read: 'ひめじじょう', year: 1993, lon: 134.69, lat: 34.84, what: "लकड़ी पर सफ़ेद पलस्तर का एक क़िला, जो 1600 के दशक की शुरुआत में पूरा हुआ" },
  { name: "प्राचीन क्योटो के ऐतिहासिक स्मारक", ja: '古都京都', read: 'こときょうと', year: 1994, lon: 135.77, lat: 35.01, what: "794 से राजधानी के मंदिर, तीर्थस्थल और बाग़" },
  { name: "इत्सुकुशिमा शिंतो तीर्थ", ja: '厳島神社', read: 'いつくしまじんじゃ', year: 1996, lon: 132.32, lat: 34.30, what: "समुद्र के ऊपर बना एक तीर्थ, जिसका द्वार पानी में खड़ा है" },
  { name: "प्राचीन नारा के ऐतिहासिक स्मारक", ja: '古都奈良', read: 'ことなら', year: 1998, lon: 135.84, lat: 34.68, what: "700 के दशक की राजधानी: Tōdai-ji और उसकी विशाल बुद्ध प्रतिमा" },
  { name: "निक्को के तीर्थ और मंदिर", ja: '日光', read: 'にっこう', year: 1999, lon: 139.60, lat: 36.76, what: "पहले तोकुगावा शोगुन का नक़्क़ाशीदार और लाख से रँगा तीर्थ" },
];
export const mapU = u => SITES.map((_, i) => smooth(0.05 + 0.14 * i, 0.13 + 0.14 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 3.A.1 the tea ceremony: product, practice, perspective ----------
export const PPP = [
  { key: 'product', name: "उत्पाद", ja: '茶碗', read: 'ちゃわん', eg: "चाय का कटोरा, अक्सर हाथ का बना, सादा और थोड़ा असमान" },
  { key: 'practice', name: "अभ्यास", ja: '茶道', read: 'さどう', eg: "चाय का मार्ग: मेज़बान तयशुदा गतियों में matcha तैयार करता है, अतिथि उसे ग्रहण करता है और कटोरे की सराहना करता है" },
  { key: 'perspective', name: "दृष्टिकोण", ja: '一期一会', read: 'いちごいちえ', eg: "एक समय, एक मुलाक़ात: हर सभा को ऐसे मानें जैसे वह फिर कभी नहीं लौटेगी" },
];
export const teaU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.4, u), c: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.A.2 data points: a survey (hypothetical) ----------
export const SURVEY = {
  title: "高校生がやったことがある伝統文化", n: 500, en: "पारंपरिक कलाएँ जो हाई-स्कूल विद्यार्थियों ने आज़माई हैं (500 विद्यार्थियों का एक काल्पनिक सर्वेक्षण)",
  rows: [['折り紙', 'origami', 85], ['書道', 'calligraphy', 62], ['和太鼓', "taiko ढोल-वादन", 27], ['茶道', "चाय-समारोह", 18], ['生け花', "फूल सजाना", 12]],
};
export const SURVEY_KEY = 3;   // the row the article discusses: under one in five has tried the tea ceremony
export const surveyU = u => SURVEY.rows.map((_, i) => smooth(0.04 + 0.1 * i, 0.16 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.A.2 patterns and trends: a museum's visitors by month (hypothetical) ----------
export const MUSEUM = {
  title: "みどり市美術館の来館者数", en: "Midori City Art Museum के आगंतुक, महीने के अनुसार (काल्पनिक)",
  months: ['4月', '5月', '6月', '7月', '8月', '9月'], en_m: ["अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर"],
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
  parts: [['hook', [0]], ['background', [1, 2]], ['problem', [3]], ['response', [4]], ["एक आवाज़", [5]], ['conclusion', [6]]],
  year: 2014,
};
export const articleU = u => { const n = ARTICLE.parts.length, k = Math.min(Math.floor(u * n), n - 1); return { k, v: u * n - k }; };

// ---------- 1.B.4 a literary text: Matsuo Bashō, 古池や蛙飛びこむ水の音 (1686), public domain; the standard text as
// printed in every anthology (e.g. Aozora Bunko's Bashō collections). Five, seven, five morae (on). ----------
export const HAIKU = {
  text: ["古池や", "蛙飛びこむ", "水の音"],
  kana: [['ふ', 'る', 'い', 'け', 'や'], ['か', 'わ', 'ず', 'と', 'び', 'こ', 'む'], ['み', 'ず', 'の', 'お', 'と']],
  en: ["एक पुराना तालाब", "एक मेंढक कूदता है", "पानी की आवाज़"],
  poet: "Matsuo Bashō", year: 1686, kigo: '蛙', season: 'spring', kireji: 'や',
};
export const haikuU = u => HAIKU.kana.map((_, i) => smooth(0.05 + 0.25 * i, 0.25 + 0.25 * i, u) * (1 - smooth(0.92, 0.99, u)));

// ---------- 1.B.4 how a kanji is built: two parts make one character ----------
export const KANJI = [
  { parts: ['亻', '木'], pn: ['person', 'tree'], k: '休', read: 'やすむ', en: "आराम: एक व्यक्ति जो पेड़ से टिका है" },
  { parts: ['日', '月'], pn: ['sun', 'moon'], k: '明', read: 'あかるい', en: "उजला: सूरज और चाँद साथ" },
  { parts: ['女', '子'], pn: ['woman', 'child'], k: '好', read: 'すき', en: "पसंद, प्रिय: एक स्त्री और एक बच्चा" },
  { parts: ['田', '力'], pn: ["धान का खेत", 'strength'], k: '男', read: 'おとこ', en: "पुरुष: धान के खेत में ताक़त" },
  { parts: ['木', '木'], pn: ['tree', 'tree'], k: '林', read: 'はやし', en: "झुरमुट: दो पेड़ (तीन से 森, यानी जंगल बनता है)" },
];
export const kanjiU = u => ({ join: smooth(0.15, 0.45, u), back: smooth(0.85, 1, u) });

// ---------- 2.C.3 describing a work: い- and な-adjectives, three forms each ----------
export const ADJ = [
  { a: '美しい', kind: 'い', forms: ['美しい絵', '美しくない', '美しかった'], en: 'beautiful' },
  { a: '古い', kind: 'い', forms: ['古い寺', '古くない', '古かった'], en: 'old' },
  { a: 'いい', kind: 'い', forms: ['いい作品', 'よくない', 'よかった'], en: "अच्छा (अनियमित)" },
  { a: '静か', kind: 'な', forms: ['静かな庭', '静かじゃない', '静かだった'], en: 'quiet' },
  { a: 'きれい', kind: 'な', forms: ['きれいな着物', 'きれいじゃない', 'きれいだった'], en: "सुंदर (い पर समाप्त होने के बावजूद な-विशेषण)" },
];
export const ADJ_COLS = ["संज्ञा से पहले", 'not', 'was'];

// ---------- 2.D.2 noun-modifying clauses: the clause goes before the noun ----------
export const CLAUSES = [
  { clause: ['祖母が', '作った'], noun: '着物', en: "वह किमोनो जो मेरी दादी ने बनाया" },
  { clause: ['京都で', '見た'], noun: '庭', en: "वह बाग़ जो मैंने क्योटो में देखा" },
];
export const clauseU = u => ({ k: u < 0.5 ? 0 : 1, move: smooth(0.15, 0.4, frac(u * 2)), back: smooth(0.85, 1, frac(u * 2)) });

// ---------- 2.D.2 cohesive devices: connectors between sentences ----------
export const CONN = [
  { s: 'この寺は古いです。', c: null },
  { s: '庭も美しいです。', c: 'そして', en: "और, भी" },
  { s: '人が多いです。', c: 'でも', en: 'but' },
  { s: '朝早く行きましょう。', c: 'だから', en: "इसलिए, अतः" },
];
export const MORE_CONN = [['それに', "इसके अलावा, और भी"], ['しかし', "फिर भी (लिखित)"], ['たとえば', "उदाहरण के लिए"], ['その結果', "as a result"], ['一方', "on the other hand"], ['つまり', "दूसरे शब्दों में"], ['まず・次に・最後に', "पहले, फिर, अंत में"]];
export const connU = u => CONN.map((_, i) => smooth(0.05 + 0.2 * i, 0.15 + 0.2 * i, u) * (1 - smooth(0.92, 0.99, u)));

// ---------- 2.C.2 research: sources tied to the factors they support ----------
export const RESEARCH = [
  { src: 'an article', ja: '記事', factor: "इतिहास: शिल्प की शुरुआत कैसे हुई" },
  { src: 'a chart', ja: 'グラフ', factor: "आज: हर साल कम शिल्पकार" },
  { src: 'an interview', ja: 'インタビュー', factor: "भविष्य: युवा इसे सीख रहे हैं" },
];
export const researchU = u => ({ ties: RESEARCH.map((_, i) => smooth(0.1 + 0.2 * i, 0.25 + 0.2 * i, u) * (1 - smooth(0.9, 0.98, u))) });

// ---------- the Project Presentation (CED p. 103; project scoring pp. 133–141) ----------
export const PRES = {
  prep: 3, talk: 3, points: 11, weight: 20,
  parts: [
    { name: "भूमिका", ja: 'はじめに', say: "これから、和紙について発表します。" },
    { name: "कारक 1", ja: '一つ目', say: "まず、和紙の歴史について話します。" },
    { name: "कारक 2", ja: '二つ目', say: "次に、職人が減っている理由を説明します。" },
    { name: "कारक 3", ja: '三つ目', say: "三つ目に、若い人の新しい取り組みを紹介します。" },
    { name: "निष्कर्ष", ja: 'まとめ', say: "以上のことから、和紙は日本人の「物を大切にする」考え方を表していると思います。" },
  ],
  rows: [["कार्य-निष्पादन", 2], ["सांस्कृतिक समझ", 2], ["संगठन", 2], ["भाषा-नियंत्रण", 3], ["प्रस्तुति", 2]],
};
export const presU = u => { const n = PRES.parts.length, k = Math.min(Math.floor(u * n), n - 1), v = u * n - k; return { k, out: smooth(0, 0.25, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 2.A.4 register in a presentation: the three minutes, section by section (seconds) ----------
export const CLOCK = [
  { from: 0, to: 20, name: "आरंभ", say: "スミスと申します。これから、和紙について発表いたします。" },
  { from: 20, to: 150, name: "तीन कारक", say: "まず、… 次に、… 最後に、…" },
  { from: 150, to: 170, name: "निष्कर्ष", say: "以上のことから、…と思います。" },
  { from: 170, to: 180, name: "समापन", say: "以上です。ご清聴ありがとうございました。" },
];
export const clockU = u => ({ t: 180 * smooth(0.02, 0.9, u) });

// ---------- 2.B.4 intonation: そうですか, falling and rising ----------
export const TONE = { mora: ['そ', 'う', 'で', 'す', 'か'], fall: "अच्छा, समझ गया। (गिरता: आप ख़बर को ग्रहण करते हैं)", rise: "सच में? ऐसा है क्या? (चढ़ता: आप पूछते हैं)" };
export const toneU = u => ({ k: u < 0.5 ? 0 : 1, v: frac(u * 2) });
