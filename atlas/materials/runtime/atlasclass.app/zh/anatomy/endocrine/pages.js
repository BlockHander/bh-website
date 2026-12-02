// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const gl = k => M.GLANDS.find(q => q.key === k);
const zn = k => M.ZONES.find(z => z.key === k);
const glandNow = s => M.GLANDS[M.cycle(s, 'glands', M.GLANDS.length).k];
const zoneNow = s => M.ZONES[M.cycle(s, 'adrenal', M.ZONES.length).k];

export const PAGES = [
  {
    kicker: "第 5 章", title: "激素与生殖", sub: "内分泌腺、激素如何起作用并受到控制,以及生殖周期",
    body: `
      <p class="lede">内分泌系统是身体缓慢而持久的控制系统。它的腺体把<b>激素</b>释放到血液中,血液把激素运到各处;只有带有相应<b>受体</b>的细胞才会作出反应。</p>
      <p>与神经系统相比,它的作用更慢(几秒到几天,而不是几毫秒),但效果持续更久:生长、代谢、水盐平衡、应激反应和生殖。两个系统协同工作,<b>下丘脑</b>就是它们的交汇处。</p>
      ${tbl(['gland', "主要激素", 'does'], M.GLANDS.map(q => [q.name, q.makes, q.does]))}
      <p>这张图依次点亮每个腺体。一些通常不被称为腺体的器官也会产生激素,例如心脏、肾、胃和脂肪组织。</p>`,
    cam: { target: [ST.glands, 6.2, 0], az: -12, el: 6, dist: 30 }, lit: 'thyroidE', look: {}, scene: 'glands',
    fig: "内分泌腺",
  },
  {
    kicker: '5.1', title: "激素如何起作用", sub: "受体、第二信使与类固醇",
    body: `
      <p class="lede">激素只有与受体结合才起作用。受体在哪里,取决于激素溶于水还是溶于脂肪。</p>
      <ul>
        <li><b>水溶性激素</b>(如胰岛素这样的肽类和蛋白质,以及肾上腺素这样的胺类激素)不能穿过细胞膜。它们与<b>细胞表面的受体</b>结合,在细胞内引发<b>第二信使</b>,最常见的是<b>环磷酸腺苷(cAMP)</b>。第二信使激活酶,信号因而被放大:一个激素分子可以改变成千上万个反应。</li>
        <li><b>脂溶性激素</b>(由胆固醇合成的类固醇,如皮质醇、雌激素和睾酮,以及甲状腺激素)直接穿过细胞膜,与<b>细胞内的受体</b>结合。激素与受体的复合物作用于 DNA,改变哪些基因被读取,所以这类效应起效较慢,但持续更久。</li>
      </ul>
      <p>这张图展示了两种方式:一个肽类激素与表面受体结合,cAMP 在细胞内扩散(左);一个类固醇进入细胞,并在细胞核附近与它的受体结合(右)。</p>
      <p>细胞的反应还取决于它有多少受体:激素水平持续偏高时,细胞可以合成更少的受体(<b>下调</b>);激素水平偏低时,则合成更多(<b>上调</b>)。</p>`,
    cam: { target: [ST.receptors, 5.4, 0], az: -8, el: 6, dist: 40 }, lit: 'surfaceR', look: {}, scene: 'receptors',
    fig: "两种进入方式",
  },
  {
    kicker: '5.2', title: "下丘脑和垂体", sub: "脑与腺体之间的总枢纽",
    body: `
      <p class="lede">垂体只有豌豆大小,通过一个柄挂在下丘脑下面。它有两个部分,工作方式完全不同。</p>
      <p><b>垂体前叶</b>是腺组织。下丘脑通过一组很短的血管,即<b>门脉系统</b>,把<b>释放</b>激素和<b>抑制</b>激素送给它,它据此合成并释放自己的激素:</p>
      ${tbl(['hormone', 'target', 'effect'], M.ANTERIOR)}
      <p><b>垂体后叶</b>是神经组织,自己不合成激素。下丘脑中的神经元合成两种激素,沿轴突向下运送,由垂体后叶储存并释放:</p>
      ${tbl(['hormone', 'target', 'effect'], M.POSTERIOR)}
      <p>这张图交替演示两条路径:血液(红色)通向前叶,轴突(蓝色)通向后叶。</p>`,
    cam: { target: [ST.pituitary, 5.0, 0], az: -10, el: 6, dist: 34 }, lit: 'anterior', look: {}, scene: 'pituitary',
    fig: "两个叶,两条路径",
  },
  {
    kicker: '5.3', title: "负反馈:甲状腺", sub: "激素水平如何保持在正常范围",
    body: `
      <p class="lede">大多数激素受<b>负反馈</b>调控:激素自身的作用会关闭它的释放。甲状腺是标准的例子。</p>
      <ol>
        <li>下丘脑释放 <b>TRH</b>(促甲状腺激素释放激素)。</li>
        <li>TRH 使垂体前叶释放 <b>TSH</b>(促甲状腺激素)。</li>
        <li>TSH 使甲状腺释放 <b>T₄ 和 T₃</b>,它们由氨基酸酪氨酸和碘合成。合成的 T₄ 要多得多,但 T₃ 的活性更强;细胞会把 T₄ 转变成 T₃。</li>
        <li>T₃ 和 T₄ 提高几乎每个细胞的代谢率,同时也反馈给下丘脑和垂体,使 <b>TRH 和 TSH 的释放减慢</b>。</li>
      </ol>
      <p>当激素水平偏低时,反馈弱,所以有更多的 TRH 和 TSH 释放,激素水平上升;当水平偏高时,反馈强,释放减少。这张图演示了这个回路。</p>
      <p>饮食中碘太少,就意味着甲状腺激素太少,所以反馈弱,TSH 一直很高,促使腺体增大:这就是<b>甲状腺肿</b>。这也是食盐要加碘的原因。</p>`,
    cam: { target: [ST.thyroid, 5.2, 0], az: -8, el: 6, dist: 38 }, lit: 'feedbackT', look: {}, scene: 'thyroid',
    fig: "使它保持稳定的回路",
  },
  {
    kicker: '5.4', title: "血糖:胰岛素和胰高血糖素", sub: "胰分泌的两种激素,作用方向相反",
    body: `
      <p class="lede">胰既是消化腺,也是内分泌腺。它的<b>胰岛</b>使空腹血糖保持在一个很窄的范围内,约 ${M.GLU.normal[0]}–${M.GLU.normal[1]} mg/dL。</p>
      <ul>
        <li>饭后血糖升高;<b>β 细胞</b>释放<b>胰岛素</b>。胰岛素使肌细胞和脂肪细胞摄取葡萄糖,肝则把葡萄糖储存为<b>糖原</b>。血糖下降。</li>
        <li>两餐之间血糖下降;<b>α 细胞</b>释放<b>胰高血糖素</b>。肝分解糖原并合成新的葡萄糖,释放到血液中。血糖升高。</li>
      </ul>
      <p>这张图画出了某一天的一段时间:半小时时吃了一餐,血糖上升,胰岛素作出反应,数小时后血糖下降,由胰高血糖素应对。</p>
      <p>在<b>糖尿病</b>中,这个调节失灵了:<b>1 型</b>是免疫系统破坏了 β 细胞,所以没有胰岛素;<b>2 型</b>更常见,是细胞对胰岛素反应不良。血糖持续偏高(高血糖);两次检测空腹血糖达到 ${M.GLU.diabetes} mg/dL 或更高,是通常的诊断标准(美国糖尿病协会)。</p>`,
    cam: { target: [ST.glucose, 4.4, 0], az: -6, el: 4, dist: 46 }, lit: 'glucoseG', look: {}, scene: 'glucose',
    fig: "饭后",
  },
  {
    kicker: '5.5', title: "肾上腺与应激", sub: "皮质和髓质",
    body: `
      <p class="lede">每个肾上腺位于一个肾的上方,实际上是两个腺体合在一起:外层的<b>皮质</b>合成类固醇激素,内层的<b>髓质</b>的作用相当于交感神经系统的一部分。</p>
      ${tbl(['layer', 'makes', 'effect'], M.ZONES.map(z => [z.name, z.makes, z.does]))}
      <p>应激反应有两种速度:</p>
      <ul>
        <li><b>快:</b>交感神经刺激髓质,髓质在几秒内释放<b>肾上腺素</b>和<b>去甲肾上腺素</b>(约 4 比 1):心率、血压和血糖升高。</li>
        <li><b>慢:</b>下丘脑释放 CRH,垂体释放 ACTH,皮质释放<b>皮质醇</b>,它在数小时内使血糖升高(来自蛋白质和脂肪),并抑制炎症和免疫系统。皮质醇长期偏高是有代价的:肌肉萎缩、伤口愈合不良、更多的感染。</li>
      </ul>
      <p>这张图把腺体切开,由外向内依次点亮每一层。</p>`,
    cam: { target: [ST.adrenal + 1, 4.6, 0], az: -6, el: 8, dist: 34 }, lit: 'fasc', look: {}, scene: 'adrenal',
    fig: "肾上腺,由外向内",
  },
  {
    kicker: '5.6', title: "卵巢周期与子宫周期", sub: "约 28 天里的 FSH、LH、雌激素和孕激素",
    body: `
      <p class="lede">生殖系统通过减数分裂产生<b>配子</b>,即卵子和精子,每个配子有 ${M.CHROMO.gamete} 条染色体。男性的睾丸从青春期起在 FSH 和睾酮(在 LH 的作用下释放)的作用下持续产生精子。女性的卵子在每月一次的周期中成熟,这张图画出了一个典型的 ${M.DAYS} 天周期(曲线形状为示意)。</p>
      <ul>
        <li><b>第 1–${M.MENSES} 天,月经:</b>子宫内膜脱落。</li>
        <li><b>卵泡期:</b>FSH 使卵巢中的一个卵泡生长;卵泡分泌<b>雌激素</b>,重建子宫内膜。</li>
        <li><b>排卵,约在第 ${M.OVULATE} 天:</b>高水平的雌激素使垂体从负反馈转为正反馈,<b>LH 峰</b>使卵泡释放出卵子。</li>
        <li><b>黄体期:</b>排空的卵泡变成<b>黄体</b>,分泌<b>孕激素</b>(和雌激素),使子宫内膜保持准备就绪。如果没有怀孕,黄体约两周后退化;孕激素下降,月经再次开始。</li>
      </ul>
      <p>周期长度因人而异;黄体期是比较恒定的部分,所以排卵大约在下一次月经来潮<i>前</i> 14 天。</p>`,
    cam: { target: [ST.cycle, 5.0, 0], az: -6, el: 4, dist: 38 }, lit: 'lhC', look: {}, scene: 'cycle',
    fig: "一个循环",
  },
  {
    kicker: '5.7', title: "受精与妊娠", sub: "受精卵、卵裂、着床与 hCG",
    body: `
      <p class="lede">受精通常发生在输卵管。到达卵子的众多精子中,只有一个与它融合,之后卵子的外膜会阻止其余的精子。</p>
      <p>融合后的细胞,即<b>受精卵</b>,有 ${M.CHROMO.gamete} + ${M.CHROMO.gamete} = ${M.CHROMO.zygote} 条染色体。它通过有丝分裂不断分裂而不生长(<b>卵裂</b>):2 个细胞,4 个,8 个,然后是一个实心的球,即<b>桑椹胚</b>,再然后是一个中空的<b>囊胚</b>,在受精后约一周着床于子宫内膜。这张图演示了最初的几步。</p>
      <p>着床的囊胚的外层释放<b>人绒毛膜促性腺激素(hCG)</b>,使黄体继续存活并分泌孕激素,所以子宫内膜不会脱落。验孕就是检测 hCG。后来由胎盘接手,分泌孕激素和雌激素。</p>
      <p>足月妊娠从受精算起约持续 ${M.WEEKS} 周(从末次月经算起约 40 周)。分娩是正反馈的一个例子:子宫颈被牵张,释放<b>催产素</b>,使宫缩增强,宫缩增强又使子宫颈被牵张得更厉害。</p>`,
    cam: { target: [ST.fert, 5.0, 0], az: -8, el: 6, dist: 32 }, lit: 'zygoteF', look: {}, scene: 'fert',
    fig: "最初的几次分裂",
  },
];

