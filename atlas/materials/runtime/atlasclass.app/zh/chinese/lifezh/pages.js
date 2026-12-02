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
import { listen } from '/zh/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "听") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const pct = M.SURVEY.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('');
const A = Object.fromEntries(M.ASPECT.map(a => [a.key, a]));
const aspectRows = a => `<table class="data">${a.eg.map((e, i) => row(zh(e), a.en[i], one(e))).join('')}</table>`;
const strip = z => ({ target: [ST.aspect, 0.6, z], az: 0, el: 48, dist: 22 });

export const PAGES = [
  {
    kicker: "第 5 章", title: "当代生活", sub: "日常生活怎样变了，什么又保持不变",
    body: `
      <p class="lede">Unit 5 is about life now: school and work, food and health, sport, media, travel. Its interpretive skills are the hardest on the exam: drawing conclusions and inferring what a source only implies.</p>
      <p>The CED asks three questions of the unit:</p>
      <ul>${M.EQ.map(q => `<li>${zh(q)}</li>`).join('')}</ul>
      <p>(How has contemporary life changed in the last twenty years? What impact do cultural values and traditions have on it? What influences how people see what matters?)</p>
      <p>The figure lays the last twenty years on a strip and raises a few markers from them: ${M.EVENTS.map(e => `${zh(e.zh)}, ${e.en}`).join('; ')}. Each one changed daily life: how people pay, talk, travel and watch.</p>
      <p>This is also the unit where the Project Presentation and the Project Q&A come together, and where the grammar of telling what happened (了, 过, 着) and of comparing (比) does most of its work.</p>`,
    cam: { target: [ST.years, 1.6, 0.5], az: -6, el: 26, dist: 58 }, lit: 'e0', look: {}, scene: 'years',
    fig: "一条带子上的二十年",
  },
  {
    kicker: '5.1 · cultural products, practices, perspectives', title: "高考", sub: "全国都为之准备的一场考试",
    body: `
      <p class="lede">${zh('高考', 'gao1kao3')}，全国高等学校入学考试，每年${M.GAOKAO.day}开始，近年来考生超过一千万。</p>
      <p>图中按CED的方式构建它：</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>: ${zh(p.zh, p.py)}, ${p.eg}.</li>`).join('')}</ul>
      <p>考试（蓝色）是产品。习俗是围绕它长出来的：考生的最后一年（${zh('高三')}）全部用来复习，城市让考场附近的街道安静下来，司机提供接送。底下（红色）是解释这两者的观念：${zh('重视教育')}，教育是通向更好生活的道路，对家庭和对学生一样重要。</p>
      <p>一个出色的陈述或问答回答会明确做出这种联系。“学生努力学习”只是描述；“学生为它付出整整一年，因为一个家庭把教育看作孩子的未来”才是解释，这正是文化理解评分项所奖励的。</p>
      <p>这一情境的词：${zh('考试', 'kao3shi4')}（考试）、${zh('成绩', 'cheng2ji4')}（成绩）、${zh('压力', 'ya1li4')}（压力）、${zh('复习', 'fu4xi2')}（复习）、${zh('考上大学', "kao3shang4 da4xue2")}（考上大学）。</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 34, dist: 36 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "立足于一种观念的考试",
  },
  {
    kicker: '5.2 · literary text', title: "读出没有说的话", sub: "一个从不说明原因的故事",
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
      <p>Useful words: ${zh('好像', 'hao3xiang4')} (seem, as if), ${zh('一边……一边……', "yi4bian1 … yi4bian1")} (doing two things at once), ${zh('什么也没说', "shen2me5 ye3 mei2 shuo1")} (said nothing at all).</p>`,
    cam: { target: [ST.story, 2.4, 0], az: -6, el: 8, dist: 22 }, lit: 'story', look: {}, scene: 'story',
    fig: "线索，以及它们暗示的内容",
  },
  {
    kicker: '5.3 · correspondence', title: "一次客气的拒绝", sub: "一封电子邮件所意味着但没有说出的话",
    body: `
      <p class="lede">书信常常委婉地说不。CED指出学生觉得书信难以理解；分段阅读有帮助，知道转折在哪里也有帮助。</p>
      <p>为 Atlas 而写的一封电子邮件，由一位公司经理写给一位申请暑期实习的学生：</p>
      ${both([`发件人：${M.MAIL.from}`, `收件人：${M.MAIL.to}`, `邮件主题：${M.MAIL.subject}`])}
      ${passage([`${M.MAIL.to}同学：`, ...M.MAIL.lines, M.MAIL.from])}
      <p>答案在第${M.MAIL.turn + 1}句（红色）：${zh(M.MAIL.lines[M.MAIL.turn])} 今年的名额已满。它周围的一切（蓝色）都在缓和语气：先是夸奖，后面是承诺。</p>
      <ul>
        <li>${zh('不过', 'bu2guo4')}、${zh('可是', 'ke3shi4')}、${zh('但是', 'dan4shi4')}：转折通常跟在这些词后面。</li>
        <li>${zh('有机会的话', "you3 ji1hui4 de5hua4")}（如果有机会）是客气话，不是承诺：由此推断，李明不应该指望今年有名额。</li>
        <li>像“What is most likely true about Li Ming’s application?”这样的问题要的是实际含义，而不是客气的措辞。</li>
      </ul>`,
    cam: { target: [ST.mail, 2.2, 0], az: 8, el: 8, dist: 20 }, lit: 'mail', look: {}, scene: 'mail',
    fig: "转折，以及它周围的缓和语气",
  },
  {
    kicker: '5.4 · audio and chart', title: "得出结论", sub: "一份调查和一篇报道，对照着读",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set the last questions want something neither source says alone.</p>
      <p>The chart (${M.SURVEY.place}):</p>
      <table class="data"><tr><th>${zh(M.SURVEY.title)}</th><th></th><th>%</th></tr>${pct}</table>
      <p>The report (written for Atlas):</p>
      ${say(M.REPORT, "听报道", 'report')}
      <p>The chart gives the numbers: tutoring ${M.SURVEY.rows[0][2]}%, sports ${M.SURVEY.rows[M.CHART_KEY][2]}% (red). The report gives the reason (${zh('妈妈说高考最重要')}) and the expert’s advice (${zh('每天应该至少运动一个小时')}). Together they support a conclusion: exam pressure leaves students little time for exercise, though exercise could help their studies too.</p>
      <p>A conclusion is right when both sources back it and it claims no more than they do. ‘Students in Hangzhou do not like sports’ goes too far: the student wants to play basketball.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "两个材料共同围绕的那一条",
  },
  {
    kicker: '5.5 · instructional guidance', title: "听懂并照着做", sub: "一堂录音烹饪课",
    body: `
      <p class="lede">“指导性内容”要求你照着只听一两遍的步骤去做。注意听表示顺序的词。</p>
      <p>一位烹饪老师的录音课（为 Atlas 编写），讲的是几乎家家都会做的一道菜 ${zh('西红柿炒鸡蛋', "xi1hong2shi4 chao3 ji1dan4")}（番茄炒蛋）：</p>
      ${say(M.GUIDE.script, "听这堂课", 'announcement')}
      <ol>${M.GUIDE.steps.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>结构就在标记每一步的词里：${zh('第一步', "di4yi1 bu4")}、${zh('第二步', "di4er4 bu4")}、${zh('先', 'xian1')}、${zh('再', 'zai4')}、${zh('最后', 'zui4hou4')}，还有 ${zh('以后', 'yi3hou4')}（之后）和 ${zh('就', 'jiu4')}（然后，马上）：${zh('鸡蛋熟了就盛出来')}，鸡蛋一熟就盛出来。</p>
      <p>题目会问先做什么、加什么（蛋里加盐，最后加糖）、多少（${M.GUIDE.eggs} 个鸡蛋），以及为什么这样做（最后把蛋倒回锅里，这样它才保持嫩）。</p>`,
    cam: { target: [ST.guide - 1.6, 1, 0.4], az: -8, el: 40, dist: 24 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "步骤，按顺序",
  },
  {
    kicker: '5.6 · presentation', title: "一场演讲", sub: "广场舞及其两面",
    body: `
      <p class="lede">“演讲”听力任务是一段有结构的短讲：一个话题、几个要点，常常有两种看法，最后是讲话人自己的观点。</p>
      <p>一位学生的演讲（为 Atlas 编写），主题是 ${zh('广场舞', 'guang3chang3wu3')}，也就是在中国城市的广场和公园里，傍晚随处可见的、随音乐成群跳舞的活动：</p>
      ${say(M.DANCE.script, "听陈述", 'lecture')}
      <p>听它的结构：它是什么；人们为什么跳（${zh('不但能锻炼身体，而且能交朋友')}）；问题（音乐，图中为红色，和邻居，蓝色）；应对办法（规定时间和音量，戴耳机跳舞）；讲话人的观点（${zh('我觉得')}……）。</p>
      <p>结论把一种做法和一种观念联系起来：老年人看重健康和社区生活。关于演讲的考题会问主旨、细节、相反的观点，以及讲话人的结论。</p>`,
    cam: { target: [ST.dance + 1.5, 1.2, -0.5], az: -12, el: 34, dist: 40 }, lit: 'music', look: {}, scene: 'dance',
    fig: "舞者、音乐和邻居",
  },
  {
    kicker: '5.7 · aspect 了', title: "了：完成，或变化", sub: "发生了什么，什么是新的",
    body: `
      <p class="lede">汉语动词不随时态变化。助词说明动作在时间中的位置，而 了 是第一个：动作完成了（红点），结果还在（蓝色）。</p>
      ${aspectRows(A.le)}
      <ul>
        <li>放在动词后面，了 表示动作完成：${zh('我吃了饺子')}。它不是“过去时”：${zh('明天我下了课就去')}（明天下了课，我去）是将来。</li>
        <li>放在句末，了 表示变化，表示出现了新情况：${zh('下雨了')}（开始下雨了），${zh('我十七岁了')}（我十七岁了）。</li>
        <li>否定句去掉 了，用 没：${zh('我没吃饺子')}。</li>
      </ul>
      <p>在“故事叙述”里，了 推动事件向前发展：${zh('他跑了过去，拿起了手机')}。但并不是每个过去的动词都带它：习惯和状态就不用（${zh('小时候我常常去奶奶家')}）。</p>`,
    cam: strip(-6), lit: 'le', look: {}, scene: 'aspect',
    fig: "做完了，现在仍然如此",
  },
  {
    kicker: '5.8 · aspect 过', title: "过：曾经，在以前", sub: "过去发生过的一次经历",
    body: `
      <p class="lede">过 表示这件事至少发生过一次，是在现在之前的某个时候。什么时候不重要，重要的是它发生过。图中把那个点（红色）放在过去（蓝色）的一段时间里的任意位置。</p>
      ${aspectRows(A.guo)}
      <ul>
        <li>${zh('我去过北京')}：我去过北京（我了解它）。${zh('我去了北京')}：我去了北京（是你在讲的那次旅行）。</li>
        <li>否定是 ${zh('没（有）……过')}：${zh('我没吃过臭豆腐', "wo3 mei2 chi1guo5 chou4dou4fu5")}，我从来没吃过臭豆腐。</li>
        <li>疑问：${zh('你去过中国吗？')} 或 ${zh('你去过中国没有？')}</li>
      </ul>
      <p>过 是“项目问答”中比较和经历类问题用的助词：${zh('你吃过……吗？')}（你吃过……吗？）要求用 过 来回答：${zh('我吃过一次，可是……')}</p>`,
    cam: strip(0), lit: 'guo', look: {}, scene: 'aspect',
    fig: "曾经，在现在之前的某个时候",
  },
  {
    kicker: '5.9 · aspect 着', title: "着：正在持续", sub: "在现在前后持续的一种状态",
    body: `
      <p class="lede">着 表示一种状态在持续：门开着，她穿着旗袍。图把它画成一段（红色）跨过现在的时间。台湾写作 ${zh('著')}，所以本书的繁体文字里 ${zh('着')} 写成 著。</p>
      ${aspectRows(A.zhe)}
      <ul>
        <li>着 描述事物的样子，常用在场景里：${zh('墙上挂着一幅画')}（墙上挂着一幅画）。</li>
        <li>它也说明第二个动作的方式：${zh('他笑着说')}（他笑着说），${zh('走着去')}（走着去）。</li>
        <li>着 是状态；在 是正在进行的动作。${zh('她在穿衣服')}：她正在穿衣服。${zh('她穿着旗袍')}：她穿着旗袍。</li>
      </ul>
      <p>在故事里，着 铺陈背景，了 推动事件：${zh('外面下着雨，他打开了门。')} 外面下着雨；他开了门。</p>`,
    cam: strip(6), lit: 'zhe', look: {}, scene: 'aspect',
    fig: "一种状态，在现在前后持续",
  },
  {
    kicker: '5.10 · comparing', title: "做比较", sub: "比、没有……那么、跟……一样",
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
    fig: "一个和另一个相比",
  },
  {
    kicker: '5.11 · the complement of degree', title: "多好，多快", sub: "动词 + 得 + 描述",
    body: `
      <p class="lede">要说某人做某事做得多好、多快，汉语把描述放在动词后面，用 ${zh('得', 'de5')}（红色）连接；这个描述（蓝色）就是它的补语。</p>
      <table class="data">${M.DE.map(d => row(zh(d.w.join('')), pinyin(d.py), d.en)).join('')}</table>
      <ul>
        <li>有宾语时，把动词说两遍，或者把宾语提到前面：${zh('他说中文说得很流利')}，或者 ${zh('他中文说得很流利')}。</li>
        <li>否定词放在 得 后面：${zh('我跑得不快')}，不说 ${zh('我不跑得快')}。</li>
        <li>夸人用它，描述表现也用它：${zh('她唱得非常好')}；${zh('你中文说得真好！')}</li>
      </ul>
      <p>三个助词读音相近，写法不同：${zh('的')} 用在名词前（${zh('我的书')}），${zh('地')} 用在动词前（${zh('慢慢地走')}），${zh('得')} 用在动词后（${zh('走得慢')}）。写作任务中语言运用的评分项会考查这种书写上的区别（正字法）。</p>`,
    cam: { target: [ST.de, 0.6, 0.4], az: 0, el: 42, dist: 26 }, lit: 'de', look: {}, scene: 'de',
    fig: "动词、得，以及怎么样",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "答好项目问答", sub: "九分，四个回答，每个四十秒",
    body: `
      <p class="lede">问答按四项评分：${M.QA.rows.map(([r, p]) => `${r.toLowerCase()} (${p})`).join(', ')}，共 ${M.QA.points} 分。</p>
      <p>一组练习，在一场关于中国某城市饮食与健康的演讲之后：</p>
      ${say(M.QA.intro, "听：开场介绍", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `问题 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>第 3 题（比较）的满分回答：</p>
      ${say(M.QA.model, "听：一个示范回答", 'prompt')}
      ${both([M.QA.model[0][1]])}
      <p>它开头第一句就作答（${zh('跟我们社区比')}），给出研究中的一个例子（${zh('夏天喝绿豆汤')}），用 ${zh('更')} 和 ${zh('很少')} 做比较，最后落在一种观念上（${zh('把健康看成是日常生活的一部分')}）。</p>
      <p>CED 对这项任务的提醒：每个问题都要答完整；不要每次都靠套话（“这个问题问得真好”“让我想一想”）；保持你一开始用的语体；说错了要自己改正，因为学生“在考试中不会因此被扣分”。把 40 秒用满。</p>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "问题越过空缺",
  },
  {
    kicker: "考试 · 口语", title: "口语部分", sub: "准备、陈述、回答",
    body: `
      <p class="lede">第一部分 A 节是口头作答并录音，一共大约十五分钟。图按时钟演示：${M.SPEAK.prep} 分钟准备（蓝色），${M.SPEAK.talk} 陈述，然后四次回答，每次 ${M.SPEAK.answer * 60} 秒（红色）。</p>
      <table class="data">
        <tr><th>题目</th><th>占比</th><th>分数</th><th>时间</th></tr>
        <tr><td>Q1 项目陈述</td><td>${M.SPEAK.share[0]}%</td><td>${M.SPEAK.points[0]}</td><td>${M.SPEAK.prep} 分钟准备，${M.SPEAK.talk} 陈述，可用你的个人项目提示单</td></tr>
        <tr><td>Q2 项目问答</td><td>${M.SPEAK.share[1]}%</td><td>${M.SPEAK.points[1]}</td><td>4 个问题，每个听两遍，每个回答 ${M.SPEAK.answer * 60} 秒</td></tr>
      </table>
      <p>这两项加起来超过整场考试的三分之一。把时间用好的办法：</p>
      <ul>
        <li>在 3 分钟的准备时间里，在你的提示单上给三个因素编号，并为每个因素选一个观念的例子。</li>
        <li>陈述时，把结构大声说出来：${zh('首先……其次……最后……总的来说……')}</li>
        <li>问答时，第一句话直接回答；其余的给出理由和例子。沉默比一点小错误损失更大。</li>
      </ul>`,
    cam: { target: [ST.speak, 0.6, 0], az: 0, el: 40, dist: 36 }, lit: 'clock', look: {}, scene: 'speak',
    fig: "准备、陈述、回答",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  years: { text: "一条带子上的二十年日常生活，上面凸起几个标记。", facts: () => [['from', `${M.YEARS.from}`], ['to', `${M.YEARS.to}`]] },
  ...Object.fromEntries(M.EVENTS.map((e, i) => [`e${i}`, { text: `${e.zh}: ${e.en}.`, facts: () => [['year', `${Math.floor(e.y)}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}：${p.zh}（${pinyin(p.py)}）。`, facts: () => [['here', p.eg]] }])),
  story: { text: "为 Atlas 写的一个短故事。线索是蓝色的；最后一句是红色的，它回答了这些线索，却没有说明原因。", facts: () => [['clues', `sentences ${M.STORY.clue.map(i => i + 1).join(', ')}`], ['implied', M.STORY.meaning]] },
  mail: { text: "为 Atlas 写的一封电子邮件：一次礼貌的拒绝。转折是红色的；它周围的缓和语气是蓝色的。", facts: () => [["答案", `sentence ${M.MAIL.turn + 1}`]] },
  chart: { text: `一项对 ${M.SURVEY.n} 名学生的调查（假设数据）：他们放学后最常做什么。`, facts: () => M.SURVEY.rows.map(([z, en, v]) => [en, `${v}%`]) },
  key: { text: "报道和专家都围绕的那一行：体育。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "听力材料：一位记者和一名学生，为 Atlas 编写。", facts: () => [['lines', `${M.REPORT.length}`]] },
  cook: { text: "一堂录音烹饪课（为 Atlas 编写）：指导性内容。", facts: () => [['eggs', `${M.GUIDE.eggs}`]] },
  steps: { text: "老师给出的步骤，按顺序一一排开。", facts: s => { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['step', k < 0 ? "暂无" : `${k + 1}: ${M.GUIDE.steps[k][1]}`]]; } },
  square: { text: "广场舞：傍晚时分，一群人在公共广场上随着音乐跳舞。", facts: () => [['dancers', `${M.DANCE.rows * M.DANCE.cols}`]] },
  music: { text: "扩音器：音乐是这场演讲围绕的那个问题。", facts: () => [['response', "规定时间和音量；戴耳机跳舞"]] },
  neighbors: { text: "傍晚想要安静的邻居：演讲的另一面。", facts: () => [['complaint', "音乐太吵了"]] },
  ...Object.fromEntries(M.ASPECT.map(a => [a.key, { text: `${a.p} (${pinyin(a.py)}): ${a.name}.`, facts: () => a.eg.map((e, i) => [e, a.en[i]]) }])),
  compare: { text: "两根柱子对比。几种形式：比 表示更……，没有……那么 表示不如，跟……一样 表示相同。", facts: s => { const c = M.COMPARE[M.turn(s, 'compare', M.COMPARE.length).k]; return [['now', c.zh], ['form', c.form]]; } },
  de: { text: "动词 + 得 + 描述：多好，多快，多少。", facts: s => { const d = M.DE[M.turn(s, 'de', M.DE.length).k]; return [['now', d.w.join('')], ['meaning', d.en]]; } },
  people: { text: "对话者（录音）和你。每个问题听两遍；你有40秒回答。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "四个问题，事先从不会看到。其中一个要求做比较。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  clock: { text: "以分钟为刻度的时钟上的口语部分。", facts: () => [['prepare', `${M.SPEAK.prep} min`], ['present', `${M.SPEAK.talk} min`], ['answers', `4 × ${M.SPEAK.answer * 60} 秒`]] },
};
