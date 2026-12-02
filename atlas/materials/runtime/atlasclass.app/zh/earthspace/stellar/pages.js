// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
// 4.26 × 10⁹ as HTML, and as TeX
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const pct = (x, n = 2) => `${(100 * x).toFixed(n)}%`;
const S = M.SUN;

export const PAGES = [
  {
    kicker: "第1章", title: "太阳与恒星", sub: "恒星如何发光,能持续多久,又制造出什么",
    body: `
      <p class="lede">驱动地球天气、海洋和生命的几乎所有能量,都来自一颗恒星。太阳之所以发光,是因为在它的深处核心里,氢核聚变成氦,其质量有一小部分变成了能量。</p>
      <p>图中把太阳剖开。它的<b>核心</b>(红色)是聚变发生的地方,温度约为 ${S.core} 百万开尔文。那里产生的能量要走一条漫长而缓慢的路才能出来:先穿过<b>辐射区</b>,光在那里被一次又一次地吸收和重新发射(蓝色光子的游走路径),再向上穿过<b>对流区</b>,热的气体在那里上升,在表面冷却后又下沉。</p>
      <p>本章跟随这些能量从核心到达地球,然后视野放宽:太阳还能发光多久,其他恒星与它相比如何,以及恒星怎样制造出构成行星和人体的化学元素。</p>`,
    cam: { target: [ST.core + 4.6, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'core', look: {}, scene: 'core',
    fig: "太阳内部",
  },
  {
    kicker: '1.1', title: "太阳核心中的聚变", sub: "四个氢核进去,一个氦核和能量出来",
    body: `
      <p class="lede">在核心中,温度和压力极高,氢核(质子)碰撞得足够猛烈,以致发生聚变。经过一系列称为<b>质子–质子链</b>的步骤,四个质子变成一个氦-4 核,同时释放出能量、两个正电子和两个中微子。</p>
      <p>氦核的质量比形成它的四个质子略小。用原子质量计算,</p>
      <div class="eq">${tex(String.raw`4(${M.MASS.H}) - ${M.MASS.He} = ${M.DM.toFixed(6)}\ \text{u}`)}</div>
      <p>这是起始质量的 ${pct(M.DM_FRAC)}。爱因斯坦的 ${tex.inline(String.raw`E = mc^2`)} 说明,这部分缺失的质量变成了能量:${M.DM.toFixed(6)} u × ${M.U_MEV} MeV/u = 每形成一个氦核释放 ${F(M.E_MEV)} MeV。</p>
      <p><b>太阳损失多少质量?</b>太阳放出的功率为 <i>L</i> = ${sci(S.L)} 瓦(每秒的焦耳数)。除以 ${tex.inline(String.raw`c^2`)},其中 <i>c</i> = ${sci(M.C, 3)} m/s,</p>
      <div class="eq">${tex(String.raw`\frac{\Delta m}{\Delta t} = \frac{L}{c^2} \approx ${sciT(M.LOSS)}\ \text{kg/s}`)}</div>
      <p>所以太阳每秒把约 ${k(M.LOSS / 1e9)} 十亿千克的质量转化为能量。由于损失的只是氢质量的 ${pct(M.DM_FRAC)},它每秒必须聚变约 ${sci(M.FUSED, 1)} kg 的氢。即便如此,太阳的质量非常大(${sci(S.M)} kg),这几乎对它毫无影响。</p>
      <p><b>如何出来。</b>能量以高能光的形式离开核心。在辐射区,气体非常致密,光只走很短的一段距离就被吸收,并向随机的方向重新发射,所以能量要花数千年才能穿过它。在半径外层的 ${pct(1 - S.radR, 0)} 中,对流把能量带到<b>光球</b>,即温度约为 ${k(S.surface)} K 的可见表面。</p>`,
    cam: { target: [ST.core + 8.2, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'fuse', look: {}, scene: 'core',
    fig: "氢聚变成氦",
  },
  {
    kicker: '1.2', title: "到达地球的阳光", sub: "同样的能量分摊到越来越大的球面上",
    body: `
      <p class="lede">太阳向各个方向均匀地发出能量。在距离 <i>d</i> 处,这些能量分摊在面积为 ${tex.inline(String.raw`4\pi d^2`)} 的球面上,所以到达每平方米的能量按 ${tex.inline(String.raw`1/d^2`)} 减小:这就是<b>平方反比定律</b>。</p>
      <p><b>图中。</b>在距离 <i>d</i> 处穿过一个方格的光,在 2<i>d</i> 处覆盖 4 个方格,在 3<i>d</i> 处覆盖 9 个方格。距离为两倍时,每平方米的能量是四分之一;为三倍时,是九分之一。</p>
      <p>在地球所处的距离,即 1 天文单位(AU)或 ${sci(M.AU, 3)} m 处,取 <i>L</i> = ${sci(S.L)} W,正对太阳的每平方米上的能量为</p>
      <div class="eq">${tex(String.raw`S = \frac{L}{4\pi d^2} \approx ${k(M.SOLAR)}\ \text{W/m}^2`)}</div>
      <p>这就是<b>太阳常数</b>,在大气层之上测得。同一条定律可以给出其他行星的太阳常数:</p>
      <table class="data">
        <tr><th>行星</th><th>距离(AU)</th><th>阳光(W/m²)</th></tr>
        ${M.PLANETS.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td><td>${k(M.flux(d))}</td></tr>`).join('')}
      </table>
      <p>光走过 1 AU 需要 ${k(M.LIGHT_S)} 秒,约 ${F(M.LIGHT_S / 60)} 分钟:我们看到的是 ${F(M.LIGHT_S / 60)} 分钟前的太阳。</p>
      <p><b>它是恒定的吗?</b>几乎是。在约 ${M.CYCLE.years} 年的<b>太阳黑子周期</b>里,太阳的输出只升降约 ${M.CYCLE.swing}%,这期间它的表面时而更活跃,时而较平静。太阳耀斑和<b>太阳风</b>的粒子仍然会干扰卫星、无线电和电网,并产生极光。</p>`,
    cam: { target: [ST.flux - 2, 0, 0], az: 30, el: 16, dist: 34 }, lit: 'light', look: {}, scene: 'flux',
    fig: "平方反比定律",
  },
  {
    kicker: '1.3', title: "太阳的寿命", sub: "约 10 十亿年的氢燃烧期,然后成为巨星,再变成矮星",
    body: `
      <p class="lede">一颗恒星的一生,是向内拉的引力与向外推的热气体压力之间的较量。只要核心里还有氢可以聚变,聚变就使核心保持足够的热度来抵抗引力。</p>
      <p><b>图中</b>沿一条时间线展示了太阳的一生:</p>
      <table class="data">
        <tr><th>阶段</th><th>十亿年</th></tr>
        ${M.STAGES.map(s => `<tr><td>${s.name}</td><td>${s.t0}–${s.t1}</td></tr>`).join('')}
      </table>
      <p>太阳约在 ${S.age} 十亿年前由一团坍缩的气体和尘埃形成,所以它在约 ${S.life} 十亿年的<b>主序</b>生命中,还不到一半。随着氦在核心中积累,核心慢慢收缩并升温,太阳也越来越亮:年轻的太阳发出的能量只有今天的约 ${Math.round(M.YOUNG * 100)}%。</p>
      <p>约 ${S.life - S.age > 5 ? 'five' : F(S.life - S.age)} 十亿年后,核心中的氢将耗尽。核心收缩,外层膨胀成一颗<b>红巨星</b>,半径约为今天的 ${M.GIANT_R} 倍,接近地球的轨道。随后核心会把氦聚变成碳和氧,持续一段时间。最后,外层作为一个发光的壳飘散开(行星状星云),留下一颗<b>白矮星</b>:一个约 ${M.DWARF.mass} 个太阳质量的核心,${M.DWARF.size},它在慢慢冷却。</p>
      <p><b>证据。</b>我们不可能观看一颗恒星活上数十亿年。天文学家转而观测数以千计处于不同阶段的恒星,并把它们与基于气体、引力和聚变的物理学建立的模型相对照,再用太阳自身的质量、大小、亮度以及来自其核心的中微子来检验。</p>`,
    cam: { target: [ST.life, -0.4, 0], az: 0, el: 8, dist: 36 }, lit: 'star', look: {}, scene: 'life',
    fig: "太阳的一生,示意",
  },
  {
    kicker: '1.4', title: "各种质量的恒星", sub: "赫罗图",
    body: `
      <p class="lede">把恒星按表面温度和光度(总功率,以太阳为单位)画出来,它们并不是随机散布的。大多数落在一条带上,即<b>主序</b>:核心中在聚变氢的恒星。这幅图就是<b>赫罗图(H-R 图)</b>。</p>
      <p>温度是反向的,热的在左边,光度所用的标度是每一条线是下面一条的十倍。主序之上是巨星和<b>超巨星</b>,巨大而明亮但温度低(参宿四);主序之下是<b>白矮星</b>,温度高但很小很暗(天狼星 B)。</p>
      <p><b>质量决定一切。</b>沿着主序,质量越大的恒星温度越高,光度要大得多。一个经验规律是 ${tex.inline(String.raw`L \approx M^{${M.MS.exp}}`)}(以太阳为单位)。恒星的寿命等于它的燃料(∝ <i>M</i>)除以它燃烧的速度(∝ <i>L</i>):</p>
      <div class="eq">${tex(String.raw`t \approx ${M.MS.lifeSun}\ \text{Gyr} \times \frac{M}{L} = ${M.MS.lifeSun}\ \text{Gyr} \times M^{-2.5}`)}</div>
      <p>(Gyr:十亿年。)</p>
      <table class="data">
        <tr><th>质量(太阳)</th><th>光度(太阳)</th><th>寿命</th></tr>
        ${M.LIFE_EX.map(r => `<tr><td>${r.m}</td><td>${r.L < 10 ? F(r.L, 2) : k(r.L)}</td><td>${r.t >= 1 ? `${F(r.t)} 十亿年` : `${k(r.t * 1000)} 百万年`}</td></tr>`).join('')}
      </table>
      <p>质量为太阳 10 倍的恒星,亮度约为太阳的 ${k(M.lum(10))} 倍,寿命只有约 ${k(M.msLife(10) * 1000)} 百万年。最小的红矮星将发光很久,远超过宇宙迄今已存在的时间。</p>
      <p><b>它们如何终结</b>也取决于质量。像太阳这样的恒星会变成白矮星。质量超过约 ${M.SN_MIN} 个太阳质量的恒星会以<b>超新星</b>爆发告终,留下一颗中子星或一个黑洞。</p>`,
    cam: { target: [ST.hr, 0.2, 0], az: 0, el: 4, dist: 34 }, lit: 'probe', look: {}, scene: 'hr',
    fig: "赫罗图",
  },
  {
    kicker: '1.5', title: "元素从哪里来", sub: "形成于大爆炸、恒星以及它们的爆发中",
    body: `
      <p class="lede">大爆炸几乎只产生了氢和氦,还有微量的锂。几乎所有其他元素,你身体里的碳、你呼吸的氧、你血液里的铁,都是后来在恒星内部制造出来的:这就是<b>恒星核合成</b>。</p>
      <p><b>从氦到碳。</b>当恒星核心的氢耗尽时,它会收缩并升温,直到氦可以聚变。三个氦-4 核(α 粒子)结合成碳-12,这就是图中的<b>三 α 过程</b>:</p>
      <div class="eq">${tex(String.raw`3(${M.MASS.He}) - ${M.C12} = ${M.DM3.toFixed(6)}\ \text{u}`)}</div>
      <p>这部分质量变成了 ${M.E3_MEV.toFixed(2)} MeV 的能量。在碳上再加一个氦核就成为氧。</p>
      <p><b>壳层。</b>质量超过太阳约 ${M.SN_MIN} 倍的恒星会走得更远。每当一种燃料耗尽,核心就收缩、升温,开始聚变上一阶段留下的“灰烬”,而更早的燃料则在它周围的壳层中继续燃烧,就像洋葱的层层结构:氢、氦、碳、氧和氖、硅,最中心是铁。</p>
      <p><b>为什么铁是终点。</b>铁和镍的原子核是所有原子核中结合得最紧密的(铁-56 约为每核子 ${M.BIND.Fe56} MeV)。把较轻的原子核聚变成它们会释放能量;把铁聚变成更重的任何东西则需要吸收能量。没有了能量来支撑,一个约 ${M.CHANDRA} 个太阳质量的铁核在不到一秒钟内坍缩,恒星以<b>超新星</b>的形式爆炸。</p>
      <p><b>比铁更重的元素。</b>铁之后的元素是在原子核俘获中子时形成的:在巨星中缓慢进行(s 过程),在超新星和中子星碰撞中快速进行(r 过程),地球上的大部分金、铂和铀都来源于此。爆发和星风把这一切散布到太空中,在那里聚集成新的恒星和行星。</p>
      <p><b>证据</b>就在星光中:每种元素吸收和发射它自己的一组波长,所以恒星的<b>光谱</b>显示了它由什么组成。年老的恒星比像太阳这样年轻的恒星含有更少的重元素,因为太阳是由已被前几代恒星富集过的气体形成的。</p>`,
    cam: { target: [ST.nucleo + 4.8, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'alpha', look: {}, scene: 'nucleo',
    fig: "大质量恒星的各层壳",
  },
];

export const PLATES = {
  // 1.1
  core: { text: "太阳的核心,向外延伸到约四分之一半径处。只有这里才热而致密到足以使氢聚变。", facts: () => [['temperature', `${S.core} 百万 K`], ["质量转化为能量", `${sci(M.LOSS)} kg/s`]] },
  radiate: { text: "辐射区。能量以光的形式向外传递,被吸收后又向随机方向重新发射,所以要花数千年才能穿过。", facts: () => [['extent', `半径的 ${S.coreR}–${S.radR}`]] },
  convect: { text: "对流区。从下方被加热的气体上升,在表面放出热量后又下沉,形成的对流元胞在表面上表现为米粒组织。", facts: () => [['surface', `${k(S.surface)} K`]] },
  photon: { text: "一个光子的路径,画得比实际短得多:从核心中随机游走出来,再搭上对流向上,然后用 8 分钟到达地球。", facts: () => [["太阳到地球", `${F(M.LIGHT_S / 60)} minutes`]] },
  fuse: { text: "质子–质子链的总反应:四个质子变成一个氦-4 核(两个质子,两个中子),损失的质量以能量的形式释放。", facts: () => [["损失的质量", pct(M.DM_FRAC)], ["每个 He 的能量", `${F(M.E_MEV)} MeV`]] },
  // 1.2
  sunball: { text: "太阳向各个方向均匀地辐射,所以它的总功率分摊在它周围的球面上。", facts: () => [['luminosity', `${sci(S.L)} W`]] },
  squares: { text: "同样的光在 d 处穿过 1 个方格,在 2d 处穿过 4 个,在 3d 处穿过 9 个:每个方格上的能量按 1/d² 减小。", facts: () => [["在 2d 处", '1/4'], ["在 3d 处", '1/9']] },
  light: { text: "光在传播时保持它的能量;它只是分散到更大的面积上。", facts: () => [["在地球处", `${k(M.SOLAR)} W/m²`]] },
  // 1.3
  timeline: { text: "太阳的一生,以十亿年计,从坍缩的云到冷却的白矮星。", facts: () => [["今天的年龄", `${S.age} 十亿年`]] },
  proto: { text: "原恒星:一团气体和尘埃在引力下坍缩,收缩时升温,直到核心达到数百万开尔文,聚变开始。", facts: () => [] },
  main: { text: "主序:氢在核心中稳定地聚变。这是恒星一生中的大部分时间。", facts: () => [['length', `约 ${S.life} 十亿年`]] },
  giant: { text: "红巨星:核心的氢耗尽后,核心收缩,外层膨胀并冷却。", facts: () => [['radius', `约为今天的 ${M.GIANT_R} ×`]] },
  dwarf: { text: "白矮星:剩下的核心,不再聚变,只靠储存的热量发光。", facts: () => [['mass', `约 ${M.DWARF.mass} 个太阳`]] },
  today: { text: "太阳现在的位置。", facts: () => [['age', `${S.age} 十亿年`]] },
  star: { text: "太阳一生中的大小,示意:红巨星画得比它将来的大小小得多。", facts: () => [] },
  // 1.4
  mainseq: { text: "在核心中聚变氢的恒星分布在这条带上,从低温暗淡的红矮星(右下)到高温明亮的蓝色恒星(左上)。", facts: () => [["经验规律", "L ≈ M^3.5"]] },
  stars: { text: "六颗真实的恒星,取星表中的整理数值。", facts: () => M.STARS.map(s => [s.name, `${k(s.T)} K,${s.L < 1 ? s.L : k(s.L)} L☉`]) },
  probe: { text: "所示质量的一颗主序星:质量越大,温度越高,亮度大得多,寿命短得多。", facts: s => { const m = M.hrM(s.c); return [['mass', `${F(m, 2)} 个太阳`], ['luminosity', `${m < 2 ? F(M.lum(m), 2) : k(M.lum(m))} 个太阳`], ['lifetime', `${F(M.msLife(m), M.msLife(m) < 1 ? 3 : 1)} 十亿年`]]; } },
  // 1.5
  ...Object.fromEntries(M.SHELLS.map(s => [s.key, { text: `${s.name} 壳层,${s.key === 'sFe' ? "核心" : 'fusing'}:${s.fuses}。`, facts: () => [['element', s.el]] }])),
  alpha: { text: "三个氦-4 核形成一个碳-12 核;损失的质量以能量的形式释放。", facts: () => [["损失的质量", `${M.DM3.toFixed(6)} u`], ['energy', `${M.E3_MEV.toFixed(2)} MeV`]] },
};
