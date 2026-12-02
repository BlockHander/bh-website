// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第 5 章", title: "细胞骨架", sub: "细胞骨架丝、动态不稳定性与马达蛋白",
    body: `
      <p class="lede">细胞有骨架,但不是固定不变的。三种蛋白丝不断地组装和拆解,使细胞能够保持形状、改变形状、爬行、分裂,并把东西从一处运到另一处。</p>
      <p>其中两种,肌动蛋白丝和微管,有极性并且是动态的,马达蛋白沿着它们行走。第三种,中间丝,是承受拉力的绳索。本章先用亚基把每一种搭起来,然后把马达放上去。</p>`,
    cam: { target: [ST.fil, 0.2, 0], az: -18, el: 10, dist: 26 }, lit: 'mt', look: {}, scene: 'fil',
    fig: "三种丝,按比例",
  },
  {
    kicker: '5.1', title: "三种丝", sub: "肌动蛋白、中间丝、微管",
    body: `
      <p class="lede">每种丝都是由一种蛋白质亚基组成的聚合物,靠许多弱键结合,所以亚基可以在末端加上或脱落,而不会使丝在中间断开。</p>
      <table class="data">
        <tr><th>丝</th><th>宽度</th><th>亚基</th><th>极性</th><th>马达</th></tr>
        ${M.FILAMENTS.map(x => `<tr><td>${x.name}</td><td>${x.d} nm</td><td>${x.sub}</td><td>${x.polar}</td><td>${x.motor}</td></tr>`).join('')}
      </table>
      <p><b>肌动蛋白丝</b>是两股球状肌动蛋白互相缠绕而成,沿丝每个亚基占 ${M.ACTIN_RISE} nm:1 微米中约有 ${big(M.ACTIN_PER_UM)} 个亚基。它们形成质膜下的皮层、微绒毛、爬行细胞的前缘,以及把细胞一分为二的收缩环。</p>
      <p><b>微管</b>是由 ${M.MT.pf} 条原丝构成的中空管,每条原丝是一列长 ${M.MT.dimer} nm 的 αβ-微管蛋白二聚体。1 微米含有 ${M.MT.pf} × 1,000/${M.MT.dimer} = ${big(M.MT_PER_UM)} 个二聚体。每个二聚体都朝同一方向,β-微管蛋白朝向<b>正端</b>,所以这根管有极性。它们从中心体向四周辐射,构成有丝分裂纺锤体,也是长距离运输的轨道。</p>
      <p><b>中间丝</b>是由长的卷曲螺旋蛋白拧成的绳索,交错排列,所以这根绳没有极性,也没有马达。它们最结实:皮肤和毛发中的角蛋白,轴突中的神经丝,以及核膜下的核纤层蛋白。角蛋白 5 或 14 的突变使单纯型大疱性表皮松解症患者的皮肤一碰就起水疱;核纤层蛋白 A 的突变导致早衰症。</p>`,
    cam: { target: [ST.fil, 0.2, 0], az: -10, el: 8, dist: 25 }, lit: 'mt', look: {}, scene: 'fil',
    fig: "肌动蛋白、中间丝、微管",
  },
  {
    kicker: '5.2', title: "肌动蛋白的组装", sub: "临界浓度与踏车运动",
    body: `
      <p class="lede">丝的一端获得亚基的速率与游离单体浓度 <i>c</i> 成正比,而失去亚基的速率是恒定的。两者之差就是它生长的速度:</p>
      <div class="eq">${tex(String.raw`\frac{dn}{dt} = k_{\text{on}}\,c - k_{\text{off}}, \qquad C_c = \frac{k_{\text{off}}}{k_{\text{on}}}`)}</div>
      <p>高于<b>临界浓度</b> <i>C</i><sub>c</sub> 时,这一端生长;低于它时,这一端缩短。对于 ATP-肌动蛋白(波拉德,1986):</p>
      <table class="data">
        <tr><th>末端</th><th><i>k</i><sub>on</sub> (µM⁻¹ s⁻¹)</th><th><i>k</i><sub>off</sub> (s⁻¹)</th><th><i>C</i><sub>c</sub></th></tr>
        <tr><td>正端(倒刺端)</td><td>${M.ENDS.plus.kon}</td><td>${M.ENDS.plus.koff}</td><td>${f(M.CC_PLUS, 2)} µM</td></tr>
        <tr><td>负端(尖端)</td><td>${M.ENDS.minus.kon}</td><td>${M.ENDS.minus.koff}</td><td>${f(M.CC_MINUS, 2)} µM</td></tr>
      </table>
      <p>两端不同,是因为亚基加入后不久就会水解它的 ATP。在两个临界浓度之间,正端生长而负端缩短。在两者之间的某一个浓度上,获得恰好等于失去,丝保持长度不变,而它的亚基从中流过:这就是<b>踏车运动</b>。</p>
      <div class="eq">${tex(String.raw`k^+_{\text{on}}c - k^+_{\text{off}} = k^-_{\text{off}} - k^-_{\text{on}}c \;\Rightarrow\; c = \frac{${M.ENDS.plus.koff} + ${M.ENDS.minus.koff}}{${M.ENDS.plus.kon} + ${M.ENDS.minus.kon}} = ${f(M.C_TREAD, 2)}\ \mu\text{M}`)}</div>
      <p>其中每一端每秒更替 ${f(M.FLUX, 2)} 个亚基。在细胞中,有一些蛋白质对此进行引导:profilin 把单体送到正端,Arp2/3 复合物以 70° 角启动分支,formin 构建长的无分支的肌动蛋白束,cofilin 切断老的 ADP 丝,封端蛋白阻止正端生长。在爬行细胞的前部,一个分支网络顶着膜聚合,把它向前推。</p>`,
    cam: { target: [ST.tread, 0.4, 0], az: 0, el: 3, dist: 26 }, lit: 'treadmill', look: {}, scene: 'tread',
    fig: "每一端的速率与踏车运动",
  },
  {
    kicker: '5.3', title: "动态不稳定性", sub: "时而生长、时而坍塌的微管",
    body: `
      <p class="lede">微管不会稳定在一个恒定的长度。它先稳定地生长一段时间,然后突然快速缩短,还可能被拯救,再次生长。蒂姆·米奇森和马克·基施纳于 1984 年把这称为<b>动态不稳定性</b>。</p>
      <p>开关是 GTP。微管蛋白二聚体带着 GTP 加入,不久后将其水解。当生长快于水解时,末端保留一个 <b>GTP 帽</b>,保持笔直。如果帽丢失了,其下喜欢卷曲的 GDP-微管蛋白就会向外剥开,微管随之解体:这是一次<b>灾变</b>。重新获得帽叫<b>拯救</b>。</p>
      <p>间期细胞中的典型速率,生长时在 ${M.DYN.grow} µm/min 量级,缩短时在 ${M.DYN.shrink} µm/min 量级(图中的记录用的就是这些,细节是编造的)。以 ${M.DYN.grow} µm/min 生长会增加</p>
      <div class="eq">${tex(String.raw`\frac{${M.DYN.grow}\,000\ \text{nm/min}}{60\ \text{s/min} \times ${M.MT.dimer}\ \text{nm}} \times ${M.MT.pf} = ${big(M.DIMERS_S)}\ \text{dimers per second}`)}</div>
      <p>随机性正是关键:从中心体发出的微管向各个方向探测细胞,只有在某个东西使它们的末端稳定的地方才能存活下来,例如有丝分裂中的动粒。有几种抗癌药就是通过冻结或阻断这一过程起作用的:</p>
      <table class="data">
        <tr><th>药物</th><th>作用</th><th>用途</th></tr>
        ${M.DRUGS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>分裂中的细胞受到的打击最大,因为不能改变长度的纺锤体无法把染色体拉开。</p>`,
    cam: { target: [ST.dyn, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'lengthRecord', look: {}, scene: 'dyn',
    fig: "一根微管的一生",
  },
  {
    kicker: '5.4', title: "马达蛋白", sub: "驱动蛋白、动力蛋白和肌球蛋白",
    body: `
      <p class="lede">马达蛋白把 ATP 转变成沿丝前进的步子。每个马达结合它的轨道,在水解 ATP 时改变形状,然后松开,周而复始,始终朝同一个方向。</p>
      <table class="data">
        <tr><th>马达</th><th>轨道</th><th>方向</th><th>工作</th></tr>
        <tr><td>驱动蛋白(大多数)</td><td>微管</td><td>朝正端</td><td>沿轴突向外;纺锤体</td></tr>
        <tr><td>动力蛋白</td><td>微管</td><td>朝负端</td><td>回到细胞体;纤毛</td></tr>
        <tr><td>肌球蛋白</td><td>肌动蛋白</td><td>(多数)朝正端</td><td>收缩;运载囊泡</td></tr>
      </table>
      <p><b>驱动蛋白-1</b>交替迈步地行走。它的两个头轮流工作:后面的头越过已结合的头向前摆动 16 nm,而货物每消耗一个 ATP 前进 ${M.KIN.step} nm,恰好是一个微管蛋白二聚体。以约 ${M.KIN.speed} µm/s 的速度,即</p>
      <div class="eq">${tex(String.raw`\frac{${M.KIN.speed * 1000}\ \text{nm/s}}{${M.KIN.step}\ \text{nm per step}} = ${M.STEPS_S}\ \text{steps (and ATP) per second}`)}</div>
      <p>马达在长的细胞中最重要。腿部运动神经元的轴突可以长达 ${M.AXON.length / 1000} m,而它的几乎所有蛋白质都是在细胞体中合成的。驱动蛋白介导的快速轴突运输每天把囊泡运送约 ${M.AXON.fast} mm:走完全程需要 ${f(M.FAST_DAYS)} 天。细胞骨架蛋白的慢速运输每天约 ${M.AXON.slow} mm,大约需要 ${f(M.SLOW_YEARS)} 年。</p>
      <p>单个驱动蛋白在脱落之前大约可以走一百步,所以一个马达可以把囊泡沿微管运送几微米。体积更大、更不规则的动力蛋白常常成组工作。</p>`,
    cam: { target: [ST.kin, 0.6, 0], az: -10, el: 8, dist: 25 }, lit: 'kinesin', look: {}, scene: 'kin',
    fig: "驱动蛋白朝正端行走",
  },
  {
    kicker: '5.5', title: "纤毛", sub: "9 + 2 轴丝",
    body: `
      <p class="lede">纤毛和鞭毛是由微管构成的鞭子。它们的核心,即<b>轴丝</b>,在原生生物、精子和气道中都是一样的:${M.CIL.doublets} 对二联微管围绕着一对中央微管,即“9 + 2”排列。</p>
      <p>每个二联体上都有一排排<b>轴丝动力蛋白</b>臂,在相邻的二联体上朝其负端行走。如果二联体是自由的,它们就会互相滑过;但它们由 nexin 连接并锚定在基部,不能滑动,于是滑动变成了弯曲。交替发生在两侧的弯曲构成摆动:一次僵直的有效摆动和一次卷曲的恢复摆动。</p>
      <p>气道内壁的一个细胞约有 ${M.CILIA_PER_CELL} 根纤毛,每秒摆动约 ${M.CIL.beat} 次,成波浪状,把一层带着被困的灰尘和细菌的黏液扫向喉部。</p>
      <p>在<b>原发性纤毛运动障碍</b>(卡塔格内综合征)中,动力蛋白臂有缺陷。患者长期有鼻窦和肺部感染,男性通常不育,因为精子不会游动,约有一半患者的器官位于镜像的另一侧(内脏反位),因为早期胚胎中的纤毛决定了哪一侧是左侧。</p>
      <p>几乎每个人体细胞还有一根<b>初级纤毛</b>(9 + 0,没有中央对,没有马达),它不摆动而是感受:它聚集着 Hedgehog 等信号的受体,在肾小管中则感受液体流动。它的缺陷会导致多囊肾病。</p>`,
    cam: { target: [ST.cil, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'axoneme', look: {}, scene: 'cil',
    fig: "轴丝与摆动",
  },
];

export const PLATES = {
  actin: { text: "两股肌动蛋白亚基互相缠绕,正端(倒刺端)在右侧。", facts: () => [['width', "7 nm"], ["每 µm", `≈ ${big(M.ACTIN_PER_UM)} 个亚基`]] },
  ifil: { text: "八个卷曲螺旋四聚体拧成一根绳:没有极性,没有马达,抗拉强度很大。", facts: () => [['width', "10 nm"], ['examples', "角蛋白、波形蛋白、核纤层蛋白"]] },
  mt: { text: "十三条 αβ-微管蛋白原丝(α 灰色,β 白色)围绕一个中空的核心,正端在右侧。", facts: () => [['width', "25 nm"], ['protofilaments', `${M.MT.pf}`], ["每 µm 的二聚体数", big(M.MT_PER_UM)]] },
  plusEnd: { text: "倒刺端的生长速率随游离 ATP-肌动蛋白的变化:结合和解离都快,临界浓度低。", facts: () => [['k_on', `${M.ENDS.plus.kon} µM⁻¹s⁻¹`], ['k_off', `${M.ENDS.plus.koff} s⁻¹`], ["Cc", `${f(M.CC_PLUS, 2)} µM`]] },
  minusEnd: { text: "尖端:结合较慢,临界浓度较高。", facts: () => [['k_on', `${M.ENDS.minus.kon} µM⁻¹s⁻¹`], ['k_off', `${M.ENDS.minus.koff} s⁻¹`], ["Cc", `${f(M.CC_MINUS, 2)} µM`]] },
  treadmill: { text: "在踏车运动的浓度下,每当一个亚基离开负端,就有一个亚基(红色,ATP-肌动蛋白)加入正端:丝的长度不变,却在移动。", facts: () => [['concentration', `${f(M.C_TREAD, 2)} µM`], ['flux', `${f(M.FLUX, 2)} subunits/s`]] },
  centrosome: { text: "中心体:一对中心粒,周围是一团 γ-微管蛋白环复合物,它们启动微管并固定其负端。", facts: () => [['nucleator', "γ-微管蛋白环复合物"]] },
  dynMT: { text: "一根带有 GTP 帽(红色)的微管在生长;没有帽时,原丝向外卷曲,微管迅速缩短。", facts: s => { const u = M.phase(s.c, M.DYN.run); return [['state', M.growing(u) ? 'growing' : M.lengthAt(u) > 0 ? 'shrinking' : 'gone'], ['length', `${f(M.lengthAt(u), 2)} µm`]]; } },
  lengthRecord: { text: "它在一次过程中的长度:生长、一次灾变、快速缩短、一次拯救、生长,以及最后的坍塌。", facts: () => [['growth', `${M.DYN.grow} µm/min`], ['shrinkage', `${M.DYN.shrink} µm/min`]] },
  track: { text: "一条微管轨道,线条标出每个 8 nm 的微管蛋白二聚体。", facts: () => [["正端", 'right']] },
  kinesin: { text: "驱动蛋白-1:两个头由一条卷曲螺旋的柄连接;每个 ATP 使后头移动 16 nm,货物移动 8 nm。", facts: s => [["已走的步数", `${M.kinStepAt(s.c) % 8}`], ['speed', `${M.KIN.speed} µm/s`], ["每秒步数", `${M.STEPS_S}`]] },
  cargoVes: { text: "一个囊泡被运向正端,如同快速轴突运输。", facts: () => [["快速运输", `${M.AXON.fast} mm/day`], ["沿着 1 m 长的轴突向下", `${f(M.FAST_DAYS)} days`]] },
  axoneme: { text: "九个二联体(一个 A 管和一个 B 管)围绕着两根中央微管,位于纤毛膜内。", facts: () => [['pattern', '9 + 2'], ["初级纤毛", '9 + 0']] },
  dyneinArms: { text: "每个二联体上的外臂和内臂动力蛋白在相邻的二联体上行走;连在一起的二联体不是滑动,而是弯曲。", facts: () => [['direction', "朝负端"]] },
  beat: { text: "一根运动纤毛:先是笔直的有效摆动,然后是卷曲的恢复摆动,把黏液向前推送。", facts: () => [["每秒摆动次数", `≈ ${M.CIL.beat}`], ["每个气道细胞的纤毛数", `≈ ${M.CILIA_PER_CELL}`]] },
};
