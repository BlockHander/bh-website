// Chapter 3, page by page: drag. Pressure drag and skin friction; the boundary layer; laminar and turbulent friction;
// separation; streamlining; the drag crisis. Every number from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const e = (x, n = 2) => { const p = Math.floor(Math.log10(x)); return `${(x / 10 ** p).toFixed(n)} × 10<sup>${p}</sup>`; };
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const P = M.PLATE;

export const PAGES = [
  {
    kicker: "第 3 章", title: "阻力", sub: "壓力阻力與表面摩擦",
    body: `
      <p class="lede">理想流沒有黏性，物體完全不受阻力。真實的空氣有一點黏，這點黏性以兩種方式產生阻力。</p>
      <p><b>表面摩擦</b>：空氣沿著表面摩擦。<b>壓力阻力</b>（或稱形狀阻力）：氣流在物體後方脫離，留下壓力一直偏低的尾流，所以前面的推力沒有被後面的推力抵消。</p>
      <p>同一塊 1 m 見方的平板，在海平面、${P.V} m/s 的風中（<i>q</i> = ${f(P.q, 1)} Pa）：</p>
      <table class="data">
        <tr><th></th><th>主要來源</th><th>阻力</th></tr>
        <tr><td>正對風</td><td>壓力，<i>C<sub>D</sub></i> ≈ ${P.CD_NORMAL}</td><td>${f(P.Dn, 1)} N</td></tr>
        <tr><td>側對風</td><td>摩擦，兩面都有</td><td>${f(P.Df, 3)} N</td></tr>
      </table>
      <p>側對風時約小 ${Math.round(P.ratio / 10) * 10} 倍。阻力的寫法和升力一樣，是係數乘以動壓再乘以面積：</p>
      <div class="eq">${tex(String.raw`D = q_\infty S\, C_D`)}</div>
      <p class="hintline">阻力箭頭：正對風時每牛頓 8 cm；側對風時要放大到十倍長才看得見。</p>`,
    cam: { target: at('kinds', 0.4, 1.5), az: -18, el: 12, dist: 16 }, lit: 'kinds', scene: 'kinds', look: {},
    fig: "同一塊平板，正對風與側對風",
  },
  {
    kicker: '3.1', title: "邊界層", sub: "黏性作用的地方",
    body: `
      <p class="lede">接觸表面的空氣會黏在表面上：那裡的速度為零（<b>無滑移條件</b>）。稍遠處，空氣以完整的來流速度流動。中間這一薄層，速度從零逐漸增加，就是<b>邊界層</b>，幾乎所有的摩擦都發生在這裡。</p>
      <p>在平板上，它從前緣的零厚度開始，往下游逐漸變厚。層流時，它的厚度（到來流速度的 99% 處）依布拉修斯（Blasius）的結果是</p>
      <div class="eq">${tex(String.raw`\delta \approx \frac{5.0\,x}{\sqrt{Re_x}}, \qquad Re_x = \frac{\rho V x}{\mu}`)}</div>
      <p>所以它按 √<i>x</i> 增長。沿著 1 m 長的平板，在 ${P.V} m/s 時，到後緣只有 ${f(M.deltaLam(1) * 1000, 1)} mm（<i>Re</i> = ${e(P.Re)}）。圖中把它畫成 40 倍厚。</p>
      <p>邊界層外的流動幾乎是理想流，所以上一章的無黏性理論能正確算出升力。在層內，壁面剪應力 τ<sub><i>w</i></sub> = μ(∂<i>u</i>/∂<i>y</i>) 就是表面摩擦。</p>
      <p class="hintline">藍色箭頭：每個高度的速度。紅色探針滑動著量測 δ。</p>`,
    cam: { target: at('layer', 0, 1.0), az: -10, el: 8, dist: 13.5 }, lit: 'layer', scene: 'layer', look: {},
    fig: "沿平板的邊界層",
  },
  {
    kicker: '3.2', title: "層流與紊流", sub: "先是平順的層，然後是渦流",
    body: `
      <p class="lede">靠近前緣的邊界層是<b>層流</b>：平順的空氣層彼此滑過。再往後，小擾動逐漸增大，變成充滿渦流的<b>紊流</b>。在光滑平板上，這個變化稱為<b>轉捩</b>，約發生在 <i>Re<sub>x</sub></i> = ${e(M.RE_CRIT, 0)}；表面粗糙或來流受擾動時會更早發生。</p>
      <p>紊流層比較厚，它的渦流把高速空氣帶向壁面，所以那裡的速度剖面更飽滿，摩擦也更大。整塊長度為 <i>L</i> 的平板的摩擦係數：</p>
      <div class="eq">${tex(String.raw`C_f = \frac{1.328}{\sqrt{Re_L}}\ \ \text{laminar}, \qquad C_f \approx \frac{0.074}{Re_L^{1/5}}\ \ \text{turbulent}`)}</div>
      <p>在 <i>Re<sub>L</sub></i> = 10⁶ 時：層流是 ${f(M.cfLam(1e6) * 1000, 2)} × 10⁻³，紊流是 ${f(M.cfTurb(1e6) * 1000, 2)} × 10⁻³，是層流的 ${f(M.cfTurb(1e6) / M.cfLam(1e6), 1)} 倍。真實的光滑平板到轉捩點之前是層流，之後是紊流（紅點）。</p>`,
    cam: { target: at('cf', 0.8, 2.0), az: -6, el: 5, dist: 21 }, lit: 'cf', scene: 'cf', look: {},
    fig: "摩擦對雷諾數的關係",
  },
  {
    kicker: '3.3', title: "分離", sub: "氣流脫離的時候",
    body: `
      <p class="lede">繞到物體後方，壓力又會升高：這是<b>逆壓梯度</b>。自由流有足夠的動量爬上去；邊界層深處的慢速空氣沒有。它停下來、倒流，氣流就從表面<b>分離</b>，留下寬大、翻騰的尾流。</p>
      <p>在理想流中（左），圓柱周圍的壓力是 <i>C<sub>p</sub></i> = 1 − 4 sin²θ，前後相同，所以推力互相抵消：<i>c<sub>d</sub></i> = 0。</p>
      <p>在一般雷諾數下的真實流動中（右），邊界層約在 θ = ${f(M.CYL.sep / Math.PI * 180, 0)}° 處分離，整個後半部都在尾流中，<i>C<sub>p</sub></i> ≈ ${f(M.CYL.cpBase, 1)}。前面仍然在推，後面現在變成在拉。對這個簡化的壓力積分，得到 <i>c<sub>d</sub></i> = ${f(M.CD_REAL, 2)}，接近長圓柱的實測值 ≈ ${M.CD_CYL_MEASURED}：</p>
      <div class="eq">${tex(String.raw`c_d = \tfrac12 \oint C_p \cos\theta\, d\theta`)}</div>
      <p>分離也是機翼失速的原因：超過失速角後，邊界層就離開上表面。</p>`,
    cam: { target: at('separation', 0.6, 1.8), az: -4, el: 8, dist: 21 }, lit: 'separation', scene: 'separation', look: {},
    fig: "繞過圓柱的理想流與分離流",
  },
  {
    kicker: '3.4', title: "流線化", sub: "讓壓力回升",
    body: `
      <p class="lede">解決壓力阻力的辦法，是做一條又長又緩慢收窄的尾部。這樣壓力上升得夠慢，邊界層就能一直附著到幾乎尾端，後面向前推的力幾乎和前面向後推的力一樣大。</p>
      <p>代價是表面積變大，摩擦也變大；但摩擦小得多。一根流線化良好的支柱，阻力大約只和粗細約為它十分之一的圓線相當，所以早期飛機的支柱和拉線都加了整流罩，翼剖面也才長成那個樣子。</p>
      <p>對翼剖面來說，兩種阻力合稱<b>剖面阻力</b> <i>c<sub>d</sub></i>：摩擦加上分離造成的壓力阻力。在真實的有限翼展機翼上，升力還會帶來另一種阻力（第 4 章）。</p>`,
    cam: { target: at('streamline', 0.4, 1.6), az: -6, el: 8, dist: 16 }, lit: 'streamline', scene: 'streamline', look: {},
    fig: "支柱與細線，阻力差不多",
  },
  {
    kicker: '3.5', title: "阻力危機", sub: "高爾夫球為什麼有凹痕",
    body: `
      <p class="lede">光滑球的阻力係數在很大的雷諾數範圍內都接近 ${f(M.cdSmooth(1e5), 2)}，然後在約 <i>Re</i> = 3 × 10⁵ 時，降到大約四分之一。這就是<b>阻力危機</b>。</p>
      <p>在此之下，層流邊界層很早就分離，在球最寬處之前，留下寬的尾流。在此之上，邊界層先變成紊流。紊流層的渦流不斷把動量送到壁面，所以它能緊貼表面，越過最寬處很遠；尾流變窄，壓力阻力下降，即使摩擦增加了。</p>
      <p>凹痕讓邊界層提早轉為紊流。一顆高爾夫球（${f(M.GOLF.d * 1000, 1)} mm）以 ${M.GOLF.V} m/s 擊出，<i>Re</i> = ${e(M.GOLF.Re)}，低於光滑球的危機點，卻高於有凹痕球的危機點，所以凹痕讓它的阻力大約減半，飛得遠得多。</p>
      <p class="hintline">曲線是實測趨勢的示意圖，不是實際數據。灰色的尾流在危機之後變窄。</p>`,
    cam: { target: at('crisis', -0.4, 2.0), az: -6, el: 5, dist: 20 }, lit: 'crisis', scene: 'crisis', look: {},
    fig: "球的阻力對雷諾數的關係",
  },
];

