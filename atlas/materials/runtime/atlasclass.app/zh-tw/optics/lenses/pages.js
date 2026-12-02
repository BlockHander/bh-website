// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const CL = M.CONV, DL = M.DIV, S = M.SURF, P = M.PAIR, PX = M.PAIR_EX;
const si = (O, so) => M.imageAt(O.f, so);
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th><i>M</i></th><th>像</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so), 2)}</td><td>${f(M.magOf(O.f, so), 2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so), 2)}\ \text{cm} \\ M &= -\frac{s_i}{s_o} = ${t(M.magOf(O.f, so), 2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "第 3 章", title: "折射與透鏡", sub: "曲面、薄透鏡與透鏡組",
    body: `
      <p class="lede">透鏡是玻璃的兩個曲面。每個曲面依司乃耳定律折射光，而它們的曲率經過挑選，使物體上同一點發出的所有光線都向像上的同一點彎折。</p>
      <p>圖中，一支紅色箭頭沿凸透鏡的光軸滑動。從箭頭尖端出發的三條光線穿過透鏡，在藍色的像處相交：箭頭在焦點之外時，像是實像且倒立；移到焦點之內後，像是虛像且正立。</p>
      <p>本章先從一個曲面建構透鏡，由它的形狀求出焦距（造鏡者公式），接著推導凸透鏡與凹透鏡的薄透鏡公式，再把兩片透鏡放在一起，這是每一種光學儀器的開端。</p>
`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 56 }, lit: 'clImage', look: {}, scene: 'conv',
    fig: "透鏡形成一個像",
  },
  {
    kicker: '3.1', title: "曲面上的折射", sub: "一個表面就已經能成像",
    body: `
      <p class="lede">來自空氣中一點的光，射到玻璃棒的圓端。每條光線以各自與法線的夾角射到表面，法線指向曲率中心，並依司乃耳定律彎折。靠近光軸的光線，都向玻璃內的同一點彎折。</p>
      <p>對近軸光線，sin θ ≈ θ，由幾何可得折射率為 <i>n</i><sub>1</sub> 與 <i>n</i><sub>2</sub> 之間單一球面的方程式：</p>
      <div class="eq">${tex(String.raw`\frac{n_1}{s_o} + \frac{n_2}{s_i} = \frac{n_2 - n_1}{R}`)}</div>
      <p>這裡 <i>R</i> 為正，因為曲率中心位於玻璃內、表面後方。取 <i>R</i> = +${S.R} cm、<i>n</i><sub>2</sub> = ${S.n2.toFixed(2)}，光源在 ${S.ex} cm 外：</p>
      <div class="eq">${tex(String.raw`\frac{${S.n2.toFixed(2)}}{s_i} = \frac{${(S.n2 - S.n1).toFixed(2)}}{${S.R}} - \frac{${S.n1.toFixed(2)}}{${S.ex}} \quad\Rightarrow\quad s_i = ${M.SURF_EX.toFixed(0)}\ \text{cm}`)}</div>
      <p>來自非常遠處的光（<i>s</i><sub>o</sub> → ∞）聚焦在玻璃內 <i>n</i><sub>2</sub><i>R</i>/(<i>n</i><sub>2</sub> − <i>n</i><sub>1</sub>) = ${M.SURF_F2.toFixed(0)} cm 處。眼睛的角膜就是這樣運作：眼睛大部分的聚焦，由這一個曲面完成。</p>
      <p>平面是 <i>R</i> → ∞ 的情形，得到 <i>s</i><sub>i</sub> = −(<i>n</i><sub>2</sub>/<i>n</i><sub>1</sub>)<i>s</i><sub>o</sub>：<b>視深</b>。往水裡看，深 ${M.FISH.depth} cm 的魚看起來只有 ${M.FISH_SEEN.toFixed(0)} cm 深（${M.FISH.depth} × ${M.N_AIR.toFixed(2)}/${M.N_WATER}），這就是為什麼游泳池看起來比實際淺。</p>
`,
    cam: { target: [ST.surface + 1.3, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'surfRays', look: {}, scene: 'surface',
    fig: "一個玻璃曲面",
  },
  {
    kicker: '3.2', title: "造鏡者公式", sub: "由形狀求焦距",
    body: `
      <p class="lede">薄透鏡是兩個靠得很近的表面。第一個表面在玻璃內形成一個像；那個像是第二個表面的物。忽略厚度，把單一表面的方程式用兩次，就得到<b>造鏡者公式</b>：</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)`)}</div>
      <p>當曲率中心位於透鏡之外（光射出的那一側）時，每個 <i>R</i> 為正。對稱的雙凸透鏡有 <i>R</i><sub>1</sub> = +<i>R</i>、<i>R</i><sub>2</sub> = −<i>R</i>。取 <i>n</i> = ${M.LM.n.toFixed(2)}、<i>R</i> = ${M.LM.ex} cm：</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = ${(M.LM.n - 1).toFixed(2)}\left(\frac{1}{${M.LM.ex}} + \frac{1}{${M.LM.ex}}\right) \quad\Rightarrow\quad f = ${M.LM_EX.toFixed(0)}\ \text{cm}`)}</div>
      <p>把一面磨平（<i>R</i><sub>2</sub> → ∞），<i>f</i> 變成兩倍，為 ${M.PCX.toFixed(0)} cm。圖中，<i>R</i> 從 ${M.LM.hi} cm 掃到 ${M.LM.lo} cm 再回來；透鏡的曲率越大，焦點越近。</p>
      <p>係數 <i>n</i> − 1 其實是 <i>n</i><sub>lens</sub>/<i>n</i><sub>around</sub> − 1。把同一片透鏡放到水中，這個係數從 ${(M.LM.n - 1).toFixed(2)} 降到 ${(M.LM.n / M.N_WATER - 1).toFixed(3)}：它的焦距增加到 ${M.LM_WATER.toFixed(0)} cm。這就是為什麼依靠角膜從空氣到組織的那一級折射的眼睛，沒戴蛙鏡在水下只看到一片模糊。</p>
      <p>驗光師用<b>屈光度</b>而不用焦距：當 <i>f</i> 以公尺為單位時，<i>P</i> = 1/<i>f</i>，單位是屈光度（D）。${M.LM_EX.toFixed(0)} cm 的透鏡是 +${M.power(M.LM_EX).toFixed(0)} D。</p>
`,
    cam: { target: [ST.lensmaker + 3, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'lmFocus', look: {}, scene: 'lensmaker',
    fig: "由曲率求透鏡的焦距",
  },
  {
    kicker: '3.3', title: "會聚透鏡", sub: "薄透鏡公式",
    body: `
      <p class="lede">薄透鏡遵守與鏡面相同的方程式，只是實像現在成在另一側：</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_o} + \frac{1}{s_i} = \frac{1}{f}, \qquad M = -\frac{s_i}{s_o}`)}</div>
      <p>三條主光線可以定出像的位置：平行於光軸的，從遠側的焦點射出；通過近側焦點的，平行射出；通過中心的，直接前進（那裡兩個面是平行的，而且透鏡很薄）。對 <i>f</i> = +${CL.f} cm、物體在 ${g(CL.ex)} cm 外：</p>
      <div class="eq">${tex(worked(CL, CL.ex))}</div>
      ${cases(CL)}
      <p>在 2<i>f</i> 之外：實像、倒立、縮小，就像相機或眼睛。在 <i>f</i> 與 2<i>f</i> 之間：實像、倒立、放大，就像投影機。在 <i>f</i> 之內：虛像、正立、放大，也就是放大鏡。</p>
`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 56 }, lit: 'clRay1', look: {}, scene: 'conv',
    fig: "會聚透鏡",
  },
  {
    kicker: '3.4', title: "發散透鏡", sub: "中間較薄，永遠成虛像",
    body: `
      <p class="lede"><b>凹</b>透鏡中間較薄。依造鏡者公式，它的焦距為負：平行光線向外發散，就像從近側的焦點發出一樣。這裡 <i>f</i> = ${f(DL.f, 0)} cm。</p>
      <p>主光線：平行射入的，射出時就像從近側的 <i>F</i> 發出；朝向遠側 <i>F</i> 的，平行射出；通過中心的，直接前進。射出的光線永不相交；向回延伸（虛線）則在物體同側相交。對在 ${g(DL.ex)} cm 外的物體：</p>
      <div class="eq">${tex(worked(DL, DL.ex))}</div>
      ${cases(DL)}
      <p>對任何實物，像都是<b>虛像、正立且縮小</b>，位於透鏡與 <i>F</i> 之間。矯正近視的眼鏡是凹透鏡：這片透鏡是 ${f(M.power(DL.f), 0)} D（第 4 章）。</p>
`,
    cam: { target: [mid(ST.div, DL.x), 0, 0], az: 4, el: 7, dist: 54 }, lit: 'dlImage', look: {}, scene: 'div',
    fig: "發散透鏡",
  },
  {
    kicker: '3.5', title: "雙透鏡系統", sub: "第一片透鏡的像，是下一片透鏡的物",
    body: `
      <p class="lede">有兩片透鏡時，先求出第一片的像，再把它當成第二片的物。放大率相乘。</p>
      <p>圖中，透鏡 1（<i>f</i><sub>1</sub> = +${P.f1} cm）前方 ${P.so1} cm 處有一個物體，所以它的像在 ${f(PX.si1, 0)} cm，倒立，<i>M</i><sub>1</sub> = ${f(PX.m1, 0)}。透鏡 2（<i>f</i><sub>2</sub> = +${P.f2} cm）在透鏡 1 後 ${P.ex} cm 處，所以那個像在它前方 ${f(PX.so2, 0)} cm：</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_{i2}} = \frac{1}{${P.f2}} - \frac{1}{${f(PX.so2, 0)}} \;\Rightarrow\; s_{i2} = ${f(PX.si2, 0)}\ \text{cm}, \qquad M = M_1 M_2 = (${t(PX.m1, 0)})(${t(PX.m2, 0)}) = ${t(PX.m, 0)}`)}</div>
      <p>最終像是實像、正立，高度是物體的兩倍，距透鏡 1 ${f(PX.x2, 0)} cm。當透鏡 2 在 ${P.lo} 與 ${P.hi} cm 之間移動時，第一個像不動，最終像則滑動並改變大小。</p>
      <p>接觸在一起的薄透鏡，屈光力直接相加，<i>P</i> = <i>P</i><sub>1</sub> + <i>P</i><sub>2</sub>：+${M.power(M.TOUCH.f1).toFixed(0)} D 的透鏡貼上 ${f(M.power(M.TOUCH.f2), 0)} D 的透鏡，作用就像一片 +${M.power(M.TOUCH_F).toFixed(0)} D、<i>f</i> = ${M.TOUCH_F.toFixed(1)} cm 的透鏡。兩片相隔 <i>d</i> 時，這一對透鏡的焦距為</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2} - \frac{d}{f_1 f_2}`)}</div>
