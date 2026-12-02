// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the email, the guidance, the audio scripts) is written
// for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced through
// listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "聽") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "第 4 章", title: "科學與科技", sub: "社會如何建造、連結與準備",
    body: `
      <p class="lede">Unit 4 asks what drives innovation, how technology changes the ways people connect, and what it does to a society.</p>
      <p>The figure draws one answer across the map. On October 1, ${M.OPENED}, the Tokaido Shinkansen opened between ${M.STATIONS.map(s => ja(rb(s.ja, s.read))).filter((_, i) => i === 0 || i === 3).join(' and ')}, ${M.KM} km of new line through ${M.STATIONS.slice(1, 3).map(s => ja(s.ja)).join(' and ')}, nine days before the Tokyo Olympics. It was the world’s first high-speed railway, and the fastest trains now cover it in under two and a half hours.</p>
      <p>Unit 4’s learning objectives are the ones for reading and listening to technical material: the meaning of words from context (a kanji you know inside a word you don’t), and connecting information across sources (a chart and a report). For speaking and writing: culturally relevant expressions, register, explaining with examples and cohesive devices. Its free-response tasks are the Project Presentation and the Project Q&A.</p>
      <p>The CED’s recommended contexts for the unit: innovations and emerging technologies, personal technology and communication, science in everyday life, and the societal impacts of science and technology.</p>`,
    cam: { target: [ST.map + 1, 0, -2], az: 0, el: 60, dist: 46 }, lit: 'line', look: {}, scene: 'map',
    fig: "東京到新大阪",
  },
  {
    kicker: '4.1 · cultural products, practices, perspectives', title: "事前做好準備", sub: "緊急速報與避難演練",
    body: `
      <p class="lede">日本位於四個板塊交會之處，它在地震方面的科技與習慣，清楚呈現了產物與做法如何建立在一種觀點之上。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p><b>產物</b>（藍色）：自 ${M.EEW} 年起，日本氣象廳播送${ja(rb('緊急地震速報', 'きんきゅうじしんそくほう'))}，這是在強烈震動來臨前幾秒鐘，傳到手機、電視和廣播的警報。<b>做法</b>：${ja(rb('防災訓練', 'ぼうさいくんれん'))}，在學校和社區舉行的演練，許多在${ja('9月1日')}（${ja(rb('防災の日', 'ぼうさいのひ'))}，防災日）進行，紀念 ${M.BOUSAI.year} 年的關東大地震。</p>
      <p><b>觀點</b>（紅色）讓兩者都說得通：事前準備，並為彼此負責。只說出警報的簡報，描述的是一項產物；解釋整個社區為什麼一起演練的簡報，則呈現了一種觀點。</p>
      ${one('地震です。机の下に入ってください。', "聽聽看：演練第一句說什麼")}`,
    cam: { target: [ST.ppp, 1.2, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "建立在觀點之上的演練",
  },
  {
    kicker: '4.2 · counters', title: "數東西", sub: "量詞取決於形狀",
    body: `
      <p class="lede">日語用量詞來數東西：數字加上表示事物種類的詞。圖表和技術文章裡滿是量詞。</p>
      <table class="data"><tr><th>量詞</th><th>用於</th><th>1 · 2 · 3 · 4 · 5</th></tr>${M.COUNTERS.map(c => row([ja(rb(c.c, c.read)), c.for, ja(c.reads.join('・'))])).join('')}</table>
      <p>圖中每一列逐一加入各自的東西，並跟著唸出讀音；讀音有變化的會變紅。變化跟著發音走，而不是量詞的意義：1、6、8 和 10 常常在<i>h</i>、<i>k</i>、<i>s</i>、<i>t</i>前縮成小的${ja('っ')}（${ja('いっぽん')}、${ja('いっこ')}），而 3 之後的<i>h</i>常常濁化（${ja('さんぼん')}）。</p>
      <ul>
        <li>${ja('パソコンが三台あります。')} 有三台電腦。</li>
        <li>${ja('チケットを二枚ください。')} 請給我兩張票。</li>
        <li>沒有專用量詞時，使用固有數詞系列${ja('ひとつ、ふたつ、みっつ、よっつ、いつつ')}（到十為止），幾乎什麼都能用。</li>
      </ul>
      <p>順序是名詞、助詞、數字加量詞、動詞：${ja('ペンを二本買いました')}，而不是把「兩支筆」放在前面。</p>`,
    cam: { target: [ST.count, 0.6, 0], az: 0, el: 50, dist: 30 }, lit: 'c0', look: {}, scene: 'count',
    fig: "被數的東西，一個量詞接一個量詞",
  },
  {
    kicker: '4.3 · numbers in charts', title: "大數字", sub: "四位一組：万與億",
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
    kicker: '4.4 · words in context', title: "你認識的漢字，放在你不認識的詞裡", sub: "從複合詞的各部分推出意義",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. In Japanese the best cue is often inside the word.</p>
      <p>Most technical words are compounds of two kanji, and each kanji keeps its meaning. Know ${ja(rb(M.DEN.k, M.DEN.read))} (${M.DEN.en}), and a whole family of words opens. The figure lights them one at a time:</p>
      <table class="data">${M.COMPOUNDS.map(c => row([ja(rb(c.w, c.read)), `電 + ${ja(c.part)}（${c.pen}）`, c.en])).join('')}</table>
      <p>The meaning of a compound is a guess you check against the sentence. ${ja('電池')} is “electricity pond”: a store of electricity, a battery. In ${ja('スマホの電池がなくなった')}, a phone’s battery running out is the only reading that fits.</p>
      <p>The exam asks exactly this. The CED’s sample set ends: ‘In paragraph 3, what does the kanji 寮 mean?’ (dormitory). Use the kanji’s parts, the kana around it and the sentence’s situation; you rarely need the dictionary meaning.</p>`,
    cam: { target: [ST.kanji, 0.6, 0.6], az: 0, el: 56, dist: 22 }, lit: 'den', look: {}, scene: 'kanji',
    fig: "一個漢字，四個詞",
  },
  {
    kicker: '4.5 · connecting sources', title: "音訊與圖表", sub: "一份使用手機時間的調查，和針對它的報導",
    body: `
      <p class="lede">Connect information within or across sources. In an Audio and Chart set the last questions ask what the two sources say together.</p>
      <p>The chart, a hypothetical survey of ${M.SURVEY.n.toLocaleString('en-US')} high-school students:</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${say(M.REPORT, "聽這則報導", 'report')}
      <p>Connect them. The report’s ${ja('二時間以上')} (two hours or more) is the sum of the last three rows, ${M.OVER2}%: ${ja('七割を超える')}, over seven in ten. Its ${ja('五人に一人近く')} (close to one in five) is the red bar, ${M.SURVEY.rows[M.CHART_KEY][2]}%. What only the audio gives: the expert’s worry about sleep, and the student who studies on her phone but puts it outside her room at eleven.</p>
      <p>Words for ranges: ${ja('未満')} (under, not including), ${ja('以上')} (or more), ${ja('以下')} (or less), ${ja('〜を対象にした')} (aimed at, taken among).</p>`,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "報導談到的那根長條",
  },
  {
    kicker: '4.6 · instructional guidance', title: "照著指示做", sub: "一台售票機，一步一步來",
    body: `
      <p class="lede">聆聽部分的操作說明會依序給出步驟；題目會問某一個步驟、順序或條件。</p>
      <p>車站的交通 IC 卡儲值指引（為 Atlas 撰寫）：</p>
      ${say(M.GUIDE, "聽聽看這段指引", 'announcement')}
      <table class="data">${M.STEPS.map((s, i) => row([`${i + 1}`, ja(s.ja), s.en])).join('')}</table>
      <p>要聽的是排列步驟順序的詞：${ja('まず')}（首先）、${ja('次に')}（接著）、${ja('それから')}（然後）、${ja('最後に')}（最後）。請求句型${ja('〜てください')}標示每件要做的事，${ja('〜ないでください')}則標示唯一不要做的事（${ja('忘れないでください')}，別忘了拿卡）。</p>
      <p>結尾多補一項資訊是常考的題目：${ja('一万円札も使えます')}，也接受一萬日圓鈔票。${ja('も')}（也）就是帶出這項資訊的詞。</p>`,
    cam: { target: [ST.steps, 1, 0], az: -10, el: 40, dist: 22 }, lit: 'guide', look: {}, scene: 'steps',
    fig: "五個步驟，依序排列",
  },
  {
    kicker: '4.7 · the potential form', title: "它讓你能做什麼", sub: "能夠：〜える、〜られる、できる",
    body: `
      <p class="lede">科技是用它讓什麼成為可能來描述的，日語有一種動詞形式就是為此而設：可能形。</p>
      <table class="data"><tr><th>類別</th><th>變化方式</th></tr>${Object.entries(M.GROUP).map(([k, v]) => row([k === 'irr' ? 'irregular' : `${k}-verbs`, ja(v)])).join('')}</table>
      <p>圖板把每個動詞（藍色）一個一個變成它的可能形（紅色）：</p>
      <table class="data">${M.POT.map(p => row([ja(p.v), ja(p.p), p.en])).join('')}</table>
      <ul>
        <li>你能做的事通常用${ja('が')}：${ja('このアプリで日本語の新聞が読めます')}。用這個應用程式，你可以讀日本的報紙。</li>
        <li>可能形本身是一段動詞：${ja('読めない')}（不能讀）、${ja('読めました')}（當時能讀）。</li>
        <li>口語中，${ja('見られる')}常縮成${ja('見れる')}；考試時請寫完整的形式。</li>
      </ul>`,
    cam: { target: [ST.pot, 0, 0.4], az: 0, el: 56, dist: 26 }, lit: 'board', look: {}, scene: 'pot',
    fig: "每個動詞以及它能做什麼",
  },
  {
    kicker: '4.8 · giving advice', title: "你最好……", sub: "〜たほうがいい 與 〜ないほうがいい",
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
    fig: "ほうがいい 之前，該做與不該做",
  },
  {
    kicker: '4.9 · cohesive devices', title: "連接句子", sub: "まず、それに、しかし、だから",
    body: `
      <p class="lede">Use a variety of cohesive devices. The organization rows of every free-response rubric look for them.</p>
      <p>In the figure five sentences of a short talk lie as bars, and a connector (red) drops in front of each of the last four:</p>
      <table class="data">${M.CONNECT.map(c => row([ja(c.c), c.en, c.does])).join('')}</table>
      <p>${ja('まず、スマホは便利です。それに、勉強にも使えます。しかし、使いすぎると、よく眠れません。だから、夜は使わないほうがいいと思います。')}</p>
      <p>Other devices count too: ${ja('たとえば')} (for example), ${ja('一方')} (on the other hand), ${ja('つまり')} (in short), ${ja('その結果')} (as a result), and the conjunctions inside a sentence, ${ja('〜が')} (but), ${ja('〜ので')} (because). The rubric’s top score asks for ‘a variety’: the same ${ja('そして')} five times earns one point, not two.</p>`,
    cam: { target: [ST.connect + 1, 0.6, 0], az: 0, el: 58, dist: 26 }, lit: 'connectors', look: {}, scene: 'connect',
    fig: "句子之間的連接詞",
  },
  {
    kicker: '4.10 · culturally relevant expressions', title: "日式外來語", sub: "縮略、組合與日本製造",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. In technology most of them are loanwords that Japanese has made its own.</p>
      <p>Long loanwords are clipped, often to four kana: the figure keeps the red pieces and drops the rest. ${M.LOAN.map(l => `${ja(l.parts.join(''))} → ${ja(l.to)} (${l.from})`).join('; ')}.</p>
      <table class="data">${M.MORELOAN.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>Some are made in Japan from English parts and mean nothing in English (${ja('コンセント')}), so say them in Japanese, not as English. In a presentation the natural word is the clipped one: ${ja('パソコン')}, not ${ja('パーソナルコンピューター')}; ${ja('スマホ')} in speech, ${ja('スマートフォン')} in a formal article.</p>`,
    cam: { target: [ST.loan, 0.6, 0], az: 0, el: 46, dist: 26 }, lit: 'l0', look: {}, scene: 'loan',
    fig: "長詞，縮略",
  },
  {
    kicker: '4.11 · correspondence', title: "朋友寄來的電子郵件", sub: "隨意書寫中，上下文裡的漢字",
    body: `
      <p class="lede">Correspondence on the reading part can be casual, between friends, and a question will ask what a word means in it.</p>
      <p>An email written for Atlas (the people are hypothetical). ${ja(`件名：${M.MAIL.subject}`)}</p>
      ${passage(M.MAIL.lines)}
      <p>Line ${M.MAIL.target + 1} (red): ${ja(M.MAIL.word)} sits after ${ja('競技で')} (in the event) and before an exclamation mark, and the next line says the hard work paid off. So it is a result, and a good one: ${M.MAIL.en} (${ja(rb(M.MAIL.word, M.MAIL.read))}). Line ${M.MAIL.other + 1} (blue): ${ja(M.MAIL.word2)} is where they worked every evening; ${ja('部')} is the club of ${ja('部活')}, ${ja('室')} a room: ${M.MAIL.en2}.</p>
      <p>Notice the register: plain forms and ${ja('よ')}, ${ja('ね')}, ${ja('な')} at the ends of sentences. That is how friends write; a question on tone or relationship can turn on it.</p>`,
    cam: { target: [ST.mail, 2.4, 0], az: -6, el: 8, dist: 20 }, lit: 'mail', look: {}, scene: 'mail',
    fig: "兩個詞，從上下文讀出意思",
  },
  {
    kicker: '4.12 · the Project Presentation', title: "專題簡報", sub: "三項因素，以及它們底下的觀點",
    body: `
      <p class="lede">考試當天，你要報告自己研究的課程專題：用你的個人化專題參考資料準備 ${M.PRES.prep} 分鐘，然後錄音 ${M.PRES.talk} 分鐘。占考試的 ${M.PRES.weight}%（${M.PRES.points} 分）。</p>
      <p>CED 要求你說明「至少三項因素，並附上相關細節」，並呈現「文化觀點與文化產物／做法之間的關係」。能兼顧兩者的架構，圖中一個部分一個部分滑出：</p>
      <table class="data">${M.PRES.parts.map(p => row([ja(p.ja), p.en])).join('')}</table>
      <p>邊說邊引用出處：${ja('〜によると')}（根據……）、${ja('資料1によると、…')}。全程使用${ja('です・ます')}；這是對聽眾的演講。評分標準的各列，以分數表示：</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => row([r, `${n}`])).join('')}</table>`,
    cam: { target: [ST.pres + 0.6, 1, 0], az: -10, el: 40, dist: 24 }, lit: 'parts', look: {}, scene: 'pres',
    fig: "引言、三項因素、結論",
  },
  {
    kicker: '4.13 · delivery', title: "六分鐘", sub: "如何運用準備時間與講話時間",
    body: `
      <p class="lede">The task runs on a clock: the figure fills ${M.PRES.prep} minutes of preparation (blue), then ${M.PRES.talk} of talking (red).</p>
      <ul>
        <li><b>Preparing:</b> number your three factors on the reference, with one example and one source for each; write the opening sentence out.</li>
        <li><b>Talking:</b> about a minute for the introduction and the first factor, a minute for the other two, the last half minute for the perspective. Running short costs task-execution points; running out of time costs the conclusion.</li>
        <li><b>Delivery</b>: an even pace and natural intonation. Pausing between parts is fine; filling gaps with ${ja('えーと')} once or twice is natural, every sentence is not.</li>
      </ul>
      <p>Then the Project Q&A follows: four questions, 40 seconds each. Chapter 1 has a practice set.</p>
      ${one('私の発表のテーマは、日本の防災です。三つの点からお話しします。', "聽聽看：一段開場")}`,
    cam: { target: [ST.clock, 0.6, 0.4], az: 0, el: 34, dist: 24 }, lit: 'talk', look: {}, scene: 'clock',
    fig: "三分鐘準備，三分鐘講話",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "本州中部，從東京到大阪：東海道新幹線行經的走廊。", facts: () => [['opened', `${M.OPENED}年 10 月 1 日`]] },
  line: { text: "東海道新幹線，世界上第一條高速鐵路。", facts: s => [['line', `${M.KM} km`], ['drawn', `${Math.round(100 * M.mapU(M.U(s, 'map')).grow)}%`]] },
  stations: { text: "它的四個車站。", facts: () => M.STATIONS.map(s => [s.name, s.ja]) },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.ja}）。`, facts: () => [['here', p.eg]] }])),
  ...Object.fromEntries(M.COUNTERS.map((c, i) => [`c${i}`, { text: `${c.c} (${c.read}): ${c.for}.`, facts: s => { const n = M.countU(M.U(s, 'count')).n; return [['counted', n ? c.reads[n - 1] : "尚無"]]; } }])),
  number: { text: "123,456,789，依日語的讀法，從右邊起每四位為一組。", facts: () => [["日語", M.jaNum(123456789)]] },
  breaks: { text: "万（一萬）與億（一億）：每四位一個分段。", facts: () => [['10,000', '一万'], ['100,000,000', '一億']] },
  den: { text: `${M.DEN.k}（${M.DEN.read}）：${M.DEN.en}。在它開頭的每個詞裡，它都保有這個意思。`, facts: () => [['words', M.COMPOUNDS.map(c => c.w).join(' · ')]] },
  ...Object.fromEntries(M.COMPOUNDS.map((c, i) => [`k${i}`, { text: `${c.w} (${c.read}): ${c.en}.`, facts: () => [['parts', `電 + ${c.part}（${c.pen}）`]] }])),
  chart: { text: `${M.SURVEY.n.toLocaleString('en-US')}名學生的調查（虛構）：每日使用智慧型手機的時間。`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "報導特別點出的那一列：接近每五名學生就有一人每天用手機四小時以上。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`], ["2 小時以上", `${M.OVER2}%`]] },
  radio: { text: "聽力資料：一位記者和一位學生，為 Atlas 撰寫。", facts: () => [['lines', `${M.REPORT.length}`]] },
  guide: { text: "儲值交通 IC 卡：五個步驟，依序排列。", facts: s => { const k = M.stepsU(M.U(s, 'steps')).findIndex(v => v > 0.5); return [['step', k < 0 ? "步驟之間" : `${k + 1}: ${M.STEPS[k].en}`]]; } },
  board: { text: "可能形：五段動詞把 u 變成 e 再加る；一段動詞加られる；する和来る是不規則動詞。", facts: s => { const v = M.POT[M.turn(s, 'pot', M.POT.length).k]; return [[v.v, v.p]]; } },
  ...Object.fromEntries(M.ADVICE.map((a, i) => [`ad${i}`, { text: `${a.words.join('')}: ${a.en}`, facts: () => [['form', a.form]] }])),
  sentences: { text: "一段五個句子的短講，依長度畫成長條。", facts: () => [['sentences', `${M.SENTS.length}`]] },
  connectors: { text: "連接句子的連接詞：每一個說明下一句與上一句的關係。", facts: () => M.CONNECT.map(c => [c.c, c.en]) },
  ...Object.fromEntries(M.LOAN.map((l, i) => [`l${i}`, { text: `${l.to}，縮略自${l.parts.join('')}（${l.from}）。`, facts: () => [['kept', l.keep.map(k => l.parts[k]).join(' + ')]] }])),
  mail: { text: "朋友之間的電子郵件，為 Atlas 撰寫：隨意的簡體形式。", facts: () => [[M.MAIL.word, M.MAIL.en], [M.MAIL.word2, M.MAIL.en2]] },
  parts: { text: "分五個部分的簡報：一個引言、三項因素、一個點出觀點的結論。", facts: s => { const k = M.presU(M.U(s, 'pres')).findIndex(v => v > 0.5); return [['part', k < 0 ? '—' : M.PRES.parts[k].ja]]; } },
  clock: { text: "這項任務的六分鐘。", facts: s => [['minute', M.clockU(M.U(s, 'clock')).toFixed(1)]] },
  prep: { text: "準備：三分鐘，使用你的個人化專題參考資料。", facts: () => [['minutes', `${M.PRES.prep}`]] },
  talk: { text: "簡報：三分鐘，錄音。", facts: () => [['minutes', `${M.PRES.talk}`], ['points', `${M.PRES.points}`]] },
};
