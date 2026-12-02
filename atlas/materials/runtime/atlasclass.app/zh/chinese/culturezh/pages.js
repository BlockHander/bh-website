// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the ad, the column, the scripts) is written for Atlas,
// set inside lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it
// alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's wording
// (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage } from '../hant.js';
import { listen } from '/zh/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "听") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const T = t => `<span lang="zh-Hant">${t}</span>`;
const H = t => `<span lang="zh-Hans">${t}</span>`;   // simplified alone, where the page sets the traditional beside it itself

export const PAGES = [
  {
    kicker: "第 2 章", title: "语言与文化", sub: "一种语言，两套文字，以及词语里面的文化",
    body: `
      <p class="lede">Unit 2 asks how a language and the culture that speaks it shape each other, and how both change.</p>
      <p>The CED’s essential questions:</p>
      <ul>${M.ESSENTIAL.map(([z, en]) => `<li>${zh(z)} ${en}</li>`).join('')}</ul>
      <p>The figure starts with the most visible change of all. Mainland China simplified hundreds of characters in the 1950s and 1960s, and Malaysia’s Chinese schools and Singapore (too small for this map’s tiles) write the simplified forms (red): ${H('汉字')}. Taiwan and Hong Kong (blue), and Macau, kept the traditional ones: ${T('漢字')}. It is one language either way, read aloud the same: hànzì, Chinese characters.</p>
      <p>The unit’s reading and listening practice four task types: Audio Report, Conversation, Article and Promotional Material, with two learning objectives, the <b>audience</b> a text is for and its <b>point of view, tone or attitude</b>. Its writing builds toward the Email Response and the Story Narration: register, idioms, organization and the written conventions of Chinese, its characters and punctuation.</p>
      <p>Characters come first, because they are the convention every written answer is read in.</p>`,
    cam: { target: [ST.map, 0, 0], az: 0, el: 64, dist: 72 }, lit: 'p0', look: {}, scene: 'map',
    fig: "各种文字在哪里书写",
  },
  {
    kicker: '2.1 · how characters are built', title: "两个意思合成第三个", sub: "会意字",
    body: `
      <p class="lede">Use standard conventions of written language. In Chinese the first convention is the character itself, and characters are built from parts.</p>
      <p>A few characters put two meanings side by side to make a third. In the figure, two part tiles (red) slide together and the whole character (blue) rises:</p>
      <table class="data">${M.IDEO.map(c => row(zh(c.parts.join(' + ')), c.glosses.join(' + '), `= ${zh(c.ch)}`, pinyin(c.py), c.en)).join('')}</table>
      <p>A woman with a child is good; the sun and the moon together are bright; a person leaning on a tree is resting. These are the explanations the characters have been taught with for centuries, and they make good memory hooks, though they are not how most characters work (the next page).</p>
      <p>Parts change shape to fit: 人 (person) becomes ${zh('亻')} on the left of a character, 水 (water) becomes ${zh('氵')}, 心 (heart) becomes ${zh('忄')}. Knowing these left-hand forms lets you see the parts in a character you have never met.</p>`,
    cam: { target: [ST.build, 0.6, 0.6], az: 0, el: 48, dist: 18 }, lit: 'whole', look: {}, scene: 'build',
    fig: "两个部件，一个字",
  },
  {
    kicker: '2.2 · meaning and sound', title: "一个形旁和一个声旁", sub: "形声字",
    body: `
      <p class="lede">大多数汉字（按通常的估计，超过80%）由一个提示意义的部分，即部首（形旁），和一个提示读音的部分（声旁）合成。</p>
      <ul>${M.PHONO.map(c => `<li>${zh(c.ch)} ${pinyin(c.py)} (${c.en}) = ${H(c.rad)} (${c.radEn}) + ${H(c.snd)} (${pinyin(c.sndPy)}).</li>`).join('')}</ul>
      <p>在${zh('妈')}里，声旁的读音几乎还是一样的（mǎ、mā）。在${zh('河')}里，它已经变了（kě、hé）：这个提示很古老，几百年来读音已经变了。</p>
      <p>图中把共用一个声旁${zh('青')} ${pinyin(M.QING.py)}（蓝色）的四个字排在一起，依次点亮每个部首（红色）：</p>
      <table class="data">${M.QING.rows.map(r => row(`${H(r.rad)} + ${H('青')}`, r.radEn, `= ${zh(r.ch)}`, pinyin(r.py), r.en)).join('')}</table>
      <p>这四个字都读 qing，只是声调不同，而部首告诉你它属于哪个领域：清用水，晴用日，请用言，情用心。字典是按部首排序的（1716年的《康熙字典》用了${M.COMMON.radicals}个）。1988年的一份常用字表列出了${M.COMMON.common.toLocaleString('en-US')}个常用字和${M.COMMON.less.toLocaleString('en-US')}个次常用字。</p>
      <p>考试时你是打字，所以是从候选字中选字而不是写字，但部件能帮你在待选的列表里区分${zh('请')}和${zh('情')}。</p>`,
    cam: { target: [ST.sound + 0.6, 0.6, 0], az: 0, el: 56, dist: 34 }, lit: 'q2', look: {}, scene: 'sound',
    fig: "一个声旁，四个部首",
  },
  {
    kicker: '2.3 · simplified and traditional', title: "简体与繁体", sub: "改动一个部件，所有带它的字都跟着变",
    body: `
      <p class="lede">简化并不是一个字一个字地重画。很多简化是简化某个部件，凡是带这个部件的字都跟着变了。</p>
      <p>图中，每个繁体部件（蓝色）旁边是它变成的简体形式（红色）：</p>
      <table class="data">${M.SIMP.map(r => row(`${T(r.trad)} → ${H(r.simp)}`, r.en, r.eg.map(e => `${T(e[0])} → ${H(e[1])} ${pinyin(e[2])}, ${e[3]}`).join('<br>'))).join('')}</table>
      <p>所以，一旦你知道${T('言')} → ${H('讠')}，就能把${T('說話')}读成${H('说话')}，把${T('請')}读成${H('请')}。许多常用字根本没变：${zh('人')}、${zh('大')}、${zh('中')}、${zh('好')}、${zh('家')}。</p>
      <p>考试的要求：</p>
      <ul>
        <li>每份阅读材料和音频文稿都同时给出两种字形；读你学的那一种。</li>
        <li>两种都可以写，但要统一：一份答案里${H('说')}和${T('話')}混用，会显得对书面规范控制不严。</li>
        <li>在本书中，可以在任何一篇阅读下面打开繁体形式来对照。</li>
      </ul>`,
    cam: { target: [ST.simp + 1.4, 0.6, 0], az: 0, el: 56, dist: 28 }, lit: 's0', look: {}, scene: 'simp',
    fig: "一个部件，前后对照",
  },
  {
    kicker: '2.4 · intended audience', title: "写给谁看？", sub: "宣传材料和它的受众",
    body: `
      <p class="lede">Determine the intended audience. Promotional Material (an ad, a flyer, a web page that invites or sells) usually says who it wants, if you read the small lines.</p>
      <p>This ad was written for Atlas (the camp is hypothetical):</p>
      ${passage(M.AD.lines)}
      <p>The audience lines are lit red: line 2, ${zh('你是在海外长大的华裔青少年吗？')} (Are you a teenager of Chinese descent who grew up abroad?), and line 4: students aged ${M.AD.ages[0]} to ${M.AD.ages[1]} who speak a little Chinese. ${zh('寻根', 'xun2gen1')}, ‘seeking roots’, in the title says the same thing in two characters.</p>
      <p>Audience questions on the exam read like this: ‘For whom is the advertisement intended?’ The wrong choices are people the ad mentions without addressing (the parents whose hometown it is) or people near the audience (any student of Chinese; adult travellers). Read the details as a reader would act on them: ${M.AD.fee.toLocaleString('en-US')} yuan, airfare not included, sign up by May 1.</p>
      <p>A cultural reference to explain, as the CED asks: ${zh('粽子', 'zong4zi5')} are sticky-rice parcels wrapped in leaves, made for the Dragon Boat Festival, ${zh('端午节')}. ${zh('欲报从速')} is a set phrase of ads: if you want to sign up, hurry.</p>`,
    cam: { target: [ST.read - 5, 2.6, 0], az: -6, el: 8, dist: 20 }, lit: 'ad', look: {}, scene: 'read',
    fig: "点明读者的句子",
  },
  {
    kicker: '2.5 · point of view and tone', title: "作者怎么想？", sub: "一篇文章：先陈述一种看法，再回应另一种",
    body: `
      <p class="lede">Determine the point of view, perspective, tone or attitude. Opinion pieces often state someone else’s view first, then turn.</p>
      <p>This column was written for Atlas:</p>
      ${passage(M.COLUMN.lines, M.COLUMN.title)}
      <p>Sentence ${M.COLUMN.other[0] + 1} (blue) is the parents’ worry: that online language makes children’s essays careless. Sentence ${M.COLUMN.own[0] + 1}, ${zh('我却不这么看')} (but I don’t see it that way), is the turn, and everything after it (red) is the writer’s own view: language is alive, and online words can make Chinese livelier, as long as students know which words suit which occasion.</p>
      <p>Words that signal the turn: ${zh('却', 'que4')}, ${zh('但是', 'dan4shi4')}, ${zh('不过', 'bu2guo4')}, ${zh('其实', 'qi2shi2')} (actually). Words that set the tone: ${zh('担心')} (worried), ${zh('支持')} (support), ${zh('反对')} (oppose), ${zh('怀疑')} (doubtful), ${zh('乐观')} (optimistic).</p>
      <p>On the exam the question is in English (‘What is the writer’s attitude toward online language?’) and the choices are words like supportive, critical, worried, indifferent. The key is the writer’s view, not a view the writer reports.</p>`,
    cam: { target: [ST.read + 5, 2.6, 0], az: 6, el: 8, dist: 20 }, lit: 'column', look: {}, scene: 'read',
    fig: "转折，以及转折之后的观点",
  },
  {
    kicker: '2.6 · conversation', title: "一段对话", sub: "听出态度：春联和倒贴的“福”",
    body: `
      <p class="lede">对话是一种听力题型：两个人交谈，题目问谈的是什么、各自说了什么，以及他们的感受。</p>
      <p>听两个学生在春节前一周的谈话（为 Atlas 而写）：</p>
      ${say(M.TALK, "听对话")}
      <p>图中展示了他们在谈论什么。${zh('春联', 'chun1lian2')}是春联：写在红纸上、贴在门两边的两句对仗的吉祥话，门上方还有一幅横批，${zh('横批', 'heng2pi1')}。然后是单独一个字${zh('福', 'fu2')}（好运），倒着贴，女孩解释了其中的谐音：${zh('倒', 'dao4')}（倒）听起来像${zh('到', 'dao4')}（到），所以“福倒了”听起来就像“福到了”。</p>
      <p>态度藏在小词里：马克对自己的书法很谦虚（${zh('写得不好看')}），松了口气又很期待（${zh('太好了！')}），并且乐于学到新东西（${zh('原来是这样！')}：原来如此！）。CED对对话题的建议：听之前，先知道每个问题问什么，这样细节出现时你才能抓住。</p>`,
    cam: { target: [ST.door, 3.2, 0], az: -10, el: 10, dist: 22 }, lit: 'fu', look: {}, scene: 'door',
    fig: "春联，以及翻过来的“福”",
  },
  {
    kicker: '2.7 · audio report', title: "一段音频报道", sub: "打拼音，却忘了怎么写字",
    body: `
      <p class="lede">Audio Report is the other listening task type of this unit: a news-style report, often with a voice or two besides the reporter.</p>
      <p>Listen (written for Atlas; the survey is hypothetical):</p>
      ${say(M.REPORT, "听报道", 'report')}
      <p>The figure shows how most people now write Chinese: they type the pinyin (blue), without tones, and pick the character from a list of everything with that sound. Typing ${M.INPUT.py} offers ${M.INPUT.cands.map(c => zh(c)).join(' ')}; to write ${zh(M.INPUT.word)} you pick ${zh(M.INPUT.cands[M.INPUT.want])} (red).</p>
      <p>The report’s topic is a side effect: ${zh('提笔忘字', "ti2 bi3 wang4 zi4")}, picking up a pen and forgetting a character. The question ‘What does 提笔忘字 most likely mean?’ is answered from the report’s own explanation (working out words from context), which follows it at once: ${zh('拿起笔来，却想不起一个常用字怎么写')}.</p>
      <p>Points of view: the student admits it happens to him; the teacher is not too worried (${zh('不必太担心')}). For the exam, the same skill: you type your Story Narration and Email Response this way, so read the candidate list with care, and reread for the right character with the right sound.</p>`,
    cam: { target: [ST.input, 0.6, 0], az: 0, el: 50, dist: 18 }, lit: 'cands', look: {}, scene: 'input',
    fig: "输入 qing，选出请",
  },
  {
    kicker: '2.8 · register', title: "你和您", sub: "你、您，以及人们的称呼",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. Chinese marks respect in the pronoun and, even more, in how you name someone.</p>
      <p>The figure sets a distance for each person you speak to: close for an equal, wide (red) for someone older or in authority:</p>
      <table class="data">${M.REG.map(r => row(r.to, zh(r.zh), r.formal ? "您：尊敬" : "你：普通")).join('')}</table>
      <ul>
        <li>${zh('您', 'nin2')} is the respectful you: for teachers, a friend’s parents, older people, customers. ${zh('你', 'ni3')} is for friends, classmates and anyone younger.</li>
        <li>Address people by title, not by given name. A teacher is surname + ${zh('老师')}; a man you don’t know well, surname + ${zh('先生')}.</li>
        <li>Children call their parents’ friends ${zh('叔叔')} and ${zh('阿姨')}, as if family (Chapter 1).</li>
      </ul>
      <table class="data">${M.TITLES.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>On the Email Response, the writer sets the register: a reply to a principal takes ${zh('您')} and a formal closing; a reply to a friend takes ${zh('你')}. The rubric’s language-control row checks that you keep it the whole way through. ${one('王老师，您好！谢谢您的帮助。', "听：对老师说")}</p>`,
    cam: { target: [ST.register, 1.6, 0], az: 0, el: 20, dist: 22 }, lit: 'register', look: {}, scene: 'register',
    fig: "称呼里的距离",
  },
  {
    kicker: '2.9 · idioms', title: "四字成语", sub: "成语：四个字里的一个故事",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Chinese has thousands of ${zh('成语', 'cheng2yu3')}, set phrases, mostly of four characters, many from classical stories.</p>
      <p>The figure glosses each character in turn (red), then gives the meaning of the whole (blue). The whole is rarely the sum:</p>
      <table class="data">${M.IDIOMS.map(i => row(zh(i.zh), pinyin(i.py), i.gl.join(' · '), i.en)).join('')}</table>
      <ul>${M.IDIOMS.filter(i => i.src).map(i => `<li>${zh(i.zh)}：出自《${i.src}》。</li>`).join('')}</ul>
      <p>The rubrics for the Story Narration and the Email Response list ‘culturally relevant expressions’ under language control: one well-placed idiom shows range. Use one you are sure of, in the right place: ${zh('我们去中国的时候要入乡随俗。')} (When we go to China we should follow local customs.) ${zh('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')} (Cycling to school is exercise and good for the environment: two gains in one.)</p>`,
    cam: { target: [ST.idiom, 0.4, 0.8], az: 0, el: 48, dist: 20 }, lit: 'idiom', look: {}, scene: 'idiom',
    fig: "逐字解释，再说整体",
  },
  {
    kicker: '2.10 · punctuation', title: "汉语标点", sub: "全角标点，以及英语页面所没有的两个",
    body: `
      <p class="lede">Punctuation counts among the written conventions. Chinese marks each take a full character’s space, and two have no English equal.</p>
      <p>${zh(M.PUNCT.tokens.join(''))} I like <i>Journey to the West</i>, <i>Dream of the Red Chamber</i> and <i>Water Margin</i> best. The figure raises its marks (red) one kind at a time:</p>
      <table class="data">${M.LIST.map(([m, z, en]) => row(zh(m), zh(z), en)).join('')}</table>
      <ul>
        <li>The <b>enumeration comma</b> ${zh('、')} separates items in a list; the ordinary comma ${zh('，')} separates clauses.</li>
        <li><b>Title marks</b> ${zh('《》')} go round the name of a book, film, song or newspaper, where English uses italics.</li>
        <li>The full stop is a small circle, ${zh('。')}, not a dot.</li>
      </ul>
      <p>When you type, the Chinese input method gives you these marks; switching to English mid-sentence gives you a narrow comma and a dot. Graders read a response with no punctuation, or with English marks throughout, as weaker control of written conventions.</p>`,
    cam: { target: [ST.punct, 0.4, 0.8], az: 0, el: 48, dist: 46 }, lit: 'punct', look: {}, scene: 'punct',
    fig: "标点，逐类展示",
  },
  {
    kicker: '2.11 · the email', title: "电子邮件的各部分", sub: "称呼、开头、正文、结尾、署名",
    body: `
      <p class="lede">The Email Response asks you to reply to an email from a friend or a member of the community. The parts of a Chinese email are fixed, and the rubric’s organization row looks for them: a top score includes ‘a greeting and closing’.</p>
      <p>The figure deals them out in order (red is the part being set):</p>
      <table class="data">${M.EMAIL.map(e => row(e.part, zh(e.zh), e.en)).join('')}</table>
      <p>Two registers, the same frame:</p>
      <ul>
        <li>To a teacher: ${zh('王老师：')} / ${zh('您好！')} … ${zh('此致')} on one line, ${zh('敬礼')} on the next, then ${zh("学生 马克")}. 此致敬礼 is the formal ‘respectfully yours’.</li>
        <li>To a friend: ${zh('小美：')} / ${zh('你好！')} … ${zh('祝好！')} or ${zh('祝你快乐！')}, then your name.</li>
      </ul>
      <p>Organization inside the body counts too: open by responding to the email (${zh('谢谢你的邮件')}, ${zh('收到你的邮件很高兴')}), answer each question in its own paragraph, and link them (${zh('另外')}, besides; ${zh('首先')}, first). Chapter 4 practises the whole task.</p>`,
    cam: { target: [ST.email, 0.6, 0], az: -10, el: 56, dist: 24 }, lit: 'email', look: {}, scene: 'email',
    fig: "一封电子邮件，逐部分看",
  },
  {
    kicker: "考试 · 写作部分", title: "两项写作任务", sub: "故事叙述和电子邮件回复，30分钟",
    body: `
      <p class="lede">自由回答的B部分给你${M.WRITING.minutes}分钟完成两项键盘输入的任务，每项占考试的${M.WRITING.story.weight}%，满分${M.WRITING.story.points}分。</p>
      <table class="data"><tr><th>任务</th><th>你要做的事</th><th>评分项</th></tr>
        ${row("故事叙述(Story Narration)", "按顺序讲述四幅图所表现的故事，作为一份课堂作业", M.WRITING.story.rows.map(([n, p]) => `${n} ${p}`).join(' · '))}
        ${row("电子邮件回复(Email Response)", "回复一封电子邮件，回答其中的两个要求", M.WRITING.email.rows.map(([n, p]) => `${n} ${p}`).join(' · '))}</table>
      <p>本单元的技能对每个评分项的帮助：</p>
      <ul>
        <li><b>语言控制</b>（3分）：词汇和结构的多样性、“与文化相关的表达”（一个习语、一个固定短语）、正确的汉字、汉语标点，以及对电子邮件来说，与写信人身份相称的语域。</li>
        <li><b>组织</b>（2分）：故事的开头、中间和结尾，前后衔接（${zh('先')}、${zh('然后')}、${zh('后来')}、${zh('最后')}）；电子邮件的称呼和结尾，以及按顺序作答。</li>
        <li><b>展开</b>（3分）：用上每一幅图，加上细节或对话；回答两个要求，并给出细节或例子。</li>
      </ul>
      <p>把时间大致平均分配，并留出两分钟重读，检查有没有从输入列表里选错的字。</p>`,
    cam: { target: [ST.write, 0.6, 0.4], az: -8, el: 46, dist: 34 }, lit: 'reply', look: {}, scene: 'write',
    fig: "四幅图和一封电子邮件",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "东亚和东南亚。同一种语言，在中国大陆、新加坡和马来西亚用简体字书写，在台湾、香港和澳门用繁体字书写。", facts: () => [['simplified', "中国大陆、新加坡、马来西亚"], ['traditional', "台湾、香港、澳门"]] },
  ...Object.fromEntries(M.SCRIPTS.map((p, i) => [`p${i}`, { text: `${p.name}（${p.zh}）书写${p.script}字。`, facts: () => [['characters', p.script === 'simplified' ? '汉字' : '漢字']] }])),
  parts: { text: "这两个部件：每一个都是一个字，或某个字的一种形式，有它自己的意思。", facts: s => { const c = M.IDEO[M.turn(s, 'build', M.IDEO.length).k]; return [[c.parts.join(' + '), c.glosses.join(' + ')]]; } },
  whole: { text: "两个意思合在一起构成的字。", facts: s => { const c = M.IDEO[M.turn(s, 'build', M.IDEO.length).k]; return [[c.ch, `${pinyin(c.py)}: ${c.en}`]]; } },
  ...Object.fromEntries(M.QING.rows.map((r, i) => [`q${i}`, { text: `${r.ch} = ${r.rad}（${r.radEn}）+ 青：部首给出领域，青给出读音。`, facts: () => [['reading', pinyin(r.py)], ['meaning', r.en]] }])),
  ...Object.fromEntries(M.SIMP.map((r, i) => [`s${i}`, { text: `部件${r.trad}（${r.en}）简化成了${r.simp}，凡是带它的字也都跟着变了。`, facts: () => r.eg.map(e => [`${e[0]} → ${e[1]}`, e[3]]) }])),
  ad: { text: "为 Atlas 而写的一则广告：宣传材料。它的受众在第2行和第4行点明。", facts: () => [['ages', `${M.AD.ages[0]}–${M.AD.ages[1]}`], ['fee', `${M.AD.fee.toLocaleString('en-US')} yuan`]] },
  column: { text: "为 Atlas 而写的一篇评论专栏：先是另一种看法（蓝色），然后是转折和作者自己的看法（红色）。", facts: () => [["转折", M.COLUMN.lines[M.COLUMN.own[0]]]] },
  door: { text: "春节时的一扇大门。", facts: () => [["对话中的句子", `${M.TALK.length}`]] },
  couplets: { text: "春联：写在红纸上、贴在门两边的两句对仗的祝愿，上面还有一幅横批。", facts: () => [['pieces', '3']] },
  fu: { text: "福（好运），倒着贴：倒和到都读 dào，所以福倒了听起来就像福到了。", facts: s => [['now', M.doorU(M.U(s, 'door')).fu > 0.5 ? "倒立" : 'upright']] },
  typed: { text: "不带声调打出的拼音：输入法会列出所有读音相同的字。", facts: () => [['typed', M.INPUT.py]] },
  cands: { text: "qing 的候选字。写的人按意思来选。", facts: () => [['wanted', `${M.INPUT.cands[M.INPUT.want]} in ${M.INPUT.word}`]] },
  register: { text: "语域就是距离：对“你”站得近，对“您”站得远。", facts: s => { const r = M.REG[M.turn(s, 'register', M.REG.length).k]; return [['to', r.to], ['greeting', r.zh]]; } },
  idiom: { text: "一个四字成语，逐字注解；整体的意思很少是各字意思之和。", facts: s => { const i = M.IDIOMS[M.turn(s, 'idiom', M.IDIOMS.length).k]; return [[i.zh, i.en]]; } },
  punct: { text: "一个带有全角标点的句子。", facts: s => { const m = M.PUNCT.marks[M.PUNCT.order[M.turn(s, 'punct', M.PUNCT.order.length).k]]; return [[m[0], m[2]]]; } },
  email: { text: "一封汉语电子邮件的各部分，按顺序。", facts: s => { const g = M.emailU(M.U(s, 'email')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['part', k < 0 ? "暂无" : `${M.EMAIL[k].part}: ${M.EMAIL[k].zh}`]]; } },
  story: { text: "故事叙述：四幅图，按顺序讲成一个故事。", facts: () => [['points', `${M.WRITING.story.points}`], ['weight', `${M.WRITING.story.weight}%`]] },
  reply: { text: "电子邮件回复：一封回答了两个要求、语域与写信人身份相称的回信。", facts: () => [['points', `${M.WRITING.email.points}`], ['weight', `${M.WRITING.email.weight}%`]] },
};
