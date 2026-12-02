// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const MS = M.MASS;
const lam = Math.LN2 / (M.RA.half * M.YEAR), NRA = M.NA / M.RA.A;

export const PAGES = [
  {
    kicker: "第 6 章", title: "原子核", sub: "大小、结合、衰变、裂变与聚变",
    body: `
      <p class="lede">原子核由质子和中子组成,二者合称<b>核子</b>,由强核力把它们束缚在一起,对抗质子之间的电斥力。原子核写作 <sup>A</sup>X:有 <i>Z</i> 个质子、<i>N</i> 个中子,质量数 <i>A</i> = <i>Z</i> + <i>N</i>。</p>
      <p>图中展示的是贯穿本章的一张图:比结合能随 <i>A</i> 的变化。它在轻核区陡然上升,在铁和镍附近达到约 8.8 MeV 的峰值,然后向铀缓慢下降。只要可能,原子核就会沿着这条曲线向上“爬”。轻核通过聚变释放能量,重核通过裂变释放能量。</p>
      <p>接下来依次讲:原子核有多大,为什么有些核会分裂,放射性衰变定律,以及核能和恒星背后的数据。</p>`,
    cam: { target: [ST.binding - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'curve', look: {}, scene: 'binding',
    fig: "比结合能",
  },
  {
    kicker: '6.1', title: "大小与密度", sub: "R = 1.2 fm A^(1/3)",
    body: `
      <p class="lede">像卢瑟福那样的散射实验,用更快的粒子,可以测出原子核的大小。每个原子核都遵循同一条规律:</p>
      <div class="eq">${tex(String.raw`R = R_0A^{1/3}, \qquad R_0 = 1.2\ \text{fm}`)}</div>
      <p>其中 1 fm = 10<sup>−15</sup> m。体积 ∝ <i>R</i><sup>3</sup> ∝ <i>A</i>:每个核子占据同样大的空间,就像一袋子装满的小球。核物质是一种几乎不可压缩的液体。</p>
      <p><b>例题。</b>铁-56 的 <i>R</i> = 1.2 × 56<sup>1/3</sup> = ${f(M.radius(56), 2)} fm;铀-238 为 ${f(M.radius(238), 2)} fm。每个原子核的密度都相同:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m_u}{\frac43\pi R_0^3} = \frac{1.66\times10^{-27}\ \text{kg}}{\frac43\pi(1.2\times10^{-15}\ \text{m})^3} = ${ts(M.DENS, 1)}\ \text{kg/m}^3`)}</div>
      <p>一茶匙这样的物质约重十亿吨。中子星就是由它构成的。</p>`,
    cam: { target: [ST.size - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'u238', look: {}, scene: 'size',
    fig: "按比例画出的四种原子核",
  },
  {
    kicker: '6.2', title: "结合能", sub: "决定核能的那条曲线",
    body: `
      <p class="lede">原子核的质量小于它的质子和中子单独存在时的质量之和(第 3 章)。这个差就是结合能。用原子质量来计算,电子就互相抵消了,</p>
      <div class="eq">${tex(String.raw`B = \left(Zm_{\text{H}} + Nm_n - M\right)c^2, \qquad 1\ \text{u} = ${M.U}\ \text{MeV}/c^2`)}</div>
      <p><b>例题。</b>氦-4:2(${M.MH}) + 2(${M.MN}) − ${MS.He4} = ${f(2 * M.MH + 2 * M.MN - MS.He4, 6)} u,所以 <i>B</i> = ${f(M.HE_B, 1)} MeV,即每个核子 ${f(M.HE_B / 4, 2)} MeV:对这样轻的原子核来说,结合得异常紧密。</p>
      <p>就每个核子而言,<i>B</i>/<i>A</i> 在轻核区上升很快,因为每多一个核子,就有更多的邻居可以与之结合;它在镍-62(${f(M.NI_BA, 3)} MeV)和铁-56(${f(M.FE_BA, 3)} MeV)处达到峰值。再往后,质子之间的斥力(它贯穿整个原子核,而强力只作用于近邻)慢慢占了上风:铀-238 降到了 ${f(M.perN(92, 238, MS.U238), 2)} MeV。</p>
      <p>这条曲线与魏茨泽克公式很接近,该公式把原子核看作一滴带电的液滴:一个体积项,减去表面项,减去库仑斥力项,再减去质子数与中子数不相等的修正项。</p>`,
    cam: { target: [ST.binding - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'iron', look: {}, scene: 'binding',
    fig: "铁附近的峰值",
  },
  {
    kicker: '6.3', title: "放射性衰变", sub: "N = N₀e^(−λt)",
    body: `
      <p class="lede">不稳定的原子核会在随机的时刻衰变。它不会“变老”:它在下一秒内衰变的概率是固定的 λ,称为<b>衰变常量</b>。所以样品按指数规律减少,每经过一个<b>半衰期</b>就减少一半:</p>
      <div class="eq">${tex(String.raw`N = N_0e^{-\lambda t}, \qquad T_{1/2} = \frac{\ln 2}{\lambda}`)}</div>
      <p><b>活度</b>是每秒的衰变次数,<i>A</i> = λ<i>N</i>,单位为贝可勒尔(1 Bq = 1 次衰变/s)。它以同样的半衰期下降。</p>
      <p><b>例题。</b>1 克镭-226(<i>T</i><sub>½</sub> = ${M.RA.half} 年)含有 <i>N</i> = ${sci(NRA)} 个原子核,λ = ln 2/(${M.RA.half} × 3.156 × 10<sup>7</sup> s) = ${sci(lam)} s<sup>−1</sup>:</p>
      <div class="eq">${tex(String.raw`A = \lambda N = ${ts(M.RA_ACT)}\ \text{Bq}`)}</div>
      <p>约为一居里,居里这个单位就是根据镭定义的。<b>碳测年</b>用的是碳-14(<i>T</i><sub>½</sub> = ${M.C14.half} 年):生物体内碳-14 的比例保持稳定,死亡之后它就开始衰变。一块骨头的活度只有活体的 1/8,说明它已经过了三个半衰期,即 ${M.EX3_T.toLocaleString('en-US')} 年。</p>`,
    cam: { target: [ST.decay - 0.4, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'law', look: {}, scene: 'decay',
    fig: "每过一个半衰期,剩下一半",
  },
  {
    kicker: '6.4', title: "α 衰变、β 衰变与 γ 衰变", sub: "三种衰变方式,各有各的 Q",
    body: `
      <p class="lede">只有当产物的质量小于母核时,衰变才能发生。质量差就是释放的能量 <i>Q</i>。</p>
      <p><b>α 衰变</b>:重核放出一个 <sup>4</sup>He 核。对于铀-238,</p>
      <div class="eq">${tex(String.raw`\begin{aligned}{}^{238}\text{U} &\to {}^{234}\text{Th} + \alpha \\ Q &= (${MS.U238} - ${MS.Th234} - ${MS.He4})(${M.U}) = ${M.QA.toFixed(2)}\ \text{MeV}\end{aligned}`)}</div>
      <p>动量由两者等量分担,所以轻的 α 粒子带走了大部分能量:${f(M.KA, 2)} MeV,每次都一样,是一条尖锐的谱线。</p>
      <p><b>β 衰变</b>:一个中子变成一个质子,同时放出一个电子和一个反中微子。碳-14 → 氮-14 释放 ${f(M.QB * 1000, 0)} keV。由于有三个产物,能量可以任意分配,所以电子的能量有一个分布,最高为 <i>Q</i>。1930 年,泡利正是由这个分布推知,有一种看不见的粒子,即中微子,带走了其余的能量。(β<sup>+</sup> 衰变把一个质子变成中子,并放出一个正电子。)</p>
      <p><b>γ 衰变</b>:处于激发态的原子核回落到较低的能态,放出一个光子,和原子一样,只是能量大了一百万倍。钴-60 经 β 衰变成为镍-60,后者随后放出能量为 ${M.CO60[0]} 和 ${M.CO60[1]} MeV 的伽马射线。</p>`,
    cam: { target: [ST.modes, -0.4, 0], az: 0, el: 4, dist: 33 }, lit: 'beta', look: {}, scene: 'modes',
    fig: "α 衰变、β 衰变与 γ 衰变",
  },
  {
    kicker: '6.5', title: "裂变与聚变", sub: "从两端向上爬这条曲线",
    body: `
      <p class="lede">铀-235 核吸收一个慢中子后,会摆动、拉长,并分裂成两半,同时放出两三个中子。一种典型的分裂方式:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}{}^{235}\text{U} + n &\to {}^{141}\text{Ba} + {}^{92}\text{Kr} + 3n \\ Q &= ${M.QF.toFixed(0)}\ \text{MeV}\end{aligned}`)}</div>
      <p>带放射性的碎片在衰变时会释放更多能量,每次裂变总共约 200 MeV:每千克放出 ${sci(M.FISS_JKG, 1)} J,是燃烧所放能量的几百万倍。放出的中子又能使更多的核分裂,这就是<b>链式反应</b>,在反应堆中受到控制。</p>
      <p>在轻核一端,原子核通过聚变释放能量。正在建造的聚变反应堆用的是氘和氚:</p>
      <div class="eq">${tex(String.raw`{}^{2}\text{H} + {}^{3}\text{H} \to {}^{4}\text{He} + n, \qquad Q = ${M.QDT.toFixed(1)}\ \text{MeV}`)}</div>
      <p>聚变很难实现,因为原子核相互排斥:它们必须足够快地相撞,才能靠近到强力的作用范围之内,这需要约 100 百万开尔文的温度。太阳在 15 百万开尔文下就做到了,速度很慢,靠的是隧穿(一种量子效应)。它的质子–质子链把四个质子变成氦-4,释放 ${f(M.QPP, 1)} MeV。</p>`,
    cam: { target: [ST.fission + 0.2, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'fragments', look: {}, scene: 'fission',
    fig: "铀分裂;氢聚变",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const sz = (A, nm) => ({ text: `${nm},与其他核按同一比例画出:质子为灰色,中子为白色。`, facts: () => [['A', `${A}`], ['R', `${M.radius(A).toFixed(2)} fm`]] });
export const PLATES = {
  he4: sz(4, 'Helium-4'), c12: sz(12, 'Carbon-12'), fe56: sz(56, 'Iron-56'), u238: sz(238, 'Uranium-238'),
  scalebar: { text: "5 fm 的比例尺。原子大约比它大 100,000 倍。", facts: () => [] },
  curve: { text: "由魏茨泽克公式给出的比结合能,沿稳定核的谷底。", facts: s => { const A = M.bcA(s.c); return [['A', A.toFixed(0)], ['B/A', `${M.semf(A).toFixed(2)} MeV`]]; } },
  data: { text: "实测值,由原子质量算出。", facts: () => M.NUC.filter(n => ['⁴He', '⁵⁶Fe', '²³⁸U'].includes(n[0])).map(([nm, Z, A, m]) => [nm, `${M.perN(Z, A, m).toFixed(3)} MeV`]) },
  iron: { text: "曲线的峰值,在 A = 60 附近。过了这里,任何核变成别的核都不能再释放能量。", facts: () => [['⁶²Ni', `${M.NI_BA.toFixed(3)} MeV`], ['⁵⁶Fe', `${M.FE_BA.toFixed(3)} MeV`]] },
  arrows: { text: "聚变沿陡峭的左侧向上爬;裂变从右侧向下滑,朝曲线的中部移动。", facts: () => [] },
  sample: { text: "144 个放射性原子核(蓝色)。每个核在随机的时刻衰变;灰点表示已经衰变。", facts: s => { const t = M.deT(s.c); return [['left', `${M.LIFE.filter(l => l > t).length}`], ['t', `${t.toFixed(2)} T½`]]; } },
  law: { text: "指数规律:一个半衰期后剩一半,两个半衰期后剩四分之一,依此类推。", facts: s => { const t = M.deT(s.c); return [["N/N₀ 预期值", (2 ** -t).toFixed(3)]]; } },
  count: { text: "样品的实际计数。它是随机的,所以在曲线附近上下波动。", facts: s => { const t = M.deT(s.c); return [['N/N₀', (M.LIFE.filter(l => l > t).length / M.DE.n).toFixed(3)]]; } },
  alpha: { text: "α 衰变:一个 ⁴He 核带走几乎全部的 Q。", facts: () => [['Q', `${M.QA.toFixed(2)} MeV`], ["Kα", `${M.KA.toFixed(2)} MeV`]] },
  beta: { text: "β 衰变:一个中子变成一个质子;电子和反中微子分享能量。", facts: () => [['Q', `${(M.QB * 1000).toFixed(0)} keV`]] },
  gammad: { text: "γ 衰变:激发态的原子核放出一个光子,回到基态。", facts: () => [['γ₁', `${M.CO60[0]} MeV`], ['γ₂', `${M.CO60[1]} MeV`]] },
  spectrum: { text: "碳-14 的 β 衰变中电子能量的分布:连续的,从零一直到 Q。", facts: () => [['Q', `${(M.QB * 1000).toFixed(0)} keV`]] },
  uranium: { text: "铀-235(画出的核子数比它实际的 235 个少)。", facts: () => [['Z', '92'], ['N', '143']] },
  neutrons: { text: "中子:吸收一个,放出两三个。", facts: () => [] },
  fragments: { text: "两个裂变碎片,在电斥力作用下被推开:大部分能量是它们的动能。", facts: () => [["Q(瞬发)", `${M.QF.toFixed(0)} MeV`], ["总量,含衰变", "≈ 200 MeV"]] },
  fusion: { text: "氘和氚聚变成氦-4 和一个快中子。", facts: () => [['Q', `${M.QDT.toFixed(1)} MeV`], ['neutron', "14.1 MeV"], ['⁴He', "3.5 MeV"]] },
};
