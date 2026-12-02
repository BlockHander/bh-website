// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, Ovid, Metamorphoses 8); every English translation is
// written for Atlas, literal enough to check word by word, and says so. The project's facts and points are the CED's
// (Course Project, pp. 171-175; scoring guideline for FRQs 4 and 5; Exam Overview, p. 225), through model.js.
import * as M from './model.js';
import { ST, geoAt, ROW_Y } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "译文为Atlas而作。";
const poem = (a, b, en) => `<ol class="passage" start="${a}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${M.OV(a, b).map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`奥维德,<i>变形记</i> 8.${a}${b > a ? `–${b}` : ''}(拉丁文图书馆)。${AT}`)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => r.syl[i].t).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };
const P = M.PROJECT;

export const PAGES = [
  {
    kicker: "第 6 章", title: "拉丁语诗歌与课程项目", sub: "即席读诗、奥维德的代达罗斯与项目论文",
    body: `
      <p class="lede">最后一个单元有2个部分:更多的拉丁诗歌,由你的老师选定并即席阅读;以及课程项目,4篇你要细读并在考试中写作的新篇章。</p>
      <p>选择题部分的一半是<b>即席阅读</b>:52道题中有26道针对你没见过的篇章,作者有普林尼、维吉尔等,有些是专为考试写的。其中的诗歌最常见的是扬抑抑格六音步。所以本章按考试要求的方式读诗:一行一行地读,没有注释,从词尾和格律入手。</p>
      <p>它的诗是CED建议的教师选读之一:奥维德讲的<b>代达罗斯与伊卡洛斯</b>(<i>变形记</i>8.183–235)。奥维德(公元前43年–公元17年)比维吉尔晚一代;他的<i>变形记</i>约在公元8年完成,是一部关于变形的史诗,与<i>埃涅阿斯纪</i>用同样的格律,但更轻快、更机智,更关心感情而不是帝国。图中跟随这次飞行:从克里特向北,提洛岛和帕罗斯岛留在身后,萨摩斯在左,勒宾托斯和卡吕姆涅在右,直到伊卡洛斯爬得太高,坠入以他命名的海。</p>
      <p>然后是<b>课程项目</b>(CED第6单元):${P.passages}篇大纲外的篇章,${P.prose}篇散文、${P.poetry}篇诗歌,每年夏天发布;2次课堂检查点;以及考试中的自由作答题4和5。它们合计${M.PROJECT_PTS}分,占你AP成绩的${M.PROJECT_WEIGHT}%。</p>`,
    cam: { target: geoAt(25.8, 37.0, 0), az: 0, el: 62, dist: 44 }, lit: 'flight', look: {}, scene: 'map',
    fig: "从克里特起飞",
  },
  {
    kicker: '6.1', title: "即席读诗", sub: "先找动词,再看词尾,然后看格律",
    body: `
      <p class="lede">即席阅读时,分几遍读一行诗:先找动词,再匹配每个词尾,然后让格律来决定词尾留下的悬而未决之处。</p>
      ${poem(188, 189, "他说完,把心思投向未知的技艺,使自然焕然一新。因为他把羽毛依次排好……")}
      <ol>
        <li><b>动词</b>(红色):${la('dixit')}、${la('dimittit')}。它们的词尾给出主语:他,代达罗斯。</li>
        <li><b>词尾</b>:${la('animum')}是宾格,是${la('dimittit')}的宾语;${la('ignotas')}和${la('artes')}(蓝色)都是宾格复数阴性,所以它们配在一起,“未知的技艺”,而${la('in')}带宾格表示“进入”。这一对词框住了这一行的后半部分,是奥维德和维吉尔都喜爱的模式。</li>
        <li><b>格律</b>:当一个词尾可能有两种情况时,就划分格律。词末的-a在主格中是短的,在夺格单数中是长的;格律会告诉你是哪一个。</li>
      </ol>
      <p>其他有用的习惯:<b>分词</b>属于某个名词,常常藏着一整个从句(${la("motaque pependit in aura")},“他悬在被自己搅动的空气里”);<b>-que</b>把它所在的词与前面的内容连起来;没有介词的<b>夺格</b>通常表示方式、手段或独立夺格;诗歌会省略${la('esse')}并使用缩短形式(${la('maduere')} = ${la('maduerunt')})。</p>
      <p><i>考试中:</i>即席阅读的题目会问语境中某个词的意思、名词的格及其用法、代词指代什么,以及某个短语的最佳译法。先把整篇读一遍,再回答任何问题。</p>`,
    cam: { target: [ST.sight, 1.6, 0], az: 0, el: 34, dist: 26 }, lit: 'pair188', look: {}, scene: 'sight',
    fig: "即席阅读的一行奥维德",
  },
  {
    kicker: '6.1', title: "代达罗斯造翅膀", sub: "《变形记》8.183–195",
    body: `
      <p class="lede">发明家代达罗斯被米诺斯王困在克里特,他断定,既然陆地和海洋都被封死,天空却是敞开的。</p>
      ${poem(183, 187, "与此同时,代达罗斯憎恨克里特和他漫长的流亡,被对故乡的思念所触动,被大海困住。他说:“尽管他封锁了陆地和海浪,天空至少是敞开的;我们走那条路:米诺斯可以占有一切,但他不占有空气。”")}
      <p>注意这个带转折的重复:${la("possideat … non possidet")},“让他占有……他并不占有”,以及留到最后的${la('aera')}(空气)一词。接着是工作:</p>
      ${poem(189, 195, "……因为他把羽毛依次排好,从最小的开始,长的跟在短的后面,让你以为它们是顺着斜坡长出来的:就像牧人的排箫由长短不一的芦苇一点点升高;然后他用线绑住中部,用蜡粘住底部,这样排好后,把它们弯成一个小小的弧度,模仿真正的鸟。男孩伊卡洛斯站在他身边……")}
      <p>图中像奥维德那样搭起翅膀:羽毛(红色)从最小的开始铺起,每根都比前一根长(${la("longam breviore sequenti")},独立夺格:“一根长的,后面跟着一根短的”),线绑在中部,蜡粘在底部(蓝色),然后是柔和的弧度。排箫(${la('fistula')})的<b>明喻</b>给出了形状:长度递增的芦苇。</p>
      <p>奥维德的<b>语序</b>值得细读:${la("lino medias et ceris alligat imas")}把2对词并列(线—中部,蜡—底部),动词夹在中间。还要注意诗给代达罗斯的称号:他使自然焕然一新(${la("naturamque novat")})。故事的问题是,他该不该这样做。</p>`,
    cam: { target: [ST.wings + 1, 2, 0], az: 0, el: 12, dist: 22 }, lit: 'feathers', look: {}, scene: 'wings',
    fig: "从最小的开始铺的羽毛",
  },
  {
    kicker: '6.1', title: "划分奥维德的格律", sub: "同样的六音步,更轻巧的笔触",
    body: `
      <p class="lede">Ovid writes the same dactylic hexameter as Vergil, with the same rules. His lines tend to be quicker: more dactyls, fewer elisions.</p>
      <p>The three rows of the figure are lines 187–189:</p>
      ${poem(187, 187, "米诺斯可以占有一切,但他不占有空气。")}
      ${scanned('8.187')}
      <p>Two things to note. First, ${la('aera')} here is the Greek accusative of ${la('aer')}, “air,” and it has three syllables, ${la('ā-ĕ-ră')}: the a and e are not a diphthong. (The same letters in ${la('aera')} from ${la('aes')}, “bronzes,” as in <i>Aeneid</i> 6.847, make two: ${la('ae-ra')}.) The meter decides: only three syllables fit. Second, the line has ${M.nDactyls('8.187')} dactyls in its first five feet, so it has ${12 + M.nDactyls('8.187')} syllables.</p>
      ${scanned('8.188')}
      ${scanned('8.189')}
      <p>Line 189 opens with a spondee, ${la('nātū-')}, both vowels long by nature (from ${la('nātūra')}), then ${la("-ramque no-")}: the ${la('-ram')} is long because m and q follow. When you scan, mark these first: diphthongs, vowels before two consonants, and any vowel you know is long (endings like the ablative ${la('-ā')}, ${la('-ō')}, or ${la('-īs')}). Then fill the feet from both ends: the line always ends ¯ ˘ ˘ | ¯ ×.</p>
      <p><i>On the exam:</i> a sight poetry set may include a scansion question: “Which is the correct scansion of the first four feet of line 3?” Count syllables after elision first: 12 plus the number of dactyls.</p>`,
    cam: { target: [ST.meter - 0.4, 2.4, 0], az: 0, el: 8, dist: 42 }, lit: 'ovidMeter', look: {}, scene: 'meter',
    fig: "第8.187–189行的格律划分",
  },
  {
    kicker: '6.2', title: "中间的道路", sub: "《变形记》8.200–216",
    body: `
      <p class="lede">翅膀完成了。代达罗斯试了试,然后给儿子那句整个故事所系的警告。</p>
      ${poem(203, 208, "他也教导儿子:“伊卡洛斯,”他说,“我警告你沿着中间的路走,免得你飞得太低,水把你的羽毛压坠,或是飞得太高,火把它们烧焦:在两者之间飞。我也不命令你去看牧夫座、大熊座或猎户座拔出的剑:你只要以我为向导,走这条路!”")}
      <p>警告的语法:${la("moneo, ne … unda gravet … ignis adurat")},一个用虚拟式的<b>否定目的</b>(或担忧)从句;2个条件,${la("si demissior ibis … si celsior")},带比较级(“太低”“太高”)。祈使句放在最后,而且很短:${la("inter utrumque vola")};${la("me duce carpe viam")},带一个独立夺格,${la("me duce")},“以我为向导”。</p>
      <p>图中,代达罗斯(蓝色)沿着浅色的中间带飞行;伊卡洛斯(红色)跟在后面,向太阳升起,然后坠落。奥维德带着感情为这次坠落铺垫:给儿子装上翅膀时,老人的脸颊湿了,双手颤抖(${la("genae maduere seniles, et patriae tremuere manus")}),并吻了儿子,${la("non iterum repetenda")},“再也无法重复的吻”。然后是一个<b>明喻</b>:他像一只鸟,把雏鸟从高高的巢里引到空中,飞在前面。</p>
      <p>一个渔夫、一个牧人和一个农夫抬头望去,把他们当成了神(8.217–220):奥维德在灾难之前,先从地面上展示这份惊奇。</p>`,
    cam: { target: [ST.middle, 4.4, 0], az: 0, el: 6, dist: 30 }, lit: 'middle', look: {}, scene: 'middle',
    fig: "在海与太阳之间",
  },
  {
    kicker: '6.2', title: "伊卡洛斯的坠落", sub: "《变形记》8.220–235",
    body: `
      <p class="lede">越过岛屿后,男孩开始享受自己大胆的飞行,离开向导,向上爬升。太阳使蜡变软。</p>
      ${poem(223, 230, "当男孩开始陶醉于大胆的飞行,离开了他的向导,被对天空的渴望吸引,把航线越飞越高。灼热的太阳逼近,使芬芳的蜡,也就是羽毛的绑带,变软了;蜡融化了:他挥动光秃秃的手臂,没有桨,什么空气也抓不住,他的嘴喊着父亲的名字,被深蓝色的水接住,那水就以他的名字命名。")}
      ${poem(231, 235, "可是不幸的父亲,已不再是父亲,说:“伊卡洛斯,”他说,“伊卡洛斯,你在哪里?我该到哪个地方找你?”他不停地喊着“伊卡洛斯”:他看见浪上的羽毛,诅咒自己的技艺,把尸体安放在坟墓里,那片土地从埋在那里的人得名。")}
      <p>找找使结尾动人的东西:${la("Icare")}的<b>重复</b>,出现3次,每次配不同的动词(${la("dixit, dixit, dicebat")});悖论${la("pater infelix, nec iam pater")},“一位不再是父亲的父亲”;<b>隐喻</b>${la("remigio … carens")},“缺少桨”,他的手臂成了没有桨叶的桨;以及<b>起源解释</b>,即解释一个名字,在2个结尾中都有:伊卡里亚海(${la("quae nomen traxit ab illo")})和那片土地伊卡里亚,以埋在那里的男孩命名。</p>
      <p>还有反讽:那位“使自然焕然一新”的发明家诅咒自己的技艺(${la("devovitque suas artes")})。写论文时,这是一个有力的论点:奥维德把人类的发明呈现为既奇妙又危险。</p>`,
    cam: { target: geoAt(26.1, 37.4, 0), az: 0, el: 58, dist: 22 }, lit: 'isles', look: {}, scene: 'map',
    fig: "坠入伊卡里亚海",
  },
  {
    kicker: "项目", title: "课程项目", sub: "4篇篇章,2个检查点",
    body: `
      <p class="lede">课程项目是2025年CED新增的。每年夏天,AP拉丁语项目会发布${P.passages}篇真实的拉丁语篇章,供学生在学年中学习。</p>
      <ul>
        <li><b>篇章:</b>${P.prose}篇散文、${P.poetry}篇诗歌,每篇${P.words[0]}–${P.words[1]}词,来自不同的作者、主题和时期。每篇都附有标题、出处、简短的介绍、拉丁语原文、必修词汇表之外的词汇表,以及简短的注释。它们通过AP数字作品集发给教师。</li>
        <li><b>检查点1</b>(${P.cp1}分):一篇篇章的书面摘要草稿。</li>
        <li><b>检查点2</b>(${P.cp2}分):一件对某篇篇章作出解读的作品或展示,并以文本中的证据为依据。</li>
        <li>你的老师用CED的评分标准给2个检查点打分;它们合计占你AP成绩的${M.WEIGHT.checkpoints}%。</li>
      </ul>
      <p>考试中,自由作答题4和5各印出1篇篇章,1篇散文、1篇诗歌,与课堂上给出的一样,但没有标题、出处、介绍、词汇表或注释。你事先不知道是哪2篇,所以4篇都要准备。</p>
      <p>如何准备一篇篇章:逐字翻译并核对每个形式;写一篇4–5句的摘要,涵盖开头、中间和结尾;列出它的主要观点、视角和修辞手法,并附上各自的拉丁语;并了解介绍中给出的背景。你可以阅读它所出自的完整作品,拉丁文或英文都行,但不是必须的,考试也不会为此加分。</p>
      <p>Atlas无法印出当年的篇章(它们只发给课堂),所以它的练习自由作答题使用长度和类型相同的公版篇章。</p>`,
    cam: { target: [ST.project, 2, 0], az: 0, el: 14, dist: 30 }, lit: 'passages', look: {}, scene: 'project',
    fig: "2篇散文,2篇诗歌",
  },
  {
    kicker: "项目", title: "写作自由作答题4和5", sub: "摘要与短文",
    body: `
      <p class="lede">Each project FRQ is worth ${M.FRQ_PTS} points, ${M.WEIGHT.frq4}% of the score, with about 30 minutes to write: Part A, a summary, ${P.partA} points; Part B, a short essay, ${P.partB} points.</p>
      <p><b>Part A</b> (blue): “In your own words, summarize the passage in 4 to 5 complete sentences.” The four points are the CED’s rows:</p>
      <ul>${M.PART_A.map(([t, n]) => `<li>${t}:${n}分</li>`).join('')}</ul>
      <p>Start with one sentence that says what the whole passage is about; then cover the beginning, the middle and the end. A summary that skips the last third loses a point however good the rest is.</p>
      <p><b>Part B</b> (red): a short essay that makes a specific interpretation and supports it with Latin. The prompt is unique to the passage but always draws on one of three kinds of interpretation: a main idea or meaning; an intended effect or purpose; or the points of view in the text. The seven points:</p>
      <ul>${M.PART_B.map(([t, n]) => (n > 1 ? `<li>${t}：${n} 分</li>` : `<li>${t}:${n}分</li>`)).join('')}</ul>
      <p>Each example needs both a Latin citation (quoted from the passage) and an explanation of how it supports your interpretation: a quotation with no explanation, or an explanation with no Latin, does not earn the full two points. The last two points ask for something about the text’s <b>context</b> (its author, period, genre) or its <b>style</b> (a device, word order, meter), explained in relation to your claim.</p>
      <p>A model of the shape, on Ovid: “Ovid presents Daedalus’s invention as both a triumph and a curse. ${la("naturamque novat")} (189) … ${la("devovitque suas artes")} (234) … The repetition of ${la("Icare")} (231–233) …” Claim, Latin, why it matters; then do it again.</p>`,
    cam: { target: [ST.essay - 1, 1.6, 0], az: 0, el: 22, dist: 30 }, lit: 'partB', look: {}, scene: 'essay',
    fig: "11分",
  },
];

export const PLATES = {
  flight: { text: "从克里特起飞,向北穿过诸岛;伊卡洛斯坠落在后来称为伊卡里亚的岛附近(8.220-235)。", facts: () => [['from', "克里特"], ['falls', "伊卡里亚海"]] },
  isles: { text: "奥维德提到的岛屿:提洛岛和帕罗斯岛留在身后,萨摩斯在左,勒宾托斯和卡吕姆涅在右。", facts: () => M.ISLES.filter(p => p.side).map(p => [p.name, p.side]) },
  line188: { text: "《变形记》8.188排成词牌:动词为红色,一致的一对词为蓝色。", facts: () => [['translation', M.SIGHT_EN]] },
  pair188: { text: "ignotas … artes:宾格复数阴性,是in的宾语。", facts: () => [] },
  feathers: { text: "羽毛按顺序排列,从最小的开始,每根都比前一根长(8.189-190)。", facts: () => [['shown', String(M.FEATHERS)]] },
  thread: { text: "线把羽毛绑在中部(8.193)。", facts: () => [] },
  wax: { text: "蜡把它们粘在底部(8.193);太阳会把它融化(8.226-227)。", facts: () => [] },
  panpipe: { text: "明喻:由长短不一的芦苇做成的牧人排箫(8.191-192)。", facts: () => [] },
  ovidMeter: { text: "第8.187-189行的格律划分:每个方块是一个音节,长音节是短音节的2倍宽。", facts: () => M.ROWS.map(k => [k, M.PATTERN[k] + ' + ¯ ×']) },
  beatOvid: { text: "读者的节拍,一次一个音节。", facts: () => [] },
  sea: { text: "飞得太低,浪花会压坠羽毛(8.205)。", facts: () => [] },
  sun: { text: "飞得太高,太阳会烧焦它们(8.205)。", facts: () => [] },
  middle: { text: "中间的道路:“medio … limite curras … inter utrumque vola”(8.203-206)。", facts: () => [] },
  daedalus: { text: "代达罗斯飞在前面,像一只鸟把雏鸟从巢里引出来(8.213-215)。", facts: () => [] },
  icarus: { text: "伊卡洛斯离开向导,爬升,蜡融化时坠落(8.223-230)。", facts: () => [] },
  passages: { text: "4篇项目篇章:2篇散文、2篇诗歌,每篇100-150词,每年夏天发布。", facts: () => [['prose', String(P.prose)], ['poetry', String(P.poetry)]] },
  checkpoints: { text: "2次课堂检查点,由教师打分。", facts: () => [["检查点1", `${P.cp1} points`], ["检查点2", `${P.cp2} points`], ['weight', `${M.WEIGHT.checkpoints}%`]] },
  partA: { text: "A部分:摘要,4分(CED的各项评分)。", facts: () => M.PART_A.map(([t, n]) => [t, String(n)]) },
  partB: { text: "B部分:短文,7分(CED的各项评分)。", facts: () => M.PART_B.map(([t, n]) => [t, String(n)]) },
};
