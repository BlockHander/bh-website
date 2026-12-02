// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (the report, the article, the essay and its sources) is written for
// Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js). Every
// number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted. The figures for Italian
// emigration (about 14 million departures between 1876 and 1915, the peak years of the great emigration) are ISTAT's
// historical series as the Fondazione Migrantes summarises them.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="it">quartiere</th><th lang="it">prima (min)</th><th lang="it">dopo (min)</th><th lang="it">stazione</th></tr>${M.COMMUTE.map(r => `<tr><td lang="it">${r.quarter}</td><td>${r.before}</td><td>${r.after}</td><td lang="it">${r.cable ? 'sì' : 'no'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="it">Valdora</th><th lang="it">prima della chiusura</th><th lang="it">due anni dopo</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="it">${k}</td><td>${a.toLocaleString('it-IT')}</td><td>${b.toLocaleString('it-IT')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 6 章", title: "全球背景", sub: "自然界、变化，以及议论文",
    body: `
      <p class="lede">最后一个单元问的是:世界性的大问题(气候、交通、历史、政策)如何触及说意大利语的社群,以及人们为此做了什么。</p>
      <p>它的核心问题:${it("In che modo i fenomeni globali incidono sulle comunità italofone?")} 和 ${it("Qual è il ruolo degli individui nella comprensione e nella risposta ai fenomeni globali?")}(全球现象如何影响说意大利语的社群?个人在理解和应对它们时扮演什么角色?)</p>
      <p>图中标出了 6 个地点,每个都与所在国家一起亮起。其中 3 个是意大利的自然景观,1 个与瑞士共有,2 个在大洋彼岸,因为意大利的历史也是一部离开的历史:在大移民时期,从 1870 年代到第一次世界大战,约有一千四百万意大利人离开,许多人去了阿根廷、巴西和美国。</p>
      <ul>${M.PLACES.map(p => `<li>${it(p.it)}: ${p.what}.</li>`).join('')}</ul>
      <p>本单元推荐的情境有全球交流、自然世界、历史、政策与规划,以及交通。它也是这门课的压轴单元:它练习每一项解读性学习目标,以及<b>议论文</b>评分的每一项技能。本章的后半部分带你从资料到定稿,写出一篇作文。</p>`,
    cam: { target: [ST.map + 2.2, 0, 0.6], az: 0, el: 64, dist: 104 }, lit: 'p0', look: {}, scene: 'map',
    fig: "6 处地点,国内和国外",
  },
  {
    kicker: '6.1 · audio report', title: "听两遍的音频报道", sub: "先听大意，再听细节和态度",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas on Venice and the ${it("acqua alta")}, the high tides that flood the city (the speaker is hypothetical; the MOSE flood barriers are real and were first raised in 2020):</p>
      ${say(M.REPORT, "听报道", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>${p.name}</b>（图中${p.name === 'first play' ? 'blue' : 'red'}）：${p.listen}。笔记如 ${p.notes.map(it).join(', ')}。</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${it("Non possiamo fermare il mare. Possiamo però imparare a convivere con lui.")} The tone is neither alarm nor denial but calm realism.</p>
      <p>Note-taking that works in Italian: abbreviate (${it('cmq')} for ${it('comunque')}, ${it('x')} for ${it('per')}, ${it('xché')} for ${it('perché')}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "两次听，两种笔记",
  },
  {
    kicker: '6.2 · article and chart', title: "文章与图表", sub: "一条缆车,用文字和数字来看",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Hillside cities climb by cable: Genoa’s funiculars and lifts are part of its public transport. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four quarters to the centre:</p>
      ${commute}
      <p>The figure draws each quarter’s time before (paper) and after (blue), and the cabin climbing behind. One bar barely moves: ${M.COMMUTE.find(r => !r.cable).quarter} (red), the quarter without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.cable, 2.8, -1], az: -10, el: 18, dist: 56 }, lit: 'left', look: {}, scene: 'cable',
    fig: "缆车没有到达的街区",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "联系两份资料", sub: "文章中的一个论点，图表中的一个数字",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${it("Secondo l’articolo e il grafico, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="it">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${it("I quartieri con la stazione ci mettono circa la metà del tempo, ma La Valletta è quasi rimasta com’era: per questo i suoi abitanti si lamentano.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${it("la funivia ha ridotto l’inquinamento")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "每个论点与它的数字相连",
  },
  {
    kicker: '6.4 · words in context', title: "一个你不认识的词", sub: "让句子来定义它",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${it(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${it("mesi di")} says it lasts a long time, and ${it("razionare l’acqua")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${it("perciò, quindi, così")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${it("ma, bensì, invece")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${it('s-')} or ${it('dis-')} (undo: ${it("scaricare, disfare")}), ${it('-aio')} (a trade: ${it("il fornaio")}), ${it('-tà')} (an abstract noun: ${it("città, libertà")}), ${it("a-, in-")} + adjective + ${it('-ire')} (to become: ${it("peggiorare, invecchiare")}).</li>
        <li><b>Cognates, with care</b>: ${it('l’inquinamento')} is pollution, but ${it('attuale')} means current and ${it("la fabbrica")} is a factory.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "这个词周围的线索",
  },
  {
    kicker: '6.5 · real conditions', title: "如果发生:se + 现在时", sub: "可能成真的条件",
    body: `
      <p class="lede">论证靠条件推进:如果这样做,就会有那样的结果。意大利语通过 ${it('se')}(${it("il periodo ipotetico")})之后的时态来表明条件的可能性有多大。</p>
      <p><b>真实</b>条件,即可能发生的条件,在 ${it('se')} 之后用现在时(或将来时),结果用将来时、命令式或现在时:${it(M.REAL.words.join(' '))}(${M.REAL.en})图中条件(蓝色)升起,结果(红色)随之而来。</p>
      <ul>
        <li>${it("Se il governo investe nei treni, le emissioni diminuiranno.")}(将来时)</li>
        <li>${it("Se vedi della plastica sulla spiaggia, raccoglila.")}(命令式)</li>
        <li>${it("Se piove, il fiume cresce.")}(现在时:总是发生的事)</li>
      </ul>
      <p>意大利语也可以在两边都用将来时:${it("Se pioverà, annulleremo la gita.")} 它绝不会做的是在 ${it('se')} 之后用条件式:${it("se pioverebbe")} 是一个典型的错误。在作文中,真实条件做出的预测是你可以为之辩护的:${it("Se le città chiudono il centro, l’aria migliorerà.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "条件，然后是它的结果",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "如果是那样:se + 未完成过去时虚拟式", sub: "想象、提议、后悔",
    body: `
      <p class="lede"><b>假设</b>条件,即现在不是事实或不太可能的条件,在 ${it('se')} 之后用未完成过去时虚拟式(${it("congiuntivo imperfetto")}),结果用条件式。</p>
      <p>图中的杠杆把一个句子从真实翻转为假设;先变的是条件,然后是结果:</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="it">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>事实没有变;变的是说话者对它们的看法。第一个句子把更多公交车当作一种真实的可能,第二个句子则把它当作这座城市没有的东西。</p>
      <p>一个关于过去而没有发生的条件,用愈过去时虚拟式,结果用条件式(现在或过去):${it(M.PAST.it)}(${M.PAST.en})</p>
      <p>在作文中,假设是提出建议的自然方式:${it("Se le città potenziassero i mezzi pubblici, nessuno avrebbe bisogno dell’auto.")} 它也是语言控制一栏会注意到的结构。</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "一根拉杆：真实或假设",
  },
  {
    kicker: '6.7 · the imperfect subjunctive', title: "未完成过去时虚拟式", sub: "几乎每个动词都适用的一条规则",
    body: `
      <p class="lede">未完成过去时虚拟式建立在 imperfetto 之上,所以它自己的不规则动词很少。</p>
      <p>取 ${it('imperfetto')} 的词干(${it("parla-vo, ave-vo, dormi-vo")}),再加上 ${it("-ssi, -ssi, -sse, -ssimo, -ste, -ssero")}。这块板逐个人称点亮:</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="it">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="it">${p}</td>${M.VERBS.map(v => `<td lang="it">${M.imperf(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>imperfetto 词干较长的动词保持它:${it("fare → facevo → facessi")}、${it("dire → dicevo → dicessi")}、${it("bere → bevevo → bevessi")}。真正的不规则动词很少:${it("essere → fossi")}、${it("dare → dessi")}、${it("stare → stessi")}。</p>
      <p>除了 ${it('se')} 之外,它还出现在:</p>
      <ul>${M.TRIGGERS.map(([w, e]) => `<li>${w}: ${it(e)}</li>`).join('')}</ul>`,
    cam: { target: [ST.imperf, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'conj', look: {}, scene: 'imperf',
    fig: "3 个动词,逐个人称",
  },
  {
    kicker: '6.8 · cohesive devices', title: "关联词", sub: "两个想法之间的词",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="it">${c.a} <b>${c.c}</b> ${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Tuttavia")} and ${it('però')} turn against what came before; ${it('invece')} sets two things side by side.</li>
        <li>${it("Sebbene")}, ${it('benché')} and ${it('nonostante')} take the subjunctive (${it("sebbene costi di più")}); ${it("anche se")} takes the indicative (${it("anche se costa di più")}).</li>
        <li>For sequence: ${it("in primo luogo, in secondo luogo, infine")}; to conclude: ${it("in conclusione, insomma")}; to give an example: ${it("per esempio, cioè")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${it('inoltre')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "相同的分句，不同的关系",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "题目和三份资料", sub: "一段音频、一篇文章、一幅图表",
    body: `
      <p class="lede">议论文(占考试的 15%,10 分,55 分钟)给出一个问题和三份持不同观点的资料,其中一份是播放两遍的音频。你要表明立场,并用这三份资料全部来为它辩护。</p>
      <p>一道完整的练习题,使用考试固定的措辞(CED 第 100 页),为 Atlas 撰写(城市及其数字是虚构的)。封闭历史中心是一个意大利式的问题:大多数意大利城市都保留着一个 ${it('ZTL')},一个 ${it("zona a traffico limitato")},私家车需要许可才能进入。</p>
      <p lang="it">${M.STABLE} <b>${M.PROMPT}</b></p>
      <p><b>Fonte 1</b>,${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "听 Fonte 1", 'report', M.LANG, 2)}
      <p><b>Fonte 2</b>,${M.SOURCES[1].name}:</p>
      <blockquote lang="it">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Fonte 3</b>,${M.SOURCES[2].name}:</p>
      ${chart}
      <p>选边之前先读完这 3 份资料,并注意每一份的用处:音频提供各种声音(一位店主、医生、年长的居民),文章提供一种反对意见,图表提供检验两者的数字。</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "三份资料，依次展开",
  },
  {
    kicker: '6.10 · claims and evidence', title: "把论点与资料相连", sub: "每份资料都用到，每个论点都有支持",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="it">${c.it}</td><td lang="it">${c.srcs.map(x => `Fonte ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in Italian: ${it("secondo la Fonte 3, …")}; ${it("come afferma l’autore dell’articolo, …")}; ${it("il servizio (Fonte 1) mostra che…")}; a short quotation in ${it('« »')} or a paraphrase. The prompt allows citing by number, title or author.</p>
      <p>Then turn the claims into a position: ${it(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "每个论点与它的证据相连",
  },
  {
    kicker: '6.11 · organizing the essay', title: "作文，逐段来看", sub: "一份完成的终稿",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="it">${p.it}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${it("a patto che…")}, followed by the subjunctive), which the scoring allows; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${it("è vero… tuttavia…")}); the conclusion ends on a hypothetical (${it("Se le città potenziassero…, nessuno dovrebbe…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "五个段落，依次摆开",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "作文如何评分", sub: `五行里的${M.TOTAL}个得分点`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Two scoring notes change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it responds directly to the prompt.</li>
        <li>A response in English earns no position point and nothing for language.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written Italian, counts: final accents (${it("città, perché, più")}), ${it('è')} against ${it('e')}, apostrophes (${it("un’amica, po’, qual è")}), small letters for days, months, languages and nationalities (${it("il lunedì, a maggio, l’italiano, gli argentini")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "五栏，十分",
  },
  {
    kicker: "考试 · 议论文", title: "这 55 分钟", sub: "倒计时、听两遍、计划、写作、修改",
    body: `
      <p class="lede">考试时作文有 ${M.MINUTES} 分钟。音频播放之前会出现 ${M.COUNTDOWN} 分钟的倒计时:等待时请阅读题目和两份书面资料。</p>
      <p>图中让一个时钟沿着建议的计划走动(这是 Atlas 的划分;只有倒计时是 College Board 的):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} 分钟</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>在倒计时期间,在每份书面资料中划出一个你可以用的事实和一个你必须回应的事实。</li>
        <li>像报道那一页一样利用两次听的机会:先抓大意,再抓细节和说话者的态度。</li>
        <li>动笔之前先在纸上规划:一句话的立场、3 个论点、每个论点对应一份资料、一个让步。</li>
        <li>从一开始就用意大利语写;从英语翻译既费时间,又会在语言控制一栏上显现出来。</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "沿着计划走的钟",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "欧洲和美洲的纸浮雕:意大利,以及意大利移民定居的国家。", facts: () => [["已标出的地点", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.it} (${p.en}): ${p.what}.`, facts: () => [['country', p.has.join(' and ')]] }])),
  plays: { text: "录音沿着一条时间条播放两遍：第一遍（蓝色）听大意，第二遍（红色）听细节和态度。", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "第二遍" : 'first play']]; } },
  radio: { text: "音频报道:威尼斯、高潮和 MOSE 防潮闸(为 Atlas 撰写)。", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "缆车(假设数据)前后,每个街区到市中心的分钟数,之前为纸色,之后为蓝色。", facts: () => M.COMMUTE.map(r => [r.quarter, `${r.before} → ${r.after}`]) },
  left: { text: "没有车站的街区:几乎没有变化。文章里的抱怨,用一个数字表现出来。", facts: () => { const r = M.COMMUTE.find(x => !x.cable); return [[r.quarter, `${r.before} → ${r.after} 分钟`]]; } },
  cable: { text: "缆车:4 个车站,把山坡上的街区与地铁连起来。", facts: () => [['stations', '4']] },
  ties: { text: "文章中的每个论点与印证它的图表行相连。", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "一个生词（红色）和它的线索（蓝色）：它持续多久，造成什么。", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "真实条件:se + 现在时,然后是将来时。它可能发生。", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "同一个句子,真实或假设:se + 未完成过去时虚拟式,然后是条件式。", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "说话者的选择：把条件看作可能，还是看作不是那样。", facts: () => [['real', "se + 现在时"], ['hypothetical', "se + congiuntivo imperfetto"]] },
  conj: { text: "未完成过去时虚拟式:imperfetto 的词干加上 -ssi、-ssi、-sse、-ssimo、-ste、-ssero。", facts: s => { const k = M.turn(s, 'imperf', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.imperf(v, k)).join(' · ')]]; } },
  connector: { text: "两个分句之间的连接词：换掉它，关系就变了。", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "作文题：对它确立一个立场。", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "三份资料：一则音频报道（听两遍）、一篇评论文章、一幅图表。", facts: () => M.SOURCES.map(s => [s.it, s.name]) },
  claimties: { text: "三个论点，每个都与支持它的资料相连。每份资料至少用到一次。", facts: () => M.CLAIMS.map(c => [c.it, c.srcs.join(' + ')]) },
  paras: { text: "作文的五个段落，按顺序。", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `评分标准的五栏，共 ${M.TOTAL} 分。`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `这 ${M.MINUTES} 分钟：${M.COUNTDOWN} 分钟的倒计时，然后是建议的计划。`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "钟走到了哪里。", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
