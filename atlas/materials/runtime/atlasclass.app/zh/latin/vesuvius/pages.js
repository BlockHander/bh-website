// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, pliny.ep6.html); every English translation is written
// for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, bayAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "译文为Atlas而作。";
const la = t => `<span class="la"><i>${t}</i></span>`;
// sections of a letter, numbered, then an Atlas translation and the source
const prose = (L, a, b, en, cite) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${Array.from({ length: b - a + 1 }, (_, i) => `<p><sup style="font: 11px var(--mono); color: var(--muted)">${a + i}</sup> ${L.s[a + i]}</p>`).join('')}</blockquote>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`普林尼,<i>《书信集》</i>${cite}.${a}${b > a ? `–${b}` : ''}(The Latin Library)。${AT}`)}`;
const P16 = (a, b, en) => prose(M.L16, a, b, en, '6.16'), P20 = (a, b, en) => prose(M.L20, a, b, en, '6.20');
const f1 = x => x.toFixed(1);

export const PAGES = [
  {
    kicker: "第 2 章", title: "普林尼：维苏威火山喷发", sub: "书信 6.16 和 6.20",
    body: `
      <p class="lede">In 79 CE Mount Vesuvius erupted and buried Pompeii, Herculaneum, Oplontis and Stabiae. The only eyewitness account to survive is two letters by a man who was seventeen at the time: Pliny the Younger.</p>
      <p><b>Pliny the Younger</b> (61–c. 113 CE) became a lawyer, a senator and, under the emperor Trajan, governor of Bithynia-Pontus. He published nine books of letters to friends, revised for readers, and a tenth of letters to and from Trajan. His uncle, <b>Pliny the Elder</b> (c. 23–79 CE), raised and adopted him; the Elder was a scholar, the author of the <i>Natural History</i>, and commander of the Roman fleet at Misenum.</p>
      <p>Years later the historian <b>Tacitus</b> asked Pliny how his uncle died. Letter 6.16 is the answer; 6.20 answers a second question, what Pliny himself went through.</p>
      <p>The figure is the <b>Bay of Naples</b>: Misenum, the navy’s base, at the northern cape (blue); Vesuvius near the middle of the land round the bay, visible from almost everywhere on it; Stabiae across the water to the south (red), in the path of the ash. The red line is the Elder’s crossing, about ${M.CROSS_KM} km in a straight line; the blue one is his nephew’s flight on foot. Vesuvius is ${M.VESUV_KM} km from Misenum: near enough to see, far enough to survive.</p>
      <p>This chapter reads both letters in full, the CED’s readings 2.1–2.4 (reading 2.5 is a Teacher’s Choice prose text), with the grammar the exam asks about along the way. On the exam, Pliny is half the syllabus: a short set and a long set of multiple-choice questions on these letters and his others, and Free-Response Questions 1–3 may use him.</p>`,
    cam: { target: bayAt(14.32, 40.74, 0), az: 0, el: 60, dist: 52 }, lit: 'vesuvius', look: {}, scene: 'bay',
    fig: "那不勒斯湾",
  },
  {
    kicker: '2.1', title: "写给历史学家的一封信", sub: "书信 6.16.1–3:普林尼为什么写信",
    body: `
      <p class="lede">Letter 6.16 opens not with the volcano but with writing: Tacitus is writing a history, and Pliny hopes his uncle will live in it forever.</p>
      ${P16(1, 3, "你请我给你写一写我舅舅的死,以便你更真实地把它传给后人。我感谢你;因为我看到,如果他的死被你传颂,不朽的荣耀就摆在它面前。因为尽管他死于最美丽土地的毁灭,和各族人民、各座城市一样,死于一场值得铭记的灾难,仿佛他将永远活着,尽管他自己写下了许多将会流传的作品,但你的著作的永恒仍会大大增添他的不朽声名。至于我,我认为那些蒙诸神恩赐、或做出值得书写的事、或写出值得阅读的文字的人是有福的,而两者兼备的人最为有福。我舅舅将名列其中,既因他自己的书,也因你的书。所以我更乐意接受,甚至主动要求你所嘱咐的事。")}
      <p>The figure lays out the letter’s ${M.nSec(M.L16)} sections as bars, each as long as its section (${M.total(M.WORDS16)} words in all). Sections 1–3 and 21–22 (blue) speak to Tacitus; sections 4–20 (red) tell the story.</p>
      <p>Pliny’s theme is <b>fame that outlives death</b>: ${la("immortalem gloriam")}, ${la("quasi semper victurus")}, ${la('mansura')}, ${la('perpetuitati')}, ${la('aeternitas')}. Note the balanced pairs: ${la("aut facere scribenda aut scribere legenda")}, “either to do things worth writing or to write things worth reading” (two gerundives, ${la('scribenda')} and ${la('legenda')}, with the verb ${la('scribere')} turned round between them), and ${la("beatos … beatissimos")}. The Elder did both; so, Pliny implies, will Tacitus’s book.</p>
      <p><b>Genre</b>: Pliny’s letters were real letters revised for publication. Section 22 draws the line himself: ${la("aliud est enim epistulam aliud historiam, aliud amico aliud omnibus scribere")}, “it is one thing to write a letter, another history; one thing to write to a friend, another to everyone.” He writes a letter, as a source for Tacitus’s history, and expects the world to read it.</p>`,
    cam: { target: [ST.letter, 5.4, 0], az: 0, el: 6, dist: 46 }, lit: 'letter', look: {}, scene: 'letter',
    fig: "书信 6.16,逐节分析",
  },
  {
    kicker: '2.1', title: "像松树一样的云", sub: "书信 6.16.4–6:第七个时辰",
    body: `
      <p class="lede">The story begins with a date, a time and a shape. Pliny the scientist describes the eruption column as a botanist would a tree.</p>
      ${P16(4, 6, "他在米塞努姆,亲自指挥舰队。九月朔日前的第九天,大约第七个时辰,我母亲指给他看,有一朵云出现了,大小和形状都不寻常。他晒过太阳,又洗了冷水澡,躺着吃了饭,正在读书;他要来凉鞋,登上一个最适合观看那奇观的地方。一朵云正在升起(远处的人看不清它来自哪座山;后来才知道是维苏威),没有哪种树比松树更能表现它的样子和形状。因为它像被一根极长的树干托到高空,然后向四面散成枝杈,我相信这是因为它被新鲜的气流托起,后来气流减弱,它失去支撑,或甚至被自身的重量压垮,向两侧扩散并变薄,有时洁白,有时肮脏而有斑点,取决于它带起的是泥土还是灰烬。")}
      <p><b>The date.</b> Romans counted days back to the Kalends (the 1st) of the next month, counting both ends: ${la("nonum Kal. Septembres")}, the ninth day before 1 September, is ${M.DATE} August. (Some scholars argue from finds at Pompeii for a date in the autumn; the manuscripts give August.)</p>
      <p><b>The hour</b>: Romans divided daylight into twelve hours, so an hour’s length changed with the season. At the bay in late August the day was about ${f1(M.DAY_H)} of our hours long, so a Roman hour was about ${Math.round(M.HOUR_MIN)} minutes; the seventh hour (red on the dial) began at noon and ran to a little after 1 p.m. The Elder had sunbathed, bathed, eaten and gone back to his books: a Roman gentleman’s afternoon.</p>
      <p><b>The simile</b>: ${la("non alia magis arbor quam pinus expresserit")}. The Italian stone pine has a tall bare trunk and a flat spreading crown, the shape the figure grows: ${la("longissimo velut trunco elata in altum")}, then ${la("quibusdam ramis diffundebatur")}. Volcanologists now call this kind of eruption <i>Plinian</i>, after this description. Pliny even offers a cause (${la("credo quia …")}) with three participles: ${la('evecta')}, ${la('destituta')}, ${la('victa')}.</p>
      <p>Grammar to notice: the <b>historical present</b> (${la('indicat')}, ${la('poscit')}, ${la('ascendit')}) puts us beside the Elder as he moves; the pluperfects (${la('gustaverat')}) fill in what came before.</p>`,
    cam: { target: [ST.cloud + 6, 8, 0], az: 0, el: 6, dist: 72 }, lit: 'cloud', look: {}, scene: 'cloud',
    fig: "像松树一样的云",
  },
  {
    kicker: '2.1', title: "学者变成救援者", sub: "书信 6.16.7–12:奔向危险",
    body: `
      <p class="lede">老普林尼出发去研究这朵云,结果却领导起一场救援。普林尼用一句话标出这一转变:${la("Vertit ille consilium")},“他改变了计划”。</p>
      ${P16(7, 11, "对一位最博学的人来说,这似乎是件大事,值得更近地去了解。他下令准备一艘轻快的小船;如果我愿意,他让我可以一起去;我回答说我更想学习,而且碰巧他自己刚给我布置了一份要写的东西。他正要出门;收到了塔斯库斯的妻子雷克提娜的一封短信,她被迫在眉睫的危险吓坏了(因为她的别墅就在山脚下,除了坐船没有别的逃路):她恳求他把她从这样大的危险中救出来。他改变了计划,把本是出于学者之心开始的事,以英雄之心去完成。他放下四列桨战船,亲自登船,要带去援助的不只是雷克提娜,还有许多人(因为那可爱的海岸住满了人)。他赶往别人逃离的地方,保持笔直的航线,舵手把舵也扶得笔直,直奔危险,而且毫无惧意,以至于他口述并让人记下那场灾难的所有动静、所有形状,都是他亲眼所见。灰烬已经落在船上,越靠近越热越密;接着是浮石,以及被火烧黑、烧裂的石头;然后是突然出现的浅滩,以及山崩造成的阻塞海岸。他犹豫了一会儿是否要掉头,不久对劝他这样做的舵手说:“幸运眷顾勇敢的人:驶向蓬波尼亚努斯。”")}
      <p>地图上的红线跟随着他:穿过开阔的海湾,驶向山下的海岸,被浅滩和落下的石头逼得转向,又顺风向南到斯塔比亚,他的朋友蓬波尼亚努斯在那里等着风向转变(6.16.12)。一艘 <b>liburnica</b>(轻快的小战船)变成了 ${la('quadriremes')},舰队的大型战舰:从科学家的一次出行变成了一场海军救援。</p>
      <p>普林尼用文采来塑造老普林尼的勇气:</p>
      <ul>
        <li><b>对比</b>(antithesis):${la("properat illuc unde alii fugiunt")},他赶往别人逃离的地方;${la("quod studioso animo incohaverat obit maximo")},以学者开始,以英雄完成。</li>
        <li><b>同词异形重复</b>(polyptoton,同一个词以另一种形式重复):${la("rectumque cursum recta gubernacula")}。</li>
        <li><b>首语重复</b>:${la("iam … iam … iam")}(第 11 节),危险一步步逼近,伴随比较级 ${la("calidior et densior")}。</li>
        <li>他的格言 ${la("Fortes fortuna iuvat")} 是一句谚语(见于泰伦提乌斯等人):幸运眷顾勇敢的人。</li>
      </ul>
      <p>连学者也坚持着:他在驶入时口述记录 ${la("omnes illius mali motus omnes figuras")}。与此同时,作为叙述者的普林尼却选择留在家里学习(第 7 节):这个细节在 6.20 中很重要。</p>`,
    cam: { target: bayAt(14.3, 40.75, 0), az: 0, el: 62, dist: 42 }, lit: 'elder', look: {}, scene: 'bay',
    fig: "老普林尼驶向斯塔比亚",
  },
  {
    kicker: '2.2', title: "斯塔比亚:在落灰的房子里保持镇定", sub: "书信 6.16.13–16",
    body: `
      <p class="lede">At Stabiae the Elder bathes, dines and sleeps, to calm his frightened host. Meanwhile the house is being buried.</p>
      ${P16(13, 16, "与此同时,维苏威火山上好几处闪着极宽的火焰和高高的大火,它们的光芒和亮度被夜晚的黑暗衬托得更加强烈。他不断地说,为了消除他们的恐惧,那是乡下人惊慌之中留下的火,以及被遗弃的别墅在荒野中燃烧。然后他去休息,睡了真正的好觉;因为他的呼吸,由于身躯庞大而比较沉重、响亮,经过门口的人都能听见。但他的套房所通向的那个庭院,已经被混着浮石的灰烬填满,堆得很高,如果他在卧室里再待久一些,就会无路可出。他被叫醒,走出来,与蓬波尼亚努斯和其他一直没睡的人会合。他们一起商议,是留在屋里还是到露天去。因为房子在频繁而猛烈的震动中摇晃,仿佛被从地基上摇开了,一会儿向这边,一会儿向那边,又晃回来。而在露天下,虽然浮石轻而多孔,它们落下仍令人害怕;但比较两种危险之后选择了这里;对他来说是理智战胜了理智,对其他人是恐惧战胜了恐惧。他们把枕头放在头上,用布条绑住;这是抵御落下之物的防护。")}
      <p>In the figure the courtyard (red) fills while the Elder sleeps in his bedroom (${la('cubiculum')}): ${la("si longior in cubiculo mora, exitus negaretur")}, a condition with its verb left out of the if-clause (${la('esset')} is understood). Woken, he goes out; the household, pillows tied on their heads (blue), stands in the open under falling pumice.</p>
      <p>Pliny shapes his uncle as a model of Roman <b>calm and self-control</b>: he bathes and dines ${la("aut hilaris aut — quod aeque magnum — similis hilari")}, “either cheerful or (as great a thing) like one cheerful” (6.16.12); he explains away the fires ${la("in remedium formidinis")}; he sleeps ${la("verissimo quidem somno")}, proved by his snoring. Then the sharpest antithesis in the letter, a <b>chiasmus</b>: ${la("apud illum quidem ratio rationem, apud alios timorem timor vicit")}, “with him reason beat reason, with the others fear beat fear.” Same choice, different minds.</p>
      <p>Grammar: ${la("intra tecta subsistant an in aperto vagentur")} is an <b>indirect question</b> (deliberative subjunctives after ${la('consultant')}); ${la("quamquam … casus metuebatur")} is concessive.</p>`,
    cam: { target: [ST.court, 1.2, 0], az: -18, el: 36, dist: 44 }, lit: 'area', look: {}, scene: 'court',
    fig: "斯塔比亚的庭院渐渐被填满",
  },
  {
    kicker: '2.2', title: "老普林尼之死", sub: "书信 6.16.17–22",
    body: `
      <p class="lede">别处已是黎明,斯塔比亚却比任何夜晚都更黑。老普林尼走到海边,躺在一张床单上,死在那里。</p>
      ${P16(17, 20, "别处已是白天;那里,夜比所有的夜都更黑更浓;然而许多火把和各种光亮冲淡了它。他们决定走到海岸上,从近处看看海现在是否允许什么;海仍然汹涌,与他们作对。在那里,他躺在铺开的床单上,一次又一次地要冷水,并喝了下去。然后火焰,以及预告火焰的硫磺气味,使其他人逃跑,也惊醒了他。他扶着两个年轻的奴隶站起来,随即倒下,据我推断,是因为较浓的烟雾堵住了他的呼吸,封住了他的气管,而他的气管天生虚弱、狭窄,又常常发炎。当白昼回来时(那是他最后一次见到的那一天之后的第三天),他的遗体被发现是完整的、没有受伤的,并盖着,就像他穿着的样子:体态更像是在休息,而不像是死了。")}
      <p>普林尼讲得很克制。老普林尼不是在行动中死去,而是安静地死去:${la("innitens servolis duobus assurrexit et statim concidit")}。普林尼以自己的口吻给出了原因(${la("ut ego colligo")},“据我推断”):他不在场,并且说明了这一点。最后的画面 ${la("habitus corporis quiescenti quam defuncto similior")},回到了前一晚的镇定:他看起来像是睡着了。</p>
      <p><b>第三天。</b>罗马人是两头都算的:从最后一次见到他的那天算起的 ${la('tertius')},按我们的算法是两天之后。他的遗体是在他倒下的露天地方被发现的。</p>
      ${P16(21, 22, "与此同时,在米塞努姆,我和母亲 —— 但这与历史无关,而你想知道的也只是他的死。所以我就结束了。我再补充一点:我已经把我亲身经历的一切,以及我当时立即听到的一切(那时事情记得最真切)都叙述了。你会挑出最重要的;因为写信是一回事,写历史是另一回事;写给朋友是一回事,写给所有人是另一回事。再见。")}
      <p>第 21 节在句子中间突然中断(<b>顿绝法</b>,aposiopesis):${la("Interim Miseni ego et mater —")}。普林尼自己停住了,而塔西佗要求更多,这就是我们有 6.20 的原因。结尾为这份记述作为目击者的叙述辩护(${la("omnia me quibus interfueram")}),并把它交给历史学家。</p>`,
    cam: { target: [ST.court + 3, 1, 1.5], az: 24, el: 30, dist: 38 }, lit: 'shore', look: {}, scene: 'court',
    fig: "斯塔比亚的海岸",
  },
  {
    kicker: '2.3', title: "米塞努姆:读李维的年轻人", sub: "书信 6.20.1–10",
    body: `
      <p class="lede">Letter 6.20 is Pliny’s own story, and he tells it with an eye on how he looks. While the ground shakes, he sits in the courtyard reading the historian Livy.</p>
      <p>He opens with a quotation from Vergil, Aeneas’s words to Dido as he begins the story of Troy, ${la("Quamquam animus meminisse horret … incipiam")} (<i>Aeneid</i> 2.12–13): the nephew casts himself, faintly ironically, as an epic hero. Earthquakes had shaken the area for days (${la("Campaniae solitus")}); that night they grew so strong ${la("ut non moveri omnia sed verti crederentur")}.</p>
      ${P20(5, 5, "我不确定应该把它称作镇定还是鲁莽(因为我当时在第十八个年头):我要来一本提图斯·李维的书,仿佛闲暇无事地读着,甚至像我已经开始做的那样做摘录。看哪:舅舅的一位朋友刚从西班牙来到他那里,看见我和母亲坐着,而我甚至还在读书,就责备她的耐心和我的不在意。我丝毫不松懈,专心看书。")}
      <p>${la("agebam enim duodevicensimum annum")}: “I was living my eighteenth year,” that is, he was ${M.AGE}. He leaves the reader to judge: ${la("constantiam … an imprudentiam")}.</p>
      <p>At the first hour of daylight they leave the town, a crowd pressing behind. Then the portents (in the figure): the carts slide in opposite directions on level ground; the sea draws back (blue), stranding sea creatures; and on the other side the black cloud.</p>
      ${P20(9, 9, "此外,我们看见海水被吸回自身,仿佛被地震推了回去。海岸确实向前推进了,把许多海洋生物留在干沙上。另一侧,一片黑色而可怕的云,被扭动、颤抖的火气撕裂,裂开成长长的火焰形状;它们像闪电,但更大。")}
      <p>The friend from Spain urges them to flee: if his brother (the Elder) is alive he wants them safe; if dead, he wanted them to survive him. They refuse: ${la("non commissuros nos ut de salute illius incerti nostrae consuleremus")}, “we would not allow ourselves, uncertain of his safety, to look after our own,” a result clause after ${la("committere ut")}. <i>Pietas</i> in a sentence.</p>`,
    cam: { target: [ST.flight - 1, 1, -2], az: -12, el: 32, dist: 48 }, lit: 'sea', look: {}, scene: 'flight',
    fig: "米塞努姆退去的海水",
  },
  {
    kicker: '2.4', title: "黑暗中的逃亡", sub: "书信 6.20.11–20",
    body: `
      <p class="lede">云降到海面和城镇上空。普林尼和母亲离开大路,坐在一片黑暗中,像是一间熄了灯的封闭房间。</p>
      ${P20(12, 14, "于是母亲恳求、劝说、命令我想尽办法逃走;她说,一个年轻人可以;她自己年老体重,如果不是成了我死的原因,她会死得很安心。我则反过来说,除非和她一起,我不会得救;然后拉着她的手,逼她加快脚步。她勉强服从,并责备自己拖慢了我。这时灰烬已经落下,不过还稀少。我回头看:浓重的黑暗在我们背后逼近,它像洪流一样漫过大地,跟着我们。“我们转到一边吧,”我说,“趁还看得见,免得我们在路上被推倒,在黑暗中被随行的人群踩死。”我们刚刚坐下,夜就来了:不像无月或多云的夜,而像在封闭的地方熄了灯。你能听见女人的尖叫、婴儿的哭号、男人的呼喊;有人用声音寻找父母,有人寻找孩子,有人寻找配偶,凭声音辨认他们;这些人哀叹自己的命运,那些人哀叹亲人的命运;还有些人因为怕死而祈求死亡。")}
      <p>读一读文体:</p>
      <ul>
        <li><b>连词省略</b>(asyndeton):${la("orare hortari iubere")},三个动词,中间没有“和”,是历史不定式(用不定式当主要动词,表现快速的动作)。</li>
        <li><b>比喻</b>:${la("torrentis modo")},云像洪流一样倾泻;${la("non qualis illunis aut nubila, sed qualis in locis clausis lumine exstincto")},用两种夜晚来衡量这黑暗。</li>
        <li><b>三项并列和首语重复</b>:${la("ululatus feminarum, infantum quiritatus, clamores virorum")};${la("alii … alii … alii")};${la("vocibus requirebant, vocibus noscitabant")}。</li>
        <li><b>悖论</b>:${la("metu mortis mortem precarentur")}。</li>
      </ul>
      <p>有些人认为众神已经离去,世界的最后一夜到来了(6.20.15)。回来的光是火,然后又是黑暗,灰烬沉重到他们不得不一直站起来把它抖掉(6.20.16)。普林尼承认自己唯一的安慰:${la("me cum omnibus, omnia mecum perire")},“我与万物一同死去,万物与我一同死去”(6.20.17)。</p>
      ${P20(18, 18, "终于,那片黑暗变稀薄,像化作烟或雾一样散去;不久真正的白昼到来;太阳甚至也露了出来,不过是惨淡的,就像日食时通常那样。在仍在颤抖的眼睛看来,一切都变了,被厚厚的灰烬覆盖,像盖了一层雪。")}
      <p>他们回到米塞努姆,${la("spe ac metu")},在希望和恐惧中等待老普林尼的消息。信以把一个“绝不值得写入历史”的故事交给塔西佗作结,${la("nequaquam historia digna")}:谦逊,又知道它将被阅读。</p>`,
    cam: { target: [ST.flight + 1, 1.5, 0], az: 14, el: 26, dist: 48 }, lit: 'blackcloud', look: {}, scene: 'flight',
    fig: "黑云跟着他们",
  },
  {
    kicker: '2.4', title: "阅读普林尼:一个句子,逐词分析", sub: "分词、从句和它们依附的格",
    body: `
      <p class="lede">Pliny packs a scene into one long sentence. Read it by finding the main verb, then attaching everything else to it by its ending.</p>
      ${P16(11, 11, '')}
      <p>The figure takes the last sentence of 6.16.11 as tiles:</p>
      <ul>
        <li>The main verb is ${la('inquit')}, “he says.” Its subject, the Elder, is unnamed but described by the <b>participle</b> ${la("Cunctatus")} (red arch), from the deponent ${la('cunctor')}: “having hesitated”.</li>
        <li>${la("an retro flecteret")}: an <b>indirect question</b> after hesitating, imperfect subjunctive, “whether he should turn back”.</li>
        <li>${la("gubernatori … monenti")} (blue arch): dative noun and present participle, “to the helmsman advising,” wrapped round what he advised: ${la("ut ita faceret")}, an <b>indirect command</b>.</li>
        <li>Then the direct speech: a proverb, ${la("Fortes fortuna iuvat")}, and an imperative, ${la('pete')}.</li>
      </ul>
      <p>${M.G11_EN} (${AT})</p>
      <p>The constructions the exam asks about most in these letters:</p>
      <ul>
        <li><b>Ablative absolute</b>: ${la("profecto avunculo")} (6.20.2), “my uncle having set out”; ${la("lumine exstincto")} (6.20.14), “the light put out.”</li>
        <li><b>Indirect statement</b>: ${la("Vesuvium fuisse postea cognitum est")} (6.16.5), accusative + infinitive after a verb of knowing.</li>
        <li><b>Cum clauses</b>: ${la("cum maxime vera memorantur")} (6.16.22).</li>
        <li><b>Purpose and result</b>: ${la("ut … leniret")} (6.16.12), purpose; ${la("ita … ut … crederentur")} (6.20.3), result, signalled by ${la('ita')}.</li>
        <li><b>Gerundive</b>: ${la("scribenda … legenda")} (6.16.3), “things to be written, to be read”.</li>
      </ul>`,
    cam: { target: [ST.grammar - 1.5, 1.6, 0], az: 0, el: 30, dist: 48 }, lit: 'dative', look: {}, scene: 'grammar',
    fig: "6.16.11,逐词分析",
  },
];

const n0 = n => String(n);
export const PLATES = {
  bay: { text: "那不勒斯湾:米塞努姆角和索伦托半岛之间的海湾。普林尼把它海岸的弯曲称为 sinus。", facts: () => [["从米塞努姆到斯塔比亚", `直线约 ${M.CROSS_KM} km`], ["从米塞努姆到维苏威火山", `约${M.VESUV_KM}公里`]] },
  land: { text: "坎帕尼亚的海岸,按今天的海岸线简化而成。公元 79 年,赫库兰尼姆和庞贝附近的海岸更靠内陆;喷发把它向外推了出去。", facts: () => [] },
  vesuvius: { text: "维苏威火山,位于海湾周围陆地的中部附近,从几乎所有地方都能看到。它的烟柱被画成正在生长。", facts: () => [['date', `公元 79 年 8 月 ${M.DATE} 日(手稿)`]] },
  places: { text: "海湾上的城镇:米塞努姆(舰队)、北面的普特奥利和那不勒斯(Neapolis);南面和东面被掩埋的赫库兰尼姆、庞贝和斯塔比亚。", facts: () => [] },
  elder: { text: "老普林尼的航程:横渡海湾驶向山下的海岸,然后因海岸被阻,向南驶往斯塔比亚。", facts: () => [['ships', 'quadriremes'], ['motto', "Fortes fortuna iuvat"]] },
  nephew: { text: "外甥的逃亡:带着母亲离开米塞努姆,然后离开大路,在黑暗中躲避人群。", facts: () => [['age', n0(M.AGE)]] },
  letter: { text: "书信 6.16:每个部分一条长条,长度与该部分的词数一致。", facts: () => [['sections', n0(M.nSec(M.L16))], ['words', n0(M.total(M.WORDS16))]] },
  frame: { text: "框架:普林尼写信是因为塔西佗请他写,让他舅舅能活在塔西佗的历史著作里。", facts: () => [['to', "塔西佗"], ['22', "aliud est enim epistulam aliud historiam"]] },
  narrative: { text: "叙事:从第七个时辰的云,到第三天发现的遗体。", facts: () => [['sections', '4-20']] },
  mountain: { text: "从米塞努姆看维苏威火山:云从一座当时还没人能叫出名字的山上升起。", facts: () => [] },
  cloud: { text: "像松树一样的云:一根长长的树干,然后枝杈向两侧展开、变薄(6.16.5-6)。", facts: s => [['shape', M.cloudU(M.U(s, 'cloud')).crown > 0.5 ? 'spreading' : 'rising']] },
  ash: { text: "从云中落下的灰烬和浮石:白色或肮脏而有斑点,取决于它带起的是泥土还是灰烬。", facts: () => [] },
  hours: { text: "罗马人的一天:白昼十二个时辰,夏天比冬天长。第七个时辰从正午开始。", facts: () => [["白昼,8 月 24 日", `${f1h(M.DAY_H)} h`], ["一个罗马时辰", `约 ${Math.round(M.HOUR_MIN)} 分钟`]] },
  villa: { text: "蓬波尼亚努斯在斯塔比亚的房子:庭院(area)旁边的卧室(cubiculum)。", facts: () => [] },
  sleeper: { text: "熟睡的老普林尼:门口能听到他沉重的呼吸(6.16.13)。", facts: () => [] },
  area: { text: "庭院渐渐被灰烬和浮石填满,直到卧室的门会被堵住(6.16.14)。", facts: s => [['ash', `已传播 ${Math.round(100 * M.courtU(M.U(s, 'court')).fill)}%`]] },
  others: { text: "在露天,家人用布条把枕头绑在头上,抵挡落下的浮石(6.16.16)。", facts: () => [] },
  shore: { text: "海岸:老普林尼躺在一张床单上,喝冷水,扶着两个奴隶站起来,然后倒下(6.16.18-19)。", facts: () => [['slaves', n0(M.SLAVES)], ['found', (M.FOUND === 3 ? "第三天（含首日计算）" : `第 ${M.FOUND} 天（含首日计算）`)]] },
  sulfur: { text: "火焰和预告火焰的硫磺气味,使其他人逃跑(6.16.18)。", facts: () => [] },
  road: { text: "离开米塞努姆的道路,家人走过建筑物之后在此停下(6.20.8)。", facts: () => [] },
  sea: { text: "海水被吸回,海岸向前推进,海洋生物留在干沙上(6.20.9)。", facts: () => [] },
  family: { text: "普林尼和他的母亲:她催他丢下她离开;他拉着她的手,让她走得更快(6.20.12)。", facts: () => [["他的年龄", n0(M.AGE)]] },
  crowd: { text: "跟在这家人后面的人群,宁可听别人的主意,也不愿用自己的(6.20.7)。", facts: () => [] },
  carts: { text: "车辆在平地上向相反的方向滑动,即使用石头垫住也不停(6.20.8)。", facts: () => [] },
  blackcloud: { text: "黑云,像洪流一样漫过大地(6.20.13),然后是像熄了灯的封闭房间那样的黑暗(6.20.14)。", facts: () => [] },
  line11: { text: "书信 6.16.11 的词块:航程的结尾。", facts: () => [['translation', M.G11_EN]] },
  subject: { text: "Cunctatus:异态动词的完成时分词,所以意思是主动的,描述 inquit 的主语。", facts: () => [] },
  dative: { text: "gubernatori … monenti:单数与格,名词及其分词框住间接命令 ut ita faceret。", facts: () => [] },
};
function f1h(x) { return x.toFixed(1); }
