// Chapter 6, page by page: airplane performance. The four forces, the drag polar and the best lift-to-drag ratio,
// drag against speed, gliding, and turns and the stall. Every number from model.js (a hypothetical light airplane).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const A = M.AC, G = M.GLIDE;
const kt = v => v * 3600 / 1852;

export const PAGES = [
  {
    kicker: "第 6 章", title: "飞机性能", sub: "四个力",
    body: `
      <p class="lede">到目前为止的一切,在整架飞机的四个力上汇合了:<b>升力</b>、<b>重力</b>、<b>推力</b>和<b>阻力</b>。在定常的平飞中,它们两两平衡:</p>
      <div class="eq">${tex(String.raw`L = W, \qquad T = D`)}</div>
      <p>这一章跟着一架假想的四座飞机:重 ${f(A.W / 1000, 0)} kN,机翼是第 4 章的 ${A.b} m × ${f(A.S / A.b, 1)} m(<i>S</i> = ${A.S} m²,<i>AR</i> = ${f(A.AR, 2)})。在海平面以 ${A.Vcr} m/s 巡航时,它只需要 ${f(A.Dcr, 0)} N 的推力就能托住 ${f(A.W / 1000, 0)} kN:升阻比是 ${f(A.W / A.Dcr, 1)}。</p>
      <p>飞机性能要问的是,这些平衡会带来什么:它能飞多慢,能滑翔多远,能转多急。</p>
      <p class="hintline">推力和阻力画得比升力和重力大 5 倍。</p>`,
    cam: { target: at('forces', 0, 2.2, 0), az: -24, el: 14, dist: 23 }, lit: 'forces', scene: 'forces', look: {},
    fig: "50 m/s 的平飞巡航",
  },
  {
    kicker: '6.1', title: "阻力极曲线", sub: "最大升阻比",
    body: `
      <p class="lede">整架飞机的阻力系数,是一部分与升力无关的阻力(表面摩擦和压差阻力,见第 3 章),加上第 4 章的诱导阻力:</p>
      <div class="eq">${tex(String.raw`C_D = C_{D,0} + K C_L^2, \qquad K = \frac{1}{\pi e\, AR}`)}</div>
      <p>对整架飞机来说,效率因子 <i>e</i> 比单独的机翼低,因为机身和尾翼破坏了升力分布。这里 <i>C<sub>D</sub></i><sub>,0</sub> = ${A.CD0},<i>e</i> = ${A.e},是固定起落架教练机的典型值,所以 <i>K</i> = ${f(A.K, 4)}。</p>
      <p>从原点到极曲线上一点的连线,斜率是 <i>C<sub>L</sub></i>/<i>C<sub>D</sub></i> = <i>L</i>/<i>D</i>。最陡的那条恰好与曲线相切,在这一点阻力的两部分相等:</p>
      <div class="eq">${tex(String.raw`C_{L} = \sqrt{\frac{C_{D,0}}{K}}, \qquad \left(\frac{L}{D}\right)_\text{max} = \frac{1}{2\sqrt{K\,C_{D,0}}}`)}</div>
      <p>对这架飞机,这一点是 <i>C<sub>L</sub></i> = ${f(A.CLmd, 3)},(<i>L</i>/<i>D</i>)<sub>max</sub> = ${f(A.LDmax, 1)}。客机达到 17 到 20,最好的滑翔机达到 50 甚至更多。</p>`,
    cam: { target: at('polar', 0, 2.4), az: 0, el: 4, dist: 17 }, lit: 'polar', scene: 'polar', look: {},
    fig: "阻力极曲线和它的切线",
  },
  {
    kicker: '6.2', title: "阻力随速度的变化", sub: "最小阻力速度",
    body: `
      <p class="lede">在平飞中,每一种速度下升力都必须等于重力。飞得慢,机翼需要更大的 <i>C<sub>L</sub></i>,所以诱导阻力增大;飞得快,废阻力随动压增大:</p>
      <div class="eq">${tex(String.raw`D = \tfrac12 \rho V^2 S\, C_{D,0} + \frac{K W^2}{\tfrac12 \rho V^2 S}`)}</div>
      <p>第一部分按 <i>V</i>² 增大,第二部分按 1/<i>V</i>² 减小。它们的和在两者相等处最小,就是最大 <i>L</i>/<i>D</i> 处:</p>
      <div class="eq">${tex(String.raw`V_\text{md} = \sqrt{\frac{2W}{\rho S}}\left(\frac{K}{C_{D,0}}\right)^{1/4}`)}</div>
      <p>对这架飞机,在海平面,<i>V</i><sub>md</sub> = ${f(A.Vmd, 1)} m/s,那里的阻力是 ${f(A.Dmin, 0)} N,即重力除以 ${f(A.LDmax, 1)}。低于这个速度,飞得更慢反而需要<i>更大</i>的推力:这是<b>反操纵区</b>,飞行员在缓慢的最后进近中会遇到它。</p>
      <p class="hintline">飞机在 ${f(A.Vs, 1)} m/s 时失速,就是曲线的左边缘(6.4)。</p>`,
    cam: { target: at('drag', 0, 2.4), az: 0, el: 4, dist: 17 }, lit: 'drag', scene: 'drag', look: {},
    fig: "废阻力、诱导阻力和总阻力",
  },
  {
    kicker: '6.3', title: "滑翔", sub: "发动机关闭后能飞多远",
    body: `
      <p class="lede">发动机关闭后,飞机用高度换速度。重力沿航迹的分力和阻力平衡,其余的重力由升力托住:</p>
      <div class="eq">${tex(String.raw`D = W\sin\gamma, \quad L = W\cos\gamma \quad\Rightarrow\quad \tan\gamma = \frac{1}{L/D}`)}</div>
      <p>滑翔角只取决于 <i>L</i>/<i>D</i>,和重量无关。最平缓的滑翔出现在 (<i>L</i>/<i>D</i>)<sub>max</sub> 处:γ = ${f(A.gamma / M.DEG, 1)}°,所以从 ${f(G.h / 1000, 0)} km 的高度,这架飞机可以滑翔 ${f(G.dist / 1000, 1)} km,飞行速度约 ${f(A.Vmd, 0)} m/s,下沉率 ${f(A.sink, 1)} m/s。</p>
      <p>更重的飞机以同样的角度滑翔,只是更快。2001 年,一架空客 A330 在大西洋上空燃料耗尽(加拿大越洋航空 236 航班),滑翔了约 120 km,降落在亚速尔群岛。</p>
      <p class="hintline">按真实的角度绘制。阻力画大了 5 倍。</p>`,
    cam: { target: at('glide', 0, 1.2), az: -8, el: 14, dist: 30 }, lit: 'glide', scene: 'glide', look: {},
    fig: "以最大升阻比滑翔",
  },
  {
    kicker: '6.4', title: "失速速度和转弯", sub: "为什么大坡度转弯更容易失速",
    body: `
      <p class="lede">飞机能飞的最低速度,是机翼达到 <i>C<sub>L,</sub></i><sub>max</sub> 的速度(第 2 章)。在洁净构型下,<i>C<sub>L,</sub></i><sub>max</sub> = ${A.CLmax}:</p>
      <div class="eq">${tex(String.raw`V_s = \sqrt{\frac{2W}{\rho S\, C_{L,\max}}}`)}</div>
      <p>在海平面是 ${f(A.Vs, 1)} m/s(${f(kt(A.Vs), 0)} 节)。襟翼可以提高 <i>C<sub>L,</sub></i><sub>max</sub>,使飞机能以更低的速度着陆。</p>
      <p>要转弯,飞机要倾斜一个角 φ。升力向内倾斜;它的竖直分量仍然要托住重力,所以升力增大到重力的 <i>n</i> 倍,这就是<b>载荷因数</b>,失速速度也随之增大:</p>
      <div class="eq">${tex(String.raw`n = \frac{L}{W} = \frac{1}{\cos\phi}, \qquad V_{s,\text{turn}} = V_s\sqrt{n}, \qquad R = \frac{V^2}{g\tan\phi}`)}</div>
      <table class="data">
        <tr><th>坡度 φ</th><th><i>n</i></th><th>失速速度</th><th>${M.TURN.V} m/s 时的半径</th></tr>
        ${M.TURN_TABLE.map(r => `<tr><td>${r.d}°</td><td>${f(r.n, 2)}</td><td>${f(r.Vs, 1)} m/s</td><td>${r.d ? `${f(r.R, 0)} m` : 'straight'}</td></tr>`).join('')}
      </table>
      <p>在 60° 时,机翼要承受两倍的重力,失速速度增大 ${f((Math.SQRT2 - 1) * 100, 0)}%,所以低速时的大坡度转弯很危险。</p>`,
    cam: { target: at('turn', 0, 2.0), az: -14, el: 28, dist: 19 }, lit: 'turn', scene: 'turn', look: {},
    fig: "倾斜转弯",
  },
];

