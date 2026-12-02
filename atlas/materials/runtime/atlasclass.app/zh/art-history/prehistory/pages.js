// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const W = n => `<i>${work(n).title}</i>`;
const H = M.HENGE, P = M.PLAN, B = M.BEAKER, C = M.CONG, L = M.LASCAUX;

export const PAGES = [
  {
    kicker: "第1单元", title: "全球史前", sub: "公元前 30,000–500 年",
    body: `
      <p class="lede">人类在会写字之前很久就开始制作图像了。本单元的十一件必考作品来自每一个有人居住的大陆,时间跨度超过两万年,从纳米比亚石板上的木炭动物,到英格兰的石圈,再到所罗门群岛的一片陶片。</p>
      <p>它们都没有附带书面说明。它们的含义,要根据发现地点、材料、制作方法,以及后来的民族如何对待相似的东西来重建。这就是本单元的主题:文字之前的艺术是证据,它的阐释会随证据而改变。</p>
      <p>图形以对数刻度让时钟向前走(所以公元前 25,500 年和公元前 1000 年都有位置):每件作品在时钟走到它的年代时,在其发现地${red('red')}升起。</p>
      <table class="data">
        <tr><th>主题</th><th></th><th>作品</th></tr>
        <tr><td>1.1</td><td>文化对史前艺术的影响</td><td>1, 9, 10</td></tr>
        <tr><td>1.2</td><td>材料、工艺与技法</td><td>3, 4, 5, 6, 7, 11</td></tr>
        <tr><td>1.3</td><td>理论与阐释</td><td>2, 8</td></tr>
      </table>
      <p>这些时期以石器命名:<b>旧石器时代</b>(Paleolithic,老石器时代)、<b>中石器时代</b>(Mesolithic,中期)和<b>新石器时代</b>(Neolithic,新石器时代:农耕、畜牧、定居村落、陶器和磨制石器)。第 1 单元约占选择题部分的 ${M.UNIT.share}。</p>
    `,
    cam: { target: [ST.map, 0, 1.2], az: 0, el: 66, dist: 74 }, lit: 'w8', look: {}, scene: 'map',
    fig: "十一件作品,四个大陆",
  },
  {
    kicker: '1.1', title: "阿波罗 11 号石板", sub: "最古老的必考作品,绘于可移动的石板上",
    body: `
      ${plate(1)}
      <p class="lede">1969 年,考古学家沃尔夫冈·埃里希·文特正在纳米比亚南部洪斯山的一处岩棚里发掘,恰逢阿波罗 11 号宇航员登上月球;他便以这次任务给洞穴命名。</p>
      <p>在洞底深处,他发现了 ${M.SLABS} 块石板,上面用木炭、赭石和白色画着动物。同一地层的木炭和鸵鸟蛋壳给出的放射性碳测年是${M.STRATA[2].bp}:它们是非洲最古老的具象图像之一。其中一幅画着一只像猫科动物的动物,后腿可能是人的,也许是一个<b>人兽合体</b>(therianthrope),一半动物一半人,这种形象在萨满文化的艺术中反复出现。</p>
      <p>这些石板是<b>可移动的</b>,画在带进洞里的石头上,而不是洞壁上。图形向下挖一条沟槽穿过洞底:${red('red')}带石板的那一层,把石板一块块取出。其上下的地层只是示意;石板所在的地层和年代出自文特。</p>
      <p>考试要点:最早的艺术遍布世界各地,它们共同关心自然世界,尤其是动物,以及人在其中的位置。</p>
    `,
    cam: { target: [ST.strata + 1.2, -0.9, 0], az: -14, el: 16, dist: 26 }, lit: 'slabs', look: {}, scene: 'strata',
    fig: "向下挖到石板",
  },
  {
    kicker: '1.1', title: "安布姆石", sub: "新几内亚高地的一件石制生灵",
    body: `
      ${plate(9)}
      <p class="lede">一尊小像,约 ${M.AMBUM.cm} 厘米高,用坚硬的硬砂岩磨成:长吻的动物头,身体佝偻,双臂折在胸前。</p>
      <p>它发现于巴布亚新几内亚恩加高地的安布姆山谷,年代约为公元前 1500 年。它表现的是什么尚不确定:一只针鼹(高地居民猎取并珍视的一种多刺食蚁兽)、鸟或动物的胚胎,或是一位祖先之灵。它的底部可能曾用作捣食物的杵,而在几个世纪后发现它的恩加人,则把这样的石头作为有力量的物品存放在仪式屋里。</p>
      <p>它显示了本单元强调的两件事:最早的太平洋艺术,是随着在海平面较低时经陆桥和短途海上航行到达新几内亚的族群而来的;实用的物品与仪式的物品不必是分开的两回事。</p>
      <p>图形让它在台座上转动;${red('red')},吻部。</p>
    `,
    cam: { target: [ST.ambum, 1.2, 0], az: 20, el: 12, dist: 9 }, lit: 'ambum', look: {}, scene: 'ambum',
    fig: "安布姆石",
  },
  {
    kicker: '1.1', title: "特拉蒂尔科女性小塑像", sub: "一尊有两张脸的塑像,出自一座村落墓葬",
    body: `
      ${plate(10)}
      <p class="lede">特拉蒂尔科是墨西哥谷地的一个农耕村落,如今在墨西哥城之下。它的墓葬中有数百件小陶塑,多数是女性,宽臀粗腿,小手臂,发式繁复。</p>
      <p>这一件有<b>两张脸、三只眼睛</b>,共用一个头。这些塑像以如此夸张的方式表现女性,暗示生育;有些是双头或戴面具的,则暗示日常之外的东西:二元性、转化、超自然。CED 把这些特征与<b>萨满教</b>联系起来,这是一种以灵魂之旅为核心的宗教,最早的美洲人可能把它从亚洲带了过来。</p>
      <p>这些塑像是手工制作的,不是模制的,并与死者一起下葬,死者中有妇女和儿童:它们属于本单元所说的定居和埋葬的文化实践。</p>
      <p>图形:一尊具有特拉蒂尔科比例的纸质人像,它的${red("第二张脸")}为红色。</p>
    `,
    cam: { target: [ST.tlatilco, 1.2, 0], az: 16, el: 10, dist: 8 }, lit: 'tlatilco', look: {}, scene: 'tlatilco',
    fig: "两张脸,宽臀",
  },
  {
    kicker: '1.2', title: "骆驼科骶骨", sub: "一块本来就像动物的骨头",
    body: `
      ${plate(3)}
      <p class="lede">1870 年发现于墨西哥城以北的特基斯基亚克,这是一种已灭绝的骆驼科动物(美洲驼的近亲)的骶骨(脊柱底部的三角形骨头),年代为公元前 14,000–7000 年。</p>
      <p>它的形状本来就让人联想到狗或郊狼的头。雕刻者只添了一点:顶端的鼻孔,以及让五官更分明的线条。这件作品的要点是选择一块暗示图像的材料,把自然已开始的东西完成,CED 指出这是早期美洲艺术的共同习惯(“使动物形象顺应所选材料的自然轮廓”)。</p>
      <p>骨头的名字也可能有意义:<i>os sacrum</i>,拉丁语“神圣的骨头”,这是欧洲解剖学家起的名字,不是雕刻者起的。骨盆孕育新生命,一些学者把这件雕刻解读为与重生有关;这种解读只是一个假说。</p>
      <p>图形:这块骨头,以及${red("以红色")}雕刻者所做的寥寥几处记号,逐个显现。</p>
    `,
    cam: { target: [ST.sacrum, 0.6, 0.2], az: -20, el: 30, dist: 9 }, lit: 'sacrum', look: {}, scene: 'sacrum',
    fig: "一块骨头,被加工成一个头",
  },
  {
    kicker: '1.2', title: "奔跑的有角女人", sub: "绿色撒哈拉的岩画",
    body: `
      ${plate(4)}
      <p class="lede">阿尔及利亚东南部的塔西利·纳杰尔高原,在岩棚上有数以千计的绘画和刻画。这一幅作于公元前 6000–4000 年,画着一个奔跑的女人,头上有角,身体点缀着颜料或疤痕,手臂和腿上飘着流苏。</p>
      <p>画这幅画的时候,撒哈拉是草原,有湖泊、牛群和放牧它们的人:<b>非洲湿润期</b>从约公元前 ${-M.SAHARA.wet[0]} 年持续到公元前 ${-M.SAHARA.wet[1]} 年。随着它结束,这个地区变成了沙漠,而这些绘画记录了这一变化:先是野生动物和猎人,后来是牛群,再后来是马和骆驼。</p>
      <p>她的角可能是头饰,点点则是身体彩绘;这个形象常被解读为一位女神,或仪式中的舞者,也许与农业有关。颜料由赭石和其他矿物研磨而成,与黏合剂混合(据推测有牛奶、蛋或植物汁液)。</p>
      <p>图形:${red('red')}岩棚壁上奔跑的人像,一步接一步;${"<span style=\"color:var(--blue)\">蓝色的</span>"}绿色撒哈拉的水,随着时钟从 ${M.fmtYear(M.SAHARA.from)} 走到 ${M.fmtYear(M.SAHARA.to)} 而干涸。</p>
    `,
    cam: { target: [ST.tassili, 1.7, 0], az: 8, el: 12, dist: 13 }, lit: 'runner', look: {}, scene: 'tassili',
    fig: "一位奔跑者,和一个渐渐干涸的撒哈拉",
  },
  {
    kicker: '1.2', title: "带野山羊图案的杯", sub: "苏萨墓地出土的彩绘陶器",
    body: `
      ${plate(5)}
      <p class="lede">一只高而薄壁的杯子,高 ${B.h} 厘米,约公元前 4200–3500 年制于伊朗西南部的苏萨,埋在它的墓地里。</p>
      <p>它的绘画按水平的<b>分层</b>(register)组织。最上面是一条长颈涉禽的饰带;下面一圈是伸展身体的狗(有时被解读为奔跑,有时是卧着);占据杯身大部分的是一只<b>野山羊</b>(ibex,野生山地山羊),它弯曲的角膨大成两个大圆,圈住一个几何图案。动物被简化为几个几何形状,而这些形状与杯子相合:为曲面服务的抽象。</p>
      <p>伊朗从公元前八千纪起就生产陶器;到了第四千纪,<b>陶轮</b>(或慢速转盘)传播开来,器形变得更精致。这只杯子是不是在轮上拉坯的,尚有争论,但它的薄壁和均匀的轮廓显示出熟练陶工的掌控。这样的陶器放在墓中,说明地位和对来世的信仰。</p>
      <p>图形让杯子转动:${red('red')}野山羊的那一层,${"<span style=\"color:var(--blue)\">蓝色的</span>"}狗和它上面的鸟。</p>
    `,
    cam: { target: [ST.beaker, 1.9, 0], az: 0, el: 10, dist: 13 }, lit: 'ibex', look: {}, scene: 'beaker',
    fig: "转动的杯子上的分层",
  },
  {
    kicker: '1.2', title: "拟人石碑", sub: "一块立石变成了人",
    body: `
      ${plate(6)}
      <p class="lede">来自阿拉伯半岛的一块砂岩板,公元前四千纪,以浅浮雕刻出恰好能成为一个人的几样东西:一张脸,肩上的双股绳,一条腰带,以及腰间的<b>双刃匕首</b>。</p>
      <p><b>石碑</b>(stele)是刻有图像或文字的直立石板。<i>Anthropomorphic</i> 意为“人形的”。CED 把它算在“沙特阿拉伯和也门令人印象深刻的丧葬石碑”之列:这样的石头大概立在坟墓或圣地,标记也许还代表死者。</p>
      <p>五官被简化,平贴在石板上;石头仍然是石头。匕首和腰带说明地位(一件武器,也许是位战士),绳子可能是等级或服饰的标志。</p>
      <p>图形:石板和它凸起的形状,${red('red')}匕首。</p>
    `,
    cam: { target: [ST.stele, 1.75, 0], az: 14, el: 8, dist: 13 }, lit: 'stele', look: {}, scene: 'stele',
    fig: "一块有腰带和匕首的石头",
  },
  {
    kicker: '1.2', title: "玉琮", sub: "外方内圆:中国良渚",
    body: `
      ${plate(7)}
      <p class="lede">长江三角洲的良渚文化,公元前 3300–2200 年,用玉随葬其精英:璧(<i>bi</i>,圆盘)、斧,以及<b>琮</b>(cong),外方内圆的管。</p>
      <p>玉(这里是软玉)在莫氏硬度表上约为 ${C.mohsJade},比铁(约 ${C.mohsIron})还硬:金属刻不动它,石头更不行。它靠<b>研磨</b>加工,用带湿沙的绳或刀片锯开,再磨、再钻,是一个缓慢的过程,使每件作品都成为劳动与价值的展示。孔是从两端钻的。</p>
      <p>琮的四角带有程式化的脸,有眼睛和嘴,可能是神或灵的面具,一层又一层地重复。后来的中国文献称圆形的<i>bi</i>(璧)象征天,方形象征地;把琮的内圆外方解读为连接天地,是来自晚得多的资料的阐释,而不是来自良渚本身。</p>
      <p>这是中国玉文化五千年传统的开端。图形:${red('red')}圆孔,${"<span style=\"color:var(--blue)\">蓝色的</span>"}一根绳子锯开一个角。</p>
    `,
    cam: { target: [ST.cong, 1.6, 0], az: -24, el: 20, dist: 14 }, lit: 'bore', look: {}, scene: 'cong',
    fig: "内圆外方",
  },
  {
    kicker: '1.2', title: "陶器碎片,拉皮塔", sub: "最早驶入远太平洋的航海者的陶器",
    body: `
      ${plate(11)}
      <p class="lede">一片来自所罗门群岛礁岛群的烧制陶片，约公元前 1000 年，烧制前压印并刻划了纹样。</p>
      <p>拉皮塔陶工用<b>齿状压印</b>装饰器皿：用带齿的工具压入湿黏土，压出一排排细小的点，有的地方还组成风格化的人脸。这个名称来自 1952 年发掘的新喀里多尼亚的一处遗址。这些陶器标志着一次迁徙：约公元前 ${-M.LAPITA[0].y} 年，拉皮塔人从俾斯麦群岛出发，乘舷外浮架独木舟向东，驶向无人到达过的岛屿，约公元前 ${-M.LAP.to} 年远至斐济、汤加和萨摩亚，航程约 ${M.lapKm.toLocaleString('en-US')} 千米。他们是波利尼西亚人的祖先。</p>
      <p>CED 指出了这些图案的延续：同样的几何纹样在这一地区的文身、树皮布（tapa）和雕刻中一直沿用至今。</p>
      <p>图中：在各座岛屿上首次出现拉皮塔陶器的年份，岛屿被点亮 ${red('red')}（年代为大致推定），旁边是放大的陶片，上面压印的点组成条带和一张脸。</p>`,
    cam: { target: [ST.lapita, 0, 1.4], az: 0, el: 58, dist: 38 }, lit: 'lapita', look: {}, scene: 'lapita',
    fig: "拉皮塔,逐岛前进",
  },
  {
    kicker: '1.3', title: "拉斯科公牛大厅", sub: "黑暗中的绘画,以及它们的用途",
    body: `
      ${plate(2)}
      <p class="lede">${L.found}年,四个少年在法国多尔多涅发现了拉斯科洞穴。它的第一个洞室,<b>公牛大厅</b>,画着原牛(野牛,最大的约 ${L.bull} 米长)、马和鹿,年代为公元前 15,000–13,000 年。</p>
      <p>动物相互重叠,朝各个方向奔跑,没有地平线。许多以<b>扭曲透视</b>表现:身体是侧面,角却转向观者,每个部分都取其最易辨认的一面。画家使用矿物颜料(赭石画红色和黄色,锰和木炭画黑色),用垫子、刷子和吹喷涂上,借着燃烧动物脂肪的石灯的光工作。轮廓顺着岩石的凸起而走。</p>
      <p>它们是做什么用的?人不住在洞穴深处,所以这些画是为了别的目的。阐释随证据而改变:<b>狩猎巫术</b>(亨利·步日耶的看法,为了让狩猎成功),但所画的动物并不主要是骨头显示被吃的那些(驯鹿);符号系统和雌雄配对(安德烈·勒鲁瓦-古朗);<b>萨满教</b>,洞穴作为通往灵界的通道,建立在与现存狩猎采集者的民族志类比之上(戴维·刘易斯-威廉斯)。没有一种得到证实。</p>
      <p>参观者的呼吸和灯光损坏了这些画,洞穴于${L.closed}年对公众关闭;现在人们参观的是复制品。图形提着一盏灯走进去;灯光经过时,${red('frieze')}从黑暗中浮现。</p>
    `,
    cam: { target: [ST.lascaux, 1.8, -1.0], az: 6, el: 10, dist: 25 }, lit: 'frieze', look: {}, scene: 'lascaux',
    fig: "公牛大厅里的一盏灯",
  },
  {
    kicker: '1.3', title: "巨石阵", sub: "与太阳对齐的石圈",
    body: `
      ${plate(8)}
      <p class="lede">在索尔兹伯里平原上建了又重建,历时一千多年,按 CED 的年代为约公元前 2500–1600 年:在圆形壕沟和土堤中的一圈直立石头。</p>
      <ul>
        <li><b>沙森石圈</b>,直径约 ${H.d} 米:${H.sarsens} 根用本地砂岩(沙森石,取自以北约 ${H.sarsenKm} 公里的西树林)做成的立柱,上面承托着一圈过梁。</li>
        <li>圈内是一个由 ${H.trilithons} 组<b>三石塔</b>(trilithon)组成的马蹄形,每组两根立柱加一根过梁,最高的在后面。</li>
        <li>较小的<b>青石</b>,从威尔士的普雷塞利山拖来或用筏运来,距离约 ${H.bluestoneKm} 公里。</li>
      </ul>
      <p>这是<b>梁柱式</b>(post-and-lintel)结构,建造者像木匠接木头一样连接石头:<b>榫卯</b>接头把过梁锁在立柱上,企口接头把过梁彼此锁住。</p>
      <p>它的轴线指向<b>夏至日出</b>(东偏北约 ${H.axis}°),经过脚跟石,另一头则指向冬至日落:这是对天文周期的认识,CED 就是这样表述的。它是日历,是太阳神庙,是墓地(那里放过火葬的骨灰),还是治疗之地(青石被认为能治病)?放射性碳测年、对石料来源的研究,以及对附近达灵顿墙(一个巨大的木圈和村落,也许是建造者的家园)的研究,不断改变着答案。</p>
      <p>图形演示一年:太阳的升起点沿地平线移动,夏至那天与${red('axis')}对齐。</p>
    `,
    cam: { target: [ST.henge + 6, 0, 0.3], az: 0, el: 58, dist: 66 }, lit: 'sun', look: {}, scene: 'henge',
    fig: "轴线上的夏至日出",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  ...Object.fromEntries(M.STRATA.map((L, i) => [`layer${i}`, { text: `${L.name}: ${L.bp}.${L.slabs ? " 来自这一地层的木炭和鸵鸟蛋壳的放射性碳年代(文特,1976)。" : " 发掘的示意图,不是实测剖面。"}`, facts: () => [['age', L.bp]] }])),
  slabs: { text: `${M.SLABS} 块绘有图画的石板:木炭、赭石和白色画的动物,画在带进洞里的石头上。现藏于温得和克的纳米比亚国家博物馆。`, facts: () => [['found', "1969 年(文特)"], ['dated', M.STRATA[2].bp]] },
  ambum: { text: "安布姆石:硬砂岩,磨成长吻、双臂交叠的生灵。针鼹、胚胎、祖先:它的含义不确定。", facts: () => [['height', `约 ${M.AMBUM.cm} cm`], ['date', work(9).date]] },
  snout: { text: "口鼻部：又长又呈管状，从圆顶的头部向下弯。它让人联想到针鼹的口鼻、鸟喙或蜷曲的胚胎；没有人知道原意是哪一个。", facts: () => [['height', `约 ${M.AMBUM.cm} cm`]] },
  faces: { text: "一个头，两张并排的脸：两个鼻子、两张嘴和三只眼睛，中间那只是共用的。可解读为二元性或转化，属于萨满宗教的一部分。", facts: () => [['faces', '2'], ['eyes', '3']] },
  tlatilco: { text: "特拉蒂尔科小塑像:手工制作的陶土,宽臀,小手臂,头上有两张脸、三只眼睛。与死者一起下葬。", facts: () => [['date', work(10).date], ['medium', work(10).medium]] },
  sacrum: { text: "已灭绝骆驼科动物的骶骨,尖端刻出鼻孔,使这块骨头看起来像犬科动物的头。", facts: () => [['found', "1870 年,特基斯基亚克"], ['date', work(3).date]] },
  water: { text: `绿色撒哈拉:非洲湿润期,约公元前 ${-M.SAHARA.wet[0]}–${-M.SAHARA.wet[1]} 年,有湖泊和草原,此后逐渐干涸。`, facts: s => [['year', M.fmtYear(M.saharaYear(M.U(s, 'tassili')))]] },
  runner: { text: "奔跑的有角女人:角,点点的身体,有流苏的手臂和腿,正迈着大步。颜料绘于塔西利·纳杰尔的岩石上。", facts: () => [['date', work(4).date], ['medium', work(4).medium]] },
  beaker: { text: `饰有野山羊图案的陶杯,出自苏萨墓地:薄壁彩绘陶土,高 ${B.h} 厘米,宽 ${B.d} 厘米。`, facts: () => [['height', `${B.h} cm`], ['date', work(5).date]] },
  ...Object.fromEntries(M.REGISTERS.map(r => [r.key, { text: `${r.name}:杯上的一层彩绘分层,动物被简化为包裹杯身的几何形状。`, facts: () => [['register', r.name]] }])),
  stele: { text: "拟人化石碑:一块砂岩板,上有以浅浮雕刻出的脸、双股绳、腰带和双刃匕首。", facts: () => [['date', work(6).date], ['medium', work(6).medium]] },
  cong: { text: `玉琮：${C.tiers} 节，外方内圆，四角有面孔，圆孔从两端钻通。`, facts: () => [['date', work(7).date], ['culture', "良渚"]] },
  bore: { text: "圆孔,从两端用管或钻头加湿沙钻成。内圆外方:后来的文献把圆与天、方与地联系起来。", facts: () => [['drilled', "从两端"]] },
  saw: { text: `研磨:玉(莫氏硬度 ${C.mohsJade})比铁(${C.mohsIron})硬,所以是用磨料沙锯开和磨制的,不是雕刻的。`, facts: () => [['jade', `莫氏硬度 ${C.mohsJade}`], ['iron', `莫氏硬度 ${C.mohsIron}`]] },
  lapita: { text: `拉皮塔陶器向东传播,逐岛前进,从俾斯麦群岛(约公元前 ${-M.LAPITA[0].y} 年)到萨摩亚(约公元前 ${-M.LAP.to} 年)。年代为大致。`, facts: s => { const y = M.lapYear(M.U(s, 'lapita')), r = M.LAPITA.filter(p => p.y <= y); return [['year', M.fmtYear(y)], ['latest', r.length ? r.sort((a, b) => b.y - a.y)[0].name : '—']]; } },
  shard: { text: `${work(11).title}，礁岛群：一块罐壁的一部分，烧制前用齿状压印装饰，用带齿的工具压出一排排的点，在这里组成条带和一张风格化的脸。`, facts: () => [['date', work(11).date], ['technique', "齿状压印"]] },
  frieze: { text: `公牛大厅:原牛、马和鹿重叠在墙壁和顶部,最大的公牛约 ${L.bull} 米长。`, facts: () => [['found', `${L.found}`], ['closed', `${L.closed}`]] },
  lamp: { text: "一盏石灯:一块凹陷的石头,里面盛动物脂肪和灯芯。画家借着它的光在洞穴深处作画。", facts: () => [['fuel', "动物脂肪"]] },
  circle: { text: `沙森石圈:直径约 ${H.d} 米,${H.sarsens} 根立柱和一圈连续的过梁,用榫卯和企口接头锁紧。`, facts: () => [['diameter', `约 ${H.d} m`], ["沙森石来自", `约${H.sarsenKm}公里`]] },
  trilithons: { text: `${H.trilithons} 组三石塔,排成马蹄形,开口朝向夏至日出,最高的在封闭的一端。`, facts: () => [['trilithons', `${H.trilithons}`]] },
  earthwork: { text: `土方工程，这座纪念物的第一期：一道环形壕沟，内侧有一圈土堤，直径约 ${2 * P.ditchR} 米，朝东北方向敞开，土堤内有 ${P.aubrey} 个奥布里坑，还有林荫道，两道相距约 ${P.avenue} 米的土堤沿轴线向外延伸。`, facts: () => [['enclosure', `直径约 ${2 * P.ditchR} 米`], ["脚跟石", `向外约 ${P.heel} 米`]] },
  bluestones: { text: `青石，较小的石头，从约 ${H.bluestoneKm} 千米外的威尔士普雷塞利山运来：在砂岩圈内形成一个圆圈，在三石塔门内形成一个马蹄形。`, facts: () => [['from', `约${H.bluestoneKm}公里`], ['height', `约 ${P.blueH} m`]] },
  heel: { text: "脚跟石,在圈外的轴线上:从圆心看,夏至的太阳在它附近升起。", facts: () => [['on', "至日轴线"]] },
  sun: { text: `一年中升起的太阳:它的方位角在东偏北约 130°(冬至)和约 ${H.axis}°(夏至)之间摆动。`, facts: s => { const u = M.U(s, 'henge'); return [['month', M.monthOf(u)], ["日出方位", `${Math.round(M.sunBearing(u))}°`]]; } },
};