`,
    cam: { target: [ST.pair + 5, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'image2', look: {}, scene: 'pair',
    fig: "一前一後的兩片透鏡",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
const fx = (s, k, fn) => fn(M.T(s, k));
const imgFacts = (scene, O) => s => fx(s, scene, c => { const so = M.soOf(scene, c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(i)], ['M', M.magOf(O.f, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [["<i>s</i><sub>o</sub>", cm(so)], ['image', M.kindOf(O.f, so)]]; });
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ['P', `${f(M.power(O.f), 0)} D`]] },
    [`${p}Object`]: { text: `物體：光軸上一支高 ${O.h} cm 的紅色箭頭。它前後滑動，停在 ${O.stops.map(g).join(', ')} cm。`, facts: s => fx(s, scene, c => [["<i>s</i><sub>o</sub>", cm(M.soOf(scene, c))], ["<i>h</i><sub>o</sub>", cm(O.h)]]) },
    [`${p}Image`]: { text: "箭頭尖端的像,是從尖端發出的光線會合的地方(實像,實線),或反向追溯時看起來像是光線來源的地方(虛像,淡色)。", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
export const PLATES = {
  rod: { text: `一根折射率為 ${S.n2.toFixed(2)} 的玻璃棒，圓端的半徑為 ${S.R} cm，曲率中心在玻璃內。`, facts: () => [['n₂', S.n2.toFixed(2)], ['R', cm(S.R)], ['F′', cm(M.SURF_F2)]] },
  surfObject: { text: "光軸上、空氣中的一個點光源。它的光線向玻璃擴散。", facts: s => fx(s, 'surface', c => [["<i>s</i><sub>o</sub>", cm(M.surfSo(c))]]) },
  surfImage: { text: "像：折射光線在玻璃中相交的那一點。", facts: s => fx(s, 'surface', c => [["<i>s</i><sub>i</sub>", cm(M.surfImage(M.surfSo(c)))]]) },
  surfRays: { text: "來自光源的光線。每條光線在各自的法線處依司乃耳定律彎折，法線指向曲率中心；靠近光軸的光線都在像處相交。", facts: s => fx(s, 'surface', c => { const so = M.surfSo(c); return [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(M.surfImage(so))]]; }) },
  lmLens: { text: `一片對稱的雙凸透鏡，折射率 ${M.LM.n.toFixed(2)}。R 變小時，它的表面彎得更緊，透鏡也變得更厚。`, facts: s => fx(s, 'lensmaker', c => [["R₁ = −R₂", cm(M.lmR(c))]]) },
  lmFocus: { text: "焦點：平行於光軸的光線通過透鏡後相交的地方。", facts: s => fx(s, 'lensmaker', c => { const R = M.lmR(c), fl = M.lensmaker(M.LM.n, R, -R); return [['f', cm(fl)], ['P', `${M.power(fl).toFixed(1)} D`]]; }) },
  lmRays: { text: "平行於光軸的光線，各自在透鏡處向焦點彎折。", facts: s => fx(s, 'lensmaker', c => { const R = M.lmR(c); return [['f', cm(M.lensmaker(M.LM.n, R, -R))]]; }) },
  ...imagePlates('cl', 'conv', CL, `薄會聚透鏡,f = +${g(CL.f)} cm:兩側各有一個焦點,距離為 ${g(CL.f)} cm。`,
    ["平行於光軸射入，並通過遠側焦點射出（物體在 F 之內時，則像是從近側焦點發出）。", "通過近側的焦點(或來自它的方向),射出後平行於軸。", "通過透鏡中心，那裡兩個面是平行的，直接前進。"]),
  ...imagePlates('dl', 'div', DL, `薄發散透鏡,f = ${f(DL.f, 0)} cm。`,
    ["平行於軸射入,射出時彷彿來自近側的焦點。", "朝向遠側的焦點前進,射出後平行於軸。", "通過透鏡中心，直接前進。"]),
  lens1: { text: `透鏡 1，凸透鏡，f₁ = +${P.f1} cm。`, facts: () => [['f₁', cm(P.f1)], ["<i>s</i><sub>o1</sub>", cm(P.so1)], ["<i>s</i><sub>i1</sub>", cm(PX.si1)]] },
  lens2: { text: `透鏡 2，凸透鏡，f₂ = +${P.f2} cm。它在距透鏡 1 ${P.lo} 到 ${P.hi} cm 之間滑動。`, facts: s => fx(s, 'pair', c => { const d = M.pairD(c), r = M.pairImage(d); return [['d', cm(d)], ["<i>s</i><sub>o2</sub>", cm(r.so2)], ["<i>s</i><sub>i2</sub>", cm(r.si2)]]; }) },
  pairObject: { text: `物體，高 ${P.h} cm，在透鏡 1 前 ${P.so1} cm。`, facts: () => [['h', cm(P.h)]] },
  image1: { text: "透鏡 1 成的像：實像、倒立、大小相同。透鏡 2 把它當作自己的物。", facts: () => [['at', cm(PX.si1)], ['M₁', f(PX.m1, 2)]] },
  image2: { text: "最終像，由透鏡 2 對第一個像所成。經過兩次倒立，所以是正立的。", facts: s => fx(s, 'pair', c => { const r = M.pairImage(M.pairD(c)); return [["距透鏡 1", cm(r.x2)], ['M', f(r.m, 2)]]; }) },
  pairRays: { text: "從物體頂端出發的三條光線，穿過兩片透鏡。它們在第一個像處相交，再在最終像處相交。", facts: () => [] },
};
