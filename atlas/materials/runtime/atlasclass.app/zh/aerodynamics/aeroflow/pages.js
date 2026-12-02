// Chapter 1, page by page: air in flight. Text on the left page; on the right, the camera, the lit scene and what is
// shown. Fluid basics (pressure, continuity, Bernoulli) are the Fluids book's; this chapter starts where air meets a
// wing. Every number from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');   // 101 325
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const A0 = M.isa(0), A11 = M.isa(11000);

export const PAGES = [
  {
    kicker: "第1章", title: "飞行中的空气", sub: "相对来流",
    body: `
      <p class="lede"><b>空气动力学</b>研究空气对在其中运动的物体产生的力:托住飞机的升力,拖住飞机的阻力。</p>
      <p>只有<i>相对</i>运动才有关系。机翼以 ${M.AIRSPEED} m/s 的速度穿过静止的空气,受到的力和静止的机翼在 ${M.AIRSPEED} m/s 的风中受到的力完全一样。所以空气动力学家坐在机翼上看空气流过来:迎面而来的空气叫<b>相对来流</b>,也叫<b>自由来流</b>,速度为 <i>V</i><sub>∞</sub>。风洞就是用钢铁造出来的这个想法。</p>
      <p>用到的工具和<a href="/atlas/atlas/zh/physics/fluids/">流体</a>一章相同:压强、连续性方程,以及沿流线的伯努利方程。本书把它们用在机翼上,并补充空气和水不太一样的地方:它的密度随高度变化,而且在接近声速时会被压缩。</p>
      <p>机翼截面画出了它的<b>弦线</b>,从机头到尾部;弦线和相对来流之间的夹角是<b>迎角</b> α,这里是 ${f(M.WIND.alpha * 180 / Math.PI, 0)}°。</p>
      <p class="hintline">每个蓝点是一团空气,沿着流动的一条精确流线运动。点击翼型截面,看看它是什么。</p>`,
    cam: { target: at('wind', 0, 1.6), az: 0, el: 6, dist: 21 }, lit: 'wing', scene: 'wind', look: {},
    fig: "风中固定的翼型截面",
  },
  {
    kicker: '1.1', title: "标准大气", sub: "越高越稀薄、越冷",
    body: `
      <p class="lede">飞机受到的力和它飞行处的空气密度成正比,而到巡航高度时,密度已经下降了一半以上。工程师按一个约定的平均状态来设计:<b>标准大气</b>(1976 年美国标准大气)。</p>
      <p>空气是理想气体,每一层都托着它上面空气的重量:</p>
      <div class="eq">${tex(String.raw`p = \rho R T, \qquad \frac{dp}{dh} = -\rho g`)}</div>
      <p>其中空气的 <i>R</i> = ${f(M.R_AIR, 1)} J/(kg·K)。在<b>对流层</b>里,温度每升高 1 km 下降 ${f(M.LAPSE * 1000, 1)} K,一直到 ${M.TROPO / 1000} km 处的对流层顶;在它上面,直到 20 km,温度保持在 ${f(M.T11, 2)} K。</p>
      <table class="data">
        <tr><th><i>h</i></th><th><i>T</i></th><th><i>p</i></th><th>ρ</th></tr>
        ${M.ALTS.map(h => { const a = M.isa(h); return `<tr><td>${h / 1000} km</td><td>${f(a.T, 2)} K</td><td>${g(a.p)} Pa</td><td>${f(a.rho, 4)} kg/m³</td></tr>`; }).join('')}
      </table>
      <p>密度大约在 ${f(M.RHO_HALF / 1000, 1)} km 处减半。在 11 km 高度,客机的机翼遇到的空气密度只有跑道上的 ${f(A11.rho / A0.rho * 100, 0)}%,所以要产生同样的升力就必须飞得更快。</p>
      <p class="hintline">左:温度。右:密度(蓝)和压强(灰),以海平面值的几分之几表示。</p>`,
    cam: { target: at('isa', 0, 2.6), az: -8, el: 6, dist: 32 }, lit: 'isa', scene: 'isa', look: {},
    fig: "20 km 以下的标准大气",
  },
  {
    kicker: '1.2', title: "动压", sub: "皮托管测量的量",
    body: `
      <p class="lede">让空气停下来,它的压强会升高 ½ρ<i>V</i>²。这个量有个名字,叫<b>动压</b>,几乎每个空气动力都写成一个系数乘以它:</p>
      <div class="eq">${tex(String.raw`q_\infty = \tfrac12 \rho_\infty V_\infty^2, \qquad p_0 = p + q`)}</div>
      <p><b>皮托静压管</b>可以直接读出它。管头上的小孔正对来风:那里的空气被止住(<b>驻点</b>),小孔感受到的是<b>总压</b> <i>p</i><sub>0</sub>。侧面的小孔感受到的是未受扰动的<b>静压</b> <i>p</i>。它们的差就是 <i>q</i>,所以(在低速时)</p>
      <div class="eq">${tex(String.raw`V = \sqrt{\frac{2(p_0 - p)}{\rho}}`)}</div>
      <p>在海平面,${M.PITOT.vMin} m/s 时 <i>q</i> = ${g(M.qAt(M.PITOT.vMin))} Pa(${f(M.dhWater(M.qAt(M.PITOT.vMin)) * 100, 1)} cm 水柱);${M.PITOT.vMax} m/s 时是 ${g(M.qAt(M.PITOT.vMax))} Pa(${f(M.dhWater(M.qAt(M.PITOT.vMax)) * 100, 1)} cm)。速度变成四倍,压强变成十六倍。</p>
      <p>空速表用海平面的密度把 <i>q</i> 换算成速度。在高空,它读数偏小:在 10 km 处,指示空速 ${M.EAS} m/s 对应真实空速 ${f(M.tasFor(M.EAS, 10000), 0)} m/s。但机翼感受到的是 <i>q</i>,所以飞行员按它来飞。</p>
      <p class="hintline">总压一侧的液面被压下去,静压一侧的液面升高。点击皮托管,查看读数。</p>`,
    cam: { target: at('pitot', -0.3, 1.25), az: -10, el: 10, dist: 12.5 }, lit: 'pitot', scene: 'pitot', look: {},
    fig: "皮托静压管及其压力计",
  },
  {
    kicker: '1.3', title: "马赫数", sub: "速度与声速之比",
    body: `
      <p class="lede">空气可以被压缩,流动把它压缩多少,取决于流速和压强变化传播的速度之比,这个速度就是<b>声速</b>:</p>
      <div class="eq">${tex(String.raw`a = \sqrt{\gamma R T}, \qquad M = \frac{V}{a}`)}</div>
      <p>其中空气的 γ = ${M.GAMMA}。它只取决于温度:海平面是 ${f(A0.a, 1)} m/s,11 km 以上的冷空气中是 ${f(A11.a, 1)} m/s。</p>
      <p>所以同样的速度在高空对应更高的<b>马赫数</b>。一架保持 ${M.MACH.V} m/s 的喷气机,从跑道上的 <i>M</i> = ${f(M.machAt(M.MACH.V, 0), 3)} 爬升到对流层顶以上的 <i>M</i> = ${f(M.machAt(M.MACH.V, 11000), 3)}。</p>
      <table class="data">
        <tr><th>流动区域</th><th><i>M</i></th></tr>
        <tr><td>近似不可压缩</td><td>小于 0.3</td></tr>
        <tr><td>亚声速</td><td>0.3 到约 0.8</td></tr>
        <tr><td>跨声速</td><td>约 0.8 到 1.2</td></tr>
        <tr><td>超声速</td><td>1.2 到 5</td></tr>
        <tr><td>高超声速</td><td>大于约 5</td></tr>
      </table>
      <p>第 5 章讲 <i>M</i> = 1 以后会发生什么。</p>`,
    cam: { target: at('mach', 0.9, 2.3), az: -6, el: 5, dist: 19 }, lit: 'mach', scene: 'mach', look: {},
    fig: "声速随高度下降",
  },
  {
    kicker: '1.4', title: "雷诺数", sub: "为什么模型不是缩小的飞机",
    body: `
      <p class="lede">空气还有一点黏性。黏性有多重要,用<b>雷诺数</b>来衡量,它是空气的惯性力和黏性力之比:</p>
      <div class="eq">${tex(String.raw`Re = \frac{\rho V L}{\mu}`)}</div>
      <p>对机翼来说,<i>L</i> 是弦长。在海平面,黏度是 μ = ${f(M.MU0 * 1e5, 3)} × 10⁻⁵ Pa·s,所以弦长 ${M.RE.chord} m 的机翼在 ${M.RE.V} m/s 时 <i>Re</i> = ${f(M.RE_FULL / 1e6, 2)} 百万。形状相同、<i>Re</i> 相同、<i>M</i> 也相同的两个流动是同一个流动,只是按比例缩放:风洞就是靠这一点工作的。</p>
      <p>问题在于:1:10 的模型以同样的速度运动时,<i>Re</i> = ${f(M.RE_MODEL / 1e6, 3)} 百万,小了十倍,它表面那层薄薄的空气表现也不一样(第 3 章)。要靠速度来匹配 <i>Re</i>,速度就得是 ${M.V_MATCH} m/s,马赫数 ${f(M.M_MATCH, 2)}:马赫数就不对了。出路是用密度更大的空气:在 ${M.P_MATCH} 个大气压下(温度不变),ρ 大 ${M.P_MATCH} 倍,<i>Re</i> 就匹配了。大型研究风洞会把空气加压或者冷却,来提高它的密度。</p>
      <p class="hintline">模型的空气(右)绕着小十倍的物体,以快十倍的速度流动:图案相同,但黏性流动并不相同。</p>`,
    cam: { target: at('re', 0.6, 1.5), az: -12, el: 8, dist: 18 }, lit: 're', scene: 're', look: {},
    fig: "机翼和它的 1:10 模型",
  },
];

