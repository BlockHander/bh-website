// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.fresnel(M.TH_B);

export const PAGES = [
  {
    kicker: "第 7 章", title: "偏振", sub: "光振動的方向",
    body: `
      <p class="lede">光是橫波：它的電場在與傳播方向垂直的方向擺動。擺動的方向就是它的偏振，眼睛看不見，卻遍布科技之中，從太陽眼鏡到每一個液晶螢幕。</p>
      <p>圖中，朝各個方向擺動的非偏振光遇到兩片偏振片。第一片讓一半通過，這時它只朝一個方向擺動。第二片轉過 θ，讓其中比例為 cos² θ 的光通過；在 90° 時，沒有任何光能通過。</p>
      <p>本章先為各種偏振狀態命名，再依序討論光如何變成偏振光：通過偏振片、在布魯斯特角反射、在使某一方向變慢的晶體中，以及在天空中被散射。</p>
`,
    cam: { target: [ST.malus, -1.2, 0], az: 28, el: 14, dist: 40 }, lit: 'after', look: {}, scene: 'malus',
    fig: "光通過兩片偏振片",
  },
  {
    kicker: '7.1', title: "偏振狀態", sub: "線偏振、圓偏振、橢圓偏振",
    body: `
      <p class="lede">光束橫截面上的任何電場，都是 <i>y</i> 分量加 <i>z</i> 分量。每個分量都以光的頻率擺動；重要的是其中一個落後另一個多少，也就是相位 φ。</p>
      <div class="eq">${tex(String.raw`E_y = E\cos(kx-\omega t), \quad E_z = E\cos(kx-\omega t-\varphi)`)}</div>
      <ul>
        <li><b>φ = 0 或 π：</b>兩個分量一起升降，電場沿著一條直線來回擺動：<b>線</b>偏振，這裡在 ±45°。</li>
        <li><b>φ = ±π/2</b> 且兩分量相等：一個到達峰值時另一個為零，電場以固定長度旋轉：<b>圓</b>偏振，它的尖端沿著光束描出螺旋。</li>
        <li>其他任何情形：<b>橢圓</b>偏振，這是一般的情形。</li>
      </ul>
      <p>圖中，φ 轉完一圈，右側的正面視圖依序走過這三種狀態。來自太陽或燈泡的光是<b>非偏振</b>光：它的方向隨機改變，快到無法追蹤，所以平均而言沒有偏好的方向。</p>
`,
    cam: { target: [ST.states + 2, 0, 0], az: 22, el: 18, dist: 48 }, lit: 'eField', look: {}, scene: 'states',
    fig: "沿著光束的電場",
  },
  {
    kicker: '7.2', title: "偏振片與馬呂斯定律", sub: "I = I₀ cos² θ",
    body: `
      <p class="lede">偏振片讓電場沿透射軸的分量通過，並吸收其餘部分。艾德溫・蘭德的塑膠片偏振片（自 1929 年起）靠朝同一方向排列的長分子做到這一點。</p>
      <p>與軸夾角為 θ 的線偏振光，保留分量 <i>E</i> cos θ，而強度與電場的平方成正比，所以</p>
      <div class="eq">${tex(String.raw`I = I_0\cos^{2}\theta`)}</div>
      <p>這就是馬呂斯定律（艾蒂安－路易・馬呂斯，1809）。非偏振光對所有方向取平均，在第一片偏振片處恰好損失一半，因為 cos² θ 的平均值是 ½。</p>
      <p>兩片夾 90° 的偏振片什麼都不讓通過。在它們之間以 45° 插入第三片，光又會通過：½ × cos² 45° × cos² 45° = ${M.THREE_POL.toFixed(3)}，是原來的八分之一。每一片偏振片不只是阻擋，它還設定了新的方向。液晶螢幕就是這樣運作：夾在正交偏振片之間的液晶，一個像素一個像素地決定是否轉動光的方向。</p>
`,
    cam: { target: [ST.malus, -1.2, 0], az: 28, el: 14, dist: 40 }, lit: 'malusPlot', look: {}, scene: 'malus',
    fig: "馬呂斯定律",
  },
  {
    kicker: '7.3', title: "反射造成的偏振", sub: "布魯斯特角",
    body: `
      <p class="lede">光從玻璃或水面反射時，它的兩個分量反射的情形不同：<b>s</b> 是垂直於入射面的電場，<b>p</b> 是在入射面內的電場。</p>
      <p>在某一個角度，p 分量完全不反射，反射光是純粹的 s 偏振。大衛・布魯斯特在 1815 年發現了它：</p>
      <div class="eq">${tex(String.raw`\tan\theta_B = \frac{n_2}{n_1}`)}</div>
      <p>對玻璃（<i>n</i> = ${M.BR.n2.toFixed(2)}），θ<sub>B</sub> = ${M.TH_B.toFixed(1)}°，水則是 ${M.TH_B_WATER.toFixed(1)}°。在這個角度，反射光線與折射光線恰好相差 90°：玻璃中的 p 電場得沿著反射方向直接輻射，而振盪的電荷做不到這一點。</p>
      <p>圖中，角度從 ${M.BR.lo}° 掃到 ${M.BR.hi}°。垂直入射時兩個分量都反射 ${(M.R0 * 100).toFixed(0)}%；在 θ<sub>B</sub>，p 降到 0，而 s 是 ${(f.Rs * 100).toFixed(1)}%。因此，路面或湖面的眩光大多是水平偏振的，所以偏光太陽眼鏡的透射軸是垂直的。</p>
`,
    cam: { target: [ST.brewster - 3.5, -3.4, 0], az: 0, el: 6, dist: 40 }, lit: 'reflected', look: {}, scene: 'brewster',
    fig: "布魯斯特角",
  },
  {
    kicker: '7.4', title: "雙折射與波片", sub: "一個方向比另一個慢",
    body: `
      <p class="lede">在某些晶體中，沿一個軸偏振的光，比沿另一個軸的傳播得更慢：晶體有兩個折射率。方解石的是 ${M.CC.no.toFixed(3)} 與 ${M.CC.ne.toFixed(3)}，差別大到透過方解石塊看任何東西都會看到兩個像。</p>
      <p>沿兩個軸都橫跨光束切出的薄片，使慢的分量落後一個相位</p>
      <div class="eq">${tex(String.raw`\Gamma = \frac{2\pi\,\Delta n\, t}{\lambda}`)}</div>
      <p>送入與兩軸夾 45° 的偏振光，使兩個分量相等。<b>四分之一波片</b>（Γ = π/2）把它變成圓偏振；<b>半波片</b>（Γ = π）把它再變回線偏振，翻到另一條對角線。圖中，Γ 從 0 掃到 π 再回來。</p>
      <p>石英的差只有 Δ<i>n</i> = ${(M.QZ.ne - M.QZ.no).toFixed(4)}，所以對鈉光（${M.QZ.lam} nm）的四分之一波片厚 ${M.QUARTER.toFixed(1)} µm；如果用方解石，它會是 ${M.QUARTER_CALCITE.toFixed(2)} µm，薄到做不出來。許多 3D 電影院的眼鏡，就是用圓偏振來把不同的畫面送給兩隻眼睛。</p>
`,
    cam: { target: [ST.plate + 3, 0, 0], az: 22, el: 18, dist: 50 }, lit: 'outLight', look: {}, scene: 'plate',
    fig: "波片",
  },
  {
    kicker: '7.5', title: "散射造成的偏振", sub: "藍天與紅色的夕陽",
    body: `
      <p class="lede">陽光驅使每個空氣分子中的電子沿著它的電場擺動。擺動的電荷向各個方向輻射，只有沿著它自己的運動直線方向除外。</p>
      <p>分子遠小於一個波長，所以它們的散射與 1/λ⁴ 成正比（瑞利爵士，1871）。450 nm 的藍光散射的強度是 700 nm 紅光的 ${M.BLUE_RED.toFixed(2)} 倍，所以天空發出藍光。（陽光中的紫光較少，而我們的眼睛對它也較不敏感，所以天空不是紫色。）日落時，光穿過太多空氣，大部分的藍光在途中被散射掉，只剩下紅色。</p>
      <p>看離太陽 90° 的天空：到達你眼睛的光，只可能來自垂直於你視線方向的擺動，所以它高度偏振。圖中，向正上方散射的光只沿 <i>z</i> 擺動。看著那裡轉動偏光太陽眼鏡，天空會變暗；蜜蜂就是讀取這個圖樣來導航。</p>
`,
    cam: { target: [ST.scatter - 3, -0.8, 0], az: 22, el: 14, dist: 44 }, lit: 'scatterUp', look: {}, scene: 'scatter',
    fig: "瑞利散射",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const deg = x => `${x.toFixed(1)}°`;
const pct = x => `${(x * 100).toFixed(1)}%`;
export const PLATES = {
  eY: { text: "電場的 y 分量，沿光束的餘弦波。", facts: () => [] },
  eZ: { text: "z 分量，同一列波，依相位 φ 向後偏移。", facts: s => fx(s, 'states', c => [['φ', `${(M.phiOf(c) / Math.PI).toFixed(2)}π`]]) },
  eField: { text: "光束上每一點的總電場：y 與 z 分量以箭頭相加。", facts: s => fx(s, 'states', c => [['state', M.stateName(M.phiOf(c))]]) },
  endOn: { text: "正對著看的光束：電場尖端在一個週期內描出的路徑。一條線、一個圓，或一個橢圓。", facts: s => fx(s, 'states', c => [['state', M.stateName(M.phiOf(c))]]) },
  unpol: { text: "非偏振光，它的電場朝隨機改變的方向擺動。", facts: () => [['intensity', 'I₀']] },
  pol1: { text: "第一片偏振片，透射軸為垂直。它讓一半的非偏振光通過。", facts: () => [['passes', "½ I₀"]] },
  between: { text: "兩片偏振片之間的光：沿第一個軸線偏振。", facts: () => [['intensity', "½ I₀"]] },
  pol2: { text: "第二片偏振片（檢偏器），相對第一片轉過 θ。", facts: s => fx(s, 'malus', c => [['θ', deg(M.malusAngle(c))]]) },
  after: { text: "通過兩片的光：沿第二個軸偏振，強度為 ½ I₀ cos² θ。", facts: s => fx(s, 'malus', c => [['intensity', `${(0.5 * M.malus(M.malusAngle(c))).toFixed(3)} I₀`]]) },
  malusPlot: { text: "馬呂斯定律：通過兩片偏振片的強度與它們之間夾角的關係。", facts: s => fx(s, 'malus', c => [['θ', deg(M.malusAngle(c))], ["cos² θ", M.malus(M.malusAngle(c)).toFixed(3)]]) },
  glass: { text: `玻璃，n = ${M.BR.n2.toFixed(2)}。`, facts: () => [["布魯斯特角", deg(M.TH_B)]] },
  incident: { text: "抵達的非偏振光：s（垂直紙面）與 p（在紙面內）分量相等。", facts: s => fx(s, 'brewster', c => [['θ', deg(M.brTheta(c))]]) },
  reflected: { text: "反射光。它的 p 分量在布魯斯特角消失，使它成為純粹的 s 偏振。", facts: s => fx(s, 'brewster', c => { const r = M.fresnel(M.brTheta(c)); return [["s 反射", pct(r.Rs)], ["p 反射", pct(r.Rp)]]; }) },
  refracted: { text: "進入玻璃的光，依司乃耳定律向法線偏折。", facts: s => fx(s, 'brewster', c => [["折射角", deg(M.snellT(M.brTheta(c)))]]) },
  fresnelPlot: { text: "在每個角度，從空氣到玻璃反射的 s 光與 p 光所占的比例（菲涅耳方程式）。p 曲線在布魯斯特角碰到零。", facts: () => [['head-on', pct(M.R0)], ["p 為零於", deg(M.TH_B)]] },
  plate: { text: "波片：一片雙折射晶體切片，兩個軸橫跨光束。", facts: s => fx(s, 'plate', c => [['Γ', `${(M.gammaOf(c) / (2 * Math.PI)).toFixed(3)} λ`], ["石英厚度", `${M.thickOf(M.gammaOf(c)).toFixed(1)} µm`]]) },
  axes: { text: "快軸（紅）與慢軸（藍）。沿慢軸偏振的光會落後。", facts: () => [["石英，快", `n = ${M.QZ.no}`], ["石英，慢", `n = ${M.QZ.ne}`]] },
  inLight: { text: "抵達的光，線偏振，與兩軸夾 45°。", facts: () => [] },
  outLight: { text: "離開的光：它的慢分量延遲了 Γ。", facts: s => fx(s, 'plate', c => [['Γ', `${(M.gammaOf(c) / (2 * Math.PI)).toFixed(3)} λ`]]) },
  exitEnd: { text: "正對著看離開的光：Γ = 0 時是一條線，四分之一波長時是圓，半波長時是另一條對角線。", facts: () => [["四分之一波石英", `${M.QUARTER.toFixed(1)} µm`]] },
  sunlight: { text: "陽光，非偏振：電場沿 y 與沿 z 的分量相等。", facts: () => [] },
  molecule: { text: "一個空氣分子，比波長小約一千倍。它的電子隨電場擺動並輻射。", facts: () => [] },
  scatterUp: { text: "向正上方散射的光。y 方向的擺動不能沿著它自己的直線輻射，所以只有 z 分量朝這個方向來：偏振。", facts: () => [] },
  forward: { text: "繼續前進的光束，有一點藍光被散射掉。", facts: () => [] },
  scatterPlot: { text: "瑞利散射與波長的關係，與 700 nm 的紅光相比。", facts: s => fx(s, 'scatter', c => [['λ', `${M.lamOf(c).toFixed(0)} nm`], ['relative', `${M.rayleighRel(M.lamOf(c)).toFixed(2)}×`]]) },
};
