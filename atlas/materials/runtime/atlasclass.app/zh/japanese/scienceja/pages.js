// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the email, the guidance, the audio scripts) is written
// for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced through
// listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "听") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "第 4 章", title: "科学与技术", sub: "社会如何建设、联系与防备",
    body: `
      <p class="lede">Unit 4 asks what drives innovation, how technology changes the ways people connect, and what it does to a society.</p>
      <p>The figure draws one answer across the map. On October 1, ${M.OPENED}, the Tokaido Shinkansen opened between ${M.STATIONS.map(s => ja(rb(s.ja, s.read))).filter((_, i) => i === 0 || i === 3).join(' and ')}, ${M.KM} km of new line through ${M.STATIONS.slice(1, 3).map(s => ja(s.ja)).join(' and ')}, nine days before the Tokyo Olympics. It was the world’s first high-speed railway, and the fastest trains now cover it in under two and a half hours.</p>
      <p>Unit 4’s learning objectives are the ones for reading and listening to technical material: the meaning of words from context (a kanji you know inside a word you don’t), and connecting information across sources (a chart and a report). For speaking and writing: culturally relevant expressions, register, explaining with examples and cohesive devices. Its free-response tasks are the Project Presentation and the Project Q&A.</p>
      <p>The CED’s recommended contexts for the unit: innovations and emerging technologies, personal technology and communication, science in everyday life, and the societal impacts of science and technology.</p>`,
    cam: { target: [ST.map + 1, 0, -2], az: 0, el: 60, dist: 46 }, lit: 'line', look: {}, scene: 'map',
    fig: "从东京到新大阪",
  },
  {
    kicker: '4.1 · cultural products, practices, perspectives', title: "在事情发生前做好准备", sub: "紧急预警与防灾演习",
    body: `
      <p class="lede">日本位于4个构造板块的交汇处,它在地震方面的技术与习惯,清楚地说明产物和实践是建立在观点之上的。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p><b>产物</b>(蓝色):自${M.EEW}年起,日本气象厅发布${ja(rb('緊急地震速報', 'きんきゅうじしんそくほう'))},这种警报会在强烈震动到来前几秒传到手机、电视和广播。<b>实践</b>:${ja(rb('防災訓練', 'ぼうさいくんれん'))},即学校和社区的演习,许多在${ja('9月1日')}、${ja(rb('防災の日', 'ぼうさいのひ'))}(防灾日)举行,这一天是${M.BOUSAI.year}年关东大地震的纪念日。</p>
      <p><b>观点</b>(红色)是让两者都说得通的东西:提前准备,并为彼此负责。只提到警报的演讲,描述的是一个产物;解释为什么整个社区要一起演练的演讲,展示的才是一个观点。</p>
      ${one('地震です。机の下に入ってください。', "听:演习的第一句话")}`,
    cam: { target: [ST.ppp, 1.2, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "建立在观点之上的演习",
  },
  {
    kicker: '4.2 · counters', title: "数东西", sub: "量词取决于形状",
    body: `
      <p class="lede">日语用量词计数:数字加上一个表示事物种类的词。图表和技术文章里到处都是量词。</p>
      <table class="data"><tr><th>量词</th><th>用于</th><th>1 · 2 · 3 · 4 · 5</th></tr>${M.COUNTERS.map(c => row([ja(rb(c.c, c.read)), c.for, ja(c.reads.join('・'))])).join('')}</table>
      <p>图中每一行逐个加上它的东西,并跟着读出读音;读音发生变化的部分变红。变化遵循的是语音,而不是量词的意思:1、6、8和10在<i>h</i>、<i>k</i>、<i>s</i>和<i>t</i>前往往缩短为小${ja('っ')}(${ja('いっぽん')}、${ja('いっこ')}),而在3之后<i>h</i>常常变成浊音(${ja('さんぼん')})。</p>
      <ul>
        <li>${ja('パソコンが三台あります。')}有3台电脑。</li>
        <li>${ja('チケットを二枚ください。')}请给我2张票。</li>
        <li>没有专门的量词时,用固有数词系列${ja('ひとつ、ふたつ、みっつ、よっつ、いつつ')}(最多到10),它几乎什么都能数。</li>
      </ul>
      <p>顺序是名词、助词、数词+量词、动词:${ja('ペンを二本買いました')},而不是把“2支笔”放在前面。</p>`,
    cam: { target: [ST.count, 0.6, 0], az: 0, el: 50, dist: 30 }, lit: 'c0', look: {}, scene: 'count',
    fig: "按量词逐类计数的东西",
  },
  {
    kicker: '4.3 · numbers in charts', title: "大数字", sub: "每4位一组:万和億",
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
    kicker: '4.4 · words in context', title: "一个你认识的汉字,出现在你不认识的词里", sub: "从复合词的各部分推断词义",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. In Japanese the best cue is often inside the word.</p>
      <p>Most technical words are compounds of two kanji, and each kanji keeps its meaning. Know ${ja(rb(M.DEN.k, M.DEN.read))} (${M.DEN.en}), and a whole family of words opens. The figure lights them one at a time:</p>
      <table class="data">${M.COMPOUNDS.map(c => row([ja(rb(c.w, c.read)), `电 + ${ja(c.part)}(${c.pen})`, c.en])).join('')}</table>
      <p>The meaning of a compound is a guess you check against the sentence. ${ja('電池')} is “electricity pond”: a store of electricity, a battery. In ${ja('スマホの電池がなくなった')}, a phone’s battery running out is the only reading that fits.</p>
      <p>The exam asks exactly this. The CED’s sample set ends: ‘In paragraph 3, what does the kanji 寮 mean?’ (dormitory). Use the kanji’s parts, the kana around it and the sentence’s situation; you rarely need the dictionary meaning.</p>`,
    cam: { target: [ST.kanji, 0.6, 0.6], az: 0, el: 56, dist: 22 }, lit: 'den', look: {}, scene: 'kanji',
    fig: "1个汉字,4个词",
  },
  {
    kicker: '4.5 · connecting sources', title: "音频与图表", sub: "一项关于手机使用时间的调查,以及对它的报道",
    body: `
      <p class="lede">Connect information within or across sources. In an Audio and Chart set the last questions ask what the two sources say together.</p>
      <p>The chart, a hypothetical survey of ${M.SURVEY.n.toLocaleString('en-US')} high-school students:</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${say(M.REPORT, "听报道", 'report')}
      <p>Connect them. The report’s ${ja('二時間以上')} (two hours or more) is the sum of the last three rows, ${M.OVER2}%: ${ja('七割を超える')}, over seven in ten. Its ${ja('五人に一人近く')} (close to one in five) is the red bar, ${M.SURVEY.rows[M.CHART_KEY][2]}%. What only the audio gives: the expert’s worry about sleep, and the student who studies on her phone but puts it outside her room at eleven.</p>
      <p>Words for ranges: ${ja('未満')} (under, not including), ${ja('以上')} (or more), ${ja('以下')} (or less), ${ja('〜を対象にした')} (aimed at, taken among).</p>`,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "报道谈到的那根柱子",
  },
  {
    kicker: '4.6 · instructional guidance', title: "听懂并照着做", sub: "一台售票机,一步一步来",
    body: `
      <p class="lede">听力部分的“指导说明”按顺序给出步骤;题目会问某一步、顺序,或某个条件。</p>
      <p>车站关于给交通IC卡充值的指引(为Atlas而写):</p>
      ${say(M.GUIDE, "听指引", 'announcement')}
      <table class="data">${M.STEPS.map((s, i) => row([`${i + 1}`, ja(s.ja), s.en])).join('')}</table>
      <p>听的时候要抓住排列步骤的词:${ja('まず')}(首先)、${ja('次に')}(接着)、${ja('それから')}(然后)、${ja('最後に')}(最后)。请求句式${ja('〜てください')}标出每件该做的事,${ja('〜ないでください')}标出唯一不该做的事(${ja('忘れないでください')},别忘了卡)。</p>
      <p>结尾多出的一条信息是常考的问题:${ja('一万円札も使えます')},也接受1万日元的纸币。携带这条信息的词是${ja('も')}(也)。</p>`,
    cam: { target: [ST.steps, 1, 0], az: -10, el: 40, dist: 22 }, lit: 'guide', look: {}, scene: 'steps',
    fig: "按顺序的5个步骤",
  },
  {
    kicker: '4.7 · the potential form', title: "它让你能做什么", sub: "能够:〜える、〜られる、できる",
    body: `
      <p class="lede">技术是用它使什么成为可能来描述的,日语有一种动词形式专门表达这个:可能形。</p>
      <table class="data"><tr><th>类别</th><th>方法</th></tr>${Object.entries(M.GROUP).map(([k, v]) => row([k === 'irr' ? 'irregular' : `${k}-verbs`, ja(v)])).join('')}</table>
      <p>变位板把每个动词(蓝色)逐个变成它的可能形(红色):</p>
      <table class="data">${M.POT.map(p => row([ja(p.v), ja(p.p), p.en])).join('')}</table>
      <ul>
        <li>你能做的事通常带${ja('が')}:${ja('このアプリで日本語の新聞が読めます')}。用这个应用,你可以读日语报纸。</li>
        <li>可能形本身是一段动词:${ja('読めない')}(读不了)、${ja('読めました')}(当时能读)。</li>
        <li>口语中,${ja('見られる')}常缩短为${ja('見れる')};考试时要写完整形式。</li>
      </ul>`,
    cam: { target: [ST.pot, 0, 0.4], az: 0, el: 56, dist: 26 }, lit: 'board', look: {}, scene: 'pot',
    fig: "每个动词及其能做的事",
  },
  {
    kicker: '4.8 · giving advice', title: "你最好……", sub: "〜たほうがいい和〜ないほうがいい",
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
    fig: "ほうがいい前面,该做与不该做",
  },
  {
    kicker: '4.9 · cohesive devices', title: "连接句子", sub: "まず、それに、しかし、だから",
    body: `
      <p class="lede">Use a variety of cohesive devices. The organization rows of every free-response rubric look for them.</p>
      <p>In the figure five sentences of a short talk lie as bars, and a connector (red) drops in front of each of the last four:</p>
      <table class="data">${M.CONNECT.map(c => row([ja(c.c), c.en, c.does])).join('')}</table>
      <p>${ja('まず、スマホは便利です。それに、勉強にも使えます。しかし、使いすぎると、よく眠れません。だから、夜は使わないほうがいいと思います。')}</p>
      <p>Other devices count too: ${ja('たとえば')} (for example), ${ja('一方')} (on the other hand), ${ja('つまり')} (in short), ${ja('その結果')} (as a result), and the conjunctions inside a sentence, ${ja('〜が')} (but), ${ja('〜ので')} (because). The rubric’s top score asks for ‘a variety’: the same ${ja('そして')} five times earns one point, not two.</p>`,
    cam: { target: [ST.connect + 1, 0.6, 0], az: 0, el: 58, dist: 26 }, lit: 'connectors', look: {}, scene: 'connect',
    fig: "句子之间的连接词",
  },
  {
    kicker: '4.10 · culturally relevant expressions', title: "外来语,日本风格", sub: "截短、组合,以及日本造",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. In technology most of them are loanwords that Japanese has made its own.</p>
      <p>Long loanwords are clipped, often to four kana: the figure keeps the red pieces and drops the rest. ${M.LOAN.map(l => `${ja(l.parts.join(''))} → ${ja(l.to)} (${l.from})`).join('; ')}.</p>
      <table class="data">${M.MORELOAN.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>Some are made in Japan from English parts and mean nothing in English (${ja('コンセント')}), so say them in Japanese, not as English. In a presentation the natural word is the clipped one: ${ja('パソコン')}, not ${ja('パーソナルコンピューター')}; ${ja('スマホ')} in speech, ${ja('スマートフォン')} in a formal article.</p>`,
    cam: { target: [ST.loan, 0.6, 0], az: 0, el: 46, dist: 26 }, lit: 'l0', look: {}, scene: 'loan',
    fig: "被截短的长词",
  },
  {
    kicker: '4.11 · correspondence', title: "朋友的一封邮件", sub: "随意写作中语境里的汉字",
    body: `
      <p class="lede">Correspondence on the reading part can be casual, between friends, and a question will ask what a word means in it.</p>
      <p>An email written for Atlas (the people are hypothetical). ${ja(`件名：${M.MAIL.subject}`)}</p>
      ${passage(M.MAIL.lines)}
      <p>Line ${M.MAIL.target + 1} (red): ${ja(M.MAIL.word)} sits after ${ja('競技で')} (in the event) and before an exclamation mark, and the next line says the hard work paid off. So it is a result, and a good one: ${M.MAIL.en} (${ja(rb(M.MAIL.word, M.MAIL.read))}). Line ${M.MAIL.other + 1} (blue): ${ja(M.MAIL.word2)} is where they worked every evening; ${ja('部')} is the club of ${ja('部活')}, ${ja('室')} a room: ${M.MAIL.en2}.</p>
      <p>Notice the register: plain forms and ${ja('よ')}, ${ja('ね')}, ${ja('な')} at the ends of sentences. That is how friends write; a question on tone or relationship can turn on it.</p>`,
    cam: { target: [ST.mail, 2.4, 0], az: -6, el: 8, dist: 20 }, lit: 'mail', look: {}, scene: 'mail',
    fig: "从语境读出的两个词",
  },
  {
    kicker: '4.12 · the Project Presentation', title: "项目陈述", sub: "3个因素,以及它们之下的观点",
    body: `
      <p class="lede">考试当天,你要介绍自己研究过的课程项目:先用你的个人项目参考资料准备${M.PRES.prep}分钟,再录音${M.PRES.talk}分钟。它占考试的${M.PRES.weight}%(${M.PRES.points}分)。</p>
      <p>CED要求你解释“至少3个带有相关细节的因素”,并展示“文化观点与文化产物/实践之间的关系”。同时做到这两点的结构如下,在图中逐部分滑出:</p>
      <table class="data">${M.PRES.parts.map(p => row([ja(p.ja), p.en])).join('')}</table>
      <p>边讲边注明出处:${ja('〜によると')}(根据……)、${ja('資料1によると、…')}。全程使用${ja('です・ます')};这是面向听众的演讲。评分标准的各项,以分数计:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => row([r, `${n}`])).join('')}</table>`,
    cam: { target: [ST.pres + 0.6, 1, 0], az: -10, el: 40, dist: 24 }, lit: 'parts', look: {}, scene: 'pres',
    fig: "引言、3个因素、结论",
  },
  {
    kicker: '4.13 · delivery', title: "6分钟", sub: "如何分配准备和演讲的时间",
    body: `
      <p class="lede">The task runs on a clock: the figure fills ${M.PRES.prep} minutes of preparation (blue), then ${M.PRES.talk} of talking (red).</p>
      <ul>
        <li><b>Preparing:</b> number your three factors on the reference, with one example and one source for each; write the opening sentence out.</li>
        <li><b>Talking:</b> about a minute for the introduction and the first factor, a minute for the other two, the last half minute for the perspective. Running short costs task-execution points; running out of time costs the conclusion.</li>
        <li><b>Delivery</b>: an even pace and natural intonation. Pausing between parts is fine; filling gaps with ${ja('えーと')} once or twice is natural, every sentence is not.</li>
      </ul>
      <p>Then the Project Q&A follows: four questions, 40 seconds each. Chapter 1 has a practice set.</p>
      ${one('私の発表のテーマは、日本の防災です。三つの点からお話しします。', "听:一段开场白")}`,
    cam: { target: [ST.clock, 0.6, 0.4], az: 0, el: 34, dist: 24 }, lit: 'talk', look: {}, scene: 'clock',
    fig: "准备3分钟,讲话3分钟",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "本州中部,从东京到大阪:东海道新干线所服务的走廊。", facts: () => [['opened', `${M.OPENED}年10月1日`]] },
  line: { text: "东海道新干线,世界上第一条高速铁路。", facts: s => [['line', `${M.KM} km`], ['drawn', `${Math.round(100 * M.mapU(M.U(s, 'map')).grow)}%`]] },
  stations: { text: "它的4个车站。", facts: () => M.STATIONS.map(s => [s.name, s.ja]) },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.ja}）。`, facts: () => [['here', p.eg]] }])),
  ...Object.fromEntries(M.COUNTERS.map((c, i) => [`c${i}`, { text: `${c.c} (${c.read}): ${c.for}.`, facts: s => { const n = M.countU(M.U(s, 'count')).n; return [['counted', n ? c.reads[n - 1] : "暂无"]]; } }])),
  number: { text: "123,456,789,按日语的读法从右往左每4位一组。", facts: () => [["日语", M.jaNum(123456789)]] },
  breaks: { text: "万(1万)和億(1億):每4位一个分位。", facts: () => [['10,000', '一万'], ['100,000,000', '一億']] },
  den: { text: `${M.DEN.k}(${M.DEN.read}):${M.DEN.en}。在它开头的每个词里,它都保持这个意思。`, facts: () => [['words', M.COMPOUNDS.map(c => c.w).join(' · ')]] },
  ...Object.fromEntries(M.COMPOUNDS.map((c, i) => [`k${i}`, { text: `${c.w} (${c.read}): ${c.en}.`, facts: () => [['parts', `电 + ${c.part}(${c.pen})`]] }])),
  chart: { text: `对${M.SURVEY.n.toLocaleString('en-US')}名学生的调查(虚构):每天使用智能手机的时间。`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "报道特别指出的一行:接近5分之1的学生每天用手机4小时或以上。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`], ["2小时或以上", `${M.OVER2}%`]] },
  radio: { text: "听力材料：一位记者和一名学生，为 Atlas 编写。", facts: () => [['lines', `${M.REPORT.length}`]] },
  guide: { text: "给交通IC卡充值:5个步骤,按顺序。", facts: s => { const k = M.stepsU(M.U(s, 'steps')).findIndex(v => v > 0.5); return [['step', k < 0 ? "步骤之间" : `${k + 1}: ${M.STEPS[k].en}`]]; } },
  board: { text: "可能形:五段动词把u变成e再加る;一段动词加られる;する和来る是不规则的。", facts: s => { const v = M.POT[M.turn(s, 'pot', M.POT.length).k]; return [[v.v, v.p]]; } },
  ...Object.fromEntries(M.ADVICE.map((a, i) => [`ad${i}`, { text: `${a.words.join('')}: ${a.en}`, facts: () => [['form', a.form]] }])),
  sentences: { text: "一段5个句子的简短发言,按长度画成柱状。", facts: () => [['sentences', `${M.SENTS.length}`]] },
  connectors: { text: "连接句子的连接词:每个都说明后一句与前一句的关系。", facts: () => M.CONNECT.map(c => [c.c, c.en]) },
  ...Object.fromEntries(M.LOAN.map((l, i) => [`l${i}`, { text: `${l.to},由${l.parts.join('')}截短而来(${l.from})。`, facts: () => [['kept', l.keep.map(k => l.parts[k]).join(' + ')]] }])),
  mail: { text: "朋友之间的邮件,为Atlas而写:随意的简体形。", facts: () => [[M.MAIL.word, M.MAIL.en], [M.MAIL.word2, M.MAIL.en2]] },
  parts: { text: "分5个部分的演讲:引言、3个因素、点明观点的结论。", facts: s => { const k = M.presU(M.U(s, 'pres')).findIndex(v => v > 0.5); return [['part', k < 0 ? '—' : M.PRES.parts[k].ja]]; } },
  clock: { text: "任务的6分钟。", facts: s => [['minute', M.clockU(M.U(s, 'clock')).toFixed(1)]] },
  prep: { text: "准备:3分钟,配合你的个人项目参考资料。", facts: () => [['minutes', `${M.PRES.prep}`]] },
  talk: { text: "演讲:3分钟,录音。", facts: () => [['minutes', `${M.PRES.talk}`], ['points', `${M.PRES.points}`]] },
};
