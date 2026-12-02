// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="fr">quartier</th><th lang="fr">avant (min)</th><th lang="fr">après (min)</th><th lang="fr">station</th></tr>${M.COMMUTE.map(r => `<tr><td lang="fr">${r.q}</td><td>${r.before}</td><td>${r.after}</td><td lang="fr">${r.tram ? 'oui' : 'non'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="fr">Valmont</th><th lang="fr">avant la fermeture</th><th lang="fr">deux ans après</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="fr">${k}</td><td>${a.toLocaleString('fr-FR')}</td><td>${b.toLocaleString('fr-FR')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 6 章", title: "全球背景", sub: "自然界、变化，以及议论文",
    body: `
      <p class="lede">最后一个单元问：世界上的大问题（气候、能源、交通、灾害、政策）如何影响法语社区，以及人们为此做些什么。</p>
      <p>它的核心问题：${fr("Comment les phénomènes mondiaux influencent-ils les communautés francophones ?")}和${fr("Quel rôle les individus jouent-ils dans la compréhension et la réponse aux phénomènes mondiaux ?")}（全球现象如何影响法语社区，个人在理解和应对它们方面起什么作用？）</p>
      <p>图中钉上六个地点，每个都与周围的土地一起亮起：</p>
      <ul>${M.PLACES.map(p => `<li>${fr(p.fr)} (${p.where}): ${p.what}.</li>`).join('')}</ul>
      <p>这一单元推荐的情境是全球交流、自然界、历史、政策与规划，以及交通。它也是这门课的压轴单元：它练习每一项理解诠释的学习目标，以及<b>议论文</b>评分的每一项技能。本章后半部分从资料到终稿，构建一篇作文。</p>`,
    cam: { target: [ST.map + 3, 0, 0], az: 0, el: 64, dist: 80 }, lit: 'p0', look: {}, scene: 'map',
    fig: "六个地点，一个世界",
  },
  {
    kicker: '6.1 · audio report', title: "听两遍的音频报道", sub: "先听大意，再听细节和态度",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Senegalese voices (the village is hypothetical; the Great Green Wall is real):</p>
      ${say(M.REPORT, "听报道", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map((p, i) => `<li><b>${p.name}</b>（图中${i ? 'red' : 'blue'}）：${p.listen}。笔记如 ${p.notes.map(fr).join(', ')}。</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${fr(M.REPORT.at(-1)[1])} The tone is not despair but resolve: the drought accepted, staying and planting chosen.</p>
      <p>Note-taking that works in French: abbreviate as French students do (${fr('bcp')} for ${fr('beaucoup')}, ${fr('pcq')} for ${fr("parce que")}, ${fr('qqch')} for ${fr("quelque chose")}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "两次听，两种笔记",
  },
  {
    kicker: '6.2 · article and chart', title: "文章与图表", sub: "一条有轨电车线，用文字和数字",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Trams came back to French-speaking cities as mass transit: Nantes reopened a line in 1985, and Casablanca’s tram opened in 2012. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four quartiers to the center:</p>
      ${commute}
      <p>The figure draws each quartier’s time before (paper) and after (blue), and the tram running its line behind. One bar barely moves: ${fr(M.COMMUTE.find(r => !r.tram).q)} (red), the quartier without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.tram, 1.6, -3], az: -10, el: 38, dist: 54 }, lit: 'left', look: {}, scene: 'tram',
    fig: "电车没有到达的街区",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "联系两份资料", sub: "文章中的一个论点，图表中的一个数字",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${fr("D’après l’article et le tableau, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="fr">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${fr("Les quartiers desservis mettent environ deux fois moins de temps, mais les Hauts-de-Brune n’ont presque rien gagné : c’est pourquoi leurs habitants se plaignent.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${fr("le tramway a réduit la pollution")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 44 }, lit: 'ties', look: {}, scene: 'link',
    fig: "每个论点与它的数字相连",
  },
  {
    kicker: '6.4 · words in context', title: "一个你不认识的词", sub: "让句子来定义它",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${fr(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${fr("des mois de")} says it lasts a long time, and ${fr("rationner l’eau")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${fr("donc, c’est pourquoi, par conséquent")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${fr("mais, pourtant, en revanche")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${fr('dé-')} (undo: ${fr('défaire')}), ${fr('re-/ré-')} (again: ${fr('reboiser')}, to replant a forest), ${fr('-eur/-euse')} (a person: ${fr('vendeur')}), ${fr('-té')} (an abstract noun: ${fr('pauvreté')}), ${fr('-ment')} on an adjective (an adverb: ${fr('rapidement')}), ${fr('en-/em-')} + adjective or noun (to make or become: ${fr('enrichir')}, ${fr('embellir')}).</li>
        <li><b>Cognates, with care</b>: ${fr("la pollution")} is pollution, but ${fr('actuellement')} means currently, ${fr('éventuellement')} possibly, ${fr("une librairie")} a bookshop, and ${fr('sensible')} sensitive.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "这个词周围的线索",
  },
  {
    kicker: '6.5 · real conditions', title: "如果发生：si + 现在时", sub: "可能成真的条件",
    body: `
      <p class="lede">论证建立在条件之上：如果做了这件事，就会有那个结果。法语通过 ${fr('si')} 之后的时态来标明条件有多大可能。</p>
      <p><b>真实</b>条件，即可能发生的条件，在 ${fr('si')} 之后用现在时，结果用将来时（或命令式，或现在时）：${fr(M.REAL.words.join(' '))}（${M.REAL.en}）图中条件（蓝色）升起，结果（红色）随后出现。</p>
      <ul>
        <li>${fr("Si le gouvernement investit dans les trains, les émissions baisseront.")}（futur）</li>
        <li>${fr(M.SI[0].fr)}（impératif）</li>
        <li>${fr("Si on chauffe la glace, elle fond.")}（présent：总是发生的事）</li>
      </ul>
      <p>说英语的人最常犯的规则：<b>${fr('si')} 之后绝不直接用将来时或条件式</b>。${fr("Si il pleuvra")} 和 ${fr("si il pleuvrait")} 都是错的（${fr("si il")} 省音为 ${fr('s’il')}；${fr("si elle")} 不省）。法语在 ${fr('si')} 之后也没有虚拟式，这与西班牙语不同。在作文中，真实条件做出你能够为之辩护的预测：${fr("Si les villes ferment le centre, l’air s’améliorera.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "条件，然后是它的结果",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "如果是那样：si + 未完成过去时", sub: "想象和提议",
    body: `
      <p class="lede"><b>假设</b>条件，即现在不是事实或不太可能的条件，在 ${fr('si')} 之后用<b>未完成过去时</b>，结果用<b>条件式现在时</b>。绝不在 ${fr('si')} 本身之后用条件式。</p>
      <p>图中的拉杆把一个句子从现实翻成假设；先是条件改变，然后是结果：</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="fr">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>事实没有变，变的是说话者对它们的看法。第一句把增加公共汽车看作真实的可能，第二句把它看作城市现在没有的东西。</p>
      <ul>
        <li><b>未完成过去时</b>：现在时的 ${fr('nous')} 形式去掉 ${fr('-ons')}，加上 ${fr("-ais, -ais, -ait, -ions, -iez, -aient")}（${fr("nous avons → j’avais")}；${fr("nous finissons → je finissais")}）。只有 ${fr('être')} 是不规则的：${fr('j’étais')}。</li>
        <li><b>条件式</b>：将来时词干加上相同的词尾（${fr("laisser → je laisserais")}；${fr("avoir → j’aurais")}、${fr("être → je serais")}、${fr("faire → je ferais")}、${fr("pouvoir → je pourrais")}）。</li>
      </ul>
      <p>在作文中，假设是提出建议的自然方式：${fr("Si les villes développaient les transports en commun, personne n’aurait besoin de sa voiture.")} 它也是语言控制一栏会注意到的结构。</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "一根拉杆：真实或假设",
  },
  {
    kicker: '6.7 · unreal past conditions', title: "如果当时是那样：si + 愈过去时", sub: "条件式过去时，用于遗憾和事后的回顾",
    body: `
      <p class="lede">关于过去没有发生的条件，在 ${fr('si')} 之后用<b>愈过去时</b>，结果用<b>条件式过去时</b>：${fr(M.PAST.fr)}（${M.PAST.en}）</p>
      <p>三种模式并列：</p>
      <table class="data"><tr><th>条件</th><th>si 之后</th><th>结果中</th><th></th></tr>${M.SI.map(r => `<tr><td>${r.kind}</td><td lang="fr">${r.si}</td><td lang="fr">${r.res}</td><td lang="fr">${r.fr}</td></tr>`).join('')}</table>
      <p>条件式过去时是条件式的 ${fr('avoir')} 或 ${fr('être')}，再加过去分词。在复合过去时中用 ${fr('être')} 的动词在这里也用它，其过去分词与主语一致。图中的板子一次亮起一个人称：</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="fr">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="fr">${p}</td>${M.VERBS.map(v => `<td lang="fr">${M.condPast(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>愈过去时的构成方式相同，用助动词的未完成过去时：${fr("si nous avions su")}、${fr("si elle était partie")}。当过去的原因造成现在的结果时，可以混用：${fr("Si on avait planté ces arbres il y a vingt ans, il ferait moins chaud aujourd’hui.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'past',
    fig: "两个动词，一次一个人称",
  },
  {
    kicker: '6.8 · cohesive devices', title: "关联词", sub: "两个想法之间的词",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="fr">${c.a} <b>${c.c}</b>${c.c.endsWith('’') ? '' : ' '}${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${fr("Cependant")}, ${fr('pourtant')} and ${fr('toutefois')} turn against what came before; ${fr("en revanche")} (in speech also ${fr("par contre")}) sets two things side by side.</li>
        <li>${fr("Bien que")} and ${fr('quoique')} always take the subjunctive, fact or not: ${fr("bien qu’il soit plus cher")} (although it is more expensive). ${fr("Même si")} takes the indicative: ${fr("même s’il est plus cher")}.</li>
        <li>For consequence: ${fr('donc')} inside the sentence, ${fr("par conséquent")} or ${fr("c’est pourquoi")} to open one. For sequence: ${fr("d’abord, ensuite, enfin")}; to conclude: ${fr("en conclusion, en somme")}; to give an example: ${fr("par exemple, autrement dit")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${fr("de plus")} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "相同的分句，不同的关系",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "题目和三份资料", sub: "一段音频、一篇文章、一幅图表",
    body: `
      <p class="lede">议论文（占考试的 15%，10 分，55 分钟）给出一个问题和三份持不同观点的资料，其中一份是播放两遍的音频。你要确立一个立场，并用全部三份资料为它辩护。</p>
      <p>说明每年的开头都一样：${fr(M.INSTR)} 一道完整的练习题，为 Atlas 撰写（城市及其数字是虚构的）：</p>
      <p lang="fr"><b>${M.PROMPT}</b></p>
      <p><b>资料 1</b>，${M.SOURCES[0].name}：</p>
      ${say(M.ESSAY_AUDIO, "听资料 1", 'report', M.LANG, 2)}
      <p><b>资料 2</b>，${M.SOURCES[1].name}：</p>
      <blockquote lang="fr">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>资料 3</b>，${M.SOURCES[2].name}：</p>
      ${chart}
      <p>选边之前先读完三份，并记下每份的用处：音频提供声音（面包师、医生、老年居民），文章提出反对意见，图表给出检验两者的数字。</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "三份资料，依次展开",
  },
  {
    kicker: '6.10 · claims and evidence', title: "把论点与资料相连", sub: "每份资料都用到，每个论点都有支持",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="fr">${c.fr}</td><td>${c.srcs.map(x => `Source ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in French: ${fr("selon la Source 3, …")}; ${fr("comme l’affirme l’auteur de l’article, …")}; ${fr("le reportage (Source 1) montre que…")}; a short quotation in ${fr('« … »')} or a paraphrase. The CED allows citing by title, author or source number.</p>
      <p>Then turn the claims into a position: ${fr(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "每个论点与它的证据相连",
  },
  {
    kicker: '6.11 · organizing the essay', title: "作文，逐段来看", sub: "一份完成的终稿",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="fr">${p.fr}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${fr("à condition de…")}), which the scoring notes allow; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${fr("certes… cependant…")}); the conclusion ends on a hypothetical (${fr("Si les villes développaient…, personne ne devrait…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "五个段落，依次摆开",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "作文如何评分", sub: `五行里的${M.TOTAL}个得分点`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Scoring notes from the CED that change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it directly responds to the prompt.</li>
        <li>A response in English earns no position point, and one mostly in English earns no language-control points.</li>
        <li>Language copied straight from the sources, without paraphrase or summary, earns no language-control points: quote briefly, then say it in your own words.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written French, counts: accents (${fr("à, où, déjà, très, forêt")}), the space before ${fr(': ; ? !')} and inside ${fr('« »')}, and lower case for days, months, languages and adjectives of nationality (${fr("le lundi, en mai, le français, une ville française")}), but a capital for the people (${fr("les Français, les Québécois")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "五栏，十分",
  },
  {
    kicker: "考试 · 议论文", title: "这 55 分钟", sub: "倒计时、听两遍、计划、写作、修改",
    body: `
      <p class="lede">考试中作文有 ${M.MINUTES} 分钟。音频播放之前，会出现 ${M.COUNTDOWN} 分钟的倒计时：趁等待时阅读题目和两份书面资料（${fr("Lisez les instructions, le sujet de l’essai et les sources écrites en attendant le début de l’audio.")}）。</p>
      <p>图中让一个钟沿着一个建议的计划走（这是 Atlas 的划分；只有倒计时是大学理事会规定的）：</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} 分钟</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>倒计时期间，在每份书面资料中划出一个你可以用的事实，和一个你必须回应的事实。</li>
        <li>像报道那一页一样用这两次听：先听大意，再听细节和说话者的态度。</li>
        <li>写之前先在纸上计划：一句话的立场、三个论点、每个论点一份资料、一个让步。</li>
        <li>从一开始就用法语写；从英语翻译会耗费时间，并且会在语言控制一栏中体现出来。</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "沿着计划走的钟",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "纸质浮雕的大西洋世界：欧洲、非洲和美洲。", facts: () => [["已标出的地点", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.fr} (${p.en}): ${p.what}.`, facts: () => [['where', p.where]] }])),
  plays: { text: "录音沿着一条时间条播放两遍：第一遍（蓝色）听大意，第二遍（红色）听细节和态度。", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "第二遍" : "第一遍"]]; } },
  radio: { text: "音频报道：一个萨赫勒村庄和它的菜园（为 Atlas 撰写，塞内加尔人的声音）。", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "从各个街区到市中心的分钟数，有轨电车开通之前（纸色）和之后（蓝色）（虚构）。", facts: () => M.COMMUTE.map(r => [r.q, `${r.before} → ${r.after}`]) },
  left: { text: "Les Hauts-de-Brune：没有车站，所以几乎没有变化。文章的抱怨，变成了一个数字。", facts: () => { const r = M.COMMUTE.find(x => !x.tram); return [[r.q, `${r.before} → ${r.after} 分钟`]]; } },
  tram: { text: "有轨电车线，把北部街区与火车站连起来。", facts: () => [['stations', `${M.STATIONS}`]] },
  ties: { text: "文章中的每个论点与印证它的图表行相连。", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "一个生词（红色）和它的线索（蓝色）：它持续多久，造成什么。", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "真实条件：si + 现在时，然后是将来时。它可能发生。", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "同一个句子，真实或假设：si + 未完成过去时，然后是条件式。", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "说话者的选择：把条件看作可能，还是看作不是那样。", facts: () => [['real', "si + 现在时"], ['hypothetical', "si + 未完成过去时"]] },
  conj: { text: "条件式过去时：条件式的 avoir 或 être，再加过去分词（用 être 时，要一致）。", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.condPast(v, k)).join(' · ')]]; } },
  connector: { text: "两个分句之间的连接词：换掉它，关系就变了。", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "作文题：对它确立一个立场。", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "三份资料：一则音频报道（听两遍）、一篇评论文章、一幅图表。", facts: () => M.SOURCES.map(s => [s.fr, s.name]) },
  claimties: { text: "三个论点，每个都与支持它的资料相连。每份资料至少用到一次。", facts: () => M.CLAIMS.map(c => [c.fr, c.srcs.join(' + ')]) },
  paras: { text: "作文的五个段落，按顺序。", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `评分标准的五栏，共 ${M.TOTAL} 分。`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `这 ${M.MINUTES} 分钟：${M.COUNTDOWN} 分钟的倒计时，然后是建议的计划。`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "钟走到了哪里。", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
