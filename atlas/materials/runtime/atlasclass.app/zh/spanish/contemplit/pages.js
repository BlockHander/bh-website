// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. All of this unit's required works are under copyright, so they are described in
// Atlas's own words, with at most one quoted line each: Ulibarrí's first line (checked against the College Board's copy,
// secure-media.collegeboard.org/apc/micaballomago_8393.pdf) and Montero's red light (as the 2024 AP scoring guidelines
// quote it, ap24-sg-spanish-literature.pdf, Q4). Explanations in English; quotations and terms in Spanish.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const essay = t => `<p lang="es" style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const quote = (t, src) => `<blockquote lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p>${t}</p></blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const es = t => `<i lang="es">${t}</i>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

export const PAGES = [
  {
    kicker: "第8章", title: "Escritores contemporáneos de Estados Unidos y España", sub: "边界、大地与堵车",
    body: `
      <p class="lede">本课程的最后一个单元最贴近当下。它的 4 篇指定阅读写于 ${W.caballo.y} 年至 ${W.montero.y} 年之间，其中 3 篇出自美国的西语裔作家，1 篇出自马德里的一位记者。</p>
      <p>地图显示了他们来自何方。红色的是新墨西哥和得克萨斯：萨比内·R·乌利巴里 ${M.LIVES.ulibarri[0]} 年出生于新墨西哥州北部山区的 Tierra Amarilla；托马斯·里维拉 ${M.LIVES.rivera[0]} 年出生于得克萨斯州的 Crystal City。红线是 ${es("迁徙之流")}：墨西哥裔美国农业工人每年从南得克萨斯向北，前往艾奥瓦、明尼苏达和密歇根田野的路线，也是里维拉自己童年走过的路。蓝色的是西班牙，罗莎·蒙特罗 ${M.LIVES.montero} 年出生于马德里，她为一个正告别四十年独裁的国家写作。</p>
      <p>指定阅读有：乌利巴里的短篇“Mi caballo mago”，出自 ${es(W.caballo.book)}（${W.caballo.y}）；里维拉 ${es(W.tierra.book)}（${W.tierra.y}）中的两章：同名故事和“La noche buena”；以及蒙特罗的“Como la vida misma”（${W.montero.y}）。CED 给这个单元约 ${M.PERIODS[0]}–${M.PERIODS[1]} 个课时，是除第一个单元之外最少的。</p>
      <p>这 4 部作品都仍在版权保护之内，所以本章用自己的话来描述它们，每部至多引用一行。考试会给你节选；你的任务是对每部作品足够熟悉，能说出它的作者和时期、解释它的主题、分析它的手法，并且用西班牙语作答。</p>`,
    cam: { target: [ST.map, 0, 0.5], az: 0, el: 64, dist: 80 }, lit: 'stream', look: {}, scene: 'map',
    fig: "美国西南部、北上的路，以及马德里",
  },
  {
    kicker: "1.C", title: "Mi caballo mago", sub: "萨比内·R·乌利巴里：一则传说，一场追逐，以及放手",
    body: `
      <p class="lede">“Mi caballo mago”是由一个回忆自己 ${M.CAB.boyAge} 岁那一年的男人讲述的，地点在新墨西哥州北部的牧场地带。故事一开始就写那匹马：</p>
      ${quote("Era blanco. Blanco como el olvido.", `萨比内·R·乌利巴里，“Mi caballo mago”，<i>Tierra Amarilla</i>（${W.caballo.y}）`)}
      <p>${es('símil')}（明喻）“blanco como el olvido”让这匹马与其说是一头动物，不如说是一个观念，白得像从记忆里丢失的东西。牛仔们围着篝火讲它，说它是一个任何绳子都拴不住的传说。男孩也和他们一样着迷。一个夏日傍晚，他看见那匹马站在一个坡上，像雕像一样一动不动，然后它就不见了。冬天，他独自一人在深雪里追了它一整天，两匹马在平原上划出一道长长的白色沟痕，直到疲惫的种马任由自己被套住。他得意地把它牵回家，父亲和他握了手。</p>
      <p>黎明时，畜栏空了。马冲破了带刺铁丝网的围栏逃走了；铁丝上留着白毛和血。男孩哭了，惊讶地发现自己是喜极而泣：马自由了，会永远是它一直以来的那个理想。父亲在那里找到他，把一只手臂搭在他肩上。图中把整个故事放在一个循环里演出：夏日的幻象、冬季追逐留下的红色沟痕、捕获、围栏、父亲。</p>
      <p>CED 为这篇小说列出的术语是 ${es('descripción')}、${es('ambiente')} 和 ${es('atmósfera')}、${es('hipérbole')}、${es('epíteto')}、${es('asíndeton')} 和 ${es('enumeración')}、${es('cromatismo')}（马与雪的白，对着血的红）、${es('metáfora')} 和 ${es('símil')}。它的文体是短小的无动词句子、一连串意象，以及在高潮处闯入回忆的现在时。它的主题：${es("la trayectoria y la transformación")}（一个男孩成长为男人，学会放手）、${es("la naturaleza y el ambiente")}、${es("el amor y el desprecio")}、${es("la construcción de la realidad")}（传说与事实）。</p>
      ${essay("En “Mi caballo mago”, Ulibarrí convierte la caza de un caballo en un rito de paso: el muchacho se hace hombre no cuando captura al Mago, sino cuando acepta, llorando de alegría, que el ideal debe quedar libre.")}`,
    cam: { target: [ST.caballo - 1.5, 1.4, 0], az: -8, el: 24, dist: 62 }, lit: 'mago', look: {}, scene: 'caballo',
    fig: "白马：幻象、追逐、捕获、自由",
  },
  {
    kicker: "2.E", title: "…y no se lo tragó la tierra", sub: "托马斯·里维拉：诅咒，以及没有裂开的大地",
    body: `
      <p class="lede">Tomás Rivera’s ${es(W.tierra.book)} won the Premio Quinto Sol in 1970 and was published in ${W.tierra.y}. It is not a novel in the usual sense: it is a set of short stories and brief vignettes, framed by a boy trying to recover a “lost year” of memories, that together give the voice of a whole community of Mexican American migrant farm workers in the 1940s and 1950s.</p>
      <p>The title story is its center. The boy’s family is working in the fields in the heat. His father falls ill from the sun and has to be laid in the shade and carried home; then his younger brother is struck down too. The boy, furious at a world that lets this happen to people who only work, asks why it is always them, and does what he has been taught never to do: he curses God. He has heard all his life that whoever curses God will be swallowed by the earth. He waits for the ground to open. It does not. He even kicks it. The next morning his father and brother are better, and he goes back to work feeling something new: that he can stand on the earth without fear, and question what he was told to accept.</p>
      <p>The figure follows the day: the sun crossing, the father and the brother falling in the rows, the boy’s curse thrown at the sky (the red arrow), the red ring where he fears the earth will open, the ground that holds.</p>
      <p>CED terms: ${es("la tradición oral")}, ${es('ambiente')}, ${es('hipérbole')}, ${es('verosimilitud')}, ${es('regionalismo')}, ${es('perspectiva')}. Themes: ${es("el tiempo y el espacio")}, ${es("la naturaleza y el ambiente")}, ${es("las relaciones familiares")}, ${es("la espiritualidad y la religión")}, ${es("la tradición y la ruptura")}. The title echoes the old belief (it goes back to the Book of Numbers, where the earth opens and swallows the rebels); the story turns it into an awakening. The exam asks you to relate a text to its context: here, the exploitation of migrant workers that the Chicano movement of the 1960s and 1970s was protesting.</p>
      ${essay("Cuando la tierra no se lo traga, el niño de Rivera descubre que la resignación no es una ley de la naturaleza: el cuento convierte la blasfemia en el primer paso de una conciencia nueva.")}`,
    cam: { target: [ST.tierra, 2.4, 0], az: -6, el: 24, dist: 50 }, lit: 'boy', look: {}, scene: 'tierra',
    fig: "田地、酷热、诅咒",
  },
  {
    kicker: "1.D", title: "La noche buena", sub: "托马斯·里维拉：一位独自在城里的母亲",
    body: `
      <p class="lede">“La noche buena” is another chapter of the same book, told in the third person. It follows doña María, a migrant worker’s wife and mother, on Christmas Eve.</p>
      <p>This year she decides to buy her children Christmas presents herself. That means going downtown alone, something she almost never does: she speaks little English, she is afraid of getting lost, and the crowds and the noise frighten her. She sets out; the figure walks her (in red) from home along the street, the Christmas crowd thickening around her, to a crowded store. Overwhelmed, she walks out with toys she has not paid for. She is stopped and accused of stealing, and her husband has to come and explain her situation before she is let go. She comes home without the gifts.</p>
      <p>Rivera tells it without self-pity, and without blaming her. The point of view (the exam asks about perspective, attitude and tone) stays close to doña María’s fear: the city is shown as she feels it, a press of people and sound she cannot read. The CED’s terms here are ${es("la tradición oral")}, ${es('ambiente')} and ${es('atmósfera')}, ${es('hipérbole')}, ${es('regionalismo')}, ${es('perspectiva')} and ${es('sátira')}; its themes ${es("las sociedades en contacto")}, ${es("las divisiones socioeconómicas")}, ${es("la asimilación y la marginación")}, ${es("la tradición y la ruptura")} and ${es("las relaciones familiares")}.</p>
      <p>The CED pairs it with Carmen Lomas Garza’s painting “Tamalada” and with Lorca’s ${es("La casa de Bernarda Alba")}: two other pictures of women whose lives are bounded by the house. That kind of pairing is what the text-and-art and text-comparison questions ask for.</p>
      ${essay("En “La noche buena”, Rivera mide la distancia entre la familia migrante y la ciudad: el centro, lleno de luces y de regalos, se vuelve para doña María un espacio hostil que la margina por su lengua y por su pobreza.")}`,
    cam: { target: [ST.nochebuena, 1.4, 0], az: -4, el: 24, dist: 52 }, lit: 'maria', look: {}, scene: 'nochebuena',
    fig: "家、人群、商店，再回到家",
  },
  {
    kicker: "1.E", title: "Como la vida misma", sub: "罗莎·蒙特罗：城市堵车中的一个早晨",
    body: `
      <p class="lede">罗莎·蒙特罗把“Como la vida misma”写成了一篇报纸专栏（${W.montero.y}）。它写的是城市堵车中的几分钟，从一位司机的脑子里看出去。</p>
      <p>专栏对它的司机用 ${es('tú')} 来说话：第二人称把读者放到了方向盘后面。时间精确到分钟：九点差一刻，然后是差十三分九点，差十分，差五分，而汽车只挪了几厘米。红灯一次又一次亮起：</p>
      ${quote("¡Rojjjjo! ¡Rojo de nuevo!", `罗莎·蒙特罗，“Como la vida misma”（${W.montero.y}），引自 2024 年 AP 西班牙语文学评分指南`)}
      <p>被拉长的字母是 ${es('onomatopeya')} 变成的一声呻吟。CED 为这篇专栏列出的术语是 ${es('onomatopeya')}、${es('exclamaciones')} 和 ${es("narrador omnisciente")}；College Board 2024 年的评分说明还指出：短小的无动词句子让时间飞驰而空间不动，反问句，司机朝所有人扔出的咒骂，以及从愤怒摇向自怜的意识流。反讽就在标题里：它说，这就是生活本身，所有人被困在一起，每个人又都是孤独的。</p>
      <p>图中让时钟走动：${M.hm(M.TIMES[0])} 到 ${M.hm(M.TIMES.at(-1))}，红灯多半亮着，只有几秒绿灯，你的车（红色）和所有其他车一起一点点往前挪。主题：${es("la dualidad del ser")}、${es("el individuo y la comunidad")}、${es("el tiempo y el espacio")}、${es("el individuo en su entorno")}。CED 把它与科塔萨尔的“La autopista del sur”配对，那是一场长得多的堵车。</p>
      ${essay("Montero usa la segunda persona y el reloj minuto a minuto para que el lector viva el atasco desde dentro: en la ciudad moderna el tiempo corre y el espacio no se mueve, y cada conductor queda solo entre miles.")}`,
    cam: { target: [ST.montero, 1.6, 0], az: -6, el: 28, dist: 48 }, lit: 'driver', look: {}, scene: 'montero',
    fig: "马德里，8:45 到 8:55：红灯",
  },
  {
    kicker: "2.E", title: "两种背景", sub: "奇卡诺运动与佛朗哥之后的西班牙",
    body: `
      <p class="lede">本单元的作品来自两个截然不同的时刻，时间线把它们并排放在一起。</p>
      <p>在美国，1960 和 1970 年代的 ${es("Movimiento chicano")}（红色）源于农业工人的斗争（德拉诺葡萄罢工始于 ${M.EVENTS[0].y} 年）和学生们的诉求，他们要求学校尊重自己的语言和历史。它的文学主张有权用西班牙语、英语或两者兼用来讲述墨西哥裔美国人的生活。乌利巴里（${W.caballo.y}）写的是西语裔的新墨西哥，那里的家族在它成为美国一部分之前已经生活了几个世纪；里维拉（${W.tierra.y}）写的是得克萨斯和中西部的迁徙工人。</p>
      <p>在西班牙，佛朗哥于 ${M.EVENTS[1].y} 年 11 月 20 日去世。${es("Transición")}（蓝色）带来了 ${M.EVENTS[2].y} 年的民主宪法，以及马德里新闻界和文化的自由大爆发。蒙特罗是这种新闻界的一名记者，写的是普通的城市生活（${W.montero.y}）：不再受审查，常带反讽，而且是都市的。</p>
      <p>听一段关于奇卡诺文学起步的简短介绍，就像考试听力部分只播放一遍的那种。然后回答：根据说话者的说法，里维拉和乌利巴里的书有什么共同点？</p>
      ${listen(M.LECTURE, { lang: 'es-US', label: "Escucha la presentación", kind: 'lecture', plays: 1 })}
      <p>（说话者的回答：两者都坚持，他们社群的经历值得用自己的语言讲出来。）</p>`,
    cam: { target: [ST.contexts, 1, 0.6], az: 0, el: 40, dist: 54 }, lit: 'chicano', look: {}, scene: 'contexts',
    fig: "两个国家，一条时间线",
  },
  {
    kicker: "5.B", title: "自由作答题", sub: "4 项任务，以及如何比较两篇文本",
    body: `
      <p class="lede">考试的自由作答部分是 ${M.FRQS.length} 道题，用时 1 小时 40 分钟，占一半分数，全部用西班牙语作答。图中按分值把它们竖了起来。</p>
      <ul>${M.FRQS.map((f, i) => `<li><b>${i + 1}. ${f.name}</b>（${es(f.es)}）：约 ${f.min} 分钟，占考试的 ${f.pct}%，内容 ${f.pts / 2} 分、语言 ${f.pts / 2} 分（共 ${f.pts} 分）。</li>`).join('')}</ul>
      <p>第 1 题和第 2 题是简答题，各一个段落。第 1 题给出一篇指定作品的节选：说出作者和时期，然后结合整部作品解释其中一个主题如何展开。第 2 题把一段指定节选与一件艺术作品配对。第 3 题问一段指定节选如何体现某一体裁或运动，以及某一背景。第 4 题是本单元的作品常出现的那一道，把一篇指定文本与一篇不在书单上的文本配对：你要比较两者如何展开一个主题，并在每篇中至少分析一种文学手法。</p>
      <p>对于第 4 题，按图中那样搭建文章：文本 1（红色）和文本 2（蓝色）各自带来一种手法及其效果，两者共同汇入一个比较两者的论点。内容的最高分要求：明确的比较，来自两篇文本的相关证据，至少两种手法，以及清晰的结构；依次描述每篇文本而没有比较的，只能停在中间档。</p>
      ${essay("Tesis modelo: Aunque Montero encierra a su conductor en el atasco de la ciudad y Ulibarrí suelta a su muchacho en la nieve abierta de Nuevo México, los dos textos muestran que el ser humano se define por su relación con el espacio: la ciudad aísla con su prisa, mientras la naturaleza enseña a soltar lo que se ama.")}`,
    cam: { target: [ST.skill, 1.6, 0], az: -6, el: 20, dist: 46 }, lit: 'thesis', look: {}, scene: 'skill',
    fig: "4 道题；两篇文本，一个论点",
  },
];

