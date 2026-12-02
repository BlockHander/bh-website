// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
const g = x => +x.toFixed(2) + '';                                                  // 22.5, 10, 6.67
const CV = M.CONCAVE, CX = M.CONVEX, CL = M.CONV, DL = M.DIV, S = M.SNELL;
const si = (O, so) => M.imageAt(O.f, so), mg = (O, so) => Math.abs(si(O, so) / so);
// where a board's middle sits, for the camera
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
// the cases as the object slides: s_o, s_i, |M| and what kind of image
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th>|<i>M</i>|</th><th>像</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so))}</td><td>${mg(O, so).toFixed(2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
// the worked mirror / lens equation for object distance so
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so))}\ \text{cm} \\ |M| &= \left|\frac{s_i}{s_o}\right| = \frac{${f(Math.abs(si(O, so)))}}{${g(so)}} = ${mg(O, so).toFixed(2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "第 17 章", title: "幾何光學", sub: "面鏡、折射與透鏡",
    body: `
      <p class="lede">從物體上每一點發出的光都沿直線向外散開。面鏡或透鏡會彎折這些光線,使每一點發出的光重新會聚,或看起來像是會聚:那個會合的地方就是像。</p>
      <p>圖中,一支紅色箭頭沿著會聚透鏡的軸滑動。從箭頭尖端發出的三條光線穿過透鏡,在另一側會合,藍色的像就倒立在那裡。把物體移到焦點以內,光線就不再會合;反向追溯,它們看起來像是從物體同一側的一個正立的像發出的。</p>
      <p>本章把光當作光線來處理:它如何反射、從一種材料進入另一種材料時如何彎折,以及面鏡與透鏡如何利用這兩者成像,並用光線圖與一條公式求出像。</p>`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 48 }, lit: 'clImage', look: {}, scene: 'conv',
    fig: "透鏡形成一個像",
  },
  {
    kicker: '17.1', title: "反射", sub: "入射角等於反射角",
    body: `
      <p class="lede">光從光源以波的形式向外傳播。<b>光線</b>是沿波傳播方向畫出的一條線,與波前垂直。雷射光束很接近單一光線。</p>
      <p>只要光遇到的開口與物體遠大於它的波長,光線就能把光描述得很好。光繞過邊緣或與自身重疊的地方(繞射與干涉)就不適用了;那些情況需要波的圖像。</p>
      <p>光從表面反射時,角度是從<b>法線</b>量起的,法線就是在光線射到之處垂直於表面的那條線。<b>反射定律</b>:</p>
      <div class="eq">${tex(String.raw`\theta_i = \theta_r`)}</div>
      <p>入射線、法線與反射線都在同一個平面內。與法線夾 ${f(M.REFL_EX, 0)}° 射入的光線,會在法線另一側與法線夾 ${f(M.REFL_EX, 0)}° 離開,所以光線在進出之間轉過了 ${f(180 - 2 * M.REFL_EX, 0)}°。</p>
      <p>平滑的表面,例如鏡子或靜止的水面,各處的法線都相同,所以平行光束離開時仍然平行:這是<b>鏡面反射</b>,能形成像。粗糙的表面,例如紙,每條光線下方的法線都不同。每條光線仍然遵守 θ<sub>i</sub> = θ<sub>r</sub>,但它們朝各個方向離開:這是<b>漫反射</b>,讓表面從任何地方都看得見,但不會形成像。</p>`,
    cam: { target: [ST.refl + 0.6, 1.8, 0], az: 0, el: 8, dist: 50 }, lit: 'reflNormal', look: {}, scene: 'refl',
    fig: "鏡面反射與漫反射",
  },
  {
    kicker: '17.2', title: "平面鏡成像", sub: "鏡後的距離與鏡前一樣遠",
    body: `
      <p class="lede">光線從物體的尖端朝各個方向射出。每一條射到平面鏡上的光線都以 θ<sub>i</sub> = θ<sub>r</sub> 反射,而反射後的光線向外散開。</p>
      <p>接住這些光線的眼睛會沿直線把它們追溯回去,它們全都像是從鏡後的同一點發出的。那一點就是<b>像</b>的尖端。實際上沒有光到達那裡,所以它是<b>虛</b>像:放一塊屏幕在那裡是接不到的。</p>
      <p>等角的幾何關係使像恰好位在鏡後與物體在鏡前一樣遠的地方,並且大小相同、正立:</p>
      <div class="eq">${tex(String.raw`s_i = -s_o, \qquad |M| = \left|\frac{h_i}{h_o}\right| = 1`)}</div>
      <p>負號是鏡後成像的符號規則:<b>虛</b>像的像距為負。位於平面鏡前 ${f(M.PLANE.ex, 0)} cm 的物體,其像在 <i>s</i><sub>i</sub> = ${f(-M.PLANE.ex, 0)} cm,也就是玻璃後方 ${f(M.PLANE.ex, 0)} cm。平面鏡是半徑無限大的球面鏡,所以它的焦距也是無限大,1/<i>f</i> = 0。</p>`,
    cam: { target: [mid(ST.plane, M.PLANE.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'plImage', look: {}, scene: 'plane',
    fig: "平面鏡",
  },
  {
    kicker: '17.3', title: "凹面鏡", sub: "會聚的面鏡,以及它的像在哪裡",
    body: `
      <p class="lede"><b>凹</b>面鏡像湯匙的內側一樣彎曲,是半徑為 <i>R</i> 的球面的一部分,球心 <i>C</i> 在鏡前。平行於軸射來的光線會反射通過同一點,即<b>焦點</b> <i>F</i>,它在 <i>C</i> 的一半處:</p>
      <div class="eq">${tex(String.raw`f \approx \frac{R}{2} = \frac{${g(M.R_MIRROR)}\ \text{cm}}{2} = ${g(CV.f)}\ \text{cm}`)}</div>
      <p>從物體尖端發出的三條<b>主要光線</b>可以定出像的位置:一條平行於軸,反射後通過 <i>F</i>;一條通過 <i>F</i>,反射後平行於軸;一條射向鏡的中心,在軸的另一側以相同的角度反射。它們的交點就是像。兩條就夠了;第三條用來檢查。</p>
      <p><b>面鏡公式</b>用算術得到相同的答案:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\frac{1}{s_i} + \frac{1}{s_o} = \frac{1}{f} \\ |M| = \left|\frac{h_i}{h_o}\right| = \left|\frac{s_i}{s_o}\right|\end{gathered}`)}</div>
      <p>凹面鏡的 <i>f</i> > 0。正的 <i>s</i><sub>i</sub> 表示在鏡前的<b>實</b>像,光真的在那裡會合,像是倒立的;負的 <i>s</i><sub>i</sub> 表示在鏡後的虛像,正立。<b>例題:</b>物體距離 ${g(CV.ex)} cm:</p>
      <div class="eq">${tex(worked(CV, CV.ex))}</div>
      ${cases(CV)}
      <p>物體很遠時,像很小,靠近 <i>F</i>。在 <i>C</i> 處,像與物體一樣大。在 <i>C</i> 與 <i>F</i> 之間,像放大而且很遠;在 <i>F</i> 處,光線平行射出,沒有像。在 <i>F</i> 以內,像是虛的、正立、放大的:這就是刮鬍鏡。</p>`,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvImage', look: {}, scene: 'concave',
    fig: "凹面鏡",
  },
  {
    kicker: '17.4', title: "凸面鏡", sub: "發散的面鏡:像總是縮小而正立",
    body: `
      <p class="lede"><b>凸</b>面鏡朝向物體鼓起,像湯匙的背面。它的球心與焦點在鏡後,所以焦距為負:這裡 <i>f</i> = ${f(CX.f, 0)} cm。</p>
      <p>平行光線反射後向外散開,彷彿從鏡後的 <i>F</i> 發出。主要光線也照這個方式作圖,只需做這項改變:平行於軸的光線離開時彷彿從 <i>F</i> 發出;朝向 <i>F</i> 的光線離開時平行於軸;射向球心的光線以相同的角度離開。反射後的光線永遠不會相交。反向追溯(虛線),它們在鏡後相交。</p>
      <p><b>例題:</b>物體位於鏡前 ${g(CX.ex)} cm:</p>
      <div class="eq">${tex(worked(CX, CX.ex))}</div>
      ${cases(CX)}
      <p>不論物體在哪裡,像都是<b>虛的、正立、縮小的</b>,位在鏡與 <i>F</i> 之間。這就是汽車與商店使用凸面鏡的原因:它們在小小的畫面裡呈現寬廣的視野。</p>
      <p>平面鏡介於這兩種之間:當 <i>R</i> 無限增大時,<i>f</i> 也無限增大,面鏡公式給出 <i>s</i><sub>i</sub> = −<i>s</i><sub>o</sub>。</p>`,
    cam: { target: [mid(ST.convex, CX.x), 0, 0], az: -4, el: 7, dist: 46 }, lit: 'cxImage', look: {}, scene: 'convex',
    fig: "凸面鏡",
  },
  {
    kicker: '17.5', title: "折射", sub: "n = c/v 與斯涅爾定律",
    body: `
      <p class="lede">光在材料中比在真空中慢。<b>折射率</b>比較這兩個速率:</p>
      <div class="eq">${tex(String.raw`n = \frac{c}{v}`)}</div>
      <p>其中 <i>c</i> = ${(M.C_LIGHT / 1e8).toFixed(2)} × 10<sup>8</sup> m/s。空氣的 <i>n</i> ≈ ${M.N_AIR.toFixed(2)},水為 ${M.N_WATER.toFixed(2)},玻璃約為 ${M.N_GLASS.toFixed(2)}。在這種玻璃中,光的速率是 ${(M.C_LIGHT / 1e8).toFixed(2)} × 10<sup>8</sup> / ${M.N_GLASS.toFixed(2)} = ${(M.V_GLASS / 1e8).toFixed(2)} × 10<sup>8</sup> m/s。圖中,光珠以穩定的速率到達,但在玻璃中速度較慢,所以擠在一起。</p>
      <p>光線以某個角度進入新的材料時會改變方向:這就是<b>折射</b>。從法線量起的角度遵守<b>斯涅爾定律</b>:</p>
      <div class="eq">${tex(String.raw`n_1 \sin\theta_1 = n_2 \sin\theta_2`)}</div>
      <p>進入 <i>n</i> 較高(較慢)的材料時,光線<b>朝向</b>法線彎折;進入 <i>n</i> 較低的材料時,則<b>遠離</b>法線。沿著法線的光線直線穿過。在每個界面上也有部分光反射。</p>
      <p><b>例題:</b>空氣中的光以 ${f(S.ex, 0)}° 射到玻璃上:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sin\theta_2 &= \frac{n_1\sin\theta_1}{n_2} = \frac{(${S.n1.toFixed(2)})\sin ${f(S.ex, 0)}^\circ}{${S.n2.toFixed(2)}} = ${(M.sind(S.ex) / S.n2).toFixed(3)} \\ \theta_2 &= ${M.SNELL_EX2.toFixed(1)}^\circ\end{aligned}`)}</div>`,
    cam: { target: [ST.snell, -0.2, 0], az: 4, el: 8, dist: 38 }, lit: 'snOut', look: {}, scene: 'snell',
    fig: "空氣進入玻璃",
  },
  {
    kicker: '17.6', title: "全內反射", sub: "超過臨界角,沒有光能出去",
    body: `
      <p class="lede">現在讓光走相反的方向,從玻璃(<i>n</i><sub>1</sub> = ${M.N_GLASS.toFixed(2)})射向空氣(<i>n</i><sub>2</sub> = ${M.N_AIR.toFixed(2)})。它會遠離法線彎折,所以折射線總是比玻璃內的光線離法線更遠。</p>
      <p>隨著 θ<sub>1</sub> 增大,θ<sub>2</sub> 達到 90°:折射線貼著表面前進。那個 θ<sub>1</sub> 就是<b>臨界角</b>。在斯涅爾定律中令 θ<sub>2</sub> = 90°:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_1 \sin\theta_c &= n_2 \sin 90^\circ \\ \sin\theta_c &= \frac{n_2}{n_1} = \frac{${M.N_AIR.toFixed(2)}}{${M.N_GLASS.toFixed(2)}} \\ \theta_c &= ${M.CRIT.toFixed(1)}^\circ\end{aligned}`)}</div>
      <p>超過臨界角後,斯涅爾定律無解(sin θ<sub>2</sub> 會大於 1)。沒有光離開:全部的光都反射回玻璃中。這就是<b>全內反射</b>。圖中,反射線在 ${M.CRIT.toFixed(1)}° 以下很微弱,超過之後就帶走了所有的光。</p>
      <p>只有光射向折射率<b>較低</b>的材料時才會發生:從空氣進入玻璃時,sin θ<sub>2</sub> 永遠小於 1。水進入空氣時,θ<sub>c</sub> = ${M.CRIT_WATER.toFixed(1)}°。光纖利用全內反射把光困住,讓它在玻璃中一路彈跳傳送數公里。</p>`,
    cam: { target: [ST.tir, 0, 0], az: -4, el: 8, dist: 36 }, lit: 'tirBack', look: {}, scene: 'tir',
    fig: "玻璃進入空氣,超過臨界角",
  },
  {
    kicker: '17.7', title: "會聚透鏡", sub: "薄透鏡:實像與放大鏡",
    body: `
      <p class="lede">透鏡使光折射兩次,進入時一次,離開時一次。<b>會聚</b>透鏡中間較厚:平行於軸射入的光線被彎折,在另一側的焦點 <i>F</i> 會合。透鏡兩側各有一個焦點,與透鏡中心的距離都是 <i>f</i>。對<b>薄</b>透鏡而言,兩次彎折都畫在透鏡的中心線上。</p>
      <p>三條主要光線:平行於軸的,從遠側的 <i>F</i> 射出;通過近側 <i>F</i> 的,射出後平行於軸;通過中心的,直線前進。<b>薄透鏡公式</b>就是面鏡公式:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_i} + \frac{1}{s_o} = \frac{1}{f}, \qquad |M| = \left|\frac{s_i}{s_o}\right|`)}</div>
      <p>會聚透鏡的 <i>f</i> > 0。正的 <i>s</i><sub>i</sub> 表示在另一側的實像,倒立;負的則是虛像,正立,在物體的同一側。<b>例題:</b><i>f</i> = ${g(CL.f)} cm,物體在 ${g(CL.ex)} cm 處:</p>
      <div class="eq">${tex(worked(CL, CL.ex))}</div>
      ${cases(CL)}
      <p>投影機與相機利用實像。當物體在 <i>F</i> 以內(${g(CL.ex2)} cm)時,<i>s</i><sub>i</sub> = ${f(si(CL, CL.ex2))} cm:透鏡成了放大鏡,呈現一個高度為 ${mg(CL, CL.ex2).toFixed(0)} 倍的正立像。</p>`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: -4, el: 7, dist: 51 }, lit: 'clRay2', look: {}, scene: 'conv',
    fig: "會聚透鏡",
  },
  {
    kicker: '17.8', title: "發散透鏡", sub: "中間較薄:永遠是虛像",
    body: `
      <p class="lede"><b>發散</b>透鏡中間較薄。平行於軸射入的光線向外散開,彷彿從近側的焦點發出,所以它的焦距為負:這裡 <i>f</i> = ${f(DL.f, 0)} cm。</p>
      <p>主要光線:平行於軸的,射出時彷彿從近側的 <i>F</i> 發出;朝向遠側 <i>F</i> 的,射出後平行;通過中心的,直線前進。射出的光線永遠不會相交,但反向追溯(虛線)它們會在物體的同一側相交。</p>
      <p><b>例題:</b>物體距離透鏡 ${g(DL.ex)} cm:</p>
      <div class="eq">${tex(worked(DL, DL.ex))}</div>
      ${cases(DL)}
      <p>和凸面鏡一樣,單獨一片發散透鏡永遠形成<b>虛的、正立、縮小的</b>像,位在透鏡與 <i>F</i> 之間。近視用的鏡片就是發散透鏡。</p>
      <p>同一條公式和同樣的符號規則適用於這四種:凹面鏡與會聚透鏡的 <i>f</i> > 0;凸面鏡與發散透鏡的 <i>f</i> < 0;而虛像的 <i>s</i><sub>i</sub> 一定小於 0。</p>`,
    cam: { target: [mid(ST.div, DL.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'dlImage', look: {}, scene: 'div',
    fig: "發散透鏡",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
const imgFacts = (scene, O) => s => { const so = M.soOf(scene, s.c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [['s_o', cm(so)], ['s_i', cm(i)], ['|M|', mg(O, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [['s_o', cm(so)], ['image', M.kindOf(O.f, so)]]; };
const objFacts = (scene, O) => s => [['s_o', cm(M.soOf(scene, s.c))], ['h_o', cm(O.h)]];
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ...(scene === 'concave' || scene === 'convex' ? [['R', cm(M.R_MIRROR)]] : [])] },
    [`${p}Object`]: { text: `物體:一支高 ${O.h} cm、立在軸上的紅色箭頭。它前後滑動,停在 ${O.stops.map(g).join(', ')} cm 處。`, facts: objFacts(scene, O) },
    [`${p}Image`]: { text: "箭頭尖端的像,是從尖端發出的光線會合的地方(實像,實線),或反向追溯時看起來像是光線來源的地方(虛像,淡色)。", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
const deg = x => `${x.toFixed(1)}°`;
export const PLATES = {
  smooth: { text: "平滑拋光的表面:它的法線各處指向相同,所以平行光束反射後仍是平行光束。這是鏡面反射,能形成像。", facts: s => [['θ_i', deg(M.reflTheta(s.c))], ['θ_r', deg(M.reflTheta(s.c))]] },
  rough: { text: "粗糙的表面,畫成傾斜的小面。每條光線在自己那個小面的法線處遵守 θ_i = θ_r,所以平行光束被散開。這是漫反射。", facts: () => [] },
  specRays: { text: "鏡面上的四條平行光線。它們都以相同的角度射到表面,又以相同的角度離開,仍然平行。", facts: s => [["θ_i = θ_r", deg(M.reflTheta(s.c))]] },
  diffRays: { text: "同樣的四條平行光線射在粗糙表面上。每條光線都遵守反射定律;只有法線不同。", facts: () => [] },
  reflNormal: { text: "法線:在光線射到之處垂直於表面。入射角(紅色)與反射角(藍色)都是從法線量起,而不是從表面量起。", facts: s => [['θ_i', deg(M.reflTheta(s.c))], ['θ_r', deg(M.reflTheta(s.c))]] },
  plMirror: { text: "平面鏡。它的焦距為無限大(1/f = 0),所以面鏡公式給出 s_i = −s_o。", facts: () => [['f', '∞']] },
  plObject: { text: `物體:一支高 ${M.PLANE.h} cm 的紅色箭頭,在距鏡 ${M.PLANE.lo} 與 ${M.PLANE.hi} cm 之間滑動。`, facts: s => [['s_o', cm(M.planeSo(s.c))]] },
  plImage: { text: "像:虛的(沒有光到達那裡)、正立、大小相同,位在鏡後,距離與物體在鏡前一樣遠。", facts: s => [['s_i', cm(-M.planeSo(s.c))], ['|M|', '1.00']] },
  plRays: { text: "從箭頭尖端發出的三條光線。每一條都以 θ_r = θ_i 反射,並向外散開。反向追溯(虛線),三條都在像的尖端相交。", facts: s => [['s_o', cm(M.planeSo(s.c))]] },
  ...imagePlates('cv', 'concave', CV, `凹面鏡,是半徑 ${g(M.R_MIRROR)} cm 的球面的一部分。平行於軸的光線反射後通過 F,在鏡前 ${g(CV.f)} cm。`,
    ["平行於軸射入,反射後通過 F(若物體在 F 以內,則向外散開,彷彿從鏡後一點發出)。", "通過 F(若物體在 F 以內,則來自 F 的方向),反射後平行於軸。", "射到頂點,也就是鏡的中心,那裡的法線就是軸,所以在軸的另一側以相同的角度反射。"]),
  ...imagePlates('cx', 'convex', CX, `凸面鏡,半徑 ${g(M.R_MIRROR)} cm,焦點在鏡後 ${g(-CX.f)} cm:f = ${f(CX.f, 0)} cm。`,
    ["平行於軸射入,反射後彷彿來自鏡後的 F。", "朝向鏡後的 F 前進,反射後平行於軸。", "射到頂點,在軸的另一側以相同的角度反射。"]),
  ...imagePlates('cl', 'conv', CL, `薄會聚透鏡,f = +${g(CL.f)} cm:兩側各有一個焦點,距離為 ${g(CL.f)} cm。`,
    ["平行於軸射入,通過遠側的焦點射出(若物體在 F 以內,則彷彿從該焦點發出)。", "通過近側的焦點(或來自它的方向),射出後平行於軸。", "通過透鏡的中心,那裡的兩個表面是平行的,所以直線前進。"]),
  ...imagePlates('dl', 'div', DL, `薄發散透鏡,f = ${f(DL.f, 0)} cm。`,
    ["平行於軸射入,射出時彷彿來自近側的焦點。", "朝向遠側的焦點前進,射出後平行於軸。", "通過透鏡的中心,直線前進。"]),
  glass: { text: `玻璃,n = ${M.N_GLASS.toFixed(2)}:光在其中的速率為 c/n = ${(M.V_GLASS / 1e8).toFixed(2)} × 10⁸ m/s。光珠仍以相同的速率不斷到達,所以在速度較慢的地方會擠得更近。`, facts: () => [['n', M.N_GLASS.toFixed(2)], ['v', `${(M.V_GLASS / 1e8).toFixed(2)} × 10⁸ m/s`]] },
  snNormal: { text: "光線穿過處的法線。兩個角度都是從它量起。", facts: s => { const a = M.snellTheta(s.c); return [['θ₁', deg(a)], ['θ₂', deg(M.snellOut(S.n1, S.n2, a))]]; } },
  snIn: { text: "空氣中的光線,以與法線夾 θ₁ 的角度射到玻璃上。", facts: s => { const a = M.snellTheta(s.c); return [['θ₁', deg(a)], ["n₁ sin θ₁", (S.n1 * M.sind(a)).toFixed(3)]]; } },
  snOut: { text: "玻璃中的折射線。它朝向法線彎折,因為玻璃的折射率較高,而且 n₂ sin θ₂ 等於 n₁ sin θ₁。", facts: s => { const a = M.snellTheta(s.c), b = M.snellOut(S.n1, S.n2, a); return [['θ₂', deg(b)], ["n₂ sin θ₂", (S.n2 * M.sind(b)).toFixed(3)]]; } },
  snBack: { text: "一部分的光從表面反射,反射角與入射角相同。", facts: s => [['θ_r', deg(M.snellTheta(s.c))]] },
  block: { text: "一塊半圓柱形的玻璃。對準平面中心的光沿著半徑從曲面一側進入,也就是沿著那裡的法線,所以進入時不會彎折。", facts: () => [['n', M.N_GLASS.toFixed(2)]] },
  tirNormal: { text: "平面的法線,位在光線到達它之處。", facts: s => [['θ₁', deg(M.tirTheta(s.c))]] },
  critical: { text: "臨界角:折射線恰好以 90° 沿表面射出時的入射角。", facts: () => [["sin θc = n₂/n₁", (M.N_AIR / M.N_GLASS).toFixed(3)], ['θc', deg(M.CRIT)]] },
  tirIn: { text: "玻璃內的光線,朝向平面前進。", facts: s => [['θ₁', deg(M.tirTheta(s.c))], ['θc', deg(M.CRIT)]] },
  tirOut: { text: "逃進空氣中的光線,遠離法線彎折。當 θ₁ 接近臨界角時它變得更微弱,超過後就消失了。", facts: s => { const b = M.snellOut(M.N_GLASS, M.N_AIR, M.tirTheta(s.c)); return [['θ₂', Number.isFinite(b) ? deg(b) : 'none']]; } },
  tirBack: { text: "反射線。低於臨界角時它只帶有一部分的光;超過之後,則帶有全部的光:全內反射。", facts: s => [['θ₁', deg(M.tirTheta(s.c))], ['now', M.tirTheta(s.c) >= M.CRIT ? "全部反射" : "部分反射"]] },
};
