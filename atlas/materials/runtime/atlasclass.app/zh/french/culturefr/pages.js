// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French is set inside lang="fr" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Verlaine's (public domain; source in model.js); every other French
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const one = (t, label = "听", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="fr">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.book} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "第 2 章", title: "语言与文化", sub: "一门语言如何承载说这门语言的人",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${fr(M.nb("Comment la langue et la culture s’influencent-elles mutuellement ?"))}</p>
      <p>Start with a number: seventy. In France it is ${fr('soixante-dix')}, sixty-ten, and ninety is ${fr('quatre-vingt-dix')}, four-twenties-ten. In Belgium and French-speaking Switzerland (red in the figure) it is ${fr('septante')} and ${fr('nonante')}. France (blue) keeps the old counting in twenties, and Québec and most of francophone Africa count as France does.</p>
      <p>A number is a small thing, but it is the kind of difference the course is about. French is spoken on five continents, and the exam’s sources come from all of them: a radio report from Montréal, an article from Dakar, a poem from Paris. Which word a speaker uses, and which <i>you</i>, tells you where they are from and how they see the person they are talking to.</p>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write French’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map - 8.4, 0, 3.1], az: 0, el: 64, dist: 46 }, lit: 'septante', look: {}, scene: 'map',
    fig: "七十说 septante 的地方",
  },
  {
    kicker: '2.1 · tu and vous', title: "语域即距离", sub: "对三位听者提出同一个问题",
    body: `
      <p class="lede">语域是你对某人有多正式,在法语中它内置于代词和动词之中。图中把它画成距离。</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="fr">${x.form}</td><td lang="fr">${x.fr}</td></tr>`).join('')}</table>
      <p>同一个问题,三种距离。对朋友,距离很小:${fr('tu')},${fr("tu viens")}。对年长的邻居,距离拉大:${fr('vous')},${fr("vous venez")}。对校长,再次拉大,在 ${fr('vous')} 之上加上一个称呼(${fr("Madame")})。从 ${fr('vous')} 转为 ${fr('tu')} 是关系中的一步,法语有专门的动词来说这件事:${fr('tutoyer')} 和 ${fr('vouvoyer')}。${fr(M.nb("On se tutoie ?"))} 是请求许可迈出这一步。</p>
      <p>读文章时,语域也是证据。一篇称呼读者为 ${fr('tu')}(${fr(M.nb("Tu arrives à Montréal… ?"))})的文本,面向的是年轻人或同辈;使用 ${fr('vous')}(${fr(M.nb("Madame, Monsieur, nous vous informons que…"))})的则是正式的,往往来自企业或机构。关于目标读者的题目(${fr(M.nb("À qui ce texte s’adresse-t-il ?"))})常常可以由<i>你</i>的形式来回答。</p>
      <p>它还因地而异。在魁北克,${fr('tu')} 来得比在法国早得多,即使对服务员或老师也是如此。在许多西非家庭里,孩子对年长的亲戚说 ${fr('vous')},以示尊重。规则不是“vous 就是冷淡”;而是“先听,再配合”。</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "差距就是语域",
  },
  {
    kicker: '2.2 · regional variety', title: "数过六十", sub: "法国、比利时和瑞士",
    body: `
      <p class="lede">在考试中你会听到来自许多国家的法语。数字是差异最容易看出的地方,一道听力题可能就取决于一个数字。</p>
      <table class="data"><tr><th></th>${M.PLACES_N.map(p => `<th>${p}</th>`).join('')}</tr>${M.NUMS.map(n => `<tr><td>${n.v}</td>${n.w.map(w => `<td lang="fr">${w}</td>`).join('')}</tr>`).join('')}</table>
      <ul>
        <li>法国把 70 到 99 建立在二十进制上:${fr('soixante-dix')} 是 60 + 10,${fr('quatre-vingts')} 是 4 × 20,${fr('quatre-vingt-dix-neuf')} 是 4 × 20 + 10 + 9。</li>
        <li>比利时和瑞士说 ${fr('septante')} 和 ${fr('nonante')}。80 说 ${fr("Huitante")} 是瑞士的用法,而且只在沃州、瓦莱州和弗里堡州;日内瓦说 ${fr('quatre-vingts')}(板上的红色标出与法国不同的词)。</li>
        <li>${fr('Quatre-vingts')} 只有在后面没有别的词时才加 <i>s</i>:${fr("quatre-vingts ans")},但 ${fr("quatre-vingt-deux ans")}。</li>
      </ul>
      <p>在你自己的法语里,任何一种数法都是正确的;只要认得它们全部就行。比利时人说的 ${fr("nonante euros")} 价格和巴黎人说的 ${fr("quatre-vingt-dix euros")} 是同样的 90 欧元。</p>
      ${one("Ça fait nonante-cinq euros, s’il vous plaît.", "听:布鲁塞尔的一个价格", 'fr-BE')}`,
    cam: { target: [ST.nums, 0, 0.4], az: 0, el: 56, dist: 44 }, lit: 'numboard', look: {}, scene: 'nums',
    fig: "七十到九十九,三种说法",
  },
  {
    kicker: '2.3 · the intended audience', title: "写给谁看？", sub: "一篇文章和一张图表",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="fr">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${fr(M.ARTICLE.lines[0].split(' Attends')[0])} It speaks to a student arriving from elsewhere, as ${fr('tu')}, and gives advice (${fr("Notre conseil…")}). Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Most young people still say ${fr('vous')} to an older stranger (${M.CHART.rows[0][1]}%) or an employer (${M.CHART.rows[1][1]}%), fewer than half to a teacher (${M.CHART.rows[2][1]}%), and almost none to their parents (${M.CHART.rows[4][1]}%): the article’s quick ${fr('tu')}, measured.</p>`,
    cam: { target: [ST.article + 3.6, 2.2, 0], az: -6, el: 12, dist: 74 }, lit: 'article', look: {}, scene: 'article',
    fig: "点明读者的那一行",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "两种观点", sub: "一则音频报道",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.REPORT_LANG, label: "听报道", kind: 'report' })}
      <p>A radio report written for Atlas, voiced from Québec: should French say ${fr('courriel')} or ${fr('e-mail')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${fr(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${fr("Ça ne m’inquiète pas du tout")} and ${fr("jamais été aussi vivant")}; the writer says ${fr("Moi, ça m’inquiète")} and ${fr("C’est de la paresse")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${fr("l’important, c’est que tout le monde se comprenne")}).</p>
      <p>The debate is real. ${fr("Courriel")} was coined in Québec, where the Office québécois de la langue française recommends French words for new things, and France’s official terminology commission adopted it in 2003; in everyday speech in France ${fr('mail')} is still common.</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${fr("optimiste, inquiet, critique, enthousiaste, indifférent, nostalgique, ironique, objectif")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 60 }, lit: 'views', look: {}, scene: 'report',
    fig: "两种看法,一根带子",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "一首诗中的语气", sub: "魏尔伦,Il pleure dans mon cœur",
    body: `
      <p class="lede">文学文本是一种阅读题型:一首诗、一个故事、一个场景。语气题问声音感受到什么,而证据既在字词里,也同样在声音和形式里。</p>
      <p>这首诗的题词:${fr(M.nb(M.POEM.epigraph))}</p>
      ${verse(M.POEM.lines)}
      <p>保尔·魏尔伦(1844–1896)于 ${M.POEM.year} 年在 ${fr(M.POEM.book)} 中发表了它。第一行建立在一个回声上:${fr("il pleure")}(它在哭泣)听起来几乎就像 ${fr("il pleut")}(它在下雨)。图中点亮了这个回声的两面:外面的雨(蓝色)和里面的心(红色)。</p>
      <p>这首诗的语气是忧郁,一种没有原因的倦怠。说话者寻找原因而一无所获:${fr(M.nb("Quoi ! nulle trahison ?"))}(什么!没有背叛吗?),${fr("Ce deuil est sans raison")}。最后一节点出了其中最糟的:${fr("la pire peine / De ne savoir pourquoi")},最糟的痛苦就是不知道为什么。短促的诗行和重复的 ${fr('cœur')} 与 ${fr('pluie')},使这首诗听起来像它所描写的绵绵细雨。</p>
      <p>考试中的语气词:${fr("mélancolique, nostalgique, résigné, angoissé, serein, joyeux, ironique")}。</p>`,
    cam: { target: [ST.poem, 5.4, 0], az: -6, el: 8, dist: 36 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "窗外的雨，心里的情",
  },
  {
    kicker: '2.6 · passé composé and imparfait', title: "讲一个故事", sub: "场景用未完成过去时，事件用复合过去时",
    body: `
      <p class="lede">用法语讲故事，总要同时用两个过去时。未完成过去时（imparfait）描绘场景，复合过去时（passé composé）推动情节。</p>
      ${passage(M.STORY.map(x => x.fr))}
      ${one(M.STORY.map(x => x.fr).join(' '), "听这个故事", 'fr-CA')}
      <p>这是为 Atlas 写的一个魁北克城的平安夜（${fr('tourtière')}是魁北克${fr('réveillon')}上的肉馅饼）。在图中的时间线上，未完成过去时是区段（蓝色）：${M.STORY.filter(x => x.span).map(x => fr(x.verb)).join(', ')}正在进行，看不到开始或结束。复合过去时是桩子（红色）：${M.STORY.filter(x => x.at !== undefined).map(x => fr(x.verb)).join(', ')}发生了，一件接着一件，都在场景之内。</p>
      <ul>
        <li><b>未完成过去时</b>：背景、描写、时间和天气（${fr("c’était, il faisait froid")}）、正在进行的事（${fr('préparait')}）、过去经常发生的事。</li>
        <li><b>复合过去时</b>：按顺序完成的事件，尤其是在 ${fr("tout à coup")} 之后。</li>
      </ul>
      <p>最后一句两者都有：${fr(M.nb("ma cousine est entrée : elle arrivait de Paris"))}。她走了进来（一个事件）；她是从巴黎来的（这件事的背景）。阅读时，这种转换告诉你动作从何时开始；写作时，用对它能体现语言控制一栏所奖励的结构多样性。</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "区段与桩子",
  },
  {
    kicker: '2.7 · the passé composé', title: "构成复合过去时", sub: "avoir 或 être，以及过去分词",
    body: `
      <p class="lede">复合过去时由两个词构成：现在时的助动词，加过去分词。大多数动词用 ${fr('avoir')}；少数动词用 ${fr('être')}。图中的表格各演示一个，一次一个人称。</p>
      <table class="data"><tr><th></th><th lang="fr">fêter (avoir)</th><th lang="fr">arriver (être)</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="fr">${p}</td><td lang="fr">${M.PC_AVOIR[i]}</td><td lang="fr">${M.PC_ETRE[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>用 ${fr('être')} 时，过去分词像形容词一样与主语一致：${fr("elle est arrivée")}、${fr("ils sont arrivés")}、${fr("elles sont arrivées")}。</li>
        <li>${fr('être')}动词是表示来去和状态变化的动词：${M.WITH_ETRE.map(fr).join(', ')}；以及所有自反动词（${fr("je me suis levée")}）。</li>
        <li>用 ${fr('avoir')} 时，过去分词不与主语一致（${fr("elles ont fêté")}）；它只与位于其前的直接宾语一致（${fr("la fête qu’elles ont organisée")}）。</li>
      </ul>
      <p>未完成过去时只有一步：取现在时的 ${fr('nous')} 形式，去掉 ${fr('-ons')}，加上 ${fr("-ais, -ais, -ait, -ions, -iez, -aient")}：${M.IMPF.map(fr).join(', ')}。只有 ${fr('être')} 是不规则的（${fr('j’étais')}）。</p>
      <table class="data"><tr><td>复合过去时</td><td lang="fr">${M.CUES.pc.join(', ')}</td></tr><tr><td>未完成过去时</td><td lang="fr">${M.CUES.impf.join(', ')}</td></tr></table>
      <p>时间信号词有帮助，但由意思决定：${fr("Chaque année, nous fêtions Noël chez mes grands-parents, mais cette année-là, nous l’avons fêté à Paris.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'pcboard', look: {}, scene: 'past',
    fig: "J’ai fêté, je suis arrivé",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "习语", sub: "含义超出字面的表达",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="fr">${d.fr.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${fr("Il m’a posé un lapin")}: he put down a rabbit for me?), look for the figurative one.</p>
      <p>Some expressions belong to a place. One exclamation, <i>how great!</i>, four ways:</p>
      <table class="data">${M.COOL.map(([e, w]) => `<tr><td lang="fr">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${fr(M.COOL[1][0])} is fine in a conversation and out of place in an argumentative essay, where ${fr("il faut souligner que")} or ${fr("sans aucun doute")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "五个习语，一次一个",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "一样东西，三个词", sub: "世界上的法语",
    body: `
      <p class="lede">法语是一种语言，却有各地的词汇。考试的资料来源于许多地方，所以同一样东西在同一组的两份资料里可能有不同的名称。</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="fr">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>陷阱在于三餐。在魁北克、比利时和瑞士，${fr("le déjeuner")} 是早餐，${fr("le dîner")} 是午餐；在法国，它们分别是午餐和晚餐。一份写着 ${fr("à dîner")} 的邀请，在布鲁塞尔指中午，在巴黎则指晚上。</p>
      <p>法语世界各地的更多词语：</p>
      <table class="data">${M.MORE.map(([a, b, c]) => `<tr><td lang="fr">${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>地区词汇不是错误：课程标准要求你理解“目标语言的各种说话者”，而不是只有一种标准。自己写作时，选定一种变体并保持一致；不认识某个词时，就描述它（迂回说法，第 1 章）。</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "一次一行",
  },
  {
    kicker: '2.10 · written conventions', title: "把它写对", sub: "重音符、小写字母、空格",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${fr(M.MARKS.wrong.join(' '))} → ${fr(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${fr(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Accents that tell words apart</b>: ${fr('où/ou')} (where, or), ${fr('à/a')} (to, has), ${fr('là/la')} (there, the), ${fr('dû/du')}.</li>
        <li><b>Small letters</b> for days, months and languages: ${fr("le lundi, en mai, le français")}. A nationality is capitalized as a noun and not as an adjective: ${fr("les Français")}, but ${fr("la cuisine française")}.</li>
        <li><b>Spaces before</b> ${fr('? ! : ;')} and inside ${fr("« guillemets »")}, the French quotation marks: ${fr(M.nb("Il a dit : « Tu viens ? »"))}</li>
        <li><b>Accents on capitals</b> are standard in careful writing: ${fr("À bientôt, État")}.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for accents takes a minute. The College Board also accepts the 1990 spelling reform (${fr("la nouvelle orthographe")}): ${fr('paraitre')} without its circumflex is not penalized.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "一次一个符号",
  },
  {
    kicker: '2.11 · organization', title: "一篇组织得当的作文", sub: "段落和连接它们的词",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="fr">${e.fr}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="fr">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${fr("de plus")} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "五个段落，依次展开",
  },
  {
    kicker: '2.12 · integrating sources', title: "把资料织进文章", sub: "每份资料都与一个论点相连",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td>${x.name} (${x.kind})</td><td lang="fr">${x.claim}</td><td lang="fr">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or author, as the prompt allows.</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${fr("Cela montre que…")}, ${fr("Par conséquent,…")}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${fr("Bien que la source 2 affirme que…, …")}; ${fr("bien que")} takes the subjunctive).</li>
      </ul>
      <p>The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 2, 1.6, 0], az: -4, el: 14, dist: 50 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "资料与论点相连",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "文化比较", sub: "习俗和庆典",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&amp;A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row: the Tabaski, as Senegal and much of West Africa call Eid al-Adha, and Thanksgiving.</p>
      <table class="data"><tr><th></th><th lang="fr">${M.COMPARE.left}</th><th lang="fr">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="fr">${r.l}</td><td lang="fr">${r.r}</td></tr>`).join('')}</table>
      <p>A comparison earns credit when it goes past the list to a perspective. Both are family feasts built around one dish. At the Tabaski the sheep is sacrificed in memory of Abraham, and part of the meat is given to neighbors and to those who have less: the feast is a duty of sharing. Thanksgiving centers on gratitude within the family. The Tabaski follows the Islamic lunar calendar, so it comes about eleven days earlier each year; Thanksgiving is fixed to a weekday.</p>
      <p>A comparison sentence: ${fr("Au Sénégal, les familles partagent la viande du mouton avec leurs voisins, alors qu’aux États-Unis, le repas de Thanksgiving reste surtout familial ; dans les deux cas, cependant, la fête réunit toute la famille autour d’un plat.")}</p>
      <p>Useful structures: ${fr("alors que, tandis que, en revanche, comme, à la différence de, aussi … que, plus … que")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 62 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "两个庆典，逐行对照",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "西欧和马格里布。法语在这里数七十和九十有两种方式。", facts: () => [["数字的比较", `${M.NUMS.length}`]] },
  septante: { text: "Septante（70）和 nonante（90）：比利时和讲法语的瑞士。Huitante（80）在沃州、瓦莱州和弗里堡州使用。", facts: () => [['70', 'septante'], ['90', 'nonante']] },
  soixante: { text: "Soixante-dix 和 quatre-vingt-dix：法国，以二十为单位数数。魁北克和大多数法语非洲国家的数法相同。", facts: () => [['70', 'soixante-dix'], ['90', 'quatre-vingt-dix']] },
  pair: { text: "说话者和听者：两者之间的距离就是语体，由听者是谁决定。", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  numboard: { text: "法国、比利时和讲法语的瑞士的七十到九十九。红色：与法国不同的词。", facts: s => { const n = M.NUMS[M.turn(s, 'nums', M.NUMS.length).k]; return [[`${n.v}`, n.w.join(' · ')]]; } },
  article: { text: "一篇为 Atlas 写给到蒙特利尔的学生的文章：第一行就点明了它的读者。", facts: () => [['audience', "来求学的学生，用 tu 称呼"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "为 Atlas 写的一则音频报道中的两种观点，以及它们共有的一点（红色的带子）。", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["他们意见一致", M.AGREE]] },
  poem: { text: `${M.POEM.who}、${M.POEM.title}：整首诗。蓝色：雨；红色：心。`, facts: () => [['tone', 'melancholy'], ['published', `${M.POEM.year}`]] },
  timeline: { text: "一个夜晚的时间线，从平安夜的第一刻到最后一刻。", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "场景，用未完成过去时：正在发生的事，看不到开始或结束。", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.fr]) },
  events: { text: "事件，用复合过去时：已完成，按顺序。", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.fr]) },
  pcboard: { text: "复合过去时：fêter 用 avoir，arriver 用 être（其过去分词与主语一致）。", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PC_AVOIR[k]} · ${M.PC_ETRE[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.fr.join(' ')}：逐字翻译，“${d.lit}”。`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "一样东西，三个地方的词：法国、魁北克和比利时。", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "匆忙打出的一个问句，一次改正一条规范。", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "一篇作文的各段，每段由一个连接词引出。", facts: () => M.ESSAY.map(e => [e.part, e.fr]) },
  srcs: { text: "三份资料，各与它所支持的论点相连，并注明出处。", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `文化比较：${M.COMPARE.left}和${M.COMPARE.right}。`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
