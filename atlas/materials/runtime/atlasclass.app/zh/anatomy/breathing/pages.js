// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const aw = k => M.AIRWAY.find(a => a.key === k);
const awNow = s => M.AIRWAY[M.cycle(s, 'airway', M.AIRWAY.length).k];
const sat = p => Math.round(M.satAt(p));
const ex = { p1: M.ATM, v1: M.BOY.v0, v2: M.BOY.v0 + M.BOY.dv };

export const PAGES = [
  {
    kicker: "第 7 章", title: "呼吸与气体交换", sub: "气道、呼吸的力学、肺容量、气体交换与运输、调控",
    body: `
      <p class="lede">每个细胞都需要稳定的 O₂ 供应,也必须排出 CO₂。呼吸系统让空气靠近血液;心血管系统把气体运到细胞,再从细胞运走。</p>
      <p>空气只走一条路径,这张图从最上面开始依次点亮:</p>
      ${tbl(['part', 'does', 'zone'], M.AIRWAY.map(a => [a.name, a.does, a.zone]))}
      <p><b>传导区</b>从鼻一直到最小的细支气管,只负责输送、清洁、加温和湿润空气。它的内壁用黏液粘住灰尘,纤毛把黏液向上扫到喉咙,再被咽下去(<b>黏液纤毛清除系统</b>),吸烟会使纤毛麻痹。气体交换只发生在<b>呼吸区</b>:最小的细支气管、肺泡管和肺泡。</p>`,
    cam: { target: [ST.airway, 6.4, 0], az: -10, el: 6, dist: 30 }, lit: 'trachea', look: {}, scene: 'airway',
    fig: "从鼻到肺泡",
  },
  {
    kicker: '7.1', title: "肺泡", sub: "空气与血液相遇的地方",
    body: `
      <p class="lede">肺中有数亿个肺泡,每个肺泡都被毛细血管包绕。它们合在一起,形成一个巨大而很薄的气体交换面。</p>
      ${tbl(['cell', 'where', 'does'], M.ALV_CELLS)}
      <p><b>呼吸膜</b>,即肺泡壁加上毛细血管壁,极薄,所以气体通过简单的<b>扩散</b>,不到一秒就能穿过。图中 O₂ 进入血液,CO₂ 离开血液。</p>
      <p>衬在肺泡内面的水有表面张力,使肺泡趋于塌陷。<b>表面活性物质</b>能降低表面张力。很早出生的婴儿可能还不能合成足够的表面活性物质,所以肺泡每次呼吸都会塌陷(呼吸窘迫综合征)。任何使呼吸膜变厚的情况(肺炎中的积液)或破坏肺泡的情况(肺气肿),都会使气体交换变慢。</p>`,
    cam: { target: [ST.alveolus, 5.6, 0], az: -8, el: 8, dist: 30 }, lit: 'capA', look: {}, scene: 'alveolus',
    fig: "空气与血液相遇",
  },
  {
    kicker: '7.2', title: "我们如何呼吸", sub: "玻意耳定律、膈和压强差",
    body: `
      <p class="lede">空气从高压流向低压。呼吸的原理,是改变胸腔的容积,从而改变肺内的压强。</p>
      <p><b>玻意耳定律:</b>一定量的气体在温度不变时,压强和体积成反比:</p>
      <p class="eq">P₁V₁ = P₂V₂</p>
      <p>如果 ${ex.v1} L、压强 ${ex.p1} mm Hg 的空气被拉伸到 ${ex.v2} L,它的压强会降到 ${ex.p1} × ${ex.v1}/${ex.v2} ≈ ${Math.round(M.BOYLE(ex.p1, ex.v1, ex.v2))} mm Hg。肺不会走到这一步,因为压强一比外界空气低出一点点,空气就会涌入;图中空气流入时,压强比 ${M.ATM} 低一两毫米。</p>
      <ul>
        <li><b>吸气</b>(主动):<b>膈</b>收缩并变平,肋间外肌把肋骨抬起。胸腔变大;肺借助胸膜之间的液体贴在胸壁上,随之扩张。肺内压强降到大气压以下,空气流入。</li>
        <li><b>呼气</b>(安静时,被动):肌肉舒张;有弹性的肺回缩,容积变小,压强升到大气压以上,空气流出。用力呼气时会用到腹肌和肋间内肌。</li>
      </ul>`,
    cam: { target: [ST.boyle, 5.2, 0], az: -10, el: 6, dist: 40 }, lit: 'diaphragm', look: {}, scene: 'boyle',
    fig: "容积增大,压强降低",
  },
  {
    kicker: '7.3', title: "肺容量", sub: "潮气量、储备量和肺活量",
    body: `
      <p class="lede"><b>肺量计</b>测量进出肺的空气量。这张图画的是一位典型成年男性的肺量图:平静呼吸,尽力吸气,尽力呼气。</p>
      ${tbl(['volume', 'what', 'about'], [["潮气量(TV)", "一次平静呼吸", `${M.VOL.tv} mL`], ["补吸气量(IRV)", "平静吸气后还能再吸入的空气", `${M.VOL.irv} mL`], ["补呼气量(ERV)", "平静呼气后还能再用力呼出的空气", `${M.VOL.erv} mL`], ["余气量(RV)", "始终留在肺内的空气", `${M.VOL.rv} mL`]])}
      <p>肺容量是几种肺容积之和:</p>
      <p class="eq">肺活量 = TV + IRV + ERV = ${M.VOL.tv} + ${M.VOL.irv} + ${M.VOL.erv} = ${M.VC} mL</p>
      <p class="eq">肺总量 = 肺活量 + RV = ${M.VC} + ${M.VOL.rv} = ${M.TLC} mL</p>
      <p>肺活量通常为 4000–5000 mL;女性的肺容积较小(肺总量约 4200 mL)。余气量不能被呼出,因为胸廓不可能把肺挤空;它使肺泡保持张开,让两次呼吸之间气体交换仍在进行。</p>`,
    cam: { target: [ST.spiro + 0.6, 4.4, 0], az: -6, el: 4, dist: 52 }, lit: 'spiro', look: {}, scene: 'spiro',
    fig: "肺量图",
  },
  {
    kicker: '7.4', title: "气体交换", sub: "分压与扩散",
    body: `
      <p class="lede">混合气体中的每一种气体,都产生总压强中属于它自己的那一份,即它的<b>分压</b>(道尔顿定律)。气体从分压高的地方向分压低的地方扩散。</p>
      <p>空气中约 ${M.O2_FRAC * 100}% 是 O₂,所以在海平面,PO₂ = ${M.O2_FRAC} × ${M.ATM} ≈ ${M.PP.air.o2} mm Hg。在肺泡里它更低,约 ${M.PP.alv.o2},因为新鲜空气与原来就在那里的空气混合了。</p>
      ${tbl(['', "PO₂(mm Hg)", "PCO₂(mm Hg)"], [["到达肺的血液", M.PP.venous.o2, M.PP.venous.co2], ["肺泡气", M.PP.alv.o2, M.PP.alv.co2], ["离开肺的血液", `about ${M.PP.arterial.o2}`, M.PP.arterial.co2]])}
      <p>在肺中(<b>外呼吸</b>),O₂ 顺着 ${M.PP.alv.o2} − ${M.PP.venous.o2} = ${M.PP.alv.o2 - M.PP.venous.o2} mm Hg 的梯度进入血液;CO₂ 顺着只有 ${M.PP.venous.co2 - M.PP.alv.co2} mm Hg 的梯度离开血液,但 CO₂ 溶解和扩散得容易得多,所以交换仍能跟上。在组织中(<b>内呼吸</b>),梯度反过来:O₂ 离开血液,CO₂ 进入血液。</p>`,
    cam: { target: [ST.gas, 2.8, 0], az: -6, el: 6, dist: 40 }, lit: 'ppBars', look: {}, scene: 'gas',
    fig: "顺着梯度扩散",
  },
  {
    kicker: '7.5', title: "运输 O₂ 和 CO₂", sub: "血红蛋白饱和度;碳酸氢盐",
    body: `
      <p class="lede">溶解在血浆中的 O₂ 很少。几乎所有 O₂ 都由血红蛋白运载,而血红蛋白运载多少,取决于周围的 PO₂。</p>
      <p>这张图画的是<b>氧合血红蛋白解离曲线</b>。它的 S 形很重要:</p>
      <ul>
        <li>在肺的 PO₂ 约 ${M.PP.arterial.o2} mm Hg 时,血红蛋白的饱和度约为 ${sat(M.PP.arterial.o2)}%,曲线是平的,所以肺泡 PO₂ 即使下降不少,载氧量也几乎不降低。</li>
        <li>在静息组织的 ${M.PP.venous.o2} mm Hg 时,饱和度仍约为 ${sat(M.PP.venous.o2)}%:血液回来时还留有储备。在曲线陡峭的地方,PO₂ 再降低一点,比如在工作的肌肉中,就会释放出很多 O₂。</li>
      </ul>
      <p>更多的 CO₂、更多的酸(pH 更低)和更高的温度,都是组织努力工作的标志,它们使曲线向右移动(<b>波尔效应</b>):血红蛋白恰好在需要的地方释放出更多的 O₂。蓝色曲线是一条示意的右移曲线。</p>
      ${tbl(["CO₂ 的运输形式", 'share'], M.CO2T)}
      <p>大部分 CO₂ 在红细胞内转变为碳酸氢盐,<b>碳酸酐酶</b>加快这个过程:CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻。在肺中反应逆向进行,CO₂ 被呼出。</p>`,
    cam: { target: [ST.curve, 4.6, 0], az: -6, el: 4, dist: 34 }, lit: 'ohCurve', look: {}, scene: 'curve',
    fig: "S 形曲线",
  },
  {
    kicker: '7.6', title: "呼吸的调控", sub: "脑干和化学感受器",
    body: `
      <p class="lede">呼吸不需要想就能进行,由延髓和脑桥的<b>呼吸中枢</b>设定,它们向膈(通过膈神经)和肋间肌发出有节律的信号。静息的成年人每分钟呼吸约 ${M.RATE[0]} 到 ${M.RATE[1]} 次。</p>
      <p>调节呼吸最强的信号是 <b>CO₂</b>,而不是 O₂。CO₂ 在血液和脑脊液中生成酸(H⁺);延髓中的<b>中枢化学感受器</b>以及主动脉和颈动脉中的<b>外周化学感受器</b>感知到它,延髓使呼吸加快加深,直到多余的 CO₂ 被排出。外周化学感受器也会对 O₂ 的大幅下降作出反应。</p>
      <p>这张图演示了一次屏气:CO₂ 上升,想呼吸的冲动越来越强,恢复呼吸时,呼吸又快又深,直到 CO₂ 回到约 40 mm Hg。这是负反馈,也是你无法故意屏气直到昏过去的原因;呼吸的驱动力先胜出。</p>
      <p><b>过度换气</b>(呼吸比所需的更快)会排出过多的 CO₂,使血液 pH 升高,可能引起头晕和刺痛感。</p>`,
    cam: { target: [ST.control + 0.4, 5.4, 0], az: -6, el: 6, dist: 46 }, lit: 'chemo', look: {}, scene: 'control',
    fig: "由 CO₂ 驱动",
  },
];

