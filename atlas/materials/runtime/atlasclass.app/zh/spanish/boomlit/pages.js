// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every date comes from model.js. Every required work of this unit is under copyright: the pages tell the stories in
// Atlas's own words and quote at most one line of each, attributed. The one long quotation, Darío's “Lo fatal” (1905), is
// public domain (https://es.wikisource.org/wiki/Lo_fatal). The CED's literary terms and themes for each work are from its
// unit guide (Unit 7, pp. 119–126).
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));
const cite = w => `${w.author}, “${w.title}”, <i>${w.book}</i> (${w.year})`;
// one line from a copyrighted work, attributed
const line = (t, w) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p>${t}</p></blockquote><p style="font: 12px var(--mono); color: var(--muted)">${cite(w)}</p>`;
const poem = (lines, src) => `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${lines.map((l, i) => `<li${[4, 8, 11].includes(i) ? ' style="margin-top: .9em"' : ''}>${l}</li>`).join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
// a model sentence for an essay, in Spanish as the exam asks
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const terms = t => `<p style="font: 12px var(--mono); color: var(--muted)">CED terms: ${t}</p>`;

export const PAGES = [
  {
    kicker: "第 7 章", title: "El Boom latinoamericano", sub: "迷宫、魔幻，以及被拉进故事里的读者",
    body: `
      <p class="lede">1960 年代，拉丁美洲写成的小说突然在全世界被人阅读。胡里奥·科塔萨尔的 <i>Rayuela</i>（${M.BOOM.rayuela}）、卡洛斯·富恩特斯的 <i>La muerte de Artemio Cruz</i>（${M.BOOM.artemio}）和加夫列尔·加西亚·马尔克斯的 <i>Cien años de soledad</i>（${M.BOOM.cien}）被译成多种语言，引发争论，销量巨大。评论家称之为 <i>Boom</i>（文学爆炸）。</p>
      <p>本单元读 8 篇短篇小说。有些写在 Boom 之前：博尔赫斯和鲁尔福在 1950 年代写作，Boom 作家向他们学习。伊莎贝尔·阿连德的小说则在 Boom 之后，写于 ${W.palabras.year} 年。图中把每位作者的国家标在地图上，把每篇小说排在时间线上，Boom 的十年用蓝色标出。</p>
      <p>单元里贯穿着三个概念。<b><i>Lo real maravilloso</i></b>（神奇的现实）是阿莱霍·卡彭铁尔 ${M.BOOM.carpentier} 年提出的说法：拉丁美洲的历史与自然本身就令人惊叹。<b><i>Realismo mágico</i></b>（魔幻现实主义）是一种叙述方式：不可能的事用与日常琐事一样平静的语气讲出来，故事里没有人感到惊讶。还有<b>能动的读者</b>：这些小说打乱时间顺序，混合不同层面的现实，让结局悬而未决，所以读者必须自己去构建故事。</p>
      <p>这里的每篇小说都仍在版权保护之内，所以本章用自己的话来讲述，每篇至多引用一行。考试时你会以节选的形式读到它们。你要带到考场上的，是本章教你的东西：每篇小说的结构、叙述者、核心手法和背景。</p>
      <p>听一段关于 Boom 的简短访谈（为 Atlas 而写；评论家是虚构的）。考试时，访谈只播放一遍。</p>
      ${listen(M.INTERVIEW, M.INTERVIEW_OPTS)}`,
    cam: { target: [ST.boom, 0, 1.5], az: 0, el: 60, dist: 78 }, lit: 'countries', look: {}, scene: 'boom',
    fig: "作者的国家，作品的年份",
  },
  {
    kicker: "1.C", title: "Borges y yo", sub: "豪尔赫·路易斯·博尔赫斯，El hacedor（1960）：公众的自我与私人的自我",
    body: `
      <p class="lede">在一页散文里，一位名叫“yo”的叙述者描述了另一个人“Borges”：那位名字出现在传记词典里的著名作家。叙述者在布宜诺斯艾利斯走路、生活；功劳与名声却归 Borges。</p>
      <p>两人什么都共有。叙述者喜欢沙漏、地图、十八世纪的印刷字体、词源、咖啡的味道和史蒂文森的散文；Borges 也喜欢这些，却带着虚荣，把它们变成演员的道具。多年来，叙述者把越来越多的自己交给 Borges，连他和时间、无限玩的文字游戏也给了。图中，这些喜好一个接一个，从蓝色的“yo”传到基座上红色的“Borges”。</p>
      <p>关键手法是 <i>desdoblamiento</i>（自我一分为二）。它把古老的 <i>la dualidad del ser</i>（存在的二元性）主题变成了一道谜题：叙述者说自己正在被公众人物吞没，而我们正在读的这篇文字本身，就是署名“Borges”的一篇文学作品。最后一句迫使读者直面这个悖论：</p>
      ${line("“No sé cuál de los dos escribe esta página.”", W.borges)}
      <p>叙述者是第一人称（<i>narrador en primera persona</i>），但问题恰恰出在这个第一人称上：究竟是哪一个人？所以 CED 为这篇文本列出了 <i>ambigüedad</i>、<i>perspectiva</i> 和 <i>paradoja</i>，主题则是 <i>la creación literaria</i>：作者成了自己笔下创造出来的人物。</p>
      ${terms("narrador en primera persona, ambigüedad, perspectiva, paradoja · 主题：la dualidad del ser, la imagen pública y la imagen privada, la introspección, la creación literaria")}
      ${essay("En “Borges y yo”, el desdoblamiento convierte la identidad en una paradoja: el texto que leemos es la prueba de que “Borges” ha ganado.")}`,
    cam: { target: [ST.borges, 2.2, 0], az: -6, el: 16, dist: 44 }, lit: 'borges', look: {}, scene: 'borges',
    fig: "“Yo”和 Borges，以及两者之间的那一页",
  },
  {
    kicker: "2.E", title: "El Sur", sub: "博尔赫斯，Ficciones（1956）：两条血脉，一段旅程，一个模棱两可的结局",
    body: `
      <p class="lede">胡安·达尔曼 ${M.SUR.year} 年是布宜诺斯艾利斯的一名图书馆员。他的一位祖父 Johannes Dahlmann 是德国牧师，${M.SUR.arrived} 年到来；另一位 Francisco Flores 是军人，在边境被长矛刺死。达尔曼选择了第二条血脉，即 <i>criollo</i>（克里奥尔）一系，并梦想着南方，他在那里有一座牧场。</p>
      <p>情节随图中的行走而展开：他买了一本新的 <i>一千零一夜</i>，急匆匆爬楼梯时撞破了头；发烧、败血症、疗养院、手术。康复后，他乘火车南下。在乡间的杂货铺（<i>almacén</i>），几个年轻的农工嘲弄他；一位老高乔人扔给他一把匕首；不会打斗的达尔曼拾起匕首，走向平原。最后的话是他“sale a la llanura”。</p>
      <p>背景是阿根廷由来已久的 <i>civilización</i> 与 <i>barbarie</i>（文明与野蛮）之争，这是萨米恩托在 <i>Facundo</i>（1845）中的用语：欧洲式的书本城市，对立于高乔人的平原。达尔曼血液里兼有两者。他前往的南方，也是一次回到过去、回到他读过的文学里的旅程。</p>
      <p>结局是<b>模棱两可</b>的。博尔赫斯本人暗示，这个故事既可以当作对事件的直接叙述来读，也可以用另一种方式来读。第二种读法：达尔曼从未离开过疗养院，那场决斗是他本会选择的死亡，在手术台上被梦见。许多细节重复出现（杂货铺的老板长得像疗养院的一名职员），这支持了梦的解释。图中，每一轮循环结束时，一个蓝色穹顶罩在旅程的后半段上：那就是梦境解读。</p>
      ${terms("narrador omnisciente, ambigüedad, imagen, prefiguración, trama, desdoblamiento · 主题：las sociedades en contacto, el nacionalismo y el regionalismo, el machismo, la relación entre el tiempo y el espacio")}
      ${essay("La llanura de “El Sur” es a la vez un lugar y un deseo: Dahlmann, hombre de biblioteca, elige morir como su abuelo criollo, y Borges deja abierto si lo hace o lo sueña.")}`,
    cam: { target: [ST.sur, 1.4, 0.6], az: -4, el: 26, dist: 56 }, lit: 'dahlmann', look: {}, scene: 'sur',
    fig: "从图书馆到平原",
  },
  {
    kicker: "1.D", title: "No oyes ladrar los perros", sub: "胡安·鲁尔福，El Llano en llamas（1953）：一位父亲，一个儿子，一线希望",
    body: `
      <p class="lede">夜里，一位老人沿着一条路走向托纳亚镇，背上背着已经成年的儿子伊格纳西奥。伊格纳西奥伤得很重。父亲看不清路，只好不停地问头在他上方的儿子，是否听到了狗叫，那意味着镇子就近了。</p>
      <p>故事大部分是<b>对话</b>（<i>diálogo</i>），外面套着简短克制的叙述者。通过对话我们得知伊格纳西奥是个什么人：一个贼，一个杀过人的凶手，被他杀的人里还有他自己的教父。父亲说，他背着儿子不是出于对儿子的爱，而是为了儿子已故的母亲。他一路背着，一路咒骂伊格纳西奥。<i>tono</i>（语气）既严厉又悲痛。</p>
      <p>狗是这个故事最重要的手法。狗叫声象征着小镇、救助和希望；而在伊格纳西奥还能回答的时候，它始终没有听见。到最后，在托纳亚，父亲把儿子放下，听到四处都是狗叫。他的责备是全篇的最后一句：</p>
      ${line("“No me ayudaste ni siquiera con esta esperanza.”", W.perros)}
      <p>伊格纳西奥多半已在路上死去；故事从未明说，读者要从他的沉默和软垂的双手推断出来。这就是通过 <i>ambiente</i>（环境）和 <i>atmósfera</i>（气氛）实现的 <i>prefiguración</i>（预示）：月亮，两人合成的那一道影子，寂静。背景是革命之后的哈利斯科乡村，一片暴力与贫困之地，语言也因此简省。</p>
      ${terms("narrador omnisciente, diálogo, tono, prefiguración, ambiente, atmósfera · 主题：las relaciones interpersonales, las relaciones familiares, la comunicación o falta de comunicación, el amor y el desprecio")}`,
    cam: { target: [ST.perros, 1.8, 0], az: -6, el: 18, dist: 52 }, lit: 'hijo', look: {}, scene: 'perros',
    fig: "通往托纳亚的路",
  },
  {
    kicker: "2.E", title: "Chac Mool", sub: "卡洛斯·富恩特斯，Los días enmascarados（1954）：新城市里的旧神",
    body: `
      <p class="lede">墨西哥城的政府职员菲利韦托在阿卡普尔科度假时溺水而亡。一位朋友前去运回遗体，路上读起了菲利韦托的日记。日记讲述的是故事里的故事。</p>
      <p>菲利韦托收藏前哥伦布时期的艺术品。他在拉拉古尼利亚市场买下一尊 <i>Chac Mool</i> 的仿制品（这种半躺的石像与雨神有关），放在地下室里。水管渗漏，地下室被水淹，雕像开始变化：先是苔藓，然后变软，然后长出皮肤。它活了过来，占据了整座房子，把主人变成了仆人。菲利韦托逃到阿卡普尔科，逃向大海，溺水而亡。图中演示了这个变化：水（蓝色）上涨，石头（灰色）变成血肉（红色）。</p>
      <p>框架结构（朋友读日记）让富恩特斯可以同时保留两种读法：菲利韦托疯了，或者那位神是真的。最后一幕什么也没有解决，又什么都解决了。朋友带着棺材来到那座房子，开门的是一个穿着睡袍的“un indio amarillo”，擦着廉价的润肤露，涂着脂粉，叫他把遗体搬到地下室去。</p>
      <p>主题是 <i>el tiempo lineal y el tiempo circular</i>（线性时间与循环时间）：现代的、官僚化的墨西哥以为阿兹特克的过去已经死去，可以收藏，而过去回来了，要水，也要服从。富恩特斯笔下的墨西哥同时活在两种时间里。这个故事属于奇幻文学，而不是严格意义上的魔幻现实主义，因为菲利韦托对所发生的一切感到恐惧。</p>
      ${terms("realismo mágico, ambigüedad, desdoblamiento, flashback, personificación, atmósfera, prefiguración, símbolo, suspenso · 主题：el tiempo y el espacio, la trayectoria y la transformación, las relaciones de poder")}`,
    cam: { target: [ST.chac + 1, 0.6, 0], az: 8, el: 20, dist: 52 }, lit: 'chacmool', look: {}, scene: 'chac',
    fig: "石头变成血肉",
  },
  {
    kicker: "1.E", title: "La noche boca arriba", sub: "胡利奥·科塔萨尔，Final del juego（1956）：两个平面，一个人",
    body: `
      <p class="lede">一个骑摩托车的年轻人为避让横穿马路的女人而急转，撞了车。在医院里，他断了一条胳膊，梦见自己是个 Moteca 人，在沼泽和丛林中逃命，被阿兹特克人以 <i>guerra florida</i>（“花之战”，为抓俘虏用于祭祀而发动的战争）追捕。</p>
      <p>故事在两个平面之间交替，图中的步骤也是如此：事故、医院、丛林、医院、逃亡、祭石。每一个平面都从另一个平面中醒来，两者之间的衔接是感官的：气味、高烧、炎热、仰面躺着。这些正是 CED 为这篇小说列出的术语：<i>ambiente</i>、<i>atmósfera</i>、<i>sinestesia</i>、<i>suspenso</i>。</p>
      <p>题记在故事开始之前就定下了框架：</p>
      ${line("“Y salían en ciertas épocas a cazar enemigos; le llamaban la guerra florida.”", W.noche)}
      <p>结尾出现了反转。仰面躺在祭石上，Moteca 人明白，真正的梦是另一个：一座巨大的城市，一只金属的昆虫在他两腿之间嗡嗡作响。两个平面互换了位置，就像图中每一轮循环结束时那样。一个把现代世界当作真实的读者，被抓了个正着。</p>
      <p>这就是 Boom 中那位能动的读者在起作用。科塔萨尔先让我们作出假设，再纠正我们；循环结构把阿兹特克时间与现代时间连在一起。这个人物的 <i>desdoblamiento</i>（一分为二）把这篇小说与“Borges y yo”和“Chac Mool”联系起来。</p>
      ${terms("ambigüedad, desdoblamiento, flashback, ambiente, atmósfera, sinestesia, suspenso · 主题：el tiempo y el espacio, el tiempo lineal y el tiempo circular, la construcción de la realidad")}`,
    cam: { target: [ST.noche, 2, 1], az: -10, el: 18, dist: 46 }, lit: 'hombre', look: {}, scene: 'noche',
    fig: "两个平面，与反转",
  },
  {
    kicker: "2.B", title: "La siesta del martes", sub: "加夫列尔·加西亚·马尔克斯，Los funerales de la Mamá Grande（1962）：在小镇目光下的尊严",
    body: `
      <p class="lede">一位贫穷的妇女和她 12 岁的女儿，都穿着丧服，乘火车穿过香蕉种植区，来到一个炎热的、她们谁也不认识的小镇。她们到达时正是午睡时分，家家关门，她们去教区住宅，请求拿墓地的钥匙。</p>
      <p>读者只能慢慢才明白原因。一周前，一位独居的寡妇开枪打死了一个夜里想破门而入的年轻人。他是这位妇人的儿子卡洛斯·森特诺，一个从拳击手变成小偷的人；他无名无姓地躺在镇上的墓地里。神父心里不安，向她提问。她回答时没有羞愧，也没有眼泪。她唯一的解释是，她教过他永远不要偷别人用来吃饭的东西：</p>
      ${line("“Yo le decía que nunca robara nada que le hiciera falta a alguien para comer.”", W.siesta)}
      <p>叙述基本上是外部的（<i>narrador observador</i>）：我们看到她的静默、她的双手、她让女孩穿上鞋的样子，由此推想她的悲痛与尊严。<i>ambiente</i>（炎热、空无一人的街道、午睡）到结尾让位于全镇的目光：人们聚到窗边和门口观看。神父的姐姐递来一把伞。母亲牵起女孩的手，走进街道。随着她前行，图中的窗口坐满了观望的人。</p>
      <p>CED 把这篇小说归入 <i>las divisiones socioeconómicas</i> 和 <i>el sistema patriarcal</i>：贫穷的外乡人对立于小镇及其教会。它的 <i>realismo</i> 和 <i>verosimilitud</i> 值得留意：全无魔幻，而作者正是 <i>Cien años de soledad</i> 的作者。</p>
      ${terms("descripción, ambiente, flashback, diálogo, narrador observador, realismo, verosimilitud · 主题：las sociedades en contacto, las divisiones socioeconómicas, las relaciones familiares, el sistema patriarcal")}`,
    cam: { target: [ST.siesta, 1, 0], az: -8, el: 30, dist: 52 }, lit: 'madre', look: {}, scene: 'siesta',
    fig: "午睡时分的一次行走",
  },
  {
    kicker: "1.B", title: "El ahogado más hermoso del mundo", sub: "加西亚·马尔克斯（1968；收入 La increíble y triste historia…，1972）：一个被重塑的村庄",
    body: `
      <p class="lede">一个荒芜海角上的孩子们发现一具溺水者被冲上海滩。他巨大无比，比任何人都重，比任何门都高。村里的妇女们（那是一个只有约 ${M.HOUSES} 户人家的地方）给他清洗，发现他也是她们见过的最英俊的男人。</p>
      <p>妇女们想象他的生活。她们断定他一定叫 Esteban；她们给他缝衣服；她们想象他过门时必须怎样弯腰。起初，男人们嫉妒而不耐烦。后来他们也被说服了。村子为他举办了所能办到的最隆重的葬礼，从自己人里为他选出亲戚，然后把他送还给大海。</p>
      <p>变化才是关键。有了 Esteban 之后，村民们知道自己的房子太窄，院子太空。他们要把房子漆成明亮的颜色，把门加宽，在悬崖上种花，好让过往的船只认出这个地方。图中，溺水者在村民注视下越长越大，随后房子被重新粉刷、加宽。故事的最后一句话把这个村子称作“el pueblo de Esteban”。</p>
      <p>这是最纯粹的 <i>realismo mágico</i>，由一位从不怀疑的 <i>narrador observador</i> 讲述。主要手法是 <i>hipérbole</i>（夸张）：他的身材、他的俊美、妇女们的悲伤都在无限增长，这种夸张承载着 <i>el individuo y la comunidad</i>（个人与社群）的主题。一个外来者，哪怕是死去的，也能改变一个社群看待自己的方式。它的副标题称它为“un cuento para niños”。</p>
      ${terms("descripción, ambiente, diálogo, narrador observador, hipérbole, desdoblamiento · 主题：las relaciones interpersonales, el individuo y la comunidad, la trayectoria y la transformación")}`,
    cam: { target: [ST.ahogado, 1, 1.6], az: 0, el: 34, dist: 52 }, lit: 'ahogado', look: {}, scene: 'ahogado',
    fig: "溺水者与村庄",
  },
  {
    kicker: "1.F", title: "Dos palabras", sub: "伊莎贝尔·阿连德，Cuentos de Eva Luna（1989）：语言的力量",
    body: `
      <p class="lede">Belisa Crepusculario chose her own name. Born into extreme poverty, she survives a drought, discovers that words can be sold, learns to read and write, and travels from fair to fair selling them: verses, love letters, insults, dreams.</p>
      <p>The opening insists on that choice: the name was not given at her baptism or picked by her mother; she went looking for it herself. A woman who names herself is already a woman who makes things with words.</p>
      <p>One day the men of a feared Colonel kidnap her. The Colonel, tired of war, wants to become President, and needs a speech. Belisa writes it; the crowds that hear it are won over. As a gift, she whispers to him <b>two secret words</b> for his use alone. The reader is never told what they are. The Colonel cannot forget them, or her; his man, el Mulato, brings Belisa back so that she will “return his manhood”, and the story ends as she takes the Colonel’s hand.</p>
      <p>The figure separates the two kinds of language: the speech goes out to everyone (paper tokens to the crowd); the two words go only to him (red). The implied meaning is that public words win power, but private words win the person. The withheld words are the story’s <i>ambigüedad</i>: the reader fills them in.</p>
      <p>Allende writes after the Boom, but inherits its devices: a storyteller’s <i>narrador omnisciente</i>, <i>hipérbole</i>, a hint of the marvelous. She turns them toward <i>la construcción del género</i>: a poor woman, armed only with words, tames a warlord.</p>
      ${terms("ambiente, atmósfera, diálogo, narrador omnisciente, hipérbole, crónica, gradación, trama, desenlace · 主题：la construcción del género, la sexualidad, las relaciones de poder, la comunicación o falta de comunicación, el proceso creativo")}`,
    cam: { target: [ST.palabras, 1.4, 0], az: -4, el: 22, dist: 46 }, lit: 'dospalabras', look: {}, scene: 'palabras',
    fig: "一篇给所有人的演说，两个只给一人的词",
  },
  {
    kicker: "3.A", title: "写作文本比较", sub: "第 4 题：一部指定作品，对照一篇你从未见过的文本",
    body: `
      <p class="lede">第四道自由作答题给你两篇围绕同一主题的文本：一篇是指定作品的节选，另一篇不在书单上。你有大约 ${M.EXAM.q4Min} 分钟比较两者如何展开这一主题，并在每篇中至少分析一种文学手法。满分 ${M.EXAM.q4Pts} 分：内容 1–5 分，语言 1–5 分。你用西班牙语写作。</p>
      <p>用一首公有领域的诗来练习，鲁文·达里奥的“Lo fatal”，主题是 <i>la introspección</i>：</p>
      ${poem(M.FATAL, "鲁文·达里奥，“Lo fatal”，<i>Cantos de vida y esperanza</i>（1905）")}
      <p>第一步，在每篇文本中标出手法（红色的诗行）。在达里奥的诗里：开头的比较，羡慕树和石头感觉很少或毫无感觉（“no hay dolor más grande que el dolor de ser vivo”）；接着是 <i>polisíndeton</i>（连词叠用），一连串的“y … y … y”把恐惧一层层堆上去，不给喘息；最后是悬而未决的提问。在“Borges y yo”中：自我一分为二为“yo”和“Borges”的 <i>desdoblamiento</i>，以及最后一句的悖论。</p>
      <p>第二步，把每种手法都与主题联系起来（连到蓝色方块的弧线），并进行比较。两位说话者都审视自己，发现自我认识是痛苦的。达里奥的说话者痛苦于根本具有意识；博尔赫斯的叙述者痛苦于成了一个他无法与自己区分开的公众人物。两者都以不确定告终：“¡y no saber a dónde vamos, / ni de dónde venimos!”和“no sé cuál de los dos…”。</p>
      <p>第三步，论点：是一个比较，而不是两段概述。</p>
      ${essay("Tanto Darío como Borges presentan la introspección como una herida: en “Lo fatal” el polisíndeton acumula el miedo de la conciencia, y en “Borges y yo” el desdoblamiento hace que el yo se pierda en su propia imagen pública.")}`,
    cam: { target: [ST.compara, 1.6, 0.6], az: 0, el: 14, dist: 46 }, lit: 'tema', look: {}, scene: 'compara',
    fig: "两篇文本，一个主题",
  },
];

const nowBoom = s => M.WORKS[M.boomK(M.U(s, 'boom'))];
export const PLATES = {
  map: { text: "纸浮雕式的拉丁美洲：本单元各位作者生活和写作的地方。", facts: () => [['authors', `${new Set(M.WORKS.map(w => w.author)).size}`], ['works', `${M.WORKS.length}`]] },
  countries: { text: "此刻点亮的作品所属国家，以红色凸起。", facts: s => [['now', `${nowBoom(s).title} · ${nowBoom(s).country}`]] },
  pins: { text: "这些故事的来源地，或故事发生地附近。", facts: () => [...new Set(M.WORKS.map(w => w.city))].map(c => [c, M.WORKS.filter(w => w.city === c).map(w => w.author.split(' ').at(-1)).filter((a, i, x) => x.indexOf(a) === i).join(', ')]) },
  timeline: { text: `按首次出书的年份排列的作品，${M.TL.from}–${M.TL.to}；Boom 的十年用蓝色标出。`, facts: () => M.WORKS.map(w => [`${w.year}`, w.title]) },
  yo: { text: "私人的自我：那个在布宜诺斯艾利斯走路、生活的人。", facts: () => [["他喜欢", "沙漏、地图、咖啡、史蒂文森"]] },
  borges: { text: "公众的作者，被名声托起：传记词典里的那个名字。", facts: () => [["他得到", "这些喜好，被变成演员的道具"]] },
  pagina: { text: "我们正在读的这一页：由两人之一写成，叙述者说不清是哪一个。", facts: () => [['device', 'paradoja']] },
  gustos: { text: "叙述者的喜好，一个接一个传给 Borges。", facts: () => M.TASTES.map((t, i) => [`${i + 1}`, t]) },
  pregunta: { text: "最后一句的提问，始终没有回答。", facts: () => [['effect', 'ambigüedad']] },
  linajes: { text: `达尔曼的两位祖父：Johannes Dahlmann，一位德国牧师（${M.SUR.arrived} 年到来），和 Francisco Flores，在边境被长矛刺死。他选择了 criollo 这一系。`, facts: () => [['blue', "欧洲，书本"], ['red', "criollo 的过去"]] },
  ciudad: { text: "布宜诺斯艾利斯：他工作的图书馆，他险些丧命的疗养院。", facts: () => [["象征", 'civilización']] },
  tren: { text: "南下的火车：离开城市，回到过去。", facts: () => [["他读", "一千零一夜"]] },
  llanura: { text: "平原：almacén、老高乔人、匕首、决斗。", facts: () => [["象征", "barbarie，以及他自己选择的死"]] },
  dahlmann: { text: "胡安·达尔曼，一位梦想成为他那位 criollo 祖父的图书管理员。", facts: s => [['now', M.SUR.stops[Math.min(Math.floor(M.surU(M.U(s, 'sur')).walk * M.SUR.stops.length), M.SUR.stops.length - 1)]]] },
  sueno: { text: "第二种读法：也许他死在疗养院里，梦见了他想要的那种死。", facts: () => [['support', "疗养院里的细节在南方重复出现"]] },
  camino: { text: "夜里的路，从山丘通向托纳亚。", facts: () => [['light', "只有月亮"]] },
  tonaya: { text: "托纳亚，那里有医生：这段路的终点。", facts: () => [['state', "Jalisco"]] },
  luna: { text: "月亮：父亲借着它的光行走，也借着它投下两人合成的那一道影子。", facts: () => [['device', "ambiente, atmósfera"]] },
  padre: { text: "父亲，年老而疲惫，背着他咒骂的儿子。", facts: () => [["他背着他", "为了已故的母亲"]] },
  hijo: { text: "伊格纳西奥伏在父亲肩上：一个强盗和杀人犯，沉默不语，多半在到达之前就已死去。", facts: s => [['answering', M.perrosU(M.U(s, 'perros')).walk > 0.6 ? "不再" : 'barely']] },
  perros: { text: "狗叫声：只在最后才听到，而它所象征的希望已经没有了。", facts: () => [["的象征", "救助、小镇、希望"]] },
  casa: { text: "菲利韦托在墨西哥城的家，以及它的地下室。", facts: () => [["神居住的地方", "地下室"]] },
  agua: { text: "漏水管里的水：雨神的元素，让雕像活了过来。", facts: s => [['level', `${Math.round(100 * M.chacU(M.U(s, 'chac')).water)}%`]] },
  chacmool: { text: "在拉拉古尼利亚买来的仿制品 Chac Mool：先是石头，然后是苔藓，然后是血肉。", facts: s => [['now', M.chacU(M.U(s, 'chac')).flesh > 0.5 ? 'alive' : 'stone']] },
  acapulco: { text: "阿卡普尔科：菲利韦托逃向大海，并在那里溺水而亡。", facts: () => [["求得方法", "他的朋友，读日记的人"]] },
  filiberto: { text: "菲利韦托，一位职员兼收藏家，他的日记是内层的故事。", facts: () => [['narration', "朋友的框架里套着的日记"]] },
  diario: { text: "朋友读到的日记：让两种读法都保持开放的框架。", facts: () => [['readings', "疯狂，或者那位神是真的"]] },
  ciudad2: { text: "城市与医院：摩托车、撞车、病房。", facts: () => [["起初读作", 'reality']] },
  selva: { text: "guerra florida 的丛林，以及神庙顶上的那块石头。", facts: () => [["起初读作", "一场梦"]] },
  hombre: { text: "一个人，两个世界；每一个都从另一个中醒来。", facts: s => [['episode', M.EPISODES[M.nocheU(M.U(s, 'noche')).ep]]] },
  tiempo: { text: "各段情节的顺序：城市用蓝色，丛林用红色。", facts: () => M.EPISODES.map((e, i) => [`${i + 1}`, e]) },
  pueblo: { text: "为午睡而关门闭户的小镇。", facts: () => [['hour', "午后早些时候"]] },
  casacural: { text: "神父的住所，她在那里请求拿墓地的钥匙。", facts: () => [["她要的是", "la llave del cementerio"]] },
  tren2: { text: "穿过香蕉种植园的火车。", facts: () => [['passengers', "一位母亲和她的女儿"]] },
  madre: { text: "母亲：身着丧服，身板挺直，不为儿子感到羞愧。", facts: () => [["她的儿子", "Carlos Centeno"]] },
  nina: { text: "女儿，12 岁，手里捧着花。", facts: () => [["她带着", "给坟墓的花"]] },
  mirada: { text: "小镇在窗口：好奇与评判。", facts: s => [['watching', `${Math.floor(M.siestaU(M.U(s, 'siesta')).gaze * (M.WINDOWS + 6))}`]] },
  playa: { text: "荒芜的海角，和送来又带走 Esteban 的大海。", facts: () => [['before', "没有花，门很窄"]] },
  aldea: { text: `约 ${M.HOUSES} 户人家的村子，照他的样子重新粉刷、加宽。`, facts: s => [['changed', `${Math.round(100 * M.ahogadoU(M.U(s, 'ahogado')).paint)}%`]] },
  ahogado: { text: "溺水的 Esteban：夸张变成了一具身体。", facts: () => [['device', 'hipérbole']] },
  mujeres: { text: "妇女们，她们给他清洗、取名，想象他的生活。", facts: () => [["她们给他取名", "Esteban"]] },
  belisa: { text: "Belisa Crepusculario，卖言语的人。", facts: () => [["她卖", "诗句、书信、咒骂、梦"]] },
  coronel: { text: "上校，想当总统，却再也忘不了她。", facts: () => [["他的手下", "el Mulato"]] },
  discurso: { text: "她为他写的演说：公开的言语，说给人群听。", facts: () => [['effect', "人群被打动"]] },
  pueblo2: { text: "听演说的人群。", facts: () => [["他们听到", "演说，而不是那两个词"]] },
  dospalabras: { text: "那两个秘密的词，是她的礼物：永远不向读者揭晓。", facts: () => [['device', 'ambigüedad']] },
  fatal: { text: "达里奥，“Lo fatal”（1905）：不在指定书单上。红色：含有手法的诗行。", facts: () => [['devices', "比较、polisíndeton、悬而未决的提问"]] },
  borgesyo: { text: "你对“Borges y yo”的笔记：考试时你拿到的是节选，这里是你的概述。", facts: () => [['devices', "desdoblamiento, paradoja"]] },
  tema: { text: "题目点明的主题：la introspección。每一种手法都与它相连。", facts: () => [['ties', `${M.FATAL_MARKS.length + 2}`]] },
  tesis: { text: "论点：用一句话比较两篇文本如何展开这个主题。", facts: () => [['scored', `内容 1–5 分，语言 1–5 分`]] },
};