const now = s => M.cabPhase(M.U(s, 'caballo'));
export const PLATES = {
  southwest: { text: "新墨西哥和得克萨斯：乌利巴里和里维拉的家乡。", facts: () => [["Ulibarrí", `Tierra Amarilla, NM，生于 ${M.LIVES.ulibarri[0]} 年`], ["Rivera", `Crystal City, TX，生于 ${M.LIVES.rivera[0]} 年`]] },
  spain: { text: "西班牙，1975 年佛朗哥去世之后：蒙特罗的马德里。", facts: () => [["Montero", `生于马德里，${M.LIVES.montero} 年`]] },
  writers: { text: "本单元作家的出生地。", facts: () => M.PLACES.map(p => [p.name, p.who]) },
  stream: { text: "迁徙之流：每年春天从南得克萨斯到中西部的田野，每年冬天再回来。", facts: () => [['from', "南得克萨斯"], ['to', "艾奥瓦、明尼苏达、密歇根"]] },
  sierra: { text: "故事背景：新墨西哥州北部的林地和平原，夏天一片绿，冬天积着深雪。", facts: s => [['now', now(s)]] },
  mago: { text: "传说中的白色种马，“Blanco como el olvido”：一个谁也无法拥有的理想。", facts: s => [['now', now(s)]] },
  boy: { text: "15 岁的叙述者，以成年人的身份回忆。在里维拉那本书的同名故事里，是那个咒骂上帝的男孩。", facts: () => [['age', `${M.CAB.boyAge}`]] },
  trail: { text: "追逐在雪地上划出的那道长长的白色沟痕。", facts: () => [['season', 'winter']] },
  fence: { text: "马夜里冲破的带刺铁丝网围栏：铁丝上有白毛和血。", facts: () => [['color', "白底红色：cromatismo"]] },
  father: { text: "父亲：为捕获而自豪，在结尾时沉默而贴近。", facts: () => [['gesture', "一只手臂搭在儿子的肩上"]] },
  field: { text: "田地：全家人在烈日下干计件活。", facts: s => [['now', M.tierraU(M.U(s, 'tierra')).morning > 0.5 ? "第二天早晨" : "白天的酷热"]] },
  sun: { text: "先后击倒了父亲和弟弟的太阳。", facts: () => [['effect', 'sunstroke']] },
  family: { text: "父亲和弟弟被酷热击倒；第二天早晨好转。", facts: s => [['now', M.tierraU(M.U(s, 'tierra')).morning > 0.5 ? 'recovered' : 'ill']] },
  earth: { text: "他在咒骂之后怕它会裂开的那片地。它没有裂。", facts: () => [['belief', "咒骂上帝的人，大地会把他吞没"]] },
  street: { text: "平安夜的市中心：人群、灯光、噪音。", facts: () => [["给她", "一个吓人的地方"]] },
  home: { text: "家：doña María 几乎总是待在这里，孩子们在这里等她。", facts: () => [["她回来了", "没有带回礼物"]] },
  store: { text: "一家挤满玩具、人头攒动的市中心商店。", facts: () => [["发生了什么", "她没付钱就走了出来"]] },
  crowd: { text: "压得她不知所措的人群和噪音。", facts: s => [['density', `${Math.round(100 * M.nbU(M.U(s, 'nochebuena')).crowd)}%`]] },
  maria: { text: "Doña María：一位英语说得很少、很少出门的母亲，为了孩子们勇敢地闯进城里。", facts: () => [['themes', "marginación, las relaciones familiares"]] },
  guard: { text: "商店在门口拦住了她；她的丈夫来解释。", facts: () => [["被指控", 'stealing']] },
  road: { text: "工作日早晨的一条城市大街，每条车道都停住了。", facts: s => [['time', M.hm(M.monteroU(M.U(s, 'montero')).min)]] },
  cars: { text: "其他司机：在专栏眼里，是对手和敌人。", facts: () => [['cars', `${3 * M.CARS}`]] },
  driver: { text: "被称作“tú”的司机：读者被放到了方向盘后面。", facts: () => [['narration', "第二人称，内心独白"]] },
  light: { text: "红灯：“¡Rojjjjo! ¡Rojo de nuevo!”", facts: s => [['now', M.monteroU(M.U(s, 'montero')).green ? 'green' : 'red']] },
  clock: { text: "专栏把时间精确到分钟，而车几乎没动。", facts: s => [['time', M.hm(M.monteroU(M.U(s, 'montero')).min)]] },
  timeline: { text: `${M.TL.from}–${M.TL.to}：本单元作品所在的年份。`, facts: s => [['year', `${Math.floor(M.tlYear(M.U(s, 'contexts')))}`]] },
  chicano: { text: `奇卡诺运动，${M.SPANS[0].a}–${M.SPANS[0].b}：民权、农业工人、学校，以及属于自己的一种文学。`, facts: () => [['works', "乌利巴里 1964，里维拉 1971"]] },
  transicion: { text: `La Transición，${M.SPANS[1].a}–${M.SPANS[1].b}：从独裁走向民主。`, facts: () => [['work', "蒙特罗 1982"]] },
  works: { text: "指定作品，按首次出版的年份排列。", facts: () => M.WORKS.map(w => [w.what, `${w.y}`]) },
  events: { text: "三个背景年份。", facts: () => M.EVENTS.map(e => [`${e.y}`, e.what]) },
  frqs: { text: "4 道自由作答题，按各自占考试总分的比例排列。", facts: () => M.FRQS.map(f => [f.name, `${f.pct}% · ${f.pts} 分`]) },
  textA: { text: "文本 1，出自指定书单：一种手法及其对主题的效果。", facts: () => [['needs', "一种手法，引用的证据"]] },
  textB: { text: "文本 2，不在书单上：一种手法及其对同一主题的效果。", facts: () => [['needs', "一种手法，引用的证据"]] },
  thesis: { text: "论点作比较：两篇文本如何展开这个主题，异同何在。", facts: () => [["最高分", "明确的比较，2 种以上的手法"]] },
};
