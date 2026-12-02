// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. Public-domain texts are copied from es.wikisource (the URL beside each);
// San Manuel Bueno, mártir (1931) is still under US copyright, so it is described, not quoted (the one line given is the
// Apostles' Creed, which the novel's villagers recite). Explanations in English; quotations and terms in Spanish.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const prose = (paras, src) => `<blockquote lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
const essay = t => `<p lang="es" style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const es = t => `<i lang="es">${t}</i>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

// Darío, “A Roosevelt”, Cantos de vida y esperanza (1905), as in the Madrid edition of 1918 (its punctuation kept):
// https://es.wikisource.org/wiki/A_Roosevelt
const ROOSEVELT = ["Es con voz de la Biblia, o verso de Walt Whitman,", "que habría que llegar hasta ti, Cazador!", "Primitivo y moderno, sencillo y complicado,", "con un algo de Washington y cuatro de Nemrod!", "Eres los Estados Unidos,", "eres el futuro invasor", "de la América ingenua que tiene sangre indígena,", "que aun reza a Jesucristo y aun habla en español."];
// a listening passage written for Atlas: a short talk on Modernismo, by a (fictional) Mexican professor
const LECTURE = [['A', "El modernismo nació en América, no en España. En 1888 el nicaragüense Rubén Darío publicó en Chile un libro breve, Azul, y con él cambió la manera de escribir en nuestra lengua. Los modernistas buscaban la música del verso, los colores, los perfumes, los cisnes y las princesas de tierras lejanas. Pero no todo era evasión. Después de 1898, cuando los Estados Unidos entraron en Cuba y Puerto Rico, el mismo Darío escribió poemas sobre el destino de la América hispana, como “A Roosevelt”. En España, ese mismo año de derrota hizo que un grupo de escritores, la llamada Generación del 98, mirara hacia adentro: hacia Castilla, hacia la fe y hacia la identidad del país."]];

