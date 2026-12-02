// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "听") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('');
const V2 = o => o.map(i => M.V2.words[i]).join(' ');

export const PAGES = [
  {
    kicker: "第1章", title: "家庭与社区", sub: "德语世界，以及这门课如何运作",
    body: `
      <p class="lede">AP 德语是一门交流的课程：理解你读到和听到的德语，并让别人理解你，谈的是真实地方里的真实生活。</p>
      <p>德语在 ${M.COUNTRIES} 个国家是官方语言：${M.REGIONS.map(r => de(r.de)).join(', ')}，以及 ${M.PINS.slice(0, 3).map(p => de(p.de)).join(', ')}（比利时说德语的东部），还有意大利的一个省 ${de("Südtirol")}。图中会逐个点亮它们；最小的用图钉表示。这门课要求你把这些地方当作一个个社区来认识，而不是一张清单：人们制作什么、做什么，以及为什么。</p>
      <p>College Board 把这门课建立在三种<b>交流模式</b>之上：</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>六个单元是主题，不是语法章节：${M.UNITS.join(', ')}。语法在为任务服务时才讲。这里每一章围绕一个主题，包括它的学习目标、各类任务所用的阅读材料和音频，以及这些任务需要的语法。</p>
      <p>第 1 单元提问：${de("Wie erleben Familien und Gemeinschaften die heutige Welt?")}（家庭和社区如何体验当今世界？）</p>
    `,
    cam: { target: [ST.map - 7, 0, -2.4], az: 0, el: 62, dist: 54 }, lit: 'r0', look: {}, scene: 'map',
    fig: "说德语的地方",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "产品、习俗、观念", sub: "人们做出什么，做什么，以及为什么",
    body: `
      <p class="lede">考试中的每个文化问题，都归结为 CED 精确定义的三个词。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>（${de(p.de)}）：${p.def}。</li>`).join('')}</ul>
      <p>图中构建了一个例子。<b>产品</b>是星期日的蛋糕（蓝色），通常在家烘焙。<b>实践</b>是 ${de("Kaffee und Kuchen")}：星期日下午三点左右，一家人，常常还有祖父母，围坐在桌边喝咖啡、吃蛋糕。这两者的底层是<b>观念</b>（红色）：${M.PPP[2].eg}。</p>
      <p>这种观念已写入法律。在德国，《基本法》第 140 条沿用魏玛宪法的规定，保护星期日为休息日，大多数商店都关门；奥地利的商店星期日也关门。这个词是 ${de("die Sonntagsruhe")}，意思是星期日的宁静。</p>
      <p>观念被画成另外两者所立足的地面，因为评分标准正是这样使用它的：文化理解要拿高分，需要的例子要能解释产品或实践与观念之间的关系。只描述蛋糕得分很少；解释下午为什么这么长，是因为星期日属于家人，才能得分。</p>
    `,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "立足于一种观念的习俗",
  },
  {
    kicker: '1.2 · the main idea', title: "读出主旨", sub: "一篇文章：它讲什么，为什么写？",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas. Multigenerational houses (${de("Mehrgenerationenhäuser")}) are real, backed by a federal program since 2006; this one and its people are hypothetical.</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene; sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${de(M.ARTICLE.lines[M.ARTICLE.main])} (The house is neither a care home nor a nursery school but a meeting place where young and old help each other.) Everything after it shows that help in action.</p>
      <p>Three habits for main-idea questions (${de("Was ist die Hauptidee des Artikels?")}, ${de("Was ist der Zweck des Artikels?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end restates the idea in a speaker’s words.</li>
        <li>Watch for ${de("nicht … sondern")} (not … but): German often puts its point after ${de('sondern')}.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${de('informieren')}, ${de('überzeugen')} (persuade), ${de('kritisieren')}, ${de("werben für")} (promote), ${de('vergleichen')}, ${de('beschreiben')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "文章所讲的那个句子",
  },
  {
    kicker: '1.3 · supporting details', title: "支撑细节", sub: "找到题目要的那个事实",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${de("Laut dem Artikel …")} or ${de("Dem Artikel nach …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${de("Wer hilft den älteren Menschen mit dem Handy?")} The article says ${de("智能手机")} and ${de("Senioren")}; the question says ${de("Handy")} and ${de("älteren Menschen")}. The answer is the teenagers (${de("Jugendliche")}).</li>
        <li>${de("Wie viel kostet das Mittagessen?")} ${de("Vier Euro")}, and volunteers cook it.</li>
        <li>${de("Woher kommt das Geld für das Haus?")} From the city and from donations (${de("Spenden")}).</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${de("der Stadtteil")} (district), ${de("die Kita")} (daycare, short for ${de("Kindertagesstätte")}), ${de("der Rentner, die Rentnerin")} (retiree), ${de('ehrenamtlich')} or ${de('freiwillig')} (volunteer), ${de("die Spende")} (donation).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "体现它的细节",
  },
  {
    kicker: '1.4 · promotional material', title: "宣传材料", sub: "一张传单：它写给谁，想要什么",
    body: `
      <p class="lede">宣传材料是四种阅读任务类型之一：广告、传单、小册子，或是推销或邀请人们参与的网页。</p>
      <p>这份传单是为 Atlas 撰写的；奥地利格拉茨 Lend 区的这家维修咖啡馆是虚构的（不过维修咖啡馆本身在德语国家很常见）：</p>
      ${passage(M.FLYER.lines)}
      <p>它的目的（红色点亮）在第 ${M.FLYER.purpose + 1} 行：${de(M.FLYER.lines[M.FLYER.purpose])} 它邀请人们带来坏掉的东西，大家一起修。命令式 ${de("Bring … mit")} 把读者当作 ${de('du')} 来称呼，如今大多数面向大众的广告都是这样。</p>
      <p>宣传文字把细节塞进短短的几行里，而题目就针对这些细节：什么时候（${de("jeden ersten Samstag im Monat")}）、多少钱（${de("Eintritt frei")}）、谁来帮忙（${de('ehrenamtliche')} 电工、裁缝和木匠），以及限制（每人 ${M.FLYER.items} 件物品）。标题 ${de("Wegwerfen? Nicht mit uns!")}（扔掉？在我们这里不行！）点明了这一做法背后的观念：东西值得留下。</p>
    `,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "传单想要什么",
  },
  {
    kicker: '1.5 · audio and chart', title: "音频与图表", sub: "一则广播报道，旁边有一项调查",
    body: `
      <p class="lede">音频与图表是一种听力任务类型：你先看一张图表，再听一段同一主题的音频，题目会分别问到两者，也会问到两者合起来的信息。</p>
      <p>图表（一项关于维也纳 ${M.SURVEY.n} 个家庭的虚构调查）：</p>
      <table class="data"><tr><th lang="de">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>下面是报道，有一位记者和一位居民（为 Atlas 撰写；奥地利口音）：</p>
      ${say(M.REPORT, "听报道", 'report', M.REPORT_LANG)}
      <p>注意音频是怎么处理图表的。它把 ${M.SURVEY.rows[0][1]}% 变成了文字（${de("fast zwei von drei")}，差不多三分之二），并单独点出最低的那根柱子（红色）：${de("weniger als jede fünfte")} 个家庭参加俱乐部（${M.SURVEY.rows[M.CHART_KEY][1]}%）。然后居民给出了图表给不出的原因：${de("Unter der Woche sind wir alle so eingespannt")}（平时我们都那么忙）。</p>
      <p>听一听声音里的奥地利味：问候语 ${de("Grüß Gott")}，以及奥地利意义上的 ${de('fix')}，意思是“稳妥的、确定的”。结合多个材料的题目（${de("Laut der Tabelle und dem Bericht …")}）奖励的正是这一点：数字来自图表，解释来自说话人。</p>
    `,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -10, el: 18, dist: 42 }, lit: 'key', look: {}, scene: 'chart',
    fig: "报道谈到的那根柱子",
  },
  {
    kicker: '1.6 · gender', title: "Der, die, das", sub: "三种性，一种复数，以及跟在名词后面的词",
    body: `
      <p class="lede">Every German noun has a gender: masculine (${de('der')}), feminine (${de('die')}) or neuter (${de('das')}). The noun decides, and the article, the adjective and the verb follow it.</p>
      <p>Use a variety of grammatical structures. In the figure the noun (blue) changes first, then the words around it, their endings in red. The first stud on each tile shows gender (red feminine, blue neuter), the second number (red plural):</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="de">${f.words.join(' ')}</td><td>${M.GENDER[f.g]}</td><td>${f.en}</td></tr>`).join('')}</table>
      <ul>
        <li>Learn every noun with its article: ${de("der Tisch, die Lampe, das Fenster")}. The gender is grammatical, not natural: ${de("das Mädchen")} (the girl) is neuter, because every noun in ${de('-chen')} is.</li>
        <li>Some endings help: ${de("-ung, -heit, -keit, -schaft")} are feminine (${de("die Gemeinschaft")}); ${de("-chen, -lein")} neuter.</li>
        <li>The plural article is ${de('die')} for all three genders; the plural ending varies (${de("Nachbarn, Kinder, Feste")}).</li>
        <li>Many nouns for people add ${de('-in')} for a woman: ${de("der Nachbar, die Nachbarin")}.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "名词变了，它的词随之变化",
  },
  {
    kicker: '1.7 · the four cases', title: "四个格", sub: "冠词告诉你谁对谁做了什么",
    body: `
      <p class="lede">德语在冠词上标明每个名词短语在句中的作用。这样的格有四个。</p>
      <p>图中的句子包含全部四个格：${de(M.SENTENCE.words.join(' ') + '.')}（${M.SENTENCE.en}）每个名词都是阳性，但它的冠词随作用而变，后面的板上会点亮它所取的形式：</p>
      <table class="data"><tr><th>格</th><th>疑问</th><th>此处</th><th>作用</th></tr>${M.ROLES.map(r => `<tr><td>${M.CASE_EN[r.c]}</td><td lang="de">${r.q}</td><td lang="de">${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}</td><td>${r.role}</td></tr>`).join('')}</table>
      <table class="data"><tr><th></th>${M.GENDERS.map(g => `<th lang="de">${g}</th>`).join('')}</tr>${M.ART.map((row, r) => `<tr><td lang="de">${M.CASES[r]}</td>${row.map(a => `<td lang="de">${a}</td>`).join('')}</tr>`).join('')}</table>
      <ul>
        <li>只有阳性在第四格（宾格）中变化：${de("der → den")}。${de("Die")} 和 ${de('das')} 保持不变。</li>
        <li>介词要求固定的格：${de("mit, bei, nach, von, zu, aus, seit")} 接第三格（与格）（${de("mit dem Opa")}）；${de("für, ohne, gegen, durch, um")} 接第四格（宾格）（${de("für den Opa")}）。</li>
        <li>第二格（属格）多用于书面；口语中常用 ${de('von')} + 第三格代替（${de("der Ball von dem Nachbarn")}，${de("vom Nachbarn")}）。</li>
      </ul>
    `,
    cam: { target: [ST.cases, 0.4, 0.8], az: 0, el: 50, dist: 44 }, lit: 'artboard', look: {}, scene: 'cases',
    fig: "每个冠词点亮它的格",
  },
  {
    kicker: '1.8 · word order', title: "动词居第二位", sub: "任何成分都可以放在最前面；动词不动",
    body: `
      <p class="lede">在德语陈述句中，变位动词是第二个成分。第一位放什么由你选；动词留在原位，如果别的成分占了句首，主语就移到动词后面。</p>
      <p>图中让同一个句子的各个短语绕着第 2 位的动词（红色）滑动：</p>
      <table class="data">${M.V2.orders.map((o, i) => `<tr><td lang="de">${V2(o)}.</td><td>首位：${M.V2.first[i]}</td></tr>`).join('')}</table>
      <p>三句话的意思都是 ${M.V2.en} 第三句之所以可行，只因为格标明了各自的角色：${de("den Enkel")} 是宾格，所以不论放在哪里，它都是被探望的一方。把它放在句首会加重它的分量（他探望的是孙子，不是别人）。</p>
      <ul>
        <li>放在第一位的成分可以很长：${de("Jeden Sonntag nach dem Mittagessen besucht …")}；它仍然算一个成分。</li>
        <li>${de("Und, aber, oder, denn, sondern")} 不计入位置：${de("…, aber am Sonntag besucht der Opa …")}。</li>
        <li>是非问句把动词放在最前面：${de("Besucht der Opa den Enkel?")} 疑问词占第 1 位：${de("Wann besucht der Opa den Enkel?")}</li>
      </ul>
      <p>以时间短语开头并倒装，是在口语任务中展示结构多样性的一个快捷办法。</p>
      ${one("Am Sonntag besucht der Opa den Enkel.", "听：时间短语在前")}
    `,
    cam: { target: [ST.v2, 0.6, 0.6], az: 0, el: 40, dist: 38 }, lit: 'v2', look: {}, scene: 'v2',
    fig: "动词稳居第二位",
  },
  {
    kicker: '1.9 · family vocabulary', title: "家人怎么称呼", sub: "亲属，以及人们组建的家庭",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${de('ich')} (blue) to each relative in turn: ${M.WALK.map(k => de(M.TREE.find(t => t.key === k).de)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'ich').map(t => `<tr><td lang="de">${t.de}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Die Eltern")} (parents) and ${de("die Geschwister")} (siblings) are plural-only words for the group; ${de("die Großeltern")} the grandparents.</li>
        <li>Possessives take the noun’s gender and case: ${de("mein Vater, meine Mutter, mein Kind")}; ${de("Ich besuche meinen Vater")} (accusative).</li>
        <li>${de("Die Patchworkfamilie")}, a family with children from earlier relationships, is everyday German, and a good example of a perspective: family is the people who live it, not only the people born into it.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "从“ich”到每一位亲属",
  },
  {
    kicker: '1.10 · opinions and preferences', title: "说出你喜欢和认为什么", sub: "gefallen、mögen，以及带理由的看法",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. One of the commonest verbs for it works backward from English.</p>
      <p>${de("Mir gefällt das Fest")} means <i>I like the festival</i>, but word for word it says <i>the festival pleases me</i>. The festival is the subject, so the verb agrees with it; the person who likes it is in the dative (${de("mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen")}). In the figure the thing liked (blue) becomes plural and the verb (red) follows: ${M.GEFALLEN.map(g => `${de(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>${de("Mögen")} works like English: ${de("Ich mag Feste")}. ${de("Gern")} with a verb says you like doing it: ${de("Ich tanze gern")}; ${de("am liebsten")} is best of all.</li>
        <li>${de("Ich finde, dass …")} and ${de("Ich glaube, dass …")} send the verb to the end: ${de("Ich finde, dass Familienfeste wichtig sind.")}</li>
        <li>${de("Meiner Meinung nach")} fills the first slot, so the verb comes next: ${de("Meiner Meinung nach sind Familienfeste wichtig.")}</li>
      </ul>
      <p>Openers, from tastes to positions: ${M.OPINION.map(de).join(', ')}. On the speaking tasks, an opinion with a reason (${de("weil …")}) and an example is worth far more than the opinion alone.</p>
      ${one("Meinen Großeltern gefallen die alten Dorffeste, aber mir gefallen die Stadtfeste besser.", "听：一个带转折的观点")}`,
    cam: { target: [ST.gefallen, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'gsentence', look: {}, scene: 'gefallen',
    fig: "动词跟随被喜欢的事物",
  },
  {
    kicker: '1.11 · circumlocution', title: "想不起那个词的时候", sub: "迂回说法和改述",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure a speaker doesn’t know a German word for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${de(`${M.GAP.before} ${M.GAP.fill.join(' ')}`)} (On Saturday we are having a party where everyone brings something.)</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>German gives you a second tool: build the word. Compounds are made of parts you know, so ${de("das Familienfest")} (family party) or ${de("das Nachbarschaftsfest")} (neighborhood party) is often understood even if no dictionary lists it.</p>
      <p>The rubric rewards this. Its language-control rows credit responses that keep communication going when they hit a gap; switching to an English word drops you out of the language.</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 60 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "在那个词的位置上放一段描述",
  },
  {
    kicker: '1.12 · pronunciation', title: "发音与重音", sub: "变音符、ch，以及重读音节",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. A few sounds and one stress rule do most of the work.</p>
      <ul>
        <li><b>Umlauts</b> change meaning, often singular to plural: ${M.UMLAUT.map(([a, b]) => `${de(a)} / ${de(b)}`).join(', ')}. For ${de('ü')}, say “ee” with rounded lips; for ${de('ö')}, “eh” with rounded lips.</li>
        <li><b>ch</b> is soft after ${de("e, i, ä, ö, ü")} and consonants (${de("ich, Milch")}) and throaty after ${de("a, o, u")} (${de("ach, Buch")}).</li>
        <li><b>ei</b> sounds like English “eye” and <b>ie</b> like “ee”: ${de("Wein")}, ${de("Wien")}. <b>w</b> is English v; <b>v</b> is usually f (${de("der Vater")}); <b>z</b> is ts.</li>
      </ul>
      <p>Stress: native German words stress their first syllable, unless it is an unstressed prefix (${de("be-, ge-, er-, ver-, zer-, ent-, emp-")}). Words from Latin and French often stress late. The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="de">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "听")}</td></tr>`).join('')}</table>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w3', look: {}, scene: 'stress',
    fig: "重读音节,逐词来看",
  },
  {
    kicker: '1.13 · the Project Q&A', title: "项目问答", sub: "四个问题，每个听两遍，每题40秒",
    body: `
      <p class="lede">The exam’s interpersonal task: after your Project Presentation, a recorded interlocutor asks you four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>Here is a practice set, on a presentation about family celebrations:</p>
      ${say(M.QA.intro, "听：开场介绍", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `问题 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer the question asked in your first sentence, then support it: a reason (${de("weil …")}) and an example from your research.</li>
        <li>Plan for the comparison. Question 3 asks for one outright: ${de("In meiner Gemeinde dagegen …")} (In my community, on the other hand).</li>
        <li>The interlocutor says ${de('du')}; answer in kind. Fill the 40 seconds: a strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${de("… Entschuldigung, ich meine …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "问题越过空缺",
  },
  {
    kicker: "考试 · 选择题", title: "选择题怎么考", sub: "11 组，每组 5 题",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in German.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that goes beyond the source: ${de("Welche Frage wäre passend für …?")} (which question would suit the author) or which title would suit a report on the same topic.</p>
      <p>Habits that pay:</p>
      <ul>
        <li>Read the introduction line of each source: it names the topic, the kind of source and where it is from.</li>
        <li>Preview the questions before the audio plays, so you listen for something.</li>
        <li>Answers follow the order of the source; the last question is usually about the whole.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "一段材料，五个问题",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "中欧的纸质浮雕地图。德语通行于欧洲大陆的中部，从北海和波罗的海一直到阿尔卑斯山。", facts: () => [["官方语言的地方：", `${M.COUNTRIES} 个国家，以及南蒂罗尔（意大利）`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.de}).`, facts: () => [["德国", r.note]] }])),
  ...Object.fromEntries(M.PINS.map((p, i) => [`p${i}`, { text: `${p.name} (${p.de}).`, facts: () => [["德国", p.note]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.de}）：${p.def}。`, facts: () => [['here', p.eg]] }])),
  article: { text: "一篇为 Atlas 写的文章。主旨是第 2 句，不是第 1 句；其余是体现它的细节。", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "主旨及其细节" : p.main > 0.5 && p.back < 0.5 ? "主旨" : "还没有"]]; } },
  flyer: { text: "一张为 Atlas 写的传单：宣传材料。它的目的句是邀请；小字行里有题目要问的细节。", facts: () => [['limit', `每人 ${M.FLYER.items} 件`], ['entry', "Eintritt frei（免费）"]] },
  chart: { text: `一项针对 ${M.SURVEY.n} 个家庭的调查（虚构）：他们周末做什么。可多选，所以各柱之和超过 100%。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "报道中特别点出的一行：俱乐部，参加的家庭不到五分之一。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "音频材料：一位记者和一位居民，为 Atlas 撰写，用奥地利德语配音。", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "一个句子，由瓷砖拼成。名词（蓝色）决定性和数；冠词和形容词跟着它变，动词跟着数变。凸点：先是性（红色阴性，蓝色中性），然后是数（红色复数）。", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')], ['gender', M.GENDER[M.FORMS[t.k].g]]]; } },
  casesent: { text: "一个包含全部四个格的句子。这里的每个名词都是阳性，所以只有冠词能显示每个名词的作用。", facts: s => { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return [[M.CASE_EN[r.c], `${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}`], ['job', r.role]]; } },
  artboard: { text: "各格各性的定冠词。把它当作一张表来学：阳性一列变化最多。", facts: s => { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return [['lit', `${M.CASES[r.c]}, ${M.GENDERS[r.g]}: ${M.ART[r.c][r.g]}`]]; } },
  v2: { text: "动词第二：先是一个成分，然后是变位动词，再是其余部分。当别的成分占了句首，主语就跟在动词后面。", facts: s => { const k = M.turn(s, 'v2', M.V2.orders.length).k; return [['now', V2(M.V2.orders[k])], ['first', M.V2.first[k]]]; } },
  family: { text: "一个三代同堂的家庭：祖父母在后排，然后是他们的子女，再是孙辈。", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "从“ich”到一位亲属的关系，用说话人会用的称呼。", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.de, t.en]]; } },
  gsentence: { text: "用 gefallen 表达看法。被喜欢的是主语：动词与它一致（gefällt、gefallen），喜欢它的人用第三格（与格）（mir）。", facts: s => { const p = M.gefallenU(M.U(s, 'gefallen')); return [['now', M.GEFALLEN[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "迂回表达：句子继续说下去，在那个词的位置上放一段描述。", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `说话者想不起来的词（“${M.GAP.missing}”）。换成英语就丢了这一分；描述它就保住了。`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "对话者（录音）和你。每个问题听两遍；你有40秒回答。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "这四个问题，事先从没见过。至少有一个会请你做文化比较。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "一组的资料：阅读部分是一篇文本（文章、图表、文学文本、广告），听力部分是一段录音。", facts: () => [["考试中的组数", `${M.EXAM.sets}`]] },
  five: { text: "每组五道题，全部用德语，按材料的顺序排列。", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
