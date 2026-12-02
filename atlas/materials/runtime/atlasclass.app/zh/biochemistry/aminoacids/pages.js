// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const G = M.GLY;
// worked examples: histidine and aspartate side chains at the pH of blood
const His = M.AMINO.find(a => a[0] === 'His'), Asp = M.AMINO.find(a => a[0] === 'Asp');
const hisRatio = 10 ** (M.PH_CELL - His[3]), hisProt = 100 / (1 + hisRatio);
const aspRatio = 10 ** (M.PH_CELL - Asp[3]);
const mass300 = 300 * M.RESIDUE / 1000;
const levY = 10 ** (M.levYears - Math.floor(M.levYears));
const byClass = k => M.AMINO.filter(a => a[2] === k);
const sci = (m, e) => `${m.toFixed(1)} × 10<sup>${e}</sup>`;

export const PAGES = [
  {
    kicker: "第1章", title: "氨基酸与蛋白质", sub: "20 种基本单元,一种折叠形状",
    body: `
      <p class="lede">每种生物体内的每一种蛋白质,都是由同样的 ${M.STANDARD} 种氨基酸连成的链。这些氨基酸的排列顺序决定链如何折叠,而折叠方式决定蛋白质的功能。</p>
      <p>图中是丙氨酸,第二简单的氨基酸,旁边是它的镜像。两者都有一个中心的 <b>α 碳</b>,连着四个不同的基团:氨基(蓝色的氮)、羧基(红色的氧)、一个氢,以及一条侧链,即 <b>R 基</b>(红色的碳)。不同氨基酸之间,只有 R 基不同。</p>
      <p>本章从单个氨基酸讲到折叠好的蛋白质:氨基酸如何得失质子,20 种侧链各有什么特点,肽键如何把它们连成刚性的骨架,以及这条骨架如何盘绕成螺旋和折叠片,再折叠成有功能的形状。</p>
      <p>学习本章需要普通化学的基础:酸和碱、共价键与非共价键,以及自由能。</p>`,
    cam: { target: [ST.aa, 0, 0], az: 0, el: 8, dist: 36 }, lit: null, look: {}, scene: 'aa',
    fig: "丙氨酸及其镜像",
  },
  {
    kicker: '1.1', title: "氨基酸", sub: "连着四个不同基团的 α 碳",
    body: `
      <p class="lede">α-氨基酸在同一个碳,即 α 碳上,连有一个氨基和一个羧基,此外还有一个氢和一个 R 基。</p>
      <p>α 碳周围有四个不同的基团,因此它是<b>手性中心</b>:这个分子与它的镜像无法重叠,就像左手无法与右手重叠。这两种形式是<b>对映体</b>,分别称为 <b>L</b> 型和 <b>D</b> 型。只有甘氨酸没有手性中心,因为它的 R 基是第二个氢。</p>
      <p>蛋白质中的氨基酸全都是 <b>L</b> 型。核糖体,以及把氨基酸装载到 tRNA 上的酶,只识别 L 型。D-氨基酸在自然界中确实存在,见于细菌细胞壁和一些肽类抗生素,但它们是由其他酶放进去的。</p>
      <p>在 pH 7 附近的水中,两端都不是电中性的。羧基已经失去质子(–COO<sup>−</sup>),氨基则得到了一个质子(–NH<sub>3</sub><sup>+</sup>)。一个分子同时带有两种电荷、净电荷为零,就叫<b>两性离子</b>,如图中所示。</p>
      <p>氨基酸连入蛋白质后称为<b>残基</b>:每个氨基酸与下一个相连时脱去一分子水,剩下的部分就是残基。一个残基平均重 ${M.RESIDUE} 道尔顿,所以由 300 个残基组成的蛋白质,质量约为 300 × ${M.RESIDUE} = ${mass300} kDa。</p>`,
    cam: { target: [ST.aa, 0, 0], az: 0, el: 10, dist: 32 }, lit: 'lAla', look: {}, scene: 'aa',
    fig: "L 型与 D 型:互为镜像",
  },
  {
    kicker: '1.2', title: "氨基酸的酸碱性", sub: "pKa、滴定与等电点",
    body: `
      <p class="lede">氨基酸至少带有两个可以释放质子的基团。哪些基团已经释放了质子,取决于 pH,这又决定了分子所带的电荷。</p>
      <p><b>亨德森–哈塞尔巴尔赫方程</b>把 pH 与基团两种形式的比值联系起来:</p>
      <div class="eq">${tex(String.raw`\mathrm{pH} = \mathrm{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`)}</div>
      <p>当 pH = p<i>K</i><sub>a</sub> 时,两种形式相等。pH 每比 p<i>K</i><sub>a</sub> 高 1,这个比值就乘以 10。</p>
      <p>图中用碱滴定甘氨酸,起点是完全质子化的状态。曲线上有两个平台,每个基团一个。第一个平台附近,p<i>K</i><sub>a1</sub> = ${G.pKa1},羧基释放质子;第二个平台附近,p<i>K</i><sub>a2</sub> = ${G.pKa2},氨基释放质子。每个平台都是一个<b>缓冲</b>区:加入的碱被用来夺取质子,所以 pH 变化很小。</p>
      <p>两者之间的<b>等电点</b>处,几乎每个分子都是两性离子,净电荷为零。对于没有可电离侧链的氨基酸,pI 是两个 p<i>K</i><sub>a</sub> 的平均值:</p>
      <div class="eq">${tex(String.raw`\mathrm{pI} = \tfrac{1}{2}(${G.pKa1} + ${G.pKa2}) = ${M.pI.toFixed(2)}`)}</div>
      <p><b>例题。</b>组氨酸侧链的 p<i>K</i><sub>a</sub> 为 ${His[3].toFixed(2)}。在 pH ${M.PH_CELL} 时,[A<sup>−</sup>]/[HA] = 10<sup>${f1(M.PH_CELL - His[3])}</sup> = ${f1(hisRatio)},所以有 ${f1(hisProt)}% 的组氨酸侧链带着质子。由于它的 p<i>K</i><sub>a</sub> 接近 7,组氨酸在细胞的 pH 下既能给出也能接受质子,这就是它出现在这么多酶活性位点中的原因。天冬氨酸的侧链(p<i>K</i><sub>a</sub> ${Asp[3]})去质子化的比例约为 ${Math.round(aspRatio).toLocaleString('en-US')} 比 1。</p>`,
    cam: { target: [ST.titr, -0.6, 0], az: 0, el: 4, dist: 44 }, lit: 'curve', look: {}, scene: 'titr',
    fig: "用碱滴定甘氨酸",
  },
  {
    kicker: '1.3', title: "20 种侧链", sub: "按它们与水的相互作用分组",
    body: `
      <p class="lede">R 基使 20 种氨基酸各不相同。它们按极性分组,即与水相互作用的强弱。</p>
      <table class="data">
        <tr><th>类别</th><th>氨基酸</th></tr>
        ${M.CLASSES.map(C => `<tr><td>${C.name}</td><td>${byClass(C.k).map(a => `${a[0]} (${a[1]})`).join(', ')}</td></tr>`).join('')}
      </table>
      <ul>
        <li><b>非极性脂肪族</b>侧链是烃类。它们在折叠的蛋白质内部聚在一起,远离水。甘氨酸最小,也最灵活;脯氨酸的侧链弯回去连到自己的氨基上,形成刚性的拐折。</li>
        <li><b>芳香族</b>侧链带有环。酪氨酸和色氨酸在 280 nm 处吸收紫外光,通常就用这一点来测定蛋白质浓度。</li>
        <li><b>极性不带电</b>侧链能与水形成氢键。两个半胱氨酸可被氧化形成共价的<b>二硫键</b>,把蛋白质的各部分锁在一起。</li>
        <li><b>带电</b>侧链在 pH 7 时完全电离(组氨酸除外,只部分电离):赖氨酸和精氨酸带正电,天冬氨酸和谷氨酸带负电。它们位于表面,并形成离子键(<b>盐桥</b>)。</li>
      </ul>
      <p>侧链的 p<i>K</i><sub>a</sub>:${M.AMINO.filter(a => a[3]).map(a => `${a[0]} ${a[3].toFixed(2)}`).join(', ')}。</p>`,
    cam: { target: [ST.side, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'cls0', look: {}, scene: 'side',
    fig: "20 种氨基酸,按类别",
  },
  {
    kicker: '1.4', title: "肽键", sub: "刚性而平坦,每个残基有两个可转动的键",
    body: `
      <p class="lede">肽键把一个氨基酸的羧基碳与下一个氨基酸的氨基氮连起来,同时释放一分子水。共振使它具有刚性。</p>
      <p>氮的孤对电子与羰基共享,所以 C–N 键带有部分双键的性质。它长 ${M.BOND.CN} Å,介于 C–N 单键(${M.BOND.single} Å)和 C=N 双键(${M.BOND.double} Å)之间。它不能旋转。它周围的六个原子,即两个 α 碳、C、O、N 和它的 H,处在同一个平面上,称为<b>肽基</b>,几乎总是<i>反式</i>排列,两个 α 碳在相对的两侧。</p>
      <p>所以骨架是一串平板,在 α 碳处用铰链相连。每个残基只有两个可以转动的键:<b>φ</b>(phi),绕 N–Cα 键;以及 <b>ψ</b>(psi),绕 Cα–C 键。蛋白质的骨架形状,就是它的一系列 (φ, ψ) 数对。</p>
      <p>大多数数对会使原子相互碰撞。允许的数对画在<b>拉氏图</b>(Ramachandran 图)上,它们集中在两个区域:右手 α 螺旋,约在 (${M.ANGLES.helix[0]}°, ${M.ANGLES.helix[1]}°) 附近;以及 β 折叠,约在 (${M.ANGLES.sheet[0]}°, ${M.ANGLES.sheet[1]}°) 附近。图中的模型在两者之间摆动。</p>`,
    cam: { target: [ST.pep, 0, 0], az: 18, el: 14, dist: 30 }, lit: 'plane1', look: {}, scene: 'pep',
    fig: "肽平面绕 φ 和 ψ 转动",
  },
  {
    kicker: '1.5', title: "螺旋与折叠片", sub: "二级结构,由骨架氢键维系",
    body: `
      <p class="lede">二级结构是规则、重复的骨架形状,由骨架自身 C=O 与 N–H 基团之间的氢键维系。</p>
      <p><b>α 螺旋。</b>骨架盘绕成右手螺旋,每圈 ${M.HELIX.perTurn} 个残基。每个残基沿轴上升 ${M.HELIX.rise} Å,所以一圈是 ${M.HELIX.perTurn} × ${M.HELIX.rise} = ${M.pitch.toFixed(1)} Å。第 <i>n</i> 个残基的 C=O 与第 <i>n</i> + ${M.HB_GAP} 个残基的 N–H 形成氢键,所以螺旋内每个骨架 C=O 和 N–H 都成了键,这些键几乎与轴平行。侧链向外伸出。</p>
      <p><b>β 折叠。</b>骨架几乎完全伸展,呈锯齿形,每个残基约 ${M.SHEET.rise} Å。两条或多条链并排,相互之间形成氢键,可以是<b>平行</b>的(链的走向相同),也可以是<b>反平行</b>的(走向相反,如图所示)。侧链交替地伸向折叠片的上方和下方。</p>
      <p>有些残基偏好其中一种结构。脯氨酸会破坏螺旋(它的氮没有可供出的 H,环又挡住了转折);甘氨酸太灵活,常见于连接链段的紧密 <b>β 转角</b>。</p>
      <p><b>例题。</b>一个 36 个残基的螺旋转 36 / ${M.HELIX.perTurn} = ${36 / M.HELIX.perTurn} 圈,长 36 × ${M.HELIX.rise} = ${36 * M.HELIX.rise} Å;同样 36 个残基若是 β 链,则约伸展 36 × ${M.SHEET.rise} = ${36 * M.SHEET.rise} Å。</p>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 8, dist: 38 }, lit: 'hbonds', look: {}, scene: 'helix',
    fig: "α 螺旋与 β 折叠",
  },
  {
    kicker: '1.6', title: "折叠", sub: "三级与四级结构,以及它为何稳定",
    body: `
      <p class="lede">一条链折叠成三级结构,是因为折叠后的形式自由能更低。差值很小,信息藏在序列之中。</p>
      <p><b>三级结构</b>是整条链的 3D 排布;<b>四级结构</b>是几条链如何拼合在一起。两者主要靠弱相互作用维系:<b>疏水效应</b>(非极性侧链被埋起来,释放出周围有序的水,熵增加)、氢键、盐桥、范德华接触,在有些蛋白质中还有二硫键。</p>
      <p>折叠是用链自身的熵去换取这些相互作用,两者几乎相互抵消。典型的折叠蛋白质只比其未折叠形式稳定 ${M.FOLD.dGlo}–${M.FOLD.dGhi} kJ/mol,相当于几个氢键的能量。这就是加热、极端 pH、去污剂或尿素如此容易使蛋白质<b>变性</b>的原因。</p>
      <p><b>安芬森实验。</b>核糖核酸酶经尿素变性、二硫键被还原后,缓慢除去尿素,它重新折叠成有活性的酶。仅凭序列就包含了折叠所需的信息。</p>
      <p><b>列文塔尔悖论。</b>一条有 ${M.LEVINTHAL.n} 个残基的链,每个残基可取 ${M.LEVINTHAL.states} 种形状,共有 ${M.LEVINTHAL.states}<sup>${M.LEVINTHAL.n}</sup> = 10<sup>${M.levCount}</sup> 种构象。若每 10<sup>${Math.log10(M.LEVINTHAL.tryS)}</sup> s 尝试一种,约需 ${sci(levY, Math.floor(M.levYears))} 年。真实的蛋白质在几毫秒到几秒内就能折叠,所以折叠不是随机搜索:链沿着<b>折叠漏斗</b>下滑,每个部分折叠的状态都比上一个更低、更紧凑。许多蛋白质还有<b>分子伴侣</b>帮忙,防止半折叠的链聚成一团。</p>`,
    cam: { target: [ST.fold, 0, 0], az: 0, el: 22, dist: 38 }, lit: 'chain', look: {}, scene: 'fold',
    fig: "沿折叠漏斗下滑",
  },
];

export const PLATES = {
  lAla: { text: "L-丙氨酸,即蛋白质中的形式。α 碳连着四个不同的基团:氨基、羧基、氢和甲基 R 基。", facts: () => [["手性中心", "α 碳"], ["pH 7 时的净电荷", "0(两性离子)"]] },
  dAla: { text: "D-丙氨酸:原子相同,键合方式相同,只是经过反射。任何旋转都无法使它与 L 型重合。", facts: () => [["存在于蛋白质中", 'never'], ["见于", "细菌细胞壁"]] },
  mirror: { text: "镜子交换了 α 碳周围的两个基团。甘氨酸在那里有两个氢,所以它就是自己的镜像。", facts: () => [] },
  curve: { text: "pH 随加入碱量的变化。每一段平坦的部分都是缓冲区:一个基团在交换它的质子。", facts: s => { const e = M.titrE(s.c); return [["已加入的 OH⁻", `${f2(e)} eq`], ['pH', f2(M.titrPH(e))]]; } },
  pka: { text: "在每个 pKa 处,该基团有一半失去了质子。pI 位于两者正中间。", facts: () => [["pKa₁(–COOH)", `${G.pKa1}`], ["pKa₂(–NH₃⁺)", `${G.pKa2}`], ['pI', M.pI.toFixed(2)]] },
  forms: { text: "在当前 pH 下,甘氨酸各种形式所占的比例:阳离子、两性离子、阴离子。", facts: s => { const F = M.glyForms(M.titrPH(M.titrE(s.c))); return [['cation', `${Math.round(F[0] * 100)}%`], ['zwitterion', `${Math.round(F[1] * 100)}%`], ['anion', `${Math.round(F[2] * 100)}%`]]; } },
  ...Object.fromEntries(M.CLASSES.map((C, k) => [`cls${k}`, { text: `${C.name}的侧链。`, facts: () => byClass(C.k).map(a => [`${a[0]} (${a[1]})`, a[3] ? `侧链 pKa ${a[3].toFixed(2)}` : '']) }])),
  plane1: { text: "一个肽基:六个原子在同一平面上。红色的 C–N 肽键带有部分双键性质,所以不能转动。", facts: () => [['C–N', `${M.BOND.CN} Å`], ["单键,双键", `${M.BOND.single},${M.BOND.double} Å`]] },
  plane2: { text: "下一个肽基。它与前一个之间的夹角,只由它们之间 α 碳处的 φ 和 ψ 决定。", facts: () => [['φ', `${Math.round(LIVE.phi)}°`], ['ψ', `${Math.round(LIVE.psi)}°`]] },
  rgroup: { text: "第 2 个残基的侧链,位于两个平面之间的 α 碳上。体积大的侧链会排除许多 (φ, ψ) 数对。", facts: () => [] },
  helix: { text: "右手 α 螺旋:骨架盘绕,侧链向外伸出。每隔第四个残基标为红色。", facts: () => [["每圈的残基数", `${M.HELIX.perTurn}`], ["每个残基的上升高度", `${M.HELIX.rise} Å`], ['pitch', `${M.pitch.toFixed(1)} Å`]] },
  hbonds: { text: "骨架氢键:螺旋内从残基 n 到 n + 4;折叠片中则在链与链之间直接横跨。", facts: () => [["螺旋,n 的 C=O 与下列残基的 N–H 成键:", `n + ${M.HB_GAP}`]] },
  sheet: { text: "两条伸展的链走向相反,之间以氢键相连。", facts: () => [["每个残基", `约 ${M.SHEET.rise} Å`]] },
  funnel: { text: "能量景观的示意图。边缘很宽(数不清的未折叠形状);底部很窄(唯一的天然形状)。", facts: () => [["折叠的稳定性", `${M.FOLD.dGlo}–${M.FOLD.dGhi} kJ/mol`]] },
  chain: { text: "正在折叠的链:每下降一步,链就更紧凑、自由能更低,直到到达天然状态。", facts: s => [['progress', `${Math.round(M.foldU(s.c) * 100)}%`]] },
  native: { text: "天然状态:折叠好、有功能的蛋白质。它在哪里,仅由序列决定。", facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/aminoacids.mjs
