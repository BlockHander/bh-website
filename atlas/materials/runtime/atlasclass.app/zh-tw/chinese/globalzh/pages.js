// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the notice, the stories, the scripts) is
// written for Atlas, set inside lang="zh-Hans" (its traditional form, from ../hant.js, in lang="zh-Hant") so translation
// leaves it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the
// CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/zh-tw/js/speech.js';

const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "聽") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const km = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第 6 章", title: "全球脈絡", sub: "一個社群、它的河流，以及更廣闊的世界",
    body: `
      <p class="lede">The last unit asks how the world reaches into Chinese-speaking communities, and what one person can do about it.</p>
      <p>Its essential questions, in the CED’s Chinese: ${zh('全球性现象怎样影响讲中文的社区？')} (How do global phenomena impact Chinese-speaking communities?) ${zh('在了解和回应全球性现象方面，个人有什么作用？')} (What role do individuals play in understanding and responding to them?) ${zh('复杂的问题怎样影响一个社会的文化？')} (How do complex issues affect a society’s culture?)</p>
      <p>The figure draws China’s two great rivers from source to sea. ${M.RIVERS.map(r => `${zh(r.zh, r.py)}，${r.en}，長約 ${km(r.km)} 公里`).join('; ')}. The Yangtze is the longest river in China, and ${zh('长江')} means simply ‘the long river’; the Yellow River, second, is called ${zh('母亲河', "mu3qin1 he2")}, the mother river, because Chinese civilization grew up along it. Cities, farms, dams and floods along both are the stuff of this unit’s contexts: the natural world, history, policy and planning, transportation, global communication.</p>
      <p>The skills are all of them at once: every interpretive skill and, in writing, the <b>Story Narration</b>, taught in full here.</p>`,
    cam: { target: [ST.rivers + 1, 0, -5], az: 0, el: 64, dist: 56 }, lit: 'yellow', look: {}, scene: 'rivers',
    fig: "長江與黃河",
  },
  {
    kicker: '6.1 · audio and chart', title: "過去與現在", sub: "一張兩個年份的圖表，與一則針對它的報導",
    body: `
      <p class="lede">Identify data points, patterns and trends. A chart with two years asks you to read change, not just size.</p>
      <p>The chart (${M.POWER.place}):</p>
      <table class="data"><tr><th>${zh(M.POWER.title)}</th><th></th><th>${M.POWER.years[0]}</th><th>${M.POWER.years[1]}</th></tr>${M.POWER.rows.map(([z, en, a, b]) => row(zh(z), en, `${a}%`, `${b}%`)).join('')}</table>
      <p>The report (written for Atlas):</p>
      ${say(M.REPORT, "聽這則報導", 'report')}
      <p>Match the words to the numbers. ${zh('三分之二以上')} (over two thirds) is coal’s ${M.POWER.rows[0][2]}% in ${M.POWER.years[0]}; ${zh('不到一半')} (under half) is its ${M.POWER.rows[0][3]}% now. ${zh('增加得最快')} (grew fastest) points to solar (red), ${M.POWER.rows[3][2]}% to ${M.POWER.rows[3][3]}%, and wind. Then the report adds what no chart can: a family’s lower bills, and an expert’s caution that sun and wind depend on the weather.</p>
      <p>Trend words: ${zh('增加', 'zeng1jia1')}, ${zh('减少', 'jian3shao3')}, ${zh('提高', 'ti2gao1')} (rise), ${zh('下降', 'xia4jiang4')} (fall), ${zh('翻了一番', "fan1 le5 yi4 fan1")} (doubled), ${zh('变化不大', "bian4hua4 bu2 da4")} (little change).</p>`,
    cam: { target: [ST.chart - 1.5, 2, 0], az: -10, el: 18, dist: 48 }, lit: 'chart', look: {}, scene: 'chart',
    fig: "兩個年份並排",
  },
  {
    kicker: '6.2 · article', title: "一條被找回的河", sub: "主旨與支持它的內容",
    body: `
      <p class="lede">Main idea and details, on an Article: what it is about, and the details that show it.</p>
      <p>Read this article, written for Atlas (the town and people are hypothetical):</p>
      ${passage(M.ARTICLE.lines, M.ARTICLE.title)}
      <p>Sentence 1 is the past: a black, smelly river with almost no fish. Sentence ${M.ARTICLE.main + 1}, lit red, is the point: ${zh(M.ARTICLE.lines[M.ARTICLE.main])} (After more than ten years of work, the water is clear and the river is the town’s most beautiful place again.) The details (blue) say how: the government closed three paper mills and built a sewage plant; residents formed a volunteer ‘river chief’ team (${zh('河长', 'he2zhang3')}); egrets came back.</p>
      <p>The last line is a quotation, and quotations at the end often restate the main idea in a person’s words: Grandpa Li swam here as a child, and now his grandson can too.</p>
      <p>Note ${zh('又……又……', "you4 … you4 …")} (both … and …): ${zh('又黑又臭')}, black and smelly; and ${zh('经过', 'jing1guo4')} (after, through) for a long process.</p>`,
    cam: { target: [ST.read, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'article', look: {}, scene: 'read',
    fig: "重點，以及它是如何做到的",
  },
  {
    kicker: '6.3 · conversation', title: "改變心意", sub: "觀點，以及它如何移動",
    body: `
      <p class="lede">Determine point of view, perspective, tone or attitude. In a Conversation the attitudes can change before the end.</p>
      ${say(M.TALK, "聽這段對話")}
      <p>Two classmates (written for Atlas) discuss a plan to ban disposable cups and plastic bags in the cafeteria. In the figure each speaker’s position is a lever: back is against the ban, forward is for it; the speaker talking is red.</p>
      <ul>
        <li>A is for it from the start, with a number: ${zh('一天要用两千多个纸杯')} (over two thousand paper cups a day).</li>
        <li>B objects: ${zh('太麻烦了')} (too much trouble), then concedes, ${zh('这倒是', "zhe4 dao4 shi4")} (that’s true), and agrees with a condition: ${zh('如果食堂能卖便宜的杯子……我就同意')}.</li>
        <li>They end on a joint plan: a suggestion to the student council.</li>
      </ul>
      <p>So ‘How does B’s attitude change?’ has the answer ‘from reluctant to conditionally supportive’. Listen for the turning words: ${zh('这倒是')}, ${zh('可是')}, ${zh('不过')}, ${zh('那好吧')}.</p>`,
    cam: { target: [ST.talk, 1.2, 0], az: -10, el: 30, dist: 32 }, lit: 'stances', look: {}, scene: 'talk',
    fig: "兩種立場，其中一個在移動",
  },
  {
    kicker: '6.4 · synthesis', title: "兩份資料，一個結論", sub: "兩者合起來能推出什麼",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The hardest questions in a two-source set ask what both sources, together, support.</p>
      <p>Source 1, an article (written for Atlas):</p>
      ${passage(M.SYNTH.s1)}
      <p>Source 2, a chart (hypothetical): the share of commuters in one city who cycle to work.</p>
      <table class="data">${M.SYNTH.s2.map(([y, v]) => row(y, `${v}%`)).join('')}</table>
      <p>Neither source says the conclusion alone. The article gives the bike lanes and the health finding; the chart gives the trend. In the figure each feeds a rod (red) into the conclusion: ${zh(M.SYNTH.conclusion)} (${M.SYNTH.en}).</p>
      <p>A conclusion choice is wrong if it goes past the sources (‘cars will soon be banned’), reverses one (‘fewer people cycle’), or rests on one source when the question says both.</p>`,
    cam: { target: [ST.synth, 1, 0.4], az: 0, el: 44, dist: 36 }, lit: 'conclusion', look: {}, scene: 'synth',
    fig: "兩份資料匯入一個結論",
  },
  {
    kicker: '6.5 · inference', title: "通知沒有說的", sub: "從上下文推出隱含的意思",
    body: `
      <p class="lede">Infer implied meaning through context. Questions begin ‘What is most likely true…?’ or ‘What can be inferred…?’.</p>
      <p>A notice at a scenic area (written for Atlas):</p>
      ${passage(M.NOTICE.lines)}
      <p>It never says ‘you cannot come in’. But line ${M.NOTICE.implied + 1} (red) does the work: ${zh(M.NOTICE.lines[M.NOTICE.implied])} (today’s tickets are all booked), with the daily limit before it. So: ${M.NOTICE.said}. And ${zh('谢谢您的理解')} (thank you for your understanding) is how Chinese notices soften a refusal.</p>
      <p>An inference must follow from the text; it is not a guess about the world. ‘The area is closed tomorrow’ goes against line 4; ‘the area is too crowded to be enjoyable’ is an opinion the notice never gives.</p>`,
    cam: { target: [ST.infer, 2, 0], az: -6, el: 8, dist: 18 }, lit: 'notice', look: {}, scene: 'infer',
    fig: "暗示答案的那一行",
  },
  {
    kicker: '6.6 · organizing structures', title: "問題、原因、解決辦法", sub: "一篇報導是如何組成的",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. News reports about the natural world often follow one shape: a problem, its cause, a solution, a result.</p>
      ${say(M.BUILD.script, "聽這則報導", 'report')}
      <p>The report (written for Atlas) is about spring dust storms in northern China and the tree-planting meant to stop them. The figure deals out its parts in order:</p>
      <ol>${M.BUILD.parts.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>Each part has its signal: a cause, ${zh('原因', 'yuan2yin1')} or ${zh('因为')}; a purpose, ${zh('为了解决这个问题', "wei4le5 jie3jue2 zhe4ge5 wen4ti2")} (to solve this problem); a result, ${zh('已经……了')}. A question ‘How is the report organized?’ is answered by naming the parts in order.</p>
      <p>The ‘Green Great Wall’ (${zh('绿色长城')}) is the popular name for the shelter-belt forests planted across northern China since the late 1970s.</p>`,
    cam: { target: [ST.build, 0.6, -0.4], az: -6, el: 50, dist: 22 }, lit: 'parts', look: {}, scene: 'build',
    fig: "報導的四個部分",
  },
  {
    kicker: '6.7 · connectors', title: "一……就……、只要……、除了……", sub: "另外三個連接詞",
    body: `
      <p class="lede">Use a variety of grammatical structures. These three join clauses in stories and arguments; the figure lights each connector red in its clause.</p>
      <table class="data">${M.PAIRS.map(g => row(zh(g.s.join(g.a === '除了' ? '' : '，')), pinyin(g.py), g.en)).join('')}</table>
      <ul>
        <li>${zh('一……就……')}: one thing follows at once on another. ${zh('他一回家就打开电脑。')} As soon as he gets home he turns on the computer.</li>
        <li>${zh('只要……就……')}: a condition that is enough. ${zh('只要每个人都做一点儿，环境就会变好。')} As long as everyone does a little, the environment will improve.</li>
        <li>${zh('除了……以外，还/也……')}: besides, adding more. ${zh('除了……以外，都……')}: except, leaving it out. ${zh('除了小王以外，我们都去了。')} Everyone went except Xiao Wang.</li>
      </ul>
      <p>In a Story Narration, ${zh('一……就……')} speeds up action: ${zh('他一看到小树，就跑了过去。')}</p>`,
    cam: { target: [ST.pairs, 0.6, 0.6], az: 0, el: 44, dist: 30 }, lit: 'pairs', look: {}, scene: 'pairs',
    fig: "兩個子句，連在一起",
  },
  {
    kicker: '6.8 · the bei passive', title: "它發生了什麼事", sub: "被，用於對某人或某物所做的事",
    body: `
      <p class="lede">中文用 ${zh('被', 'bei4')} 把受到影響的事物放在前面，這是講述故事中某人遭遇了什麼的自然方式，常常是不受歡迎的事。</p>
      <p>圖中，磚塊一開始是 ${zh('把')} 句（做事的人在前）；然後小樹（紅色）移到最前面，${zh('把')} 變成 ${zh('被')}：</p>
      <table class="data">${row(zh('大风把小树吹倒了。'), M.BEI.en[0])}${row(zh('小树被大风吹倒了。'), M.BEI.en[1])}</table>
      <ul>
        <li>句型：事物 + ${zh('被')} + 做事的人 + 動詞 + 所造成的結果（${zh('吹倒了')}、${zh('偷走了')}、${zh('打破了')}）。動詞很少單獨出現。</li>
        <li>做事的人可以省略：${zh('我的自行车被偷了。')} 我的腳踏車被偷了。</li>
        <li>${zh('被')} 通常報告壞事發生；至於好消息，中文傾向於用主動句。</li>
      </ul>
      <p>${one('小树被大风吹倒了，小明把它绑好了。')} 小樹被吹倒了，小明把它綁了起來：被 用來說它發生了什麼事，把 用來說他為此做了什麼。</p>`,
    cam: { target: [ST.bei, 0.6, 0.6], az: 0, el: 44, dist: 30 }, lit: 'bei', look: {}, scene: 'bei',
    fig: "受到影響的事物移到最前面",
  },
  {
    kicker: '6.9 · organization', title: "推動故事的詞", sub: "首先、然後、突然、最後",
    body: `
      <p class="lede">Apply an appropriate organizational structure. A story needs a beginning, a middle and an end, and the scoring guidelines look for ‘clear stages of the story’.</p>
      <p>The figure places a story’s time words along its time line. The two in red turn the plot:</p>
      <table class="data">${M.SEQ.map(w => row(zh(w.zh), pinyin(w.py), w.en)).join('')}</table>
      <ul>
        <li>${zh('先……然后……')} order the steps of an action.</li>
        <li>${zh('突然', 'tu1ran2')} and ${zh('没想到', "mei2 xiang3dao4")} mark the turn, the moment something goes wrong or surprises; every story in four pictures has one.</li>
        <li>${zh('后来', 'hou4lai2')} jumps forward in time (afterwards, later on); ${zh('最后', 'zui4hou4')} brings the end.</li>
      </ul>
      <p>Add a time phrase to the opening and the reader is placed at once: ${zh('上个星期六下午', "shang4 ge5 xing1qi1liu4 xia4wu3")}, ${zh('有一天', "you3 yi4 tian1")}, ${zh('第二天一早', "di4 er4 tian1 yi4 zao3")} (early the next day).</p>`,
    cam: { target: [ST.seq, 1, 0.4], az: 0, el: 36, dist: 46 }, lit: 'timeline', look: {}, scene: 'seq',
    fig: "一個故事的時間軸",
  },
  {
    kicker: "考試 · 故事敘述", title: "故事敘述", sub: "四張圖片，一個故事",
    body: `
      <p class="lede">考試第 3 題：「使用全部四張圖片，依圖片的順序敘述一個完整的故事。」它占分數的 7.5%，與電子郵件回覆共用 30 分鐘。</p>
      <p>四張圖片，如圖所排列的樣子（這裡用文字描述）：</p>
      <ol>${M.STORY.pictures.map(p => `<li>${p}</li>`).join('')}</ol>
      <p>每張圖片是一個階段：${M.STORY.stages.map(([z, en]) => `${zh(z)} (${en})`).join(', ')}。一篇滿分的故事，為 Atlas 撰寫：</p>
      ${both(M.STORY.model)}
      <p>它之所以成功的原因：每張圖片都在裡面，而且依順序；它點出人物並讓他們說話（${zh('爷爷说……')}）；時間詞貫穿全篇（${zh('先')}、${zh('然后')}、${zh('没想到')}、${zh('突然')}、${zh('第二天一早')}、${zh('后来')}）；而且它超越圖片，寫出它們的意義，一個男孩和一棵樹一起長大。評分指引的最高等級：一個「即使沒有圖片也很清楚」的故事。</p>`,
    cam: { target: [ST.story, 0.6, 0.4], az: 0, el: 50, dist: 70 }, lit: 'pic2', look: {}, scene: 'story',
    fig: "四張圖片，依序講述",
  },
  {
    kicker: "考試 · 故事敘述評分", title: "故事如何評分", sub: "三個項目共八分",
    body: `
      <p class="lede">故事敘述用分析式評分標準評分，三個項目共 ${M.RUBRIC.reduce((a, r) => a + r[1], 0)} 分（CED 第 115–118 頁）。圖一分一分地建構每個項目。</p>
      <table class="data"><tr><th>項目</th><th>分</th><th>最高等級</th></tr>${M.RUBRIC.map(([r, n, t]) => row(r, n, t)).join('')}</table>
      <ul>
        <li><b>敘事發展</b>：故事完整但沒有細節或對話，或漏掉一張圖片，就降到 2 分；只有「圖片的描述」而沒有敘述，降到 1 分。</li>
        <li><b>組織</b>計算連貫手法，「不限於特定的詞」：指回前文的代名詞（${zh('它')}、${zh('他们')}）、連接詞、轉折詞。</li>
        <li><b>語言掌控</b>只在錯誤妨礙理解時才計入；一個句子簡單但全都清楚的故事，可以得 2 分。</li>
      </ul>
      <p>常見的失分：依序描述每張圖片（${zh('第一张图里有……')}）而不是講一個故事；忘了第四張圖片；故事沒有結尾。計畫時先寫結尾。</p>`,
    cam: { target: [ST.rubric, 0.8, 0.4], az: -8, el: 26, dist: 24 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "三個項目共八分",
  },
  {
    kicker: '6.12 · written conventions', title: "打出正確的字", sub: "一個拼音，好幾個字",
    body: `
      <p class="lede">Use standard conventions of written language. On the exam you type: you enter pinyin and pick a character from a list, and the list offers several with the same sound.</p>
      <p>In the figure the pinyin (blue) brings up the candidates; the one the sentence needs rises red:</p>
      <table class="data">${M.TYPE.map(t => row(pinyin(t.py), t.cands.map(c => zh(c)).join(' '), zh(t.s.replace('___', t.cands[t.key])), t.why)).join('')}</table>
      <ul>
        <li>${zh('的')}, ${zh('得')}, ${zh('地')} are all ${pinyin('de5')}: ${zh('的')} before a noun (${zh('我的书')}), ${zh('得')} after a verb before how it was done (${zh('跑得快')}), ${zh('地')} before a verb (${zh('慢慢地走')}).</li>
        <li>Type whole words, not single syllables: ${pinyin('zai4jian4')} brings up ${zh('再见')} at once.</li>
        <li>Punctuate in Chinese: the full stop ${zh('。')}, the comma ${zh('，')}, the list comma ${zh('、')}, quotation marks ${zh('“ ”')}.</li>
      </ul>
      <p>A wrong character the reader can still follow costs little; several in a row ‘impede comprehensibility’, which the language-control row does count.</p>`,
    cam: { target: [ST.type, 0.8, 0.6], az: 0, el: 40, dist: 22 }, lit: 'type', look: {}, scene: 'type',
    fig: "選出句子需要的那個字",
  },
  {
    kicker: "考試 · 整場考試", title: "整場考試", sub: "六個部分，兩大部分",
    body: `
      <p class="lede">約 1 小時 50 分鐘，從 2027 年 5 月起在 Bluebook 以數位方式進行。圖把每個部分立成一根代表它所占比例的長條：自由作答是藍色，選擇題是紅色。</p>
      <table class="data"><tr><th>部分</th><th>大部分</th><th>比例</th></tr>${M.EXAM.map(e => row(e.q, e.sec, `${e.share}%`)).join('')}</table>
      <p>第二部分的策略，用數字來看：聽力是 ${M.MC.listening.minutes} 分鐘 ${M.MC.listening.n} 題，所以每題約一分鐘；閱讀是 ${M.MC.reading.minutes} 分鐘 ${M.MC.reading.n} 題，每題略多於一分鐘。</p>
      <ul>
        <li>讀每份資料的介紹；它會說明是誰、在哪裡，以及是什麼類型的文本。</li>
        <li>在讀文章或聽音訊之前，先讀那五個問題；它們是英文，並且會告訴你要找什麼。</li>
        <li>每題都要作答：答錯不會倒扣。</li>
        <li>資料同時有簡體字與繁體字兩種版本；讀你熟悉的那一種，打字時要保持同一種字體。</li>
      </ul>
      <p>本書的一切都指向 CED 在開頭幾頁所說的一個目標：溝通，「理解別人，也被別人理解」。</p>`,
    cam: { target: [ST.exam + 0.4, 2.2, 0], az: -8, el: 18, dist: 54 }, lit: 'exam', look: {}, scene: 'exam',
    fig: "考試的六個部分",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "中國與它的鄰國，做成紙雕浮雕。", facts: () => M.RIVERS.map(r => [r.en, `約${km(r.km)}公里`]) },
  ...Object.fromEntries(M.RIVERS.map(r => [r.key, { text: `${r.en}（${r.zh}），${r.nick[0]}：${r.nick[1]}。畫經 ${r.cities.map(c => c[1]).join(', ')}。`, facts: () => [['length', `約${km(r.km)}公里`]] }])),
  chart: { text: `一座城市在 ${M.POWER.years.join(' and ')} 的電力依來源劃分（假設的）：${M.POWER.years[0]} 為藍色，${M.POWER.years[1]} 為紅色。`, facts: () => M.POWER.rows.map(([z, en, a, b]) => [en, `${a}% → ${b}%`]) },
  radio: { text: "音訊來源：一位記者和一位居民，為 Atlas 撰寫。", facts: () => [['lines', `${M.REPORT.length}`]] },
  article: { text: "一篇為 Atlas 撰寫的文章。主旨是第 2 句；細節說明這條河是如何被整治乾淨的。", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "主旨與它的細節" : p.main > 0.5 && p.back < 0.5 ? "主旨" : "目前還沒有"]]; } },
  speakers: { text: "兩位同學的對話，為 Atlas 撰寫。正在說話的那位亮起。", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [[`line ${k + 1}`, M.TALK[k][1]]]; } },
  stances: { text: "每位說話者對禁令的立場：往後是反對，往前是贊成。", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [['A', M.STANCE[k][0] ? 'for' : 'against'], ['B', M.STANCE[k][1] ? 'for' : 'against']]; } },
  sources: { text: "兩份為 Atlas 撰寫的資料：一篇文章，與一張騎腳踏車通勤者比例的圖表。", facts: () => M.SYNTH.s2.map(([y, v]) => [y, `${v}%`]) },
  conclusion: { text: "兩份資料合起來所支持的結論。", facts: () => [['conclusion', M.SYNTH.en]] },
  notice: { text: "一則為 Atlas 撰寫的通知。它從沒說「今天禁止入內」；第 3 行暗示了這一點。", facts: () => [['implied', M.NOTICE.said]] },
  parts: { text: "報導的結構：問題、原因、解決辦法、結果。", facts: () => M.BUILD.parts.map(([z, en]) => [z, en]) },
  pairs: { text: "兩個子句，由一個連接詞連結。", facts: s => { const g = M.PAIRS[M.pairsU(M.U(s, 'pairs')).k]; return [[`${g.a} … ${g.b}`, g.en]]; } },
  bei: { text: "被字句：受到影響的事物、被、做事的人、動詞及其結果。", facts: () => [['把', M.BEI.en[0]], ['被', M.BEI.en[1]]] },
  timeline: { text: "一個故事的時間詞，依故事使用的順序排列。", facts: () => M.SEQ.map(w => [w.zh, w.en]) },
  ...Object.fromEntries(M.STORY.pictures.map((p, i) => [`pic${i}`, { text: `圖片 ${i + 1}：${p}`, facts: () => [['stage', `${M.STORY.stages[i][0]}: ${M.STORY.stages[i][1]}`]] }])),
  rubric: { text: "故事敘述的評分指引：三個項目共 8 分。", facts: () => M.RUBRIC.map(([r, n]) => [r, `${n} points`]) },
  type: { text: "打中文：拼音列出好幾個同音的字。", facts: s => { const t = M.TYPE[M.typeU(M.U(s, 'type')).k]; return [[pinyin(t.py), t.cands.join(' ')], ['here', t.cands[t.key]]]; } },
  exam: { text: "AP 中文考試，依占分比例。", facts: () => M.EXAM.map(e => [e.q, `${e.share}%`]) },
};
