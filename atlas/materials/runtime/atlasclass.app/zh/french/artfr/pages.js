// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Hugo's poem, quoted verbatim (source in model.js), all set inside lang="fr" so translation leaves it
// alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "听") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (stanzas, who) => `<blockquote lang="fr">${stanzas.map(s => s.join('<br>')).join('<br><br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed(), R = M.SURVEY.rows;

export const PAGES = [
  {
    kicker: "第 3 章", title: "艺术与创意", sub: "一个社群创造什么,以及它说什么",
    body: `
      <p class="lede">第 3 单元探讨艺术如何塑造日常生活,如何反映并挑战一种文化的观念,社群如何看重它,以及它如何记录历史。</p>
      <p>图中标出了法语世界各地的五处艺术与节庆地点:</p>
      <ul>${M.SITES.map(s => `<li>${fr(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>本单元的语境有建筑、艺术遗产、美与美学、时尚与设计、文学,以及视觉艺术和表演艺术。它的两个基本问题,用课程说明(CED)中的法语表述为:${fr("Comment l’art et la créativité peuvent-ils influencer la vie quotidienne ?")} 和 ${fr("Comment l’art peut-il à la fois défier et refléter les perspectives culturelles ?")}</p>
      <p>这个单元的重要性有两层。它的阅读技能(数据、趋势、文本如何构成)贯穿整个选择题部分。而且课程项目也是在这里搭建的:研究、提纲,以及你在考试当天做的项目展示(Project Presentation)。</p>`,
    cam: { target: [ST.map + 1.4, 0, -3.4], az: 0, el: 64, dist: 72 }, lit: 'louvre', look: {}, scene: 'map',
    fig: "五处艺术与节庆地点",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "作为产品的一件乐器", sub: "科拉琴、格里奥,以及它们为何重要",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has.</p>
      <p>The figure builds one example from West Africa, where French is an official or working language in Mali, Senegal and Guinea:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${fr(p.fr)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The kora is the ${M.KORA.strings}-string harp-lute of the Mande peoples. It is played by the ${fr('griots')} (in Mande, <i>jeli</i>), families of musicians and storytellers who have kept histories, such as the epic of Sundiata, and each family’s lineage in song and speech for centuries.</p>
      <p>This is the move the presentation rubric rewards. ‘The kora is made from a calabash’ describes a product. ‘A griot sings a family’s lineage at a baptism or a wedding’ adds a practice. ‘The griot is called on because, in this culture, memory is kept in the spoken word, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("Au Mali et au Sénégal, le griot chante l’histoire des familles en jouant de la kora.", "听:一个关于科拉琴的句子")}`,
    cam: { target: [ST.ppp, 1.4, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "一件立足于观念之上的乐器",
  },
  {
    kicker: '3.2 · data points', title: "读数据", sub: "一张图表和谈论它的报道",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="fr">${M.SURVEY.title}</th><th>%</th></tr>${R.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; voices from Montréal, in Québec French):</p>
      ${say(M.REPORT, "听报道", 'report', M.REPORT_LANG)}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${fr("Quel pourcentage de jeunes va au théâtre ?")} (${R[4][1]}%).</li>
        <li><b>A value in words</b>: the report turns ${R[0][1]}% into ${fr("plus de sept jeunes sur dix")}. Expect the exam to paraphrase numbers this way: ${fr("la moitié")} (half), ${fr("un quart")}, ${fr("deux sur trois")}.</li>
        <li><b>What the numbers don’t say</b>: the chart puts museums (red) at ${R[M.CHART_KEY][1]}%; only the voice adds that many young people discovered them with school.</li>
      </ul>
      <p>Listen for the regional voice: the young Montrealer says ${fr('pis')}, everyday Québec speech for ${fr('puis')} (and, then). Respondents could choose more than one outing, so the bars add to more than 100%.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "报道谈到的那根柱子",
  },
  {
    kicker: '3.3 · patterns and trends', title: "模式与趋势", sub: "什么在变化,又在何时转向",
    body: `
      <p class="lede">趋势是许多数据点合在一起的走向。趋势题问往哪个方向、何时转向,以及变化多少。</p>
      <p>图中显示一家城市艺术博物馆六年的参观人数,单位为千人(假设的):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>把它当作一个有转折的故事来读。参观人数从 ${T.v[0]} 千人降到 ${T.years[lo]} 年的 ${T.v[lo]} 千人(红色),此后逐年上升,在 ${T.years[up]} 年超过了 ${T.years[0]} 年的水平。</p>
      <p>趋势的法语表达值得成套地学:</p>
      <ul>
        <li>${fr("augmenter, croître, progresser")}(上升);${fr("diminuer, baisser, chuter")}(下降);${fr("rester stable")}(保持稳定)。</li>
        <li>${fr("atteindre un sommet / son niveau le plus bas")}(达到峰值/触底);${fr('dépasser')}(超过);${fr("se redresser, reprendre")}(恢复)。</li>
        <li>${fr("le double, la moitié, un tiers")};${fr("une hausse de 20 %")},${fr("une baisse de 20 %")};${fr("sept sur dix")}。</li>
      </ul>
      <p>一个典型的选项:${fr("La fréquentation a repris et a dépassé son niveau d’avant.")} 这里为真。它的陷阱:${fr("a diminué de façon constante")}(它只下降过一次)和 ${fr("est restée stable")}(它从未这样)。法语数字的小数点是逗号,千位用空格:${fr('1 000')}、${fr('2,5 %')}。</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "先下降,后恢复",
  },
  {
    kicker: '3.4 · how an article is organized', title: "一篇文章是怎样构成的", sub: "开头、背景、展开、声音、结论",
    body: `
      <p class="lede">Identify organizing and rhetorical structures and strategies. Questions ask ${fr("Comment l’article est-il organisé ?")} or ${fr("Quel est le rôle de la troisième phrase ?")}</p>
      <p>An article written for Atlas (the street and Nadia are hypothetical; Brussels’ comic-strip murals are real):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="fr">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back to Brussels, whose walls have carried murals of Belgian comic strips since the early 1990s. Its function is not to teach you about comics; it gives this mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${fr("d’abord… ensuite… enfin")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "每个句子及其作用",
  },
  {
    kicker: '3.5 · literary text', title: "一个文学文本", sub: "雨果,以及一首诗的形状",
    body: `
      <p class="lede">文学文本是一种阅读题型:一首诗、一个故事、一个场景。题目问它的含义,以及它是如何构成的。</p>
      ${verse(M.POEM.stanzas, M.POEM.who)}
      ${say(M.POEM.stanzas.flat().map(l => ['A', l]), "听这首诗", 'lecture')}
      <p>(“明天,拂晓,在田野泛白的时刻,我就启程。你看,我知道你在等我……”)</p>
      <p>这一结构是一次<b>以将来时讲述的旅程</b>,图中画成三步,每节一步:出发(${fr("je partirai, j’irai")})、行走本身(${fr("je marcherai")})、抵达。在十一行里,读者可以相信这是一位情人去会见某人。第 11 行使之转折(红色):${fr("je mettrai sur ta tombe")}。那个在等待的“你”已经死去。雨果把这首诗的日期写作 1847 年 9 月 3 日,那是他的女儿莱奥波尔蒂娜去世四周年的前一天。</p>
      <p>关于这样一首诗的题目:</p>
      <ul>
        <li>${fr("Quel temps verbal domine le poème ?")} 简单将来时(${fr("le futur simple")})。</li>
        <li>${fr("Qu’apprend-on dans le dernier vers de la troisième strophe ?")} 那个人已经去世:诗的转折。</li>
        <li>文学词汇:${fr("le vers")}(诗行)、${fr("la strophe")}(诗节)、${fr("le ton")}、${fr("la répétition")}、${fr('l’anaphore')}(${fr("j’irai… j’irai")})。</li>
      </ul>`,
    cam: { target: [ST.poem + 0.6, 3.4, 0], az: -6, el: 8, dist: 30 }, lit: 'walk', look: {}, scene: 'poem',
    fig: "三节诗,一次行走",
  },
  {
    kicker: '3.6 · promotional material', title: "一张海报", sub: "标题、细节和行动号召",
    body: `
      <p class="lede">宣传材料的目的是让你去做某件事。它的结构几乎总是一样:吸引眼球的标题、提供信息的细节、行动号召。</p>
      <p>一张为 Atlas 撰写的海报(这个节庆是虚构的):</p>
      ${passage(M.POSTER.lines)}
      <p>标题(蓝色)点明活动;第 3 到 5 行是读者需要的事实(何时、何地、多少钱、孩子有什么);第 ${M.POSTER.call + 1} 行(红色)是行动号召:${fr(M.POSTER.lines[M.POSTER.call])} 注意 ${fr('vous')}:法语广告通常以 ${fr('vous')} 称呼公众,既礼貌又是复数,而西班牙语海报往往会说 ${fr('tú')}。</p>
      <p>读时间和日期要按法语的方式:${fr("14 h")} 是下午 2 点,日在月之前(${fr("le 1er juin")},每月一号用 ${fr('1er')})。关于海报的题目围绕对象(${fr("À qui s’adresse l’affiche ?")})、目的、细节和推断:${fr("dans la limite des places disponibles")}(名额有限)暗示最好早点到。</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "海报要你做什么",
  },
  {
    kicker: '3.7 · relative pronouns', title: "用 qui 和 que 连接想法", sub: "作为衔接手段的关系代词",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${fr(M.REL.a)} ${fr(M.REL.b)} In the figure the repeated ${fr("le griot")} (red) gives way to ${fr('qui')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${fr(M.REL.joined.join(' '))}</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="fr">${r}</td><td>${e}</td><td lang="fr">${x}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Qui or que?</b> Not person versus thing, as in English: ${fr('qui')} is the subject of the verb that follows (${fr("l’artiste qui expose")}), ${fr('que')} its object (${fr("le tableau que nous avons vu")}). ${fr("Que")} becomes ${fr('qu’')} before a vowel; ${fr('qui')} never does.</li>
        <li>${fr("Dont")} replaces ${fr('de')} + a noun: ${fr("parler de ce peintre")} → ${fr("le peintre dont je t’ai parlé")}.</li>
        <li>With ${fr('que')} and a compound past, the past participle agrees with the noun before it: ${fr("les fresques que j’ai vues")}.</li>
      </ul>
      <p>The rubric’s organization row counts cohesive devices like these; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 50 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "两个句子合成一个",
  },
  {
    kicker: '3.8 · transitions', title: "过渡", sub: "告诉听众你要去哪里的词",
    body: `
      <p class="lede">过渡语是路标:每一个都告诉听众下一个想法与上一个想法是什么关系。板上按作用分组,一次一行。</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="fr">${t.fr.join(', ')}</td></tr>`).join('')}</table>
      <p>两点提醒:</p>
      <ul>
        <li>${fr("Bien que")}(尽管)后面接虚拟式:${fr("Bien que ce soit cher, ça vaut la peine.")} ${fr("Même si")}(即使)后面接陈述式:${fr("Même si c’est cher…")}</li>
        <li>${fr("Puisque")} 给出听者已经接受的理由;${fr("parce que")} 给出新信息;${fr("c’est pourquoi")} 和 ${fr('donc')} 给出结果。</li>
      </ul>
      <p>做展示时,要加上构建一场发言的过渡语:${fr("Tout d’abord…")}、${fr("Un autre facteur important est…")}、${fr('Enfin…')}、${fr("Pour conclure…")}。口头说出来,它们起的作用就像书面上的段落。</p>
      ${one("Tout d’abord, l’art raconte l’histoire de la communauté. De plus, il réunit plusieurs générations. Cependant, il doit aujourd’hui trouver de nouveaux publics.", "听:一场发言中的过渡语")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "过渡语,一次一种作用",
  },
  {
    kicker: '3.9 · comparisons', title: "比较", sub: "plus、moins 和 aussi … que",
    body: `
      <p class="lede">比较是描述艺术的语法:这座建筑、那种风格,过去和现在。</p>
      <p>图中,大教堂(蓝色)在博物馆旁边改变高度,红线标出博物馆的高度:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="fr">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>用形容词:${fr("plus / moins / aussi + adjective + que")}。形容词仍要保持一致:${fr("La tour est plus haute que le musée.")}</li>
        <li>用名词:${fr("plus de / moins de / autant de + noun + que")}(${fr("autant de tableaux que")});用动词:${fr("plus que, moins que, autant que")}(${fr("Elle peint plus que moi.")})。</li>
        <li>当形容词放在名词后面时,最高级要重复冠词:${fr("l’œuvre la plus célèbre du musée")}。注意它后面用 ${fr('de')}(of / in),而不是 ${fr('dans')}。</li>
        <li>不规则形式:${M.IRREG.map(([a, b, c]) => `${fr(a)} → ${fr(b)}, ${fr(c)}`).join('; ')}。${fr("Meilleur")} 是形容词(更好的电影),${fr('mieux')} 是副词(她唱得更好)。</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "更高、一样高、不那么高",
  },
  {
    kicker: '3.10 · register', title: "tu 还是 vous", sub: "一位朋友,还是一个评审团",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a jury.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="fr">${r.fr}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.fr, `听:${r.who}`)).join(' ')}
      <p>The pronouns, the verbs and the vocabulary move together: ${fr('ça')} becomes ${fr('cela')}, a question by intonation (${fr("Tu viens ?")}) becomes one by inversion (${fr("Viendrez-vous ?")}).</p>
      <ul>
        <li>${fr("Vous")} is both the polite singular and every plural: a group of friends is ${fr('vous')} too.</li>
        <li>Where the line falls varies across the francophone world: in Québec ${fr('tu')} reaches further (colleagues, often strangers of your age); in France, ${fr('vous')} stays longer with adults you don’t know.</li>
      </ul>
      <p>Your Project Presentation is a formal talk: open with ${fr("Bonjour à tous")} or ${fr("Aujourd’hui, je vais vous présenter…")}, not ${fr("Salut, les amis !")} Avoid fillers (${fr("genre, euh, tu vois")}); the delivery row lists them among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "差距就是语域",
  },
  {
    kicker: '3.11 · research strategies', title: "研究项目", sub: "从资料来源到因素",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project prompt and a packet of 6–8 sources arrive in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic built on the unit’s essential question: ${fr(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="fr">${s}</td><td lang="fr">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Africa’ or ‘the French-speaking world’, but Dakar, or Montréal’s Haitian community.</li>
        <li><b>Pick three factors</b> that answer the prompt, and look for one specific example of each.</li>
        <li><b>Use credible sources, and note them</b> (${fr("D’après un article de…")}): the CED warns against personal anecdotes and stereotypes in place of researched examples, and asks for cultural institutions, reputable news and authentic media from the community.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit in AP Digital Portfolio by April 30, is what you may look at while you present.</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 22, dist: 42 }, lit: 'sources', look: {}, scene: 'research',
    fig: "每份资料与一个因素相连",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "项目陈述", sub: `${M.PRES.prep} 分钟准备,${M.PRES.talk} 分钟发言`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="fr">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${fr("le patrimoine")}, ${fr("la tradition orale")}, ${fr("ça me donne la chair de poule")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Bonjour à tous. Aujourd’hui, je vais vous présenter comment l’art raconte l’histoire d’une communauté de Dakar. Je vais parler de trois facteurs : la parole des griots, les fresques et les festivals.", "听:一段开场白")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "五个部分,按发言顺序",
  },
  {
    kicker: '3.13 · rate and intonation', title: "语速与语调", sub: "陈述句如何变成疑问句",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points.</p>
      <p>In everyday French a yes/no question often has exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${fr(M.TONE.forms[0])} falls at the end; ${fr(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "听:疑问句" : "听:陈述句")).join(' ')}
      <ul>
        <li><b>Stress</b> falls on the last syllable of each group of words, not of each word: ${fr("un festival / de musique / en plein air")}. Words inside the group run level.</li>
        <li><b>Linking</b>: French joins words. ${fr("Enchaînement")} carries a pronounced final consonant onto the next vowel (${fr('une‿œuvre')}); ${fr('liaison')} sounds a normally silent one (${fr('les‿artistes')}, ${fr('vous‿allez')}). Never link over ${fr('et')}: ${fr("Paris et | Dakar")}.</li>
        <li>Questions with a question word (${fr("Où… ? Pourquoi… ?")}) usually fall, like statements.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "音高,一个音节一个音节地看",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "大西洋两岸的法语世界:法国、西非、海地和魁北克。", facts: () => [["已标出的地点", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.fr}）。`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one outing could be chosen, so the bars add to more than 100%.`, facts: () => R.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "博物馆:报道特别指出的那根柱子,并用学校参观来解释。", facts: () => [[R[M.CHART_KEY][0], `${R[M.CHART_KEY][1]}%`]] },
  radio: { text: "音频资料:一位记者和一位年轻的蒙特利尔人,为 Atlas 撰写,用魁北克法语。", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "趋势转折的那一年:最低点,此后每年都在上升。", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["重新超过 " + T.years[0], String(T.years[up])]] },
  article: { text: "一篇为 Atlas 撰写的文章,一句一句地看:每个句子起什么作用。", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "Victor Hugo, « Demain, dès l’aube… »:三节诗,十二行,一次以将来时讲述的行走。", facts: () => [['stanzas', `${M.POEM.stanzas.length}`], ['tense', "le futur simple"]] },
  walk: { text: "一节一节地看这次行走。第三节(红色)使诗转折:等待的人在坟墓里。", facts: s => [["已显示的诗节", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.stanzas.length}`]] },
  poster: { text: "一张为 Atlas 撰写的海报:标题、细节、行动号召。", facts: () => [["行动号召", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "一个带关系从句的句子:qui 代替重复的主语。", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "第二个句子。它的主语重复了第一个句子的主语,所以可以变成关系从句。", facts: () => [['', M.REL.b]] },
  transitions: { text: "按作用分组的过渡语。", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.fr.join(', ')]]; } },
  towers: { text: "一座假设的博物馆(左)和大教堂(右)。", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "把博物馆的高度延伸过去:在它之上,plus haut;齐平,aussi haut que;在它之下,moins haut。", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "语域即距离:对朋友用 tu,对评审团用 vous。", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.fr]]; } },
  sources: { text: `一个练习主题的研究:${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `分成五部分的展示:${M.PRES.talk} 分钟,至少 ${M.PRES.factors} 个因素。`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "同样的字词,作陈述句和疑问句:只有最后一个音节的音高不同。", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
