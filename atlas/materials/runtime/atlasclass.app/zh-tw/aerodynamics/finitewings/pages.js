// Chapter 4, page by page: finite wings. Tip vortices, downwash and induced drag, the spanwise lift, aspect ratio and
// the finite-wing lift slope. Every number from model.js (Prandtl's lifting-line theory, solved there).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const F = M.FLIGHT;

export const PAGES = [
  {
    kicker: "第 4 章", title: "有限翼展機翼", sub: "翼尖發生的事",
    body: `
      <p class="lede">第 2 章的翼剖面是沒有盡頭的機翼的一片切面。真實的機翼會終止，在翼尖處，機翼下方較高的壓力會繞到壓力較低的上方。</p>
      <p>這股外溢的氣流被帶往下游，捲成一對<b>翼尖渦流</b>：空氣在每個翼尖外側向上旋轉，內側向下旋轉。它們在每架飛機後方拖出數公里，強度大到航管會讓飛機跟在較重的飛機後面時保持間隔，等渦流衰減。</p>
      <p>讓翼剖面產生升力的環流，不能就這樣在翼尖結束：渦線不能在空氣中中斷（亥姆霍茲定理）。升力線理論把機翼想成沿翼展的<b>束縛渦</b>，在每個翼尖處向後彎成尾隨渦，像一個馬蹄。</p>
      <p class="hintline">藍點隨著兩條渦流向下游移動。點擊機翼看數值。</p>`,
    cam: { target: at('vortex', 2.4, 1.0, 0), az: -38, el: 22, dist: 23 }, lit: 'vortex', scene: 'vortex', look: {},
    fig: "拖著翼尖渦流的機翼",
  },
  {
    kicker: '4.1', title: "下洗流與誘導阻力", sub: "有限翼展機翼產生升力的代價",
    body: `
      <p class="lede">尾隨渦把機翼處的空氣往下推：這就是<b>下洗流</b> <i>w</i>。每個剖面遇到的<b>局部相對風</b>因此向下傾斜<b>誘導攻角</b> α<sub><i>i</i></sub> ≈ <i>w</i>/<i>V</i><sub>∞</sub>，它感受到的有效攻角也變小：</p>
      <div class="eq">${tex(String.raw`\alpha_\text{eff} = \alpha - \alpha_i`)}</div>
      <p>它的升力垂直於那個局部風，所以向後傾斜 α<sub><i>i</i></sub>。對自由流來說，它有一個向後的分量：<b>誘導阻力</b>，這是只因為機翼的翼展有限、產生升力才有的阻力。</p>
      <div class="eq">${tex(String.raw`D_i \approx L\,\alpha_i, \qquad C_{D,i} = \frac{C_L^2}{\pi e\, AR}`)}</div>
      <p>一架 ${f(F.W / 1000, 0)} kN 的飛機，機翼 ${M.RECT.b} m 乘 ${M.RECT.c} m，以 ${F.V} m/s 飛行（海平面），<i>C<sub>L</sub></i> = ${f(F.CL, 3)}。誘導攻角約 ${f(F.ai / M.DEG, 2)}°，下洗流約 ${f(F.w, 1)} m/s，誘導阻力為 ${f(F.Di, 0)} N。</p>
      <p class="hintline">一個剖面的側視圖。圖中的角度畫得比實際大五倍。</p>`,
    cam: { target: at('downwash', -1.0, 1.9), az: 0, el: 4, dist: 14 }, lit: 'downwash', scene: 'downwash', look: {},
    fig: "被下洗流向後傾斜的升力",
  },
  {
    kicker: '4.2', title: "沿翼展的升力", sub: "橢圓形的理想分布",
    body: `
      <p class="lede">升力在每個翼尖降為零，在中間達到最大。升力沿翼展如何分配，決定了下洗流，而下洗流決定誘導阻力。</p>
      <p>普朗特證明，在給定翼展與升力時，當升力呈<b>橢圓形</b>分布，誘導阻力最小。這時下洗流沿整個翼展都相同，而且</p>
      <div class="eq">${tex(String.raw`\alpha_i = \frac{C_L}{\pi AR}, \qquad C_{D,i} = \frac{C_L^2}{\pi AR}\quad (e = 1)`)}</div>
      <p>平面形狀為橢圓、沒有扭轉的機翼就是這樣。其他任何形狀的<b>翼展效率因子</b> <i>e</i> &lt; 1。升力線理論對這兩種翼展與面積相同的機翼求解，得到：</p>
      <table class="data">
        <tr><th>平面形狀</th><th><i>e</i></th><th>α − α<sub>L0</sub> = ${f(M.ALPHA / M.DEG, 0)}° 時的 <i>C<sub>L</sub></i></th></tr>
        <tr><td>橢圓形</td><td>${f(M.ell.e, 3)}</td><td>${f(M.ell.CL, 3)}</td></tr>
        <tr><td>矩形，<i>AR</i> ${f(M.rect.AR, 2)}</td><td>${f(M.rect.e, 3)}</td><td>${f(M.rect.CL, 3)}</td></tr>
      </table>
      <p>矩形損失不大。把機翼做成漸縮形，就能得到橢圓形的幾乎全部好處，而且容易製造得多。</p>
      <p class="hintline">紅色長條：每單位翼展的升力。藍色箭頭：下洗流，橢圓形下方是均勻的，矩形的翼尖處最強。</p>`,
    cam: { target: at('distribution', 0, 1.9), az: -10, el: 24, dist: 18 }, lit: 'distribution', scene: 'distribution', look: {},
    fig: "橢圓形與矩形機翼",
  },
  {
    kicker: '4.3', title: "展弦比", sub: "又長又細的機翼",
    body: `
      <p class="lede"><b>展弦比</b>衡量機翼有多長多細：翼展的平方除以面積。</p>
      <div class="eq">${tex(String.raw`AR = \frac{b^2}{S}`)}</div>
      <p>誘導阻力與 1/<i>AR</i> 成正比：把同樣的升力分散到更長的翼展上，就是以更溫和的方式推動更多的空氣向下。兩個面積同為 ${f(M.rect.S, 0)} m² 的矩形機翼：</p>
      <table class="data">
        <tr><th></th><th><i>AR</i></th><th><i>e</i></th><th>${F.V} m/s、${f(F.W / 1000, 0)} kN 時的 <i>D<sub>i</sub></i></th></tr>
        <tr><td>${M.RECT.b} m × ${M.RECT.c} m</td><td>${f(M.rect.AR, 2)}</td><td>${f(M.rect.e, 3)}</td><td>${f(F.Di, 0)} N</td></tr>
        <tr><td>${M.GLIDER.b} m × ${M.GLIDER.c} m</td><td>${f(M.glider.AR, 0)}</td><td>${f(M.glider.e, 3)}</td><td>${f(F.DiG, 0)} N</td></tr>
      </table>
      <p>這就是高性能滑翔機的展弦比達到 20 以上的原因，也是誘導阻力在低速時最重要的原因，因為那時 <i>C<sub>L</sub></i> 很高。翼尖小翼能在不增加翼展的情況下，取回一部分同樣的好處。</p>`,
    cam: { target: at('aspect', 0.5, 2.3), az: -4, el: 5, dist: 22 }, lit: 'aspect', scene: 'aspect', look: {},
    fig: "面積相同，展弦比不同",
  },
  {
    kicker: '4.4', title: "有限翼展機翼的升力斜率", sub: "機翼的升力比它的翼剖面小",
    body: `
      <p class="lede">因為下洗流吃掉一部分攻角，有限翼展機翼要有比它的翼剖面更大的攻角，才能產生同樣的升力。它的升力斜率 <i>a</i> 比翼剖面的 <i>a</i><sub>0</sub> 小：</p>
      <div class="eq">${tex(String.raw`a = \frac{a_0}{1 + \dfrac{a_0}{\pi e\, AR}}`)}</div>
      <p>對 <i>AR</i> ${f(M.RECT.b / M.RECT.c, 2)} 的橢圓形機翼，是每弧度 ${f(M.slopeFormula(6.25), 2)}，而 2π = ${f(M.A0, 2)}。矩形機翼的升力線理論給出：</p>
      <table class="data">
        <tr><th><i>AR</i></th><th><i>a</i>（每弧度）</th><th>每度</th></tr>
        ${M.SLOPES.map(s => `<tr><td>${s.AR}</td><td>${f(s.ll, 2)}</td><td>${f(s.ll * M.DEG, 4)}</td></tr>`).join('')}
        <tr><td>∞（翼剖面）</td><td>${f(M.A0, 2)}</td><td>${f(M.A0 * M.DEG, 4)}</td></tr>
      </table>
      <p>低展弦比機翼（戰鬥機、飛翼）要用大攻角才能產生升力；客機與滑翔機則接近它們翼剖面的斜率。</p>`,
    cam: { target: at('slope', 0.35, 2.3), az: -4, el: 4, dist: 14.5 }, lit: 'slope', scene: 'slope', look: {},
    fig: "有限翼展機翼的升力斜率",
  },
];

