// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const CV = M.CONCAVE, CX = M.CONVEX;
const si = (O, so) => M.imageAt(O.f, so);
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th><i>M</i></th><th>像</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so), 2)}</td><td>${f(M.magOf(O.f, so), 2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so), 2)}\ \text{cm} \\ M &= -\frac{s_i}{s_o} = ${t(M.magOf(O.f, so), 2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "第2章", title: "鏡面與反射", sub: "平面鏡、球面鏡與角隅鏡",
    body: `
      <p class="lede">鏡子依反射定律 θ<sub>i</sub> = θ<sub>r</sub> 把每條光線送回去。把鏡面彎曲，物體上同一點發出的光線就可以在另一點再次相會：那就是像。</p>
      <p>圖中，一支紅色箭頭沿凹面鏡的光軸滑動。從箭頭尖端出發的三條光線反射後，在藍色像的尖端相交；物體經過焦點時，像會變大、變小、翻成正立，並移到鏡子後方。</p>
      <p>本章從平面鏡開始，再找出曲面鏡在哪裡聚焦、這條規則在哪裡失效，推導適用於每種情形的鏡面方程式，最後談把光直接送回來處的鏡子。</p>
`,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvImage', look: {}, scene: 'concave',
    fig: "凹面鏡成像",
  },
  {
    kicker: '2.1', title: "平面鏡", sub: "鏡子需要多高",
    body: `
      <p class="lede">物體每一點發出的光線在平面鏡上反射後散開。向回延伸，它們在鏡後相交於一點，距離與物體在鏡前的距離相同：這是<b>虛像</b>，正立且大小相同。</p>
      <div class="eq">${tex(String.raw`s_i = -s_o, \qquad M = 1`)}</div>
      <p>像是前後反轉，而不是左右反轉：指向鏡子的手，其像是指回鏡子外面。這就是為什麼文字在鏡中讀起來是反的。</p>
      <p><b>要看到自己的全身，需要多高的鏡子？</b>圖中，一個身高 ${M.PERSON.h} cm、眼睛在 ${M.PERSON.eye} cm 高的人，站在牆上的鏡子前。從頭頂來的光線在兩個高度的正中間，也就是 ${M.TOP_HIT} cm 處反射後到達眼睛；從腳來的光線在地板與眼睛正中間，也就是 ${M.FOOT_HIT} cm 處反射。鏡子只需要兩者之間的那一段：</p>
      <div class="eq">${tex(String.raw`${M.TOP_HIT} - ${M.FOOT_HIT} = ${M.MIRROR_NEED}\ \text{cm} = \tfrac{1}{2}\,(${M.PERSON.h}\ \text{cm})`)}</div>
      <p>是你身高的一半，而且與距離無關：這個人從 ${M.PL.lo} 走到 ${M.PL.hi} cm 外時，兩個反射點的位置都不變。</p>
      <p>θ<sub>i</sub> = θ<sub>r</sub> 還帶來兩個事實。把鏡子轉過角度 φ，反射光線會轉過 2φ，雷射掃描器與老式檢流計就是用這個方法放大微小的轉動。而夾角為 α 的兩面鏡子，在 360°/α − 1 為整數時會形成那麼多個像：90° 時 ${M.imagesOf(90)} 個，60° 時 ${M.imagesOf(60)} 個。</p>
`,
    cam: { target: [ST.plane, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'need', look: {}, scene: 'plane',
    fig: "只有你一半高的鏡子",
  },
  {
    kicker: '2.2', title: "球面鏡與近軸近似", sub: "平行光線幾乎會相交之處",
    body: `
      <p class="lede">半徑為 <i>R</i> 的凹球面鏡，其曲率中心 <i>C</i> 在它前方距離 <i>R</i> 處。鏡面上每一條法線都通過 <i>C</i>，所以反射定律可以在鏡上任何一處應用。</p>
      <p>在高度 <i>h</i> 平行於光軸的光線，射到鏡面上法線與光軸夾角為 θ 的地方，sin θ = <i>h</i>/<i>R</i>。它在法線另一側以 θ 反射，並在離 <i>C</i> 距離 <i>R</i>/(2 cos θ) 處越過光軸，所以從鏡面量起，</p>
      <div class="eq">${tex(String.raw`x = R - \frac{R}{2\cos\theta}`)}</div>
      <p>對靠近光軸的光線（<b>近軸</b>光線），cos θ ≈ 1，它們全都在<b>焦點</b> <i>F</i> 處相交：</p>
      <div class="eq">${tex(String.raw`f = \frac{R}{2} = \frac{${M.R}\ \text{cm}}{2} = ${M.F}\ \text{cm}`)}</div>
      <p>離光軸更遠的光線，在 <i>F</i> 之前就相交了。在這面 ${M.R} cm 的鏡子上，<i>h</i> = ${M.CA.ex} cm 的光線在 ${M.crossAt(M.CA.ex).toFixed(2)} cm 處相交，離鏡子近了 ${M.LSA(M.CA.ex).toFixed(2)} cm。這種模糊稱為<b>球面像差</b>；相交光線所描出的明亮包絡是<b>焦散線</b>，也就是咖啡杯底那一道光的曲線。圖中，開口從 ${M.CA.lo} 擴大到 ${M.CA.hi} cm，邊緣光線（紅）滑離 <i>F</i>。</p>
      <p><b>拋物面</b>鏡在高度 <i>h</i> 處的深度是 <i>h</i>²/(4<i>f</i>)，它把每一條平行於軸的光線都送過同一點。在光軸附近，拋物線與半徑 2<i>f</i> 的球面吻合，這就是為什麼下面的近軸規則對兩者都成立。大型望遠鏡的鏡面是拋物面（或更複雜的形狀）；汽車大燈用同樣的形狀反過來用，燈泡放在 <i>F</i>。</p>
`,
    cam: { target: [ST.caustic - 4.4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'edge', look: {}, scene: 'caustic',
    fig: "球面像差",
  },
  {
    kicker: '2.3', title: "凹面鏡與鏡面方程式", sub: "一條方程式涵蓋每種情形",
    body: `
      <p class="lede">從物體尖端出發的三條<b>主光線</b>可以定出它的像：一條平行於光軸，反射後通過 <i>F</i>；一條通過 <i>F</i>，反射後平行；一條射向頂點，對光軸對稱地反射。</p>
      <p>圖中的相似三角形，對近軸光線給出<b>鏡面方程式</b>與<b>放大率</b>：</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_o} + \frac{1}{s_i} = \frac{1}{f} = \frac{2}{R}, \qquad M = \frac{h_i}{h_o} = -\frac{s_i}{s_o}`)}</div>
      <p>符號：<i>s</i><sub>i</sub> > 0 表示在鏡前的實像，<i>s</i><sub>i</sub> < 0 表示在鏡後的虛像；<i>M</i> < 0 表示倒立。取 <i>f</i> = +${M.F} cm、物體在 ${g(CV.ex)} cm：</p>
      <div class="eq">${tex(worked(CV, CV.ex))}</div>
      ${cases(CV)}
      <p>在 <i>C</i> 之外，像是實像、倒立、縮小；在 <i>C</i> 時大小相同；在 <i>C</i> 與 <i>F</i> 之間，像被放大；在 <i>F</i> 時光線平行射出，不成像；在 <i>F</i> 之內，像是虛像、正立、放大。最後這種情形就是刮鬍鏡或化妝鏡。</p>
`,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvRay1', look: {}, scene: 'concave',
    fig: "凹面鏡",
  },
  {
    kicker: '2.4', title: "凸面鏡", sub: "視野較廣，像較小",
    body: `
      <p class="lede"><b>凸</b>面鏡向物體那一側隆起。平行光線反射後，就像從它後方的焦點發出一樣，所以它的焦距為負：這裡 <i>f</i> = −<i>R</i>/2 = ${f(CX.f, 0)} cm。</p>
      <p>同樣的鏡面方程式仍然成立。對在 ${g(CX.ex)} cm 外的物體：</p>
      <div class="eq">${tex(worked(CX, CX.ex))}</div>
      ${cases(CX)}
      <p>對任何實物，1/<i>s</i><sub>i</sub> = 1/<i>f</i> − 1/<i>s</i><sub>o</sub> 都是負的，所以凸面鏡總是在鏡面與 <i>F</i> 之間形成<b>虛像、正立、縮小</b>的像。換來的是寬廣的視野：商店的防盜鏡和汽車的右側後視鏡就是這樣。</p>
      <p>典型的後視鏡 <i>R</i> ≈ ${g(M.CAR.R / 100)} m，所以 <i>f</i> = ${f(M.CAR_F / 100, 1)} m。後方 ${g(M.CAR.so / 100)} m 的車，像在 <i>s</i><sub>i</sub> = ${f(M.CAR_SI / 100, 2)} m，<i>M</i> = ${M.CAR_M.toFixed(4)}：像的大小是車的 1/${(1 / M.CAR_M).toFixed(0)}，比平面鏡顯示的更小。大腦用大小來判斷距離，所以會把車判斷得比實際更遠；因此玻璃上刻著警語：鏡中物體比實際看起來更近。</p>
`,
    cam: { target: [mid(ST.convex, CX.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cxImage', look: {}, scene: 'convex',
    fig: "凸面鏡",
  },
  {
    kicker: '2.5', title: "角隅鏡與回向反射器", sub: "把光直接送回去",
    body: `
      <p class="lede">每次反射都會反轉光線沿著鏡面法線方向的分量。依序在夾角為 α 的兩面鏡子上反射兩次，不論光線從哪個方向來，都會轉過一個固定的角度：</p>
      <div class="eq">${tex(String.raw`\delta = 360^\circ - 2\alpha`)}</div>
      <p>圖中，兩面鏡子之間的夾角從 ${M.CO.lo}° 掃到 ${M.CO.hi}°，射出的藍色光線擺動的幅度是它的兩倍。在 α = 90° 時，偏轉是 ${M.deviationOf(90)}°：只要光線打到兩面鏡子，不論它的角度如何，射出時都剛好與來時的方向反平行。</p>
      <p>三面互相垂直的鏡子，也就是<b>角隅立方體</b>，在三維中做同樣的事：每次反射反轉方向的一個分量，所以 (<i>x</i>, <i>y</i>, <i>z</i>) 變成 (−<i>x</i>, −<i>y</i>, −<i>z</i>)。自行車的反光片與路標使用由許多小角隅立方體組成的陣列，而阿波羅 11、14 與 15 號留在月球上的角隅立方體陣列，至今仍會把從地球發射的雷射脈衝反射回來。測量來回的時間，可以把地月距離量到毫米以內的精度，並顯示月球每年約退離 3.8 cm。</p>
`,
    cam: { target: [ST.corner + 2.2, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'cornerRay', look: {}, scene: 'corner',
    fig: "夾一個角度的兩面鏡子",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`, deg = x => `${x.toFixed(1)}°`;
const fx = (s, k, fn) => fn(M.T(s, k));
const imgFacts = (scene, O) => s => fx(s, scene, c => { const so = M.soOf(scene, c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(i)], ['M', M.magOf(O.f, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [["<i>s</i><sub>o</sub>", cm(so)], ['image', M.kindOf(O.f, so)]]; });
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ['R', cm(M.R)]] },
    [`${p}Object`]: { text: `物體：光軸上一支高 ${O.h} cm 的紅色箭頭。它前後滑動，停在 ${O.stops.map(g).join(', ')} cm。`, facts: s => fx(s, scene, c => [["<i>s</i><sub>o</sub>", cm(M.soOf(scene, c))], ["<i>h</i><sub>o</sub>", cm(O.h)]]) },
    [`${p}Image`]: { text: "箭頭尖端的像,是從尖端發出的光線會合的地方(實像,實線),或反向追溯時看起來像是光線來源的地方(虛像,淡色)。", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
export const PLATES = {
  wall: { text: "鏡子所掛的牆。只有兩個反射點之間的部分需要是鏡子。", facts: () => [] },
  need: { text: `你需要的鏡子：從 ${M.FOOT_HIT} cm（眼睛高度的一半）到 ${M.TOP_HIT} cm（眼睛與頭頂正中間）。它是你身高的一半，而且與你站得多遠無關。`, facts: () => [["下緣", `${M.FOOT_HIT} cm`], ["上緣", `${M.TOP_HIT} cm`], ['length', `${M.MIRROR_NEED} cm`]] },
  person: { text: `一個身高 ${M.PERSON.h} cm、眼睛在 ${M.PERSON.eye} cm 高的人，朝鏡子走近又走遠。`, facts: s => fx(s, 'plane', c => [['distance', cm(M.planeD(c))]]) },
  mirrorImage: { text: "像：虛像、正立、大小相同，在鏡後的距離與人在鏡前的距離相同。", facts: s => fx(s, 'plane', c => [["<i>s</i><sub>i</sub>", cm(-M.planeD(c))], ['M', '1']]) },
  sightRays: { text: "從頭頂與從腳到達眼睛的光線。每條在眼睛到像上那一點的連線穿過鏡面之處反射。", facts: () => [["頭頂光線反射於", `${M.TOP_HIT} cm`], ["腳的光線反射於", `${M.FOOT_HIT} cm`]] },
  sphere: { text: `一面凹球面鏡，半徑 ${M.R} cm。它所有的法線都通過它的曲率中心 C。`, facts: () => [['R', cm(M.R)], ["f = R/2", cm(M.F)]] },
  focus: { text: "近軸焦點 F，位於鏡面與 C 的正中間，以及 C 本身。靠近光軸的光線在 F 處越過光軸。", facts: () => [['F', `離鏡面 ${M.F} cm`], ['C', `${M.R} cm`]] },
  parallel: { text: "平行於光軸射入的光線，高度分布在鏡的整個開口上。每一條都對自己的法線遵守 θ_i = θ_r。", facts: s => fx(s, 'caustic', c => [['half-opening', cm(M.capOf(c))]]) },
  edge: { text: "邊緣光線，離光軸最遠。它們在 F 之前越過光軸：這就是球面像差。", facts: s => fx(s, 'caustic', c => { const h = M.capOf(c); return [['height', cm(h)], ["交叉於", `${M.crossAt(h).toFixed(2)} cm`], ["在 F 之前", `${M.LSA(h).toFixed(2)} cm`]]; }) },
  ...imagePlates('cv', 'concave', CV, `一面凹面鏡，半徑 ${M.R} cm。平行於光軸的近軸光線反射後通過 F，在前方 ${M.F} cm。`,
    ["平行於軸射入,反射後通過 F(若物體在 F 以內,則向外散開,彷彿從鏡後一點發出)。", "通過 F(若物體在 F 以內,則來自 F 的方向),反射後平行於軸。", "射向頂點，那裡法線就是光軸，所以它在另一側以相同的角度反射。"]),
  ...imagePlates('cx', 'convex', CX, `凸面鏡,半徑 ${M.R} cm,焦點在鏡後 ${M.F} cm:f = ${f(CX.f, 0)} cm。`,
    ["平行於軸射入,反射後彷彿來自鏡後的 F。", "朝向鏡後的 F 前進,反射後平行於軸。", "射到頂點,在軸的另一側以相同的角度反射。"]),
  mirrorA: { text: "鏡 A，沿著板子的底部。光線先射到它。", facts: () => [] },
  mirrorB: { text: "鏡 B，在頂點與 A 鉸接。兩者之間的夾角來回掃動。", facts: s => fx(s, 'corner', c => [['α', deg(M.cornerAngle(c))]]) },
  cornerRay: { text: "光線：射入（紅）、離開 A、離開 B，再射出（藍）。不論起始方向如何，兩次反射都使它轉過 360° − 2α。", facts: s => fx(s, 'corner', c => { const a = M.cornerAngle(c); return [['α', deg(a)], ['reflections', `${M.cornerPath(a).hits}`], ["轉過", deg(M.turned(a))]]; }) },
  cornerAngle: { text: "兩面鏡子之間的夾角 α。在 90° 時，光線直接原路返回。", facts: s => fx(s, 'corner', c => [['α', deg(M.cornerAngle(c))], ["360° − 2α", deg(M.deviationOf(M.cornerAngle(c)))]]) },
};
