// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every number comes from model.js. Every passage is public domain, copied from the archive named in the comment
// beside it (model.js for the poems); "Las medias rojas" from Por esos mundos (1914) as reprinted in the Antología abierta
// de literatura hispana (LibreTexts): https://human.libretexts.org/Bookshelves/Languages/Spanish/Spanish_Literature_Bookshelf/
// Antologia_Abierta_de_Literatura_Hispana_(Ward)/13%3A_EMILIA_PARDO_BAZAN_(1851-1921_Espana)/13.2%3A_Las_medias_rojas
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
const stanzas = (ls, n) => ls.flatMap((l, i) => i && i % n === 0 ? ['', l] : [l]);
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));
const [ROM, REAL, NAT] = M.PERIODS;

export const PAGES = [
  {
    kicker: "第 4 章", title: "La literatura romántica, realista y naturalista", sub: "风暴、燕子和红袜子",
    body: `
      <p class="lede">The nineteenth century in Spanish literature runs from the Romantic cry of a poet facing a hurricane to the cool, almost clinical look of a novelist at a peasant kitchen. This unit of the course has three required works, one for each stage.</p>
      <p><b>Romanticismo</b> (Romanticism, roughly ${ROM.a}–${ROM.b}, a little earlier in the Americas than in Spain) puts the poet’s own feeling at the centre: the self, freedom, wild nature, the sublime. ${W.heredia.who} (born ${W.heredia.born}, died ${W.heredia.died}) dated ${W.heredia.what} September ${W.heredia.year}; he is often called the first Romantic poet of the Americas.</p>
      <p>${W.becquer.who} (born ${W.becquer.born}, died ${W.becquer.died}) writes later, as Romanticism fades: his <i>Rimas</i> were first printed in ${W.becquer.year}, the year after his death. They are short, intimate and musical, and they look ahead to modern poetry. Critics often call him <i>posromántico</i> (post-Romantic).</p>
      <p><b>Realismo</b> (Realism, roughly ${REAL.a}–${REAL.b}) and <b>Naturalismo</b> (Naturalism, roughly ${NAT.a}–${NAT.b}) turn from the self to society: ordinary people, observed in detail, and, in Naturalism, shaped by heredity and environment. ${W.pardo.who} (born ${W.pardo.born}, died ${W.pardo.died}) brought the debate on Naturalism to Spain with <i>La cuestión palpitante</i> (${M.CUESTION}); ${W.pardo.what} appeared in ${W.pardo.year}.</p>
      <p>The dates of movements are approximate and they overlap: a writer can be Romantic in one poem and realist in another. On the exam you are asked to <i>relacionar el texto con su período o movimiento</i>, so learn the features of each, not just the years.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 50, dist: 78 }, lit: 'works', look: {}, scene: 'map',
    fig: "一个世纪的西班牙文学",
  },
  {
    kicker: "2.C", title: "浪漫主义与崇高", sub: "自我、自由，以及映照灵魂的自然",
    body: `
      <p class="lede">浪漫主义的写作始于一个感受强烈、说出“yo”的人。自然不再是平静有序的背景；它野性、辽阔、充满意义，并回应说话人的情感。</p>
      <p>在浪漫主义文本中要认出的特征：</p>
      <ul>
        <li><b>El yo</b>：第一人称的诗中声音（<i>voz poética</i>），其情感就是主题。</li>
        <li><b>La naturaleza</b>：风暴、大海、废墟、黑夜。自然常被拟人化（<i>prosopopeya</i>），映照说话人的内心状态。</li>
        <li><b>Lo sublime</b>（崇高）：美与恐惧相混，一种强大到同时压倒并抬升观者的力量。</li>
        <li><b>La libertad</b>：摆脱规则、社会和形式的自由；反叛者、亡命之徒、流亡者。</li>
        <li><b>Exclamaciones</b>（感叹）和反问：情感冲破句法。</li>
      </ul>
      <p>图中展示埃雷迪亚这首诗中的模式。蓝色的人影是诗中的声音。风暴袭来，遮暗太阳，淹没大地，而说话人没有躲藏：他向它升起。课程把一幅画与这首诗配对，也是同样的思想，即卡斯帕·大卫·弗里德里希的<i>El caminante sobre el mar de nubes</i>（约1818年），一个孤独的人站在云海之上的山峰上。</p>
      <p>在考试中，浪漫主义文本常与较晚的文本并置。问一问：说话人的感情是主题（浪漫主义），还是从外部观察世界（现实主义）？</p>`,
    cam: { target: [ST.storm, 3.6, 0], az: -6, el: 10, dist: 52 }, lit: 'poeta', look: {}, scene: 'storm',
    fig: "风暴前的自我",
  },
  {
    kicker: "1.C", title: "Heredia, “En una tempestad”", sub: "呼语、拟人，以及一个升起的声音",
    body: `
      <p class="lede">这首诗追随一场热带飓风，从第一口气息到全面肆虐，说话人的感情随之增长，从敬畏到狂喜，再到崇拜的泪水。</p>
      ${poem(M.TEMPESTAD_1, "何塞·马里亚·埃雷迪亚，“En una tempestad”（1822），第一节")}
      <p>诗以一个<b><i>apóstrofe</i></b>（呼语）开篇：说话人直接对飓风说话，“Huracán, huracán”，就像对一个听得见的人。通篇的<b><i>prosopopeya</i></b>（拟人）把风暴变成一个存在：一个“Gigante de los aires”，披着“manto aterrador y majestoso”，手臂伸向“de monte a monte”。太阳也在颤抖，并“vela en triste vapor su faz gloriosa”。</p>
      <p>风暴也是上帝的战车：“En las nubes retumba despeñado / El carro del Señor”。“llama la tempestad con sus bramidos”的公牛和“tiemblan y se esconden”的鸟，表现出对它的两种回应：挑战和恐惧。说话人两者都没有选。在最后一节，他忘掉了“mundo vil y miserable”，被抬升起来：</p>
      ${poem(M.TEMPESTAD_8, "何塞·马里亚·埃雷迪亚，“En una tempestad”（1822），最后一节")}
      <p>形式与内容相合。这首诗是一首<i>silva</i>，七音节和十一音节的诗行（<i>heptasílabos</i>和<i>endecasílabos</i>）自由混用，组成长短不一的诗段，课程称之为<i>poema no estrófico</i>（非分节诗）。诗行像阵风一样变长又断开。<b><i>Exclamaciones</i></b>和提问（“¿Al toro no miráis?”，“¿No le veis?”）把读者拉进场景。</p>
      <p>课程把这首诗列在<i>la naturaleza y el ambiente</i>、<i>el individuo en su entorno</i>和<i>el tiempo y el espacio</i>这几个主题之下。2025年考试的文本比较论述题，把它的一个片段与鲁文·达里奥的“Lo fatal”并置，主题是内省。</p>
      ${essay("Heredia convierte el huracán en un “Gigante de los aires” para que el yo poético, al enfrentarse a él, descubra en la naturaleza desatada la presencia de Dios y su propia grandeza.")}`,
    cam: { target: [ST.storm + 1, 4.2, 0], az: 8, el: 8, dist: 42 }, lit: 'huracan', look: {}, scene: 'storm',
    fig: "飓风与诗人",
  },
  {
    kicker: "1.C", title: "Bécquer, Rima LIII", sub: "排比、首语重复和pie quebrado",
    body: `
      <p class="lede">一位恋人对离开他的女人说话。他说，其他一切都会回来：燕子、忍冬，甚至情话。而他们共有的，不会回来。</p>
      ${poem(stanzas(M.RIMA, 4), "古斯塔沃·阿道弗·贝克尔，Rima LIII，<i>Rimas</i>（1871）")}
      ${listen([['A', M.RIMA.join('\n')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>结构是三对的<b><i>paralelismo</i></b>（排比），图中把它们连了起来。第1、3、5节以同一个词“Volverán”开头（<b><i>anáfora</i></b>，首语重复），许诺自然与爱会回来。第2、4、6节以“Pero aquellas…”开头，以“¡no volverán!”收尾：那些“aprendieron nuestros nombres”的特定的燕子，那“como lágrimas del día”的露珠。最后一对从自然转向人：也许有人会再爱她，但“¡Así no te querrán!”</p>
      <p>格律是<b><i>pie quebrado</i></b>（“断足”）：三个长行，然后一个短行。每节的前三行是<i>endecasílabos</i>（${M.METER.long}音节）；第四行是<i>heptasílabo</i>（${M.METER.short}）。数“Jugando llamarán”：${M.SHORT_SYL.join('-')}写出来是${M.SHORT_SYL.length}个音节，而以重读音节收尾的诗行（<i>aguda</i>，“llamarán”）要多算一个，即${M.METER.short}个。短行像一声叹息落下。偶数行共有一个á的<i>asonancia</i>（元音韵）（colgar, llamarán; contemplar, volverán），全都在末尾重读。</p>
      <p>贝克尔还用了<b><i>hipérbaton</i></b>（倒装语序：“De tu jardín las tapias a escalar”）、<b><i>encabalgamiento</i></b>（跨行：“que el vuelo refrenaban / Tu hermosura y mi dicha a contemplar”）和“Esas… ¡no volverán!”中富有戏剧性的停顿。</p>
      ${essay("El paralelismo de la Rima LIII enfrenta lo que vuelve, la naturaleza cíclica, con lo que no vuelve, el amor vivido, y así convierte la primavera en una prueba de la pérdida.")}`,
    cam: { target: [ST.rima, 3.4, 0], az: 0, el: 6, dist: 62 }, lit: 'pairs', look: {}, scene: 'rima',
    fig: "什么会回来，什么不会回来",
  },
  {
    kicker: "2.E", title: "现实主义与自然主义", sub: "被观察的世界，以及塑造一个人一生的力量",
    body: `
      <p class="lede">After mid-century, prose takes over. The realist novelist describes ordinary life in a specific place with exact detail, as if holding up a mirror. The naturalist goes further and treats the character almost as a case study.</p>
      <ul>
        <li><b>Realismo</b>: everyday settings, middle-class and working people, careful description (<i>descripción</i>), believable dialogue, an <i>narrador omnisciente</i> (omniscient narrator) who knows and judges.</li>
        <li><b>Naturalismo</b>: influenced by Émile Zola, it shows people shaped, even trapped, by <i>la herencia</i> (heredity) and <i>el medio</i> (environment): poverty, hard labour, violence, illness. Its descriptions dwell on the harsh and the ugly.</li>
        <li><b>Regionalismo</b>: many Spanish realists set their stories in one region and let its speech in (<i>regionalismos</i>). Pardo Bazán writes about her own Galicia.</li>
      </ul>
      <p>The figure shows the naturalist’s picture of a person: a red figure in a village, pressed on by blue forces, ${M.FORCES.map(f => f.es).join(', ')}. The character still chooses, but within narrow walls.</p>
      <p>Pardo Bazán, a devout Catholic, did not accept Zola’s full determinism; in <i>La cuestión palpitante</i> (${M.CUESTION}) she defended the method of observation while keeping free will. Her stories still show how much the setting decides.</p>
      <p>For the exam (relating a text to its historical and social context): when a passage dwells on poverty, work, money and brutal detail, and its narrator watches from above, think <i>realismo</i> or <i>naturalismo</i>.</p>`,
    cam: { target: [ST.medio, 1.4, 0], az: -10, el: 30, dist: 32 }, lit: 'fuerzas', look: {}, scene: 'medio',
    fig: "一个困在力量之中的人生",
  },
  {
    kicker: "1.B", title: "Pardo Bazán, “Las medias rojas”", sub: "一个象征、一记殴打和一扇关上的门",
    body: `
      <p class="lede">伊尔达拉是一位年轻的加利西亚农家姑娘，打算移民美洲。她的父亲，克洛迪奥叔叔，注意到她穿着红袜子，猜到钱是从哪里来的。</p>
      ${prose(["Sin duda la leña estaba húmeda de tanto llover la semana entera, y ardía mal, soltando una humareda acre; pero el labriego no reparaba: al humo ¡bah!, estaba él bien hecho desde niño. Como Ildara se inclinase para soplar y activar la llama, observó el viejo cosa más insólita: algo de color vivo, que emergía de las remendadas y encharcadas sayas de la moza… Una pierna robusta, aprisionada en una media roja, de algodón…"],
        "埃米莉娅·帕尔多·巴桑，“Las medias rojas”（1914）")}
      <p>袜子是这个故事的<b>象征</b>。红色映在泥土和烟雾之中，代表虚荣、青春、城市和美洲：伊尔达拉渴望的更广阔的生活。它们是用移民中介（<i>el gancho</i>）预付给她的五个比塞塔的“de señal”（定金）买的。注意“aprisionada”这个词：连袜子也囚禁着她的腿。</p>
      <p>父亲打她，怀着一个宁愿看她死也“antes que verla marchar, dejándole a él solo”的男人的狂怒。一记打击使她的视网膜脱落。结局冷静而精确：“Y nunca más el barco la recibió en sus concavidades”，因为“Los que allá vayan, han de ir sanos, válidos, y las mujeres, con sus ojos alumbrando y su dentadura completa…”</p>
      <p>课程大纲在这里起作用的术语：</p>
      <ul>
        <li><b><i>Narrador omnisciente</i></b>：叙述者进入两个人的内心，既有伊尔达拉对一块“donde el oro rueda por las calles”的土地的梦想，也有父亲对被独自留下的恐惧，并且不加评论地报告暴力。</li>
        <li><b><i>Diálogo</i></b>（对话）与<b><i>regionalismos</i></b>：“¿Qué novidá es ésa?”，“la hirmán del abade”，“no se las debo a ninguén”，西班牙语对话中的加利西亚词汇。</li>
        <li><b><i>Ambiente</i></b>和<b><i>atmósfera</i></b>：潮湿的木柴、刺鼻的烟、黑色的锅；火焰“lamedora de la negra panza del pote”中的<b><i>prosopopeya</i></b>。</li>
        <li><b><i>Sinestesia</i></b>（通感）：挨打之后，她看见“miles de puntos brillantes … sobre un negro terciopeloso”，光与触觉相混。</li>
      </ul>
      <p>课程中它的主题是<i>la construcción del género</i>（一个女儿是父亲的劳动力，一个女人的身体是她唯一的资本）和<i>las divisiones socioeconómicas</i>。</p>
      ${essay("En “Las medias rojas”, las medias simbolizan el deseo de Ildara de escapar; el golpe del padre convierte ese símbolo de libertad en la causa de su encierro definitivo.")}`,
    cam: { target: [ST.medias - 1, 1.4, 0], az: 4, el: 14, dist: 38 }, lit: 'ildara', look: {}, scene: 'medias',
    fig: "红袜子",
  },
  {
    kicker: "2.E", title: "加利西亚与开往美洲的船", sub: "故事背后的背景",
    body: `
      <p class="lede">Ildara’s dream was a common one. From the late nineteenth century into the twentieth, hundreds of thousands of Galicians emigrated to the Americas, above all to Cuba and Argentina, through the ports of Vigo and A Coruña.</p>
      <p>Galicia was a land of small rented plots, large families and little industry. Young people left, and the men and women who stayed behind worked the land alone. Agents (<i>ganchos</i>) recruited emigrants and advanced the fare against future wages. In Buenos Aires and Havana, “gallego” came to be used for any Spaniard.</p>
      <p>This is the social context the story assumes. Tío Clodio is a widower “casi imposibilitado de cultivar la tierra que llevaba en arriendo”; his daughter is his labour and his company. Her plan is not a whim but the path “tanto de su parroquia y de las parroquias circunvecinas” had taken. The narrator calls the father’s love for his land “un cariño maquinal, absurdo”: the land holds him as he holds her.</p>
      <p>The figure follows the ships out of Galicia (blue) toward Havana and Buenos Aires. One red figure stays. The emigrants had to be “sanos, válidos”; the father’s blow has made sure his daughter is not.</p>
      <p>On the exam, a question on context asks how a text “refleja” a historical or social reality. Here: rural poverty, emigration, and a patriarchal family in which a daughter cannot leave without her father’s consent until she comes of age (“Cumplida la mayor edad, libre de la autoridad paterna”).</p>`,
    cam: { target: [ST.barco, 0, 1.6], az: 0, el: 55, dist: 74 }, lit: 'rutas', look: {}, scene: 'barco',
    fig: "离开加利西亚",
  },
  {
    kicker: "3.A", title: "写作文本比较", sub: "一篇指定文本，一篇新文本，各自的一个主题和一种手法",
    body: `
      <p class="lede">考试的第4题是文本比较论述题：${M.EXAM.q4Min}分钟，${M.EXAM.q4Points}分（内容和语言，各1–5分），用西班牙语写。一篇文本在指定书单上；另一篇对你是新的。</p>
      <p>假设题目是：<i lang="es">Compara cómo se desarrolla el tema de la relación entre el individuo y la naturaleza en el fragmento de “En una tempestad” de José María Heredia y en el fragmento de “Canción del pirata” de José de Espronceda.</i></p>
      ${poem(M.PIRATA, "何塞·德·埃斯普龙塞达，“Canción del pirata”（1835），叠句")}
      <p>按图中构建的方式，分三步计划：</p>
      <ol>
        <li><b>文本1中的一种手法</b>（红色）：<i>apóstrofe</i>“¡Sublime tempestad!”让风暴成为说话人对其说话并加入其中的存在；他升起，“al trono del Señor”。</li>
        <li><b>文本2中的一种手法</b>（蓝色）：<i>anáfora</i>“Que es mi … / Que es mi …”和海盗所有物的清单（<i>enumeración</i>）：船、自由、力量、风、海。他除了自然和自由，一无所有。</li>
        <li><b>比较</b>：两者都是浪漫主义的：自我在荒野的自然中找到真正的家，与社会相对（埃雷迪亚的“mundo vil”；埃斯普龙塞达的除了“la fuerza y el viento”没有别的法律）。区别：埃雷迪亚的自由是宗教的狂喜；埃斯普龙塞达的自由是对一切法律的反叛。</li>
      </ol>
      <p>拿到内容最高分（5分）靠的是：明确的比较，用两篇文本的相关例子，在每篇中至少分析一种手法，并围绕一个论点组织。依次描述每首诗而不加比较，只能停在3分。</p>
      ${essay("Tanto Heredia como Espronceda presentan a un yo romántico que se libera en la naturaleza salvaje, pero mientras el apóstrofe de Heredia lo eleva hacia Dios, la anáfora de Espronceda lo afirma como rebelde sin más ley que el viento.")}`,
    cam: { target: [ST.compare, 2.4, 0], az: 0, el: 6, dist: 58 }, lit: 'tema', look: {}, scene: 'compare',
    fig: "两篇文本，一个主题",
  },
];

export const PLATES = {
  places: { text: "三位作家生活和写作的地方：加勒比海和墨西哥，安达卢西亚和马德里，加利西亚。", facts: () => M.WORKS.map(w => [w.who, w.place]) },
  periods: { text: "三个运动及其大致年代：它们相互重叠，一位作家可以同属多个运动。", facts: () => M.PERIODS.map(p => [p.name, `约${p.a}—${p.b}`]) },
  works: { text: "本单元的三部指定作品，按首次出版的日期排列。", facts: () => M.WORKS.map(w => [w.what, `${w.year}`]) },
  land: { text: "大地、山丘、对着风暴吼叫的公牛，和躲避风暴的鸟。", facts: () => [["公牛", 'defiance'], ["鸟", 'fear']] },
  sky: { text: "被遮住的太阳：“Luz fúnebre y sombría, / Que no es noche ni día”。", facts: s => [['light', `${Math.round(100 * (1 - 0.8 * M.stormU(M.U(s, 'storm')).dark))}%`]] },
  huracan: { text: "被呼告并被拟人化的飓风：一个有斗篷和手臂的巨人，云中上帝的战车。", facts: () => [['devices', "apóstrofe, prosopopeya"], ['form', `一首${M.STORM_LINES}行的silva`]] },
  poeta: { text: "诗中的声音：不是恐惧而是狂喜，被抬升“al trono del Señor”，一边崇拜一边哭泣。", facts: s => [['now', M.stormU(M.U(s, 'storm')).rise > 0.5 ? 'rising' : 'watching']] },
  rima: { text: "Rima LIII as six quatrains: each “Volverán” stanza answered by a “Pero aquellas” stanza.", facts: () => [['stanzas', `${M.RIMA_SIZES.length}`], ['lines', `${M.RIMA.length}`]] },
  pairs: { text: "排比：回来的（蓝色）和不会回来的（红色），三次。", facts: () => [['1', 'swallows'], ['2', 'honeysuckle'], ['3', "情话"]] },
  meter: { text: "每一节：三个endecasílabo和一个heptasílabo，即pie quebrado。以aguda收尾的诗行要多算一个音节。", facts: () => [["长行", `${M.METER.long}`], ["短行", `${M.SHORT_SYL.length} + 1 = ${M.METER.short}`], ['rhyme', "asonante in á, even lines"]] },
  golondrinas: { text: "燕子每年春天都会回来；“aquellas”，那些知道恋人名字的燕子，却永远不会。", facts: () => [['return', `${M.SWALLOWS}`], ['gone', `${M.GONE}`]] },
  aldea: { text: "照原样被观察的环境：现实主义者的主题。", facts: () => [['method', "观察、细节"]] },
  persona: { text: "自然主义者的人物，由压在他身上的东西塑造。", facts: () => [['free?', "在狭窄的界限之内"]] },
  fuerzas: { text: "自然主义的力量。", facts: () => M.FORCES.map(f => [f.es, f.name]) },
  cocina: { text: "厨房：潮湿的木柴、刺鼻的烟、黑色的锅。环境讲述了贫穷。", facts: () => [['atmósfera', "烟、潮湿、昏暗"]] },
  ildara: { text: "伊尔达拉：年轻、漂亮，为那艘船攒着自己。红袜子泄露了她。", facts: s => [["袜子", `来自${M.PESOS}个比塞塔的“de señal”`], ['now', M.mediasU(M.U(s, 'medias')).hurt > 0.5 ? "一只眼睛失明" : "打算离开"]] },
  clodio: { text: "克洛迪奥叔叔：一个鳏夫，种着租来的地，宁愿让女儿残废，也不愿被独自留下。", facts: () => [["他说", "“¡Cluecas andan las gallinas que no ponen!”"]] },
  barco: { text: "开往美洲的船：只收健康的人。", facts: () => [['condition', "“sanos, válidos”"]] },
  galicia: { text: "加利西亚，西班牙的西北角：租种的小农场和通向美洲的海。", facts: () => M.PORTS.map(q => ['port', q.name]) },
  rutas: { text: "开往古巴和阿根廷的移民船的航线。", facts: () => M.DEST.map(d => ['to', d.name]) },
  emigrantes: { text: "移民（是图示，不是人数）：离开加利西亚各教区的年轻人。", facts: () => [['who', "身体强壮的人"]] },
  quedada: { text: "伊尔达拉留了下来：故事的结局，对照着离开的整整一代人。", facts: () => [['why', "视网膜脱落"]] },
  heredia: { text: "文本1，指定：“En una tempestad”的最后一节。红色：呼语和说话人的升起。", facts: () => [['device', 'apóstrofe'], ["自由是", "与上帝合一"]] },
  espronceda: { text: "文本2，不在书单上：“Canción del pirata”的叠句。蓝色：首语重复。", facts: () => [['device', "anáfora, enumeración"], ["自由是", 'rebellion']] },
  tema: { text: "两篇文本共有的主题，由各自的一种手法构成：比较就是这篇论述。", facts: () => [['score', `内容1–5分 + 语言1–5分 = ${M.EXAM.q4Points}`]] },
};
