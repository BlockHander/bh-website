// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library); every English translation is written for Atlas, literal
// enough to check word by word, and says so. Scansions come from model.js (checked by ../meter.js).
import * as M from './model.js';
import { ST, geoAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "译文为Atlas而作。";
const L = (b, a, z) => Array.from({ length: z - a + 1 }, (_, i) => ({ n: a + i, text: M.T[`${b}.${a + i}`] }));
const VG = (b, a, z) => `维吉尔,<i>埃涅阿斯纪</i> ${b}.${a}${z > a ? `–${z}` : ''}(拉丁文图书馆)。${AT}`;
const poem = (b, a, z, en) => `<ol class="passage" start="${a}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${L(b, a, z).map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(VG(b, a, z))}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => r.syl[i].t).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };

export const PAGES = [
  {
    kicker: "第 5 章", title: "《埃涅阿斯纪》：第 4 卷至第 12 卷", sub: "狄多、冥界、意大利与最后的决斗",
    body: `
      <p class="lede">指定的《埃涅阿斯纪》后半部分,跟随埃涅阿斯从迦太基(他在那里离开狄多)到冥界(他在那里看到罗马的未来),再到拉丁姆(他必须在那里为罗马而战)。</p>
      <p>地图上的红线是第4至7卷的道路:从迦太基(第4卷)回到西西里(第5卷),到那不勒斯附近的库迈,女先知在那里带他进入冥界(第6卷),再沿海岸北上到台伯河口(第7卷)。在那里,拉丁国王拉提努斯要把女儿拉维尼娅许配给他,而鲁图利人的国王、阿尔代亚的图尔努斯原本希望娶她,于是发动战争。第7至12卷就是这场战争:这是全诗的<i>伊利亚特</i>部分。</p>
      <p>指定阅读(CED第5单元)共有7段:恋爱中的狄多与传播此事的谣言(4.74–89,165–197);争吵(4.305–361);狄多的幽灵与未来罗马人的游行(6.450–476,788–800,847–853);拉提努斯、图尔努斯与卡米拉(7.45–58,783–792,803–817);卡米拉的童年(11.532–594);朱诺的和解(12.791–828,节选);以及最后的决斗(12.919–952)。</p>
      <p>其中贯穿着2条线索。一条是<b>${la('pietas')}</b>(虔敬)与<b>${la('furor')}</b>(狂乱)的对立:对神明和使命的责任,对抗激情,先是狄多的,最后是埃涅阿斯自己的。另一条是罗马的代价:每一段阅读都在权衡使命从人们那里夺走了什么(一位女王、一位女战士、一位战败的国王),又建立了什么。</p>`,
    cam: { target: geoAt(12.6, 39.6, 0), az: 0, el: 62, dist: 30 }, lit: 'road', look: {}, scene: 'map',
    fig: "从迦太基到拉丁姆",
  },
  {
    kicker: '5.1', title: "恋爱中的狄多;城市停工", sub: "《埃涅阿斯纪》4.74–89",
    body: `
      <p class="lede">维纳斯让狄多爱上了埃涅阿斯。第4卷把爱写成伤口和火焰,也写出它对一位女王的事业造成了什么。</p>
      ${poem(4, 74, 79, "现在她带着埃涅阿斯穿过城墙中央,向他展示西顿的财富和现成的城市;她开口说话,说到一半却停住;现在,当白昼渐渐逝去,她又寻求同样的宴席,疯狂地再次请求听特洛伊的劳苦,再次挂在讲述者的嘴唇上。")}
      <p>看这些动词:${la("incipit effari mediaque in voce resistit")},她开始说话,说到一半就停住;${la("iterum … iterum")},一遍又一遍,她请求听他的故事。${la('demens')},“失去理智的”,是诗人的评判。</p>
      ${poem(4, 86, 89, "已经开始的塔楼不再升高,年轻人不再练习武艺,也不再准备港口或战时安全的城垛:工程悬而未决,城墙那巨大的威势,以及与天齐平的起重机。")}
      <p>图中呈现第86–89行:塔楼只建了一半,年轻人不再训练,起重机(红色)${la("aequata machina caelo")}闲置悬着。注意${la("non … non")}的<b>首语重复</b>,以及主语的延后:${la("pendent opera interrupta")},工程<i>悬</i>着,被截断。在第1卷(1.504)中,这位女王${la("instans operi regnisque futuris")},全力督促工程;如今她停下了。在这部诗里,爱是对一座城市的威胁。</p>
      <p><i>考试中:</i>“第86–89行主要表明……”(狄多的爱对迦太基的影响)以及“${la('demens')}(第78行)暗示……”(她神志不清)。</p>`,
    cam: { target: [ST.city, 3, 0], az: -10, el: 14, dist: 42 }, lit: 'crane', look: {}, scene: 'city',
    fig: "未完工的塔楼",
  },
  {
    kicker: '5.1', title: "法玛:谣言怪物", sub: "《埃涅阿斯纪》4.165–197",
    body: `
      <p class="lede">在一场风暴中,狄多和埃涅阿斯躲进同一个洞穴,大地和朱诺发出婚礼的信号。狄多称之为婚姻;谣言把它传开。</p>
      ${poem(4, 169, 172, "那一天是死亡的第一个起因,也是灾祸的第一个起因;因为狄多既不顾外表,也不顾名声,现在也不再谋划秘密的爱情:她称之为婚姻;用这个名字她遮掩了自己的过错。")}
      ${poem(4, 173, 177, "谣言立刻传遍利比亚的大城市,谣言,没有哪种恶比它更快:它靠运动而茁壮,在行进中增添力量,起初因恐惧而渺小,不久便升入空中,在地上行走,把头藏进云里。")}
      <p>维吉尔把谣言写成<b>拟人</b>,接着又写成怪物(图中为红色)。她边走边长(${la("viresque adquirit eundo")}),起初${la('parva')}(渺小),最后头藏在云里。她的身上满是眼睛、舌头、嘴巴和耳朵,数量与羽毛一样多:</p>
      ${poem(4, 181, 183, "一个可怕的、巨大的怪物,身上有多少羽毛,下面就有多少警觉的眼睛(说来奇妙),有多少舌头,多少张嘴在发声,多少只耳朵竖起。")}
      <p>第181行有4个扬扬格,像它所说的怪物一样沉重(还有2处元音省略,${la("monstr(um) horrend(um) ingens")}):</p>
      ${scanned('4.181')}
      <p>她${la("tam ficti pravique tenax quam nuntia veri")},“既执着于虚假和邪恶,也是真相的信使”(188),她还传唱${la("facta atque infecta")},做过的和没做过的事(190):说这对恋人整个冬天都在奢华中度过,${la("regnorum immemores")},忘了自己的王国。她飞到被狄多拒绝的非洲国王伊阿巴斯那里,他的祈祷把朱庇特带进了故事。</p>`,
    cam: { target: [ST.fama, 3, 0], az: 0, el: 10, dist: 36 }, lit: 'fama', look: {}, scene: 'fama',
    fig: "法玛,眼睛与舌头",
  },
  {
    kicker: '5.2', title: "狄多与埃涅阿斯:两篇发言", sub: "《埃涅阿斯纪》4.305–361",
    body: `
      <p class="lede">朱庇特派墨丘利命令埃涅阿斯启航。狄多在他开口之前就得知了此事,并当面质问他。这两篇发言是全诗最著名的争论。</p>
      ${poem(4, 305, 308, "你也希望,背信的人,能隐瞒这样大的过错,默默离开我的土地吗?我们的爱不能留住你,曾经给出的右手不能,将要惨死的狄多也不能吗?")}
      <p><b>狄多</b>(左页;红色诗行以问句结尾)在一连串<b>修辞问句</b>和恳求中争辩。她称他${la('perfide')}(背信者);她恳求${la("per ego has lacrimas dextramque tuam … per conubia nostra, per inceptos hymenaeos")}(314–316),用了${la('per')}的<b>首语重复</b>,“凭这泪水和你的右手……凭我们的婚姻,凭已经开始的婚礼”。她最后以对孩子的愿望作结:${la("si quis mihi parvulus aula luderet Aeneas")},只要有个小小的埃涅阿斯在她的厅堂里玩耍。</p>
      ${poem(4, 340, 347, "如果命运允许我按自己的意愿度过一生,按自己的心意安顿我的忧虑,我首先会照料特洛伊城和我族人亲爱的遗迹,普里阿摩斯高高的屋顶会依然矗立,我会亲手为战败者重建一座新生的珀加蒙。但如今格吕尼翁的阿波罗命令我夺取伟大的意大利,吕基亚的神谕命令我去意大利:这是我的爱,这是我的祖国。")}
      <p><b>埃涅阿斯</b>(右页;蓝色诗行诉诸命运、诸神、意大利)回答${la('pauca')},寥寥数语,${la("Iovis monitis")},“因朱庇特的警示”,眼神一动不动。他从不否认她的恩情(${la("numquam, regina, negabo promeritam")}),却否认这是婚姻(${la("nec coniugis umquam praetendi taedas")})。他的理由建立在命运之上:阿波罗、他父亲的亡魂、他儿子的继承权、墨丘利本人。${la("hic amor, haec patria est")}:他的爱就是意大利。最后一句是半行诗,${la("Italiam non sponte sequor")}:“我追寻意大利,并非出于自愿。”</p>
      <p>他是冷漠,还是尽责?AP论文常要你作出判断。尽责的证据:诸神的命令,${la("curam sub corde premebat")}(332),他把痛苦压在心底。冷漠的证据:他的${la("pro re pauca loquar")}(为了正事,我只说寥寥几句),对比她倾泻而出的感情。好的论文两者都会用上。</p>`,
    cam: { target: [ST.speech, 5.4, 0], az: 0, el: 6, dist: 36 }, lit: 'didoSpeech', look: {}, scene: 'speech',
    fig: "并排的两篇发言",
  },
  {
    kicker: '5.3', title: "狄多的幽灵", sub: "《埃涅阿斯纪》6.450–476",
    body: `
      <p class="lede">在冥界,在那些因爱而死的人中间,埃涅阿斯看见了狄多,伤口还是新的。这一回,他满怀感情地开口;她却沉默不语。</p>
      ${poem(6, 450, 455, "在他们中间,腓尼基的狄多,刚受了伤,在大森林里游荡;特洛伊英雄一站到她近旁,便在阴影中认出了她模糊的身影,就像人在月初看见,或以为看见月亮从云间升起,他落下泪来,用甜蜜的爱对她说:")}
      <p>新月的<b>明喻</b>,在云间看见,或只是以为看见,让狄多显得微弱而不确定,成了一个幽灵。埃涅阿斯(蓝色)流着泪恳求:${la("invitus, regina, tuo de litore cessi")},“女王啊,我是不情愿地离开你的海岸的”(460),这呼应了卡图卢斯的一句诗,而且他把责任归于${la("iussa deum")},诸神的命令。</p>
      ${poem(6, 469, 474, "她转过脸去,双眼盯着地面,他开始的这番话丝毫没有触动她的面容,就像她是坚硬的燧石或玛尔佩苏斯的岩石。最后她挣脱而去,满怀敌意地逃进阴暗的树林,她从前的丈夫西凯乌斯在那里回应她的忧愁,并回报她的爱。")}
      <p>图中狄多(红色)转身走进树林,走向西凯乌斯。这一幕颠倒了第4卷:在那里,${la("immota tenebat lumina")},眼神一动不动的是他(4.331–332),恳求的是她;在这里,她成了石头。第469行的格律划分如下:</p>
      ${scanned('6.469')}
      <p>注意${la('inimica')}:她是作为敌人逃走的。狄多的沉默是全诗对他的借口作出的回答,而埃涅阿斯${la("prosequitur lacrimis longe et miseratur euntem")}:他流着泪远远跟着她,怜悯这位离去的人。</p>`,
    cam: { target: [ST.shade + 1, 2.4, 0], az: 0, el: 16, dist: 34 }, lit: 'didoShade', look: {}, scene: 'shade',
    fig: "狄多转身离去",
  },
  {
    kicker: '5.3', title: "英雄的游行:“罗马人,记住”", sub: "《埃涅阿斯纪》6.788–800,847–853",
    body: `
      <p class="lede">Aeneas’s father Anchises shows him the souls waiting to be born as Romans: kings, generals, and at the center Augustus.</p>
      ${poem(6, 791, 795, "这就是那个人,这就是你常听人许诺给你的那一位,奥古斯都·凯撒,神之子,他将在拉丁姆重建黄金时代,在萨图恩曾经统治的田野上,并把他的帝国扩展到加拉曼特人和印度人之外;")}
      <p>In the figure the future Romans file past (paper), Augustus among them in red. Vergil gives him the language of myth: ${la("aurea … saecula")}, a <b>golden age</b> again in the land where Saturn ruled, an empire past the stars and the sun’s path. This is the poem at its most Augustan: Vergil wrote under the patronage of Maecenas, Augustus’s adviser.</p>
      <p>The parade ends with a definition of Rome. Others (the Greeks) will sculpt bronze and marble, plead cases and map the stars better:</p>
      ${poem(6, 851, 853, "你,罗马人,要记得以权力统治万民(这些将是你的技艺),要把惯例加于和平之上,宽恕被征服者,并对骄傲者作战到底。")}
      ${scanned('6.853')}
      <p>The four “arts” are the plaques in the figure. The last pair, ${la("parcere subiectis et debellare superbos")}, sets mercy against conquest in perfect balance (<b>parallelism</b>; two infinitives, each with its object). Hold on to it: at the end of the poem, Aeneas faces a conquered enemy who begs to be spared.</p>`,
    cam: { target: [ST.parade, 2.4, 0], az: -8, el: 16, dist: 42 }, lit: 'artes', look: {}, scene: 'parade',
    fig: "罗马的技艺",
  },
  {
    kicker: '5.4', title: "拉丁姆:拉提努斯、图尔努斯与卡米拉", sub: "《埃涅阿斯纪》7.45–58,783–792,803–817",
    body: `
      <p class="lede">Book 7 opens the second half with a second invocation and introduces the people of Italy: an old king, a proud rival and a warrior woman.</p>
      ${poem(7, 45, 49, "拉提努斯国王已经年迈,在漫长的和平中治理着田野和城市。我们听说他是法乌努斯与劳伦图姆的仙女玛里卡所生;皮库斯是法乌努斯的父亲,而他称你,萨图恩,为自己的祖先;你是这血脉最初的奠基者。")}
      <p>Latinus has no son; his only daughter, Lavinia, is courted by many, ${la("ante alios pulcherrimus omnis Turnus")}, “Turnus most handsome before all others,” favored by the queen. But portents of the gods stand in the way (7.58).</p>
      <p>In the catalogue of Italian warriors, Turnus (blue) is ${la("toto vertice supra")}, taller by a whole head, his helmet crested with the <b>Chimaera</b> breathing fire, and his shield showing <b>Io</b>, the girl loved by Jupiter and turned into a heifer, hated and hounded by Juno: images of fire and of Juno’s anger, both apt. The catalogue ends with Camilla (red):</p>
      ${poem(7, 805, 811, "一位女战士,她不曾让女人的双手习惯于密涅瓦的纺锤或羊毛篮,而是一位少女,经受了战斗的磨炼,脚步之快胜过风。她能飞过未割的谷穗顶端,而不伤及嫩穗,或者在大海中间行走,悬在汹涌的浪头上,而不沾湿她轻快的脚底。")}
      <p>The figure shows the <b>hyperbole</b> of lines 808–809: she runs across the tops of the grain without bending a stalk. Notice the contrast built with ${la("non … sed")}: not the distaff and wool baskets of a Roman woman’s work, but war.</p>`,
    cam: { target: [ST.latium, 1.6, 0], az: 10, el: 16, dist: 31 }, lit: 'camilla', look: {}, scene: 'latium',
    fig: "卡米拉越过谷穗",
  },
  {
    kicker: '5.5', title: "卡米拉的故事", sub: "《埃涅阿斯纪》11.532–594",
    body: `
      <p class="lede">As Camilla rides into battle, Diana tells her nymph Opis the story of the girl’s childhood: why the goddess loves her, and why she will die.</p>
      <p>Her father Metabus, driven from the town of Privernum, fled with his infant daughter through enemies until the flooding river Amasenus blocked his way. Afraid to swim with her, he tied her to his spear:</p>
      ${poem(11, 556, 563, "他用巨大的右手掂着它,对天空这样说:“仁慈的女神,林间的耕耘者,勒托之女,我,她的父亲,亲自把这个女孩许给你做侍女;她手握你的武器,最先逃离敌人,在空中作为一名祈求者。女神啊,我祈求你,接受她作为你的人,她现在被托付给了不定的微风。”他说完,收回手臂,投出旋转的投枪:河水发出声响,在奔涌的河上,可怜的卡米拉随着呼啸的标枪飞逃。")}
      <p>The figure follows the throw: the spear (red) arcs over the river with the child bound to it, and Metabus swims after it. Line 563 scans:</p>
      ${scanned('11.563')}
      <p>Look at ${la('infelix')} (563): the poet’s pity, looking ahead to her death. Diana’s story explains Camilla’s strangeness: raised in the wild on a mare’s milk, armed with a javelin as soon as she could walk, she wore a tiger skin instead of gold and a long robe, and refused every mother in Etruria who wanted her as a daughter-in-law, ${la("sola contenta Diana")} (582), content with Diana alone.</p>
      <p>Diana ends by grieving and promising revenge: whoever wounds Camilla’s sacred body will pay with his blood, ${la("Tros Italusque")}, Trojan or Italian (592). The gods take sides, but even Diana cannot stop fate (${la("fatis urgetur acerbis")}, 587).</p>`,
    cam: { target: [ST.camilla, 2.4, 0], az: 0, el: 26, dist: 40 }, lit: 'javelin', look: {}, scene: 'camilla',
    fig: "越过阿马塞努斯河",
  },
  {
    kicker: '5.6', title: "特洛伊人的命运已定", sub: "《埃涅阿斯纪》12.791–796,803–812,818–828",
    body: `
      <p class="lede">在最后的决斗之前,朱庇特终结了朱诺的战争。她让步了,只附一个条件,而诗决定了罗马将成为什么。</p>
      ${poem(12, 803, 806, "到此为止了。你已经能够驱赶特洛伊人越过陆地和海浪,点燃一场难以言说的战争,毁坏一个家庭,把婚歌与悲痛混在一起:我禁止你再尝试更多。")}
      <p>朱诺让步了(${la("cedo equidem")},818),只求一件事${la("pro Latio … pro maiestate tuorum")},为了拉丁姆,也为了朱庇特自己子民的伟大:</p>
      ${poem(12, 823, 828, "不要命令本土的拉丁人改变他们古老的名字,也不要让他们变成特洛伊人、被称作条克尔人,不要让人们改变语言或更换服饰。让拉丁姆存在,让阿尔巴的诸王世代相传,让一个因意大利人的勇气而强大的罗马民族存在:特洛伊已经倾覆,请让它连同它的名字一同倾覆下去。")}
      <p>图中呈现这笔交易:蓝色的牌子留下(拉丁姆、阿尔巴诸王、罗马民族、意大利人的勇气);红色的牌子沉没(特洛伊的名字、它的人民的名字、它的语言和服饰)。${la("sit … sint … sit")}的<b>首语重复</b>用3个愿望建起了罗马;最后一行重复${la("occidit, occideritque")},把特洛伊彻底埋葬。朱庇特同意了(第834–840行,在指定行数之外):特洛伊人将被同化,罗马人将说拉丁语。</p>
      <p>这是全诗对序诗中${la("genus unde Latinum")}(1.6)的回答:罗马在起源上是特洛伊的,在名字、语言和品格上是意大利的,而迦太基的女神朱诺与它和解了。</p>`,
    cam: { target: [ST.bargain - 3, 0.6, 0], az: 0, el: 40, dist: 28 }, lit: 'keep', look: {}, scene: 'bargain',
    fig: "留下的与沉没的",
  },
  {
    kicker: '5.7', title: "最后的决斗", sub: "《埃涅阿斯纪》12.919–952",
    body: `
      <p class="lede">全诗以埃涅阿斯站在战败的图尔努斯面前作结,后者乞求饶命。他做了什么,为什么这样做,是拉丁文学中争论最多的时刻。</p>
      ${poem(12, 919, 921, "图尔努斯犹豫之际,埃涅阿斯挥舞着致命的长矛,用眼睛选好时机,用全身的力量从远处把它投出。")}
      <p>长矛${la("atri turbinis instar")},像一道黑色旋风,穿过7层盾牌的边缘,又穿过他的大腿(图中,盾牌画有${M.LAYERS}层)。图尔努斯单膝跪倒。他乞求怜悯,或至少把他的遗体送还给他的父亲:${la("vicisti … tua est Lavinia coniunx, ulterius ne tende odiis")},“你赢了……拉维尼娅是你的妻子;不要把你的仇恨推得更远”(936–938)。</p>
      <p>埃涅阿斯犹豫了,这番话开始动摇他。随后他看见图尔努斯肩上的帕拉斯腰带(红色):那是图尔努斯在第10卷杀死年轻的帕拉斯时夺走的佩剑腰带,而埃涅阿斯曾答应保护帕拉斯。</p>
      ${poem(12, 945, 952, "他用眼睛饮下那些残酷悲痛的纪念物和战利品之后,被怒火点燃,愤怒中令人生畏:“你身上穿着我自己人的战利品,还想从我手中逃走吗?帕拉斯,是帕拉斯用这一击把你献祭,从你有罪的血中讨回惩罚。”说着,他把剑埋进面前那人的胸膛,怒火燃烧;图尔努斯的四肢因寒冷而松弛,他的生命带着一声呻吟,满怀怨愤地逃入阴影。")}
      ${scanned('12.952')}
      <p>从两方面读这些证据。反对埃涅阿斯:${la("furiis accensus et ira terribilis")},这是<i>furor</i>的语言,而全诗曾在别人身上谴责过它;还有安喀塞斯的${la("parcere subiectis")}。支持他:对帕拉斯及其父亲埃万德的${la('pietas')},即复仇的义务。第951行重复了风暴中形容埃涅阿斯自己的话,${la("solvuntur frigore membra")}(1.92):全诗在开始的地方结束,一个人的四肢因恐惧而松垮。而最后一个词是${la('umbras')}。</p>`,
    cam: { target: [ST.duel - 2, 2.2, 0], az: 14, el: 12, dist: 34 }, lit: 'belt', look: {}, scene: 'duel',
    fig: "帕拉斯的腰带",
  },
];

export const PLATES = {
  road: { text: "第4至7卷中特洛伊人的路线:迦太基、西西里、库迈(冥界入口)、台伯河。", facts: () => [['places', String(M.PLACES.length)]] },
  places: { text: "第4至12卷的地点:蓝色是战争中的意大利人,红色是特洛伊人登陆之处。", facts: () => M.PLACES.map(p => [p.name, `第${p.book}卷`]) },
  towers: { text: "迦太基的塔楼,在女王陷入恋爱期间开了头又被搁置(4.86-88)。", facts: () => [['4.86', "non coeptae adsurgunt turres"]] },
  crane: { text: "与天齐平的起重机,闲置着:“pendent opera interrupta”(4.88-89)。", facts: () => [['4.89', "aequataque machina caelo"]] },
  youth: { text: "年轻人不再为战争训练,也不再修建港口和城垛(4.86-88)。", facts: () => [] },
  fama: { text: "法玛:起初渺小,边走边长,直到头藏进云里(4.175-177)。", facts: () => [['4.173', M.PATTERN['4.173'] + ' + ¯ ×'], ['4.181', M.PATTERN['4.181'] + ' + ¯ ×']] },
  eyes: { text: "眼睛、舌头、嘴巴和耳朵,与她的羽毛一样多(4.181-183)。图中只画出一部分。", facts: () => [["画出的眼睛", String(M.EYES)], ["画出的舌头", String(M.TONGUES)]] },
  cities: { text: "她坐在屋顶和高塔上,吓得大城市惊恐不安(4.186-187)。", facts: () => [] },
  didoSpeech: { text: "狄多的发言,4.305-330,每行一根柱子。红色:带问句的诗行。", facts: () => [['lines', String(M.DIDO_SP.length)], ['questions', String(M.QUESTIONS.length)]] },
  aeneasSpeech: { text: "埃涅阿斯的回答,4.333-361。蓝色:诉诸命运、诸神或意大利的诗行。", facts: () => [['lines', String(M.AEN_SP.length)], ["最后的话", "Italiam non sponte sequor"]] },
  grove: { text: "悲悼之野中因爱而死之人的树林(6.440-444)。", facts: () => [] },
  sychaeus: { text: "西凯乌斯,狄多的第一任丈夫,他“回报她的爱”(6.474)。", facts: () => [] },
  didoShade: { text: "狄多的幽灵一言不发地转身离去,像燧石或玛尔佩苏斯的岩石一样坚硬(6.469-471)。", facts: () => [['6.469', M.PATTERN['6.469'] + ' + ¯ ×']] },
  aeneasShade: { text: "埃涅阿斯流着泪恳求:“invitus, regina, tuo de litore cessi”(6.460)。", facts: () => [] },
  moon: { text: "明喻:就像人看见,或以为看见,新月从云间升起(6.453-454)。", facts: () => [] },
  parade: { text: "未来罗马人的灵魂,从罗慕路斯到奥古斯都(6.756-886)。", facts: () => [['shown', M.PARADE.join(', ')]] },
  augustus: { text: "奥古斯都·凯撒,divi genus,他将再次建立黄金时代(6.791-794)。", facts: () => [['6.792', "奥古斯都·凯撒,divi genus"]] },
  anchises: { text: "安喀塞斯在冥界的一座土丘上向儿子展示将要到来的罗马人(6.752-755)。", facts: () => [] },
  artes: { text: "罗马的技艺:统治万民,把惯例加于和平之上,宽恕被征服者,对骄傲者作战到底(6.851-853)。", facts: () => [['6.851', M.PATTERN['6.851'] + ' + ¯ ×'], ['6.853', M.PATTERN['6.853'] + ' + ¯ ×']] },
  turnus: { text: "图尔努斯,鲁图利人的国王,头盔上饰有喀迈拉,盾牌上画着伊俄(7.783-792)。", facts: () => [] },
  field: { text: "她从上面跑过却不伤及嫩穗的未割谷物(7.808-809)。", facts: () => [] },
  camilla: { text: "卡米拉,沃尔斯奇人的首领:一位战士,而不是纺羊毛的人(7.803-807)。", facts: () => [] },
  amasenus: { text: "泛滥的阿马塞努斯河,挡住了梅塔布斯的去路(11.547-549)。", facts: () => [] },
  metabus: { text: "梅塔布斯,普里韦尔努姆被流放的国王,他游过河追赶自己的女儿(11.539-566)。", facts: () => [] },
  javelin: { text: "长矛,襁褓中的婴儿裹在软木树皮里,绑在矛的中部(11.552-555)。", facts: () => [['11.563', M.PATTERN['11.563'] + ' + ¯ ×']] },
  vow: { text: "梅塔布斯把女儿许给狄安娜做侍女(11.557-560)。", facts: () => [] },
  keep: { text: "朱诺请求保留的:拉丁人的名字、语言和服饰,阿尔巴诸王,一个因意大利人的勇气而强大的罗马民族(12.823-827)。", facts: () => M.KEEP.map(w => ['stays', w]) },
  lose: { text: "沉没的:“occidit, occideritque sinas cum nomine Troia”(12.828)。", facts: () => M.LOSE.map(w => ['falls', w]) },
  aeneasDuel: { text: "犹豫的埃涅阿斯,随后看见了腰带(12.938-946)。", facts: () => [] },
  turnusDuel: { text: "单膝跪地的图尔努斯,一名乞求者(12.926-938)。", facts: () => [] },
  shield: { text: "长矛穿过的7层盾牌(12.924-925)。", facts: () => [['layers', String(M.LAYERS)]] },
  spearDuel: { text: "长矛像一道黑色旋风般飞去(12.923-924)。", facts: () => [] },
  belt: { text: "帕拉斯的腰带,帕拉斯在第10卷中被图尔努斯杀死。埃涅阿斯看见它,便杀了图尔努斯(12.941-950)。", facts: () => [['12.952', M.PATTERN['12.952'] + ' + ¯ ×']] },
};