export const PLATES = {
  wing: { text: `这个截面是茹科夫斯基翼型,这种形状的理想流动可以精确写出;图中的空气取自这个精确解。在很远的前方,空气以 <i>V</i><sub>∞</sub> 沿直线运动;靠近截面时,流线弯曲并变密。力来自压强在哪里变化。`,
    facts: () => [["来流速度", `${M.AIRSPEED} m/s`], ["迎角", `${f(M.WIND.alpha * 180 / Math.PI, 0)}°`], ['frame', "机翼的:空气在动,机翼不动"]] },
  isa: { text: `温度在对流层中线性下降,在 11 km 以上保持不变。压强下降,是因为每一层都托着它上面空气的重量;密度由 <i>p</i> = ρ<i>RT</i> 得出。`,
    facts: s => { const a = M.isa(M.climbH(s.c)); return [['altitude', `${f(a.h / 1000, 2)} km`], ['T', `${f(a.T, 2)} K`], ['p', `${g(a.p)} Pa`], ['ρ', `${f(a.rho, 4)} kg/m³ = 海平面值的 ${f(a.rho / M.SL.rho * 100, 1)}%`]]; } },
  pitot: { text: `机头的小孔感受到被止住的空气:总压。侧面的小孔感受到气流本身的压强。它们之间的压力计里有一段水柱,它的重量平衡了压差 ½ρ<i>V</i>²。`,
    facts: s => { const v = M.pitotV(s.c), qq = M.qAt(v); return [["空速 V", `${f(v, 1)} m/s`], ["q = ½ρV²", `${g(qq)} Pa`], ["水柱 Δh = q/(ρ_w g)", `${f(M.dhWater(qq) * 100, 2)} cm`], ["换回速度 √(2q/ρ)", `${f(M.vFromQ(qq), 1)} m/s`]]; } },
  mach: { text: `声速随温度变化:在对流层中随温度下降,在上面保持不变。喷气机的速度是固定的,所以它的马赫数随之升高。`,
    facts: s => { const h = M.machH(s.c), a = M.isa(h); return [['altitude', `${f(h / 1000, 2)} km`], ['T', `${f(a.T, 2)} K`], ["a = √(γRT)", `${f(a.a, 1)} m/s`], ["M = V/a", f(M.MACH.V / a.a, 3)]]; } },
  re: { text: `形状相同,空气相同,速度相同;只有尺寸不同,所以 <i>Re</i> 相差十倍。要让模型的流动真正等同于机翼的流动,要把 ρ 增大(或把 μ 减小)十倍,而不是提高速度,因为那样会改变马赫数。`,
    facts: () => [["实物尺寸:ρVc/μ", `${f(M.RE_FULL / 1e6, 2)} × 10⁶`], ["模型:ρVc/μ", `${f(M.RE_MODEL / 1e6, 3)} × 10⁶`], ["匹配所需速度", `${M.V_MATCH} m/s (M ${f(M.M_MATCH, 2)})`], ["匹配所需密度", `${M.P_MATCH} × 海平面值`]] },
};
