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
    kicker: "第 6 章", title: "飛機性能", sub: "四種力",
    body: `
      <p class="lede">到目前為止的一切，在整架飛機上匯合成四種力：<b>升力</b>、<b>重力</b>、<b>推力</b>與<b>阻力</b>。在穩定的平飛中，它們兩兩平衡：</p>
      <div class="eq">${tex(String.raw`L = W, \qquad T = D`)}</div>
      <p>本章跟著一架假想的四人座飛機：${f(A.W / 1000, 0)} kN，機翼是第 4 章的 ${A.b} m 乘 ${f(A.S / A.b, 1)} m（<i>S</i> = ${A.S} m²，<i>AR</i> = ${f(A.AR, 2)}）。在海平面以 ${A.Vcr} m/s 巡航時，它只要 ${f(A.Dcr, 0)} N 的推力，就能托住 ${f(A.W / 1000, 0)} kN：升阻比是 ${f(A.W / A.Dcr, 1)}。</p>
      <p>性能要問的是，從這些平衡可以推出什麼：它能飛多慢、能滑翔多遠、能轉多急。</p>
      <p class="hintline">推力與阻力畫得比升力與重力大 5 倍。</p>`,
    cam: { target: at('forces', 0, 2.2, 0), az: -24, el: 14, dist: 23 }, lit: 'forces', scene: 'forces', look: {},
    fig: "50 m/s 的平飛",
  },
  {
    kicker: '6.1', title: "阻力極線", sub: "最佳升阻比",
    body: `
      <p class="lede">整架飛機的阻力係數，是一個不依賴升力的部分（表面摩擦與壓力阻力，第 3 章），加上第 4 章的誘導阻力：</p>
      <div class="eq">${tex(String.raw`C_D = C_{D,0} + K C_L^2, \qquad K = \frac{1}{\pi e\, AR}`)}</div>
      <p>對整架飛機來說，效率因子 <i>e</i> 比單獨機翼的低，因為機身與尾翼破壞了升力分布。這裡 <i>C<sub>D</sub></i><sub>,0</sub> = ${A.CD0}，<i>e</i> = ${A.e}，是固定起落架教練機的典型值，所以 <i>K</i> = ${f(A.K, 4)}。</p>
      <p>從原點到極線上一點的直線，斜率是 <i>C<sub>L</sub></i>/<i>C<sub>D</sub></i> = <i>L</i>/<i>D</i>。最陡的那條剛好與曲線相切，在那裡阻力的兩個部分相等：</p>
      <div class="eq">${tex(String.raw`C_{L} = \sqrt{\frac{C_{D,0}}{K}}, \qquad \left(\frac{L}{D}\right)_\text{max} = \frac{1}{2\sqrt{K\,C_{D,0}}}`)}</div>
      <p>這架飛機的 <i>C<sub>L</sub></i> = ${f(A.CLmd, 3)}，(<i>L</i>/<i>D</i>)<sub>max</sub> = ${f(A.LDmax, 1)}。客機可達 17 到 20，最好的滑翔機可達 50 以上。</p>`,
    cam: { target: at('polar', 0, 2.4), az: 0, el: 4, dist: 17 }, lit: 'polar', scene: 'polar', look: {},
    fig: "阻力極線與它的切線",
  },
  {
    kicker: '6.2', title: "阻力對速度的關係", sub: "最小阻力速度",
    body: `
      <p class="lede">在平飛中，每個速度下升力都必須等於重力。飛得更慢，機翼需要更高的 <i>C<sub>L</sub></i>，所以誘導阻力上升；飛得更快，寄生阻力隨動壓上升：</p>
      <div class="eq">${tex(String.raw`D = \tfrac12 \rho V^2 S\, C_{D,0} + \frac{K W^2}{\tfrac12 \rho V^2 S}`)}</div>
      <p>第一項按 <i>V</i>² 增加，第二項按 1/<i>V</i>² 減少。兩者的和在它們相等處最小，也就是最佳 <i>L</i>/<i>D</i> 處：</p>
      <div class="eq">${tex(String.raw`V_\text{md} = \sqrt{\frac{2W}{\rho S}}\left(\frac{K}{C_{D,0}}\right)^{1/4}`)}</div>
      <p>對這架在海平面的飛機，<i>V</i><sub>md</sub> = ${f(A.Vmd, 1)} m/s，那時的阻力是 ${f(A.Dmin, 0)} N，也就是重力除以 ${f(A.LDmax, 1)}。低於這個速度，飛得更慢反而需要<i>更多</i>推力：這是<b>反向操縱區</b>，飛行員在慢速最後進場時會遇到。</p>
      <p class="hintline">這架飛機在 ${f(A.Vs, 1)} m/s 失速，也就是曲線的左緣（6.4）。</p>`,
    cam: { target: at('drag', 0, 2.4), az: 0, el: 4, dist: 17 }, lit: 'drag', scene: 'drag', look: {},
    fig: "寄生阻力、誘導阻力與總阻力",
  },
  {
    kicker: '6.3', title: "滑翔", sub: "關掉引擎能飛多遠",
    body: `
      <p class="lede">引擎關掉後，飛機以高度換取速度。重力沿航跡的分力與阻力平衡，其餘的重力由升力承擔：</p>
      <div class="eq">${tex(String.raw`D = W\sin\gamma, \quad L = W\cos\gamma \quad\Rightarrow\quad \tan\gamma = \frac{1}{L/D}`)}</div>
      <p>滑翔角只取決於 <i>L</i>/<i>D</i>，與重量無關。最平緩的滑翔在 (<i>L</i>/<i>D</i>)<sub>max</sub> 處：γ = ${f(A.gamma / M.DEG, 1)}°，所以從 ${f(G.h / 1000, 0)} km 高度，這架飛機可以滑翔 ${f(G.dist / 1000, 1)} km，約以 ${f(A.Vmd, 0)} m/s 飛行，下沉率 ${f(A.sink, 1)} m/s。</p>
      <p>較重的飛機以同樣的角度滑翔，只是更快。2001 年，一架空中巴士 A330 在大西洋上空燃料耗盡（Air Transat 236），滑翔了約 120 km，降落在亞速爾群島。</p>
      <p class="hintline">按真實角度繪製。阻力畫大 5 倍。</p>`,
    cam: { target: at('glide', 0, 1.2), az: -8, el: 14, dist: 30 }, lit: 'glide', scene: 'glide', look: {},
    fig: "以最佳升阻比滑翔",
  },
  {
    kicker: '6.4', title: "失速速度與轉彎", sub: "為什麼急轉彎更容易失速",
    body: `
      <p class="lede">飛機能飛的最慢速度，是機翼達到 <i>C<sub>L,</sub></i><sub>max</sub> 時（第 2 章）。在無襟翼的狀態下 <i>C<sub>L,</sub></i><sub>max</sub> = ${A.CLmax}：</p>
      <div class="eq">${tex(String.raw`V_s = \sqrt{\frac{2W}{\rho S\, C_{L,\max}}}`)}</div>
      <p>在海平面是 ${f(A.Vs, 1)} m/s（${f(kt(A.Vs), 0)} 節）。襟翼會提高 <i>C<sub>L,</sub></i><sub>max</sub>，讓飛機降落時更慢。</p>
      <p>要轉彎，飛機要傾斜 φ。升力向內傾斜；它的垂直分量仍然要托住重力，所以升力增加到重力的 <i>n</i> 倍，這就是<b>負載因數</b>，失速速度也隨之增加：</p>
      <div class="eq">${tex(String.raw`n = \frac{L}{W} = \frac{1}{\cos\phi}, \qquad V_{s,\text{turn}} = V_s\sqrt{n}, \qquad R = \frac{V^2}{g\tan\phi}`)}</div>
      <table class="data">
        <tr><th>傾斜角 φ</th><th><i>n</i></th><th>失速速度</th><th>${M.TURN.V} m/s 時的半徑</th></tr>
        ${M.TURN_TABLE.map(r => `<tr><td>${r.d}°</td><td>${f(r.n, 2)}</td><td>${f(r.Vs, 1)} m/s</td><td>${r.d ? `${f(r.R, 0)} m` : 'straight'}</td></tr>`).join('')}
      </table>
      <p>在 60° 時，機翼承受兩倍的重力，失速速度快了 ${f((Math.SQRT2 - 1) * 100, 0)}%，這就是為什麼低速急轉彎很危險。</p>`,
    cam: { target: at('turn', 0, 2.0), az: -14, el: 28, dist: 19 }, lit: 'turn', scene: 'turn', look: {},
    fig: "傾斜轉彎",
  },
];

