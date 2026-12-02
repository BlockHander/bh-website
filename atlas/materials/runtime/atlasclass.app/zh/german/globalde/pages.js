// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST, mapX, mapZ } from './world.js';
import { listen } from '/zh/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const shares = `<table class="data"><tr><th lang="de">Stadtteil</th><th lang="de">vorher</th><th lang="de">nachher</th><th lang="de">Radschnellweg</th></tr>${M.SHARE.map(r => `<tr><td lang="de">${r.area}</td><td>${r.before}%</td><td>${r.after}%</td><td lang="de">${r.route ? 'ja' : 'nein'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="de">Testabschnitt Wendburg</th><th lang="de">vor dem Tempolimit</th><th lang="de">zwei Jahre danach</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="de">${k}</td><td>${a}</td><td>${b}</td></tr>`).join('')}</table>`;
const R = M.REAL, H = M.HYPO;

export const PAGES = [
  {
    kicker: "第 6 章", title: "全球背景", sub: "一条河，六个国家，以及议论文",
    body: `
      <p class="lede">最后一个单元探讨世界上的大问题（气候、交通、历史、政策）如何影响说德语的社区，以及人们如何应对。</p>
      <p>CED 给出的核心问题：${de("Wie wirken sich globale Phänomene auf deutschsprachige Regionen aus?")} 和 ${de("Welche Rolle können individuelle Personen beim Verstehen von und im Umgang mit globalen Phänomenen spielen?")}（全球现象如何影响说德语的地区，个人在理解和应对它们时能发挥什么作用？）</p>
      <p>图中追踪一样跨越国界的东西：${de("der Rhein")}，莱茵河，流经 ${M.COUNTRIES} 个国家。</p>
      <ul>${M.STOPS.map(s => `<li>${de(s.de)}: ${s.what}.</li>`).join('')}</ul>
      <p>这条河本身就是一个全球情境：来自阿尔卑斯冰川的水、在瑞士与大海之间运货的船、沿河划定的边界。本单元推荐的情境有全球交流、自然世界、历史、政策与规划，以及交通。</p>
      <p>它也是整门课的收官之作：它练习每一个解读性学习目标，以及<b>议论文</b>评分的每一项技能。本章的后半部分，从材料一直到终稿，构建一篇议论文。</p>
    `,
    cam: { target: [mapX(7), 0, mapZ(49.4)], az: 0, el: 62, dist: 100 }, lit: 'rhine', look: {}, scene: 'map',
    fig: "莱茵河，从阿尔卑斯山到大海",
  },
  {
    kicker: '6.1 · audio report', title: "听两遍的音频报道", sub: "先听大意，再听细节和态度",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Swiss voices (the village is hypothetical; the shrinking of Swiss glaciers is real and measured every year):</p>
      ${say(M.REPORT, "听报道", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>${p.name}</b>（图中${p.name === 'first play' ? 'blue' : 'red'}）：${p.listen}。笔记如 ${p.notes.map(de).join(', ')}。</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${de("Das Eis können wir nicht auf den Berg zurückbringen. Aber wir können entscheiden, wie wir ohne es leben.")} The tone is not despair but resolve: the loss accepted, the response chosen.</p>
      <p>Two things to expect from Swiss speakers: the written standard has no ${de('ß')} (${de("Grossvater")}, not ${de("Großvater")}), and Swiss Standard German has its own words (${de("das Velo")} for the bicycle). The grandfather’s words come as reported speech, ${de("der Gletscher sei unser Wasserspeicher")}: the Konjunktiv I (${de('sei')}) marks what someone else said.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "两次听，两种笔记",
  },
  {
    kicker: '6.2 · article and chart', title: "文章与图表", sub: "一条自行车高速公路，用文字和数字来看",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Cycle highways (${de("Radschnellwege")}) are a real policy in German cities: wide, nearly signal-free routes for commuters. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives the share of trips made by bike in four districts:</p>
      ${shares}
      <p>The figure draws each district’s share before (paper) and after (blue), and a commuter on the route behind. One bar barely moves: the Südstadt (red), the district the route does not reach. The chart shows a gap the article only reports as a complaint in its last line.</p>
      <p>Read the numbers in German: ${de("Prozent")}, ${de("der Anteil")} (the share), ${de("stieg von 9 auf 21 Prozent")} (rose from 9 to 21 percent), ${de("hat sich mehr als verdoppelt")} (more than doubled).</p>`,
    cam: { target: [ST.bike, 2.2, -1], az: -10, el: 22, dist: 50 }, lit: 'left', look: {}, scene: 'bike',
    fig: "路线没有到达的区",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "联系两份资料", sub: "文章中的一个论点，图表中的一个数字",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${de("Laut dem Artikel und der Grafik …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="de">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone: ${de("In den Stadtteilen mit Radschnellweg fahren mehr als doppelt so viele Menschen Rad, aber in der Südstadt hat sich fast nichts verändert: Deshalb sind die Leute dort unzufrieden.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${de("Der Radschnellweg hat die Luft verbessert")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "每个论点与它的数字相连",
  },
  {
    kicker: '6.4 · words in context', title: "一个你不认识的词", sub: "让句子和词的各个部分来给它下定义",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${de(M.CONTEXT.words.join(' '))} The figure lights the clues (blue) around the unknown word (red): ${de("nach Wochen der")} says it lasts a long time, and ${de("das Wasser rationieren")} says what it causes. A long spell that forces water rationing: a <b>${M.CONTEXT.en}</b>.</p>
      <p>German gives you a second clue inside the word: ${de('trocken')} (dry) + ${de('-heit')} (a noun ending) is dryness. Long words are often compounds of short ones you know; read them from the end, because the last part names the thing (${de("die Wasserknappheit")}: water + scarcity, a scarcity of water).</p>
      <ul>
        <li><b>Noun endings</b>: ${de("-heit, -keit, -ung, -schaft")} make nouns (${de("die Sicherheit")}, safety; ${de("die Erwärmung")}, warming).</li>
        <li><b>Prefixes</b>: ${de('un-')} (not: ${de('unsicher')}), ${de('ver-')} often a change or a loss (${de('verschwinden')}, to disappear), ${de('-los')} without (${de('arbeitslos')}).</li>
        <li><b>Cause and contrast</b>: ${de("deshalb, darum")} link the word to its effect; ${de("aber, sondern, dagegen")} tell you it means the opposite of something you know.</li>
        <li><b>Cognates, with care</b>: ${de("das Klima")} is the climate, but ${de("das Gift")} is poison, ${de('aktuell')} means current, and ${de('eventuell')} means possibly.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 70 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "这个词周围的线索",
  },
  {
    kicker: '6.5 · real conditions', title: "如果发生：wenn + 现在时", sub: "以及动词放在哪里",
    body: `
      <p class="lede">论证靠条件推进：如果做了这件事，就会有那个结果。在德语里，条件还会让动词移位，图中展示了这两种移动。</p>
      <p>从两个简单的句子出发：${de(R.plainDe)} 用 ${de('wenn')} 连起来：</p>
      <p>${de(R.de)}（${R.en}）</p>
      <ul>
        <li><b>在 wenn 从句中，动词放到句尾</b>（蓝色）：${de("wenn es morgen regnet")}。${de("Wenn")} 是从属连词，和 ${de("weil, dass, obwohl")} 一样。</li>
        <li><b>整个 wenn 从句于是算作句子的第一个成分</b>，所以主句以它的动词（红色）开头，动词在第二位：${de("…, sagen wir den Ausflug ab")}，决不能是 ${de("…, wir sagen den Ausflug ab")}。</li>
        <li>可分前缀留在句尾：${de('absagen')} → ${de("sagen … ab")}。</li>
      </ul>
      <p>真实条件，即可能发生的条件，两边都用现在时（或用 ${de('werden')} 的将来时，或用命令式）：${de("Wenn die Stadt mehr Radwege baut, fahren mehr Menschen Rad.")} ${de("Wenn du Müll im Wald siehst, nimm ihn mit.")} 在议论文中，真实条件能做出你可以为之辩护的预测。</p>
    `,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 50 }, lit: 'wenn', look: {}, scene: 'real',
    fig: "两个分句合成一个",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "如果事情是那样：虚拟式 II", sub: "hätte、wäre、würde",
    body: `
      <p class="lede"><b>虚拟</b>条件，即现在不真实或不太可能的条件，用虚拟式 II：${de('hätte')}、${de('wäre')}，或 ${de('würde')} + 不定式。</p>
      <p>杠杆把一个句子从真实翻成虚拟；条件句的动词发生变化，结果句中 ${de('würden')} 占第二位，而不定式（红色）移到最末尾：</p>
      <table class="data"><tr><td lang="de">${H.realDe}</td><td>${H.realEn}</td></tr><tr><td lang="de">${H.hypoDe}</td><td>${H.hypoEn}</td></tr></table>
      <p>事实没有变；变的是说话人对它的看法。需要掌握的形式：</p>
      <table class="data"><tr><th></th>${M.KII.map(v => `<th lang="de">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="de">${p}</td>${M.KII.map(v => `<td lang="de">${v.forms[r]}</td>`).join('')}</tr>`).join('')}</table>
      <p>用 ${de('wäre')} 和 ${de('hätte')}，而不用 ${de("würde sein")} 或 ${de("würde haben")}；其他大多数动词用 ${de('würde')} + 不定式。情态动词有自己的形式：${M.MODALS.map(([a, b]) => `${de(a)} → ${de(b)}`).join(', ')}。</p>
      <p>关于过去没有发生的条件：${de('hätte')} 或 ${de('wäre')} + 过去分词：${de(M.PAST.de)}（${M.PAST.en}）</p>
      <p>在议论文中，虚拟式 II 是提出建议并保持礼貌的自然方式：${de("Es wäre sinnvoll, …")}、${de("Die Regierung sollte …")}、${de("Man könnte …")}。</p>
    `,
    cam: { target: [ST.hypo - 0.5, 0.6, 0.4], az: 0, el: 40, dist: 82 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "一根拉杆：真实或假设",
  },
  {
    kicker: '6.7 · the genitive in formal writing', title: "第二格（属格）", sub: "wegen des Regens, trotz der Kosten",
    body: `
      <p class="lede">德语有四个格，而第二格（属格）读到的远比听到的多。正式的书面语和议论文要求在少数几个介词后使用它。</p>
      <p>在日常口语中，许多德国人说 ${de("wegen dem Regen")}（第三格，与格）。书面语是 ${de("wegen des Regens")}：第二格（属格）。图中把每个短语从口语翻成书面语，由冠词瓷砖（红色）承载格：</p>
      <table class="data">${M.GEN.map(g => `<tr><td lang="de">${g.prep} ${g.dat.join(' ')}</td><td lang="de">${g.prep} ${g.gen.join(' ')}</td><td>${g.en}</td></tr>`).join('')}</table>
      <p>第二格（属格）冠词：</p>
      <table class="data">${M.ARTICLES.map(([g, e, r]) => `<tr><td>${g}</td><td lang="de">${e}</td><td>${r}</td></tr>`).join('')}</table>
      <ul>
        <li>接第二格（属格）的介词：${de('wegen')}（因为）、${de('trotz')}（尽管）、${de('während')}（在……期间）、${de('statt')}（代替）、${de("innerhalb, außerhalb")}（在……之内、之外）、${de('aufgrund')}（根据）。</li>
        <li>第二格（属格）也表示所属：${de("die Ufer des Rheins")}（莱茵河的两岸）、${de("die Zukunft der Städte")}。</li>
        <li>阳性和中性名词加 ${de('-s')}（在 s、ß、z 之后加 ${de('-es')}：${de("des Flusses")}）。</li>
      </ul>
      <p>在议论文中，一两个正确的第二格（属格）（${de("trotz der hohen Kosten")}）就能显示语言掌控部分所看重的多样结构。</p>
    `,
    cam: { target: [ST.gen, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'genitive', look: {}, scene: 'gen',
    fig: "口语用第三格（与格），书面语用第二格（属格）",
  },
  {
    kicker: '6.8 · cohesive devices', title: "连接词与动词", sub: "三类，三种语序",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. In German, choosing a connector also chooses where the verb goes.</p>
      <p>The figure changes one connector in each sentence, and the verb (red) moves:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="de">${c.aDe}</td><td lang="de">${c.bDe}</td><td>${c.rule}</td></tr>`).join('')}</table>
      <p>Every connector belongs to one of three kinds:</p>
      <table class="data">${M.KINDS.map(k => `<tr><td>${k.kind}</td><td lang="de">${k.words.join(', ')}</td><td lang="de">${k.eg}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Deshalb")} and ${de('trotzdem')} are adverbs: they take the first place themselves, so the verb follows at once.</li>
        <li>${de("Weil")} and ${de('obwohl')} open a subordinate clause: a comma before, the conjugated verb last.</li>
        <li>${de("Denn")} and ${de('weil')} both mean because, but only ${de('weil')} moves the verb.</li>
        <li>For sequence: ${de("erstens, zweitens, schließlich")}; to conclude: ${de("zusammenfassend, insgesamt")}; to give an example: ${de("zum Beispiel, das heißt")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${de('außerdem')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.6], az: 0, el: 46, dist: 40 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "连接词决定动词的位置",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "题目和三份资料", sub: "一段 Hörtext（听力文本）、一篇 Artikel（文章）、一张 Infografik（信息图）",
    body: `
      <p class="lede">议论文（占考试的 15%，10 分，55 分钟）给出一个问题和三份持不同观点的材料，其中一份是音频，播放两遍。你要表明立场，并用全部三份材料为它辩护。</p>
      <p>一道完整的练习题目，为 Atlas 按 CED 的形式撰写（测试路段及其数字是虚构的；德国高速公路（Autobahn）的大部分路段没有统一限速、只有建议时速 130 公里，这是真实的）：</p>
      <p lang="de">${M.INSTR} <b>${M.PROMPT}</b></p>
      <p><b lang="de">${M.SOURCES[0].de}</b>，${M.SOURCES[0].name}：</p>
      ${say(M.ESSAY_AUDIO, "收听 Quellenmaterial 1", 'report', M.LANG, 2)}
      <p><b lang="de">${M.SOURCES[1].de}</b>，${M.SOURCES[1].name}：</p>
      <blockquote lang="de">${M.ESSAY_ARTICLE}</blockquote>
      <p><b lang="de">${M.SOURCES[2].de}</b>，${M.SOURCES[2].name}：</p>
      ${chart}
      <p>选边之前先读完三份材料，并注意每份的用途：音频提供各方的声音（一位通勤者、警方、一个汽车俱乐部），文章提供一条反对意见，图表提供检验双方的数字。</p>
    `,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "三份资料，依次展开",
  },
  {
    kicker: '6.10 · claims and evidence', title: "把论点与资料相连", sub: "每份资料都用到，每个论点都有支持",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="de">${c.de}</td><td>${c.srcs.map(x => `Quelle ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in German: ${de("laut Quelle 3 …")} or ${de("laut der Infografik …")}; ${de("wie der Artikel (Quelle 2) betont, …")}; ${de("im Hörtext berichtet die Polizei, dass …")}; a short quotation in ${de('„…“')}, or a paraphrase. The CED allows citing by title, author or source number.</p>
      <p>Then turn the claims into a position: ${de(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "每个论点与它的证据相连",
  },
  {
    kicker: '6.11 · organizing the essay', title: "作文，逐段来看", sub: "一份完成的终稿",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="de">${p.de}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${de("wenn der Staat gleichzeitig …")}), which the scoring notes allow; every body paragraph opens with its claim (${de("Erstens, Zweitens")}) and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${de("Es stimmt zwar, dass … Trotzdem …")}); the conclusion ends on a Konjunktiv II (${de("Wenn der Staat … investieren würde, müsste niemand …")}). It also reports speech in the Konjunktiv I (${de("er komme kaum später an")}), as German newspapers do.</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "五个段落，依次摆开",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "作文如何评分", sub: `五行里的${M.TOTAL}个得分点`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Two scoring notes from the CED change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘It depends…’) can still earn the position point, as long as it directly responds to the prompt.</li>
        <li>A response in English, or in any language other than German, earns no position point.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written German, counts:</p>
      <ul>
        <li>Every noun takes a capital: ${de("die Stadt, das Tempolimit, die Sicherheit")}; so does the formal ${de("Sie")}.</li>
        <li>Umlauts and ${de('ß')} (${de("größer, außerdem, Straße")}); if a keyboard lacks them, ${de("ae, oe, ue, ss")} are the accepted spellings.</li>
        <li>A comma before every subordinate clause: ${de("…, dass …")}, ${de("…, weil …")}, ${de("…, wenn …")}.</li>
        <li>Quotation marks ${de('„so“')}, and verbs in their places: second in a main clause, last in a subordinate one.</li>
      </ul>
      <p>Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "五栏，十分",
  },
  {
    kicker: "考试 · 议论文", title: "这 55 分钟", sub: "倒计时、听两遍、计划、写作、修改",
    body: `
      <p class="lede">考试中议论文有 ${M.MINUTES} 分钟。音频播放之前，会出现 ${M.COUNTDOWN} 分钟的倒计时；说明用德语写着，在等待期间阅读说明、题目和书面材料（${de("Lesen Sie die Anweisungen, das Aufsatzthema und die schriftlichen Quellenmaterialien, während Sie auf den Beginn des Hörtextes warten.")}）。</p>
      <p>图中让一个时钟沿着一份建议的计划走过（这是 Atlas 的时间分配；只有倒计时是 College Board 的）：</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} 分钟</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>倒计时期间，在每份书面材料中标出一个你可以用的事实和一个你必须回应的事实。</li>
        <li>两次听音频的方式和报道那一页一样：先抓大意，再听细节和说话人的态度。</li>
        <li>动笔之前先在纸上规划：一句话的立场、三个论点、每个论点配一份材料、一个让步。</li>
        <li>从一开始就用德语写；从英语翻译既费时间，又会留下英语的语序，把动词放错位置。</li>
      </ul>
    `,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "沿着计划走的钟",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const NAME = { Switzerland: "瑞士（die Schweiz）", Austria: "奥地利（Österreich）", Germany: "德国（Deutschland）", France: "法国（Frankreich）", Netherlands: "荷兰（die Niederlande）" };
export const PLATES = {
  land: { text: "纸质浮雕的中欧和西欧地图。", facts: () => [["莱茵河沿岸的国家", `${M.COUNTRIES}`]] },
  rhine: { text: "莱茵河，从瑞士阿尔卑斯山的源头出发，经过博登湖，沿法德边境，穿过德国和荷兰，流向北海。", facts: s => [["当前：", M.STOPS[M.stopNow(M.U(s, 'map'))].de]] },
  ...Object.fromEntries(["瑞士", "奥地利", "德国", "法国", "荷兰"].map(c => [`c${c}`, { text: `${NAME[c]}：莱茵河沿岸的一个国家。`, facts: () => [['stops', M.STOPS.filter(s => s.has.includes(c)).map(s => s.de).join(', ')]] }])),
  ...Object.fromEntries(M.STOPS.map((s, i) => [`s${i}`, { text: `${s.de} (${s.en}): ${s.what}.`, facts: () => [["已点亮的国家", s.has.length ? s.has.join(', ') : "列支敦士登，太小，放不进地图的瓷砖"]] }])),
  plays: { text: "录音沿着一条时间条播放两遍：第一遍（蓝色）听大意，第二遍（红色）听细节和态度。", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "第二遍" : 'first play']]; } },
  radio: { text: "音频报道：一个山村，夏天的水来自冰川（为 Atlas 撰写，瑞士人的声音）。", facts: () => [['lines', `${M.REPORT.length}`]] },
  shares: { text: "自行车高速公路建成之前（纸色）和之后（蓝色），各区骑自行车出行的占比（虚构）。", facts: () => M.SHARE.map(r => [r.area, `${r.before}% → ${r.after}%`]) },
  left: { text: "南城（Südstadt）：路线没有到达那里，所以几乎没有变化。文章里的抱怨，用一个数字表示。", facts: () => { const r = M.SHARE.find(x => !x.route); return [[r.area, `${r.before}% → ${r.after}%`]]; } },
  route: { text: "自行车高速公路：宽阔，几乎没有红绿灯，从北部各区通往中央火车站。", facts: () => [['length', "12 km"]] },
  ties: { text: "文章中的每个论点与印证它的图表行相连。", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "一个生词（红色）和它的线索（蓝色）：它持续多久，造成什么。", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? `${M.CONTEXT.parts.join(' + ')}: ${M.CONTEXT.en}` : '…']]; } },
  wenn: { text: "真实条件。在 wenn 从句中，动词放到句尾；这个从句占据第一位，所以主句以它的动词开头。", facts: () => [['', M.REAL.de], ['', M.REAL.en]] },
  hyposi: { text: "同一个句子，真实或虚拟：条件句里用 hätten，结果句里 würden 占第二位，不定式放最后。", facts: s => { const h = M.hypoU(M.U(s, 'hypo')).go > 0.5; return [['now', h ? M.HYPO.hypoDe : M.HYPO.realDe]]; } },
  lever: { text: "说话者的选择：把条件看作可能，还是看作不是那样。", facts: () => [['real', "wenn + 现在时"], ['hypothetical', "wenn + 虚拟式 II"]] },
  genitive: { text: "一个在书面语中接第二格（属格）的介词；由冠词承载格。", facts: s => { const g = M.GEN[M.turn(s, 'gen', M.GEN.length).k]; return [['spoken', `${g.prep} ${g.dat.join(' ')}`], ['written', `${g.prep} ${g.gen.join(' ')}`]]; } },
  connector: { text: "两个句子，各换一个连接词。Deshalb 占据第一位，所以动词紧随其后；weil 引出从句，所以动词放最后。", facts: () => M.CONN.map(c => [`${c.from} → ${c.to}`, c.rule]) },
  prompt: { text: "作文题：对它确立一个立场。", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "三份资料：一则音频报道（听两遍）、一篇评论文章、一幅图表。", facts: () => M.SOURCES.map(s => [s.de, s.name]) },
  claimties: { text: "三个论点，每个都与支持它的资料相连。每份资料至少用到一次。", facts: () => M.CLAIMS.map(c => [c.de, c.srcs.join(' + ')]) },
  paras: { text: "作文的五个段落，按顺序。", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `评分标准的五栏，共 ${M.TOTAL} 分。`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `这 ${M.MINUTES} 分钟：${M.COUNTDOWN} 分钟的倒计时，然后是建议的计划。`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "钟走到了哪里。", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