const gland = k => ({ text: `${gl(k).name}: ${gl(k).makes}; ${gl(k).does}.`, facts: s => [["当前点亮", glandNow(s).name]] });
const zone = k => ({ text: `${zn(k).name}: ${zn(k).makes}. ${zn(k).does}.`, facts: s => [["当前点亮", zoneNow(s).name]] });
export const PLATES = {
  bodyE: { text: "透明显示的身体,展示内分泌腺。", facts: () => [["显示的腺体", `${M.GLANDS.length}`]] },
  hypothalamusE: gland('hypothalamusE'), pituitaryE: gland('pituitaryE'), pineal: gland('pineal'), thyroidE: gland('thyroidE'), parathyroid: gland('parathyroid'),
  thymus: gland('thymus'), adrenalE: gland('adrenalE'), pancreasE: gland('pancreasE'), gonads: gland('gonads'),
  cellsR: { text: "两个靶细胞。激素只影响带有它的受体的细胞。", facts: () => [['receptor', "只针对一种激素"]] },
  surfaceR: { text: "细胞膜上的受体,用于不能穿过细胞膜的激素。", facts: () => [['hormones', "肽类、蛋白质、肾上腺素"]] },
  innerR: { text: "细胞内的受体,用于能扩散穿过细胞膜的激素。", facts: () => [['hormones', "类固醇、甲状腺激素"], ["作用于", "基因表达"]] },
  hormoneR: { text: "一个肽类激素(左)和一个类固醇激素(右)。", facts: s => [['now', M.recStep(M.U(s, 'receptors'))]] },
  cAMP: { text: "环磷酸腺苷(cAMP),最常见的第二信使:它在细胞内传递并放大信号。", facts: () => [["由什么做成", 'ATP']] },
  hypo: { text: "下丘脑和托住垂体的漏斗柄(漏斗)。", facts: () => [['makes', "释放激素;ADH 和催产素"]] },
  anterior: { text: "垂体前叶:腺组织,受门脉血液带来的激素控制。", facts: () => M.ANTERIOR.map(a => [a[0], a[1]]) },
  posterior: { text: "垂体后叶:储存并释放两种下丘脑激素的神经组织。", facts: () => M.POSTERIOR.map(a => [a[0], a[1]]) },
  pitH: { text: "运行中的激素:释放激素流向前叶,ADH 和催产素沿轴突流向后叶。", facts: s => [["当前路线", M.cycle(s, 'pituitary', 2).k ? "轴突(后叶)" : "门脉血液(前叶)"]] },
  axisT: { text: "甲状腺轴,自上而下。", facts: () => M.AXIS.slice(0, 3).map((a, i) => [a, `releases ${M.AXIS_H[i]}`]) },
  thyroidT: { text: "甲状腺:两个叶由峡部连接,位于气管前方。", facts: () => [['needs', 'iodine'], ["活性更强", 'T₃']] },
  downT: { text: "每种激素触发下一级腺体。", facts: s => [["当前释放", M.driveAt(M.U(s, 'thyroid')) > 0.5 ? 'high' : 'low']] },
  feedbackT: { text: "负反馈:甲状腺激素使 TRH 和 TSH 的释放减慢。", facts: s => [["当前能级", M.levelAt(M.U(s, 'thyroid')) > 0.5 ? "高:强反馈" : "低:弱反馈"]] },
  levelT: { text: "血液中甲状腺激素的水平(相对值)。", facts: s => [['now', `刻度的 ${Math.round(100 * M.levelAt(M.U(s, 'thyroid')))}%`]] },
  glucoseG: { text: "含一餐的五小时内的血糖(示意)。", facts: s => { const t = M.tGlu(M.U(s, 'glucose')); return [['now', `${Math.round(M.gluAt(t))} mg/dL`], ['hour', t.toFixed(1)]]; } },
  normalG: { text: "正常的空腹范围。", facts: () => [['range', `${M.GLU.normal[0]}–${M.GLU.normal[1]} mg/dL`], ["糖尿病(空腹)", `${M.GLU.diabetes} mg/dL 或更高`]] },
  islets: { text: "一个胰岛,它释放的两种激素以柱形表示。", facts: () => [["β 细胞", 'insulin'], ["α 细胞", 'glucagon']] },
  insulin: { text: "胰岛素:血糖高时释放;使血糖降低。", facts: () => [['from', "β 细胞"], ['liver', "储存糖原"]] },
  glucagon: { text: "胰高血糖素:血糖低时释放;使血糖升高。", facts: () => [['from', "α 细胞"], ['liver', "分解糖原"]] },
  kidneyA: { text: "肾,肾上腺位于其上方。", facts: () => [["肾上腺又称", "肾上腺"]] },
  glom: zone('glom'), fasc: zone('fasc'), retic: zone('retic'), medulla: zone('medulla'),
  hormonesC: { text: "28 天周期中的激素水平(形状为示意):FSH、雌激素、今天的标记。", facts: s => [['day', `${Math.min(Math.floor(M.dayAt(M.U(s, 'cycle'))) + 1, M.DAYS)}`]] },
  lhC: { text: "LH:它的峰值由高水平的雌激素引发,触发排卵。", facts: () => [['ovulation', `约第 ${M.OVULATE} 天`]] },
  progC: { text: "孕激素,排卵后由黄体分泌。", facts: () => [['keeps', "准备好着床的子宫内膜"]] },
  ovaryC: { text: "卵巢:一个卵泡生长、排卵,并变成黄体。", facts: s => [['now', M.phase(M.dayAt(M.U(s, 'cycle')))]] },
  liningC: { text: "子宫内膜:脱落、重建、维持。", facts: s => [['now', M.phase(M.dayAt(M.U(s, 'cycle')))]] },
  eggF: { text: "卵子(次级卵母细胞),在它的外膜内。", facts: () => [['chromosomes', `${M.CHROMO.gamete}`]] },
  spermF: { text: "精子到达卵子。", facts: () => [["条染色体,各自", `${M.CHROMO.gamete}`]] },
  zygoteF: { text: "受精卵及其最初的分裂(卵裂)。", facts: s => [['now', M.FERT[M.fertAt(M.U(s, 'fert'))]], ['chromosomes', `${M.CHROMO.zygote}`]] },
};
