// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and line comes from model.js. Every quotation is public domain, copied from the source
// named beside it: Don Quijote from Project Gutenberg's text (https://www.gutenberg.org/ebooks/2000), the poems and
// El burlador from es.wikisource.org (El_burlador_de_Sevilla/Acto_II and Acto_III).
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

// a prose passage (paragraphs) or a poem (lines; '' starts a new stanza), with its source line
const prose = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
// a sonnet's fourteen lines with its stanza breaks (4 + 4 + 3 + 3)
const sonnet = ls => [...ls.slice(0, 4), '', ...ls.slice(4, 8), '', ...ls.slice(8, 11), '', ...ls.slice(11)];
// a model sentence for an essay (in Spanish, as the exam is written)
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const term = (es, en) => `<i>${es}</i> (${en})`;
const W = M.WORKS, yr = who => W.find(w => w.who === who).y;

export const PAGES = [
  {
    kicker: "第 3 章", title: "El siglo XVII", sub: "巴洛克：幻灭、机智与 Don Quijote",
    body: `
      <p class="lede">1600 年代的西班牙仍统治着世界上最大的帝国，也知道自己正在失去控制。它的作家把这种认识变成了一门 ${term('desengaño', "幻灭，即眼睛睁开的那一刻")} 的艺术：美会衰败，荣耀会崩塌，世界是一座掩藏着死亡的舞台布景。</p>
      <p>图中展示了这个世纪写作所立足的帝国。宫廷设在马德里；塞维利亚是印度群岛的港口，船队从这里启航前往韦拉克鲁斯，带着白银回来；墨西哥城是新西班牙的首府，胡安娜·伊内斯·德拉克鲁斯修女就在那里的一座修道院里写作。金钱滚滚而来，败仗也接踵而至：${M.DESENGANO_YEARS[0]} 年的无敌舰队、${M.DESENGANO_YEARS[1]} 年葡萄牙和加泰罗尼亚的叛乱、${M.DESENGANO_YEARS[2]} 年的罗克鲁瓦。</p>
      <p>这就是 ${term("Barroco", "巴洛克")}，它有两种风格。${term("Culteranismo", 'cultism')} 是贡戈拉的风格，堆叠拉丁化的词语、${term('hipérbaton', "倒装语序")} 和炫目的意象。${term("Conceptismo", 'conceptism')} 是克维多的风格，把思想压进文字游戏和悖论。两者都把第 2 单元的文艺复兴形式（十四行诗、${term("carpe diem", "及时行乐")}）推向极端，并且都以同一个教训收尾。</p>
      <p>本单元的五部必读作品，按出现的顺序：贡戈拉的《十四行诗 CLXVI》（${yr("Góngora")}）；<i>Don Quijote</i>（第一部 ${M.QUIJOTE.part1}，第二部 ${M.QUIJOTE.part2}）；克维多的《诗篇 XVII》（写于 ${yr("Quevedo")}，${M.QUEVEDO_PRINTED} 刊印）；蒂尔索·德·莫利纳的 <i>El burlador de Sevilla</i>（${yr("Tirso de Molina")} 刊印）；胡安娜修女的五行诗节“Hombres necios que acusáis”（${yr('Sor Juana')} 刊印）。</p>
      <p>在考试中，这是八个单元里最大的一个，也是最常按时期来考的一个。在文本解释（第 1 题）中，你必须在没有人告诉你的情况下，指出一段节选的作者和时期：这些作品是“el Barroco”或“el Siglo de Oro”，并以 ${term('desengaño', 'disillusion')} 以及表象与现实的交错为证据。</p>`,
    cam: { target: [ST.map, 0, -1.6], az: 0, el: 50, dist: 62 }, lit: 'spain', look: {}, scene: 'map',
    fig: "一个帝国，和它的世纪",
  },
  {
    kicker: "2.C", title: "从加西拉索到贡戈拉", sub: "同一个 carpe diem，晚了半个世纪，更黑暗了",
    body: `
      <p class="lede">贡戈拉的《十四行诗 CLXVI》改写了第 2 单元中加西拉索的《十四行诗 XXIII》。结构相同；结尾不同。把两首并排来读，是看出从文艺复兴到巴洛克发生了什么变化的最快办法。</p>
      ${poem(sonnet(M.GARCILASO), "加西拉索·德拉维加，《十四行诗 XXIII》（1536 年之前；1543 年刊印）")}
      ${poem(sonnet(M.GONGORA), `路易斯·德·贡戈拉，《十四行诗 CLXVI》（${yr("Góngora")}）`)}
      <p>两首都是 ${term('sonetos', 'sonnets')}：十四行 ${term('endecasílabos', "十一音节诗行")}，分为两节 ${term('cuartetos', 'quatrains')} 和两节 ${term('tercetos', 'tercets')}，四行诗节押 ABBA ABBA 韵（${term("rima consonante", "全韵")}）。两首都用四行诗节写一位年轻女子的美貌，用的是文艺复兴肖像的色彩：玫瑰与百合、金色的头发、白皙的脖颈。两首都在第 9 行转向一个命令：加西拉索的“coged … el dulce fruto”，贡戈拉的“goza”。这就是 ${term("carpe diem", "及时行乐")}。</p>
      <p>再看结尾。加西拉索的时间是一个季节：雪将覆盖“la hermosa cumbre”，玫瑰将枯萎，但“por no hacer mudanza en su costumbre”：变化是自然的习惯，春天会回来。贡戈拉的时间终于坟墓。这位女士和她所有的珍宝，不只会变成白发和被折断的紫罗兰，还会变成“en tierra, en humo, en polvo, en sombra, en nada”。文艺复兴的诗劝人享乐；巴洛克的诗劝人享乐，却盯着一具骷髅。这一转变，从 ${term("carpe diem", "及时行乐")} 到 ${term("memento mori", "记住你终将死去")}，就是巴洛克的 ${term('desengaño', 'disillusion')}。</p>
      <p>考试经常把这两首诗配成一对。CED 把每一首都列为另一首的比较作品，同列的还有克维多的《诗篇 XVII》和胡安娜修女的“En perseguirme, mundo, ¿qué interesas?”。</p>
      ${essay("Mientras que Garcilaso confía en el ciclo de la naturaleza, Góngora convierte el mismo carpe diem en un memento mori: la belleza no se marchita para renacer, sino que acaba “en nada”.")}`,
    cam: { target: [ST.sonnets, 2.6, 0], az: 0, el: 10, dist: 56 }, lit: 'gongorasonnet', look: {}, scene: 'sonnets',
    fig: "两首十四行诗，两种结尾",
  },
  {
    kicker: "1.C", title: "贡戈拉的 gradación", sub: "四场比赛获胜，五个词归于乌有",
    body: `
      <p class="lede">贡戈拉把这首诗构造成一组由这位女士获胜的比赛，然后在一行里拿走每一份奖品。跟着这个结构走，你就读懂了意思。</p>
      <p>${listen([['A', M.GONGORA.join(' ')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}</p>
      <p>四行诗节是四个 ${term('mientras', 'while')}（当……时）从句（一种 ${term('anáfora', 'anaphora')}：同一个词一行接一行地开头），每一个都是一场竞赛。她的头发胜过黄金，黄金“relumbra en vano”；她的前额胜过百合；她的嘴唇比康乃馨引来更多目光；她的脖颈胜过闪亮的水晶。每个比较都是彼特拉克式肖像的 ${term('metáfora', 'metaphor')}，每一个也都是 ${term('hipérbole', 'hyperbole')}。</p>
      <p>第 9 行一口气把她身体的四个部分收在一起，“goza cuello, cabello, labio, y frente”，第 11 行把四件珍宝收在一起，“oro, lilio, clavel, cristal luciente”。这个罗列是一种 ${term('enumeración', 'enumeration')}，各项之间没有“和”（${term('asíndeton', 'asyndeton')}），并且把每个身体部位与它的珍宝按相反的顺序配对：这首诗的 ${term('correlación', 'correlation')} 折回到了自身。</p>
      <p>然后是最后一行，${term('gradación', 'climax')}：“en tierra, en humo, en polvo, en sombra, en nada”。每个词都比前一个更不实在：土、烟、尘、影、乌有。图中把它也当作诗行来数：词与词之间相连的元音合并后是十一个音节（${term('sinalefa', 'synalepha')}：“tie-<b>rraen</b>”、“hu-<b>moen</b>”），重音在第 ${M.LAST_STRESS.join(', ')} 个音节，所以这一行均匀地走向最后一个词。</p>
      <p>前几行的 ${term('hipérbaton', 'hyperbaton')}（“Mientras por competir con tu cabello / oro bruñido al sol relumbra en vano”，其中主语“oro”在目的之后才出现）是夸饰主义的标志。点出它，并说明它的作用：它推迟了黄金的出现，所以头发在黄金出现之前就赢了。</p>
      ${essay("La gradación final, “en tierra, en humo, en polvo, en sombra, en nada”, deshace en cinco palabras la belleza que los cuartetos habían construido verso a verso.")}`,
    cam: { target: [ST.gongora, 1.4, 0.4], az: 0, el: 22, dist: 48 }, lit: 'gradacion', look: {}, scene: 'gongora',
    fig: "美胜过珍宝；然后归于乌有",
  },
  {
    kicker: "1.B", title: "Quevedo, Salmo XVII", sub: "城墙、田野、房子、剑：每一样都是对死亡的提醒",
    body: `
      <p class="lede">克维多的十四行诗是一次由外向内的行走，从他国家的城墙走到他自己的手，每一步他都发现同一件事。</p>
      ${poem(sonnet(M.QUEVEDO), `弗朗西斯科·德·克维多，《诗篇 XVII》，<i>Heráclito cristiano</i>（${yr("Quevedo")}；刊印于 <i>El Parnaso español</i>，${M.QUEVEDO_PRINTED}）`)}
      <p>这个结构是穿过四个地方的旅程，每一处都由一个表示动作或视觉的动词引出：“Miré los muros”、“Salime al campo”、“Entré en mi casa”，最后是他的剑。祖国的城墙，曾经坚固，如今“desmoronados”（崩塌）。田野里，太阳饮干了融冰的溪流，羊群抱怨，因为山的阴影偷走了日光。他的房子里，一切都是“despojos”（废墟），他的手杖“más corvo y menos fuerte”。最后，他的剑，“vencida de la edad”。</p>
      <p>CED 点出的主题是 ${term("el tiempo y el espacio", "时间与空间")}：${term("memento mori", "记住你终将死去")}。这些地方从国家缩小到身体，废墟的 ${term('enumeración', 'enumeration')} 变成了一个论证：如果城墙、土地、房子和剑都会衰老，人也会。结尾的三行诗节把它变成一条普遍的规律：“y no hallé cosa en que poner los ojos / que no fuese recuerdo de la muerte”。</p>
      <p>读者长久以来在第一行里听出西班牙的衰落：“la patria mía”既是他的出生地，也是他的国家，而它的城墙“de la carrera de la edad cansados”地倒下。这种双重解读，即自我与帝国一同衰老，就是你写作文时可以带上的巴洛克背景。“de anciana habitación era despojos”的 ${term('hipérbaton', "倒装语序")} 和太阳“bebía / los arroyos”的 ${term('metáfora', 'metaphor')}，就是 CED 为它列出的手法。</p>
      ${essay("Quevedo recorre el espacio de lo público a lo íntimo (los muros, el campo, la casa, la espada) para mostrar que el paso del tiempo no perdona ni a la patria ni al yo.")}`,
    cam: { target: [ST.quevedo - 3, 2.0, -0.6], az: 0, el: 18, dist: 60 }, lit: 'muerte', look: {}, scene: 'quevedo',
    fig: "他看到的一切都让他想到死亡",
  },
  {
    kicker: "1.D", title: "胡安娜修女，“Hombres necios que acusáis”", sub: "反对双重标准的 redondillas",
    body: `
      <p class="lede">胡安娜·伊内斯·德拉克鲁斯修女是墨西哥城圣哲罗姆修会的修女，也是新西班牙最伟大的诗人，她把巴洛克的机智用在评判女性的男人身上。</p>
      ${poem([...M.SOR_OPEN, '', ...M.SOR_TAIL, '', ...M.SOR_PAGA], `胡安娜·伊内斯·德拉克鲁斯修女，“Hombres necios que acusáis”，<i>Inundación castálida</i>（${yr('Sor Juana')}）；${M.REDONDILLAS} 节中的第 1、8 和 14 节`)}
      <p>这首诗有 ${M.REDONDILLAS} 节 ${term('redondillas', "每节四行八音节诗，押 abba 韵")}。${term('octosílabo', "八音节诗行")} 是西班牙民间诗歌的格律，图中数的是第一行：“Hom-bres-ne-cios-quea-cu-sáis”在“que a”连读之后是七个音，再加一个，因为这一行以重读音节结尾（${term("verso agudo", "以重音结尾的诗行")}）：共八个。</p>
      <p>${term("voz poética", "诗的声音")} 直接对男人们说话，用的是 ${term('vosotros', "你们")} 形式，并指责那些指责者：他们正是“la ocasión / de lo mismo que culpáis”。每一节都是一个小圈套。拒绝他们的女人“es ingrata”；接受他们的女人“es liviana”，所以“Opinión, ninguna gana”。图中的天平总是倾向对她不利，直到诗把这个问题反转过来。</p>
      <p>CED 列出的手法有 ${term('paradoja', 'paradox')}、${term('antítesis', 'antithesis')}，以及最重要的 ${term('retruécano', "交错配列，词语按相反顺序重复")}：“la que peca por la paga / o el que paga por pecar”。词序一反，责任也就反了。主题是 ${term("la construcción del género", "性别的建构")}、${term("el machismo", 'machismo')} 和 ${term("el sistema patriarcal", "父权制度")}；CED 把这首诗与 <i>El burlador de Sevilla</i> 和胡莉娅·德布尔戈斯配成一对。</p>
      ${essay("Con retruécanos y antítesis, Sor Juana demuestra que la lógica de los “hombres necios” se contradice sola: condenan en la mujer lo que ellos mismos provocan.")}`,
    cam: { target: [ST.sorjuana - 2.4, 2.4, 0.6], az: 0, el: 14, dist: 46 }, lit: 'balanza', look: {}, scene: 'sorjuana',
    fig: "总是倾向对她不利的天平",
  },
  {
    kicker: "2.C", title: "《堂吉诃德》I.1–5：变成骑士的读者", sub: "对骑士小说的戏仿",
    body: `
      <p class="lede">塞万提斯以一个因读书而毁掉的人，开启了第一部现代小说。这个玩笑针对的是 ${term("libros de caballerías", "骑士小说")}，即 1500 年代的畅销书，而它变成了远远不止于此的东西。</p>
      ${prose(["En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga antigua, rocín flaco y galgo corredor.",
        "En resolución, él se enfrascó tanto en su letura, que se le pasaban las noches leyendo de claro en claro, y los días de turbio en turbio; y así, del poco dormir y del mucho leer, se le secó el celebro, de manera que vino a perder el juicio."],
        `米格尔·德·塞万提斯，<i>Don Quijote de la Mancha</i>，primera parte，capítulo 1（${M.QUIJOTE.part1}）`)}
      <p>这位 ${term('hidalgo', "小贵族")} 很穷（伙食用掉了他大部分收入），大约 ${M.QUIJOTE.age} 岁，无所事事。他卖掉农田买书，一直读到脑子干枯，于是决定成为一名 ${term("caballero andante", 'knight-errant')}。他擦亮曾祖父的盔甲，用硬纸板做了一副面甲，花 ${M.RENAME[0].days} 天给自己的瘦马取名罗西南特，花 ${M.RENAME[1].days} 天给自己取名“don Quijote de la Mancha”，并选了一个农家姑娘阿尔东莎·洛伦索，作为他的意中人杜尔西内娅·德尔托博索。</p>
      <p>第 2–5 章把他送出门。一家客栈变成城堡，妓女变成贵妇，客栈老板在一场模拟的仪式中册封他为骑士（第 3 章）。他“解救”了男孩安德烈斯，而这孩子在他走后挨了更重的打（第 4 章），他自己则被一位商人的骡夫打了一顿，躺在邻居的驴背上，背诵着民谣被送回家（第 5 章）。</p>
      <p>CED 的术语有 ${term('parodia', 'parody')} 和 ${term('sátira', 'satire')}（模仿骑士文体是为了嘲弄它：“La razón de la sinrazón que a mi razón se hace…”）、${term('intertextualidad', 'intertextuality')}（《高卢的阿马迪斯》，即比较作品，无处不在），以及 ${term('antihéroe', 'anti-hero')}。连叙述者从第一行起就滑头：他不肯记起村庄的名字，而主人公的真名是基哈达、凯萨达或凯哈纳，“que en esto hay alguna diferencia en los autores”。</p>`,
    cam: { target: [ST.books + 0.4, 1.2, 0.4], az: -8, el: 18, dist: 30 }, lit: 'hidalgo', look: {}, scene: 'books',
    fig: "书进去，骑士出来",
  },
  {
    kicker: "1.D", title: "《堂吉诃德》I.8：风车", sub: "一片平原，两种看法",
    body: `
      <p class="lede">西班牙文学里最著名的一幕，是一场关于眼前到底有什么的争论。</p>
      ${prose(["— Mire vuestra merced —respondió Sancho— que aquellos que allí se parecen no son gigantes, sino molinos de viento, y lo que en ellos parecen brazos son las aspas, que, volteadas del viento, hacen andar la piedra del molino.",
        "— Bien parece —respondió don Quijote— que no estás cursado en esto de las aventuras: ellos son gigantes; y si tienes miedo, quítate de ahí, y ponte en oración en el espacio que yo voy a entrar con ellos en fiera y desigual batalla."],
        "Cervantes, <i>Don Quijote</i>, primera parte, capítulo 8")}
      <p>堂吉诃德看到的是 ${M.MILLS.seen} 个“desaforados gigantes”，手臂“de casi dos leguas”；他新收的侍从桑丘看到的是风车。对话把两种 ${term('perspectivas', "视角")} 并排放在一起，叙述者让读者两者都看见：风转动了一片风帆，长矛折断，骑士“muy maltrecho por el campo”地滚落在田野上。</p>
      <p>注意摔倒之后发生的事。堂吉诃德没有放弃他的幻象；他把证据解释过去。偷走了他藏书的魔法师弗雷斯通，“ha vuelto estos gigantes en molinos por quitarme la gloria de su vencimiento”。现实必须弯曲，去适应他脑子里的书。这就是这部小说的大主题，${term("la construcción de la realidad", "现实的建构")}，也是 <i>Don Quijote</i> 属于巴洛克的原因：表象与现实，${term('engaño', 'deception')} 与 ${term('desengaño', 'disillusion')}。</p>
      <p>桑丘是 ${term('contrapunto', 'counterpoint')}：务实、饥饿，是个满口谚语的农民。在整部小说中，两人稍稍互换了位置（批评家所说的“quijotización de Sancho”和“sanchificación de don Quijote”），但在这里，对比是干净利落的，喜剧效果就靠它。</p>
      ${essay("El episodio de los molinos opone dos perspectivas, la del caballero que impone sus libros a la realidad y la del escudero que la ve como es, y deja que el lector juzgue entre ellas.")}`,
    cam: { target: [ST.molinos + 1, 1.8, 0], az: -6, el: 16, dist: 64 }, lit: 'molinosgigantes', look: {}, scene: 'molinos',
    fig: "风车还是巨人",
  },
  {
    kicker: "1.E", title: "《堂吉诃德》I.9：西德·哈梅特·贝嫩赫利", sub: "元小说：是谁在讲这个故事？",
    body: `
      <p class="lede">第 8 章在半空中戛然而止：堂吉诃德和一名比斯开侍从，刀剑高举，叙述者停了下来，因为他的材料用完了。第 9 章讲述其余部分是怎么找到的。</p>
      ${prose(["Estando yo un día en el Alcaná de Toledo, llegó un muchacho a vender unos cartapacios y papeles viejos a un sedero; y, como yo soy aficionado a leer, aunque sean los papeles rotos de las calles, llevado desta mi natural inclinación, tomé un cartapacio de los que el muchacho vendía, y vile con caracteres que conocí ser arábigos."],
        "Cervantes, <i>Don Quijote</i>, primera parte, capítulo 9")}
      <p>一位“第二作者”花“${M.PRICE.paper}”买下这些纸稿（他承认其实值“${M.PRICE.worth}”），找来一位 ${term('morisco', "被迫皈依基督教的摩尔人")} 来翻译，酬劳是“${M.PRICE.fee}”，并得知它的标题：<i>Historia de don Quijote de la Mancha, escrita por Cide Hamete Benengeli, historiador arábigo</i>。从这里开始，这部小说据说是一位阿拉伯历史学家编年史的译本，而叙述者提醒说阿拉伯人“muy propios … ser mentirosos”。</p>
      <p>数一数图中的框架：读者；第二作者；译者；西德·哈梅特；然后才是故事。这就是 ${term('metaficción', 'metafiction')}：让你看到它是怎样做出来的，从而提醒你它是做出来的小说。每个框架都可能是一个 ${term("narrador no fidedigno", "不可靠的叙述者")}，而对骑士传奇的玩笑（它们声称自己是找到的手稿），变成了一个关于谁值得信赖来讲真话的真实问题。</p>
      <p>文化背景同样重要。1605 年的托莱多，阿拉伯文纸稿被当作废纸出售，摩里斯科人译者也是平常之事；摩里斯科人在 1609–1614 年被逐出西班牙。塞万提斯让西班牙这部伟大之书的作者成为一个摩尔人，这个选择批评家们至今仍在争论（${term("las sociedades en contacto", "接触中的社会")}）。</p>`,
    cam: { target: [ST.marcos - 1.6, 1.4, 2.6], az: -18, el: 26, dist: 36 }, lit: 'marcos', look: {}, scene: 'marcos',
    fig: "框架里的框架",
  },
  {
    kicker: "1.B", title: "《堂吉诃德》II.74：善人阿隆索·吉哈诺", sub: "疯子在清醒中死去",
    body: `
      <p class="lede">第二部的最后一章（${M.QUIJOTE.part2}）把骑士送回家去死，并把他的名字还给了他。</p>
      ${prose(["— Señores —dijo don Quijote—, vámonos poco a poco, pues ya en los nidos de antaño no hay pájaros hogaño: yo fui loco, y ya soy cuerdo; fui don Quijote de la Mancha, y soy agora, como he dicho, Alonso Quijano el Bueno."],
        "Cervantes, <i>Don Quijote</i>, segunda parte, capítulo 74")}
      <p>一场高烧之后，他醒来时“libre y claro”，并诅咒骑士小说；他唯一的遗憾是“que este desengaño ha llegado tan tarde”。他的朋友们以为这是一种新的疯病。打败了他、把他带回家的桑松·卡拉斯科，恳求他去当牧羊人；桑丘恳求他起床，继续去冒险。他立下遗嘱，做了忏悔，“tan sosegadamente y tan cristiano”地死去。</p>
      <p>这是整个世纪的 ${term('desengaño', 'disillusion')} 集中在一个人物身上，而塞万提斯拒绝把它写成单纯的幸福。清醒让他丢了性命，也丢了他的故事，而桑松的墓志铭赞美疯狂：他做到了“morir cuerdo y vivir loco”。这个结局还回应了一个对手：1614 年，一位自称阿维亚内达的作家出版了一部伪造的第二部，所以神父让公证人证明他的死亡，以免别的作者“resucitar”堂吉诃德。西德·哈梅特挂起他的笔：“Para mí sola nació don Quijote, y yo para él; él supo obrar y yo escribir”。</p>
      <p>CED 的主题：${term("la dualidad del ser", "存在的二重性")}（堂吉诃德和阿隆索·吉哈诺）、${term("la imagen pública y la imagen privada", "公共形象与私人形象")}，以及 ${term("el ser y la creación literaria", "存在与文学创作")}：这个人物之所以存在，是因为他被写了出来，而他的作者宣称他属于自己。</p>
      ${essay("Al recuperar su nombre, Alonso Quijano encarna el desengaño barroco, pero Cervantes deja abierta la pregunta de si es más feliz el cuerdo que muere o el loco que vivió.")}`,
    cam: { target: [ST.muerte + 0.6, 2.2, 0], az: -6, el: 14, dist: 34 }, lit: 'identidad', look: {}, scene: 'muerte',
    fig: "堂吉诃德变回阿隆索·吉哈诺",
  },
  {
    kicker: "2.E", title: "El burlador de Sevilla", sub: "唐璜、荣誉，以及一位石头客人",
    body: `
      <p class="lede">蒂尔索·德·莫利纳（修士加夫列尔·特列斯）给了欧洲唐璜这个人物。这部戏于 ${M.BURLADOR.printed} 年刊印；它的作者归属至今仍有争议，但 CED 和考试都认定是蒂尔索。</p>
      ${poem(["Sevilla a voces me llama", "el burlador, y el mayor", "gusto que en mí puede haber", "es burlar una mujer", "y dejarla sin honor."], "蒂尔索·德·莫利纳，<i>El burlador de Sevilla y convidado de piedra</i>，第二幕（唐璜）")}
      <p>这是一部 ${term('comedia', "黄金世纪的戏剧")}，共三幕 ${term('jornadas', 'acts')}，诗体随场景变化（${term('polimetría', "多种格律")}：${term('redondillas', "八音节四行诗")}、${term('romance', "民谣格律")}）。它以 ${term("从事情中间开始", "在行动的中途")} 开场，地点是那不勒斯一座黑暗的宫殿，唐璜刚刚冒充公爵夫人伊莎贝拉的未婚夫欺骗了她。接着是塔拉戈纳海滩上的蒂斯贝亚、塞维利亚的安娜·德乌略亚（他杀死了她的父亲，骑士团长唐贡萨洛），以及在多斯埃尔马纳斯新婚之夜的阿明塔。每一次 ${term('burla', "以欺骗为手段的戏弄、引诱")} 都是一个婚姻的许诺或一个盗用的身份。</p>
      <p>每一次警告得到的都是同一个回答，即这部戏的 ${term('estribillo', 'refrain')}：“¿Tan largo me lo fiáis?”，“你们给我这么长的赊账期”，意思是死亡和审判还很遥远；他以后可以悔改。他的仆人卡塔利农是 ${term('gracioso', "丑角仆人")}，用 ${term('apartes', 'asides')} 警告他。结局回应了这个叠句。唐璜嘲弄唐贡萨洛墓上的雕像，并邀请它赴晚宴；它来了，又回请了他。在小教堂里，歌者把叠句转过来对着他（“no es justo que diga nadie / qué largo me lo fiáis / siendo tan breve el cobrarse”），雕像握住他的手，他焚烧起来，他请求神父忏悔的请求被拒绝：“Ésta es justicia de Dios, / quien tal hace, que tal pague”。</p>
      <p>背景是反宗教改革时期的西班牙：荣誉、社会等级，以及悔改不能无限期拖延的教义。CED 的主题是 ${term("la construcción del género", 'gender')}、${term("el machismo", 'machismo')} 和 ${term("el carpe diem y el memento mori", "及时行乐与记住死亡")}；它的术语包括 ${term("falla trágica", "悲剧性缺陷")}、${term('acotaciones', "舞台提示")}、${term('monólogo', 'monologue')}、${term('humor', 'humour')} 和 ${term('ironía', 'irony')}。</p>`,
    cam: { target: [ST.burlador, 2.2, 0.6], az: 0, el: 16, dist: 44 }, lit: 'donjuan', look: {}, scene: 'burlador',
    fig: "四次 burlas，然后是石客人",
  },
  {
    kicker: "5.B", title: "考试中：单篇文本的分析", sub: "时期、背景、手法，以及把它们连在一起的论点",
    body: `
      <p class="lede">第 3 题给你一段必读作品的节选和 ${M.EXAM.q3min} 分钟。它占考试的 ${M.EXAM.q3pct}%：${M.EXAM.q3pts} 分，内容占一半，语言占一半，而且用西班牙语写。</p>
      <p>题目的格式是固定的：<i>analiza cómo el texto representa las características de</i> [某个时期、运动或体裁] <i>y el contexto</i> [histórico, social o cultural] <i>de</i> [某个地点和时间]。<i>En tu ensayo, incluye una discusión de los recursos literarios del texto que apoyan tu análisis.</i> 每次都是三件事：一个特征、一个背景，以及承载它们的手法。图中从克维多十四行诗的文本里分别收集这三者，并把它们汇在一个论点之下。</p>
      <p>对一篇巴洛克文本来说，特征是 ${term('desengaño', 'disillusion')}、${term("memento mori", "记住你终将死去")}、表象与现实的对比，以及 ${term('conceptismo', 'conceptism')} 的机智或 ${term('culteranismo', 'cultism')} 的雕饰。背景是西班牙的 17 世纪：一个衰落的帝国、反宗教改革、一套荣誉准则。手法是你能引用的那些：${term('enumeración', 'enumeration')}、${term('metáfora', 'metaphor')}、${term('hipérbaton', 'hyperbaton')}、${term('antítesis', 'antithesis')}、${term('gradación', 'climax')}。</p>
      <p>内容的最高分（5 分）要求你<i>解释</i>文本如何体现时期和背景两者，有精选的证据和一个论点；4 分是两者都讨论了但其中一个较弱；3 分大多是描述。情节概述得分很少。只点出手法而不解释，也得分不多。</p>
      ${essay("En el Salmo XVII, Quevedo expresa el desengaño barroco de una España en decadencia: la enumeración de ruinas, de los muros de la patria a la espada del yo poético, convierte cada objeto en “recuerdo de la muerte”.")}`,
    cam: { target: [ST.ensayo - 2.6, 2.0, 0], az: 0, el: 12, dist: 52 }, lit: 'tesis', look: {}, scene: 'ensayo',
    fig: "特征、背景、手法：一个论点",
  },
];

