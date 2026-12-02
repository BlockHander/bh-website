// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Every quotation is public domain and copied from the edition named
// beside it:
//   Lazarillo de Tormes (Burgos, 1554), Project Gutenberg #320: https://www.gutenberg.org/cache/epub/320/pg320.txt
//     (the Alcalá interpolations, in braces there, are left out)
//   Hernán Cortés, Segunda carta de relación (30 October 1520), in Cartas del famoso conquistador Hernán Cortés, pp. 142–144,
//     es.wikisource: Página:13_Cartas_del_Famoso_Conquistador_Hernán_Cortés.pdf/153–155
//   Garcilaso de la Vega, Soneto XXIII, Poesías (ed. T. Navarro Tomás, 1919), es.wikisource:
//     Página:Poesías_de_Garcilaso_de_la_Vega_(1919).pdf/161
// León-Portilla’s Visión de los vencidos (1959) is under copyright: it is described here, never quoted.
import * as M from './model.js';
import { ST, MAP_AT } from './world.js';
import { listen } from '/zh/js/speech.js';

const prose = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
// a model sentence for an essay, in Spanish as the exam's are written
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const LAZ = "<i>Lazarillo de Tormes</i> (anónimo, 1554)";
export const SONETO = ["En tanto que de rosa y azucena", "se muestra la color en vuestro gesto,", "y que vuestro mirar ardiente, honesto,", "enciende el corazón y lo refrena,", '',
  "y en tanto que el cabello, que en la vena", "del oro se escogió, con vuelo presto,", "por el hermoso cuello blanco, enhiesto,", "el viento mueve, esparce y desordena;", '',
  "coged de vuestra alegre primavera", "el dulce fruto, antes que el tiempo airado", "cubra de nieve la hermosa cumbre.", '',
  "Marchitará la rosa el viento helado,", "todo lo mudará la edad ligera,", "por no hacer mudanza en su costumbre."];
const SONETO_SRC = "Garcilaso de la Vega, Soneto XXIII (escrito antes de 1536; impreso en 1543)";

