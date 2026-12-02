// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library); every English translation is written for Atlas, literal
// enough to check word by word, and says so. Scansions come from model.js (checked by ../meter.js).
import * as M from './model.js';
import { ST, geoAt, ROW_Y } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "译文为Atlas而作。";
// numbered lines of Latin, then the source; en: an Atlas translation under them
const poem = (ls, s, en) => `<ol class="passage" start="${ls[0].n}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${ls.map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(s)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const L = (b, a, z) => M.T && Array.from({ length: z - a + 1 }, (_, i) => ({ n: a + i, text: M.T[`${b}.${a + i}`] }));
const VG = (b, a, z) => `维吉尔,<i>埃涅阿斯纪</i> ${b}.${a}–${z}(拉丁文图书馆)。${AT}`;
// a scansion written out: syllables in their feet, long ¯ and short ˘, elisions struck
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => `${r.syl[i].t}`).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };
const p4 = M.PATTERN['1.1'];

export const PAGES = [
  {
    kicker: "第 4 章", title: "《埃涅阿斯纪》：第 1 卷和第 2 卷", sub: "史诗开篇:武器、风暴、一位女王和一匹马",
    body: `
      <p class="lede">Vergil’s <i>Aeneid</i> is the story of how a defeated Trojan prince, Aeneas, carried his family, his people and his gods from burning Troy to Italy, where his descendants would found Rome.</p>
      <p>Vergil (70–19 BCE) wrote it in the last decade of his life, under the emperor Augustus, who claimed descent from Aeneas through Aeneas’s son Iulus. The poem is a foundation legend with a political point: the Romans were fated to rule, and Augustus was the fate fulfilled. Vergil left it unfinished at his death; it has twelve books, about ten thousand lines of dactylic hexameter.</p>
      <p>The figure follows the voyage. Book 1 opens near the end of it, <i>in medias res</i>: the Trojans have sailed from Sicily for Italy when Juno sends a storm that throws them onto the coast of Africa, by Carthage. There Aeneas tells Queen Dido the story so far: the fall of Troy (Book 2) and seven years of wandering (Book 3). The red line is that story laid out in order, from Troy round Greece and Sicily to Carthage, then on to Cumae and the Tiber.</p>
      <p>This chapter reads the required lines from Books 1 and 2 (CED Unit 4): the opening (1.1–33), the storm (1.88–107), Queen Dido (1.496–508), and Laocoön and the horse (2.40–56, 201–249). With them come the tools for reading verse: <b>dactylic hexameter</b>, <b>elision</b>, the <b>caesura</b>, and Vergil’s word order. Unit 4 also has three Teacher’s Choice poetry readings; the last chapter of this book reads poetry at sight.</p>
      <p>On the AP exam, Vergil is half the syllabus: a short set and a long set of multiple-choice questions on required lines, and Free-Response Questions 1–3 may use him (one or more of them always will, since no exam uses only one author for those three).</p>`,
    cam: { target: geoAt(18.3, 38.8, 0), az: 0, el: 64, dist: 34 }, lit: 'voyage', look: {}, scene: 'voyage',
    fig: "从特洛伊到拉丁姆的航程",
  },
  {
    kicker: '4.4', title: "序诗:“武器与人”", sub: "《埃涅阿斯纪》1.1–11:主题、呼告、提问",
    body: `
      <p class="lede">An epic opens with a <b>proem</b>: the poet names his subject and calls on a Muse to tell it. Vergil’s first two words are his subject: ${la("arma virumque")}, “arms and the man.”</p>
      ${poem(M.PROEM, VG(1, 1, 11), "我歌唱武器与那个人,他最先因命运而流亡,从特洛伊的海岸来到意大利和拉维尼亚的海滨,在陆地和深海上饱受颠簸,这是因为诸神的力量,因为凶狠的朱诺那念念不忘的怒气,他在战争中也历尽艰辛,直到他建起一座城市,把他的诸神带到拉丁姆;拉丁种族、阿尔巴的先祖和崇高罗马的城墙都由此而来。缪斯啊,请为我追忆起因:她的神性受了什么冒犯,或是为什么而伤心,诸神的王后竟驱使一个以虔敬著称的人经受这么多灾难,面对这么多劳苦?天上的心灵中也有如此巨大的愤怒吗?")}
      <p>Read it as three movements, lit in turn on the leaf:</p>
      <ul>
        <li><b>The subject</b> (lines 1–7, red): ${la('arma')} looks to the war poetry of Homer’s <i>Iliad</i>, ${la('virum')} to the wandering man of the <i>Odyssey</i>. One relative clause, ${la("qui primus …")}, runs on for seven lines and ends on ${la("altae moenia Romae")}, “the walls of lofty Rome”: the whole poem’s goal is its last word.</li>
        <li><b>The invocation</b> (line 8, blue): ${la("Musa, mihi causas memora")}. Vergil asks the Muse not for the story but for its <i>causes</i>.</li>
        <li><b>The question</b> (line 11, red): ${la("Tantaene animis caelestibus irae?")} The proem ends on a question about the gods that the poem never fully answers.</li>
      </ul>
      <p>Two words to watch from the start. ${la("fato profugus")}: Aeneas is “an exile <i>by fate</i>,” driven by a plan bigger than he is. ${la("insignem pietate virum")}: a man “outstanding in <i>pietas</i>,” the Roman duty to gods, country and family. Juno’s anger against a dutiful man is the problem the poem sets.</p>
      <p><i>On the exam:</i> a question may ask what ${la('cano')} or ${la("Musa")} signals (the conventions of epic), or what ${la('fato')} contributes (Aeneas’s journey is fated, not chosen).</p>`,
    cam: { target: [ST.proem, 3.4, 0], az: 0, el: 6, dist: 42 }, lit: 'proem', look: {}, scene: 'proem',
    fig: "序诗,1.1–11",
  },
  {
    kicker: '4.4', title: "扬抑抑格六音步", sub: "长音节与短音节,每行6个音步",
    body: `
      <p class="lede">Latin verse is built from the <b>length</b> of syllables, not their stress. Every line of the <i>Aeneid</i> is a <b>dactylic hexameter</b>: six feet, each a <b>dactyl</b> (long, short, short: ¯ ˘ ˘) or a <b>spondee</b> (long, long: ¯ ¯).</p>
      <p>In the figure each syllable is a block, a long one twice as wide as a short (red long, paper short). So a dactyl and a spondee are the same width, and the line has an even beat of six. The rules of the line:</p>
      <ul>
        <li>Feet 1–4: dactyl or spondee, the poet’s choice.</li>
        <li>Foot 5: almost always a dactyl (¯ ˘ ˘).</li>
        <li>Foot 6: two syllables, the first long; the last may be long or short (it counts as long). So every line ends ¯ ˘ ˘ | ¯ ×, the “shave and a haircut” cadence.</li>
      </ul>
      <p>A syllable is <b>long</b> if:</p>
      <ul>
        <li><b>by nature</b>: its vowel is long (the ${la('ā')} of ${la('canō')}), which you learn with the word or its ending;</li>
        <li>it holds a <b>diphthong</b>: ae, oe, au (${la("Troiae")}, ${la('saevae')});</li>
        <li><b>by position</b>: its vowel is followed by two consonants, in the same word or across a word break (${la("Arma")}: the a before r-m). x and z count as two; h counts as none; qu counts as one.</li>
      </ul>
      <p>A vowel before another vowel in the same word is short (the ${la('i')} of ${la("Lavinia")}). A mute and a liquid (p, b, t, d, c, g + l or r) together may leave the syllable short or make it long (${la('patres')}).</p>
      <p>Line 1, scanned (top row):</p>
      ${scanned('1.1')}
      <p>That is ${M.feetOf('1.1').slice(0, 5).join(', ')}, then the final foot: ${M.nDactyls('1.1')} dactyls and the rest spondees. Count to check: a line has 12 syllables plus one for every dactyl, so line 1, with ${M.nDactyls('1.1')} dactyls, has ${12 + M.nDactyls('1.1')} syllables.</p>
      <p><i>On the exam:</i> you will be asked for the pattern of the first four feet of a line (as ${la(p4.slice(0, 4).split('').join(''))} for line 1: D for dactyl, S for spondee) or to scan a line in Free-Response Question 1. Start from the end: the last five syllables are ¯ ˘ ˘ ¯ ×, which leaves only the first four feet to work out.</p>`,
    cam: { target: [ST.meter - 0.4, 2.4, 0], az: 0, el: 8, dist: 42 }, lit: 'hexameter', look: {}, scene: 'meter',
    fig: "第1.1行,按长短方块排列",
  },
  {
    kicker: '4.4', title: "元音省略与停顿", sub: "这一行吞掉什么,在哪里换气",
    body: `
      <p class="lede">Two more features let you scan any line: <b>elision</b>, where a syllable disappears, and the <b>caesura</b>, a pause where a word ends inside a foot.</p>
      <p><b>Elision</b>: when a word ends in a vowel, a diphthong or a vowel + m, and the next word begins with a vowel or h, the first word’s last syllable is swallowed and not counted. Line 3 has two in a row (second row, the ghost blocks above the line):</p>
      ${poem(M.T && [{ n: 3, text: M.T['1.3'] }], VG(1, 3, 3).replace('3–3', '3'), "在陆地上也在深海上饱受颠簸")}
      ${scanned('1.3')}
      <p>${la("multum ille et")} is read ${la("mult’ ill’ et")}: the -um of ${la('multum')} and the -e of ${la('ille')} vanish, and what is left of each word (${la('mult-')}, ${la('ill-')}) is long by position. Scanning skips the elided syllable entirely: always mark elisions first, then count.</p>
      <p>The <b>caesura</b> is a word end inside a foot, usually the third (the red post in each row). After a long syllable it is <b>strong</b>, after the first short of a dactyl <b>weak</b>. In line 1 it falls after ${la('cano')}: “Arma virumque cano, ‖ Troiae qui primus ab oris.” A caesura often marks a pause in sense, so the two halves of the line can be weighed against each other. Line 33, which closes the opening, pivots the same way:</p>
      ${poem([{ n: 33, text: M.T['1.33'] }], VG(1, 33, 33).replace('33–33', '33'), "建立罗马民族,竟是如此沉重的负担!")}
      ${scanned('1.33')}
      <p>Three spondees in four feet make the line heavy and slow, the sound of ${la("tantae molis")}, “so great a burden.” Meter can mirror meaning: spondees for weight, effort or solemnity; dactyls for speed. Say what the rhythm does, not only what it is.</p>`,
    cam: { target: [ST.meter - 0.4, 2.2, 0], az: -8, el: 14, dist: 42 }, lit: 'elision', look: {}, scene: 'meter',
    fig: "1.3和1.33中的元音省略与停顿",
  },
  {
    kicker: '4.4', title: "语序:读懂维吉尔的一行诗", sub: "连接词语的是词尾,而不是位置",
    body: `
      <p class="lede">In Latin poetry, an adjective may stand far from its noun. The endings say what goes with what: an adjective agrees with its noun in gender, number and case.</p>
      <p>Line 4 has two noun–adjective pairs, and they cross:</p>
      ${poem([{ n: 4, text: M.T['1.4'] }], VG(1, 4, 4).replace('4–4', '4'), M.ORDER_EN)}
      <ul>
        <li>${la("saevae … Iunonis")} (red, A): both genitive singular feminine, “of savage Juno.”</li>
        <li>${la("memorem … iram")} (blue, B): both accusative singular feminine, “the mindful anger,” the object of ${la('ob')}.</li>
      </ul>
      <p>The order is A B A B: <b>interlocking word order</b>, or <b>synchysis</b>. The arches in the figure join each pair. The effect: Juno and her anger are woven into one another, as if she <i>is</i> her anger.</p>
      <p>Its mirror is <b>chiasmus</b>, A B B A, which sets two pairs against each other. And Vergil often frames a line with a pair, adjective first and noun last, so the line holds the picture between them: ${la("Tantae molis erat Romanam condere gentem")} delays ${la('gentem')} until the end, where ${la("Romanam … gentem")} lands with full weight.</p>
      <p><b>How to read a line:</b> find the verb; find its subject (nominative) and object (accusative); then match every adjective to a noun by its ending, ignoring where it stands. In ${la("vi superum saevae memorem Iunonis ob iram")}: ${la('superum')} is genitive plural (an old form of ${la('superorum')}), “of the gods,” going with ${la('vi')}.</p>
      <p><i>On the exam:</i> “In line 4, ${la('saevae')} modifies …” or “the word order in line 4 emphasizes …”. Check case, number and gender, not position; a nearby noun in the wrong case is the usual trap.</p>`,
    cam: { target: [ST.order, 1.4, 0], az: 0, el: 34, dist: 25 }, lit: 'pairA', look: {}, scene: 'order',
    fig: "第1.4行:2对词,交错相扣",
  },
  {
    kicker: '4.4', title: "朱诺的怒气与迦太基", sub: "《埃涅阿斯纪》1.12–33:向缪斯请求的起因",
    body: `
      <p class="lede">The Muse answers at once. There was an ancient city, Carthage, that Juno loved above all lands, and she had heard that a race of Trojan blood would one day overthrow it.</p>
      ${poem(L(1, 12, 22), VG(1, 12, 22), "从前有一座古城(推罗移民占据着它),迦太基,与意大利和遥远的台伯河口隔海相对,财富丰饶,在战争的事业上极其凶猛,据说朱诺在所有土地中独独钟爱它,萨摩斯岛排第二;这里有她的武器,这里有她的战车;就在那时,女神就打算并培育它,要让它成为列国的主宰,如果命运以某种方式允许的话。但她听说,有一支特洛伊血统的后裔正在产生,有朝一日会推翻推罗人的城堡;从它将来一个统治广阔、在战争中骄傲的民族,去毁灭利比亚:命运就是这样纺织的。")}
      <p>On the map, Carthage (red) faces Italy across the sea: ${la("Italiam contra")}. To a Roman reader the prophecy had already come true. Rome fought Carthage in the three Punic Wars (264–146 BCE) and destroyed it in 146 BCE. Vergil’s Juno is fighting history itself.</p>
      <p>Lines 23–28 give her older grudges: the Trojan War she fought for the Greeks, the <b>judgment of Paris</b> (he gave the prize for beauty to Venus, not to her: ${la("iudicium Paridis spretaeque iniuria formae")}, “the judgment of Paris and the insult to her scorned beauty”), and Ganymede, the Trojan boy taken to be Jupiter’s cupbearer. So she keeps the Trojans ${la("iactatos aequore toto")}, “tossed over the whole sea,” far from Latium, and the opening closes on line 33: ${la("Tantae molis erat Romanam condere gentem")}.</p>
      <p>Notice the structure: the proem asked a question (${la("Tantaene animis caelestibus irae?")}); these lines answer it with causes, and line 33 sums up the cost. The gods drive the plot.</p>`,
    cam: { target: geoAt(12.5, 38.5, 0), az: 0, el: 60, dist: 20 }, lit: 'stops', look: {}, scene: 'voyage',
    fig: "迦太基,面对意大利",
  },
  {
    kicker: '4.5', title: "风暴", sub: "《埃涅阿斯纪》1.88–107:埃涅阿斯希望自己死在特洛伊",
    body: `
      <p class="lede">朱诺收买风神埃奥鲁斯去摧毁舰队。维吉尔让风暴就发生在词语的声音与次序里。</p>
      ${poem(L(1, 88, 101), VG(1, 88, 101), "突然间,云层从特洛伊人眼前夺走了天空和日光;黑夜笼罩着海面。天极雷鸣,上方的空中频频闪着火光,一切都以迫在眼前的死亡威胁着众人。埃涅阿斯的四肢顿时因寒冷而松软:他呻吟着,向星辰伸出双掌,说出这样的话:“啊,3倍、4倍有福的人,他们命中注定在父亲们的眼前,死在特洛伊高高的城墙下!啊,廷达瑞俄斯之子狄俄墨得斯,达那安人中最勇敢的!难道我不能倒在伊利昂的平原上,死在你的右手下,把这条命倾洒出去吗?在那里,凶猛的赫克托耳倒在阿喀琉斯的兵器下,巨大的萨尔佩冬倒在那里,西摩伊斯河在那里卷起并在浪下滚动那么多人的盾牌、头盔和勇敢的躯体?”")}
      <p>我们第一次看见这位英雄,并不英勇。${la("solvuntur frigore membra")}:他的四肢因恐惧的寒意而松垮。他说的第一句话是希望自己死在特洛伊,${la("O terque quaterque beati")},“啊,3倍、4倍有福的人”(呼应荷马<i>奥德赛</i>第5卷中风暴里的奥德修斯)。这个有${la('pietas')}的人也是个绝望的人;维吉尔让我们看见这两面。</p>
      ${poem(L(1, 102, 107), VG(1, 102, 107), "他刚抛出这样的话,一阵北风呼啸而来,迎面击中风帆,把浪涛掀向星辰。船桨折断了;接着船头转向,把船侧让给海浪;随后,一座陡峭的水山堆积而来。有些人悬在浪尖;另一些人,张开的大海在浪与浪之间敞开了地面;巨浪夹着沙子翻腾。")}
      <p>图中,风(蓝色)从4个方向袭来,船在摇晃,巨浪(红色)升起。第105行以一个单音节词${la('mons')}结尾,这在六音步诗中很少见:整行诗轰然砸在它身上。格律划分如下:</p>
      ${scanned('1.105')}
      <p>寻找CED指出的修辞手法:<b>头韵</b>(${la('procella')}、${la('prora')}、${la('praeruptus')}中的p)、<b>夸张</b>(${la("fluctus ad sidera tollit")}:“把浪涛掀向星辰”),以及生动的现在时(${la("franguntur, avertit, dat, insequitur")}),让读者仿佛置身甲板。</p>`,
    cam: { target: [ST.storm, 1.6, 0], az: 14, el: 18, dist: 48 }, lit: 'wave', look: {}, scene: 'storm',
    fig: "风暴,1.102–105",
  },
  {
    kicker: '4.5', title: "女王狄多:狄安娜明喻", sub: "《埃涅阿斯纪》1.496–508",
    body: `
      <p class="lede">Shipwrecked at Carthage, Aeneas sees the queen for the first time, through a <b>simile</b>: Dido walks among her people as the goddess Diana leads her dancers.</p>
      ${poem(M.DIDO, VG(1, 496, 508), "女王狄多,容貌最美,走向神庙,一大群年轻人簇拥在她周围。就像在欧罗塔斯河畔或辛图斯山的山脊上,狄安娜带领她的舞蹈,随着她,成千上万的山中仙女从这边和那边聚拢;她肩上背着箭袋,走起路来比所有女神都高大:乐趣掠过勒托那沉默的心:狄多就是这样,她就这样快乐地走在他们中间,督促着工程和她未来的王国。然后在女神的门前,在神庙的拱顶下,被武器环绕,倚着高高的王座,她坐了下来。她向人们颁布法律和规则,把工程的劳作公平地分派,或是抽签决定。")}
      <p>The simile is framed by ${la("qualis … talis")}, “as … so” (the arch in the figure). Everything between them is about Diana: the dance, the thousand nymphs, the quiver, her mother Latona’s silent joy. Then ${la("talis erat Dido")} turns it onto the queen.</p>
      <p>What carries over: Diana is a virgin goddess of the hunt, tall, admired, at the center of a crowd. Dido is a widow who has sworn loyalty to her dead husband, a leader whom her people follow. The simile praises her poise and authority, and it is unsettling too: Diana is the goddess who refused love. Readers of Book 4 know what Venus is about to do to this queen.</p>
      <p>Lines 507–508 show her at work: ${la("iura dabat legesque viris")}, she gives laws and divides the labor fairly. Dido is a founder, building a city as Aeneas must; the poem sets the two side by side.</p>
      <p><i>On the exam:</i> “The simile in lines 498–502 compares …” (Dido to Diana) and “What does the comparison suggest about Dido?” (her beauty, dignity and command). Find the frame words: ${la('qualis')}/${la('talis')}, ${la('velut')}, ${la('ut')}, ${la('sic')}.</p>`,
    cam: { target: [ST.simile, 1.5, 0], az: 0, el: 22, dist: 36 }, lit: 'simile', look: {}, scene: 'simile',
    fig: "qualis Diana … talis Dido",
  },
  {
    kicker: '4.6', title: "拉奥孔:“我害怕希腊人”", sub: "《埃涅阿斯纪》2.40–56",
    body: `
      <p class="lede">第2卷是埃涅阿斯亲口向狄多讲述的特洛伊最后一夜。希腊人已经驶走,留下一匹巨大的木马。祭司拉奥孔从城堡跑下来,要阻止他的同胞把它拉进城。</p>
      ${poem(M.LAOC, VG(2, 40, 56), "在那里,首先是拉奥孔,身后跟着一大群人,从城堡顶上怒气冲冲地跑下来,远远地喊道:“可怜的公民们,这是何等的疯狂?你们相信敌人已经驶走了吗?或者你们认为达那安人的任何礼物没有诡计?奥德修斯就是这样为人所知的吗?要么阿开奥斯人藏在这木头里,要么这机器是为了对付我们的城墙而造,为了窥视我们的家宅,从上面压向城市,要么还藏着某种欺骗;特洛伊人,不要相信这匹马。无论它是什么,即使达那安人带来礼物,我也害怕。”他这样说完,使出巨大的力气,把一支巨大的长矛投向它的侧面,投进那野兽带着榫接弯曲的肚子里。它颤抖着立在那里,腹部受击,空洞的洞穴发出回响,发出一声呻吟。而如果诸神的命运、如果我们的心智没有走上歧路,他本已促使我们用铁器捣毁阿尔戈斯人的藏身之处,特洛伊现在就还会屹立,而你,普里阿摩斯高高的城堡,也会留存。")}
      <p>拉奥孔的发言是一连串急切的问句,以及一个由各种可能性构成的<b>三重并列</b>,${la("aut … aut … aut")}(第45–48行),最后落在人人记得的那句:${la("timeo Danaos et dona ferentis")},“即使希腊人带来礼物,我也害怕。”(${la('ferentis')}是宾格复数分词,= ${la('ferentes')};这里的${la('et')}表示“即使”。)</p>
      <p>他的长矛(图中红色)击中马的侧面,马颤抖,空洞的肚子发出轰鸣:${la("insonuere cavae gemitumque dedere cavernae")}。重复的硬音c和隆隆的${la("-ere … -ere")}造出了空心木头的声音;里面,看不见的(蓝色),是等待的希腊人。真相被<i>听见了</i>,却被无视。</p>
      <p>第54–56行是一个<b>与事实相反的条件句</b>:${la("si … fuisset, impulerat … staret … maneres")},“如果我们的心智没有走上歧路,他本已促使我们……;特洛伊现在就还会屹立。”而最后一行转而直接呼唤城堡本身,${la("Priamique arx alta maneres")}:<b>顿呼</b>,这是多年后讲述这个故事的人的悲痛。</p>`,
    cam: { target: [ST.horse - 2, 2.6, 0], az: 12, el: 14, dist: 34 }, lit: 'spear', look: {}, scene: 'horse',
    fig: "拉奥孔的长矛插在马身上",
  },
  {
    kicker: '4.6', title: "巨蛇,以及城墙内的木马", sub: "《埃涅阿斯纪》2.201–249",
    body: `
      <p class="lede">Then a portent: two serpents swim from Tenedos, kill Laocoön’s two sons and Laocoön himself, and glide to the temple of Minerva. The Trojans read it as punishment for striking the sacred horse, and haul it in.</p>
      ${poem(L(2, 201, 212), VG(2, 201, 212), "拉奥孔被抽签选为海神尼普顿的祭司,正在庄严的祭坛前献祭一头巨大的公牛。可是看啊,从特涅多斯岛,穿过平静的深海(我讲述时不寒而栗),一对巨蛇盘着巨大的圈,倚着海面,并排游向海岸;它们的胸膛在浪中高高扬起,血红的冠冕高出水面;身体的其余部分在后面掠过海面,把巨大的脊背弯成盘圈。海水翻着泡沫,声音响起;此刻它们已经抵达田野,燃烧的眼睛里充满血与火,用颤动的舌头舔着发出嘶嘶声的嘴巴。我们吓得面无血色,四散奔逃。")}
      <p>Vergil makes you hear them: ${la("sibila lambebant linguis vibrantibus ora")}, the hissing s and l of “licking their hissing mouths with quivering tongues.” The snakes are a portent, and the Trojans misread it, as the gods intend.</p>
      ${poem(L(2, 234, 245), VG(2, 234, 245), "我们凿穿城墙,敞开城市的防御。众人都束紧腰带准备干活,在它脚下装上滑动的轮子,在它的脖子上拉紧麻绳;这架致命的机器爬上城墙,腹中怀满武器。围着它,男孩和未婚的少女唱着神圣的歌,欢喜地用手触摸绳索;它向上移动,威胁地滑入城市中央。啊,祖国,啊,伊利昂,诸神的家园,达耳达尼亚人在战争中闻名的城墙!就在城门的门槛上,它4次停住,4次它腹中的武器发出声响;可我们仍然不顾一切,盲目发狂,把这不祥的怪物安放在神圣的城堡上。")}
      <p>The figure follows lines 234–245: the Trojans break their own wall, children sing as they haul, and at the gate the horse halts ${M.HALTS} times, the arms clanging inside each time (red), ${la("quater ipso in limine portae substitit atque utero sonitum quater arma dedere")}. Four warnings, and ${la("instamus tamen immemores caecique furore")}: “we press on nonetheless, heedless and blind with madness.”</p>
      <p><b>Dramatic irony</b> drives the whole scene: the reader, and the narrator, know what is in the horse. Note how Vergil keeps calling it a ${la('machina')} and a ${la('monstrum')}, and how the children’s joy (${la('gaudent')}) sits beside ${la('fatalis')}. Then Cassandra, fated never to be believed, prophesies in vain (2.246–247), and the Trojans spend their last day decking the temples with festive garlands.</p>
      <p><i>On the exam:</i> a long set on these lines may ask about the sound effects (${la('sibila')}), the portent and how the Trojans read it, the apostrophe ${la("o patria")}, or the meaning of ${la("fatalis machina")}. For the short essay, the Trojans’ blindness is a strong claim: support it with ${la("immemores caecique furore")} and the four ignored halts.</p>`,
    cam: { target: [ST.walls, 2.4, 0], az: 26, el: 20, dist: 42 }, lit: 'halts', look: {}, scene: 'walls',
    fig: "城门口的4次停顿",
  },
];

const n0 = n => String(n);
export const PLATES = {
  voyage: { text: "埃涅阿斯从特洛伊到拉丁姆的路线,按事件顺序:第2和第3卷是他在迦太基向狄多讲述的故事,出现在第1卷中。", facts: () => [['stops', n0(M.STOPS.length)], ["第1卷", "风暴,到迦太基"]] },
  stops: { text: "特洛伊人登陆之处:色雷斯、提洛岛、克里特、斯特罗法得斯群岛、亚克兴、布特罗图姆和西西里(第3卷),迦太基(第1卷),库迈(第6卷),台伯河(第7卷)。", facts: () => [['red', "迦太基"], ['blue', "特洛伊"]] },
  fleet: { text: "埃涅阿斯的船。他出发时有20艘船(1.381);风暴之后,他在利比亚海岸召集了7艘(1.170)。", facts: () => [['ships', "开始时20艘,风暴后聚在一起的有7艘"]] },
  proem: { text: "《埃涅阿斯纪》1.1-11:每行一根柱子,长度与这一行相同。主题在第1-7行,呼告在第8行,提问在第11行。", facts: () => [['lines', '11'], ["开头的词", "arma virumque cano"]] },
  poet: { text: "诗人用第一人称说话:“cano”,我歌唱。《埃涅阿斯纪》的叙述者很少说“我”;一旦说了,就很重要。", facts: () => [['verb', "cano,第一人称单数现在时"]] },
  muse: { text: 'The Muse: the goddess of poetry whom an epic poet invokes. Vergil asks her for causes.', facts: () => [['line', "8:Musa, mihi causas memora"]] },
  hexameter: { text: "每个方块是一个音节;长方块是短方块的2倍宽,所以一个扬抑抑格(¯ ˘ ˘)和一个扬扬格(¯ ¯)占同样的空间。", facts: () => M.ROWS.map(r => [r.k, M.PATTERN[r.k] + ' + ¯ ×']) },
  elision: { text: "被省略的音节:词末的元音或元音+m,被下一个词开头的元音吞掉。它们不计入。", facts: () => M.ROWS.map(r => [r.k, M.SCAN[r.k].elided.map(e => e.t).join(', ') || 'none']) },
  caesura: { text: "停顿:音步中间一个词的结束处,这里在第3个音步。长音节之后为强,短音节之后为弱。", facts: () => M.ROWS.map(r => [r.k, M.SCAN[r.k].caesura ? `第${M.SCAN[r.k].caesura.foot}音步,${M.SCAN[r.k].caesura.kind}` : 'none']) },
  beat: { text: "读者的节拍:每个音节一个标记,按时间朗读,长音节占短音节的2倍。", facts: () => [] },
  line14: { text: "《埃涅阿斯纪》1.4,按维吉尔的顺序排成词牌。是词尾,而不是位置,说明哪些词相配。", facts: () => [['translation', M.ORDER_EN]] },
  pairA: { text: "saevae … Iunonis:属格单数阴性。“凶狠的朱诺的”。", facts: () => [['order', "A B A B(synchysis,交错语序)"]] },
  pairB: { text: "memorem … iram:宾格单数阴性,是ob的宾语。“念念不忘的怒气”。", facts: () => [['order', "A B A B(synchysis,交错语序)"]] },
  sea: { text: "“Eripiunt subito nubes caelumque diemque”:云层夺走了天空和日光(1.88)。", facts: () => [] },
  ship: { text: "船:船桨折断,船头转向,把船侧让给海浪(1.104-105)。", facts: () => [['verbs', "franguntur, avertit, dat"]] },
  wave: { text: "praeruptus aquae mons:一座陡峭的水山。第105行以单音节词mons结尾。", facts: () => [['1.105', M.PATTERN['1.105'] + ' + ¯ ×']] },
  winds: { text: "埃奥鲁斯放出的风:欧鲁斯(东风)、诺图斯(南风)和阿非利库斯(西南风)一起冲出(1.85-86);阿奎罗(北风)击打风帆(1.102)。", facts: () => [] },
  diana: { text: "狄安娜:掌管狩猎的处女神,带着箭袋(pharetram … fert umero)。", facts: () => [['frame', 'qualis']] },
  nymphs: { text: "“mille secutae … oreades”:成千上万的山中仙女簇拥在她身后。", facts: () => [] },
  dido: { text: "狄多,迦太基的女王,在她的人民中间走向朱诺的神庙。", facts: () => [['frame', "talis erat Dido"]] },
  tyrians: { text: "“magna iuvenum stipante caterva”:一大群年轻人簇拥着狄多,就像仙女们簇拥着狄安娜。", facts: () => [] },
  simile: { text: "明喻的框架:qualis(如)… talis(就如)。两者之间的一切是狄安娜;之后是狄多。", facts: () => [['lines', '498-504']] },
  horse: { text: "木马,中空的,里面藏着希腊人(蓝色,透过马身可见)。", facts: () => [['2.45', "aut hoc inclusi ligno occultantur Achivi"]] },
  arx: { text: "特洛伊的城堡,拉奥孔从那里跑下来。", facts: () => [] },
  laocoon: { text: "拉奥孔,尼普顿的祭司:唯一反对木马的特洛伊人。", facts: () => [['2.49', "timeo Danaos et dona ferentis"]] },
  spear: { text: "拉奥孔的长矛击中马的侧面;空洞的肚子发出回响(2.50-53)。", facts: () => [['2.52', "stetit illa tremens"]] },
  walls: { text: "特洛伊的城墙,特洛伊人自己凿穿它,好把木马拉进来(2.234)。", facts: () => [] },
  horse2: { text: "“scandit fatalis machina muros feta armis”:致命的机器爬上城墙,腹中怀满武器(2.237-238)。", facts: () => [] },
  halts: { text: "木马在门槛处停了4次,每次里面的武器都响起来(2.242-243)。特洛伊人仍然向前。", facts: () => [['halts', n0(M.HALTS)]] },
  children: { text: "“pueri circum innuptaeque puellae sacra canunt funemque manu contingere gaudent”(2.238-239)。", facts: () => [] },
};
