// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the poem, the scripts) is set inside
// lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it alone, and
// voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; sources are in model.js's
// header. The CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage } from '../hant.js';
import { listen } from '/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = 'Listen') => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const R = M.VISITS.rows;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Art and creativity', sub: 'what a community makes, keeps and shows',
    body: `
      <p class="lede">Unit 3 asks how art shapes daily life, and what a community’s art says about what it values.</p>
      <p>The CED frames the unit with four questions:</p>
      <ul>${M.QUESTIONS.map(([z, en]) => `<li>${zh(z)} ${en}</li>`).join('')}</ul>
      <p>The figure pins four places on UNESCO’s World Heritage List for their art and architecture:</p>
      <table class="data">${M.SITES.map(s => row(zh(s.zh), pinyin(s.py), `${s.en}, ${s.where}: ${s.what}`, `${s.year}`)).join('')}</table>
      <p>Living arts are on UNESCO’s list of intangible heritage too: ${M.ICH.map(([z, en, y]) => `${zh(z)} (${en}, ${y})`).join(', ')}. The unit’s contexts run from these to fashion and design, literature, and the performing arts.</p>
      <p>The skills it practises: reading data and trends, seeing how a text or talk is built, and, for the Project Presentation, organizing a talk with cohesive devices, using culturally relevant expressions, and researching real examples.</p>`,
    cam: { target: [ST.map + 2, 0, 2], az: 0, el: 64, dist: 92 }, lit: 's0', look: {}, scene: 'map',
    fig: 'Four places of artistic heritage',
  },
  {
    kicker: '3.1 · products, practices, perspectives', title: 'The upside-down 福', sub: 'a New Year door, read three ways',
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art in daily life is full of them.</p>
      <p>Before the Spring Festival, families decorate their doors and windows. The <b>products</b> (blue) are the decorations: a red paper diamond with ${zh('福', 'fu2')} (good fortune) brushed on it, and paper-cuts for the windows, ${zh('窗花', 'chuang1hua1')}. Chinese paper-cut was inscribed on UNESCO’s intangible heritage list in ${M.ICH[0][2]}.</p>
      <p>The <b>practice</b>: many families paste the ${zh('福')} <i>upside down</i>, as the figure turns it. Why? The <b>perspective</b> (red) is in a pun. Upside down is ${zh('倒', 'dao4')}; arrived is ${zh('到', 'dao4')}: the same sound. ${zh('福倒了', 'fu2 dao4 le5')} (fortune is upside down) sounds like ${zh('福到了', 'fu2 dao4 le5')} (fortune has arrived). The door is a wish that the new year brings good fortune to the household.</p>
      <p>On the Project Presentation this is the move that earns cultural understanding: not ‘they put 福 on the door’ (a description), but why it is upside down, and what that says the family hopes for.</p>`,
    cam: { target: [ST.ppp - 0.8, 2.4, 0], az: -14, el: 16, dist: 32 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: 'Fortune arrives upside down',
  },
  {
    kicker: '3.2 · data points', title: 'Reading a chart', sub: 'article and chart: the number the question asks for',
    body: `
      <p class="lede">Identify data points, patterns, and trends. Article and Chart is a reading task type: a text and a chart on one topic.</p>
      <p>The chart (a city museum, hypothetical): ${zh(M.VISITS.title)}. ${zh('万', 'wan4')} is ten thousand, and ${zh('人次', 'ren2ci4')} counts visits, not people (one person visiting twice is two).</p>
      <table class="data"><tr>${R.map(([y]) => `<th>${y}</th>`).join('')}</tr><tr>${R.map(([, v]) => `<td>${v}</td>`).join('')}</tr></table>
      <p>The article beside it (written for Atlas):</p>
      ${passage(M.ARTICLE, '博物馆的新观众')}
      <p>The figure lights the two bars the article compares. ${R[M.LOW][0]} is the lowest, ${R[M.LOW][1]}; ${R[M.HIGH][0]} the highest, ${R[M.HIGH][1]}: ${zh('四倍', 'si4 bei4')}, ${M.TIMES} times as many. Careful with ${zh('倍')}: ${zh('是……的四倍')} means four times as many; ${zh('增加了三倍')} usually means it grew by three times, to four times as many.</p>
      <p>Questions mix the sources: the chart gives the number, the article gives the reason (${zh('夜游博物馆')}: the museum opened in the evenings). And ${zh('一下子', 'yi2xia4zi5')}, all at once, is the article’s word for the jump in ${R[4][0]}.</p>`,
    cam: { target: [ST.bars, 2.6, 0], az: -10, el: 16, dist: 44 }, lit: 'low', look: {}, scene: 'bars',
    fig: 'The fewest visitors, and four times as many',
  },
  {
    kicker: '3.3 · trends', title: 'Describing a trend', sub: 'an audio report with numbers in it',
    body: `
      <p class="lede">Audio reports often carry numbers, and the questions ask what changed and by how much. The figure traces the trend (red) the report describes.</p>
      <p>Listen to the report (written for Atlas; the numbers are hypothetical):</p>
      ${say(M.REPORT, 'Listen to the report', 'report')}
      <table class="data"><tr>${M.TREND.rows.map(([y]) => `<th>${y}</th>`).join('')}</tr><tr>${M.TREND.rows.map(([, v]) => `<td>${v}%</td>`).join('')}</tr></table>
      <p>From ${M.TREND.rows[0][1]}% to ${M.TREND.rows.at(-1)[1]}%: ${zh('翻了一番', 'fan1 le5 yi4 fan1')}, it doubled. The one fall (${zh('下降', 'xia4jiang4')}) is ${M.TREND.rows[2][0]}, and the report gives its cause: classes were suspended (${zh('停课', 'ting2ke4')}).</p>
      <p>The words for change:</p>
      <table class="data">${M.WORDS.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>Percentages are said ‘of a hundred parts’: ${zh('百分之三十')} is 30%. The CED notes that charts are hard early in the course ‘because they do not know the vocabulary’: learn these words before the numbers.</p>`,
    cam: { target: [ST.trend, 2.8, 0], az: 0, el: 6, dist: 28 }, lit: 'traced', look: {}, scene: 'trend',
    fig: 'Doubled, with one dip',
  },
  {
    kicker: '3.4 · organizing structures', title: 'How a talk is built', sub: 'a presentation: first, second, last, in sum',
    body: `
      <p class="lede">Identify organizing and/or rhetorical structures. Presentation is a listening task type: a talk, often by a student, and questions on how it is organized.</p>
      <p>Listen to a student’s talk on Peking opera masks, ${zh('京剧脸谱', 'Jing1ju4 lian3pu3')} (written for Atlas):</p>
      ${say(M.TALK, 'Listen to the presentation', 'lecture')}
      <p>The figure deals out its five parts as the talk reaches each one:</p>
      <table class="data">${M.PARTS.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>The middle point is the masks themselves. The colours tell the audience who a character is:</p>
      <table class="data">${M.MASKS.map(([z, en, means, who]) => row(zh(z), en, means, zh(who))).join('')}</table>
      <p>Structure questions ask what the speaker does first, how the points are ordered, or what an example is for (${zh('比如', 'bi3ru2')}: for example, introduces evidence). The words that open each part are the map: listen for them, and use them yourself.</p>`,
    cam: { target: [ST.talk, 1, 0], az: -8, el: 46, dist: 30 }, lit: 'parts', look: {}, scene: 'talk',
    fig: 'Five parts, in order',
  },
  {
    kicker: '3.5 · cohesive devices', title: 'Linking ideas', sub: 'connectors that come in pairs',
    body: `
      <p class="lede">Use a variety of cohesive devices. The CED warns that students lean on ‘and, but, and because’; Chinese connectors often come in pairs, one in each clause, and using them well is what the organization rows reward.</p>
      <p>The figure lifts the pair (red) around its two clauses:</p>
      <table class="data">${M.LINKS.map(l => row(zh(`${l.a}……${l.b}`), pinyin(l.py), l.en, zh(l.s))).join('')}</table>
      <ul>
        <li>The second word cannot be dropped as English drops it: ${zh('虽然……但是')} keeps both, where English says only although.</li>
        <li>With one subject, the first connector follows it: ${zh('她不但会画画……')}. With two subjects, it goes first: ${zh('不但她会画画，而且她的哥哥也会。')}</li>
        <li>For a sequence of points: ${zh('首先', 'shou3xian1')}, ${zh('其次', 'qi2ci4')}, ${zh('另外', 'ling4wai4')} (in addition), ${zh('最后', 'zui4hou4')}, ${zh('总之', 'zong3zhi1')}.</li>
      </ul>
      ${one('虽然京剧很难懂，但是我很喜欢看。', 'Listen: 虽然……但是')}`,
    cam: { target: [ST.link, 0.6, 0.6], az: 0, el: 42, dist: 46 }, lit: 'link', look: {}, scene: 'link',
    fig: 'A pair of connectors',
  },
  {
    kicker: '3.6 · measure words for art', title: 'A painting, a poem, a pagoda', sub: 'the measure words art needs',
    body: `
      <p class="lede">Chapter 1 met measure words for people, books and animals. Describing art needs its own: number, measure word (red), noun (blue).</p>
      <table class="data">${M.MEASURE.map(m => row(zh(m.n + m.m + m.noun), pinyin(m.py), m.en, m.why)).join('')}</table>
      <p>${zh('这幅画')} (this painting), ${zh('那首诗')} (that poem): a measure word also follows ${zh('这')} and ${zh('那')}. The general ${zh('个')} would be understood, but the right specific word is part of the variety of vocabulary and structures the presentation’s language-control row describes.</p>
      <p>Notice the tone of ${zh('一')} in the pinyin: ${pinyin('yi4')} before ${zh('幅')} and ${zh('首')}, ${pinyin('yi2')} before the fourth tones of ${zh('座')}, ${zh('件')} and ${zh('部')} (Chapter 1’s tone changes).</p>`,
    cam: { target: [ST.measure, 0.6, 0.6], az: 0, el: 42, dist: 26 }, lit: 'measure', look: {}, scene: 'measure',
    fig: 'Measure words for art',
  },
  {
    kicker: '3.7 · 是……的', title: 'When, where, how it was made', sub: '是……的 for a detail of the past',
    body: `
      <p class="lede">Talking about a work of art often means saying when, where or how it was made. When the event is known and the detail is the point, Chinese frames the detail with ${zh('是……的', 'shi4 … de5')}.</p>
      <p>In the figure ${zh('是')} and ${zh('的')} (blue) hold the detail (red) in place:</p>
      <table class="data">${M.SHIDE.map(e => row(zh(e.w.join('')), e.focus, e.en)).join('')}</table>
      <p>The pagoda is real: the wooden pagoda at Yingxian, Shanxi, was built in ${M.PAGODA}, and is the oldest all-wood pagoda standing in China.</p>
      <ul>
        <li>The detail goes between ${zh('是')} and the verb: ${zh('你是什么时候来的？')} When did you come?</li>
        <li>${zh('是')} can be dropped in speech; ${zh('的')} cannot: ${zh('我昨天来的。')}</li>
        <li>For a new event, use ${zh('了')} instead: ${zh('我昨天买了一幅画。')} I bought a painting yesterday. Asked about later, it becomes ${zh('这幅画是在哪儿买的？')}</li>
      </ul>`,
    cam: { target: [ST.shide, 0.6, 0.8], az: 0, el: 44, dist: 44 }, lit: 'shide', look: {}, scene: 'shide',
    fig: 'The detail between 是 and 的',
  },
  {
    kicker: '3.8 · literary text', title: 'A poem’s structure', sub: 'Li Bai, Quiet Night Thoughts',
    body: `
      <p class="lede">Literary Text is a reading task type. Here is one of the best-known poems in the language, by ${zh('李白', 'Li3 Bai2')} (701–762), as the anthology ${zh('唐诗三百首')} prints it:</p>
      ${passage(M.POEM.lines.map((l, i) => `${l}${i % 2 ? '。' : '，'}`), `${M.POEM.title} · ${M.POEM.author}`)}
      <table class="data">${M.POEM.lines.map((l, i) => row(pinyin(M.POEM.py[i]), M.POEM.en[i])).join('')}</table>
      ${one(M.POEM.lines.map((l, i) => `${l}${i % 2 ? '。' : '，'}`).join(''), 'Listen to the poem')}
      <p>Its structure is visible in the figure, four lines of five characters:</p>
      <ul>
        <li><b>Rhyme</b> (red): lines 1, 2 and 4 end in the same final, ${pinyin('guang1')}, ${pinyin('shuang1')}, ${pinyin('xiang1')}.</li>
        <li><b>Parallelism</b> (blue): lines 3 and 4 open with the same shape, ${zh('举头')} (raise the head) and ${zh('低头')} (lower the head), and the moon above turns into home far away.</li>
        <li><b>The turn</b>: the moonlight mistaken for frost (lines 1–2) becomes homesickness (3–4).</li>
      </ul>
      <p>Older editions read ${zh('看月光')} and ${zh('望山月')}; the version above is the one schoolchildren learn. On the exam, a literary text’s questions ask about mood and attitude as well as facts: here, a traveller’s longing for home (${zh('思故乡')}).</p>`,
    cam: { target: [ST.poem, 0.4, 0.2], az: 0, el: 60, dist: 30 }, lit: 'poem', look: {}, scene: 'poem',
    fig: 'Rhyme and parallel lines',
  },
  {
    kicker: '3.9 · rate and intonation', title: 'Reading aloud', sub: 'tones and the pause in a line',
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation patterns. The presentation’s delivery row asks for pacing and intonation the audience can follow.</p>
      <p>The graph paper plots the first line of the poem as it is read: each syllable’s tone (Chapter 1’s pitch scale), traced in red, and a pause (blue) after the second syllable.</p>
      <p>${zh(M.LINE.zh.join(''))}: ${pinyin(M.POEM.py[0])}, tones ${M.LINE.tones.join(' ')}. Five-character lines are read in two beats, two syllables and then three: ${zh('床前')} / ${zh('明月光')}.</p>
      <ul>
        <li>Keep each tone whole even when you speed up; it is the tones that let a listener follow a fast speaker.</li>
        <li>Pause at the joints of meaning, not mid-phrase: after ${zh('首先')}, after a topic, before ${zh('但是')}.</li>
        <li>A steady rate beats a fast one: the delivery row asks that the audience can follow you without effort.</li>
      </ul>
      ${one('床前明月光', 'Listen: line 1')}`,
    cam: { target: [ST.voice, 2.7, 0], az: 0, el: 6, dist: 30 }, lit: 'reading', look: {}, scene: 'voice',
    fig: 'Two beats, then three',
  },
  {
    kicker: '3.10 · idiomatic expressions', title: 'Painting the dragon’s eyes', sub: 'four-character idioms about art',
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Chinese has thousands of four-character idioms, ${zh('成语', 'cheng2yu3')}, many with a story behind them.</p>
      <p>${zh('画龙点睛', 'hua4 long2 dian3 jing1')}: paint a dragon, dot its eyes. A ninth-century history of painting tells of the painter ${zh('张僧繇', 'Zhang1 Seng1yao2')}, who painted dragons on a temple wall without eyes, saying that if he dotted them they would fly away. People thought it nonsense and insisted; he dotted two, and those two flew off in thunder, while the eyeless ones stayed on the wall. The idiom now means ${M.IDIOM.means}.</p>
      <p>The figure lights the four characters in turn; the last, the eye ${zh('睛')}, is the point.</p>
      <table class="data">${M.MORE.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>Used well, one idiom lifts a presentation: ${zh('这幅画的颜色很简单，可是那一点红色真是画龙点睛。')} (The painting’s colours are simple, but that one touch of red really brings it to life.) Used wrongly, it stands out; choose one or two you are sure of.</p>`,
    cam: { target: [ST.idiom, 0.8, 0.6], az: 0, el: 40, dist: 28 }, lit: 'eye', look: {}, scene: 'idiom',
    fig: 'The eye brings the dragon to life',
  },
  {
    kicker: '3.11 · research', title: 'Researching a topic', sub: 'every claim tied to a source',
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The Project Presentation rewards what you found, not what you assumed.</p>
      <p>The CED names the habit to avoid: students ‘often use generalizations, personal anecdotes, and even stereotypes rather than researched examples’, and it suggests credible sources: reputable news outlets, cultural institutions, government, and authentic media from the target culture.</p>
      <p>The figure ties each claim about the qipao (${zh('旗袍', 'qi2pao2')}) to its source (notes written for Atlas):</p>
      <table class="data">${M.RESEARCH.claims.map(([z, en], i) => row(zh(z), en, `${zh(M.RESEARCH.sources[i][0])} · ${M.RESEARCH.sources[i][1]}`)).join('')}</table>
      <p>A claim with no tie, like ${zh(M.RESEARCH.weak)} (${M.RESEARCH.weakEn}), is a generalization, and a wrong one: it costs the cultural-understanding row.</p>
      <p>Cite as you speak: ${zh('根据……', 'gen1ju4')} (according to), ${zh('……的文章说', 'de5 wen2zhang1 shuo1')} (…’s article says), ${zh('我在……上看到', 'wo3 zai4 … shang4 kan4dao4')} (I saw on…).</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 20, dist: 38 }, lit: 'sources', look: {}, scene: 'research',
    fig: 'Claims tied to sources',
  },
  {
    kicker: '3.12 · the Project Presentation', title: 'The Project Presentation', sub: `${M.PREP} minutes to prepare, ${M.SPEAK} to speak, ${M.POINTS} points`,
    body: `
      <p class="lede">The exam’s first question, 20% of the score. You research the topic released in the Course Project Packet in January, submit an outline (your Personalized Project Reference), and on exam day have ${M.PREP} minutes to prepare and ${M.SPEAK} to present, with it in front of you.</p>
      <p>The ${M.POINTS} points, row by row (the figure lights each):</p>
      <table class="data">${M.ROWS.map(([n, p, w]) => row(n, `${p}`, w)).join('')}</table>
      <p>Listen to the opening of a model talk on Suzhou embroidery, ${zh('苏绣', 'Su1xiu4')} (written for Atlas):</p>
      ${say(M.MODEL, 'Listen to the model', 'lecture')}
      <p>What it does: it names the topic, gives three factors in order (${zh('首先')}, ${zh('其次')}, ${zh('另外')}), supports them with examples (a work takes months to stitch; there are schools for it now), and links the practice to a perspective (${zh('慢慢做、做到最好的精神')}: the value of doing a thing slowly and as well as it can be done). Then it closes with ${zh('总之')}.</p>
      <p>Three minutes is short. Plan three factors with one example each, a sentence on perspective for each, and an opening and closing line you know by heart.</p>`,
    cam: { target: [ST.rubric, 0.6, 0.6], az: 0, el: 40, dist: 44 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: 'Eleven points in five rows',
  },
  {
    kicker: 'Exam · free response', title: 'The free response', sub: 'four tasks, half the score',
    body: `
      <p class="lede">Section I is four tasks, 50% of the exam: two spoken, two written.</p>
      <table class="data"><tr><th>task</th><th></th><th>weight</th><th>time</th></tr>${M.FRQ.map(f => row(f.name, zh(f.zh), `${f.weight}%`, f.time)).join('')}</table>
      <ul>
        <li>The <b>Project Presentation</b> and <b>Q&amp;A</b> (red in the figure) draw on your course project; they are spoken and recorded.</li>
        <li>The <b>Story Narration</b> (a story from four pictures) and the <b>Email Response</b> (a reply to a friend or a member of the community) are typed, in either script, and have nothing to do with the project. You have 30 minutes for both.</li>
      </ul>
      <p>What the four share, in the CED’s words for every task: a logical organization with ‘words and phrases that enhance the flow’, and ‘a variety of vocabulary and grammatical structures’. This chapter’s connectors and structures serve all four.</p>`,
    cam: { target: [ST.frq, 1.8, 0.6], az: -8, el: 20, dist: 40 }, lit: 'section', look: {}, scene: 'frq',
    fig: 'Section I by weight',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: 'China and its neighbours. The pins mark four places on UNESCO’s World Heritage List for their art and architecture.', facts: () => [['places', `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map((s, i) => [`s${i}`, { text: `${s.zh}, ${s.en} (${s.where}): ${s.what}.`, facts: () => [['World Heritage List', `${s.year}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `The ${p.name.toLowerCase()} (${p.zh}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `A city museum’s visits a year, in ${M.VISITS.unit} (tens of thousands; hypothetical).`, facts: () => R.map(([y, v]) => [`${y}`, `${v}`]) },
  low: { text: 'The fewest visits in the chart.', facts: () => [[`${R[M.LOW][0]}`, `${R[M.LOW][1]} ${M.VISITS.unit}`]] },
  high: { text: `The most visits: ${M.TIMES} times the fewest, 四倍.`, facts: () => [[`${R[M.HIGH][0]}`, `${R[M.HIGH][1]} ${M.VISITS.unit}`]] },
  trend: { text: 'The share of a city’s primary pupils in a traditional-arts class (calligraphy, painting, folk music), a year at a time (hypothetical).', facts: () => M.TREND.rows.map(([y, v]) => [`${y}`, `${v}%`]) },
  traced: { text: 'The trend traced from the first year: one dip, then a rise to double.', facts: () => [['from', `${M.TREND.rows[0][1]}%`], ['to', `${M.TREND.rows.at(-1)[1]}% (×${M.DOUBLE})`]] },
  parts: { text: 'A talk’s five parts, dealt as they are reached: an introduction, three points, a conclusion.', facts: s => { const g = M.talkU(M.U(s, 'talk')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['now', k < 0 ? 'none yet' : `${M.PARTS[k][0]} · ${M.PARTS[k][1]}`]]; } },
  link: { text: 'A paired connector: one word before each clause, both needed.', facts: s => { const l = M.LINKS[M.turn(s, 'link', M.LINKS.length).k]; return [['now', l.s], ['means', l.en]]; } },
  measure: { text: 'Number, measure word, noun. The measure word (red) sorts the noun (blue) by kind.', facts: s => { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return [['now', `${m.n}${m.m}${m.noun}: ${m.en}`], ['why', m.why]]; } },
  shide: { text: '是……的 frames the detail (when, where, how) of something already done.', facts: s => { const e = M.SHIDE[M.turn(s, 'shide', M.SHIDE.length).k]; return [['now', e.w.join('')], ['detail', e.focus]]; } },
  poem: { text: `${M.POEM.title}, by ${M.POEM.author} (Tang): four lines of five characters. Lines 1, 2 and 4 rhyme; lines 3 and 4 are parallel.`, facts: () => [['rhymes', '光 霜 乡'], ['parallel', '举头 · 低头']] },
  voice: { text: 'The poem’s first line as pitch over time: tones 2 2 2 4 1, with a pause after the second syllable.', facts: () => [['beats', '2 + 3']] },
  reading: { text: 'The syllable being read, its pitch traced.', facts: s => { const u = M.voiceU(M.U(s, 'voice')), k = Math.min(Math.floor(u * 5), 4); return [['now', `${M.LINE.zh[k]}: tone ${M.LINE.tones[k]}`]]; } },
  idiom: { text: `画龙点睛: ${M.IDIOM.means}.`, facts: () => M.IDIOM.zh.map((c, i) => [c, `${pinyin(M.IDIOM.py[i])}: ${M.IDIOM.en[i]}`]) },
  eye: { text: 'The eye: in the story, the dot that made the painted dragon fly.', facts: () => [['story', '历代名画记, 9th century']] },
  sources: { text: 'Research notes on the qipao (written for Atlas): sources on the left, claims on the right, each tied.', facts: () => M.RESEARCH.sources.map(([z, en]) => [z, en]) },
  rubric: { text: `The Project Presentation’s ${M.POINTS} points in five rows.`, facts: s => { const r = M.ROWS[M.rubricU(M.U(s, 'rubric')).k]; return [[r[0], `${r[1]} points`], ['asks for', r[2]]]; } },
  section: { text: 'Section I: four free-response tasks, 50% of the score.', facts: () => M.FRQ.map(f => [f.name, `${f.weight}%`]) },
};
