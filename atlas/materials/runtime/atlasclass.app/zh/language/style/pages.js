// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every passage is quoted verbatim from a public-domain text fetched for this chapter (URL beside it);
// sentences without a source were written for Atlas and the page says so. Figure words and weights come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

// a passage, set off, with its source on the line below
const q = (t, who) => `<blockquote>${t}<span class="who">${who}</span></blockquote>`;
const E = M.EXAM, J = M.JOINTS, C = M.COMPARE;
const PAINE = "Thomas Paine, <i>The American Crisis</i>, No. I, December 1776";   // https://www.gutenberg.org/cache/epub/3741/pg3741.txt
const DOUG = "Frederick Douglass, <i>Narrative of the Life of Frederick Douglass</i>, 1845, chapter VI";   // https://www.gutenberg.org/cache/epub/23/pg23.txt
const FDR33 = "富兰克林·D·罗斯福,第一次就职演说,1933 年 3 月 4 日";   // https://www.presidency.ucsb.edu/documents/inaugural-address-8
const FDR41 = "Franklin D. Roosevelt, address to Congress, December 8, 1941";   // https://www.presidency.ucsb.edu/documents/address-congress-requesting-declaration-war-with-japan
const JFK = "约翰·F·肯尼迪,就职演说,1961 年 1 月 20 日";   // https://www.presidency.ucsb.edu/documents/inaugural-address-2
const EMER = "Ralph Waldo Emerson, “Self-Reliance,” 1841";   // https://www.gutenberg.org/cache/epub/2944/pg2944.txt
const WALDEN = "Henry David Thoreau, <i>Walden</i>, 1854";   // https://www.gutenberg.org/cache/epub/205/pg205.txt
const SWIFT = "Jonathan Swift, <i>A Modest Proposal</i>, 1729";   // https://www.gutenberg.org/cache/epub/1080/pg1080.txt
const scaleTable = `<table class="data"><tr><th>词</th><th>隐含义</th></tr>${M.SCALE.map(s => `<tr><td>${s.w}</td><td>${M.feel(s.c)}</td></tr>`).join('')}</table>`;
const jointTable = `<table class="data"><tr><th>标点</th><th>它对两个部分关系的说明</th></tr>${J.map(j => `<tr><td>${j.mark} (${j.sign.trim()})</td><td>${j.job}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 4 章", title: 'Style', sub: "措辞、比较、句法和标点",
    body: `
      <p class="lede">Two writers can make the same claim and sound nothing alike. The difference is <b>style</b>: the mix of word choice, syntax and conventions a writer uses.</p>
      <p>The figure runs one sentence, written for Atlas, through all three. A single word changes, “approved” to “forced through”, and the council goes from doing its job to bullying. The dependent clause moves from the front to the back. The comma marks where the opening clause ends, and goes when the clause moves.</p>
      <p>The course frames every one of these as a choice. Its enduring understanding for style: the rhetorical situation informs the strategic stylistic choices that writers make. A writer picks a word, a comparison or a sentence shape because of the audience, the purpose and the moment. Your job, reading, is to explain the choice by its effect on that audience; writing, it is to make choices that serve your own purpose.</p>
      <p>This chapter covers the four style skills in order: word choice and comparisons, clauses and how they combine, and grammar and punctuation.</p>
      <p>On the exam, style is two of the eight skill categories in the multiple-choice section: ${E.stlRead} of it reading style, ${E.stlWrite} writing style. In the essays, analysis of style is part of row B, and row C (sophistication) can be earned by “employing a style that is consistently vivid and persuasive.”</p>`,
    cam: { target: [ST.row, 1.4, 0], az: -8, el: 18, dist: 46 }, lit: 'word', look: {}, scene: 'row',
    fig: "一个句子,三类选择",
  },
  {
    kicker: "7.A · 字面义与隐含义", title: "措辞(diction):一个词是什么意思,又暗示了什么", sub: "字面义(denotation)、隐含义(connotation),以及读者对作者的印象",
    body: `
      <p class="lede">词既有<b>字面义</b>(denotation),即词典里的意思,也有<b>隐含义</b>(connotation),即随之而来的感情和联想。</p>
      <p>图中把具有同一个字面义(${M.DENOTE})的五个词放在一个刻度上。说某人 thrifty 是在夸他,说他 stingy 则是指责他有同样的习惯。一个词落在哪里是读者的判断,但先后顺序是没有疑问的:</p>
      ${scaleTable}
      <p><b>措辞</b>(diction)就是作者的词语选择。Paine 在第一篇 <i>Crisis</i> 文章的开头写了两个著名的短语,当时 Washington 的军队正在新泽西全境撤退:</p>
      ${q("THESE are the times that try men’s souls. The summer soldier and the sunshine patriot will, in this crisis, shrink from the service of their country; but he that stands it now, deserves the love and thanks of man and woman.", PAINE)}
      <p>按字面义,summer soldier 就是夏天服役的人。起作用的是隐含义:只在轻松时才服役的人。“Sunshine patriot”对爱国说的是同一回事,而“shrink”把撤退说得渺小而怯懦。</p>
      <p>修改最能显示措辞。国家档案馆保存着 Roosevelt 战争咨文的打字稿:第一行原来是“a date which will live in world history.” 他亲手改了它。他发表的演说是:</p>
      ${q("Yesterday, December 7, 1941—a date which will live in infamy—the United States of America was suddenly and deliberately attacked by naval and air forces of the Empire of Japan.", FDR41)}
      <p>两个版本的字面义都是这个日期会被记住。只有“infamy”说它会因耻辱而被记住,并把耻辱归给了日本。</p>`,
    cam: { target: [ST.scale, 1.2, 0], az: -6, el: 18, dist: 50 }, lit: 'pointer', look: {}, scene: 'scale',
    fig: "一个意思,五种感情",
  },
  {
    kicker: "7.A · 描述性词语与精确词语", title: "描述性词语与精确词语", sub: "表明立场的修饰语;只留下一种解读的词",
    body: `
      <p class="lede">描述性词语,如形容词和副词,同时做两件事:限定或修饰它们所描述的对象,并传达作者对它的看法。</p>
      <p>Roosevelt 本可以只说珍珠港遭到了攻击。他说的是它遭到了“suddenly and deliberately”的攻击。“Suddenly”是描述;“deliberately”是控诉。在同一篇演说的后面,他请国会宣战,理由是“since the unprovoked and dastardly attack by Japan.” 两个形容词在国会投票之前就判定了这件事的是非。</p>
      <p><b>精确的</b>词语选择能减少困惑,也可能帮助受众领会作者的看法。含糊的词让读者在几种意思里自己挑;精确的词则替读者选好。图中在一个为 Atlas 而写的句子里试了三个动词:“The school ___ phones in class.”</p>
      <ul>${M.PRECISE.verbs.map(v => `<li>“${v.w}”: ${v.n.length === 1 ? "一种解读" : `${v.n.length} readings`} (${v.n.map(i => M.PRECISE.readings[i]).join('; ')})</li>`).join('')}</ul>
      <p>一位就这条规定展开论证的作者,需要读者知道是哪一条规定。“Changed”把它藏起来;“banned”把它说明白,也说明了作者站在哪一边。</p>
      <p>分析措辞时,引出这个词,说明它在字面义之外暗示了什么,再说明这对论证起了什么作用:“deliberately”把一次攻击变成了一桩罪行,这使战争成为一种回应,而不是一种选择。</p>`,
    cam: { target: [ST.precise - 0.3, 2.6, 0], az: -8, el: 16, dist: 58 }, lit: 'verb', look: {}, scene: 'precise',
    fig: "一个含糊的动词,一个精确的动词",
  },
  {
    kicker: "7.A · 语气", title: "语气:作者的态度", sub: "从词语选择及其隐含义中读出",
    body: `
      <p class="lede">作者的<b>语气</b>(tone)是作者对一个主题的态度或感受,通过词语选择和写作风格传达出来。</p>
      <p>读者从词语选择中推断语气,尤其是从词语的积极、消极或其他隐含义中。Roosevelt 在 1933 年 3 月就任,当时全国各地的银行都在倒闭:</p>
      ${q(M.FDR33, FDR33)}
      <p>图中把其中九个词和短语放在天平上称量:${M.TONE_POS} 个带有积极的隐含义(truth、boldness、endurance、revival),${M.TONE_NEG} 个带有消极的(shrinking、terror、paralysis)。横梁倾向自信一边。这就是语气:坦率而坚决(candid and resolute)。他点出了恐惧,然后把它斥为“nameless, unreasoning, unjustified”。</p>
      <p>像考试那样,用精确的词来命名语气。不要说“positive”,而要说<i>resolute</i>(坚决)、<i>reverent</i>(崇敬)、<i>admiring</i>(钦佩)、<i>urgent</i>(急切);不要说“negative”,而要说<i>indignant</i>(愤慨)、<i>contemptuous</i>(轻蔑)、<i>sardonic</i>(讥讽)、<i>grave</i>(严肃)、<i>wry</i>(揶揄)。还要说明是针对什么:Roosevelt 对国家充满信心,对恐惧则嗤之以鼻。</p>
      <p>图中的权重是读者的判断,不是测量值。使一个关于语气的论断站得住的,是证据:所引的词语,以及它们暗示了什么。</p>`,
    cam: { target: [ST.tone, 5.0, 0], az: -6, el: 10, dist: 56 }, lit: 'positive', look: {}, scene: 'tone',
    fig: "词语被称量成一种语气",
  },
  {
    kicker: "7.A · 语气的转变", title: "语气的转变与反讽", sub: "态度何时转向,又何时说出相反的话",
    body: `
      <p class="lede">作者的语气从文本的一部分转到另一部分,可能表明作者对一个主题的看法有所限定、完善或重新考虑。</p>
      <p>Douglass 描写他在巴尔的摩的新女主人 Sophia Auld 刚认识时的样子(略去了几个句子):</p>
      ${q(`${M.SHIFT.slice(0, M.HINGE).map(s => s.t).join(' … ')}<br><br>${M.SHIFT.slice(M.HINGE).map(s => s.t).join(' ')}`, DOUG)}
      <p>图中把语气画成一条横跨这七个句子的线。它先是温暖的,在转折点“But, alas!”处转向,然后下落。这个转变就是论证:奴隶制腐蚀了她。同样的脸、声音和眼睛在最后一句中再次出现,每一样都变了样(“that cheerful eye … that voice … that angelic face”),于是读者看到变化发生在同一个人身上。</p>
      <p>要在 <i>but</i>、<i>yet</i>、<i>still</i>、<i>however</i> 这样的词处找转变,也在新的段落处找,以及在措辞的语域发生变化的地方找。</p>
      <p><b>反讽</b>(irony):作者可以通过文风选择表明一种复杂的或反讽的看法。反讽可能出自论证与读者的期待或价值观之间的差异。Swift 以一位冷静、热心公益的规划者的口吻,提议爱尔兰的穷人把自己的孩子卖作食物:</p>
      ${q("I shall now therefore humbly propose my own thoughts, which I hope will not be liable to the least objection.", SWIFT)}
      <p>“Humbly”和“not … the least objection”是一位通情达理的人的措辞。而这个提议却是骇人的。礼貌的语气与恐怖之间的落差就是攻击:矛头对准一个早已把穷人当作商品的社会。</p>`,
    cam: { target: [ST.shift - 0.8, 2.2, 0], az: -6, el: 14, dist: 58 }, lit: 'hinge', look: {}, scene: 'shift',
    fig: "语气在“But, alas!”处转向",
  },
  {
    kicker: "7.A · 比较", title: "比较:明喻、隐喻、类比", sub: "把受众所知道的带到他们所不知道的上面",
    body: `
      <p class="lede">比较把作者的主题放在受众已经熟悉的东西旁边,于是受众对熟悉事物的感受就转移了过来。</p>
      <ul>
        <li><b>明喻</b>(simile)${C[0].how}:“${C[0].text}”(${C[0].who})。图中从 hell 到 tyranny 架了一块板,被带过去的特质,就是 Paine 想让读者对这场战争产生的感受:这是一场对抗邪恶的斗争,而且会很漫长。</li>
        <li><b>隐喻</b>(metaphor)${C[1].how}:“${C[1].text}, in which the members agree, for the better securing of his bread to each shareholder, to surrender the liberty and culture of the eater”(${C[1].who})。社会不再是一个共同体,而成了一家拿你的自由换你午饭的公司。</li>
        <li><b>类比</b>(analogy)${C[2].how}:“${C[2].text} …”(${C[2].who})。图中把两者都拆成同一种由不肯停下来的小部分组成的模式。</li>
      </ul>
      <p>课程也把轶事(anecdote)列入比较:一个代表更大情形的短故事。</p>
      <p>有效的比较必须为受众所共有并被其理解,才能推进作者的目的。Thoreau 在 1854 年的读者知道德意志邦联,那是由几十个边界不断变动的邦国组成的松散联盟;今天的大多数读者得去查一查,这个类比就失去了力量。Roosevelt 在 1933 年可以对熟知耶稣把他们赶出圣殿这个福音故事的受众说“the money changers have fled from their high seats in the temple of our civilization”。</p>
      <p>分析一个比较:说出这两样东西,说出被带过去的特质,再说明这个特质为什么对那类受众来说有助于实现目的。</p>`,
    cam: { target: [ST.compare, 2.6, 0], az: -8, el: 14, dist: 54 }, lit: 'bridge', look: {}, scene: 'compare',
    fig: "什么越过了这座桥",
  },
  {
    kicker: "7.A · 句法", title: "句法:长度、模式和顺序", sub: "平行结构、重复、对照、短句、设问",
    body: `
      <p class="lede"><b>句法</b>(syntax)是把词语排列成短语、分句和句子的方式。和措辞一样,它也承载语气。</p>
      <ul>
        <li><b>平行结构</b>(parallel structure)使分量相等的观点具有相同的语法形式。Kennedy:“we shall pay any price, bear any burden, meet any hardship, support any friend, oppose any foe to assure the survival and the success of liberty”(${JFK})。图中这五个短语是同一形状的五行。这种模式让承诺听起来是全面的,而反复出现的“any”让它显得没有限度。</li>
        <li>在连续的句子开头<b>重复</b>(称为首语重复,anaphora)会形成压力。珍珠港事件的第二天,Roosevelt 说:“Last night Japanese forces attacked Hong Kong. Last night Japanese forces attacked Guam. Last night Japanese forces attacked the Philippine Islands.” 每个句子都是一次新的进攻;重复使它们成为同一场战役。</li>
        <li><b>对照</b>(antithesis)把相反的观点放进平行的形式里。Douglass:“What he most dreaded, that I most desired. What he most loved, that I most hated.” <b>交错配列</b>(chiasmus)在第二次出现时把顺序颠倒:“ask not what your country can do for you—ask what you can do for your country.” 图中让对应的词交叉起来。</li>
        <li><b>句子长度</b>。在几个长句之后,一个短句分量很重。Roosevelt:“Hostilities exist.”</li>
        <li><b>设问</b>(rhetorical question)让读者自己作答。Emerson:“Is it so bad then to be misunderstood?” 他用一份被误解者的名单作答:Pythagoras、Socrates、Jesus、Luther、Copernicus、Galileo、Newton。</li>
        <li><b>倒装顺序</b>把分量放在出人意料的地方。Roosevelt:“But always will our whole Nation remember the character of the onslaught against us.”</li>
      </ul>
      <p>在考试中,绝不要只停在说出手法的名称上。要说明这种模式起什么作用:等量齐观、层层累积、对比还是强调。</p>`,
    cam: { target: [ST.parallel + 0.2, 2.4, 0], az: -6, el: 14, dist: 62 }, lit: 'repeat', look: {}, scene: 'parallel',
    fig: "五个短语,同一种形状",
  },
  {
    kicker: "7.B · 独立分句与从属分句", title: "独立分句与从属分句", sub: "什么能独立成句,什么必须依附于它",
    body: `
      <p class="lede">作者用句子表达观点。句子由分句构成,其中至少有一个必须是独立的。</p>
      <p><b>分句</b>(clause)是含有主语和谓语动词的一组词。<b>独立分句</b>(independent clause)可以作为一个句子独立存在。<b>从属分句</b>(dependent clause)同样有主语和动词,但它以一个使之依赖另一个分句的词开头:从属连词(<i>although</i>、<i>because</i>、<i>when</i>、<i>if</i>、<i>since</i>、<i>whilst</i>)或关系代词(<i>who</i>、<i>which</i>、<i>that</i>)。把从属分句单独当作一个句子来标点,它就是<b>句子片段</b>(fragment)。</p>
      ${q(M.CLAUSE.full, DOUG)}
      <p>图中,“I was gladdened”靠自己的两条腿站着,即它的主语和动词。“Whilst I was saddened”也有主语和动词,但“whilst”把它钩在主句上;一旦切开,它就倒下。句子的主旨在独立分句里:Douglass 得到了什么,而不是他失去了什么。</p>
      <p>接下来是四种句型:</p>
      <table class="data"><tr><th>句型</th><th>分句</th></tr><tr><td>简单句</td><td>一个独立分句</td></tr><tr><td>并列句</td><td>两个或更多独立分句</td></tr><tr><td>复杂句</td><td>一个独立分句,一个或多个从属分句</td></tr><tr><td>并列复杂句</td><td>两个或更多独立分句,一个或多个从属分句</td></tr></table>
      <p>课程要求你阅读和分析复杂的分句结构;不期望你在限时作文中写出它们。得分的是清晰的句子,而不是华丽的句子,除非华丽能让分析更好。</p>`,
    cam: { target: [ST.clauses, 1.8, 0], az: -10, el: 14, dist: 46 }, lit: 'dependent', look: {}, scene: 'clauses',
    fig: "一个站着,一个挂着",
  },
  {
    kicker: "7.B · 并列与从属", title: "并列与从属", sub: "同等的观点,以及一个主要观点和它的条件",
    body: `
      <p class="lede">从属和并列用来表达句中各观点之间想要表达的关系。</p>
      <p><b>并列</b>(coordination)用并列连词(<i>for, and, nor, but, or, yet, so</i>)或分号连接同等级别的分句。作者常用它来表现观点之间的平衡或平等。<b>从属</b>(subordination)使一个分句依赖于另一个分句。作者常用它来表现不平衡或不平等:独立分句承载主要观点,从属分句承载它的条件、原因、时间或让步。</p>
      <p>图中把两个为 Atlas 而写的分句放在底座上,并给主要观点戴上一顶红帽子:</p>
      <ul>${M.BAL_STATES.map(b => `<li>“${b.text}” 主旨:${b.main}。</li>`).join('')}</ul>
      <p>同样的事实,三种论证。第一种对双方都公平。第二种让人安心。第三种发出警告。哪个分句是主句,告诉读者作者想让人相信什么。</p>
      <p>Paine 取平衡:“Tyranny, like hell, is not easily conquered; yet we have this consolation with us, that the harder the conflict, the more glorious the triumph.” 哪一半都没有胜出;艰难和慰藉被放在一起,这正是他需要士兵具备的心境。Douglass 用从属:失去老师放在“whilst”分句里,他从中得到的教益放在主句里。</p>`,
    cam: { target: [ST.balance, 3.0, 0], az: -8, el: 12, dist: 46 }, lit: 'main', look: {}, scene: 'balance',
    fig: "哪个分句站得更高",
  },
  {
    kicker: "7.B · 为强调而安排", title: "位置:圆周句与松散句", sub: "主句放在哪里,句子在哪里落脚",
    body: `
      <p class="lede">句中分句、短语和词语的排列可以强调观点,文本中句子的排列也可以。</p>
      <p>句子的末尾是它的重读位置:最后出现的,就是读者带走的。图中让同样的几个为 Atlas 而写的成分在两种顺序之间移动:</p>
      <ul>
        <li><b>圆周句</b>(periodic sentence)把主句留到最后:“Through three days of rain, against every forecast, while the town slept, the dam held.” 细节营造悬念;主句将它释放。</li>
        <li><b>松散句</b>(cumulative sentence)先说主句,再让细节堆在后面:“The dam held through three days of rain, against every forecast, while the town slept.”</li>
      </ul>
      <p>Roosevelt 的战争咨文用圆周句的顺序,让胜利成为最后一个词:</p>
      ${q("No matter how long it may take us to overcome this premeditated invasion, the American people in their righteous might will win through to absolute victory.", FDR41)}
      <p>Kennedy 的就职演说用松散句的顺序,一个短语接一个短语地描绘一代人:</p>
      ${q("Let the word go forth from this time and place, to friend and foe alike, that the torch has been passed to a new generation of Americans—born in this century, tempered by war, disciplined by a hard and bitter peace, proud of our ancient heritage …", JFK)}
      <p>同样的逻辑也适用于句子之间。Emerson 以一段中最短、最容易被引用的句子结束一段:“To be great is to be misunderstood.” 把你想让人记住的观点放在句末,也放在段末。</p>`,
    cam: { target: [ST.order + 0.4, 1.4, 0], az: -6, el: 18, dist: 62 }, lit: 'mainclause', look: {}, scene: 'order',
    fig: "主句,放在最后或最前",
  },
  {
    kicker: "7.C · 起连接作用的标点", title: "显示关系的标点", sub: "分号、冒号、破折号、逗号",
    body: `
      <p class="lede">作者策略性地使用标点,来表明句中各观点之间的关系。在两个分句之间,这个标点就是对它们如何相关的一种断言。</p>
      ${jointTable}
      <p>图中用四对真实的分句,每对一个标点:</p>
      <ul>${J.map(j => `<li><b>${j.mark}</b>: “${j.a}${j.sign === '—' ? '—' : `${j.sign} `}${j.b} …” (${j.who})</li>`).join('')}</ul>
      <p>Paine 的冒号是一个兑现了的承诺:它后面的分句解释了为什么我们轻易得到的东西,我们就看得很轻。Roosevelt 的破折号把分量压在它后面的三个形容词上。分号说明两个分句是平等的伙伴;Paine 的“yet”随后让第二个分句转而对着第一个。</p>
      <p>冒号也可以引出列举或系列,Paine 把它们叠起来以增强力量:</p>
      ${q("I call not upon a few, but upon all: not on this state or that state, but on every state: up and help us; lay your shoulders to the wheel …", PAINE)}
      <p>在你自己的写作中要避免两种错误:<b>逗号粘连</b>(comma splice),即只用一个逗号连接两个独立分句(“The bridge is old, it is safe”);以及在从属分句前使用分号(“The bridge is safe; although it is old”)。第一种用分号、句号,或逗号加连词来改;第二种用逗号来改。</p>`,
    cam: { target: [ST.joints - 0.5, 4.2, 0], az: -6, el: 10, dist: 54 }, lit: 'colon', look: {}, scene: 'joints',
    fig: "分句之间的四种接合",
  },
  {
    kicker: "7.C · 插入成分与强调", title: "括号、破折号和其他标点", sub: "旁白、引号、斜体和大写",
    body: `
      <p class="lede">标点(逗号、冒号、分号、破折号、连字符、括号、引号或句末标点)通过澄清、组织、强调、表明目的、补充信息或增添语气,来推进作者的目的。</p>
      <p><b>插入成分</b>(parenthetical elements)虽然对理解它们所描述的对象并非必不可少,却会打断句子,提供额外的信息,这些信息可能满足受众的需求或推进作者的目的。检验方法:把旁白拿掉,句子依然成立。图中用一个为 Atlas 而写的句子来做这件事,然后用三种方式把旁白放回去:</p>
      <ul>${M.PAREN.marks.map(m => `<li><b>${m.name}</b>: ${m.loud}</li>`).join('')}</ul>
      <p>“The new law, passed without a hearing, takes effect today”是在告知。“The new law—passed without a hearing—takes effect today”则是在指控。</p>
      <p>Paine 在一个句子里几乎用遍了所有工具:</p>
      ${q("Britain, with an army to enforce her tyranny, has declared that she has a right (not only to TAX) but “to BIND us in ALL CASES WHATSOEVER,” and if being bound in that manner, is not slavery, then is there not such a thing as slavery upon earth.", PAINE)}
      <p>逗号把军队隔开;括号把税隔开,仿佛它是较小的暴行;引号表明“to bind us in all cases whatsoever”是议会自己的语言(1766 年的《宣告法》,Declaratory Act),所以这项指控用的是英国自己的话;大写字母则把它喊了出来。</p>
      <p>有些版式特征,如斜体或粗体,能造成强调。Thoreau 把两个词用斜体,让一种怀疑听起来温和,意思却相反:大多数人“have <i>somewhat hastily</i> concluded that it is the chief end of man here to ‘glorify God and enjoy him forever.’” 句末标点也承载语气:“Simplicity, simplicity, simplicity!”</p>`,
    cam: { target: [ST.paren, 1.8, 0], az: -8, el: 16, dist: 46 }, lit: 'aside', look: {}, scene: 'paren',
    fig: "一句旁白,被取出,再放回去",
  },
  {
    kicker: "8.C · 语法与规范", title: "为清晰而用的语法与规范", sub: "修饰语、一致、指代与平行形式",
    body: `
      <p class="lede">Grammar and mechanics that follow established conventions of language enable clear communication. An error is a place where the reader has to stop and guess.</p>
      <p><b>Modifiers</b>, whether words, phrases or clauses, qualify, clarify or specify information about the thing with which they are associated. To reduce ambiguity, modifiers should be placed closest to the word, phrase or clause they are meant to modify. The figure shows a sentence written for Atlas:</p>
      <ul>
        <li><b>Dangling</b>: “Rushing to class, my phone fell out of my bag.” The opening phrase attaches to the first noun after it, so the phone was rushing.</li>
        <li><b>Fixed</b>: “Rushing to class, I dropped my phone.” The person who rushed comes right after the phrase.</li>
        <li><b>Misplaced</b>: “The council only approved the park on Tuesday” could mean it did nothing else, or approved nothing else, or did so on no other day. Put <i>only</i> beside what it limits: “approved only the park.”</li>
      </ul>
      <p>The other conventions the exam tests:</p>
      <ul>
        <li><b>Subject–verb agreement</b>, across words in between: “The list of demands <i>was</i> long,” not “were” (the subject is <i>list</i>).</li>
        <li><b>Pronoun reference</b>: “When the mayor met the senator, she agreed” leaves two candidates for <i>she</i>. Name the person.</li>
        <li><b>Parallel form</b>: items in a series take the same grammatical form. “The plan saves money, cuts traffic, and it would be popular” breaks the pattern; “saves money, cuts traffic, and wins votes” keeps it.</li>
        <li><b>Sentence boundaries</b>: no fragments, no comma splices (see the page on punctuation that shows relationships).</li>
      </ul>`,
    cam: { target: [ST.modifier, 2.4, 0], az: -6, el: 16, dist: 46 }, lit: 'modifier', look: {}, scene: 'modifier',
    fig: "修饰语找到了它的名词",
  },
  {
    kicker: "8.A · 你自己的文风", title: "有文风地写作", sub: "适合你论证的词语、比较和句子",
    body: `
      <p class="lede">The writing skills turn the reading skills around: strategically use words, comparisons and syntax to convey a specific tone or style in an argument, and write sentences that clearly convey ideas and arguments.</p>
      <p><b>Words.</b> Choose for denotation first, then connotation, then effect on this audience. A student draft, written for Atlas, arguing for a later school start to the school board: “The board’s ridiculous schedule is torturing students.” The connotations are strong and the audience is the board: it will stop listening. “The current schedule costs students sleep they need” makes the same claim in words the board can accept. Precise words also do the arguing: “costs sleep” is a claim you can support; “torturing” is one you cannot.</p>
      <p><b>Comparisons.</b> Use one the audience already shares, and only when it carries a quality your argument needs. Comparing a first-period class to “a meeting at 3 a.m.” works for a board of adults who work days.</p>
      <p><b>Sentences.</b> Put each main idea in an independent clause. Subordinate what is background or concession (“Although later start times cost money to schedule buses, …”). Use coordination when two ideas really are equal. End sentences and paragraphs on the point you want remembered.</p>
      <p><b>In your essays.</b> When you analyze a writer’s style (Question 2, rhetorical analysis), every observation needs three parts: the choice (quoted), its effect, and how that effect serves the writer’s purpose with that audience. “Douglass shifts from warm to bitter diction at ‘But, alas!’ so that his readers watch slavery corrupt a kind woman, and see that it harms the enslaver too.” Naming a device without the purpose earns little.</p>`,
    cam: { target: [ST.precise + 1, 2.6, 0], az: 12, el: 22, dist: 52 }, lit: 'readings', look: {}, scene: 'precise',
    fig: "选出那个说得出来的词",
  },
  {
    kicker: "7.A · 阅读题", title: "关于文风的阅读题", sub: "“the shift in tone”, “the parallel structure emphasizes”",
    body: `
      <p class="lede">第一部分共有 ${E.mcq} 道题,限时 ${E.minutes} 分钟,其中 ${E.reading} 道是阅读篇章题。文风题会指向一个词、一个句子或一种模式,问它起什么作用。</p>
      <p>常见的题干:</p>
      <ul>
        <li>“The writer’s use of the word ‘___’ (line 12) primarily serves to …”</li>
        <li>“The shift in tone in the third paragraph reflects …”</li>
        <li>“The parallel structure of lines 20–23 emphasizes …”</li>
        <li>“In context, lines 30–34 (‘…’) could be used to support which claim about the writer’s tone?”</li>
        <li>“The writer places the dependent clause at the beginning of the sentence most likely to …”</li>
      </ul>
      <p>一种方法:</p>
      <ol>
        <li><b>找到它,并重读它周围的句子。</b>一个词的隐含义和一次转变的含义取决于上下文。</li>
        <li><b>先自己说出这个选择</b>,再去看选项:“warm diction turning dark”、“three parallel clauses”、“a concession first”。</li>
        <li><b>把它与目的联系起来。</b>正确答案会指出它在这个篇章里的作用:强调、对比、让步、控诉。</li>
      </ol>
      <p>错误答案是怎么造出来的:描述属实,但作用不对;语气词对证据来说过于极端(文本是 <i>disappointed</i>,却选 <i>furious</i>);只对一半(转变的前半部分对,后半部分不对);篇章从未提出的主张。</p>`,
    cam: { target: [ST.shift - 0.4, 2.2, 0], az: 10, el: 20, dist: 58 }, lit: 'toneline', look: {}, scene: 'shift',
    fig: "态度转向的地方",
  },
  {
    kicker: "8.A · 写作题", title: "关于文风的写作题", sub: "“which version best”, “which punctuation”",
    body: `
      <p class="lede">第一部分的另外 ${E.writing} 道题会给你一份学生草稿,句子带编号,要求你像作者那样修改它。</p>
      <p>常见的题干:</p>
      <ul>
        <li>“In sentence 4 (reproduced below), which of the following versions of the underlined text best conveys the writer’s concern … ?” 其中选项 (A) 是“(as it is now)”。</li>
        <li>“The writer wants to combine sentences 6 and 7. Which version best shows that the second idea is a result of the first?”</li>
        <li>“Which choice most effectively maintains the formal tone of the passage?”</li>
        <li>“The writer wants to emphasize the final example. Which punctuation …?”</li>
      </ul>
      <p>一种方法,图中把每个版本依次放进空位里试:</p>
      <ol>
        <li><b>先读题干中的目标。</b>每道题都会说明一个:一种语气、一种关系、一种强调、一个目的。这是唯一重要的检验标准;四个版本可能在语法上都是对的。</li>
        <li><b>用目标检验每个版本。</b>说得太多(多添了一个主张)或太少(丢了那种关系)的版本都不行,即使读起来很顺。</li>
        <li><b>把“(as it is now)”也算作选项。</b>它是一个真正的选项,有时原文就是最好的版本。</li>
        <li><b>与草稿相配。</b>正确的版本符合作者的受众、语域和推理思路。</li>
      </ol>`,
    cam: { target: [ST.slot, 1.2, 1.4], az: -6, el: 30, dist: 44 }, lit: 'versions', look: {}, scene: 'slot',
    fig: "合适的那个版本",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cyc = (s, k, n) => M.cycle(s, k, n).k;
export const PLATES = {
  sentence: { text: "一个为 Atlas 而写的句子:一个从属分句、一个逗号和一个独立分句。", facts: s => [['now', M.rowStep(M.U(s, 'row'))]] },
  depclause: { text: "从属分句:有主语和动词(“the debate ended”),但“after”使它依附于主句。它可以放在前面,也可以放在后面。", facts: () => [['words', M.ROW.dep.join(' ')]] },
  word: { text: "词语选择:同一个行为,两种态度。“Approved”是中性的;“forced through”是控诉。", facts: s => [['now', M.rowU(M.U(s, 'row')).flip > 0.5 ? M.ROW.swap : M.ROW.main[M.ROW.at]]] },
  rowcomma: { text: "位于句首从属分句之后的逗号,标出它在哪里结束、主句从哪里开始。", facts: s => [['shown', M.rowU(M.U(s, 'row')).comma > 0.5 ? "是:分句在前" : "否:分句在后"]] },
  scale: { text: "一个隐含义的刻度,从消极经过中性到积极。位置是读者的判断;顺序才是重点。", facts: () => M.SCALE.map(w => [w.w, M.feel(w.c)]) },
  denotation: { text: "字面义:这五个词共有的词典意思。", facts: () => [['meaning', M.DENOTE]] },
  cards: { text: "五个词,一个字面义。每个词对所描述的人带有不同的态度。", facts: () => [['words', M.SCALE.map(w => w.w).join(', ')]] },
  pointer: { text: "现在正在称量的词,以及它的隐含义落在哪里。", facts: s => { const w = M.SCALE[cyc(s, 'scale', M.SCALE.length)]; return [['word', w.w], ['connotation', M.feel(w.c)]]; } },
  psentence: { text: "一个为 Atlas 而写的句子,动词空着。", facts: () => [['frame', `${M.PRECISE.before} ___ ${M.PRECISE.after}`]] },
  verb: { text: "动词。含糊的动词让读者在几种解读中自己挑;精确的动词则替读者选好。", facts: s => { const v = M.PRECISE.verbs[cyc(s, 'precise', M.PRECISE.verbs.length)]; return [['verb', v.w], ['readings', `${v.n.length} of ${M.PRECISE.readings.length}`]]; } },
  readings: { text: "读者可能把这个句子理解成的意思。", facts: () => M.PRECISE.readings.map((r, i) => [`${i + 1}`, r]) },
  balance: { text: "一架表示语气的天平:一边是积极的隐含义,另一边是消极的。倾斜的方向就是态度,由读者判断。", facts: s => { const n = M.toneN(M.U(s, 'tone')); return [['weighed', `${n} of ${M.TONE_W.length}`], ['net', `${M.toneNet(n)}`]]; } },
  positive: { text: "Roosevelt 第一次就职演说中带有积极隐含义的词:truth、boldness、endurance、revival。", facts: () => M.TONE_W.filter(t => t.v > 0).map(t => ['', t.w]) },
  negative: { text: "带有消极隐含义的词:Roosevelt 点出它们,是为了把它们驳倒。", facts: () => M.TONE_W.filter(t => t.v < 0).map(t => ['', t.w]) },
  passage: { text: "Douglass《自述》第六章的七个句子,每个词块和它的句子一样长(中间省略了一些句子)。", facts: s => { const k = Math.min(M.SHIFT.length - 1, Math.floor(M.shiftU(M.U(s, 'shift')) * M.SHIFT.length)); return [['reading', `sentence ${k + 1}`], ['', M.SHIFT[k].t]]; } },
  hinge: { text: "“But, alas!”:语气从钦佩转为悲伤和控诉的那个句子。", facts: () => [['sentence', `${M.HINGE + 1} of ${M.SHIFT.length}`], ['', M.SHIFT[M.HINGE].t]] },
  toneline: { text: "读者听到的语气,线上方是温暖的,下方是阴暗的。这是读者的判断,画了出来。", facts: () => [["转折之前", "钦佩、温暖"], ['after', "痛苦、悲伤"]] },
  cmpbase: { text: "并排的两样东西:作者的主题,以及受众已经知道的东西。", facts: s => { const c = C[cyc(s, 'compare', C.length)]; return [['subject', c.a], ['familiar', c.b]]; } },
  subject: { text: "主题:作者想让受众换一种方式去看的东西。", facts: s => [['now', C[cyc(s, 'compare', C.length)].a]] },
  image: { text: "熟悉的事物:它的特质,以及受众对它的感受,是被带过去的东西。", facts: s => [['now', C[cyc(s, 'compare', C.length)].b]] },
  bridge: { text: "比较本身:明喻用 like,隐喻用 is,类比则把整个关系搬过去。", facts: s => { const c = C[cyc(s, 'compare', C.length)]; return [['kind', c.name], ['', `“${c.text}”`], ['source', c.who]]; } },
  parallel: { text: "平行结构:五个短语,语法形状相同,即动词 + “any” + 名词。", facts: () => M.PAR.map((g, i) => [`${i + 1}`, g.join(' ')]) },
  repeat: { text: "重复的词“any”:它使承诺没有限度。", facts: () => [['times', `${M.PAR.length}`]] },
  chiasmus: { text: "顺序颠倒的对照(交错配列,chiasmus):“your country”和“you”互换了位置。", facts: () => [['first', M.CHI.a.join(' ')], ['second', M.CHI.b.join(' ')]] },
  ground: { text: "独立成句:一个句子必须能做到的事。", facts: () => [['needs', "至少一个独立分句"]] },
  independent: { text: "独立分句:有主语和动词,没有任何使它依附于另一个分句的东西。它可以单独成为一个句子。", facts: () => [['clause', M.CLAUSE.main.join(' ')]] },
  dependent: { text: "从属分句:有主语和动词,但“whilst”使它依赖主句。单独存在时,它是一个句子片段。", facts: s => { const p = M.clauseU(M.U(s, 'clauses')); return [['clause', M.CLAUSE.dep.join(' ')], ['now', p.drop > 0.5 && p.back < 0.5 ? "被切开:一个句子片段" : 'attached']]; } },
  pedestals: { text: "每个分句在句中的分量:并列时相等,从属时不等。", facts: s => [['now', M.BAL_STATES[cyc(s, 'balance', M.BAL_STATES.length)].text]] },
  clausepair: { text: "两个独立的观点,为 Atlas 而写。", facts: () => [['first', M.BAL.a], ['second', M.BAL.b]] },
  main: { text: "主要观点:句子最着力断言的分句。在从属关系中,它是独立分句。", facts: s => [["主要观点", M.BAL_STATES[cyc(s, 'balance', M.BAL_STATES.length)].main]] },
  conj: { text: "连接词:并列连词使分句保持平等;从属连词则给它们分出等级。", facts: () => [['coordinating', "for, and, nor, but, or, yet, so"], ['subordinating', "although, because, when, if, since, while"]] },
  orderline: { text: "从第一个词到最后一个词的句子。句末是重读位置。", facts: s => [['order', M.orderW(M.U(s, 'order')) < 0.5 ? 'periodic' : 'cumulative']] },
  mainclause: { text: "主句,一个独立分句。放在最后,是一种释放;放在最前,则是后面内容的框架。", facts: () => [['clause', M.ORDER.main]] },
  modifiers: { text: "修饰语:两个短语和一个从属分句,添加细节。", facts: () => M.ORDER.mods.map((m, i) => [`${i + 1}`, m]) },
  jbase: { text: "四个句子,每个由两部分组成,用不同的标点连接。", facts: () => J.map(j => [j.mark, j.who]) },
  ...Object.fromEntries(J.map(j => [j.key, { text: `${j.mark}:${j.job}。`, facts: () => [['before', j.a], ['after', j.b], ['writer', j.who]] }])),
  host: { text: "去掉旁白的句子,为 Atlas 而写:依然完整。", facts: () => [['sentence', [...M.PAREN.before, ...M.PAREN.after].join(' ')]] },
  aside: { text: "插入成分:打断句子的额外信息。并非必不可少,但可以满足受众的需求或推进目的。", facts: () => [['aside', M.PAREN.aside.join(' ')]] },
  pmarks: { text: "把旁白隔开的标点。同样的词,不同的音量。", facts: s => { const m = M.PAREN.marks[M.parenU(M.U(s, 'paren')).k]; return [['now', m.name], ['effect', m.loud]]; } },
  modifier: { text: "修饰语:句首的短语描述它后面的第一个名词。要把它描述的对象紧放在它后面。", facts: s => [['phrase', M.MOD.mod], ["附着于", M.modU(M.U(s, 'modifier')).fix < 0.5 ? M.MOD.bad[0] : M.MOD.good[0]]] },
  dangling: { text: "悬垂的版本:短语落在了手机上。", facts: () => [['sentence', `Rushing to class, ${M.MOD.bad.join(' ')}.`]] },
  fixed: { text: "改正的版本:赶着去上课的人紧跟在短语后面。", facts: () => [['sentence', `Rushing to class, ${M.MOD.good.join(' ')}.`]] },
  slotsentence: { text: "学生草稿中的一个句子,划线部分空着等待修改。", facts: () => [['test', "题目所说明的目标"]] },
  versions: { text: "四个版本。只有一个做到了题目要求的事;其余的说得太多或太少。", facts: s => { const i = [0, 1, 3, 2][M.slotAt(s).k]; return [['trying', `(${'ABCD'[i]})`], ['fits', i === M.SLOT.key ? 'yes' : 'no']]; } },
};