export const PLATES = {
  vortex: { text: `機翼下方的壓力比上方高。在每個翼尖，空氣從下方繞到上方；在機翼後方，這股外溢的氣流捲成兩條反向旋轉的渦流，在向後拖出的同時緩慢下沉。`,
    facts: () => [["旋轉方向，從後方看", "每個翼尖外側向上，內側向下"], ["它們帶走什麼", "機翼的環流，進入尾流"], ["它們的代價", "誘導阻力"]] },
  downwash: { text: `自由流加上下洗流，才是每個剖面實際遇到的風。升力垂直於它，所以向後傾斜；它向後的分量就是誘導阻力。`,
    facts: () => [['C_L', f(F.CL, 3)], ["α_i ≈ C_L/(π AR)", `${f(F.ai / M.DEG, 2)}°`], ["下洗流 w", `${f(F.w, 2)} m/s`], ['C_D,i', f(F.CDi, 5)], ['D_i', `${f(F.Di, 0)} N`]] },
  distribution: { text: `升力線理論用一條強度 Γ 沿翼展變化的渦來代替機翼；Γ 每變化一次，就放出一條尾隨渦，它們合起來形成下洗流。橢圓形的 Γ 使下洗流處處相同。`,
    facts: () => [["橢圓形：e", f(M.ell.e, 4)], ["矩形：e", f(M.rect.e, 4)], ["矩形：翼尖／中央的下洗流", f(M.rect.w(M.RECT.b / 2 * 0.98) / M.rect.w(0), 2)], ["翼展相同，面積相同", `${M.RECT.b} m，${f(M.rect.S, 0)} m²`]] },
  aspect: { text: `兩條曲線都是拋物線，C_L²/(π e AR)；長機翼的曲線大約只有四分之一那麼陡。輕型飛機以 C_L ≈ ${f(F.CL, 2)} 飛行；減速或轉彎時 C_L 快速上升，誘導阻力也跟著上升。`,
    facts: s => { const CL = M.arCL(s.c); return [['C_L', f(CL, 3)], [`C_D,i，AR ${f(M.rect.AR, 2)}`, f(M.cdi(CL, M.rect.e, M.rect.AR), 5)], [`C_D,i，AR ${f(M.glider.AR, 0)}`, f(M.cdi(CL, M.glider.e, M.glider.AR), 5)]]; } },
  slope: { text: `每條線是一個矩形機翼的 C_L 對攻角的關係，來自升力線理論。紅點在 AR 6.25 那條線上移動；灰線是翼剖面本身。`,
    facts: s => { const a = M.slopeA(s.c), ll = M.SLOPES.find(x => x.AR === 6.25).ll; return [["α − α_L0", `${f(a / M.DEG, 1)}°`], ["機翼 C_L（AR 6.25）", f(ll * a, 3)], ["翼剖面 c_l", f(M.A0 * a, 3)]]; } },
};