const turnOf = (s, key, n) => Math.min(Math.floor(n), M.STATIONS.length);
export const PLATES = {
  spain: { text: "哈布斯堡治下的西班牙：马德里的宫廷、塞维利亚的港口、一个跨四大洲的帝国。", facts: () => [['court', "马德里"], ["印度群岛的港口", "Sevilla"]] },
  nueva: { text: "新西班牙总督辖区，由墨西哥城治理，胡安娜修女在那里写作。", facts: () => [['capital', "Ciudad de México"]] },
  flota: { text: "印度群岛船队：从塞维利亚到韦拉克鲁斯，白银运回国内。这条航线只是示意。", facts: () => [['from', "Sevilla"], ['to', "韦拉克鲁斯"]] },
  places: { text: "本单元的作品在哪里写成、以哪里为背景。", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  century: { text: "本单元的作品在这个世纪的时间线上。", facts: () => M.WORKS.map(w => [`${w.y}`, `${w.who}, ${w.what}`]) },
  garcilaso: { text: "加西拉索的《十四行诗 XXIII》，文艺复兴的 carpe diem：蓝色标出命令，“coged … el dulce fruto”。", facts: () => [['rhyme', M.RHYME.garcilaso], ['ends', "自然的循环"]] },
  gongorasonnet: { text: "贡戈拉的《十四行诗 CLXVI》，巴洛克的回答：红色标出“goza”和最后一行。", facts: () => [['rhyme', M.RHYME.gongora], ['ends', "“en nada”"]] },
  rimas: { text: "四行诗节的韵脚，两首都是 ABBA ABBA：rima consonante，重音之后的每个音都重复。", facts: () => [["贡戈拉 A", "cabello · llano · … · bello"], ['meter', 'endecasílabo']] },
  endings: { text: "一幅图里的差别：加西拉索的雪会融化；贡戈拉的美先增长，然后归于乌有。", facts: () => [["Garcilaso", "变化是自然的习惯"], ["Góngora", "tierra, humo, polvo, sombra, nada"]] },
  dama: { text: "这位女士的四种美貌，各在一行四行诗节里赢得自己的比赛。", facts: () => M.PAIRS.map(p => [p.her, `beats ${p.thing}`]) },
  tesoros: { text: "她胜过的四件珍宝，彼特拉克式肖像的惯用隐喻。", facts: () => [["第 11 行", "“oro, lilio, clavel, cristal luciente”"]] },
  gradacion: { text: "最后一行的 gradación：每个词都比前一个更不实在。", facts: s => { const k = Math.min(Math.floor(M.gongoraU(M.U(s, 'gongora')).fall), M.NADA.length); return [['now', k ? `en ${M.NADA[k - 1]}` : "她的美，完整的"]]; } },
  endecasilabo: { text: "数最后一行：词与词之间的元音连读之后是十一个音节（sinalefa），重音落在偶数音节上。", facts: () => [['syllables', `${M.LAST_SYL.length}`], ['stresses', M.LAST_STRESS.join(', ')]] },
  salmo: { text: "这首十四行诗；说话人到达每一站时，红色标出那一站所在的诗行。", facts: () => [['written', `${yr("Quevedo")}`], ['printed', `${M.QUEVEDO_PRINTED}`]] },
  muros: { text: "祖国的城墙：“si un tiempo fuertes, ya desmoronados”。读者从中听出西班牙的衰落。", facts: () => [['station', "4 处中的第 1 处"]] },
  campo: { text: "田野：太阳饮干了解冻的溪流，山的阴影偷走了光。", facts: () => [['station', "4 处中的第 2 处"]] },
  casa: { text: "废墟中的房子，以及随主人一起弯下去的手杖。", facts: () => [['station', "4 处中的第 3 处"]] },
  espada: { text: "剑，“vencida de la edad”：连士兵的武器也敌不过岁月。", facts: () => [['station', "4 / 4"]] },
  speaker: { text: "诗人的声音由内收拢，从祖国走向他自己的身体。", facts: s => [['reached', `${turnOf(s, 'quevedo', M.quevedoU(M.U(s, 'quevedo')).walk)} of ${M.STATIONS.length}`]] },
  muerte: { text: "每一站合起来的意思：“recuerdo de la muerte”，即死亡的提醒（memento mori）。", facts: () => M.STATIONS.map(st => [st.where, st.sign]) },
  octosilabo: { text: "第 1 行的音节数：7 个音节（“que a”因合音 sinalefa 连读），再加 1，因为它以重读音节结尾（verso agudo，尖音诗行）。", facts: () => [['count', '7 + 1 = 8'], ['stresses', M.LINE1_STRESS.join(', ')]] },
  balanza: { text: "双重标准如同一架天平：无论她怎么做，天平都向不利于她的一边倾斜，直到胡安娜修女的诘问扭转了局面。", facts: () => [['refuses', "“es ingrata”"], ['accepts', "“es liviana”"]] },
  hombres: { text: "“hombres necios”，用 vosotros 称呼：他们正是自己所指责之事的起因。", facts: () => [["他们的过错", "“sois la ocasión”"]] },
  mujer: { text: "他们评判的那个女人：“Opinión, ninguna gana”。", facts: () => [['retruécano', "“la que peca por la paga / o el que paga por pecar”"]] },
  estudio: { text: "拉曼查一个无名村庄里那位 hidalgo（小贵族）的家。", facts: () => [['ama', `past ${M.QUIJOTE.ama}`], ['sobrina', `under ${M.QUIJOTE.sobrina}`]] },
  libros: { text: "他卖掉田地去买的骑士小说；红色的几本代表《阿马迪斯》和 Feliciano de Silva 的作品。", facts: () => [['effect', "“vino a perder el juicio”"]] },
  hidalgo: { text: "Alonso Quijano（或 Quijada、Quesada、Quejana），他给自己改名为 don Quijote de la Mancha（拉曼查的堂吉诃德）。", facts: s => [['now', M.booksU(M.U(s, 'books')).mad > 0.5 ? "don Quijote" : "正在读书的 hidalgo"]] },
  armas: { text: "曾祖父的盔甲、一个硬纸板做的面甲、一支长矛，还有他取名为 Rocinante 的瘦马。", facts: () => M.RENAME.map(r => [r.to, `取名用了 ${r.days} 天`]) },
  llanura: { text: "堂吉诃德和桑丘遇见风车的那片平原。", facts: () => [['seen', M.MILLS.seen]] },
  molinosgigantes: { text: "同一排磨坊，两种看法：骑士看见巨人，侍从看见风车。", facts: () => [["don Quijote", "“desaforados gigantes”"], ["Sancho", "“molinos de viento”"]] },
  caballero: { text: "堂吉诃德冲向第一座风车；风车的翼板折断了他的长矛，把他掀翻在地。", facts: s => [['now', M.molinosU(M.U(s, 'molinos')).fall > 0.5 ? "在地上" : 'charging']] },
  sancho: { text: "桑丘·潘萨骑在驴上：他看到的就是眼前真实的东西。", facts: () => [['says', "“no eran sino molinos de viento”"]] },
  marcos: { text: "横在你和故事之间的层层框架：第二作者、译者、Cide Hamete，然后才是故事本身。", facts: s => [['open', `${Math.min(Math.floor(M.marcosU(M.U(s, 'marcos')).open), M.FRAMES.length - 1)} of ${M.FRAMES.length - 1}`]] },
  lector: { text: "读者站在所有框架之外，被请来评判这一切。", facts: () => [['prologue', "“desocupado lector”"]] },
  personajes: { text: "堂吉诃德和比斯开人，自第 8 章结尾起，两人的剑一直举着。", facts: () => [['resumed', "第 9 章"]] },
  lecho: { text: "第二部第 74 章中的临终床榻。", facts: () => [['died', "“muerto naturalmente”"]] },
  identidad: { text: "骑士隐去，常人归来：“yo fui loco, y ya soy cuerdo”。", facts: s => [['now', M.muerteU(M.U(s, 'muerte')).fade > 0.5 ? "Alonso Quijano el Bueno" : "don Quijote"]] },
  dolientes: { text: "外甥女、女管家、桑丘、神父、Sansón Carrasco 和理发师。", facts: () => [['epitaph', "“morir cuerdo y vivir loco”"]] },
  pluma: { text: "Cide Hamete 把笔挂起，免得假冒的历史学家把它取下来。", facts: () => [['against', "Avellaneda 的伪作第二部（1614）"]] },
  escenario: { text: `一部分为 ${M.BURLADOR.acts} 个 jornada（幕）的 comedia，于 ${M.BURLADOR.printed} 年印行。`, facts: () => [['verse', 'polimetría']] },
  victimas: { text: "唐璜欺骗的四位女子，按剧中出场顺序排列。", facts: () => M.BURLAS.map(b => [b.where, b.whom]) },
  donjuan: { text: "Don Juan Tenorio：把欺骗当作乐趣，悔改总是一拖再拖。", facts: () => [['refrain', "“¡qué largo me lo fiáis!”"]] },
  convidado: { text: "don Gonzalo de Ulloa 的雕像，即那位石客，他带来神的审判。", facts: () => [['verdict', "“quien tal hace, que tal pague”"]] },
  mesa: { text: "小教堂里的晚宴，人们在那里唱起针对他的叠句。", facts: () => [['song', "“siendo tan breve el cobrarse”"]] },
  texto: { text: "论文所分析的文本；红色标出被引作证据的诗行。", facts: () => [['lines', '2, 11, 14']] },
  rasgo: { text: "这一时期、流派或体裁的一个特征。", facts: () => [['here', M.ESSAY[0].ex]] },
  contexto: { text: "题目点明的历史、社会或文化背景。", facts: () => [['here', M.ESSAY[1].ex]] },
  recurso: { text: "承载该特征与背景的文学手法。", facts: () => [['here', M.ESSAY[2].ex]] },
  tesis: { text: "把这三者联结起来的论点，这正是满分所要求的。", facts: () => [['scored', `${M.EXAM.q3pts} 分：内容 5 分，语言 5 分`]] },
};