const way = k => ({ text: `${aw(k).name}: ${aw(k).does}.`, facts: s => [['zone', aw(k).zone], ["当前点亮", awNow(s).name]] });
export const PLATES = {
  headB: { text: "头部和胸部,透明显示。", facts: () => [['lungs', "右肺(3 叶)和左肺(2 叶)"]] },
  nose: way('nose'), pharynx: way('pharynx'), larynx: way('larynx'), trachea: way('trachea'), bronchi: way('bronchi'), bronchioles: way('bronchioles'), alveoli: way('alveoli'),
  alveolusA: { text: "一个肺泡。", facts: () => [["交换方式", 'diffusion']] },
  alvCells: { text: "肺泡壁的细胞。", facts: () => M.ALV_CELLS.map(c => [c[0], c[2]]) },
  capA: { text: "包绕肺泡的一条肺毛细血管。", facts: () => [["到达时的 PO₂", `${M.PP.venous.o2} mm Hg`], ["离开时的 PO₂", `约 ${M.PP.arterial.o2} mm Hg`]] },
  gasesA: { text: "O₂ 扩散进入血液,CO₂ 扩散出来。", facts: () => [['membrane', "肺泡壁 + 毛细血管壁"]] },
  chest: { text: "胸腔。", facts: () => [['law', "P₁V₁ = P₂V₂"]] },
  lungsB: { text: "肺随着胸廓扩张和回缩。", facts: s => [["当前容积", `${(M.BOY.v0 + M.BOY.dv * M.breathAt(M.U(s, 'boyle'))).toFixed(2)} L(示意)`]] },
  diaphragm: { text: "膈:主要的呼吸肌。", facts: s => [['now', Math.sin(2 * Math.PI * M.U(s, 'boyle')) > 0 ? "收缩:吸气" : "舒张:呼气"]] },
  airB: { text: "空气顺着压强梯度流动。", facts: s => [["当前内部压强", `${M.pressNow(M.U(s, 'boyle')).toFixed(1)} mm Hg`], ['outside', `${M.ATM} mm Hg`]] },
  spiro: { text: "一张肺量图(时间为示意)。", facts: s => { const t = M.U(s, 'spiro') * M.SP.span; return [["当前肺内气量", `${Math.round(M.spAt(t))} mL`]]; } },
  volBars: { text: "四种肺容积,叠在一起。", facts: () => [["肺活量", `${M.VC} mL`], ["肺总量", `${M.TLC} mL`]] },
  alvAir: { text: "肺泡气。", facts: () => [['PO₂', `${M.PP.alv.o2} mm Hg`], ['PCO₂', `${M.PP.alv.co2} mm Hg`]] },
  capG: { text: "肺毛细血管中的血液,从身体的静脉流向心脏左侧。", facts: () => [['arriving', `PO₂ ${M.PP.venous.o2},PCO₂ ${M.PP.venous.co2}`], ['leaving', `PO₂ 约 ${M.PP.arterial.o2},PCO₂ ${M.PP.arterial.co2}`]] },
  gasesG: { text: "O₂ 和 CO₂ 扩散,各自顺着自己的梯度。", facts: () => [["O₂ 梯度", `${M.PP.alv.o2 - M.PP.venous.o2} mm Hg`], ["CO₂ 梯度", `${M.PP.venous.co2 - M.PP.alv.co2} mm Hg`]] },
  ppBars: { text: "O₂(红色)和 CO₂(蓝色)的分压。", facts: () => [["海平面的空气,PO₂", `约 ${M.PP.air.o2} mm Hg`]] },
  ohCurve: { text: "氧合血红蛋白解离曲线。", facts: () => [[`在 ${M.PP.arterial.o2} mm Hg 时`, `约 ${sat(M.PP.arterial.o2)}%`], [`在 ${M.PP.venous.o2} mm Hg 时`, `约 ${sat(M.PP.venous.o2)}%`]] },
  shifted: { text: "向右移动的曲线(示意):波尔效应。", facts: () => [["由……引起", "更多的 CO₂、更低的 pH、更高的温度"]] },
  ohPoints: { text: "肺中和静息组织中的饱和度。", facts: () => [["静息时释放出的", `约 ${sat(M.PP.arterial.o2) - sat(M.PP.venous.o2)} 个百分点`]] },
  medullaB: { text: "延髓和脑桥中的呼吸中枢。", facts: () => [["静息呼吸频率", `约 ${M.RATE[0]}–${M.RATE[1]} 次/分钟`]] },
  chemo: { text: "化学感受器:中枢(延髓)和外周(主动脉体和颈动脉体)。", facts: () => [["主要信号", "CO₂,以 H⁺ 的形式被感知"]] },
  lungsC: { text: "肺按延髓设定的频率呼吸。", facts: s => { const c = M.ctlAt(M.U(s, 'control')); return [["当前汇率", c.rate ? `${Math.round(c.rate)} breaths/min` : 'holding']]; } },
  co2Meter: { text: "血液 PCO₂(示意循环)。", facts: s => [['now', `${M.ctlAt(M.U(s, 'control')).co2.toFixed(0)} mm Hg`], ['normal', "约 40 mm Hg"]] },
};
