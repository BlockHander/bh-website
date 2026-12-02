// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const part = s => M.BONE[M.cycle(s, 'longbone', M.BONE.length).k];
const layer = s => M.LAYERS[M.cycle(s, 'skin', 3).k];
const nine = k => M.NINES.find(r => r.key === k);

export const PAGES = [
  {
    kicker: "第 2 章", title: "皮肤、骨与关节", sub: "外皮系统和骨骼系统",
    body: `
      <p class="lede">皮肤覆盖身体,骨骼支撑身体。两者都是活的器官:皮肤大约每 ${M.SKIN_WEEKS} 周更新一次表面,骨则在一生中不断被溶解和重建。</p>
      <p>图中是一根<b>长骨</b>,长度大于宽度,如股骨或肱骨,骨干画成透明的:</p>
      ${tbl(['part', "它是什么"], M.BONE.map(b => [b.name, b.does]))}
      <p>骨的作用不止于支撑身体。它们保护器官(颅骨、肋骨),充当肌肉的杠杆,储存钙和磷酸盐,在黄骨髓中储存脂肪,并在红骨髓中制造血细胞(造血);红骨髓存在于髋骨、胸骨、椎骨和长骨两端的松质骨中。</p>
      <p>本章从皮肤及其各层开始,接着讲骨组织、骨如何生长和重塑、骨骼整体,以及骨与骨相接的关节。</p>`,
    cam: { target: [ST.longbone, 3.6, 0], az: -10, el: 14, dist: 42 }, lit: 'plate', look: {}, scene: 'longbone',
    fig: "一根长骨",
  },
  {
    kicker: '2.1', title: "皮肤的各层", sub: "表皮、真皮和皮下组织",
    body: `
      <p class="lede">皮肤连同毛发、指甲和腺体,构成外皮系统,是身体最大的器官。它有两层,下面还有第三层把它固定住。</p>
      <ul>
        <li><b>表皮</b>是角化的复层扁平上皮,没有血管。它的细胞,即<b>角质形成细胞</b>,在最深的一层通过分裂产生,被向表面推去,途中充满坚韧的角蛋白并死亡。图中显示它们上升并变扁。</li>
        <li><b>真皮</b>是结缔组织,富含胶原纤维和弹性纤维,内有血管、神经和触觉感受器、毛囊以及汗腺和皮脂腺。</li>
        <li><b>皮下组织</b>(皮下层)在皮肤本体之下,主要是脂肪:它起保温作用,储存能量,并把皮肤固定在下面的肌肉上。</li>
      </ul>
      ${tbl(["层(从上到下)", "有什么"], M.STRATA.map(x => [x.name, x.is]))}
      <p>身体大部分区域的薄皮肤有四层;手掌和脚掌的厚皮肤有五层,多出了透明层。角质层大约每 ${M.SKIN_WEEKS} 周脱落并更新一次。</p>`,
    cam: { target: [ST.skin, 3.6, 0], az: -24, el: 16, dist: 30 }, lit: 'epidermis', look: {}, scene: 'skin',
    fig: "皮肤的切面",
  },
  {
    kicker: '2.1', title: "皮肤的作用,以及烧伤", sub: "保护、体温、维生素 D;九分法",
    body: `
      <p class="lede">皮肤是防止水分流失、微生物和紫外线的屏障,是一个感觉器官,也是身体调节体温的主要方式之一。</p>
      <ul>
        <li><b>体温</b>:身体发热时,<b>外泌汗腺</b>分泌汗液,汗液蒸发时带走热量,真皮中的血管也会扩张以散热。身体发冷时,血管则收缩。</li>
        <li><b>黑色素</b>由基底层的黑色素细胞制造,能吸收紫外线,保护分裂细胞的 DNA。肤色取决于黑色素细胞制造多少黑色素,而不是黑色素细胞的数量。</li>
        <li><b>维生素 D</b>:紫外线 B 把皮肤中一种由胆固醇形成的分子转变成维生素 D,身体需要它才能从食物中吸收钙。</li>
      </ul>
      ${tbl(['burn', 'reaches'], M.DEGREES.map(d => [d.name, d.reaches]))}
      <p>烧伤的严重程度取决于它的深度,以及它覆盖了多大比例的体表,后者决定患者会丢失多少体液。<b>九分法</b>用来估算成年人的烧伤面积:头颈部 9%,每只手臂 9%,躯干的前面和后面各 18%,每条腿 18%,会阴 1%,加起来是 ${M.NINES_TOTAL}%。</p>
      <p>图中逐个区域地烧伤一位假设的患者:${M.CASE.map(k => `${nine(k).name.toLowerCase()} (${nine(k).pc}%)`).join(', ')},占体表的 ${M.casePc(M.CASE.length)}%。</p>`,
    cam: { target: [ST.burns, 4.6, 0], az: -16, el: 8, dist: 30 }, lit: 'burned', look: {}, scene: 'burns',
    fig: "九分法",
  },
  {
    kicker: '2.2', title: "骨组织", sub: "密质骨和松质骨;骨单位;骨细胞",
    body: `
      <p class="lede">骨是基质变硬了的结缔组织:胶原纤维使它有韧性,磷酸钙晶体(羟基磷灰石)使它坚硬。</p>
      <ul>
        <li><b>密质骨</b>致密,构成每块骨的外壳。它的单位是<b>骨单位</b>(哈弗斯系统):一圈圈称为<b>骨板</b>的基质环绕着一条<b>中央管</b>,中央管里走行血管和神经。图中把一个骨单位切开给你看。</li>
        <li><b>松质骨</b>充满长骨的两端和扁骨的内部:由沿应力方向排列的细小骨小梁构成的网格,比密质骨轻,骨小梁之间是红骨髓。</li>
      </ul>
      ${tbl(['cell', 'does'], M.CELLS.map(c => [c.name, c.does]))}
      <p>骨细胞位于骨板之间的小腔(骨陷窝)中,通过称为骨小管的细小通道与彼此以及中央管相连,所以营养物质能穿过坚硬的骨,从一个细胞传到另一个细胞。</p>`,
    cam: { target: [ST.osteon, 3.0, 0], az: -14, el: 24, dist: 36 }, lit: 'osteon', look: {}, scene: 'osteon',
    fig: "被切开的骨单位",
  },
  {
    kicker: '2.2', title: "骨的生长与重塑", sub: "骺板;破骨细胞和成骨细胞;钙",
    body: `
      <p class="lede">骨从不会“完工”。破骨细胞溶解旧骨,成骨细胞形成新骨,这在一生中不断进行,所以骨骼能自我修复,并随所受的负荷而变化。</p>
      <p>图中演示了一个<b>重塑</b>周期:一个破骨细胞(红色)在骨表面溶出一个小坑,把钙释放到血液中;然后成骨细胞(蓝色)用新的基质把它填满,基质随后变硬。负重运动使平衡偏向骨的形成,所以骨会因使用而变粗,因卧床休息或在太空中而变细。</p>
      <p><b>长度的增长</b>发生在<b>骺板</b>,即骨干与两端之间的软骨盘。软骨在骨骺一侧生长,在骨干一侧被骨取代。青春期后,软骨停止生长,骺板被骨取代(成为骺线),骨就不能再长长了。骨的增粗靠骨膜下的成骨细胞。</p>
      <p>骨还是身体的钙库,储存着约 ${M.CA_PC}% 的钙,两种激素通过负反馈调用骨中的钙,使血钙保持稳定:</p>
      <ul>
        <li>血钙下降时,甲状旁腺释放<b>甲状旁腺激素(PTH)</b>:破骨细胞更活跃,钙从骨进入血液。</li>
        <li>血钙升高时,甲状腺释放<b>降钙素</b>,使破骨细胞减慢,于是钙留在骨中。</li>
      </ul>`,
    cam: { target: [ST.remodel, 2.8, 0], az: -10, el: 14, dist: 36 }, lit: 'osteoclast', look: {}, scene: 'remodel',
    fig: "骨被吸收并重建",
  },
  {
    kicker: '2.3', title: "骨骼", sub: "中轴骨和附肢骨",
    body: `
      <p class="lede">成人的骨骼有 ${M.BONES.total} 块骨,分为两部分。</p>
      <ul>
        <li><b>中轴骨</b>(红色),${M.BONES.axial} 块骨,是身体的中轴:支撑头和躯干,保护脑、脊髓和胸腔的器官。</li>
        <li><b>附肢骨</b>(蓝色),${M.BONES.appendicular} 块骨,包括四肢以及把四肢连到躯干的<b>带骨</b>:连接上肢的肩带(锁骨和肩胛骨),连接下肢的盆带(两块髋骨)。</li>
      </ul>
      ${tbl(['axial', 'bones'], M.AXIAL)}
      ${tbl(['appendicular', 'bones'], M.APPEND)}
      <p>骨还可按形状分类:<b>长骨</b>(股骨、指骨)、<b>短骨</b>(腕骨)、<b>扁骨</b>(胸骨、颅顶骨、肋骨)、<b>不规则骨</b>(椎骨)和<b>籽骨</b>,即长在肌腱内的骨(髌骨)。</p>
      <p>新生儿的分离骨块比成人多;其中有些,如颅骨和骶骨的骨块,在生长过程中融合。</p>`,
    cam: { target: [ST.skeleton, 5.2, 0], az: -18, el: 8, dist: 26 }, lit: 'axial', look: {}, scene: 'skeleton',
    fig: "中轴骨和附肢骨",
  },
  {
    kicker: '2.4', title: "关节", sub: "纤维性、软骨性和滑膜性关节;滑膜关节的种类",
    body: `
      <p class="lede">关节是两块骨相接的地方。关节按连接骨的结构来分类,这在很大程度上决定了关节能活动多少。</p>
      ${tbl(["结构类型", "骨由什么连接", 'movement', 'example'], M.JOINTS.map(j => [j.name, j.bound, j.moves, j.ex]))}
      <p>四肢的大多数关节是<b>滑膜</b>关节,图中让其中一个屈曲,是像膝一样的铰链关节。骨端覆盖着光滑的<b>关节软骨</b>;<b>关节囊</b>把它们包起来,囊内衬有滑膜,滑膜分泌<b>滑液</b>(蓝色),滑液润滑关节并滋养软骨;<b>韧带</b>把骨与骨连接起来,使关节稳定。</p>
      ${tbl(["滑膜关节", "运动方式", 'example'], M.SYNOVIAL)}
      <p>运动成对出现、方向相反:<b>屈</b>使关节的角度变小,<b>伸</b>使它变大;<b>外展</b>使肢体远离正中线,<b>内收</b>使肢体靠近正中线;<b>旋转</b>使骨绕自身的轴转动。</p>`,
    cam: { target: [ST.joints, 4.4, 0], az: -64, el: 10, dist: 26 }, lit: 'fluid', look: {}, scene: 'joints',
    fig: "屈曲的铰链关节",
  },
];

