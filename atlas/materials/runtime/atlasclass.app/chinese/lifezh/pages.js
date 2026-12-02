// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the story, the email, the scripts) is written for
// Atlas, set inside lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves
// it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's
// wording (effective Fall 2026) is quoted where it is quoted.
// Facts: the gaokao starts on June 7 each year and has had more than ten million registered candidates a year recently
// (13.42 million in 2024, Ministry of Education figures as reported by Xinhua); the opener's dates are public record.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = 'Listen') => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const pct = M.SURVEY.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('');
const A = Object.fromEntries(M.ASPECT.map(a => [a.key, a]));
const aspectRows = a => `<table class="data">${a.eg.map((e, i) => row(zh(e), a.en[i], one(e))).join('')}</table>`;
const strip = z => ({ target: [ST.aspect, 0.6, z], az: 0, el: 48, dist: 22 });

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Contemporary life', sub: 'how daily life has changed, and what has stayed',
    body: `
      <p class="lede">Unit 5 is about life now: school and work, food and health, sport, media, travel. Its interpretive skills are the hardest on the exam: drawing conclusions and inferring what a source only implies.</p>
      <p>The CED asks three questions of the unit:</p>
      <ul>${M.EQ.map(q => `<li>${zh(q)}</li>`).join('')}</ul>
      <p>(How has contemporary life changed in the last twenty years? What impact do cultural values and traditions have on it? What influences how people see what matters?)</p>
      <p>The figure lays the last twenty years on a strip and raises a few markers from them: ${M.EVENTS.map(e => `${zh(e.zh)}, ${e.en}`).join('; ')}. Each one changed daily life: how people pay, talk, travel and watch.</p>
      <p>This is also the unit where the Project Presentation and the Project Q&A come together, and where the grammar of telling what happened (了, 过, 着) and of comparing (比) does most of its work.</p>`,
    cam: { target: [ST.years, 1.6, 0.5], az: -6, el: 26, dist: 58 }, lit: 'e0', look: {}, scene: 'years',
    fig: 'Twenty years on a strip',
  },
  {
    kicker: '5.1 · cultural products, practices, perspectives', title: 'The gaokao', sub: 'an exam a whole country gets ready for',
    body: `
      <p class="lede">${zh('高考', 'gao1kao3')}, the national college entrance exam, starts on ${M.GAOKAO.day} every year, and recent years have had more than ten million candidates.</p>
      <p>The figure builds it the CED’s way:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>: ${zh(p.zh, p.py)}, ${p.eg}.</li>`).join('')}</ul>
      <p>The exam (blue) is the product. The practice is what grows around it: candidates’ final year (${zh('高三')}) given over to review, cities quieting the streets near exam sites, drivers offering rides. Underneath (red) is the perspective that explains both: ${zh('重视教育')}, education as the road to a better life, for the family as much as for the student.</p>
      <p>A strong presentation or Q&A answer makes that link explicitly. ‘Students study hard’ describes; ‘students give a whole year to it because a family sees education as its children’s future’ explains, and that is what the cultural-understanding rows reward.</p>
      <p>Words for this context: ${zh('考试', 'kao3shi4')} (exam), ${zh('成绩', 'cheng2ji4')} (results), ${zh('压力', 'ya1li4')} (pressure), ${zh('复习', 'fu4xi2')} (review), ${zh('考上大学', 'kao3shang4 da4xue2')} (get into university).</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 34, dist: 36 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: 'An exam standing on a perspective',
  },
  {
    kicker: '5.2 · literary text', title: 'Reading what is not said', sub: 'a story that never says why',
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam leave the important thing unsaid, and a question asks for it anyway.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines, M.STORY.title)}
      <p>The story never says why Grandma makes so many dumplings. The clues (blue in the figure) are in sentences ${M.STORY.clue.map(i => i + 1).join(' and ')}: she keeps watching the clock, as if waiting for someone, and when the doorbell rings she runs faster than anyone. The last sentence (red) is the answer, given as an action: she says nothing and goes back to make more dumplings. ${M.STORY.meaning}.</p>
      <p>How to answer ‘What can be inferred…?’:</p>
      <ul>
        <li>Find the details that do not explain themselves (why watch the clock?).</li>
        <li>Choose the answer that explains all of them, not one.</li>
        <li>Reject a choice that needs facts the text does not give: nothing says she is ill or that the uncle is unwelcome.</li>
      </ul>
      <p>Useful words: ${zh('好像', 'hao3xiang4')} (seem, as if), ${zh('一边……一边……', 'yi4bian1 … yi4bian1')} (doing two things at once), ${zh('什么也没说', 'shen2me5 ye3 mei2 shuo1')} (said nothing at all).</p>`,
    cam: { target: [ST.story, 2.4, 0], az: -6, el: 8, dist: 22 }, lit: 'story', look: {}, scene: 'story',
    fig: 'The clues, and what they imply',
  },
  {
    kicker: '5.3 · correspondence', title: 'A polite no', sub: 'what an email means but does not say',
    body: `
      <p class="lede">Correspondence often says no softly. The CED notes students find correspondence hard to follow; reading it in chunks helps, and so does knowing where the turn comes.</p>
      <p>An email written for Atlas, from a company manager to a student who applied for a summer internship:</p>
      ${both([`发件人：${M.MAIL.from}`, `收件人：${M.MAIL.to}`, `邮件主题：${M.MAIL.subject}`])}
      ${passage([`${M.MAIL.to}同学：`, ...M.MAIL.lines, M.MAIL.from])}
      <p>The answer is in sentence ${M.MAIL.turn + 1} (red): ${zh(M.MAIL.lines[M.MAIL.turn])} This year’s places are full. Everything around it (blue) softens it: praise first, a promise after.</p>
      <ul>
        <li>${zh('不过', 'bu2guo4')}, ${zh('可是', 'ke3shi4')}, ${zh('但是', 'dan4shi4')}: the turn usually follows one of these.</li>
        <li>${zh('有机会的话', 'you3 ji1hui4 de5hua4')} (if there is a chance) is polite, not a promise: the inference is that Li Ming should not expect a place this year.</li>
        <li>A question such as ‘What is most likely true about Li Ming’s application?’ wants the meaning, not the politeness.</li>
      </ul>`,
    cam: { target: [ST.mail, 2.2, 0], az: 8, el: 8, dist: 20 }, lit: 'mail', look: {}, scene: 'mail',
    fig: 'The turn, and the softening around it',
  },
  {
    kicker: '5.4 · audio and chart', title: 'Drawing a conclusion', sub: 'a survey and a report, read together',
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set the last questions want something neither source says alone.</p>
      <p>The chart (${M.SURVEY.place}):</p>
      <table class="data"><tr><th>${zh(M.SURVEY.title)}</th><th></th><th>%</th></tr>${pct}</table>
      <p>The report (written for Atlas):</p>
      ${say(M.REPORT, 'Listen to the report', 'report')}
      <p>The chart gives the numbers: tutoring ${M.SURVEY.rows[0][2]}%, sports ${M.SURVEY.rows[M.CHART_KEY][2]}% (red). The report gives the reason (${zh('妈妈说高考最重要')}) and the expert’s advice (${zh('每天应该至少运动一个小时')}). Together they support a conclusion: exam pressure leaves students little time for exercise, though exercise could help their studies too.</p>
      <p>A conclusion is right when both sources back it and it claims no more than they do. ‘Students in Hangzhou do not like sports’ goes too far: the student wants to play basketball.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: 'The bar both sources turn on',
  },
  {
    kicker: '5.5 · instructional guidance', title: 'Following instructions', sub: 'a recorded cooking lesson',
    body: `
      <p class="lede">Instructional Guidance asks you to follow steps you only hear once or twice. Listen for the order words.</p>
      <p>A cooking teacher’s recorded lesson (written for Atlas), for a dish nearly every family makes, ${zh('西红柿炒鸡蛋', 'xi1hong2shi4 chao3 ji1dan4')} (tomato and egg):</p>
      ${say(M.GUIDE.script, 'Listen to the lesson', 'announcement')}
      <ol>${M.GUIDE.steps.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>The structure is in the words that mark each step: ${zh('第一步', 'di4yi1 bu4')}, ${zh('第二步', 'di4er4 bu4')}, ${zh('先', 'xian1')}, ${zh('再', 'zai4')}, ${zh('最后', 'zui4hou4')}, and in ${zh('以后', 'yi3hou4')} (after) and ${zh('就', 'jiu4')} (then, right away): ${zh('鸡蛋熟了就盛出来')}, take the eggs out as soon as they are cooked.</p>
      <p>Questions ask what comes first, what to add (salt to the eggs, sugar at the end), how many (${M.GUIDE.eggs} eggs) and why a step is done (the eggs go back in at the end so they stay soft).</p>`,
    cam: { target: [ST.guide - 1.6, 1, 0.4], az: -8, el: 40, dist: 24 }, lit: 'steps', look: {}, scene: 'guide',
    fig: 'The steps, in order',
  },
  {
    kicker: '5.6 · presentation', title: 'A presentation', sub: 'square dancing, and two sides of it',
    body: `
      <p class="lede">The Presentation listening task is a short talk with a structure: a topic, points, often two sides, and the speaker’s own view at the end.</p>
      <p>A student’s presentation, written for Atlas, on ${zh('广场舞', 'guang3chang3wu3')}, the group dancing to music in squares and parks that is a familiar evening sight in Chinese cities:</p>
      ${say(M.DANCE.script, 'Listen to the presentation', 'lecture')}
      <p>Hear the structure: what it is; why people do it (${zh('不但能锻炼身体，而且能交朋友')}); the problem (the music, red in the figure, and the neighbors, blue); the responses (set hours and volume, dancing with headphones); the speaker’s view (${zh('我觉得')}…).</p>
      <p>The conclusion links a practice to a perspective: older people value health and community life. Exam questions on a presentation ask for the main idea, a detail, the opposing view, and the speaker’s conclusion.</p>`,
    cam: { target: [ST.dance + 1.5, 1.2, -0.5], az: -12, el: 34, dist: 40 }, lit: 'music', look: {}, scene: 'dance',
    fig: 'Dancers, music and neighbors',
  },
  {
    kicker: '5.7 · aspect 了', title: '了: done, or changed', sub: 'what happened, and what is new',
    body: `
      <p class="lede">Chinese verbs do not change for tense. Particles say how an action sits in time, and 了 is the first: the action is done (red point), and its result holds (blue).</p>
      ${aspectRows(A.le)}
      <ul>
        <li>After the verb, 了 marks a completed action: ${zh('我吃了饺子')}. It is not ‘past tense’: ${zh('明天我下了课就去')} (tomorrow, once class is over, I’ll go) is future.</li>
        <li>At the end of a sentence, 了 marks a change, a new situation: ${zh('下雨了')} (it has started raining), ${zh('我十七岁了')} (I’m seventeen now).</li>
        <li>The negative drops 了 and uses 没: ${zh('我没吃饺子')}.</li>
      </ul>
      <p>In a Story Narration, 了 carries the events forward: ${zh('他跑了过去，拿起了手机')}. But not every past verb takes it: habits and states don’t (${zh('小时候我常常去奶奶家')}).</p>`,
    cam: strip(-6), lit: 'le', look: {}, scene: 'aspect',
    fig: 'Done, and still true now',
  },
  {
    kicker: '5.8 · aspect 过', title: '过: once, before', sub: 'an experience somewhere in the past',
    body: `
      <p class="lede">过 says the thing has happened at least once, at some time before now. When does not matter; that it happened does. The figure puts the point (red) anywhere on a stretch of past (blue).</p>
      ${aspectRows(A.guo)}
      <ul>
        <li>${zh('我去过北京')}: I have been to Beijing (I know it). ${zh('我去了北京')}: I went to Beijing (on a trip you are telling about).</li>
        <li>The negative is ${zh('没（有）……过')}: ${zh('我没吃过臭豆腐', 'wo3 mei2 chi1guo5 chou4dou4fu5')}, I have never eaten stinky tofu.</li>
        <li>The question: ${zh('你去过中国吗？')} or ${zh('你去过中国没有？')}</li>
      </ul>
      <p>过 is the particle of the Project Q&A’s comparison and experience questions: ${zh('你吃过……吗？')} (Have you ever eaten…?) wants an answer with 过: ${zh('我吃过一次，可是……')}</p>`,
    cam: strip(0), lit: 'guo', look: {}, scene: 'aspect',
    fig: 'Once, some time before now',
  },
  {
    kicker: '5.9 · aspect 着', title: '着: going on', sub: 'a state that holds, around now',
    body: `
      <p class="lede">着 says a state is going on: the door is open, she is wearing a qipao. The figure draws it as a span (red) over now. Taiwan writes it ${zh('著')}, which is why the traditional text in this book shows ${zh('着')} as 著.</p>
      ${aspectRows(A.zhe)}
      <ul>
        <li>着 describes how things are, often in a scene: ${zh('墙上挂着一幅画')} (a painting hangs on the wall).</li>
        <li>It also sets the manner of a second action: ${zh('他笑着说')} (he said, smiling), ${zh('走着去')} (go on foot).</li>
        <li>着 is a state; 在 is an action in progress. ${zh('她在穿衣服')}: she is putting her clothes on. ${zh('她穿着旗袍')}: she has a qipao on.</li>
      </ul>
      <p>In a story, 着 paints the background while 了 moves the events: ${zh('外面下着雨，他打开了门。')} It was raining outside; he opened the door.</p>`,
    cam: strip(6), lit: 'zhe', look: {}, scene: 'aspect',
    fig: 'A state, going on around now',
  },
  {
    kicker: '5.10 · comparing', title: 'Making comparisons', sub: '比, 没有……那么, 跟……一样',
    body: `
      <p class="lede">Compare cultural products, practices and perspectives among distinct communities. The Q&A always invites a comparison, so the grammar for it has to be ready.</p>
      <p>The figure compares two students’ hours of sleep (hypothetical), the thing compared red, the other blue:</p>
      <table class="data">${M.COMPARE.map(c => row(zh(c.zh), c.en, c.form)).join('')}</table>
      <ul>
        <li>${zh('比')} takes the adjective bare, never with ${zh('很')}: ${zh('北京比上海冷')}, not ${zh('北京比上海很冷')}. To say how much, put it after: ${zh('冷得多')} (much colder), ${zh('冷一点儿')} (a little colder).</li>
        <li>The negative of 比 is usually ${zh('没有……（那么）')}: ${zh('我们社区没有那里那么热闹')}.</li>
        <li>Sameness: ${zh('跟……一样')}; difference: ${zh('跟……不一样')}, ${zh('跟……不同')}.</li>
      </ul>
      <p>A comparison earns the cultural-understanding point when it goes past the facts to why: ${zh('在我们社区，大家更重视……；在那里，人们更重视……')}</p>`,
    cam: { target: [ST.compare, 2, 0], az: 0, el: 18, dist: 22 }, lit: 'compare', look: {}, scene: 'compare',
    fig: 'One compared with another',
  },
  {
    kicker: '5.11 · the complement of degree', title: 'How well, how fast', sub: 'verb + 得 + a description',
    body: `
      <p class="lede">To say how well or how fast someone does something, Chinese puts the description after the verb, joined by ${zh('得', 'de5')} (red); the description (blue) is its complement.</p>
      <table class="data">${M.DE.map(d => row(zh(d.w.join('')), pinyin(d.py), d.en)).join('')}</table>
      <ul>
        <li>With an object, say the verb twice or move the object up front: ${zh('他说中文说得很流利')}, or ${zh('他中文说得很流利')}.</li>
        <li>The negative goes after 得: ${zh('我跑得不快')}, not ${zh('我不跑得快')}.</li>
        <li>It is how you praise, and how you describe a performance: ${zh('她唱得非常好')}; ${zh('你中文说得真好！')}</li>
      </ul>
      <p>Three particles sound alike and are written differently: ${zh('的')} before a noun (${zh('我的书')}), ${zh('地')} before a verb (${zh('慢慢地走')}), ${zh('得')} after a verb (${zh('走得慢')}). The writing tasks’ language-control rows count the written difference (orthography).</p>`,
    cam: { target: [ST.de, 0.6, 0.4], az: 0, el: 42, dist: 26 }, lit: 'de', look: {}, scene: 'de',
    fig: 'Verb, 得, and how',
  },
  {
    kicker: '5.12 · the Project Q&A', title: 'The Project Q&A, answered well', sub: 'nine points, four answers, forty seconds each',
    body: `
      <p class="lede">The Q&A is scored on four rows: ${M.QA.rows.map(([r, p]) => `${r.toLowerCase()} (${p})`).join(', ')}, ${M.QA.points} points in all.</p>
      <p>A practice set, after a presentation on food and health in a Chinese city:</p>
      ${say(M.QA.intro, 'Listen: the introduction', 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Question ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>A full-credit answer to question 3, the comparison:</p>
      ${say(M.QA.model, 'Listen: a model answer', 'prompt')}
      ${both([M.QA.model[0][1]])}
      <p>It answers in its first words (${zh('跟我们社区比')}), gives an example from the research (${zh('夏天喝绿豆汤')}), compares with ${zh('更')} and ${zh('很少')}, and ends on a perspective (${zh('把健康看成是日常生活的一部分')}).</p>
      <p>The CED’s warnings for this task: answer all of each question; don’t lean on stock phrases (‘What a good question’, ‘Let me think for a minute’) in every turn; keep the register you started in; and correct yourself when you slip, since students ‘are not penalized for doing so on the exam.’ Use the full 40 seconds.</p>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: 'Questions crossing the gap',
  },
  {
    kicker: 'Exam · speaking', title: 'The speaking section', sub: 'prepare, present, answer',
    body: `
      <p class="lede">Part A of Section I is spoken and recorded, about fifteen minutes in all. The figure runs its clock: ${M.SPEAK.prep} minutes to prepare (blue), ${M.SPEAK.talk} to present, then four answers of ${M.SPEAK.answer * 60} seconds (red).</p>
      <table class="data">
        <tr><th>question</th><th>share</th><th>points</th><th>timing</th></tr>
        <tr><td>Q1 Project Presentation</td><td>${M.SPEAK.share[0]}%</td><td>${M.SPEAK.points[0]}</td><td>${M.SPEAK.prep} min to prepare, ${M.SPEAK.talk} to present, with your Personalized Project Reference</td></tr>
        <tr><td>Q2 Project Q&A</td><td>${M.SPEAK.share[1]}%</td><td>${M.SPEAK.points[1]}</td><td>4 questions, each heard twice, ${M.SPEAK.answer * 60} s per answer</td></tr>
      </table>
      <p>The two together are worth more than a third of the exam. Ways to spend the time well:</p>
      <ul>
        <li>In the 3 minutes of preparation, number your three factors on your reference and pick one example of a perspective for each.</li>
        <li>In the presentation, say the structure out loud: ${zh('首先……其次……最后……总的来说……')}</li>
        <li>In the Q&A, the first sentence answers; the rest give a reason and an example. Silence costs more than a small error.</li>
      </ul>`,
    cam: { target: [ST.speak, 0.6, 0], az: 0, el: 40, dist: 36 }, lit: 'clock', look: {}, scene: 'speak',
    fig: 'Prepare, present, answer',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  years: { text: 'Twenty years of daily life on a strip, a few markers raised from it.', facts: () => [['from', `${M.YEARS.from}`], ['to', `${M.YEARS.to}`]] },
  ...Object.fromEntries(M.EVENTS.map((e, i) => [`e${i}`, { text: `${e.zh}: ${e.en}.`, facts: () => [['year', `${Math.floor(e.y)}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `The ${p.name.toLowerCase()}: ${p.zh} (${pinyin(p.py)}).`, facts: () => [['here', p.eg]] }])),
  story: { text: 'A short story written for Atlas. The clues are blue; the last sentence, red, answers them without saying why.', facts: () => [['clues', `sentences ${M.STORY.clue.map(i => i + 1).join(', ')}`], ['implied', M.STORY.meaning]] },
  mail: { text: 'An email written for Atlas: a polite refusal. The turn is red; the softening around it blue.', facts: () => [['the answer', `sentence ${M.MAIL.turn + 1}`]] },
  chart: { text: `A survey of ${M.SURVEY.n} students (hypothetical): what they most often do after school.`, facts: () => M.SURVEY.rows.map(([z, en, v]) => [en, `${v}%`]) },
  key: { text: 'The row the report and the expert turn on: sports.', facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: 'The audio source: a reporter and a student, written for Atlas.', facts: () => [['lines', `${M.REPORT.length}`]] },
  cook: { text: 'A recorded cooking lesson (written for Atlas): instructional guidance.', facts: () => [['eggs', `${M.GUIDE.eggs}`]] },
  steps: { text: 'The steps the teacher gives, dealt out in order.', facts: s => { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['step', k < 0 ? 'none yet' : `${k + 1}: ${M.GUIDE.steps[k][1]}`]]; } },
  square: { text: 'Square dancing: groups dancing to music in a public square in the evening.', facts: () => [['dancers', `${M.DANCE.rows * M.DANCE.cols}`]] },
  music: { text: 'The loudspeaker: the music is the problem the presentation turns on.', facts: () => [['response', 'set hours and volume; dancing with headphones']] },
  neighbors: { text: 'The neighbors who want quiet in the evening: the other side of the presentation.', facts: () => [['complaint', 'the music is too loud']] },
  ...Object.fromEntries(M.ASPECT.map(a => [a.key, { text: `${a.p} (${pinyin(a.py)}): ${a.name}.`, facts: () => a.eg.map((e, i) => [e, a.en[i]]) }])),
  compare: { text: 'Two bars compared. The forms: 比 for more, 没有……那么 for less, 跟……一样 for the same.', facts: s => { const c = M.COMPARE[M.turn(s, 'compare', M.COMPARE.length).k]; return [['now', c.zh], ['form', c.form]]; } },
  de: { text: 'Verb + 得 + a description: how well, how fast, how much.', facts: s => { const d = M.DE[M.turn(s, 'de', M.DE.length).k]; return [['now', d.w.join('')], ['meaning', d.en]]; } },
  people: { text: 'The interlocutor (recorded) and you. Each question is heard twice; you answer in 40 seconds.', facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: 'The four questions, never seen in advance. One asks for a comparison.', facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  clock: { text: 'The speaking section on a clock of minutes.', facts: () => [['prepare', `${M.SPEAK.prep} min`], ['present', `${M.SPEAK.talk} min`], ['answers', `4 × ${M.SPEAK.answer * 60} s`]] },
};