export const PLATES = {
  forces: { text: `升力與重力大約是推力與阻力的 ${f(A.W / A.Dcr, 0)} 倍。這個比值 L/D，是本章其餘內容的關鍵。`,
    facts: () => [["重力 = 升力", `${f(A.W, 0)} N`], ["50 m/s 時推力 = 阻力", `${f(A.Dcr, 0)} N`], ["巡航時的 C_L", f(M.CLat(A.Vcr), 3)], ["巡航時的 L/D", f(A.W / A.Dcr, 1)]] },
  polar: { text: `曲線上的每一點，是飛機在某個升力係數、也就是某個速度下的狀態。紅線從原點畫到那一點；它的斜率是 L/D。藍線是仍與曲線相切的最陡的一條。`,
    facts: s => { const CL = M.polarCL(s.c); return [['C_L', f(CL, 3)], ['C_D', f(M.CD(CL), 4)], ['L/D', f(CL / M.CD(CL), 2)], ["最佳 L/D", `${f(A.LDmax, 2)}（C_L ${f(A.CLmd, 3)}）`]]; } },
  drag: { text: `寄生阻力按 V² 上升；誘導阻力按 1/V² 下降。紅色的總阻力在兩條線交會處最小。`,
    facts: s => { const v = M.dragV(s.c); return [['V', `${f(v, 1)} m/s`], ['C_L', f(M.CLat(v), 3)], ['parasite', `${f(M.Dpar(v), 0)} N`], ['induced', `${f(M.Dind(v), 0)} N`], ['total', `${f(M.Dtot(v), 0)} N`]]; } },
  glide: { text: `沒有推力時，沿航跡方向的重力分量，是讓飛機克服阻力向前的力。`,
    facts: () => [["最佳 L/D", f(A.LDmax, 2)], ["滑翔角 γ", `${f(A.gamma / M.DEG, 2)}°`], ["最佳滑翔速度", `${f(A.Vmd, 1)} m/s`], ["下沉率", `${f(A.sink, 2)} m/s`], [`從 ${f(G.h, 0)} m`, `${f(G.dist / 1000, 2)} km`]] },
  turn: { text: `紅色升力隨機翼傾斜。它的垂直分量與墨色的重力平衡；向內的分量（藍色）就是使飛機轉彎的力。`,
    facts: s => { const phi = M.bankAt(s.c), n = M.nOf(phi); return [["傾斜角 φ", `${f(phi / M.DEG, 1)}°`], ["負載因數 n", f(n, 3)], ["失速速度", `${f(A.Vs * Math.sqrt(n), 1)} m/s`], ["50 m/s 時的半徑", `${f(M.radius(M.TURN.V, phi), 0)} m`]]; } },
};
