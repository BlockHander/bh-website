// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the poem, the scripts) is set inside
// lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it alone, and
// voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; sources are in model.js's
// header. The CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage } from '../hant.js';
import { listen } from '/zh-tw/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聽") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const R = M.VISITS.rows;

export const PAGES = [
  {
    kicker: "第 3 章", title: "藝術與創意", sub: "一個社群製作、保存與展示的東西",
    body: `
      <p class="lede">Unit 3 asks how art shapes daily life, and what a community’s art says about what it values.</p>
      <p>The CED frames the unit with four questions:</p>
      <ul>${M.QUESTIONS.map(([z, en]) => `<li>${zh(z)} ${en}</li>`).join('')}</ul>
      <p>The figure pins four places on UNESCO’s World Heritage List for their art and architecture:</p>
      <table class="data">${M.SITES.map(s => row(zh(s.zh), pinyin(s.py), `${s.en}, ${s.where}: ${s.what}`, `${s.year}`)).join('')}</table>
      <p>Living arts are on UNESCO’s list of intangible heritage too: ${M.ICH.map(([z, en, y]) => `${zh(z)} (${en}, ${y})`).join(', ')}. The unit’s contexts run from these to fashion and design, literature, and the performing arts.</p>
      <p>The skills it practises: reading data and trends, seeing how a text or talk is built, and, for the Project Presentation, organizing a talk with cohesive devices, using culturally relevant expressions, and researching real examples.</p>`,
    cam: { target: [ST.map + 2, 0, 2], az: 0, el: 64, dist: 92 }, lit: 's0', look: {}, scene: 'map',
    fig: "四處藝術遺產",
  },
  {
    kicker: '3.1 · products, practices, perspectives', title: "倒貼的福", sub: "一扇新年的門，三種讀法",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art in daily life is full of them.</p>
      <p>Before the Spring Festival, families decorate their doors and windows. The <b>products</b> (blue) are the decorations: a red paper diamond with ${zh('福', 'fu2')} (good fortune) brushed on it, and paper-cuts for the windows, ${zh('窗花', 'chuang1hua1')}. Chinese paper-cut was inscribed on UNESCO’s intangible heritage list in ${M.ICH[0][2]}.</p>
      <p>The <b>practice</b>: many families paste the ${zh('福')} <i>upside down</i>, as the figure turns it. Why? The <b>perspective</b> (red) is in a pun. Upside down is ${zh('倒', 'dao4')}; arrived is ${zh('到', 'dao4')}: the same sound. ${zh('福倒了', "fu2 dao4 le5")} (fortune is upside down) sounds like ${zh('福到了', "fu2 dao4 le5")} (fortune has arrived). The door is a wish that the new year brings good fortune to the household.</p>
      <p>On the Project Presentation this is the move that earns cultural understanding: not ‘they put 福 on the door’ (a description), but why it is upside down, and what that says the family hopes for.</p>`,
    cam: { target: [ST.ppp - 0.8, 2.4, 0], az: -14, el: 16, dist: 32 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "福倒著到了",
  },
  {
    kicker: '3.2 · data points', title: "閱讀圖表", sub: "文章與圖表：題目問的那個數字",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Article and Chart is a reading task type: a text and a chart on one topic.</p>
      <p>The chart (a city museum, hypothetical): ${zh(M.VISITS.title)}. ${zh('万', 'wan4')} is ten thousand, and ${zh('人次', 'ren2ci4')} counts visits, not people (one person visiting twice is two).</p>
      <table class="data"><tr>${R.map(([y]) => `<th>${y}</th>`).join('')}</tr><tr>${R.map(([, v]) => `<td>${v}</td>`).join('')}</tr></table>
      <p>The article beside it (written for Atlas):</p>
      ${passage(M.ARTICLE, '博物馆的新观众')}
      <p>The figure lights the two bars the article compares. ${R[M.LOW][0]} is the lowest, ${R[M.LOW][1]}; ${R[M.HIGH][0]} the highest, ${R[M.HIGH][1]}: ${zh('四倍', "si4 bei4")}, ${M.TIMES} times as many. Careful with ${zh('倍')}: ${zh('是……的四倍')} means four times as many; ${zh('增加了三倍')} usually means it grew by three times, to four times as many.</p>
      <p>Questions mix the sources: the chart gives the number, the article gives the reason (${zh('夜游博物馆')}: the museum opened in the evenings). And ${zh('一下子', 'yi2xia4zi5')}, all at once, is the article’s word for the jump in ${R[4][0]}.</p>`,
    cam: { target: [ST.bars, 2.6, 0], az: -10, el: 16, dist: 44 }, lit: 'low', look: {}, scene: 'bars',
    fig: "參觀人數最少，與四倍之多",
  },
  {
    kicker: '3.3 · trends', title: "描述趨勢", sub: "一則含有數字的音訊報導",
    body: `
      <p class="lede">音訊報導常帶有數字，題目會問什麼改變了、改變多少。圖上描出報導所描述的趨勢（紅色）。</p>
      <p>聽這則報導（為 Atlas 撰寫；數字是假設的）：</p>
      ${say(M.REPORT, "聽這則報導", 'report')}
      <table class="data"><tr>${M.TREND.rows.map(([y]) => `<th>${y}</th>`).join('')}</tr><tr>${M.TREND.rows.map(([, v]) => `<td>${v}%</td>`).join('')}</tr></table>
      <p>從 ${M.TREND.rows[0][1]}% 到 ${M.TREND.rows.at(-1)[1]}%：${zh('翻了一番', "fan1 le5 yi4 fan1")}，成長為兩倍。唯一的下降（${zh('下降', 'xia4jiang4')}）是 ${M.TREND.rows[2][0]}，報導也說明了原因：停課（${zh('停课', 'ting2ke4')}）。</p>
      <p>表示變化的詞：</p>
      <table class="data">${M.WORDS.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>百分比說成「一百份之幾」：${zh('百分之三十')} 就是 30%。CED 指出，圖表在課程初期很難，「因為學生不認識那些詞彙」：先學會這些詞，再看數字。</p>`,
    cam: { target: [ST.trend, 2.8, 0], az: 0, el: 6, dist: 28 }, lit: 'traced', look: {}, scene: 'trend',
    fig: "成長為兩倍，中間有一次下滑",
  },
  {
    kicker: '3.4 · organizing structures', title: "一場談話是如何組成的", sub: "一場簡報：首先、其次、最後、總之",
    body: `
      <p class="lede">Identify organizing and/or rhetorical structures. Presentation is a listening task type: a talk, often by a student, and questions on how it is organized.</p>
      <p>Listen to a student’s talk on Peking opera masks, ${zh('京剧脸谱', "Jing1ju4 lian3pu3")} (written for Atlas):</p>
      ${say(M.TALK, "聽這場簡報", 'lecture')}
      <p>The figure deals out its five parts as the talk reaches each one:</p>
      <table class="data">${M.PARTS.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>The middle point is the masks themselves. The colours tell the audience who a character is:</p>
      <table class="data">${M.MASKS.map(([z, en, means, who]) => row(zh(z), en, means, zh(who))).join('')}</table>
      <p>Structure questions ask what the speaker does first, how the points are ordered, or what an example is for (${zh('比如', 'bi3ru2')}: for example, introduces evidence). The words that open each part are the map: listen for them, and use them yourself.</p>`,
    cam: { target: [ST.talk, 1, 0], az: -8, el: 46, dist: 30 }, lit: 'parts', look: {}, scene: 'talk',
    fig: "五個部分，依序排列",
  },
  {
    kicker: '3.5 · cohesive devices', title: "連接想法", sub: "成對出現的連接詞",
    body: `
      <p class="lede">Use a variety of cohesive devices. The CED warns that students lean on ‘and, but, and because’; Chinese connectors often come in pairs, one in each clause, and using them well is what the organization rows reward.</p>
      <p>The figure lifts the pair (red) around its two clauses:</p>
      <table class="data">${M.LINKS.map(l => row(zh(`${l.a}……${l.b}`), pinyin(l.py), l.en, zh(l.s))).join('')}</table>
      <ul>
        <li>The second word cannot be dropped as English drops it: ${zh('虽然……但是')} keeps both, where English says only although.</li>
        <li>With one subject, the first connector follows it: ${zh('她不但会画画……')}. With two subjects, it goes first: ${zh('不但她会画画，而且她的哥哥也会。')}</li>
        <li>For a sequence of points: ${zh('首先', 'shou3xian1')}, ${zh('其次', 'qi2ci4')}, ${zh('另外', 'ling4wai4')} (in addition), ${zh('最后', 'zui4hou4')}, ${zh('总之', 'zong3zhi1')}.</li>
      </ul>
      ${one('虽然京剧很难懂，但是我很喜欢看。', "聽：虽然……但是")}`,
    cam: { target: [ST.link, 0.6, 0.6], az: 0, el: 42, dist: 46 }, lit: 'link', look: {}, scene: 'link',
    fig: "一對連接詞",
  },
  {
    kicker: '3.6 · measure words for art', title: "一幅畫、一首詩、一座塔", sub: "藝術需要的量詞",
    body: `
      <p class="lede">第 1 章介紹過人、書和動物的量詞。描述藝術需要它自己的量詞：數字、量詞（紅色）、名詞（藍色）。</p>
      <table class="data">${M.MEASURE.map(m => row(zh(m.n + m.m + m.noun), pinyin(m.py), m.en, m.why)).join('')}</table>
      <p>${zh('这幅画')}（這幅畫）、${zh('那首诗')}（那首詩）：量詞也跟在 ${zh('这')} 和 ${zh('那')} 後面。通用的 ${zh('个')} 也能被理解，但用對特定的量詞，正是簡報「語言掌控」評分項目所描述的詞彙與結構多樣性的一部分。</p>
      <p>注意拼音中 ${zh('一')} 的聲調：${pinyin('yi4')} 在 ${zh('幅')} 和 ${zh('首')} 之前，${pinyin('yi2')} 在 ${zh('座')}、${zh('件')} 和 ${zh('部')} 的第四聲之前（第 1 章的變調）。</p>`,
    cam: { target: [ST.measure, 0.6, 0.6], az: 0, el: 42, dist: 26 }, lit: 'measure', look: {}, scene: 'measure',
    fig: "藝術的量詞",
  },
  {
    kicker: '3.7 · 是……的', title: "何時、何地、如何製作", sub: "用是……的說明過去的細節",
    body: `
      <p class="lede">談論一件藝術品，常常要說明它是何時、何地或如何製作的。當事件已經知道、細節才是重點時，中文用 ${zh('是……的', "shi4 … de5")} 把細節框起來。</p>
      <p>圖中 ${zh('是')} 和 ${zh('的')}（藍色）把細節（紅色）固定在位置上：</p>
      <table class="data">${M.SHIDE.map(e => row(zh(e.w.join('')), e.focus, e.en)).join('')}</table>
      <p>這座塔是真實存在的：山西應縣的木塔建於 ${M.PAGODA} 年，是中國現存最古老的全木塔。</p>
      <ul>
        <li>細節放在 ${zh('是')} 與動詞之間：${zh('你是什么时候来的？')} 你是什麼時候來的？</li>
        <li>${zh('是')} 在口語中可以省略；${zh('的')} 不能：${zh('我昨天来的。')}</li>
        <li>若是新發生的事件，改用 ${zh('了')}：${zh('我昨天买了一幅画。')} 我昨天買了一幅畫。如果問的是之後的事，就變成 ${zh('这幅画是在哪儿买的？')}</li>
      </ul>`,
    cam: { target: [ST.shide, 0.6, 0.8], az: 0, el: 44, dist: 44 }, lit: 'shide', look: {}, scene: 'shide',
    fig: "介於是和的之間的細節",
  },
  {
    kicker: '3.8 · literary text', title: "一首詩的結構", sub: "李白，〈靜夜思〉",
    body: `
      <p class="lede">「文學文本」是一種閱讀題型。這是這個語言中最著名的詩之一，作者是 ${zh('李白', "Li3 Bai2")}（701–762），依選集 ${zh('唐诗三百首')} 所印的版本：</p>
      ${passage(M.POEM.lines.map((l, i) => `${l}${i % 2 ? '。' : '，'}`), `${M.POEM.title} · ${M.POEM.author}`)}
      <table class="data">${M.POEM.lines.map((l, i) => row(pinyin(M.POEM.py[i]), M.POEM.en[i])).join('')}</table>
      ${one(M.POEM.lines.map((l, i) => `${l}${i % 2 ? '。' : '，'}`).join(''), "聽這首詩")}
      <p>它的結構可以在圖中看見，四行，每行五個字：</p>
      <ul>
        <li><b>押韻</b>（紅色）：第 1、2、4 行以相同的韻母結尾，${pinyin('guang1')}、${pinyin('shuang1')}、${pinyin('xiang1')}。</li>
        <li><b>對仗</b>（藍色）：第 3、4 行以相同的結構開頭，${zh('举头')}（抬頭）和 ${zh('低头')}（低頭），上方的月亮化為遠方的家鄉。</li>
        <li><b>轉折</b>：把月光誤認為霜（第 1–2 行），變成思鄉（第 3–4 行）。</li>
      </ul>
      <p>較早的版本讀作 ${zh('看月光')} 和 ${zh('望山月')}；上面的版本是學童所學的。考試中，文學文本的題目除了事實，也會問情緒與態度：這裡是旅人對家的思念（${zh('思故乡')}）。</p>`,
    cam: { target: [ST.poem, 0.4, 0.2], az: 0, el: 60, dist: 30 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "押韻與對仗的詩行",
  },
  {
    kicker: '3.9 · rate and intonation', title: "朗讀", sub: "聲調與一行中的停頓",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation patterns. The presentation’s delivery row asks for pacing and intonation the audience can follow.</p>
      <p>The graph paper plots the first line of the poem as it is read: each syllable’s tone (Chapter 1’s pitch scale), traced in red, and a pause (blue) after the second syllable.</p>
      <p>${zh(M.LINE.zh.join(''))}: ${pinyin(M.POEM.py[0])}, tones ${M.LINE.tones.join(' ')}. Five-character lines are read in two beats, two syllables and then three: ${zh('床前')} / ${zh('明月光')}.</p>
      <ul>
        <li>Keep each tone whole even when you speed up; it is the tones that let a listener follow a fast speaker.</li>
        <li>Pause at the joints of meaning, not mid-phrase: after ${zh('首先')}, after a topic, before ${zh('但是')}.</li>
        <li>A steady rate beats a fast one: the delivery row asks that the audience can follow you without effort.</li>
      </ul>
      ${one('床前明月光', "聽：第 1 行")}`,
    cam: { target: [ST.voice, 2.7, 0], az: 0, el: 6, dist: 30 }, lit: 'reading', look: {}, scene: 'voice',
    fig: "兩拍，再三拍",
  },
  {
    kicker: '3.10 · idiomatic expressions', title: "畫龍點睛", sub: "關於藝術的四字成語",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Chinese has thousands of four-character idioms, ${zh('成语', 'cheng2yu3')}, many with a story behind them.</p>
      <p>${zh('画龙点睛', "hua4 long2 dian3 jing1")}: paint a dragon, dot its eyes. A ninth-century history of painting tells of the painter ${zh('张僧繇', "Zhang1 Seng1yao2")}, who painted dragons on a temple wall without eyes, saying that if he dotted them they would fly away. People thought it nonsense and insisted; he dotted two, and those two flew off in thunder, while the eyeless ones stayed on the wall. The idiom now means ${M.IDIOM.means}.</p>
      <p>The figure lights the four characters in turn; the last, the eye ${zh('睛')}, is the point.</p>
      <table class="data">${M.MORE.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>Used well, one idiom lifts a presentation: ${zh('这幅画的颜色很简单，可是那一点红色真是画龙点睛。')} (The painting’s colours are simple, but that one touch of red really brings it to life.) Used wrongly, it stands out; choose one or two you are sure of.</p>`,
    cam: { target: [ST.idiom, 0.8, 0.6], az: 0, el: 40, dist: 28 }, lit: 'eye', look: {}, scene: 'idiom',
    fig: "眼睛讓龍活起來",
  },
  {
    kicker: '3.11 · research', title: "研究一個主題", sub: "每項論點都連到一個來源",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The Project Presentation rewards what you found, not what you assumed.</p>
      <p>The CED names the habit to avoid: students ‘often use generalizations, personal anecdotes, and even stereotypes rather than researched examples’, and it suggests credible sources: reputable news outlets, cultural institutions, government, and authentic media from the target culture.</p>
      <p>The figure ties each claim about the qipao (${zh('旗袍', 'qi2pao2')}) to its source (notes written for Atlas):</p>
      <table class="data">${M.RESEARCH.claims.map(([z, en], i) => row(zh(z), en, `${zh(M.RESEARCH.sources[i][0])} · ${M.RESEARCH.sources[i][1]}`)).join('')}</table>
      <p>A claim with no tie, like ${zh(M.RESEARCH.weak)} (${M.RESEARCH.weakEn}), is a generalization, and a wrong one: it costs the cultural-understanding row.</p>
      <p>Cite as you speak: ${zh('根据……', 'gen1ju4')} (according to), ${zh('……的文章说', "de5 wen2zhang1 shuo1")} (…’s article says), ${zh('我在……上看到', "wo3 zai4 … shang4 kan4dao4")} (I saw on…).</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 20, dist: 38 }, lit: 'sources', look: {}, scene: 'research',
    fig: "論點連到來源",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "專題簡報", sub: `${M.PREP} 分鐘準備、${M.SPEAK} 說話、${M.POINTS} 分`,
    body: `
      <p class="lede">考試的第一題，占分數的 20%。你要研究一月在課程專題手冊中公布的主題，提交一份大綱（你的個人專題參考資料），並在考試當天有 ${M.PREP} 分鐘準備、${M.SPEAK} 簡報，大綱就放在你面前。</p>
      <p>${M.POINTS} 分，一列一列來看（圖會亮起每一列）：</p>
      <table class="data">${M.ROWS.map(([n, p, w]) => row(n, `${p}`, w)).join('')}</table>
      <p>聽一段關於蘇繡的示範簡報開頭，${zh('苏绣', 'Su1xiu4')}（為 Atlas 撰寫）：</p>
      ${say(M.MODEL, "聽示範簡報", 'lecture')}
      <p>它做了什麼：點出主題，依序給出三個因素（${zh('首先')}、${zh('其次')}、${zh('另外')}），用例子支持它們（一件作品要花好幾個月才繡成；現在還有學校教它），並把這項技藝連到一個觀念（${zh('慢慢做、做到最好的精神')}：慢慢做一件事，並盡力做到最好的價值）。最後以 ${zh('总之')} 作結。</p>
      <p>三分鐘很短。計畫三個因素，各配一個例子，每個再用一句話說明觀念，並準備一句你能背熟的開場白和結語。</p>`,
    cam: { target: [ST.rubric, 0.6, 0.6], az: 0, el: 40, dist: 44 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "五列共十一分",
  },
  {
    kicker: "考試 · 自由作答", title: "自由作答", sub: "四個任務，占一半的分數",
    body: `
      <p class="lede">第一部分有四個任務，占考試的 50%：兩個口說，兩個寫作。</p>
      <table class="data"><tr><th>任務</th><th></th><th>占比</th><th>時間</th></tr>${M.FRQ.map(f => row(f.name, zh(f.zh), `${f.weight}%`, f.time)).join('')}</table>
      <ul>
        <li><b>專題簡報</b>與<b>問答</b>（圖中的紅色）取材自你的課程專題；它們是口說並錄音的。</li>
        <li><b>故事敘述</b>（根據四張圖片說一個故事）和<b>電子郵件回覆</b>（回覆朋友或社區成員）是用打字的，兩種字體皆可，與專題無關。兩項共有 30 分鐘。</li>
      </ul>
      <p>四個任務共通的，用 CED 對每個任務的說法：有邏輯的組織，帶有「增進流暢度的詞語與短語」，以及「多樣的詞彙與語法結構」。這一章的連接詞與結構對這四項都有幫助。</p>`,
    cam: { target: [ST.frq, 1.8, 0.6], az: -8, el: 20, dist: 40 }, lit: 'section', look: {}, scene: 'frq',
    fig: "第一部分的占比",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "中國與它的鄰國。圖釘標出聯合國教科文組織《世界遺產名錄》中四處因藝術與建築而入選的地點。", facts: () => [['places', `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map((s, i) => [`s${i}`, { text: `${s.zh}, ${s.en} (${s.where}): ${s.what}.`, facts: () => [["世界遺產名錄", `${s.year}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.zh}）。`, facts: () => [['here', p.eg]] }])),
  chart: { text: `某市立博物館一年的參觀次數，單位 ${M.VISITS.unit}（萬；假設的資料）。`, facts: () => R.map(([y, v]) => [`${y}`, `${v}`]) },
  low: { text: "圖表中參觀次數最少的一年。", facts: () => [[`${R[M.LOW][0]}`, `${R[M.LOW][1]} ${M.VISITS.unit}`]] },
  high: { text: `參觀次數最多：是最少那年的 ${M.TIMES} 倍，四倍。`, facts: () => [[`${R[M.HIGH][0]}`, `${R[M.HIGH][1]} ${M.VISITS.unit}`]] },
  trend: { text: "某市小學生中參加傳統藝術課（書法、繪畫、民俗音樂）的比例，逐年（假設的資料）。", facts: () => M.TREND.rows.map(([y, v]) => [`${y}`, `${v}%`]) },
  traced: { text: "從第一年起描出的趨勢：一次下滑，然後上升到兩倍。", facts: () => [['from', `${M.TREND.rows[0][1]}%`], ['to', `${M.TREND.rows.at(-1)[1]}% (×${M.DOUBLE})`]] },
  parts: { text: "一場談話的五個部分，隨進行而依序展開：一個引言、三個要點、一個結論。", facts: s => { const g = M.talkU(M.U(s, 'talk')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['now', k < 0 ? "尚無" : `${M.PARTS[k][0]} · ${M.PARTS[k][1]}`]]; } },
  link: { text: "成對的連接詞：每個子句前各一個詞，兩個都需要。", facts: s => { const l = M.LINKS[M.turn(s, 'link', M.LINKS.length).k]; return [['now', l.s], ['means', l.en]]; } },
  measure: { text: "數字、量詞、名詞。量詞（紅色）依種類把名詞（藍色）分類。", facts: s => { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return [['now', `${m.n}${m.m}${m.noun}: ${m.en}`], ['why', m.why]]; } },
  shide: { text: "是……的把已經完成之事的細節（何時、何地、如何）框起來。", facts: s => { const e = M.SHIDE[M.turn(s, 'shide', M.SHIDE.length).k]; return [['now', e.w.join('')], ['detail', e.focus]]; } },
  poem: { text: `${M.POEM.title}，${M.POEM.author}（唐）：四行，每行五個字。第 1、2、4 行押韻；第 3、4 行對仗。`, facts: () => [['rhymes', "光 霜 乡"], ['parallel', "举头 · 低头"]] },
  voice: { text: "這首詩第一行隨時間變化的音高：聲調 2 2 2 4 1，第二個音節之後有一個停頓。", facts: () => [['beats', '2 + 3']] },
  reading: { text: "正在朗讀的音節，及其描出的音高。", facts: s => { const u = M.voiceU(M.U(s, 'voice')), k = Math.min(Math.floor(u * 5), 4); return [['now', `${M.LINE.zh[k]}：聲調 ${M.LINE.tones[k]}`]]; } },
  idiom: { text: `画龙点睛: ${M.IDIOM.means}.`, facts: () => M.IDIOM.zh.map((c, i) => [c, `${pinyin(M.IDIOM.py[i])}: ${M.IDIOM.en[i]}`]) },
  eye: { text: "眼睛：故事中，讓畫上的龍飛起來的那一點。", facts: () => [['story', "历代名画记，9 世紀"]] },
  sources: { text: "旗袍的研究筆記（為 Atlas 撰寫）：左邊是來源，右邊是論點，一一相連。", facts: () => M.RESEARCH.sources.map(([z, en]) => [z, en]) },
  rubric: { text: `專題簡報的 ${M.POINTS} 分，分五列。`, facts: s => { const r = M.ROWS[M.rubricU(M.U(s, 'rubric')).k]; return [[r[0], `${r[1]} points`], ["詢問", r[2]]]; } },
  section: { text: "第一部分：四個自由作答任務，占分數的 50%。", facts: () => M.FRQ.map(f => [f.name, `${f.weight}%`]) },
};
