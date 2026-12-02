// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const a1 = M.observed(1), a50 = M.observed(0.5);

export const PAGES = [
  {
    kicker: "第 4 章", title: "立体化学", sub: "分子与它的镜像",
    body: `
      <p class="lede">你的双手互为镜像,无论怎样转动,左手也戴不进右手的手套。许多分子也是如此:原子相同,键相同,却是两种不同的化合物。</p>
      <p>图中是溴氯氟甲烷 CHFClBr 和它的镜像。右边的那个在不断旋转;无论转到什么角度,它都与左边的不重合。</p>
      <p>这样的一对分子气味和味道不同,作为药物的作用也不同,因为它们遇到的酶和受体本身就是手性的。本章讲手性和立体中心、用 R 或 S 命名、旋光性、有两个立体中心的分子(非对映体和内消旋化合物),以及烯烃的顺反异构体。</p>`,
    cam: { target: [ST.mirror, 0, 0], az: 0, el: 10, dist: 30 }, lit: 'right', look: {}, scene: 'mirror',
    fig: "CHFClBr 和它的镜像",
  },
  {
    kicker: '4.1', title: "手性", sub: "不能重合的镜像",
    body: `
      <p class="lede">如果一个分子不能与它的镜像重合,它就是<b>手性</b>的。这两种镜像形式是<b>对映体</b>。</p>
      <p>通常的原因是有一个<b>立体中心</b>(手性中心):一个 sp³ 碳连着四个不同的基团。CHFClBr 的碳上有 H、F、Cl 和 Br。交换任意两个基团,就得到对映体。</p>
      <p>有<b>镜面</b>(把分子切成两半,两半互为镜像的平面)的分子是<b>非手性</b>的,能与它的镜像重合。CH<sub>2</sub>ClBr 有两个相同的 H,所以通过 C、Cl 和 Br 的平面是一个镜面:只有一种化合物,没有对映体。</p>
      <p>对映体在普通溶剂中的沸点、熔点、密度和溶解度完全相同。它们的区别只在于与其他手性事物的相互作用:平面偏振光(4.3),以及酶等手性分子。(R)-香芹酮有留兰香的气味,(S)-香芹酮有葛缕子的气味。</p>
      <p><b>找立体中心。</b>寻找连有四个不同基团的 sp³ 碳。CH<sub>2</sub>、CH<sub>3</sub> 和 sp² 碳永远不是立体中心。要比较整个基团,而不只是第一个原子:在 2-丁醇中,C2 上连着 H、OH、CH<sub>3</sub> 和 CH<sub>2</sub>CH<sub>3</sub>,是四个不同的基团。</p>`,
    cam: { target: [ST.mirror, 0, 0], az: 0, el: 10, dist: 28 }, lit: 'plane', look: {}, scene: 'mirror',
    fig: "CHFClBr 的对映体",
  },
  {
    kicker: '4.2', title: "立体中心的命名:R 和 S", sub: "CIP 规则(次序规则)",
    body: `
      <p class="lede">每个立体中心按 Cahn–Ingold–Prelog(CIP)规则标为 <b>R</b> 或 <b>S</b>。</p>
      <ol>
        <li><b>给四个基团排序</b>,依据是与立体中心相连的原子的原子序数:越大,优先级越高。对 2-丁醇:O(${M.Z.O})第一,H(${M.Z.H})最后。</li>
        <li><b>打破相同的情况</b>,再往外看一个原子。乙基的第一个碳连着 (C, H, H),甲基的连着 (H, H, H):在第一个不同之处 C 胜过 H,所以乙基排在甲基之前。</li>
        <li><b>双键算两次</b>:C=O 被当作 C 与两个 O 相连。</li>
        <li><b>转动分子</b>,使优先级最低的(4)指向远离你的方向,然后依次画出 1 → 2 → 3。顺时针是 <b>R</b>(<i>rectus</i>,右);逆时针是 <b>S</b>(<i>sinister</i>,左)。</li>
      </ol>
      <p>图中 H(蓝色)指向纸面内。OH → 乙基 → 甲基是逆时针:<b>(${M.CIP.label})-2-丁醇</b>。</p>
      <p><b>捷径。</b>如果优先级最低的基团反而指向你,就照常画,然后把答案反过来。在楔形–虚线的画法中,交换任意两个基团,R 和 S 就互换。</p>
      <p>R 和 S 来自命名规则;它们并不说明化合物使光向哪个方向旋转。(S)-2-丁醇是 (+);其他的 S 化合物是 (−)。</p>`,
    cam: { target: [ST.cip, 0, 0], az: 0, el: 0, dist: 26 }, lit: 'sweep', look: {}, scene: 'cip',
    fig: "确定 (S)-2-丁醇",
  },
  {
    kicker: '4.3', title: "旋光性", sub: "使光的偏振面发生旋转",
    body: `
      <p class="lede">手性化合物会使平面偏振光的偏振面旋转。对映体使它旋转相同的角度,但方向相反:顺时针是 (+),右旋;逆时针是 (−),左旋。</p>
      <p><b>旋光仪</b>测量观测到的旋光度 α。它取决于光通过的样品有多少,所以用<b>比旋光度</b>来报告:</p>
      <div class="eq">${tex(String.raw`[\alpha] = \frac{\alpha}{l\,c} \qquad (l \text{ in dm},\ c \text{ in g/mL})`)}</div>
      <p>(S)-2-丁醇纯品的 [α] 约为 +${M.ROT.spec}°。在 ${M.ROT.l} dm 长的管中装满纯液体(密度 ${M.ROT.d} g/mL):α = ${M.ROT.spec} × ${M.ROT.l} × ${M.ROT.d} = +${a1.toFixed(1)}°。图中把旋转画成四倍大,以便看得见。</p>
      <p>两种对映体 50:50 的混合物,即<b>外消旋混合物</b>,完全不使光旋转。其中一种较多的混合物有<b>对映体过量</b>:</p>
      <div class="eq">${tex(String.raw`ee = \frac{\alpha_\text{observed}}{\alpha_\text{pure}} \times 100\% = \%\,\text{major} - \%\,\text{minor}`)}</div>
      <p>75% S 和 25% R 是 50% ee,使光转过的角度只有一半:在同样的管中是 +${a50.toFixed(1)}°。</p>`,
    cam: { target: [ST.polar, 0, 0], az: 24, el: 16, dist: 26 }, lit: 'light', look: {}, scene: 'polar',
    fig: "旋光仪",
  },
  {
    kicker: '4.4', title: "非对映体与内消旋化合物", sub: "两个立体中心",
    body: `
      <p class="lede">有 <i>n</i> 个立体中心的分子,最多有 2<sup><i>n</i></sup> 个立体异构体。酒石酸有两个,所以最多 ${M.maxStereo(2)} 个:RR、SS、RS 和 SR。</p>
      <ul>
        <li><b>(R,R) 和 (S,S)</b> 互为镜像:对映体。来自葡萄的天然酒石酸是 (R,R)。</li>
        <li><b>(R,S) 和 (S,R)</b> 其实是同一种化合物。它的两半互为镜像,所以整个分子有一个内部镜面(红色):它虽然有立体中心,却是非手性的。这就是<b>内消旋化合物</b>。酒石酸有三种立体异构体,而不是四种。</li>
        <li>(R,R) 和内消旋体是不互为镜像的立体异构体:<b>非对映体</b>。</li>
      </ul>
      <p>与对映体不同,非对映体的物理性质不同:熔点、溶解度、NMR 谱都不一样。可以用普通方法把它们分开。外消旋混合物就是这样被<b>拆分</b>的:让它与某种手性化合物的一个对映体反应,生成两种非对映体,把它们分开,再把手性的那一半去掉。</p>
      <p><b>检验方法。</b>比较两个立体异构体的标记:每个中心都反转(RR 对 SS),是对映体;部分而不是全部反转(RR 对 RS),是非对映体。</p>`,
    cam: { target: [ST.tart, 0, 0], az: 0, el: 10, dist: 32 }, lit: 'mesoplane', look: {}, scene: 'tart',
    fig: "三种酒石酸",
  },
  {
    kicker: '4.5', title: "烯烃的立体异构体:顺、反、E 和 Z", sub: "不能绕双键转动",
    body: `
      <p class="lede">π 键不扭断就无法扭转(1.2),所以 C=C 上的基团固定在一侧或另一侧。</p>
      <p>2-丁烯有两种化合物。<b>顺式</b>:甲基在同一侧(沸点 ${M.BUTENE[0].bp} °C)。<b>反式</b>:在相反两侧(沸点 ${M.BUTENE[1].bp} °C)。它们是非对映体:立体异构体,但不互为镜像。</p>
      <p>只有当双键的每个碳上都带有两个不同的基团时,烯烃才有顺反异构体。丙烯(CH<sub>3</sub>CH=CH<sub>2</sub>)没有:有一个碳上有两个 H。</p>
      <p>对有三个或四个不同基团的烯烃,顺和反是含糊的。<b>E/Z</b> 体系改用 CIP 优先顺序:给每个碳上的两个基团排序。如果两个优先级较高的基团在同一侧,是 <b>Z</b>(<i>zusammen</i>,在一起);在相反两侧,是 <b>E</b>(<i>entgegen</i>,相反)。顺-2-丁烯就是 (Z)-2-丁烯。</p>
      <p>环也有顺反异构:顺-1,2-二甲基环己烷的两个甲基在环的同一面(3.5)。</p>`,
    cam: { target: [ST.ez, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'cisbutene', look: {}, scene: 'ez',
    fig: "顺-2-丁烯和反-2-丁烯",
  },
];

export const PLATES = {
  left: { text: "溴氯氟甲烷。碳(红色)连着四个不同的原子:一个立体中心。", facts: () => [['groups', "H、F、Cl、Br"], ['label', 'R']] },
  right: { text: "它的镜像,正在旋转。无论朝哪个方向,至少有两个原子所在的位置,左边那个分子在该处是不同的原子。", facts: s => [['turned', `${((M.mirrorTurn(M.tOf(s, 'mirror')) * 180 / Math.PI) % 360).toFixed(0)}°`], ['label', 'S']] },
  plane: { text: "镜子。右边的每个原子都是左边某个原子的镜像。", facts: () => [] },
  butanol: { text: "(S)-2-丁醇,转动到 C–H(蓝色)正好指向远离你的方向。", facts: () => M.CIP.names.map((n, k) => [`priority ${k + 1}`, n]) },
  sweep: { text: "箭头依次画出优先级 1 → 2 → 3。4 在远处时为逆时针:S。", facts: () => [['direction', 'counterclockwise'], ['label', M.CIP.label]] },
  away: { text: "优先级最低的基团 H,按规则要求指向远离观察者的方向。", facts: () => [["原子序数", `${M.Z.H}`]] },
  tube: { text: "装有液体的 1 dm 长的管。光在一个平面内偏振后进入。", facts: () => [['l', `${M.ROT.l} dm`], ["c(纯品)", `${M.ROT.d} g/mL`]] },
  mols: { text: "样品中的分子:S(灰色中心)和 R(蓝色中心),比例与这份样品相同。", facts: s => { const x = M.sampleNow(M.tOf(s, 'polar')); return [['sample', x.name], ['ee', `${Math.abs(100 * x.ee).toFixed(0)}%`]]; } },
  light: { text: "偏振面,随光通过手性样品而旋转(画成 4 倍以便看见)。", facts: s => { const x = M.sampleNow(M.tOf(s, 'polar')), a = M.observed(x.ee); return [["观测的 α", `${a < -0.01 ? '−' : '+'}${Math.abs(a).toFixed(1)}°`]]; } },
  rrtart: { text: "(2R,3R)-酒石酸:手性。天然的形式。", facts: () => [['stereocenters', "2(红色)"], ['labels', "R,R"]] },
  sstart: { text: "(2S,3S)-酒石酸:(R,R) 的对映体。", facts: () => [['labels', "S,S"]] },
  mesotart: { text: "内消旋酒石酸,画成重叠式以显示它的镜面。两个立体中心,但非手性。", facts: () => [['labels', "R,S"], ["有旋光性", 'no']] },
  mesoplane: { text: "内部镜面:上半部分反射到下半部分上。", facts: () => [] },
  cisbutene: { text: "顺-2-丁烯,(Z):两个甲基(红色)在双键的同一侧。", facts: () => [['bp', `${M.BUTENE[0].bp} °C`]] },
  transbutene: { text: "反-2-丁烯,(E):甲基在相反两侧。", facts: () => [['bp', `${M.BUTENE[1].bp} °C`]] },
};
