// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Rilke's poem, quoted verbatim (source in model.js), all set inside lang="de" so translation leaves it
// alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "听") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (stanzas, who) => `<blockquote lang="de">${stanzas.map(s => s.join('<br>')).join('<br><br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed(), S = M.SURVEY.rows;

export const PAGES = [
  {
    kicker: "第 3 章", title: "艺术与创意", sub: "一个社群创造什么,以及它说什么",
    body: `
      <p class="lede">第 3 单元探讨艺术如何塑造日常生活,如何反映并挑战一种文化的观点,以及如何记录历史。</p>
      <p>图中点亮德国、奥地利和瑞士,并在其上钉出五处艺术地点:</p>
      <ul>${M.SITES.map(s => `<li>${de(s.name)} (${de(s.where)}): ${s.what}.</li>`).join('')}</ul>
      <p>维也纳分离派展馆的门上刻着它的格言:${de(M.MOTTO)}(每个时代有它的艺术,艺术有它的自由。)这是用八个词表达的一种观点:艺术应当属于它自己的时代,没有人该规定它应当是什么样子。</p>
      <p>本单元的情境有建筑、艺术遗产、美与美学、时尚与设计、文学,以及视觉艺术和表演艺术。它的一个核心问题,用 CED 的德语表述为:${de("Welchen Einfluss haben Kunst und Kreativität auf das tägliche Leben?")}</p>
      <p>这个单元的重要性有两重。它的阅读技能(数据、趋势、文本如何构成)贯穿整个选择题部分,而且课程项目也用到它:你在考试当天做的项目展示,就是在这一章里准备的。</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 66 }, lit: 'bauhaus', look: {}, scene: 'map',
    fig: "五处艺术地点",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "一把椅子作为产品", sub: "包豪斯、它的工坊,以及它们为何重要",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Design is art you can sit on, and the Bauhaus is its most famous German school.</p>
      <p>The figure builds one example:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${de(p.de)}): ${p.eg}.</li>`).join('')}</ul>
      <p>Walter Gropius founded the Bauhaus in Weimar in ${M.BAUHAUS.founded}; it moved to Dessau in ${M.BAUHAUS.dessau} and was closed in Berlin in ${M.BAUHAUS.closed}, under pressure from the Nazis. In ${M.BAUHAUS.unesco} its buildings in Weimar and Dessau became UNESCO World Heritage. Its students learned in workshops, at first each led by an artist (${de("der Formmeister")}) and a craftsman (${de("der Werkmeister")}).</p>
      <p>This is the move the presentation rubric rewards. ‘The chair is made of steel tubes’ describes a product. ‘Students made it in a workshop, taught by an artist and a craftsman together’ adds a practice. ‘Because the Bauhaus believed art and industry belong together, it designed things a factory could make for everyone’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("Am Bauhaus lernten Künstler und Handwerker zusammen, und ihre Möbel sollten für alle bezahlbar sein.", "听:一句关于包豪斯的话")}`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "立在一个观点上的椅子",
  },
  {
    kicker: '3.2 · data points', title: "读数据", sub: "一张图表和谈论它的报道",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${de(M.SURVEY.place)}:</p>
      <table class="data"><tr><th lang="de">${M.SURVEY.title}</th><th>%</th></tr>${S.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; Austrian voices from Vienna):</p>
      ${say(M.REPORT, "听报道", 'report', M.REPORT_LANG)}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${de("Wie viel Prozent der Jugendlichen waren im Theater?")} (${S[3][1]}%).</li>
        <li><b>A number in words</b>: the report says ${de("fast vier von fünf")} (almost four in five) for the cinema’s ${S[0][1]}%, and ${de("mehr als jeder dritte")} (more than one in three) for the museum’s ${S[2][1]}%. Expect the audio to round and the choices to paraphrase.</li>
        <li><b>What the numbers don’t say</b>: the chart puts the opera (red) at ${S[M.CHART_KEY][1]}%, and the reporter adds ${de("ausgerechnet in Wien")} (of all places, in Vienna). Only the voice tells you why one listener went: with her grandmother, on a cheap standing ticket (${de("der Stehplatz")}).</li>
      </ul>
      <p>Respondents could name more than one activity, so the bars add to more than 100%: read each as a share of everyone asked. Austrian German is worth hearing early: ${de("Jänner")} for January, ${de('heuer')} for this year, ${de("Servus")} for hello and goodbye.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "报道谈到的那根柱子",
  },
  {
    kicker: '3.3 · patterns and trends', title: "模式与趋势", sub: "什么在变化,又在何时转向",
    body: `
      <p class="lede">趋势是许多数据点合起来的走向。趋势题会问朝哪个方向、何时出现转折、变化了多少。</p>
      <p>图中显示一家城市博物馆六年的参观人数,单位为千人(虚构):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>把它当作一个有转折的故事来读。参观人数从 ${T.v[0]} 千人降到 ${T.years[lo]} 年的 ${T.v[lo]} 千人(红色),此后每年上升,${T.years[up]} 年超过了 ${T.years[0]} 年的水平。</p>
      <p>表达趋势的德语,值得整套学一学:</p>
      <ul>
        <li>${de("steigen, zunehmen, wachsen")}(上升);${de("sinken, abnehmen, zurückgehen")}(下降);${de("gleich bleiben")}(保持稳定)。</li>
        <li>${de("den Höchststand / Tiefststand erreichen")}(达到峰值/触底);${de('übertreffen')}(超过);${de("sich erholen")}(恢复)。</li>
        <li>${de("doppelt so viele, die Hälfte, ein Drittel")};${de("um 20 Prozent")}(下降了 20%);${de("sieben von zehn")}。</li>
        <li>德语的小数用逗号,千位用句点:${de("1.200 Jugendliche")}、${de("41,5 Prozent")}。</li>
      </ul>
      <p>一个典型选项:${de("Die Besucherzahlen haben sich erholt und das frühere Niveau übertroffen.")}在这里是对的。它的陷阱:${de("sind ständig gesunken")}(它们只下降了一次)和${de("sind gleich geblieben")}(它们从未如此)。</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 40 }, lit: 'low', look: {}, scene: 'trend',
    fig: "先下降,后恢复",
  },
  {
    kicker: '3.4 · how an article is organized', title: "一篇文章是怎样构成的", sub: "开头、背景、展开、声音、结论",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${de("Wie ist der Artikel aufgebaut?")} or ${de("Welche Funktion hat der dritte Satz?")}</p>
      <p>An article written for Atlas (the street and the baker are hypothetical; the East Side Gallery is real):</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="de">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back to 1990, when artists from all over the world painted a stretch of the Berlin Wall, now the East Side Gallery. Its function is not to teach you about Berlin; it gives the new mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${de("zuerst … dann … schließlich")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "每个句子及其作用",
  },
  {
    kicker: '3.5 · literary text', title: "一个文学文本", sub: "里尔克,以及一首诗的形状",
    body: `
      <p class="lede">文学文本是一种阅读题型:一首诗、一个故事、一个场景。题目问它是什么意思,以及它是怎么构成的。</p>
      <p>赖纳·马利亚·里尔克,1875 年生于布拉格,1902 年前后在巴黎写下了这首诗,当时他在植物园的动物园里观察了一只黑豹:</p>
      ${verse(M.POEM.stanzas, M.POEM.who)}
      ${say(M.POEM.stanzas.flat().map(l => ['A', l]), "听这首诗", 'lecture')}
      <p>结构一节一节地向内推进(图中为红色):</p>
      <table class="data">${M.POEM.roles.map(([d, e], i) => `<tr><td>${i + 1}</td><td lang="de">${d}</td><td>${e}</td></tr>`).join('')}</table>
      <p>第一节把笼子翻转过来:栏杆似乎从它身旁掠过,而不是它走过栏杆,直到有了${de("tausend Stäbe")},而在它们后面是${de("keine Welt")}。第二节让它的踱步变成绕着${de("Mitte")}的舞蹈,那里站着一个麻木的强大意志。第三节让一个形象进来,它在他的心中死去。最后一行比其他行短了一个音步:诗在这里戛然而止,就像那个形象一样。</p>
      <p>这样一首诗的常见题目:</p>
      <ul>
        <li>${de("Welches Stilmittel wird in Vers 3 und 4 verwendet?")}重复(${de("die Wiederholung")}:${de("tausend Stäbe … tausend Stäben")})。</li>
        <li>${de("Was zeigt der Vergleich „wie ein Tanz von Kraft“?")}无处施展的力量。</li>
        <li>文学词汇:${de("der Vers")}(诗行)、${de("die Strophe")}(诗节)、${de("der Reim")}、${de("die Stimmung")}(情绪)、${de("der Vergleich")}(明喻)。</li>
        <li>旧的拼写在较早的文本中很常见:${de('daß')}就是今天的${de('dass')}。</li>
      </ul>`,
    cam: { target: [ST.poem - 1, 2.6, 0], az: -10, el: 16, dist: 42 }, lit: 'panther', look: {}, scene: 'poem',
    fig: "栏杆、圆圈、形象",
  },
  {
    kicker: '3.6 · promotional material', title: "一张海报", sub: "标题、细节和行动号召",
    body: `
      <p class="lede">宣传材料的目的是让你去做某件事。它的结构几乎总是一样:一个吸引人的标题、提供信息的细节、一个号召行动。</p>
      <p>为 Atlas 而写的一张海报(其中的市集是虚构的):</p>
      ${passage(M.POSTER.lines)}
      <p>标题(蓝色)点明活动;第 2 到 5 行是读者需要的事实(什么、何时、多少钱、给孩子的是什么);第 ${M.POSTER.call + 1} 行(红色)是号召行动:${de(M.POSTER.lines[M.POSTER.call])}请注意正式的${de("Sie")}:德语海报面对不认识的成年人,通常会保持这种距离,即使语气友好。</p>
      <p>关于海报的题目围绕受众(${de("An wen richtet sich das Plakat?")}:当地的手艺人和家庭)、目的、细节和推断:${de("Anmeldung nötig")}(需要报名)暗示儿童工坊名额有限。要知道的两个缩写:${de("e. V.")}(${de("eingetragener Verein")},注册协会)和${de("Uhr")}(用 24 小时制)。</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "海报要你做什么",
  },
  {
    kicker: '3.7 · relative clauses', title: "用 der、die、das 连接思路", sub: "关系代词,以及位于末尾的动词",
    body: `
      <p class="lede">Use a variety of cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${de(M.REL.a)} ${de(M.REL.b)} In the figure the repeated ${de("der Maler")} gives way to the relative pronoun ${de('der')} (red), and the verb ${de('hat')} (red) slides to the end of its clause:</p>
      <p>${de(M.REL.joined)} (The painting is Albrecht Dürer’s self-portrait of 1500, now in the Alte Pinakothek in Munich.)</p>
      <p>Two rules make German relative clauses:</p>
      <ul>
        <li><b>The verb goes to the end.</b> A relative clause is a subordinate clause, so its conjugated verb stands last, after any participle or infinitive: ${de("…, der das Bild gemalt hat")}. A comma always opens it, and closes it if the sentence goes on.</li>
        <li><b>Gender and number from the noun; case from the clause.</b> The pronoun agrees with the noun it refers to (${de("der Maler")}: masculine singular) but takes the case of its job inside its own clause.</li>
      </ul>
      <table class="data"><tr><th></th><th>masc.</th><th>fem.</th><th>neut.</th><th>plural</th></tr>${M.RELATIVES.map(r => `<tr>${r.map((c, i) => i ? `<td lang="de">${c}</td>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</table>
      <table class="data">${M.REL_EG.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric’s organization row counts relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.6], az: 0, el: 46, dist: 48 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "动词滑到末尾",
  },
  {
    kicker: '3.8 · comparisons', title: "比较", sub: "höher als, so hoch wie, am höchsten",
    body: `
      <p class="lede">比较是描述艺术的语法:这座建筑、那种风格,过去和现在。</p>
      <p>图中大教堂(蓝色)在博物馆旁边变化高度,红线标出博物馆的高度:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="de">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>比较级加${de('-er')},并带${de('als')}:${de("schöner als")}、${de("moderner als")}。许多短形容词还要加变音符号:${de("alt, älter")};${de("groß, größer")}。</li>
        <li>表示相等:${de("so … wie")};${de("nicht so … wie")}是说“较少”的礼貌方式。</li>
        <li>最高级:动词后用${de("am … -sten")}(${de("Dieses Bild gefällt mir am besten")}),名词前用${de("der, die, das … -ste")}(${de("das höchste Gebäude")})。</li>
        <li>不规则形式:${M.IRREG.map(([a, b, c]) => `${de(a)} → ${de(b)}, ${de(c)}`).join('; ')}。</li>
      </ul>
      <p>一个值得记住的真实例子:${de("Das Ulmer Münster ist höher als der Kölner Dom.")}乌尔姆教堂的塔高 ${M.TOWERS.ulm} 米,从 1890 年起是世界上最高的教堂塔楼,直到 2025 年被巴塞罗那的圣家堂超过;科隆大教堂的双塔高 ${M.TOWERS.koeln} 米。</p>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "更低、一样高、更高",
  },
  {
    kicker: '3.9 · register', title: "寄存器", sub: "对朋友,还是对评委团",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${de(r.form)})</td><td lang="de">${r.de}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.de, `听:${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the possessives all move together: ${de("du kommst, dir, dein")} against ${de("Sie kommen, Ihnen, Ihr")}. Formal ${de("Sie")} and its forms are always capitalized, which is how you tell it from ${de('sie')} (she, they) in writing. To a group of friends, it is ${de('ihr')}: ${de("Kommt ihr zu meiner Präsentation?")}</p>
      <p>Your Project Presentation is a formal talk: open with ${de("Guten Tag")} or ${de("Heute möchte ich Ihnen … vorstellen")}, not ${de("Hallo Leute!")}. Avoid fillers (${de("ähm, halt, sozusagen")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "差距就是语域",
  },
  {
    kicker: '3.10 · research strategies', title: "研究项目", sub: "从资料来源到因素",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project topic is published in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${de(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="de">${s}</td><td lang="de">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘the German-speaking world’, but brass bands in an Upper Austrian village, or Carnival (${de("die Fasnacht")}) in Basel.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in German and note them</b> (${de("Laut einem Artikel aus …")}, ${de("In einem Interview erklärt …")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not general knowledge.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit through the AP Digital Portfolio by April 30, is the only thing you may look at while you present.</p>`,
    cam: { target: [ST.research + 1, 1.6, 0], az: 0, el: 22, dist: 54 }, lit: 'sources', look: {}, scene: 'research',
    fig: "每份资料与一个因素相连",
  },
  {
    kicker: '3.11 · the Project Presentation', title: "项目陈述", sub: `${M.PRES.prep} 分钟准备,${M.PRES.talk} 分钟发言`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="de">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions (${de("Erstens … Außerdem … Zum Schluss …")}); <b>language control</b>, varied structures (relative clauses, comparisons, the verb in the right place) and culturally relevant expressions (${de("das Kulturerbe")}, ${de("die Tradition pflegen")}, ${de("Gänsehaut bekommen")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Guten Tag. Heute möchte ich Ihnen vorstellen, wie die Volksmusik die Identität einer Gemeinschaft in den Schweizer Alpen ausdrückt. Ich spreche über drei Faktoren: die Instrumente, die Lieder und die Feste.", "听:一段开场白")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "五个部分,按发言顺序",
  },
  {
    kicker: '3.12 · rate and intonation', title: "语速与语调", sub: "陈述句如何变成疑问句",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>A German yes/no question usually puts the verb first (${de("Kommst du zum Konzert?")}) and rises at the end. In speech the same rise can turn a statement into a question with no change of word order. In the figure the syllables rise and fall with the voice: ${de(M.TONE.forms[0])} falls at the end; ${de(M.TONE.forms[1])} rises on the last syllable (red), checking or surprised.</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "听:疑问句" : "听:陈述句")).join(' ')}
      <ul>
        <li>Questions with a question word (${de("Wo …? Warum …?")}) usually fall, like statements.</li>
        <li>In a list, the voice rises on each item and falls on the last: ${de("die Instrumente, die Lieder und die Feste")}.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Long words</b>: German compounds (${de("Kunsthandwerkermarkt")}) are said as one word with one main stress, on the first part. Practice your opening and transitions aloud until they flow.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 34 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "音高,一个音节一个音节地看",
  },
  {
    kicker: '3.13 · word stress', title: "词重音", sub: "词干、外来词、前缀",
    body: `
      <p class="lede">Clear pronunciation (the delivery row) depends on putting the stress where a German ear expects it. German writes no accent marks, so the rules have to be learned.</p>
      <p>The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="de">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "听")}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Native words</b> stress the stem, usually the first syllable: ${de("Bilder, malen, Maler, Farbe")}.</li>
        <li><b>Unstressed prefixes</b> never take the stress: ${de("be-, ge-, er-, ver-, zer-, ent-, emp-")}: ${de("beschreiben, gemalt, verstehen")}.</li>
        <li><b>Separable prefixes</b> always do: ${de("ausstellen, anfangen, vorstellen")}. So ${de("die Ausstellung")} (exhibition) is stressed on ${de('Aus-')}.</li>
        <li><b>Loanwords</b> often keep their stress late: ${de("Museum, Theater, Konzert, Musik, Skulptur")}; and endings like ${de("-ei, -ie, -tion, -ur")} are stressed: ${de("Malerei, Galerie, Tradition, Kultur")}.</li>
      </ul>
      <p>Two sounds that change meaning: the umlauts (${de('schon')} already, ${de('schön')} beautiful) and the length of a vowel (${de("Stadt")} city, short; ${de("Staat")} state, long).</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w1', look: {}, scene: 'stress',
    fig: "重读音节,逐词来看",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "纸质浮雕的中欧。列支敦士登和卢森堡也以德语为官方语言之一,但对这张地图的图块来说太小。", facts: () => [["已标出的地点", `${M.SITES.length}`]] },
  dach: { text: "德国、奥地利和瑞士:德语在三国都是官方语言(在瑞士与法语、意大利语和罗曼什语并列)。", facts: () => [['countries', "Deutschland, Österreich, die Schweiz"]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.de}）。`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one activity could be named, so the bars add to more than 100%.`, facts: () => S.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "歌剧:最低的一根柱子,报道认为这在维也纳这样的城市里尤其引人注意。", facts: () => [[S[M.CHART_KEY][0], `${S[M.CHART_KEY][1]}%`]] },
  radio: { text: "音频材料:一位记者和一位年轻听众,为 Atlas 而写,用奥地利德语朗读。", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "趋势转折的那一年:最低点,此后每年都在上升。", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["重新超过 " + T.years[0], String(T.years[up])]] },
  article: { text: "一篇为 Atlas 撰写的文章,一句一句地看:每个句子起什么作用。", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "里尔克,Der Panther:三节,每节四行,押 abab 韵,从目光到踱步再到内心。", facts: s => { const k = M.turn(s, 'poem', 3).k; return [[`stanza ${k + 1}`, M.POEM.roles[k][0]]]; } },
  cage: { text: "栏杆,似乎从它身旁掠过:“als ob es tausend Stäbe gäbe”。", facts: () => [['poem', "Neue Gedichte, 1907"]] },
  panther: { text: "黑豹绕着一个中心打转,那里站着一个麻木的强大意志;偶尔一个形象进来,在他的心中死去。", facts: s => [['now', M.POEM.roles[M.turn(s, 'poem', 3).k][1]]] },
  poster: { text: "一张为 Atlas 撰写的海报:标题、细节、行动号召。", facts: () => [["行动号召", M.POSTER.lines[M.POSTER.call]]] },
  first: { text: "第一句:它点明画家,即关系代词要回指的名词。", facts: () => [['', M.REL.a]] },
  joined: { text: "带关系从句的一句话:der 回指 der Maler,变位动词放到末尾。", facts: s => [['now', M.relU(M.U(s, 'rel')).go > 0.5 ? M.REL.joined : M.REL.b]] },
  towers: { text: "一座假设的博物馆(左)和大教堂(右)。", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "博物馆的高度,被带到另一边:低于大教堂顶端,niedriger als;齐平,so hoch wie;高于,höher als。", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "语体即距离:对朋友用 du,对评委团用 Sie。", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.de]]; } },
  sources: { text: `一个练习主题的研究:${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `分成五部分的展示:${M.PRES.talk} 分钟,至少 ${M.PRES.factors} 个因素。`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "同样的字词,作陈述句和疑问句:只有最后一个音节的音高不同。", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
};
