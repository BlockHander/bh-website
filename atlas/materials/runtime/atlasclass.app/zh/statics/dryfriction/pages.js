// Chapter 7 of Statics, page by page: dry friction (the Coulomb model and the angle of friction, slipping or tipping,
// a ladder, wedges, and a rope wrapped round a post). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const TI = M.TILT, TP = M.TIP, LA = M.LAD, WE = M.WED, BE = M.BELT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 14 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const at75 = M.ladderNeeds(75);

export const PAGES = [
  {
    kicker: "第 7 章", title: "摩擦力", sub: "只在必要时才反推回来的力",
    body: `
      <p class="lede">把一个物块放在木板上，然后把木板倾斜。一开始什么也不会发生：接触面沿斜面向上的力刚好足以托住物块。然后，它突然滑动了。</p>
      <p>这就是<b>干摩擦</b>。只要物块不动，摩擦力 <i>F</i> 就等于平衡所需要的值，但不会超过由法向力 <i>N</i> 决定的上限：</p>
      <div class="eq">${tex(String.raw`F \le \mu_s N \quad\text{(holding)}, \qquad F = \mu_k N \quad\text{(sliding)}`)}</div>
      <p><i>μ</i><sub>s</sub> 是<b>静摩擦系数</b>；已在滑动的表面，其动摩擦系数 <i>μ</i><sub>k</sub> 通常要小一截。两者都与接触面积的大小无关。木头对木头大约是 0.3 到 0.7。</p>
      <p>在斜面上，<i>F</i> = <i>W</i> sin <i>θ</i>，<i>N</i> = <i>W</i> cos <i>θ</i>。当 <i>F</i> = <i>μ</i><sub>s</sub><i>N</i> 时开始滑动，此时的角度叫<b>静摩擦角</b>：</p>
      <div class="eq">${tex(String.raw`\tan\phi_s = \mu_s`)}</div>
      <p>这个 ${TI.m} kg 的物块（<i>W</i> = ${f(TI.W)} N）的 <i>μ</i><sub>s</sub> = ${TI.mus}，所以无论它多重，都在 ${f(TI.phi, 1)}° 时开始滑动。此时 <i>N</i> = ${f(TI.W * Math.cos(M.rad(TI.phi)))} N，<i>F</i> = ${f(TI.W * Math.sin(M.rad(TI.phi)))} N，恰好达到上限。</p>`,
    cam: cam('tilt', 1.5, { dist: 13.5 }), lit: 'tilt', scene: 'tilt', look: {},
    fig: "斜面倾斜到摩擦角的物块",
  },
  {
    kicker: '7.1', title: "滑动还是倾倒", sub: "失去平衡的两种方式",
    body: `
      <p class="lede">从侧面推一个木箱，它可能以两种方式失效：<b>滑动</b>，或者绕前沿的角<b>倾倒</b>。分别求出两种情况所需的推力，较小的那个先发生。</p>
      <p>这个木箱重 ${TP.W} N，宽 ${TP.b} m，在侧面 ${TP.h} m 高处被推，<i>μ</i><sub>s</sub> = ${TP.mus}。</p>
      <p><b>滑动：</b><i>N</i> = <i>W</i>，当下式成立时摩擦力达到上限</p>
      <div class="eq">${tex(String.raw`P = \mu_s W = 0.4(500) = 200\ \text{N}`)}</div>
      <p><b>倾倒：</b>在即将倾倒时，地面只在前沿的角上接触，所以 <i>N</i> 和 <i>F</i> 都作用在那里。对该角取矩：</p>
      <div class="eq">${tex(String.raw`P(0.8) = 500(0.5) \;\Rightarrow\; P = 312.5\ \text{N}`)}</div>
      <p>200 N 更小，所以木箱先滑动。注意看 <i>N</i>：随着推力增大，它的作用线向前移动 <i>x</i> = <i>Ph</i>/<i>W</i>，在 200 N 时达到 ${f(TP.Pslip * TP.h / TP.W, 2)} m，仍在半宽 0.5 m 之内。</p>
      <p>如果推的位置高于 ${TP.hEq} m，倾倒所需的推力就会低于 200 N：这时它先倾倒。这就是推高箱子要推低处的原因。</p>`,
    cam: cam('tip', 1.1, { dist: 13 }), lit: 'tip', scene: 'tip', look: {},
    fig: "从侧面被推的木箱",
  },
  {
    kicker: '7.2', title: "斜靠的梯子", sub: "放多平才会滑动？",
    body: `
      <p class="lede">一架长 ${LA.L} m、重 ${LA.W} N 的梯子斜靠在光滑的墙上。墙只能沿水平方向向外推，所以只有地面的摩擦力能防止梯脚向外滑出。</p>
      <p>三个方程，三个未知量：梯脚处的 <i>N</i><sub>A</sub> 和 <i>F</i><sub>A</sub>，以及墙处的 <i>N</i><sub>B</sub>。</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ N_A = 150\ \text{N}, \qquad \Sigma M_A = 0:\ N_B\,L\sin\theta = W\,\tfrac{L}{2}\cos\theta`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ F_A = N_B = \frac{W}{2\tan\theta}`)}</div>
      <p>在 75° 时，梯脚只需要 ${f(at75.F)} N，而地面最多能提供 ${f(at75.Fmax, 0)} N（<i>μ</i> = ${LA.mu}）。把梯子放得更平，所需的力就会增大。当下式成立时它等于上限</p>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{1}{2\mu} \;\Rightarrow\; \theta_\text{min} = 59.0^\circ`)}</div>
      <p>长度和重量都消掉了：只有 <i>μ</i> 决定这个角度。实际使用的梯子放在 75° 左右（竖直 4 比水平 1），离这个极限还很远。</p>`,
    cam: cam('ladder', 2.2, { dist: 20 }), lit: 'ladder', scene: 'ladder', look: {},
    fig: "越放越平直到滑动的梯子",
  },
  {
    kicker: '7.3', title: "楔块", sub: "小小的推力，大大的举升",
    body: `
      <p class="lede"><b>楔块</b>能把横向的推力变成很大的举力。这里把一个 ${WE.a}° 的楔块打入一个 ${WE.W} kN 的物块下方，物块被夹在光滑的竖直导槽中，楔块的两个面上都是 <i>μ</i><sub>s</sub> = ${WE.mu}。</p>
      <p>把物块和楔块分开来画。每个面上的摩擦力都与即将发生的滑动方向相反。只看物块，竖直方向：</p>
      <div class="eq">${tex(String.raw`N_2\cos 10^\circ - 0.25\,N_2\sin 10^\circ = 8 \;\Rightarrow\; N_2 = 8.50\ \text{kN}`)}</div>
      <p>对楔块，竖直方向给出地面的 <i>N</i><sub>3</sub> = ${f(WE.N3, 0)} kN；水平方向，它所受的推力为：</p>
      <div class="eq">${tex(String.raw`P = N_2(\sin 10^\circ + 0.25\cos 10^\circ) + 0.25\,N_3 = 5.57\ \text{kN}`)}</div>
      <p>如果各面光滑，只需要 ${f(WE.P0, 2)} kN；摩擦消耗了大部分力气。但它也会还回来：撤去推力，楔块仍然留在原处。要把它拔出来，需要 ${f(-WE.Pout, 2)} kN 的拉力。这样的楔块是<b>自锁</b>的，门挡就是这个原理。</p>`,
    cam: cam('wedge', 1.5, { dist: 15 }), lit: 'wedge', scene: 'wedge', look: {},
    fig: "被打入导槽中物块下方的楔块",
  },
  {
    kicker: '7.4', title: "皮带摩擦", sub: "每多绕一圈，抓握力就成倍增加",
    body: `
      <p class="lede">把绳子绕在柱子上并拉紧。张力沿着缠绕的绳段不断变化，因为每一点上摩擦都托住了一点点。把这些小量加起来，得到</p>
      <div class="eq">${tex(String.raw`T_2 = T_1\,e^{\mu\beta}`)}</div>
      <p><i>T</i><sub>2</sub> 是较大的张力，在绳子即将滑向的一侧，<i>β</i> 是以<b>弧度</b>计的缠绕角。柱子的半径不出现在式子里。</p>
      ${tbl(['wrap', "<i>β</i>", "握持力 <i>T</i><sub>1</sub>"], [["半圈", 'π', `${f(M.holdOf(Math.PI))} N`], ["转一圈", '2π', `${f(M.BELT_1)} N`], ["一圈半", '3π', `${f(M.BELT_15)} N`]])}
      <p>载荷为 ${BE.T2} N、<i>μ</i> = ${BE.mu} 时，每绕半圈，所需的握持力就除以 <i>e</i><sup>0.3π</sup> = ${f(Math.exp(BE.mu * Math.PI), 2)}。绕上几圈，一只手就能拉住一艘船：水手的系缆桩和码头上的系船柱就是这样工作的。同样的规律也决定了皮带在打滑之前最多能带动多大的皮带轮。</p>`,
    cam: cam('belt', 1.8, { dist: 11 }), lit: 'belt', scene: 'belt', look: {},
    fig: "绕在柱子上的绳子",
  },
];

export const PLATES = {
  tilt: { text: "摩擦力（红色）随倾角增大，直到达到上限 μsN，此时的角度就是摩擦角。",
    facts: s => { const p = M.tiltAt(M.T(s, 'tilt')); return [["<i>θ</i>", `${f(p.th)}°`], ["所需 <i>F</i>", `${f(p.F)} N`], ["<i>μ</i><sub>s</sub><i>N</i>", `${f(p.Fmax)} N`], ["滑动于", `${f(TI.phi)}°`]]; } },
  tip: { text: "随着推力增大，法向力向前沿的角移动。摩擦力先用尽。",
    facts: s => { const p = M.tipAt(M.T(s, 'tip')); return [["<i>P</i>", `${f(p.P)} N`], ["<i>x</i>", `${f(p.x, 2)} m`], ["滑动于", `${f(TP.Pslip, 0)} N`], ["倾倒于", `${f(TP.Ptip)} N`]]; } },
  ladder: { text: "梯脚所需的摩擦力（红色）与上限 μN（标记）。它们在 59° 相交。",
    facts: s => { const th = M.ladderAt(M.T(s, 'ladder')), r = M.ladderNeeds(th); return [["<i>θ</i>", `${f(th)}°`], ["所需 <i>F</i><sub>A</sub>", `${f(r.F)} N`], ["<i>μN</i><sub>A</sub>", `${f(r.Fmax, 0)} N`], ["<i>θ</i><sub>min</sub>", `${f(LA.thMin)}°`]]; } },
  wedge: { text: "物块和楔块，三个滑动面上的摩擦力都与运动方向相反。",
    facts: () => [["<i>N</i><sub>2</sub>", `${f(WE.N2, 2)} kN`], ["<i>P</i>", `${f(WE.P, 2)} kN`], ['smooth', `${f(WE.P0, 2)} kN`], ["拔出所需", `${f(-WE.Pout, 2)} kN`]] },
  belt: { text: "绳子、柱子和载荷。每缠绕一弧度，握持力就减小为原来的 e^(−0.3) 倍。",
    facts: s => { const b = M.beltAt(M.T(s, 'belt')); return [["<i>β</i>", `${f(b / Math.PI, 2)}π`], ["<i>T</i><sub>2</sub>", `${BE.T2} N`], ["<i>T</i><sub>1</sub>", `${f(M.holdOf(b))} N`]]; } },
};