export const PAGES = [
  {
    kicker: "第 2 章", title: "El siglo XVI", sub: "流浪汉小说、征服与文艺复兴十四行诗",
    body: `
      <p class="lede">1492年，天主教双王攻占格拉纳达，哥伦布抵达加勒比海。此后一个世纪里，西班牙成为横跨大西洋两岸的帝国的中心，它的作家也为此找到了新的形式：第一部流浪汉小说、征服者写给皇帝的书信，以及一首意大利风格的十四行诗。</p>
      <p>图中在地图上描出这个世纪。埃尔南·科尔特斯1519年从古巴出发，在墨西哥湾沿岸建立韦拉克鲁斯，并向内陆进军到墨西卡人的首都特诺奇蒂特兰，该城于1521年8月13日陷落。他注明日期为1520年10月30日的<i>Segunda carta de relación</i>向查理五世描述了这座城市。在西班牙，加尔西拉索·德·拉·维加和胡安·博斯坎在1526年采用了意大利的十一音节诗行；加尔西拉索于1536年去世，他们的诗在1543年合集印行。1554年，一本匿名小书出了三个版本，即<i>La vida de Lazarillo de Tormes</i>；宗教裁判所在1559年把它列入禁书目录。</p>
      <p>本单元有四部指定阅读。每一部都从不同的侧面回答课程的大问题：谁在讲故事，谁被排除在故事之外，以及时间对人做了什么。</p>
      <ul>
        <li><b><i>Lazarillo de Tormes</i></b>（Prólogo; Tratados 1, 2, 3 y 7）：一个穷孩子一位主人接一位主人地讲述自己的一生。主题：<i>las sociedades en contacto</i>，<i>las relaciones interpersonales</i>。</li>
        <li><b>埃尔南·科尔特斯，“Segunda carta de relación”</b>：征服者作为目击者描述特诺奇蒂特兰。主题：<i>las sociedades en contacto</i>，<i>la construcción de la realidad</i>。</li>
        <li><b>米格尔·莱昂-波尔蒂利亚，<i>Visión de los vencidos</i></b>（“Los presagios, según los informantes de Sahagún”和“Se ha perdido el pueblo mexica”）：纳瓦人讲述的征服。</li>
        <li><b>加尔西拉索·德·拉·维加，Soneto XXIII</b>（“En tanto que de rosa y azucena”）：美、青春与时间。主题：<i>el tiempo y el espacio</i>，<i>el carpe diem</i>。</li>
      </ul>
      <p>在考试中，除第十七世纪外，这个单元占用的课时比课程大纲中其他任何单元都多。它的文本出现在${M.EXAM.read}道题的阅读部分、${M.EXAM.listen}道题的听力部分，以及自由回答题中（每道简答题占总分的${M.EXAM.saq}%，每篇论述题占${M.EXAM.essay}%）。</p>`,
    cam: { target: [ST.map, 0, 3], az: 0, el: 52, dist: 120 }, lit: 'route', look: {}, scene: 'map',
    fig: "西班牙、横渡、墨西哥，1492–1577",
  },
  {
    kicker: "1.C", title: "Lazarillo：讲给Vuestra Merced的一生", sub: "流浪汉小说、第一人称叙述者和narratario（受述者）",
    body: `
      <p class="lede"><i>Lazarillo de Tormes</i>是第一部<i>novela picaresca</i>（流浪汉小说）：一个<i>pícaro</i>，即靠机智求生的穷孩子，在从一位主人换到另一位主人的过程中讲述自己的一生。每个<i>tratado</i>（章）是一位新主人，也是关于饥饿和欺骗的一课。</p>
      ${prose(["Suplico a vuestra M. reciba el pobre servicio de mano de quien lo hiciera más rico si su poder y deseo se conformaran. Y pues V.M. escribe se le escriba y relate el caso por muy extenso, parecióme no tomalle por el medio, sino por el principio, porque se tenga entera noticia de mi persona, y también porque consideren los que heredaron nobles estados cuán poco se les debe, pues Fortuna fue con ellos parcial, y cuánto más hicieron los que, siéndoles contraria, con fuerza y maña remando, salieron a buen puerto."], `${LAZ}, Prólogo`)}
      <p>请仔细读它的框架。这本书是一封信。<i>narrador en primera persona</i>（第一人称叙述者）是成年的拉萨罗，如今是托莱多的公告员。他写给一位有权势的读者<i>Vuestra Merced</i>（“阁下”），对方要他解释“el caso”（那件事，那桩事）。Vuestra Merced就是<i>narratario</i>（受述者）：虚构之内听故事的那个人。所以拉萨罗“por el principio”开始讲，从他在托尔梅斯河上出生说起，来解释自己怎么走到今天。</p>
      <p>这个框架让他成为<i>narrador no fidedigno</i>（不可靠的叙述者）。他选择讲什么，也有理由让自己显得体面。他自称是那种在命运与自己作对时，“con fuerza y maña remando, salieron a buen puerto”的人。读者很快会评判他为自己抵达的港口。</p>
      <p>图中展示这条路：七位主人，其中课程大纲要求的四位站在前面（盲人、神父、侍从，以及第七章中的差役和大司铎），终点是成年的拉萨罗在给Vuestra Merced写信。他是一个<i>antihéroe</i>（反英雄）：一个没有高贵、没有门第、没有荣誉的主人公，这在1554年本身就是对一个痴迷<i>honra</i>和<i>limpieza de sangre</i>的社会的一记讽刺。</p>
      ${essay("Al dirigirse a “Vuestra Merced” y prometer contar “el caso” desde el principio, el Lázaro adulto convierte su vida en una defensa, y el lector aprende a desconfiar de quien narra.")}`,
    cam: { target: [ST.frame, 1.2, 0], az: -6, el: 22, dist: 76 }, lit: 'letter', look: {}, scene: 'frame',
    fig: "主人之路，与那封信",
  },
  {
    kicker: "1.E", title: "Tratado 1：盲人", sub: "石牛、酒壶、石柱：欺骗的教育",
    body: `
      <p class="lede">Lázaro’s first master is a blind beggar who teaches him to survive. The first tratado is built as three blows, and the figure plays them in order.</p>
      ${prose(["Salimos de Salamanca, y llegando a la puente, está a la entrada della un animal de piedra, que casi tiene forma de toro, y el ciego mandóme que llegase cerca del animal, y allí puesto, me dijo: “Lázaro, llega el oído a este toro, y oirás gran ruido dentro dél.”",
        "Yo simplemente llegué, creyendo ser ansí; y como sintió que tenía la cabeza par de la piedra, afirmó recio la mano y diome una gran calabazada en el diablo del toro, que más de tres días me duró el dolor de la cornada, y díjome: “Necio, aprende que el mozo del ciego un punto ha de saber más que el diablo”, y rió mucho la burla.",
        "Parecióme que en aquel instante desperté de la simpleza en que como niño dormido estaba."], `${LAZ}, Tratado 1`)}
      <p>The bull is a lesson, and Lázaro says so: he “woke” from childish innocence. The next blow is the blind man’s revenge. Lázaro drinks his wine through a straw, then through a hole in the bottom of the jar stopped with wax; the blind man finds the hole, waits, and smashes “aquel dulce y amargo jarro” into the boy’s face, breaking his teeth. Even the adjectives work twice: the jar was sweet with wine and is bitter with pain. The last blow is Lázaro’s. In Escalona he stands the blind man before a stone post, tells him to jump the stream, and watches him crack his head: “¿Cómo, y olistes la longaniza y no el poste?”</p>
      <p>Ask what the structure does (the function of a literary element). The three blows climb from a lesson received to a lesson returned: the pupil now knows “un punto más que el diablo”. The episodes are funny, as <i>burlas</i> (tricks) in folk tales are, but they show a child in a world where no one helps him and charity has no place.</p>
      ${essay("Las tres burlas del primer tratado forman una educación: la calabazada contra el toro despierta a Lázaro “de la simpleza”, y el poste de Escalona demuestra que el alumno ya supera al maestro.")}`,
    cam: { target: [ST.bull, 1.6, 0], az: -4, el: 16, dist: 50 }, lit: 'ciego', look: {}, scene: 'bull',
    fig: "三记重击：牛、壶、柱",
  },
  {
    kicker: "2.B", title: "Tratados 2 和 3：饥饿与honra", sub: "神父上锁的箱子和侍从的空屋",
    body: `
      <p class="lede">Each new master is worse fed than the last, and each exposes a pillar of sixteenth-century society: the Church, then the lesser nobility.</p>
      <p>The priest of Maqueda locks the offering bread in an old chest, the <i>arcaz</i>, and gives Lázaro one onion every ${M.ONION_DAYS} days. “Escapé del trueno y di en el relámpago,” Lázaro says: out of the thunder, into the lightning. Next to this priest, the blind man was “un Alejandro Magno”, and “toda la laceria del mundo estaba encerrada en éste”. The satire falls on a cleric whose charity stops at his own table.</p>
      ${prose(["¿A quién no engañara aquella buena disposición y razonable capa y sayo y quién pensara que aquel gentil hombre se pasó ayer todo el día sin comer, con aquel mendrugo de pan que su criado Lázaro trujo un día y una noche en el arca de su seno, do no se le podía pegar mucha limpieza, […]? Nadie por cierto lo sospechara. ¡Oh Señor, y cuántos de aquéstos debéis vos tener por el mundo derramados, que padecen por la negra que llaman honra lo que por vos no sufrirían!"], `${LAZ}, Tratado 3`)}
      <p>In Toledo Lázaro serves an <i>escudero</i> (squire), an impoverished nobleman with good clothes, a sword and an empty house. The squire goes ${M.SQUIRE_DAYS} days without a bite, yet stands at his door picking his teeth with a straw, “escarbando los dientes que nada entre sí tenían”, so the street will think he has eaten. The figure lowers the wall of appearances, <i>parecer</i>, to show what is behind it, <i>ser</i>: nothing. And the servant feeds the master with bread he has begged.</p>
      <p>This is the cultural perspective the exam asks about: <i>honra</i>, a person’s standing in others’ eyes, mattered more in this society than food. Lázaro calls it “la negra que llaman honra”, the wretched thing they call honor, and the irony is that he pities the squire. Of all his masters, this one he loves.</p>
      ${essay("El escudero, que se escarba “los dientes que nada entre sí tenían”, encarna una sociedad que prefiere aparentar a comer: la honra es una capa sobre una casa vacía.")}`,
    cam: { target: [ST.hunger - 0.5, 1.6, 0], az: -8, el: 18, dist: 60 }, lit: 'escudero', look: {}, scene: 'hunger',
    fig: "一只上锁的箱子；盖住空屋的一件斗篷",
  },
  {
    kicker: "1.F", title: "Tratado 7：好运的顶点", sub: "el caso，以及结局的反讽",
    body: `
      <p class="lede">In the last tratado Lázaro arrives. He has an <i>oficio real</i>, a royal post: town crier of Toledo, announcing wines for sale and the crimes of the condemned. The archpriest of San Salvador marries him to his own servant, and she keeps going to the archpriest’s house.</p>
      ${prose(["Esto fue el mesmo año que nuestro victorioso Emperador en esta insigne ciudad de Toledo entró y tuvo en ella cortes, y se hicieron grandes regocijos, como vuestra merced habrá oído. Pues en este tiempo estaba en mi prosperidad y en la cumbre de toda buena fortuna."], `${LAZ}, Tratado 7`)}
      <p>This is “el caso” Vuestra Merced asked about: the gossip that Lázaro’s wife is the archpriest’s mistress. Lázaro answers it with a promise to fight anyone who mentions it, and with a declaration that she is “tan buena mujer como vive dentro de las puertas de Toledo”. He has learned from the squire that appearances can be lived on, and from the blind man that the world rewards cunning.</p>
      <p>The exam asks for <i>implied meaning</i>. The two curves in the figure are a picture of the <i>ironía</i> (irony), not a measurement. Red is Lázaro’s fortune as he tells it, rising to “la cumbre de toda buena fortuna”. Blue is his honor as the reader sees it, falling to a husband who keeps the peace by not asking. The more he gains, the more he has sold. And the sentence that names his summit sets it beside the emperor’s triumph in Toledo, so the little man’s “prosperidad” is measured against the empire’s.</p>
      ${essay("La “cumbre de toda buena fortuna” es irónica: Lázaro asciende socialmente sólo al aceptar un matrimonio deshonroso, y así el autor anónimo critica una sociedad donde medrar exige callar.")}`,
    cam: { target: [ST.summit, 3, 0], az: 0, el: 6, dist: 46 }, lit: 'told', look: {}, scene: 'summit',
    fig: "他自述的命运；被评判的荣誉",
  },
  {
    kicker: "2.E", title: "Cortés describes Tenochtitlan", sub: "narrador testigo（目击叙述者）、enumeración（列举）和polisíndeton（连词叠用）",
    body: `
      <p class="lede">Hernán Cortés wrote five long letters to Charles V about the conquest of Mexico. The second, dated 30 October 1520, describes Tenochtitlan (which he spells Temixtitan) as he saw it before the war.</p>
      ${prose(["Esta gran ciudad de Temixtitan está fundada en esta laguna salada, y desde la Tierra-Firme hasta el cuerpo de la dicha ciudad, por cualquiera parte que quisieren entrar á ella, hay dos leguas. Tiene cuatro entradas, todas de calzada hecha á mano, tan ancha como dos lanzas ginetas. Es tan grande la ciudad como Sevilla y Córdoba. […] Tiene otra plaza tan grande como dos veces la ciudad de Salamanca, toda cercada de portales alrededor, donde hay cotidianamente arriba de sesenta mil ánimas comprando y vendiendo; donde hay todos los géneros de mercadurías que en todas las tierras se hallan, así de mantenimientos como de vituallas, joyas de oro y de plata, de plomo, de laton, de cobre, de estaño, de piedras, de huesos, de conchas, de caracoles y de plumas."],
        "Hernán Cortés, “Segunda carta de relación” (1520)")}
      <p>Cortés is a <i>narrador testigo</i> (eyewitness narrator): he insists that his account falls short of what “con nuestros propios ojos” he and his men saw. His <i>narratario</i> is the emperor, and every detail serves a purpose: to show Charles V a prize worth the cost.</p>
      <p>Look at the techniques the CED names. Comparison makes the unknown measurable for a Spanish reader: the city is as large as Seville and Córdoba, the market plaza ${M.CITY.salamancas} times Salamanca, with more than ${M.CITY.souls.toLocaleString('en-US')} people a day. The long list of goods (gold, silver, lead, brass, copper, tin, stones, bones, shells, snails, feathers) is an <i>enumeración</i> (enumeration): abundance in the shape of a sentence. The repeated “de… de… de…” and “y” pile the items up, close to <i>polisíndeton</i> (polysyndeton, many conjunctions). The figure lights the goods one by one as he lists them.</p>
      <p>Then read the context. Admiration and conquest sit in the same paragraph. Cortés praises the causeways and bridges and, in the very next breath, notes that if the bridges were raised his men could be starved, so he builds four brigantines. The marvel he describes is a city he means to take.</p>
      ${essay("La enumeración de mercancías y las comparaciones con Sevilla y Salamanca traducen Tenochtitlan al mundo del emperador: Cortés admira la ciudad mientras justifica su conquista.")}`,
    cam: { target: [ST.lake + 1, 0.5, 1], az: -10, el: 44, dist: 62 }, lit: 'market', look: {}, scene: 'lake',
    fig: "咸水湖中的Temixtitan",
  },
  {
    kicker: "1.D", title: "Visión de los vencidos", sub: "被征服者讲述的征服",
    body: `
      <p class="lede">In 1959 the Mexican historian Miguel León-Portilla published <i>Visión de los vencidos</i>, an anthology of Nahua accounts of the conquest, in Spanish translations (many by Ángel María Garibay). Its sources include the testimony Bernardino de Sahagún gathered from Nahua elders, written in Nahuatl in Book XII of the Florentine Codex (completed about 1577). The book is under copyright, so this page describes it in its own words.</p>
      <p><b>“Los presagios, según los informantes de Sahagún.”</b> Ten years before the Spaniards came, the informants say, eight omens appeared in Tenochtitlan. The figure lights them one by one around the temple: ${M.OMENS.map((o, i) => `(${i + 1}) ${o}`).join('; ')}. No one can read the signs: the bird and the two-headed people are brought to Moctezuma, and they vanish before they can be explained.</p>
      <p>Notice the techniques the CED lists for this text. The omens form a <i>paralelismo</i> (parallelism), each told on the same pattern (“Primer presagio funesto…”), and the repetition builds dread. The signs are <i>símbolos</i> and <i>imágenes</i> whose meaning is <i>ambigua</i> until the end: the reader, who knows what is coming, understands them as the people of the city could not. The narration comes after the fact, so prophecy is also memory.</p>
      <p><b>“Se ha perdido el pueblo mexica.”</b> The second required section turns from omens to aftermath. It gathers Nahua accounts of the siege of 1521 and the <i>icnocuícatl</i>, songs of sorrow composed after the city fell: the dead in the streets and canals, the broken houses, the people driven out and searched for gold. It is an <i>elegía</i> (elegy), a lament for a whole people, in a mournful <i>tono</i> with direct address (<i>apóstrofe</i>) to the lost city and to the listener.</p>
      <p>Set it beside Cortés (perspective). The same city is a marvel and a prize in one account, a home and a grave in the other. The exam often pairs them: who is speaking, to whom, and why, decides what each text sees.</p>
      ${essay("Mientras Cortés escribe para ganar el favor del emperador, los informantes de Sahagún recuerdan la conquista como un final anunciado: los presagios dan forma de destino a la derrota.")}`,
    cam: { target: [ST.omens, 1.4, 0], az: -14, el: 30, dist: 48 }, lit: 'omens', look: {}, scene: 'omens',
    fig: "神庙四周的八个预兆；城市陷落",
  },
  {
    kicker: "1.C", title: "加尔西拉索，《十四行诗 XXIII》", sub: "carpe diem in fourteen endecasílabos",
    body: `
      <p class="lede">加尔西拉索·德·拉·维加，查理五世的军人和廷臣，把意大利的十四行诗带进了西班牙语。Soneto XXIII是一首<i>carpe diem</i>诗：趁时间夺走青春之前享受它。</p>
      ${poem(SONETO, SONETO_SRC)}
      ${listen([['A', SONETO.filter(Boolean).join('\n')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p><b>形式。</b><i>soneto</i>共${M.SONNET.lines}行，分为两个<i>cuarteto</i>（四行诗节）和两个<i>terceto</i>（三行诗节），每行是一个<i>endecasílabo</i>，即十一音节。像图中那样数第1行：en-tan-to-que-de-<b>ro</b>-sa y a-zu-<b>ce</b>-na。“sa y”按<i>sinalefa</i>（连音，跨词的两个元音读成一个音节）算一个音节，重音落在第${M.STRESS[0]}和第${M.STRESS[1]}个音节上。<i>rima consonante</i>（完全韵）的格式是ABBA ABBA CDE DCE：<i>azucena, refrena, vena, desordena</i>；<i>gesto, honesto, presto, enhiesto</i>。</p>
      <p><b>论证。</b>两个四行诗节是一个很长的“en tanto que”从句，即<i>anáfora</i>（首语重复）：当你的脸上显出玫瑰和百合，当风拂动你的金发……直到第9行主要动词才出现，是一个命令式：“coged de vuestra alegre primavera / el dulce fruto”。三行诗节随后转向时间将要做的事：“el tiempo airado”会把“de nieve la hermosa cumbre”覆盖（头上的白发），而“Marchitará la rosa el viento helado”。</p>
      <p><b>意象。</b>文艺复兴美的理想的<i>cromatismo</i>（色彩的运用）：玫瑰与百合（红的脸颊，白的肌肤）、金发、白皙的脖颈，都被冬天的白雪毁掉。<i>metáforas</i>（隐喻）把一生写成一年：春天、果实、雪。最后一行以悖论收束：年龄改变一切，“por no hacer mudanza en su costumbre”，所以唯一不变的就是变化。请留意“el cabello, que en la vena / del oro se escogió”里的<i>hipérbaton</i>（倒装语序）：从金矿脉中挑出的头发。</p>
      ${essay("Garcilaso suspende la oración principal durante ocho versos de “en tanto que”, y así el lector vive la belleza como un presente que el imperativo “coged” y el futuro “marchitará” ya amenazan.")}`,
    cam: { target: [ST.sonnet + 0.6, 2.8, 0], az: 0, el: 8, dist: 48 }, lit: 'rhymes', look: {}, scene: 'sonnet',
    fig: "十四行，五个韵，一朵玫瑰",
  },
  {
    kicker: "4.B", title: "文本与艺术：文艺复兴的理想", sub: "加尔西拉索与波提切利的维纳斯并置，正如第二道简答题所要求的",
    body: `
      <p class="lede">The exam’s second free-response question, the <b>Text and Art Comparison</b> (${M.EXAM.saq}% of the score, about 15 minutes), sets an excerpt from a required work beside a painting, photograph, sculpture or drawing. You compare how both present a theme, then relate the theme to the text’s period, movement, genre or technique.</p>
      <p>The CED pairs Soneto XXIII with Sandro Botticelli’s <i>El nacimiento de Venus</i> (${M.VENUS.year}, ${M.VENUS.medium}, ${M.VENUS.where}). In the painting Venus, born from the sea, stands on a shell; on the left the west wind, Zephyr, blows her ashore while roses fall through the air; on the right a figure of the Season waits with a cloak. Her long golden hair streams in the wind.</p>
      <p>The figure ties the shared features with arcs:</p>
      <ul>${M.SHARED.map(s => `<li>“${s.text}” · ${s.art}</li>`).join('')}</ul>
      <p>Both works build the same Renaissance ideal of beauty from the same parts: pale skin and roses, gold hair moved by wind, youth as spring. That shared ideal is the period connection the task wants (situating a text in its literary and artistic heritage): Italian humanism, Petrarch’s portraits of Laura, and classical myth, which Garcilaso brought to Spain with the sonnet itself. The difference is the comparison: the painting holds beauty still at its birth, while the sonnet sets it inside time and announces its end. A strong answer says both.</p>
      <p>How the short answer is scored (2025 scoring guidelines): content and language each from 1 to 3, for 6 points. A 3 in content compares the theme in both works with relevant evidence from each and relates it clearly to the period, movement, genre or technique. Write it in Spanish, in one well-organized paragraph.</p>
      ${essay("Tanto Botticelli como Garcilaso construyen el ideal renacentista de la belleza con los mismos elementos: la piel de “rosa y azucena”, el cabello dorado movido por el viento y la primavera; pero el cuadro detiene la belleza en su nacimiento, mientras el soneto la entrega al “tiempo airado”.")}`,
    cam: { target: [ST.venus, 2.6, 0], az: 0, el: 8, dist: 52 }, lit: 'painting', look: {}, scene: 'venus',
    fig: "维纳斯与十四行诗，逐一对照",
  },
];