export const PLATES = {
  kinds: { text: `正對風時，空氣在前面堆積（高壓），在後面翻滾成尾流（低壓）。側對風時，空氣只是沿兩面摩擦而過。同一塊平板、同樣的風，阻力卻差了數百倍。`,
    facts: () => [["5 m/s 時的 q", `${f(P.q, 2)} Pa`], ["正對風：C_D q S", `${P.CD_NORMAL} × ${f(P.q, 2)} × 1 = ${f(P.Dn, 1)} N`], ["側對風：2 C_f q S", `2 × ${f(M.cfLam(P.Re), 5)} × ${f(P.q, 2)} = ${f(P.Df, 3)} N`], ['Re_L', e(P.Re)]] },
  layer: { text: `每組箭頭是某一處的速度剖面：壁面為零，紅色邊緣處為完整的 5 m/s。邊界層越往下游越厚，因為壁面的阻力向外擴散到越來越多的空氣中。`,
    facts: s => { const x = M.probeX(s.c); return [["探針在 x", `${f(x, 2)} m`], ['Re_x', e(M.reOf(M.PLATE.V, x))], ["δ = 5.0x/√Re_x", `${f(M.deltaLam(x) * 1000, 2)} mm`], ["壁面剪應力 τ_w", `${f(M.tauW(x), 4)} Pa`]]; } },
  cf: { text: `藍色曲線是層流平板，墨色曲線是從前緣就是紊流的平板。真實的光滑平板一開始是層流；過了轉捩點，它比紊流曲線低 1700/Re。`,
    facts: s => { const Re = M.cfRe(s.c); return [['Re_L', e(Re)], ["層流 C_f", `${f(M.cfLam(Re) * 1000, 3)} × 10⁻³`], ["紊流 C_f", `${f(M.cfTurb(Re) * 1000, 3)} × 10⁻³`], ["光滑平板", `${f(M.cfPlate(Re) * 1000, 3)} × 10⁻³`]]; } },
  separation: { text: `箭頭表示每個圓柱周圍的 C_p，吸力處為紅色。左邊的圖案前後鏡像對稱：沒有阻力。右邊的後半部在尾流中，吸力幾乎均勻，圓柱被往下游拉。`,
    facts: () => [["理想流 c_d", f(Math.abs(M.CD_IDEAL), 3)], ["分離角", `${f(M.CYL.sep / Math.PI * 180, 0)}°`], ["底部壓力 C_p", f(M.CYL.cpBase, 1)], ["簡化的 c_d", f(M.CD_REAL, 2)], ["實測，長圓柱", `≈ ${M.CD_CYL_MEASURED}`]] },
  streamline: { text: `支柱的空氣平順地離開尾部，幾乎沒有擾動；細線雖小，留下的尾流卻和它自己一樣寬。兩條紅色箭頭一樣長：阻力大約相同。`,
    facts: () => [['strut', "幾乎附著到尾部；主要是摩擦"], ['wire', "已分離；主要是壓力阻力"], ["阻力相同時的厚度比", `約 ${M.STRUT.ratio} : 1`]] },
  crisis: { text: `阻力箭頭與尾流跟著光滑球的曲線走。過了危機點，紊流層貼著球的後方，尾流縮小，阻力下降約四分之三。`,
    facts: s => { const Re = M.crisisRe(s.c); return [["Re", e(Re)], ["光滑 C_D（示意）", f(M.cdSmooth(Re), 2)], ["有凹痕 C_D（示意）", f(M.cdDimpled(Re), 2)], ["高爾夫球擊出時的 Re", e(M.GOLF.Re)]]; } },
};