const bonePart = k => ({ text: `${M.BONE.find(b => b.key === k).name}: ${M.BONE.find(b => b.key === k).does}.`, facts: s => [["当前点亮", part(s).name]] });
const lay = k => ({ text: `${M.LAYERS.find(l => l.key === k).name}: ${M.LAYERS.find(l => l.key === k).is}.`, facts: s => [["当前点亮", layer(s).name]] });
const cell = k => ({ text: `${M.CELLS.find(c => c.key === k).name}: ${M.CELLS.find(c => c.key === k).does}.`, facts: s => [['now', M.remStep(M.U(s, 'remodel'))]] });
export const PLATES = {
  diaphysis: bonePart('diaphysis'), epiphysis: bonePart('epiphysis'), plate: bonePart('plate'), cavity: bonePart('cavity'), cartilage: bonePart('cartilage'), periosteum: bonePart('periosteum'),
  epidermis: lay('epidermis'), dermis: lay('dermis'), hypodermis: lay('hypodermis'),
  appendages: { text: "真皮中有毛囊、使毛发竖起的立毛肌、血管和触觉感受器。", facts: () => [["皮脂腺", "皮脂腺,开口于毛囊"]] },
  sweat: { text: "外泌汗腺:真皮中的一团盘曲的腺体和一条通向表面的导管。汗液蒸发使皮肤降温。", facts: () => [["受……控制", "下丘脑,通过交感神经"]] },
  body9: { text: "一个成年人,按九分法划分。", facts: () => M.NINES.map(r => [r.name.toLowerCase(), `${r.pc}%`]) },
  burned: { text: "一位假设患者的烧伤区域,逐项相加。", facts: () => [...M.CASE.map(k => [nine(k).name.toLowerCase(), `${nine(k).pc}%`]), ['total', `${M.casePc(M.CASE.length)}%`]] },
  osteon: { text: "一个骨单位:围绕中央管的同心骨板,切开后露出一圈圈的环。", facts: () => [["画出的骨板", M.LAMELLAE], ["见于", "密质骨"]] },
  canal: { text: "中央管:血管和神经沿骨单位的长轴走行。", facts: () => [["连接词", "穿通管,横向走行"]] },
  osteocyte: cell('osteocyte'), osteoclast: cell('osteoclast'), osteoblast: cell('osteoblast'),
  flow: { text: "血液流过中央管。", facts: () => [["到达骨细胞", "通过骨小管"]] },
  surface: { text: "一处正在重塑的骨表面:旧骨被溶解,新骨(蓝色)被填上。", facts: s => [['now', M.remStep(M.U(s, 'remodel'))]] },
  calcium: { text: "骨吸收释放的钙离子进入血液。血钙低时,PTH 加快这一过程。", facts: () => [["骨含有", `约 ${M.CA_PC}% 的人体钙`]] },
  axial: { text: `中轴骨:${M.BONES.axial} 块骨。`, facts: () => M.AXIAL.map(([a, b]) => [a, b]) },
  appendicular: { text: `附肢骨:${M.BONES.appendicular} 块骨。`, facts: () => M.APPEND.map(([a, b]) => [a, b]) },
  femurJ: { text: "关节的上方骨。", facts: () => [["末端是", "覆盖软骨的髁"]] },
  tibiaJ: { text: "下方的骨,在铰链上摆动。", facts: s => [['flexion', `${Math.round(M.flexAt(M.U(s, 'joints')))}°`]] },
  cartilageJ: { text: "关节软骨:光滑的透明软骨,没有血管,由滑液滋养。", facts: () => [["磨损于", 'osteoarthritis']] },
  capsule: { text: "关节囊:外层是纤维层,里面是滑膜。", facts: () => [['encloses', "关节腔"]] },
  fluid: { text: "滑液:一层薄薄的、滑溜的膜,使软骨表面能相互滑动。", facts: () => [["产生于", "滑膜"]] },
  ligament: { text: "韧带把骨与骨连接起来,阻止关节向错误的方向活动。", facts: () => [["相比之下,肌腱", "把肌肉连到骨上"]] },
};