export const PAGES = [
  {
    kicker: "第 5 章", title: "La Generación del 98 y el Modernismo", sub: "一个失去的帝国，一片新的文学大陆",
    body: `
      <p class="lede">${M.WAR.start}年，西班牙在与美国的一场短暂战争中落败，也随之失去了帝国最后的领地：根据《巴黎条约》，它交出了${M.WAR.lost.join(', ')}。西班牙人干脆称之为“el Desastre”（灾难）。</p>
      <p>大西洋两岸的作家都在这一年作出了回应。在西班牙，后来被称为${es("Generación del 98")}的一群作家把目光转向内心，追问西班牙是什么、信仰什么、还剩下什么。在西属美洲，一种名为${es("Modernismo")}的新诗歌十年前已经兴起，作家们则追问：自己的美洲是什么，又对北方崛起的强权亏欠什么、畏惧什么。</p>
      <p>图中标出了本单元的地图：蓝色是西班牙；红色是${M.WAR.treaty}年失去的古巴和波多黎各（菲律宾和关岛在这张地图之外）；还有五部指定作品的来源地。何塞·马蒂在古巴和流亡地纽约写作；鲁文·达里奥出生于尼加拉瓜；安东尼奥·马查多和米格尔·德·乌纳穆诺在卡斯蒂利亚写作；出生于乌拉圭的奥拉西奥·基罗加则把故事设在阿根廷米西奥内斯的丛林里。</p>
      <p>指定阅读包括：马蒂的散文《Nuestra América》（${W.marti.y}）、达里奥的诗《A Roosevelt》（${W.roosevelt.y}）、马查多的诗《He andado muchos caminos》（${W.machado.y}）、基罗加的短篇小说《El hijo》（${W.quiroga.y}）和乌纳穆诺的中篇小说<i>San Manuel Bueno, mártir</i>（${W.unamuno.y}）。课程大纲给这个单元安排约${M.PERIODS[0]}–${M.PERIODS[1]}个课时。</p>
      <p>和每个单元一样，课程对每部作品提出五个问题：主题、文学手法及其效果、体裁、它如何反映所属时期或运动，以及塑造它的背景。考试中的${M.EXAM.mcq}道选择题（其中${M.EXAM.listen}道听力题）和${M.EXAM.frq}道自由回答题都围绕这五点，用西班牙语作答。</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 62, dist: 84 }, lit: 'colonies', look: {}, scene: 'map',
    fig: "1898年与本单元的作家",
  },
  {
    kicker: "2.C", title: "两个运动", sub: "美洲的现代主义，西班牙的98一代",
    body: `
      <p class="lede">The unit holds two movements that overlap in time but face different ways. Relating a text to its period or movement is a core skill, and the exam’s first free-response question asks you to name the period of an excerpt.</p>
      <p><b>${es("Modernismo")}</b> (in red on the strip) began in Spanish America. Its usual starting date is Darío’s <i>Azul…</i>, published in Valparaíso, Chile, in 1888; Martí’s prose and early verse are counted among its forerunners. The ${es('modernistas')} wanted a new music in Spanish verse, renewed meters, rich colour and sensation (${es('sinestesia')}), exotic and classical images (swans, princesses, Greek gods) and a cosmopolitan culture. After 1898 the movement also turned to public themes: Hispanic identity and the power of the United States.</p>
      <p><b>The ${es("Generación del 98")}</b> (in blue) is a Spanish group: Unamuno, Machado, Azorín, Pío Baroja, Valle-Inclán and others, named after the “Disaster” (Azorín gave the label currency in 1913). Their writing is sober rather than ornamental. It returns to the landscape of Castile, to Spain’s history and soul, and to personal questions of faith, doubt and death.</p>
      <p>Listen to a short talk on the two movements, as the exam’s listening section might give it. On the real exam a presentation is played once.</p>
      ${listen(LECTURE, { lang: 'es-MX', label: "Escucha la presentación", kind: 'lecture', plays: 1 })}
      <p>The figure sets the five works on the strip: red blocks for the Americas’ Modernismo and its heirs, blue for the Spaniards of 1898.</p>`,
    cam: { target: [ST.movements + 1, 1, 0.4], az: 0, el: 40, dist: 58 }, lit: 'modernismo', look: {}, scene: 'movements',
    fig: "现代主义与98一代，1880–1940",
  },
  {
    kicker: "2.E", title: "“Nuestra América”", sub: "何塞·马蒂，1891：在巨人到来之前先认识自己",
    body: `
      <p class="lede">《Nuestra América》是一篇散文（${es('ensayo')}），${W.marti.y}年1月同时在纽约和墨西哥城发表，作者是流亡的古巴诗人何塞·马蒂，他于1895年在为古巴独立的战斗中牺牲。文章的论点是：西属美洲的年轻共和国必须了解自己的人民，并以这种了解来治理国家，而不是照搬进口的模式；它们还必须在一个并不了解它们的强大邻居面前团结起来。</p>
      ${''}${prose([
        "Ya no podemos ser el pueblo de hojas, que vive en el aire, con la copa cargada de flor, restallando o zumbando, según la acaricie el capricho de la luz, o la tundan y talen las tempestades: ¡los árboles se han de poner en fila, para que no pase el gigante de las siete leguas!"],
        "何塞·马蒂，“Nuestra América”（1891）")}
      <p>文章通过${es('metáforas')}（隐喻）来论证。四散的“pueblo de hojas”（树叶之民）任凭风吹，必须变成成排挺立的树木：团结就是防御。“gigante de las siete leguas”（七里靴巨人）来自童话里一步跨七里格的靴子，指的是美国，马蒂在华盛顿的泛美会议（1889–90）上亲眼见过它的野心。国内的危险则是一只在“detrás de cada árbol”（每棵树后）等待的${es('tigre')}：殖民地的过去仍活在共和国内部（“La colonia continuó viviendo en la república”）。</p>
      <p>解药是自我认识。“El gobierno ha de nacer del país.”“La universidad europea ha de ceder a la universidad americana.”世界可以嫁接上来，“pero el tronco ha de ser el de nuestras repúblicas”。就连酸酒也是骄傲的来源：“El vino, de plátano; y si sale agrio, ¡es nuestro vino!”</p>
      <p>这部作品的课程大纲术语：${es("metáfora, símil, símbolo, metonimia, hipérbole, tono, antítesis, paradoja")}。主题：${es("las sociedades en contacto")}；${es("el imperialismo")}；${es("el nacionalismo y el regionalismo")}。请留意支撑论证的对立：“el libro importado”对“el hombre natural”，“la falsa erudición”对“la naturaleza”。</p>
      ${essay("Martí convierte la geografía en argumento: el “pueblo de hojas” que se dispersa con el viento debe hacerse fila de árboles, porque sólo una América que se conoce a sí misma podrá detener al “gigante de las siete leguas”.")}`,
    cam: { target: [ST.marti - 1, 1.8, 0], az: -6, el: 22, dist: 34 }, lit: 'trees', look: {}, scene: 'marti',
    fig: "树木排成一列",
  },
  {
    kicker: "1.C", title: "“A Roosevelt”", sub: "鲁文·达里奥，1904：对猎人的呼语",
    body: `
      <p class="lede">达里奥在${M.POEM_YEAR}年写下《A Roosevelt》，那是美国支持巴拿马脱离哥伦比亚、以便修建运河的第二年；诗收入<i>Cantos de vida y esperanza</i>（${M.BOOK_YEAR}）。这是转向政治的${es("Modernismo")}。</p>
      ${poem(ROOSEVELT, "鲁文·达里奥，“A Roosevelt”，<i>Cantos de vida y esperanza</i>（1905），第 1–8 行")}
      <p>整首诗是一个${es('apóstrofe')}（呼语）：诗中的声音直接对西奥多·罗斯福说话，称他“Cazador”，即猎大型动物的猎人。诗用${es('antítesis')}和${es('paradojas')}来勾勒他的形象：“Primitivo y moderno, sencillo y complicado”，“un algo de Washington y cuatro de Nemrod”（圣经中的猎人之王）。他是“la América ingenua”的“el futuro invasor”。</p>
      <p>随后诗在一个词“No.”和一个“Mas”上转折，以“la América nuestra”作答：一长串${es('enumeración')}，列出它拥有而美国所缺的东西，从诗人国王内萨瓦尔科约特尔和蒙特祖玛，到“la América católica, la América española”。意象充满神话色彩和感官性（“vive de luz, de fuego, de perfume, de amor”），安第斯山脉成了一具身体，美国一动，它的“vértebras enormes”就会颤抖（${es('prosopopeya')}，拟人）。自由女神像“levanta su antorcha en Nueva York”，照亮“el camino de la fácil conquista”：自由成了一个反讽的${es('símbolo')}。</p>
      <p>最后一行给出重击：“Y, pues contáis con todo, falta una cosa: Dios!”图中把两半叠在一起，美国是蓝色，“la América nuestra”是红色，蓝色那一叠上留有一个空位。</p>
      <p>形式：主要是${es('alejandrinos')}（14音节，7 + 7），夹杂较短的诗行，是一种自由的、近似惠特曼的节奏，课程大纲将其列为${es("verso libre")}。主题：${es("las sociedades en contacto, el imperialismo, el nacionalismo y el regionalismo")}。</p>`,
    cam: { target: [ST.roosevelt, 2.4, 0.6], az: 0, el: 14, dist: 30 }, lit: 'america', look: {}, scene: 'roosevelt',
    fig: "两个美洲，叠在一起",
  },
  {
    kicker: "1.C", title: "“He andado muchos caminos”", sub: "安东尼奥·马查多：见过两种人的行路人",
    body: `
      <p class="lede">安东尼奥·马查多（1875年生于塞维利亚，1939年卒于科利尤尔）把这首诗收入<i>Soledades. Galerías. Otros poemas</i>（${W.machado.y}），即他的第一本诗集<i>Soledades</i>（1903）的扩充版。诗中的说话人是一位见过世界的旅人，他把人分成两类。</p>
      ${''}${poem(M.MACHADO, "安东尼奥·马查多，“He andado muchos caminos”，<i>Soledades. Galerías. Otros poemas</i>")}
      ${listen(M.MACHADO.filter(Boolean).map(l => ['A', l]), { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>形式沿用古老的谣曲：${M.MACHADO.filter(Boolean).length} ${es('octosílabos')}，偶数行用${es("rima asonante")}押${M.ASSONANCE}（veredas, riberas, tristezas, negra…）。图中数的是第一行：“He‿an-da-do-mu-chos-ca-mi-nos”，“He andado”经${es('sinalefa')}连读后共八个音节，最后一个重音落在第七个音节上。</p>
      <p>开头是${es('hipérbole')}（夸张）：“cien mares”，“cien riberas”。接着是两种人。坏人骄傲阴郁，“borrachos de sombra negra”（${es('metáfora')}：醉的不是酒，而是黑暗），还有“pedantones al paño”，躲在暗处的观察者，他们“miran, callan y piensan / que saben”。对他们的判决是独占一页的两行诗节：“Mala gente que camina / y va apestando la tierra…”</p>
      <p>好人“danzan o juegan”，耕种“sus cuatro palmos de tierra”，有酒的地方喝酒，没有酒的地方喝“agua fresca”，最后“descansan bajo la tierra”。“Tierra”结束了三个诗节：他们耕种的那块地、坏人糟蹋的大地、坟墓。质朴的人与时间和死亡和谐相处；这是诗中安静的伦理，也是98年那一代人希望在乡村里找到的西班牙的${es('símbolo')}。</p>
      <p>课程大纲术语：${es("hipérbole, alusión, imagen, símbolo, metáfora")}。主题：${es("las relaciones interpersonales; el individuo y la comunidad; la amistad y la hostilidad")}。</p>`,
    cam: { target: [ST.machado - 4, 1.8, 0.6], az: -6, el: 20, dist: 44 }, lit: 'good', look: {}, scene: 'machado',
    fig: "八音节诗行与道路",
  },
  {
    kicker: "1.E", title: "<i>San Manuel Bueno, mártir</i>", sub: "米格尔·德·乌纳穆诺，1931：无法相信的神父",
    body: `
      <p class="lede">乌纳穆诺（1864年生于毕尔巴鄂，1936年卒于萨拉曼卡）是萨拉曼卡大学校长，1930年写下这部中篇小说，并于${W.unamuno.y}年出版。它是98一代关于怀疑的伟大之作。（它在美国仍受版权保护，所以本页只作描述，不作引用。）</p>
      <p><b>框架。</b>叙述者是${es("Ángela Carballino")}，她多年后写下对堂曼努埃尔的回忆，他是瓦尔德·德·卢塞纳村的教区神父。在简短的尾声中，另一个自称作者的声音说，手稿落到了他手中，他按原样出版了它。这个框架是${es('metaficción')}（元小说）：小说展示自己如何被写下和传递，并问读者：关于一位圣徒的任何故事能有多可信（${es("narrador fidedigno o no fidedigno")}）。</p>
      <p><b>秘密。</b>堂曼努埃尔被人当作圣徒爱戴：他劳作、安慰人、调解争吵。但全村一起念信经时，到了“creo en la resurrección de la carne y la vida perdurable”，他的声音就沉默了。安赫拉的哥哥拉萨罗从美洲回来，已是怀疑论者，他得知了原因：堂曼努埃尔不相信永生，却让人们的信仰继续存活，因为他认为这能让他们的生活可以忍受。他是这个谎言的${es('mártir')}。</p>
      <p><b>作为象征的环境。</b>村子位于湖和山之间。山象征信仰与坚忍；平静的湖下据说沉着一座被淹没的村庄，象征怀疑，也象征堂曼努埃尔隐藏的水面之下的生活。图中叠放了叙述的三层框架，安赫拉的回忆用蓝色，并在上方放上湖、山和沉没的房屋。</p>
      <p>课程大纲术语：${es("flashback, ambigüedad, personaje, narrador fidedigno o no fidedigno, símil, metáfora, símbolo, punto de vista, trama, desdoblamiento, metaficción, yuxtaposición")}。主题：${es("la dualidad del ser; la espiritualidad y la religión; la imagen pública y la imagen privada; la introspección")}。2025年，它是考试中单文本论述题（第3题）的作品，题目关于小说这一体裁和20世纪初的西班牙。</p>`,
    cam: { target: [ST.unamuno, 2.2, 0.4], az: -8, el: 32, dist: 54 }, lit: 'manuel', look: {}, scene: 'unamuno',
    fig: "湖、山，以及谁在讲述",
  },
  {
    kicker: "1.F", title: "“El hijo”", sub: "奥拉西奥·基罗加，1928：一位父亲、一声枪响，和一次快乐的回家路",
    body: `
      <p class="lede">奥拉西奥·基罗加（1878年生于乌拉圭萨尔托，1937年卒于布宜诺斯艾利斯）起初是${es('modernista')}，后来成为拉普拉塔河地区最伟大的短篇小说家，在米西奥内斯的丛林里生活多年。《El hijo》（${W.quiroga.y}）的故事就发生在那里的一个夏日。</p>
      ${''}${prose([
        "Es un poderoso día de verano en Misiones, con todo el sol, el calor y la calma que puede deparar la estación. La naturaleza plenamente abierta, se siente satisfecha de sí.",
        "Como el sol, el calor y la calma ambiente, el padre abre también su corazón a la naturaleza."],
        "奥拉西奥·基罗加，“El hijo”（1928），开头")}
      <p>一位丧妻的父亲，像他一直教导的那样，让${M.SON_AGE}岁的儿子独自带着猎枪去打猎。父亲视力不好，曾有过幻觉：有一次他“看见”男孩死在作坊里。他听到一声枪响，是在十点。中午过去了，十二点半也过去了，男孩还没有回来。父亲走进丛林，不敢喊男孩的名字，因为喊出来就是“la confesión de su muerte”。终于，他看见儿子从一条岔路走出来，抱住他，两人一起走回家，父亲面带微笑。</p>
      <p>然后最后一段把一切翻转过来：“Sonríe de alucinada felicidad… Pues ese padre va solo.”儿子躺在一根篱笆桩旁，被缠在带刺铁丝网里，“muerto desde las diez de la mañana”。圆满的结局是一场幻觉。图中记录着时间：十点的枪声，从那时起红色的男孩一直在篱笆旁，还有蓝色的儿子，是父亲想象中在回家路上陪在他身边的那个。</p>
      <p>叙述用现在时，贴近父亲的内心（第三人称叙述者滑入他的${es("fluir de conciencia")}，意识流），所以读者与他一同怀着希望，也一同怀着他的${es('desdoblamiento')}，即他所见与实际之间的裂隙。自然被拟人化（${es('prosopopeya')}）：它“se siente satisfecha”，后来又“se halla detenida… esperándolo”。课程大纲还列出${es("ambiente, ambigüedad, narrador fidedigno o no fidedigno")}和${es('metaficción')}。主题：${es("las relaciones familiares; la construcción de la realidad")}。</p>`,
    cam: { target: [ST.quiroga + 1.5, 2, 0.4], az: -6, el: 26, dist: 44 }, lit: 'ghost', look: {}, scene: 'quiroga',
    fig: "一个夏日，按时钟来看",
  },
  {
    kicker: "5.B", title: "考试中：文本阐释", sub: "一个段落里写出作者、时期和主题",
    body: `
      <p class="lede">自由回答第1题是约15分钟的简答。你读到一段指定作品的节选，页面上不会写明出处。请用西班牙语写一个段落，指出<b>作者</b>和<b>时期</b>，再解释某个给定的<b>主题</b>在这段节选中如何发展，并联系整部作品。</p>
      <p>满分${M.EXAM.q1Pts}分：内容1–3分，语言1–3分，各自按整篇回答评判。内容拿3分，需要用相关证据解释主题的发展，并正确指出时期（写出作者更好，但3分真正要求的是时期）。仅仅复述题目得0分。</p>
      <p>以“El hijo”的最后几行为例，主题是${es("la construcción de la realidad")}。收集构成主题的短语（图中的红色）：“alucinada felicidad”、“se apoya en el vacío”、“muerto desde las diez de la mañana”。指出作者和时期（奥拉西奥·基罗加；20世纪初，一位乌拉圭人在${es("Modernismo")}之后写作）。然后解释：这段节选表明父亲整个回家的过程都是他的头脑构造出来的，并且呼应故事开头叙述者对他幻觉的提醒。</p>
      ${essay("El fragmento pertenece a “El hijo”, cuento de Horacio Quiroga, escritor uruguayo de principios del siglo XX. Aquí la realidad se construye y se destruye en dos frases: el padre “sonríe de alucinada felicidad”, pero “su brazo se apoya en el vacío”. Toda la escena del regreso, que el lector había creído, es una alucinación. El final cumple lo que el narrador anunció al principio, cuando contó que el padre, “de estómago y vista débiles”, sufría alucinaciones; la tragedia es que la mente del padre crea la única realidad que puede soportar, mientras el hijo yace “muerto desde las diez de la mañana”.")}
      <p>有两个习惯会带来差别。引用简短的短语，并说明每个短语起什么作用；再按题目要求，用一句话把节选与整部作品联系起来。</p>`,
    cam: { target: [ST.skill + 0.5, 1.6, 0], az: -4, el: 10, dist: 36 }, lit: 'claim', look: {}, scene: 'skill',
    fig: "证据、作者与时期、主题",
  },
];

const tNow = s => M.hm(M.quirogaT(M.U(s, 'quiroga')));
export const PLATES = {
  spain: { text: "1898年的西班牙：这场与美国的战争结束了始于1492年的帝国所剩下的一切。", facts: () => [['war', `${M.WAR.start}`], ['treaty', `巴黎，${M.WAR.treaty}年12月10日`]] },
  colonies: { text: "古巴和波多黎各，西班牙在1898年失去的加勒比殖民地；菲律宾和关岛也被割让。", facts: () => [['lost', M.WAR.lost.join(', ')]] },
  writers: { text: "本单元作家生活和写作的地方。", facts: () => M.PLACES.map(p => [p.name, p.who]) },
  timeline: { text: `${M.TL.from}–${M.TL.to}年，每五年一个刻度。`, facts: () => M.WORKS.map(w => [`${w.y}`, `${w.who}, ${w.what}`]) },
  modernismo: { text: "现代主义：诞生于西属美洲；音乐、色彩和世界主义文化，随后转向西语世界的身份认同。", facts: () => [['years', `${M.SPANS[0].a}–${M.SPANS[0].b}`], ['leader', "鲁文·达里奥"]] },
  noventa: { text: "98一代：在“灾难”之后写作的西班牙人，关注卡斯蒂利亚、历史、信仰与怀疑。", facts: () => [['years', `${M.SPANS[1].a}–${M.SPANS[1].b}`], ['writers', "Unamuno, Machado, Azorín, Baroja, Valle-Inclán"]] },
  works: { text: "五部指定作品，各自站在出版年份的位置。", facts: () => M.WORKS.map(w => [w.what, `${w.y}`]) },
  ground: { text: "散文中的美洲：从布拉沃河到巴塔哥尼亚的各共和国。", facts: () => [["作者", "何塞·马蒂"], ['published', `${W.marti.y}年1月`]] },
  trees: { text: "“¡los árboles se han de poner en fila, para que no pase el gigante de las siete leguas!” Unity as defence.", facts: s => [["排成一列", `${Math.round(100 * M.martiU(M.U(s, 'marti')).line)}%`]] },
  giant: { text: "穿七里靴的巨人：美国，一个不了解西属美洲的邻居。", facts: () => [['danger', "“El desdén del vecino formidable”"]] },
  tiger: { text: "“El tigre espera, detrás de cada árbol”：仍活在共和国内部的殖民习气。", facts: () => [['', "“La colonia continuó viviendo en la república”"]] },
  us: { text: "诗中的美国形象：强大、有文化、富有，崇拜赫拉克勒斯和财神玛门。", facts: () => M.US_TRAITS.map((t, i) => [`${i + 1}`, `“${t}”`]) },
  america: { text: "“la América nuestra”：古老的诗歌、古老的帝国，信天主教、说西班牙语，“de Amor”而活。", facts: () => M.AM_TRAITS.map((t, i) => [`${i + 1}`, `“${t}”`]) },
  god: { text: "最后一行：“Y, pues contáis con todo, falta una cosa: Dios!”什么都有，唯独没有上帝。", facts: () => [['device', "诗的最后一组对立"]] },
  poet: { text: "诗中的声音称罗斯福为“tú”，后来称美国为“vosotros”：这就是呼语。", facts: () => [['addressee', '“Cazador”']] },
  poem: { text: "马查多的诗，逐行：蓝色是偶数行，它们共享é-a元音韵。", facts: () => [['lines', `${M.MACHADO.filter(Boolean).length}`], ['meter', 'octosílabo']] },
  meter: { text: `数第一行：${M.SYL}个音节，最后一个重音在第${M.STRESS}个（红色）。`, facts: s => [['counted', `${Math.min(Math.floor(M.machadoU(M.U(s, 'machado')).count + 0.001), M.SYL)} of ${M.SYL}`]] },
  road: { text: "“He andado muchos caminos, / he abierto muchas veredas”：说话人是旅人和见证者。", facts: () => [['hyperbole', "“cien mares”, “cien riberas”"]] },
  bad: { text: "骄傲的、阴郁的、躲在暗处的自以为无所不知的人：“Mala gente que camina / y va apestando la tierra…”", facts: () => [['metaphor', "“borrachos de sombra negra”"]] },
  good: { text: "质朴的人，他们跳舞、耕种自己那一小块地，最后“bajo la tierra”安息。", facts: () => [["他们劳作", "“sus cuatro palmos de tierra”"]] },
  frames: { text: "三层框架：作者的尾声包着安赫拉的回忆，回忆又包着堂曼努埃尔的一生。", facts: () => M.FRAMES.map((f, i) => [`${i + 1}`, f]) },
  lake: { text: "湖：平静的水面下是传说中沉没的村庄；怀疑，以及隐藏的东西。", facts: () => [["的象征", "怀疑，隐藏的深处"]] },
  village: { text: "据说沉在湖下的村庄：一种被埋藏的生活，就像堂曼努埃尔的秘密。", facts: () => [['', "村民讲述的传说"]] },
  mountain: { text: "湖上的山：信仰与坚忍，屹立在怀疑之上。", facts: () => [["的象征", 'faith']] },
  manuel: { text: "Don Manuel: loved as a saint, silent at “la resurrección de la carne y la vida perdurable”.", facts: () => [['secret', "他无法相信永生"]] },
  angela: { text: "安赫拉·卡尔瓦伊诺，叙述者：多年后，在他去世后凭记忆写下他的一生。", facts: () => [["视角", "第一人称，一位见证者"]] },
  monte: { text: "米西奥内斯：“un poderoso día de verano”，有丛林、沼泽地和红色的林间小路。", facts: () => [['time', "一天，两点五十分"]] },
  workshop: { text: "作坊，父亲曾在这里“看见”儿子被子弹打死：第一次幻觉。", facts: () => [["他是", "锉他的腰带扣"]] },
  fence: { text: "带刺铁丝网篱笆。男孩拿着枪翻越时摔倒了。", facts: () => [['when', M.hm(M.TIMES.shot)]] },
  father: { text: "父亲：一位鳏夫，“sin otra fe ni esperanza que la vida de su hijo”。", facts: s => [['now', tNow(s)]] },
  son: { text: `儿子，${M.SON_AGE}岁，带着圣艾蒂安猎枪出门：红色表示他真正所在的位置。`, facts: s => [['now', M.quirogaT(M.U(s, 'quiroga')) >= M.TIMES.shot ? "在篱笆旁" : 'hunting']] },
  ghost: { text: "父亲看见走回来、并与他一同走回家的儿子：一场幻觉。“Pues ese padre va solo.”", facts: () => [["他说", '“Piapiá…”']] },
  clock: { text: "故事的时钟：十点的枪声、中午、十二点半、三点。", facts: s => [['time', tNow(s)]] },
  hijoleaf: { text: "“El hijo”的最后几行，按原文印出；红色是用作证据的三个短语。", facts: () => M.HIJO_MARKS.map((m, i) => [`${i + 1}`, `“${m.words}”`]) },
  evidence: { text: "第1步：证据，原样引用。", facts: () => [['count', `${M.SKILL_MARKS}`]] },
  who: { text: "第2步：作者和时期。时期是拿到内容最高分所要求的。", facts: () => [['author', "奥拉西奥·基罗加"], ['period', "20世纪初"]] },
  claim: { text: "第3步：主题如何发展，并联系整个故事。", facts: () => [['scored', `内容1–3分 + 语言1–3分 = ${M.EXAM.q1Pts}`]] },
};