const mapNow = s => { const y = M.mapU(M.U(s, 'map')).year; return M.EVENTS.filter(e => e.y <= y).at(-1); };
export const PLATES = {
  spain: { text: "查理五世治下的西班牙（1516年起为国王，1519年起为皇帝）：派出舰队、阅读书信的王室。", facts: () => [["格拉纳达陷落", '1492'], ["查理五世", "1516年为国王；1519年为皇帝"]] },
  mexico: { text: "墨西卡帝国及其邻邦的土地，1519年至1521年间被征服，被命名为新西班牙。", facts: () => [['capital', "特诺奇蒂特兰"], ['fell', "1521年8月13日"]] },
  route: { text: "从塞维利亚到加勒比海；1519年从古巴到韦拉克鲁斯；深入内陆到特诺奇蒂特兰。", facts: s => [['drawn', `${Math.round(100 * M.mapU(M.U(s, 'map')).sail)}%`]] },
  places: { text: "本章的地点：拉萨罗的萨拉曼卡和托莱多；科尔特斯的韦拉克鲁斯和特诺奇蒂特兰。", facts: () => M.PLACES.map(p => [p.name, `北纬 ${Math.abs(p.lat)}°`]) },
  century: { text: "这个世纪的年份，从格拉纳达到萨阿贡的第十二卷。", facts: s => { const e = mapNow(s); return [['now', e ? `${e.y}: ${e.what}` : '1490']]; } },
  road: { text: "七章，七位主人：流浪汉小说的形态，一段被讲成一连串服侍的人生。", facts: () => M.MASTERS.map(m => [`Tratado ${m.t}`, m.who]) },
  masters: { text: "课程大纲除序言外，要求读第1、2、3和7章。", facts: () => M.REQUIRED.map(t => [`Tratado ${t}`, M.MASTERS[t - 1].who]) },
  lazaro: { text: "拉萨罗，生于托尔梅斯河上；他八岁时，父亲被捕。", facts: s => [["现在与", M.MASTERS[Math.min(Math.floor(M.frameU(M.U(s, 'frame')).walk), 6)].who]] },
  letter: { text: "序言的最后一段：他写作是因为Vuestra Merced问起“el caso”。", facts: () => [['narrador', "第一人称；不可靠"], ['narratario', "Vuestra Merced"]] },
  vm: { text: "Vuestra Merced，narratario：一位有身份的读者，也许是大司铎的朋友，整本书都是写给他的。", facts: () => [["问起", "“el caso”"]] },
  bull: { text: "萨拉曼卡桥上的石牛：盲人的第一课，“un punto más que el diablo”。", facts: () => [["第 1 记", "el ciego → Lázaro"]] },
  jar: { text: "酒壶：先是一根吸管，然后是蜡堵住的一个孔；接着“aquel dulce y amargo jarro”打断了男孩的牙。", facts: () => [["第 2 记", "el ciego → Lázaro"]] },
  post: { text: "埃斯卡洛纳的石柱：拉萨罗让盲人跳过小溪，撞上石柱，然后自己逃走。", facts: () => [["第 3 记", "Lázaro → el ciego"]] },
  ciego: { text: "盲人乞丐：残忍、狡猾，而且拉萨罗承认，是他教会了自己如何活下去。", facts: s => { const b = M.BLOWS[M.bullU(M.U(s, 'bull')).step]; return [['now', `${b.who} → ${b.to}`]]; } },
  lazaro1: { text: "Lázaro as a boy, waking from innocence: “me cumple avivar el ojo y avisar, pues solo soy”.", facts: () => [['learns', 'deceit']] },
  arcaz: { text: "arcaz，马克达的神父把奉献的面包锁在里面；拉萨罗用从补锅匠那里得来的钥匙打开它。", facts: () => [["他的口粮", `每${M.ONION_DAYS}天一个洋葱`]] },
  clerigo: { text: "马克达的神父：“toda la laceria del mundo estaba encerrada en éste”。", facts: () => [["讽刺", "神职人员的贪婪"]] },
  escudero: { text: "侍从：有好衣服、有一把剑，却没有东西吃；仆人去讨饭来养活主人。", facts: () => [["天没有食物", `${M.SQUIRE_DAYS}`], ["为之而活", "“la negra que llaman honra”"]] },
  told: { text: "他自述的命运，上升到“la cumbre de toda buena fortuna”（是图示，不是度量）。", facts: () => [["最高点", "pregonero de Toledo"]] },
  judged: { text: "读者评判的他的荣誉，随着顶点的代价增长而下降。", facts: () => [["el caso", "他的妻子与大司铎"]] },
  lake: { text: "城市所在的咸水湖（特斯科科湖）；南边有一片淡水湖与它相连。", facts: () => [["到岸边", `${M.CITY.leagues} leagues`]] },
  city: { text: "科尔特斯笔下的Temixtitan：“tan grande… como Sevilla y Córdoba”，街道一半是陆地，一半是水。", facts: () => [["与……比较", "Sevilla y Córdoba"]] },
  templo: { text: "城市中心的大神庙。", facts: () => [['gods', "惠齐洛波奇特利和特拉洛克"]] },
  causeways: { text: "“Cuatro entradas, todas de calzada hecha á mano, tan ancha como dos lanzas ginetas.”", facts: () => [['entries', `${M.CITY.entries}`]] },
  market: { text: "大市场广场，一般认为是特拉特洛尔科；科尔特斯用一长串enumeración列出那里的货物。", facts: s => [['size', `${M.CITY.salamancas} × 萨拉曼卡`], ["每天的人数", `> ${M.CITY.souls.toLocaleString('en-US')}`], ["目前已列出", `${Math.min(Math.floor(M.lakeU(M.U(s, 'lake')).goods), M.GOODS.length)} of ${M.GOODS.length}`]] },
  salamanca: { text: "两个萨拉曼卡：科尔特斯给西班牙读者的、衡量广场的尺度。", facts: () => [['why', "把未知变得熟悉"]] },
  canoes: { text: "湖上和运河上的独木舟：“por la cual andan en sus canoas”。", facts: () => [['streets', "一半是陆地，一半是水"]] },
  cortes: { text: "科尔特斯，narrador testigo，写给他的narratario，查理五世。", facts: () => [['letter', "第二封，1520年10月30日"]] },
  temple: { text: "纳瓦讲述者记忆中的特诺奇蒂特兰，以及它在1521年的陷落。", facts: s => [['now', M.omensU(M.U(s, 'omens')).fall > 0.5 ? 'fallen' : 'standing']] },
  omens: { text: "第十二卷第1章的八个预兆，按Visión de los vencidos的呈现（转述，非引用）。", facts: s => { const k = Math.min(Math.floor(M.omensU(M.U(s, 'omens')).lit + 0.5), 8); return [['seen', `${k} / 8`], ['latest', k ? M.OMENS[k - 1] : '…']]; } },
  sonnet: { text: "Soneto XXIII画成十四根条：两个cuarteto，两个terceto。红色是A韵，蓝色是B韵。", facts: () => [['lines', `${M.SONNET.lines}`], ['meter', 'endecasílabo']] },
  rhymes: { text: "把韵逐行连接：ABBA ABBA CDE DCE，全篇为完全韵。", facts: () => [['A', '-ena'], ['B', '-esto'], ["C D E", "-era, -ado, -umbre"]] },
  line1: { text: "数出第1行：十一个音节，“sa y”由sinalefa连读，重音在第6和第10个音节。", facts: s => [['counted', `${Math.min(Math.round(M.sonnetU(M.U(s, 'sonnet')).count), M.SONNET.syl)} of ${M.SONNET.syl}`]] },
  rose: { text: "冷风将使其枯萎的玫瑰，以及将覆盖“la hermosa cumbre”的雪。", facts: () => [['metaphor', "青春如春天；衰老如冬天"]] },
  painting: { text: `波提切利，El nacimiento de Venus（${M.VENUS.year}），描述：站在贝壳上的维纳斯、仄费洛斯的风、飘落的玫瑰。`, facts: () => [['where', M.VENUS.where]] },
  zephyr: { text: "西风神仄费洛斯，以及他撒下的玫瑰：十四行诗与画共有的风与花。", facts: () => [["在十四行诗中", "“el viento mueve, esparce y desordena”"]] },
  sonnet2: { text: "再看Soneto XXIII，三行共有的诗句标红。", facts: () => M.SHARED.map(s => [s.text, s.art]) },
};
