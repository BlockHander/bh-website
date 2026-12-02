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
    kicker: "第 7 章", title: "摩擦力", sub: "一種只在必要時才出力反推的力",
    body: `
      <p class="lede">把方塊放在木板上，再把木板傾斜。起初什麼事也沒發生：表面沿斜面方向的推力剛好足以撐住方塊。然後，它突然就滑動了。</p>
      <p>這就是<b>乾摩擦</b>。方塊保持不動時，摩擦力 <i>F</i> 等於平衡所需的值，上限由正向力 <i>N</i> 決定：</p>
      <div class="eq">${tex(String.raw`F \le \mu_s N \quad\text{(holding)}, \qquad F = \mu_k N \quad\text{(sliding)}`)}</div>
      <p><i>μ</i><sub>s</sub> 是<b>靜摩擦係數</b>；表面已在滑動時用 <i>μ</i><sub>k</sub>（動摩擦係數），通常約小四分之一。兩者都與接觸面積大小無關。木頭對木頭大約是 0.3 到 0.7。</p>
      <p>在斜面上，<i>F</i> = <i>W</i> sin <i>θ</i>，<i>N</i> = <i>W</i> cos <i>θ</i>。當 <i>F</i> = <i>μ</i><sub>s</sub><i>N</i> 時開始滑動，此時的角度稱為<b>靜摩擦角</b>：</p>
      <div class="eq">${tex(String.raw`\tan\phi_s = \mu_s`)}</div>
      <p>這個 ${TI.m} kg 的方塊（<i>W</i> = ${f(TI.W)} N）的 <i>μ</i><sub>s</sub> = ${TI.mus}，所以在 ${f(TI.phi, 1)}° 時滑動，與它多重無關。此時 <i>N</i> = ${f(TI.W * Math.cos(M.rad(TI.phi)))} N，<i>F</i> = ${f(TI.W * Math.sin(M.rad(TI.phi)))} N，剛好是上限。</p>`,
    cam: cam('tilt', 1.5, { dist: 13.5 }), lit: 'tilt', scene: 'tilt', look: {},
    fig: "斜面傾斜到摩擦角時的方塊",
  },
  {
    kicker: '7.1', title: "滑動或傾倒", sub: "失去平衡的兩種方式",
    body: `
      <p class="lede">從側面推一個木箱，它有兩種失效方式：<b>滑動</b>，或繞前緣的角<b>傾倒</b>。分別求出各自所需的推力，較小的那個會先發生。</p>
      <p>這個木箱重 ${TP.W} N，寬 ${TP.b} m，在側面 ${TP.h} m 高處受推，<i>μ</i><sub>s</sub> = ${TP.mus}。</p>
      <p><b>滑動：</b><i>N</i> = <i>W</i>，摩擦力達到上限時</p>
      <div class="eq">${tex(String.raw`P = \mu_s W = 0.4(500) = 200\ \text{N}`)}</div>
      <p><b>傾倒：</b>在即將傾倒時，地面只接觸前緣的角，所以 <i>N</i> 與 <i>F</i> 都作用在那裡。對該角取力矩：</p>
      <div class="eq">${tex(String.raw`P(0.8) = 500(0.5) \;\Rightarrow\; P = 312.5\ \text{N}`)}</div>
      <p>200 N 比較小，所以它先滑動。注意看 <i>N</i>：隨著推力增大，它的作用線向前移動 <i>x</i> = <i>Ph</i>/<i>W</i>，在 200 N 時達到 ${f(TP.Pslip * TP.h / TP.W, 2)} m，仍在 0.5 m 的半寬之內。</p>
      <p>推的位置高於 ${TP.hEq} m 時，傾倒所需的推力會低於 200 N：這時它會先傾倒。這就是為什麼推高的箱子要推低處。</p>`,
    cam: cam('tip', 1.1, { dist: 13 }), lit: 'tip', scene: 'tip', look: {},
    fig: "從側面被推的木箱",
  },
  {
    kicker: '7.2', title: "斜靠的梯子", sub: "放多平才會滑動？",
    body: `
      <p class="lede">一支長 ${LA.L} m、重 ${LA.W} N 的梯子斜靠在光滑的牆上。牆只能垂直向外推，所以只有地面的摩擦力能防止梯腳向外滑出。</p>
      <p>三個方程式、三個未知數：腳部的 <i>N</i><sub>A</sub> 與 <i>F</i><sub>A</sub>，以及牆上的 <i>N</i><sub>B</sub>。</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ N_A = 150\ \text{N}, \qquad \Sigma M_A = 0:\ N_B\,L\sin\theta = W\,\tfrac{L}{2}\cos\theta`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ F_A = N_B = \frac{W}{2\tan\theta}`)}</div>
      <p>在 75° 時，梯腳只需要 ${f(at75.F)} N，而地面最多能提供 ${f(at75.Fmax, 0)} N（<i>μ</i> = ${LA.mu}）。把梯子放得更平，需要的摩擦力就增加。當下式成立時，它等於上限：</p>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{1}{2\mu} \;\Rightarrow\; \theta_\text{min} = 59.0^\circ`)}</div>
      <p>長度與重量都消掉了：只有 <i>μ</i> 決定角度。實際的梯子通常架在約 75°（高比水平距離為 4 比 1），遠離這個極限。</p>`,
    cam: cam('ladder', 2.2, { dist: 20 }), lit: 'ladder', scene: 'ladder', look: {},
    fig: "梯子愈放愈平，直到滑動",
  },
  {
    kicker: '7.3', title: "楔形物", sub: "小小一推，大大舉起",
    body: `
      <p class="lede"><b>楔形物</b>能把橫向的推力變成很大的舉升力。這裡把一個 ${WE.a}° 的楔形物打入一個 ${WE.W} kN 的方塊下方，方塊被限制在光滑的垂直導槽中，楔形物兩個面的 <i>μ</i><sub>s</sub> 都是 ${WE.mu}。</p>
      <p>把方塊與楔形物分開來畫。每個面上的摩擦力都抵抗即將發生的滑動。單獨看方塊，在鉛直方向：</p>
      <div class="eq">${tex(String.raw`N_2\cos 10^\circ - 0.25\,N_2\sin 10^\circ = 8 \;\Rightarrow\; N_2 = 8.50\ \text{kN}`)}</div>
      <p>楔形物在鉛直方向可得地面的 <i>N</i><sub>3</sub> = ${f(WE.N3, 0)} kN；在水平方向，它承受的推力是：</p>
      <div class="eq">${tex(String.raw`P = N_2(\sin 10^\circ + 0.25\cos 10^\circ) + 0.25\,N_3 = 5.57\ \text{kN}`)}</div>
      <p>若各面光滑，只需要 ${f(WE.P0, 2)} kN；摩擦力耗掉了大部分力氣。但它也有回報：把推力撤掉，楔形物仍留在原處。要把它拔出來需要 ${f(-WE.Pout, 2)} kN 的拉力。這個楔形物是<b>自鎖</b>的，門擋就是這個道理。</p>`,
    cam: cam('wedge', 1.5, { dist: 15 }), lit: 'wedge', scene: 'wedge', look: {},
    fig: "被打入導槽中方塊下方的楔形物",
  },
  {
    kicker: '7.4', title: "皮帶摩擦", sub: "每多繞一圈，抓力就倍增",
    body: `
      <p class="lede">把繩子繞在柱子上再拉。沿著繞著的部分，張力會變化，因為每一點的摩擦力都抓住一點。把這些小部分加總，得到</p>
      <div class="eq">${tex(String.raw`T_2 = T_1\,e^{\mu\beta}`)}</div>
      <p><i>T</i><sub>2</sub> 是較大的張力，在繩子即將滑向的那一側，<i>β</i> 是以<b>弧度</b>表示的包角。柱子的半徑並不出現在式中。</p>
      ${tbl(['wrap', "<i>β</i>", "握持力 <i>T</i><sub>1</sub>"], [["半圈", 'π', `${f(M.holdOf(Math.PI))} N`], ["轉一圈", '2π', `${f(M.BELT_1)} N`], ["一圈半", '3π', `${f(M.BELT_15)} N`]])}
      <p>載重 ${BE.T2} N、<i>μ</i> = ${BE.mu} 時，每繞半圈，握持力就除以 <i>e</i><sup>0.3π</sup> = ${f(Math.exp(BE.mu * Math.PI), 2)}。繞幾圈，一隻手就能拉住一艘船：水手的繫纜羊角或碼頭的繫船柱就是這樣運作的。同一個定律也決定皮帶帶動皮帶輪時，在打滑之前能傳遞多大的力。</p>`,
    cam: cam('belt', 1.8, { dist: 11 }), lit: 'belt', scene: 'belt', look: {},
    fig: "繞在柱上的繩子",
  },
];

export const PLATES = {
  tilt: { text: "摩擦力（紅色）隨傾斜角增大，直到達到上限 μsN，也就是摩擦角。",
    facts: s => { const p = M.tiltAt(M.T(s, 'tilt')); return [["<i>θ</i>", `${f(p.th)}°`], ["所需 <i>F</i>", `${f(p.F)} N`], ["<i>μ</i><sub>s</sub><i>N</i>", `${f(p.Fmax)} N`], ["滑動於", `${f(TI.phi)}°`]]; } },
  tip: { text: "隨著推力增大，正向力往前緣的角移動。摩擦力會先用完。",
    facts: s => { const p = M.tipAt(M.T(s, 'tip')); return [["<i>P</i>", `${f(p.P)} N`], ["<i>x</i>", `${f(p.x, 2)} m`], ["滑動於", `${f(TP.Pslip, 0)} N`], ["傾倒於", `${f(TP.Ptip)} N`]]; } },
  ladder: { text: "梯腳所需的摩擦力（紅色）與上限 μN（標記處）。兩者在 59° 相交。",
    facts: s => { const th = M.ladderAt(M.T(s, 'ladder')), r = M.ladderNeeds(th); return [["<i>θ</i>", `${f(th)}°`], ["所需 <i>F</i><sub>A</sub>", `${f(r.F)} N`], ["<i>μN</i><sub>A</sub>", `${f(r.Fmax, 0)} N`], ["<i>θ</i><sub>min</sub>", `${f(LA.thMin)}°`]]; } },
  wedge: { text: "方塊與楔形物，三個滑動面上的摩擦力都阻止運動。",
    facts: () => [["<i>N</i><sub>2</sub>", `${f(WE.N2, 2)} kN`], ["<i>P</i>", `${f(WE.P, 2)} kN`], ['smooth', `${f(WE.P0, 2)} kN`], ["拔出所需", `${f(-WE.Pout, 2)} kN`]] },
  belt: { text: "繩子、柱子與載重。每繞一弧度，握持力就減為 e^(−0.3) 倍。",
    facts: s => { const b = M.beltAt(M.T(s, 'belt')); return [["<i>β</i>", `${f(b / Math.PI, 2)}π`], ["<i>T</i><sub>2</sub>", `${BE.T2} N`], ["<i>T</i><sub>1</sub>", `${f(M.holdOf(b))} N`]]; } },
};
