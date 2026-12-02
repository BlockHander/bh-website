// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the email, the guidance, the audio scripts) is written
// for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced through
// listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "聞く") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "第4章", title: "科学と技術", sub: "社会はどう築き、つながり、備えるか",
    body: `
      <p class="lede">Unit 4 asks what drives innovation, how technology changes the ways people connect, and what it does to a society.</p>
      <p>The figure draws one answer across the map. On October 1, ${M.OPENED}, the Tokaido Shinkansen opened between ${M.STATIONS.map(s => ja(rb(s.ja, s.read))).filter((_, i) => i === 0 || i === 3).join(' and ')}, ${M.KM} km of new line through ${M.STATIONS.slice(1, 3).map(s => ja(s.ja)).join(' and ')}, nine days before the Tokyo Olympics. It was the world’s first high-speed railway, and the fastest trains now cover it in under two and a half hours.</p>
      <p>Unit 4’s learning objectives are the ones for reading and listening to technical material: the meaning of words from context (a kanji you know inside a word you don’t), and connecting information across sources (a chart and a report). For speaking and writing: culturally relevant expressions, register, explaining with examples and cohesive devices. Its free-response tasks are the Project Presentation and the Project Q&A.</p>
      <p>The CED’s recommended contexts for the unit: innovations and emerging technologies, personal technology and communication, science in everyday life, and the societal impacts of science and technology.</p>`,
    cam: { target: [ST.map + 1, 0, -2], az: 0, el: 60, dist: 46 }, lit: 'line', look: {}, scene: 'map',
    fig: "東京から新大阪まで",
  },
  {
    kicker: '4.1 · cultural products, practices, perspectives', title: "起きる前に備える", sub: "早期警報と訓練",
    body: `
      <p class="lede">日本は4つのプレートが出合う場所にあり、地震をめぐる技術と習慣は、産物と習慣が視点の上に立つことをはっきり示す例です。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p><b>産物</b>(青):${M.EEW}年から、気象庁は${ja(rb('緊急地震速報', 'きんきゅうじしんそくほう'))}を発表しています。強い揺れの数秒前に、携帯電話、テレビ、ラジオに届く警報です。<b>習慣</b>:${ja(rb('防災訓練', 'ぼうさいくんれん'))}、学校や地域での訓練で、多くは${M.BOUSAI.year}年の関東大震災の記念日である${ja('9月1日')}、${ja(rb('防災の日', 'ぼうさいのひ'))}(防災の日)に行われます。</p>
      <p><b>視点</b>(赤)が、この2つを意味あるものにしています。事前に備えること、そして互いに責任を持つこと。警報の名前を挙げる発表は産物を説明したことになり、地域ぐるみでなぜ一緒に訓練するのかを説明する発表は、視点を示したことになります。</p>
      ${one('地震です。机の下に入ってください。', "聞いてみよう:訓練が最初に言うこと")}`,
    cam: { target: [ST.ppp, 1.2, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "視点の上に立つ訓練",
  },
  {
    kicker: '4.2 · counters', title: "ものを数える", sub: "助数詞は形で決まる",
    body: `
      <p class="lede">日本語は助数詞で数えます。数字と、ものの種類を表す語の組み合わせです。グラフや技術的な文章にはたくさん出てきます。</p>
      <table class="data"><tr><th>助数詞</th><th>対象</th><th>1 · 2 · 3 · 4 · 5</th></tr>${M.COUNTERS.map(c => row([ja(rb(c.c, c.read)), c.for, ja(c.reads.join('・'))])).join('')}</table>
      <p>図では、各行がものを一つずつ加え、それに合わせて読みが変わります。音が変わる読みは赤になります。変化は助数詞の意味ではなく音に従います。1、6、8、10は、<i>h</i>、<i>k</i>、<i>s</i>、<i>t</i>の前で小さい${ja('っ')}に縮まりやすく(${ja('いっぽん')}、${ja('いっこ')})、3の後では<i>h</i>が濁ることが多いです(${ja('さんぼん')})。</p>
      <ul>
        <li>${ja('パソコンが三台あります。')}コンピューターが3台あります。</li>
        <li>${ja('チケットを二枚ください。')}切符を2枚ください。</li>
        <li>特別な助数詞がないときは、ほとんど何にでも使える和語の数え方${ja('ひとつ、ふたつ、みっつ、よっつ、いつつ')}(十まで)を使います。</li>
      </ul>
      <p>語順は、名詞、助詞、数+助数詞、動詞です:${ja('ペンを二本買いました')}。「2本のペン」のように前には置きません。</p>`,
    cam: { target: [ST.count, 0.6, 0], az: 0, el: 50, dist: 30 }, lit: 'c0', look: {}, scene: 'count',
    fig: "助数詞ごとに数えるもの",
  },
  {
    kicker: '4.3 · numbers in charts', title: "大きな数", sub: "4桁ずつ区切る:万と億",
    body: `
      <p class="lede">Identify data points, patterns and trends. In Japanese the first trap is the size of the number.</p>
      <p>English groups digits in threes (thousand, million); Japanese in fours: ${ja(rb('万', 'まん'))} is ten thousand and ${ja(rb('億', 'おく'))} is a hundred million. The figure splits 123,456,789 at the Japanese breaks (red): ${ja(M.jaNum(123456789))}, said ${ja("いちおく にせんさんびゃくよんじゅうごまん ろくせんななひゃくはちじゅうきゅう")}.</p>
      <table class="data">${M.BIG.map(b => row([b.n.toLocaleString('en-US'), ja(rb(b.ja, b.read))])).join('')}</table>
      <p>So a million is ${ja('百万')} (a hundred ten-thousands), and Japan’s population, about ${M.POP.toLocaleString('en-US')}, is ${ja(M.jaNum(M.POP) + '人')}, said ${ja('一億二千四百万人')}.</p>
      <p>Two habits for charts: count the zeros in fours from the right before reading a large number aloud, and watch the unit in the chart’s heading, ${ja('（万人）')} or ${ja('（億円）')}, which multiplies every number below it.</p>`,
    cam: { target: [ST.num, 0.6, 0.4], az: 0, el: 40, dist: 26 }, lit: 'breaks', look: {}, scene: 'num',
    fig: "123,456,789 = 1億2345万6789",
  },
  {
    kicker: '4.4 · words in context', title: "知っている漢字が、知らない語の中に", sub: "複合語の部分から意味をつかむ",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. In Japanese the best cue is often inside the word.</p>
      <p>Most technical words are compounds of two kanji, and each kanji keeps its meaning. Know ${ja(rb(M.DEN.k, M.DEN.read))} (${M.DEN.en}), and a whole family of words opens. The figure lights them one at a time:</p>
      <table class="data">${M.COMPOUNDS.map(c => row([ja(rb(c.w, c.read)), `電 + ${ja(c.part)}(${c.pen})`, c.en])).join('')}</table>
      <p>The meaning of a compound is a guess you check against the sentence. ${ja('電池')} is “electricity pond”: a store of electricity, a battery. In ${ja('スマホの電池がなくなった')}, a phone’s battery running out is the only reading that fits.</p>
      <p>The exam asks exactly this. The CED’s sample set ends: ‘In paragraph 3, what does the kanji 寮 mean?’ (dormitory). Use the kanji’s parts, the kana around it and the sentence’s situation; you rarely need the dictionary meaning.</p>`,
    cam: { target: [ST.kanji, 0.6, 0.6], az: 0, el: 56, dist: 22 }, lit: 'den', look: {}, scene: 'kanji',
    fig: "1つの漢字、4つの語",
  },
  {
    kicker: '4.5 · connecting sources', title: "音声と図表", sub: "スマホの使用時間の調査と、それについての報告",
    body: `
      <p class="lede">Connect information within or across sources. In an Audio and Chart set the last questions ask what the two sources say together.</p>
      <p>The chart, a hypothetical survey of ${M.SURVEY.n.toLocaleString('en-US')} high-school students:</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${say(M.REPORT, "レポートを聞く", 'report')}
      <p>Connect them. The report’s ${ja('二時間以上')} (two hours or more) is the sum of the last three rows, ${M.OVER2}%: ${ja('七割を超える')}, over seven in ten. Its ${ja('五人に一人近く')} (close to one in five) is the red bar, ${M.SURVEY.rows[M.CHART_KEY][2]}%. What only the audio gives: the expert’s worry about sleep, and the student who studies on her phone but puts it outside her room at eleven.</p>
      <p>Words for ranges: ${ja('未満')} (under, not including), ${ja('以上')} (or more), ${ja('以下')} (or less), ${ja('〜を対象にした')} (aimed at, taken among).</p>`,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "レポートが語る棒",
  },
  {
    kicker: '4.6 · instructional guidance', title: "指示に従う", sub: "券売機を、手順ごとに",
    body: `
      <p class="lede">リスニングの「指示」は、手順を順に伝えます。設問は、1つの手順、順番、または条件を問います。</p>
      <p>交通系ICカードのチャージについての駅の案内(Atlas用に作成):</p>
      ${say(M.GUIDE, "案内を聞く", 'announcement')}
      <table class="data">${M.STEPS.map((s, i) => row([`${i + 1}`, ja(s.ja), s.en])).join('')}</table>
      <p>手順を並べる言葉は、聞き取るべきところです:${ja('まず')}(最初に)、${ja('次に')}(次に)、${ja('それから')}(それから)、${ja('最後に')}(最後に)。依頼の形${ja('〜てください')}は、すべきことを示し、${ja('〜ないでください')}はしてはいけないことを示します(${ja('忘れないでください')}、カードを忘れないで)。</p>
      <p>最後に添えられる補足は、よく出る設問です:${ja('一万円札も使えます')}、1万円札も使えます。それを運ぶ言葉が${ja('も')}(も)です。</p>`,
    cam: { target: [ST.steps, 1, 0], az: -10, el: 40, dist: 22 }, lit: 'guide', look: {}, scene: 'steps',
    fig: "順番に並んだ5つの手順",
  },
  {
    kicker: '4.7 · the potential form', title: "できること", sub: "できる:〜える、〜られる、できる",
    body: `
      <p class="lede">技術は、それが何を可能にするかで説明され、日本語にはそのための動詞の形、可能形があります。</p>
      <table class="data"><tr><th>グループ</th><th>作り方</th></tr>${Object.entries(M.GROUP).map(([k, v]) => row([k === 'irr' ? 'irregular' : `${k}-verbs`, ja(v)])).join('')}</table>
      <p>この表は、動詞(青)を1つずつ可能形(赤)に変えます:</p>
      <table class="data">${M.POT.map(p => row([ja(p.v), ja(p.p), p.en])).join('')}</table>
      <ul>
        <li>できることには、ふつう${ja('が')}がつきます:${ja('このアプリで日本語の新聞が読めます')}。このアプリで、日本の新聞が読めます。</li>
        <li>可能形自身が一段動詞です:${ja('読めない')}(読めない)、${ja('読めました')}(読めた)。</li>
        <li>話し言葉では、${ja('見られる')}がよく${ja('見れる')}に縮まります。試験では完全な形で書きましょう。</li>
      </ul>`,
    cam: { target: [ST.pot, 0, 0.4], az: 0, el: 56, dist: 26 }, lit: 'board', look: {}, scene: 'pot',
    fig: "それぞれの動詞と、できること",
  },
  {
    kicker: '4.8 · giving advice', title: "〜したほうがいい", sub: "〜たほうがいい と 〜ないほうがいい",
    body: `
      <p class="lede">Use examples to provide advice or information. The everyday pattern for advice is ${ja('ほうがいい')}, “it is the better side.”</p>
      <table class="data">${M.ADVICE.map(a => row([ja(a.words.join('')), a.en, a.form])).join('')}</table>
      <p>In the figure the form before ${ja('ほうがいい')} (blue) lights red. The trap is the tense: advice to do something takes the past ${ja('た')} form, though it is about the future (${ja('寝たほうがいい')}); advice not to takes the plain negative (${ja('見ないほうがいい')}).</p>
      <ul>
        <li>Soften it with ${ja('〜と思います')} or ${ja('〜ですよ')}: ${ja('早く寝たほうがいいと思いますよ')}.</li>
        <li>Give the example the objective asks for: ${ja('たとえば、私は夜十時からスマホを使わないようにしています。')}</li>
        <li>Stronger: ${ja('〜てはいけません')} (must not); suggestion: ${ja('〜たらどうですか')} (why not …?).</li>
      </ul>`,
    cam: { target: [ST.advice, 0.6, 0], az: 0, el: 46, dist: 30 }, lit: 'ad0', look: {}, scene: 'advice',
    fig: "ほうがいいの前の、する形としない形",
  },
  {
    kicker: '4.9 · cohesive devices', title: "文をつなぐ", sub: "まず、それに、しかし、だから",
    body: `
      <p class="lede">Use a variety of cohesive devices. The organization rows of every free-response rubric look for them.</p>
      <p>In the figure five sentences of a short talk lie as bars, and a connector (red) drops in front of each of the last four:</p>
      <table class="data">${M.CONNECT.map(c => row([ja(c.c), c.en, c.does])).join('')}</table>
      <p>${ja('まず、スマホは便利です。それに、勉強にも使えます。しかし、使いすぎると、よく眠れません。だから、夜は使わないほうがいいと思います。')}</p>
      <p>Other devices count too: ${ja('たとえば')} (for example), ${ja('一方')} (on the other hand), ${ja('つまり')} (in short), ${ja('その結果')} (as a result), and the conjunctions inside a sentence, ${ja('〜が')} (but), ${ja('〜ので')} (because). The rubric’s top score asks for ‘a variety’: the same ${ja('そして')} five times earns one point, not two.</p>`,
    cam: { target: [ST.connect + 1, 0.6, 0], az: 0, el: 58, dist: 26 }, lit: 'connectors', look: {}, scene: 'connect',
    fig: "文と文をつなぐ表現",
  },
  {
    kicker: '4.10 · culturally relevant expressions', title: "日本式の外来語", sub: "縮めて、組み合わせて、日本で作った言葉",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. In technology most of them are loanwords that Japanese has made its own.</p>
      <p>Long loanwords are clipped, often to four kana: the figure keeps the red pieces and drops the rest. ${M.LOAN.map(l => `${ja(l.parts.join(''))} → ${ja(l.to)} (${l.from})`).join('; ')}.</p>
      <table class="data">${M.MORELOAN.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>Some are made in Japan from English parts and mean nothing in English (${ja('コンセント')}), so say them in Japanese, not as English. In a presentation the natural word is the clipped one: ${ja('パソコン')}, not ${ja('パーソナルコンピューター')}; ${ja('スマホ')} in speech, ${ja('スマートフォン')} in a formal article.</p>`,
    cam: { target: [ST.loan, 0.6, 0], az: 0, el: 46, dist: 26 }, lit: 'l0', look: {}, scene: 'loan',
    fig: "長い語を縮める",
  },
  {
    kicker: '4.11 · correspondence', title: "友達からのメール", sub: "くだけた文章の中の漢字",
    body: `
      <p class="lede">Correspondence on the reading part can be casual, between friends, and a question will ask what a word means in it.</p>
      <p>An email written for Atlas (the people are hypothetical). ${ja(`件名：${M.MAIL.subject}`)}</p>
      ${passage(M.MAIL.lines)}
      <p>Line ${M.MAIL.target + 1} (red): ${ja(M.MAIL.word)} sits after ${ja('競技で')} (in the event) and before an exclamation mark, and the next line says the hard work paid off. So it is a result, and a good one: ${M.MAIL.en} (${ja(rb(M.MAIL.word, M.MAIL.read))}). Line ${M.MAIL.other + 1} (blue): ${ja(M.MAIL.word2)} is where they worked every evening; ${ja('部')} is the club of ${ja('部活')}, ${ja('室')} a room: ${M.MAIL.en2}.</p>
      <p>Notice the register: plain forms and ${ja('よ')}, ${ja('ね')}, ${ja('な')} at the ends of sentences. That is how friends write; a question on tone or relationship can turn on it.</p>`,
    cam: { target: [ST.mail, 2.4, 0], az: -6, el: 8, dist: 20 }, lit: 'mail', look: {}, scene: 'mail',
    fig: "文脈から読み取る2つの語",
  },
  {
    kicker: '4.12 · the Project Presentation', title: "プロジェクト・プレゼンテーション", sub: "3つの要因と、その下にある視点",
    body: `
      <p class="lede">試験当日は、自分が調べたコースのプロジェクトを発表します。個人用プロジェクト資料を使って${M.PRES.prep}分準備し、そのあと${M.PRES.talk}分間録音します。試験の${M.PRES.weight}%(${M.PRES.points}点)です。</p>
      <p>CEDは、「関連する詳細を添えて少なくとも3つの要因」を説明し、「文化的視点と文化的産物・習慣の関係」を示すことを求めます。その両方を満たす型を、図は部分ごとにスライドして見せます:</p>
      <table class="data">${M.PRES.parts.map(p => row([ja(p.ja), p.en])).join('')}</table>
      <p>話しながら出典を示しましょう:${ja('〜によると')}(〜によると)、${ja('資料1によると、…')}。全体を通して${ja('です・ます')}を使います。聴衆に向けた発表だからです。採点の観点を点数で表すと:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => row([r, `${n}`])).join('')}</table>`,
    cam: { target: [ST.pres + 0.6, 1, 0], az: -10, el: 40, dist: 24 }, lit: 'parts', look: {}, scene: 'pres',
    fig: "導入、3つの要因、結論",
  },
  {
    kicker: '4.13 · delivery', title: "6分間", sub: "準備と発表の時間の使い方",
    body: `
      <p class="lede">The task runs on a clock: the figure fills ${M.PRES.prep} minutes of preparation (blue), then ${M.PRES.talk} of talking (red).</p>
      <ul>
        <li><b>Preparing:</b> number your three factors on the reference, with one example and one source for each; write the opening sentence out.</li>
        <li><b>Talking:</b> about a minute for the introduction and the first factor, a minute for the other two, the last half minute for the perspective. Running short costs task-execution points; running out of time costs the conclusion.</li>
        <li><b>Delivery</b>: an even pace and natural intonation. Pausing between parts is fine; filling gaps with ${ja('えーと')} once or twice is natural, every sentence is not.</li>
      </ul>
      <p>Then the Project Q&A follows: four questions, 40 seconds each. Chapter 1 has a practice set.</p>
      ${one('私の発表のテーマは、日本の防災です。三つの点からお話しします。', "聞いてみよう：始め方")}`,
    cam: { target: [ST.clock, 0.6, 0.4], az: 0, el: 34, dist: 24 }, lit: 'talk', look: {}, scene: 'clock',
    fig: "準備に3分、発表に3分",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "東京から大阪までの本州中部。東海道新幹線が走る回廊です。", facts: () => [['opened', `10月1日、${M.OPENED}年`]] },
  line: { text: "東海道新幹線、世界初の高速鉄道。", facts: s => [['line', `${M.KM} km`], ['drawn', `${Math.round(100 * M.mapU(M.U(s, 'map')).grow)}%`]] },
  stations: { text: "その4つの駅。", facts: () => M.STATIONS.map(s => [s.name, s.ja]) },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.ja}）。`, facts: () => [['here', p.eg]] }])),
  ...Object.fromEntries(M.COUNTERS.map((c, i) => [`c${i}`, { text: `${c.c} (${c.read}): ${c.for}.`, facts: s => { const n = M.countU(M.U(s, 'count')).n; return [['counted', n ? c.reads[n - 1] : "まだなし"]]; } }])),
  number: { text: "123,456,789を、日本語の読み方どおり、右から4桁ずつ区切ったもの。", facts: () => [["日本語", M.jaNum(123456789)]] },
  breaks: { text: "万(一万)と億(一億):4桁ごとの区切り。", facts: () => [['10,000', '一万'], ['100,000,000', '一億']] },
  den: { text: `${M.DEN.k}(${M.DEN.read}):${M.DEN.en}。この漢字で始まるどの語の中でも、この意味を保ちます。`, facts: () => [['words', M.COMPOUNDS.map(c => c.w).join(' · ')]] },
  ...Object.fromEntries(M.COMPOUNDS.map((c, i) => [`k${i}`, { text: `${c.w} (${c.read}): ${c.en}.`, facts: () => [['parts', `電 + ${c.part}(${c.pen})`]] }])),
  chart: { text: `生徒${M.SURVEY.n.toLocaleString('en-US')}人の調査(架空):スマートフォンの1日の使用時間。`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "報告が取り上げる行:5人に1人近い生徒が、1日4時間以上スマホを使っています。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`], ["2時間以上", `${M.OVER2}%`]] },
  radio: { text: "音声資料：記者と生徒、Atlas 用に作成。", facts: () => [['lines', `${M.REPORT.length}`]] },
  guide: { text: "交通系ICカードのチャージ:5つの手順を順に。", facts: s => { const k = M.stepsU(M.U(s, 'steps')).findIndex(v => v > 0.5); return [['step', k < 0 ? "手順の間" : `${k + 1}: ${M.STEPS[k].en}`]]; } },
  board: { text: "可能形:五段動詞はuをeにして「る」をつけ、一段動詞は「られる」をつけ、する と 来る は不規則です。", facts: s => { const v = M.POT[M.turn(s, 'pot', M.POT.length).k]; return [[v.v, v.p]]; } },
  ...Object.fromEntries(M.ADVICE.map((a, i) => [`ad${i}`, { text: `${a.words.join('')}: ${a.en}`, facts: () => [['form', a.form]] }])),
  sentences: { text: "5つの文の短い発表を、長さに応じた棒で描いたもの。", facts: () => [['sentences', `${M.SENTS.length}`]] },
  connectors: { text: "文をつなぐ接続表現:それぞれが、次の文が前の文とどう関係するかを示します。", facts: () => M.CONNECT.map(c => [c.c, c.en]) },
  ...Object.fromEntries(M.LOAN.map((l, i) => [`l${i}`, { text: `${l.to}、${l.parts.join('')}から縮めたもの(${l.from})。`, facts: () => [['kept', l.keep.map(k => l.parts[k]).join(' + ')]] }])),
  mail: { text: "友達どうしのメール(Atlas用に作成):くだけた普通形。", facts: () => [[M.MAIL.word, M.MAIL.en], [M.MAIL.word2, M.MAIL.en2]] },
  parts: { text: "5つの部分からなる発表:導入、3つの要因、視点を示す結論。", facts: s => { const k = M.presU(M.U(s, 'pres')).findIndex(v => v > 0.5); return [['part', k < 0 ? '—' : M.PRES.parts[k].ja]]; } },
  clock: { text: "この課題の6分間。", facts: s => [['minute', M.clockU(M.U(s, 'clock')).toFixed(1)]] },
  prep: { text: "準備:3分、個人用プロジェクト資料を使う。", facts: () => [['minutes', `${M.PRES.prep}`]] },
  talk: { text: "発表:3分、録音される。", facts: () => [['minutes', `${M.PRES.talk}`], ['points', `${M.PRES.points}`]] },
};