export const PLATES = {
  forces: { text: `升力和重力大约比推力和阻力大 ${f(A.W / A.Dcr, 0)} 倍。这个比值 L/D,是本章其余内容的关键。`,
    facts: () => [["重力 = 升力", `${f(A.W, 0)} N`], ["50 m/s 时推力 = 阻力", `${f(A.Dcr, 0)} N`], ["巡航时的 C_L", f(M.CLat(A.Vcr), 3)], ["巡航时的 L/D", f(A.W / A.Dcr, 1)]] },
  polar: { text: `曲线上的每一点是飞机在一个升力系数下的状态,也就是在一个速度下的状态。红线从原点连到这一点;它的斜率是 L/D。蓝线是仍然与曲线相接触的最陡的线。`,
    facts: s => { const CL = M.polarCL(s.c); return [['C_L', f(CL, 3)], ['C_D', f(M.CD(CL), 4)], ['L/D', f(CL / M.CD(CL), 2)], ["最大 L/D", `${f(A.LDmax, 2)},C_L ${f(A.CLmd, 3)}`]]; } },
  drag: { text: `废阻力按 V² 增大;诱导阻力按 1/V² 减小。红色的总阻力在它们相交处最小。`,
    facts: s => { const v = M.dragV(s.c); return [['V', `${f(v, 1)} m/s`], ['C_L', f(M.CLat(v), 3)], ['parasite', `${f(M.Dpar(v), 0)} N`], ['induced', `${f(M.Dind(v), 0)} N`], ['total', `${f(M.Dtot(v), 0)} N`]]; } },
  glide: { text: `没有推力时,重力沿航迹的分力,拉着飞机克服阻力向前。`,
    facts: () => [["最大 L/D", f(A.LDmax, 2)], ["滑翔角 γ", `${f(A.gamma / M.DEG, 2)}°`], ["最佳滑翔速度", `${f(A.Vmd, 1)} m/s`], ["下沉率", `${f(A.sink, 2)} m/s`], [`从 ${f(G.h, 0)} m 起`, `${f(G.dist / 1000, 2)} km`]] },
  turn: { text: `红色的升力随机翼倾斜。它的竖直分量平衡黑色的重力;它的向内分量(蓝色)是使飞机转弯的力。`,
    facts: s => { const phi = M.bankAt(s.c), n = M.nOf(phi); return [["坡度 φ", `${f(phi / M.DEG, 1)}°`], ["载荷因数 n", f(n, 3)], ["失速速度", `${f(A.Vs * Math.sqrt(n), 1)} m/s`], ["50 m/s 时的半径", `${f(M.radius(M.TURN.V, phi), 0)} m`]]; } },
};
