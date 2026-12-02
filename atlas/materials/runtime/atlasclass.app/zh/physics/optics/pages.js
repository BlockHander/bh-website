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
    kicker: "第 17 章", title: "几何光学", sub: "镜、折射与透镜",
    body: `
      <p class="lede">物体上每一点发出的光沿直线向外扩散。镜或透镜使这些直线弯折,让每一点发出的光重新会聚在一起,或者看起来会聚在一起:这个会聚的地方就是像。</p>
      <p>图中,一个红色箭头沿会聚透镜的轴滑动。它尖端发出的三条光线穿过透镜,在远侧相交,蓝色的像倒立在那里。把物体移进焦点以内,光线就不再相交;反向延长,它们好像来自物体同一侧的一个正立的像。</p>
      <p>本章把光看作光线:它如何反射,从一种材料进入另一种材料时如何弯折,以及镜和透镜如何利用这两者成像,成像的位置可以用光线图和一个公式求出。</p>`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 48 }, lit: 'clImage', look: {}, scene: 'conv',
    fig: "透镜成像",
  },
  {
    kicker: '17.1', title: "反射", sub: "入射角等于反射角",
    body: `
      <p class="lede">光作为波从光源向外传播。<b>光线</b>是沿波的传播方向画出的线,垂直于波前。激光束接近一条光线。</p>
      <p>只要光遇到的开口和物体比它的波长大得多,光线就能很好地描述光。在光绕过边缘弯曲或与自身叠加的地方(衍射和干涉),光线就不适用了;这需要用波的图像。</p>
      <p>光在表面反射时,角度是从<b>法线</b>量起的,法线是光线射到处垂直于表面的直线。<b>反射定律</b>:</p>
      <div class="eq">${tex(String.raw`\theta_i = \theta_r`)}</div>
      <p>入射光线、法线和反射光线都在同一个平面内。与法线成 ${f(M.REFL_EX, 0)}° 射来的光线,会在法线另一侧与法线成 ${f(M.REFL_EX, 0)}° 射出,所以光线从射入到射出共转过 ${f(180 - 2 * M.REFL_EX, 0)}°。</p>
      <p>光滑的表面,如镜子或静止的水面,各处的法线方向相同,所以平行光束射出后仍然平行:这是<b>镜面反射</b>,它能成像。粗糙的表面,如纸,每条光线下的法线都不同。每条光线仍然遵守 θ<sub>i</sub> = θ<sub>r</sub>,但它们射向四面八方:这是<b>漫反射</b>,它使人从任何方向都能看见这个表面,却不能成像。</p>`,
    cam: { target: [ST.refl + 0.6, 1.8, 0], az: 0, el: 8, dist: 50 }, lit: 'reflNormal', look: {}, scene: 'refl',
    fig: "镜面反射与漫反射",
  },
  {
    kicker: '17.2', title: "平面镜成像", sub: "像在镜后的距离与物在镜前的距离相等",
    body: `
      <p class="lede">光线从物体尖端向各个方向射出。每条射到平面镜上的光线都按 θ<sub>i</sub> = θ<sub>r</sub> 反射,反射光线向外散开。</p>
      <p>接收到它们的眼睛把它们沿直线反向追溯,它们都好像来自镜后的一点。这一点就是<b>像</b>的尖端。没有光真正到达那里,所以它是<b>虚</b>像:放在那里的屏幕接不到它。</p>
      <p>等角的几何关系使像恰好位于镜后与物在镜前相等的距离处,并且大小相同、正立:</p>
      <div class="eq">${tex(String.raw`s_i = -s_o, \qquad |M| = \left|\frac{h_i}{h_o}\right| = 1`)}</div>
      <p>负号是像在镜后时的符号规定:<b>虚</b>像的像距为负。镜前 ${f(M.PLANE.ex, 0)} cm 处的物体,其像在 <i>s</i><sub>i</sub> = ${f(-M.PLANE.ex, 0)} cm 处,即玻璃后面 ${f(M.PLANE.ex, 0)} cm。平面镜是半径无穷大的球面镜,所以它的焦距也是无穷大,1/<i>f</i> = 0。</p>`,
    cam: { target: [mid(ST.plane, M.PLANE.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'plImage', look: {}, scene: 'plane',
    fig: "平面镜",
  },
  {
    kicker: '17.3', title: "凹面镜", sub: "会聚镜,以及它的像在哪里",
    body: `
      <p class="lede"><b>凹</b>面镜像勺子的内侧那样弯曲,是半径为 <i>R</i> 的球面的一部分,球心 <i>C</i> 在镜前。平行于轴射来的光线反射后经过同一点,即<b>焦点</b> <i>F</i>,它在到 <i>C</i> 的中点:</p>
      <div class="eq">${tex(String.raw`f \approx \frac{R}{2} = \frac{${g(M.R_MIRROR)}\ \text{cm}}{2} = ${g(CV.f)}\ \text{cm}`)}</div>
      <p>从物体尖端发出的三条<b>主光线</b>可以确定像的位置:一条平行于轴,反射后经过 <i>F</i>;一条经过 <i>F</i>,反射后平行于轴;一条射向镜的中心,反射后在轴的另一侧以相同的角度射出。它们相交的地方就是像。两条就够了;第三条用来检验。</p>
      <p><b>球面镜公式</b>通过计算给出同样的答案:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\frac{1}{s_i} + \frac{1}{s_o} = \frac{1}{f} \\ |M| = \left|\frac{h_i}{h_o}\right| = \left|\frac{s_i}{s_o}\right|\end{gathered}`)}</div>
      <p>凹面镜的 <i>f</i> > 0。<i>s</i><sub>i</sub> 为正是镜前的<b>实</b>像,光真正在那里会聚,像是倒立的;<i>s</i><sub>i</sub> 为负是镜后的虚像,正立。<b>例题:</b>物体在 ${g(CV.ex)} cm 远处:</p>
      <div class="eq">${tex(worked(CV, CV.ex))}</div>
      ${cases(CV)}
      <p>物体很远时,像很小,靠近 <i>F</i>。在 <i>C</i> 处,像与物等大。在 <i>C</i> 和 <i>F</i> 之间,像放大且很远;在 <i>F</i> 处,光线平行射出,没有像。在 <i>F</i> 以内,像是虚像、正立、放大的:这就是剃须镜。</p>`,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvImage', look: {}, scene: 'concave',
    fig: "凹面镜",
  },
  {
    kicker: '17.4', title: "凸面镜", sub: "发散镜:像总是缩小、正立的",
    body: `
      <p class="lede"><b>凸</b>面镜朝着物体鼓起,像勺子的背面。它的球心和焦点在镜后,所以焦距为负:这里 <i>f</i> = ${f(CX.f, 0)} cm。</p>
      <p>平行光线反射后散开,好像来自镜后的 <i>F</i>。主光线的作法同样适用,只需做这一改动:平行于轴的光线射出时好像来自 <i>F</i>;朝着 <i>F</i> 射去的光线射出时平行于轴;射向球心的光线以相同的角度射出。反射光线永远不相交。反向延长(虚线),它们在镜后相交。</p>
      <p><b>例题:</b>物体在镜前 ${g(CX.ex)} cm 处:</p>
      <div class="eq">${tex(worked(CX, CX.ex))}</div>
      ${cases(CX)}
      <p>不论物体在哪里,像都是<b>虚的、正立的、缩小的</b>,位于镜和 <i>F</i> 之间。这就是汽车和商店里使用凸面镜的原因:它们在小小的画面里显示很宽的视野。</p>
      <p>平面镜介于这两种镜之间:当 <i>R</i> 无限增大时,<i>f</i> 也无限增大,球面镜公式给出 <i>s</i><sub>i</sub> = −<i>s</i><sub>o</sub>。</p>`,
    cam: { target: [mid(ST.convex, CX.x), 0, 0], az: -4, el: 7, dist: 46 }, lit: 'cxImage', look: {}, scene: 'convex',
    fig: "凸面镜",
  },
  {
    kicker: '17.5', title: "折射", sub: "n = c/v 与斯涅尔定律",
    body: `
      <p class="lede">光在材料中比在真空中慢。<b>折射率</b>比较这两个速度:</p>
      <div class="eq">${tex(String.raw`n = \frac{c}{v}`)}</div>
      <p>其中 <i>c</i> = ${(M.C_LIGHT / 1e8).toFixed(2)} × 10<sup>8</sup> m/s。空气的 <i>n</i> ≈ ${M.N_AIR.toFixed(2)},水为 ${M.N_WATER.toFixed(2)},玻璃约为 ${M.N_GLASS.toFixed(2)}。在这种玻璃中,光速为 ${(M.C_LIGHT / 1e8).toFixed(2)} × 10<sup>8</sup> / ${M.N_GLASS.toFixed(2)} = ${(M.V_GLASS / 1e8).toFixed(2)} × 10<sup>8</sup> m/s。图中,光珠以稳定的速率到来,但在较慢的玻璃中挤在一起。</p>
      <p>光线斜着进入新的材料时会改变方向:这就是<b>折射</b>。从法线量起的角度遵守<b>斯涅尔定律</b>:</p>
      <div class="eq">${tex(String.raw`n_1 \sin\theta_1 = n_2 \sin\theta_2`)}</div>
      <p>进入 <i>n</i> 较大(较慢)的材料时,光线<b>偏向</b>法线;进入 <i>n</i> 较小的材料时,则<b>偏离</b>法线。沿法线射入的光线径直穿过。每个界面上也有一部分光发生反射。</p>
      <p><b>例题:</b>空气中的光以 ${f(S.ex, 0)}° 射到玻璃上:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sin\theta_2 &= \frac{n_1\sin\theta_1}{n_2} = \frac{(${S.n1.toFixed(2)})\sin ${f(S.ex, 0)}^\circ}{${S.n2.toFixed(2)}} = ${(M.sind(S.ex) / S.n2).toFixed(3)} \\ \theta_2 &= ${M.SNELL_EX2.toFixed(1)}^\circ\end{aligned}`)}</div>`,
    cam: { target: [ST.snell, -0.2, 0], az: 4, el: 8, dist: 38 }, lit: 'snOut', look: {}, scene: 'snell',
    fig: "空气射入玻璃",
  },
  {
    kicker: '17.6', title: "全反射", sub: "超过临界角,没有光射出",
    body: `
      <p class="lede">现在让光沿相反的方向传播,从玻璃(<i>n</i><sub>1</sub> = ${M.N_GLASS.toFixed(2)})射向空气(<i>n</i><sub>2</sub> = ${M.N_AIR.toFixed(2)})。它偏离法线,所以折射光线总是比玻璃内的光线离法线更远。</p>
      <p>随着 θ<sub>1</sub> 增大,θ<sub>2</sub> 达到 90°:折射光线沿着表面掠过。此时的 θ<sub>1</sub> 就是<b>临界角</b>。在斯涅尔定律中令 θ<sub>2</sub> = 90°:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_1 \sin\theta_c &= n_2 \sin 90^\circ \\ \sin\theta_c &= \frac{n_2}{n_1} = \frac{${M.N_AIR.toFixed(2)}}{${M.N_GLASS.toFixed(2)}} \\ \theta_c &= ${M.CRIT.toFixed(1)}^\circ\end{aligned}`)}</div>
      <p>超过临界角,斯涅尔定律无解(sin θ<sub>2</sub> 会大于 1)。没有光射出:光全部反射回玻璃中。这就是<b>全反射</b>。图中,在 ${M.CRIT.toFixed(1)}° 以下,反射光线很微弱,超过这个角度后它带走全部的光。</p>
      <p>只有当光射向折射率<b>较低</b>的材料时才会发生:从空气射入玻璃时,sin θ<sub>2</sub> 总是小于 1。对于水射向空气,θ<sub>c</sub> = ${M.CRIT_WATER.toFixed(1)}°。光纤利用全反射把光困在其中,使它沿着玻璃传播数公里。</p>`,
    cam: { target: [ST.tir, 0, 0], az: -4, el: 8, dist: 36 }, lit: 'tirBack', look: {}, scene: 'tir',
    fig: "玻璃射向空气,超过临界角",
  },
  {
    kicker: '17.7', title: "会聚透镜", sub: "薄透镜:实像与放大镜",
    body: `
      <p class="lede">透镜使光折射两次,一次进入,一次离开。<b>会聚</b>透镜中间较厚:平行于轴射来的光线被折向远侧的焦点 <i>F</i> 并在那里相交。透镜两侧各有一个焦点,与透镜中心的距离都是 <i>f</i>。对<b>薄</b>透镜,两次弯折都画在透镜的中线上。</p>
      <p>三条主光线:平行于轴的,从远侧的 <i>F</i> 射出;经过近侧 <i>F</i> 的,平行射出;经过中心的,径直前进。<b>薄透镜公式</b>就是再一次出现的球面镜公式:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_i} + \frac{1}{s_o} = \frac{1}{f}, \qquad |M| = \left|\frac{s_i}{s_o}\right|`)}</div>
      <p>会聚透镜的 <i>f</i> > 0。<i>s</i><sub>i</sub> 为正是远侧倒立的实像;为负则是物体同侧正立的虚像。<b>例题:</b><i>f</i> = ${g(CL.f)} cm,物体在 ${g(CL.ex)} cm 处:</p>
      <div class="eq">${tex(worked(CL, CL.ex))}</div>
      ${cases(CL)}
      <p>投影仪和照相机利用实像。物体在 <i>F</i> 以内(${g(CL.ex2)} cm)时,<i>s</i><sub>i</sub> = ${f(si(CL, CL.ex2))} cm:透镜成了放大镜,呈现一个高度为原来 ${mg(CL, CL.ex2).toFixed(0)} 倍的正立的像。</p>`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: -4, el: 7, dist: 51 }, lit: 'clRay2', look: {}, scene: 'conv',
    fig: "会聚透镜",
  },
  {
    kicker: '17.8', title: "发散透镜", sub: "中间较薄:总是虚像",
    body: `
      <p class="lede"><b>发散</b>透镜中间较薄。平行于轴射来的光线散开,好像来自近侧的焦点,所以它的焦距为负:这里 <i>f</i> = ${f(DL.f, 0)} cm。</p>
      <p>主光线:平行于轴的,射出时好像来自近侧的 <i>F</i>;对准远侧 <i>F</i> 的,平行射出;经过中心的,径直前进。射出的光线永远不相交,但反向延长(虚线),它们在物体一侧相交。</p>
      <p><b>例题:</b>物体离透镜 ${g(DL.ex)} cm:</p>
      <div class="eq">${tex(worked(DL, DL.ex))}</div>
      ${cases(DL)}
      <p>和凸面镜一样,单独的发散透镜总是形成<b>虚的、正立的、缩小的</b>像,位于透镜和 <i>F</i> 之间。近视镜片就是发散透镜。</p>
      <p>同一个公式、同一套符号规则适用于全部四种:凹面镜和会聚透镜的 <i>f</i> > 0;凸面镜和发散透镜的 <i>f</i> < 0;虚像的 <i>s</i><sub>i</sub> 总是 < 0。</p>`,
    cam: { target: [mid(ST.div, DL.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'dlImage', look: {}, scene: 'div',
    fig: "发散透镜",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
const imgFacts = (scene, O) => s => { const so = M.soOf(scene, s.c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [['s_o', cm(so)], ['s_i', cm(i)], ['|M|', mg(O, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [['s_o', cm(so)], ['image', M.kindOf(O.f, so)]]; };
const objFacts = (scene, O) => s => [['s_o', cm(M.soOf(scene, s.c))], ['h_o', cm(O.h)]];
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ...(scene === 'concave' || scene === 'convex' ? [['R', cm(M.R_MIRROR)]] : [])] },
    [`${p}Object`]: { text: `物体:一个 ${O.h} cm 高的红色箭头,立在轴上。它来回滑动,停在 ${O.stops.map(g).join(', ')} cm 处。`, facts: objFacts(scene, O) },
    [`${p}Image`]: { text: "箭头尖端的像,是尖端发出的光线相交的地方(实像,实线),或者反向追溯时它们好像来自的地方(虚像,浅色)。", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
const deg = x => `${x.toFixed(1)}°`;
export const PLATES = {
  smooth: { text: "光滑、抛光的表面:它的法线处处同向,所以平行光束反射后仍是平行光束。这是镜面反射,它能成像。", facts: s => [['θ_i', deg(M.reflTheta(s.c))], ['θ_r', deg(M.reflTheta(s.c))]] },
  rough: { text: "粗糙的表面,画成倾斜的小面。每条光线都在自己那个小面的法线处遵守 θ_i = θ_r,所以平行光束被散射。这是漫反射。", facts: () => [] },
  specRays: { text: "镜面上的四条平行光线。它们与表面的夹角都相同,射出时的夹角也相同,仍然平行。", facts: s => [["θ_i = θ_r", deg(M.reflTheta(s.c))]] },
  diffRays: { text: "粗糙表面上的同样四条平行光线。反射定律对每条光线都成立;不同的只是法线。", facts: () => [] },
  reflNormal: { text: "法线:在光线射到的点上垂直于表面。入射角(红色)和反射角(蓝色)都是从法线量起的,而不是从表面量起。", facts: s => [['θ_i', deg(M.reflTheta(s.c))], ['θ_r', deg(M.reflTheta(s.c))]] },
  plMirror: { text: "平面镜。它的焦距为无穷大(1/f = 0),所以球面镜公式给出 s_i = −s_o。", facts: () => [['f', '∞']] },
  plObject: { text: `物体:一个 ${M.PLANE.h} cm 高的红色箭头,在离镜 ${M.PLANE.lo} 到 ${M.PLANE.hi} cm 之间滑动。`, facts: s => [['s_o', cm(M.planeSo(s.c))]] },
  plImage: { text: "像:虚像(没有光到达它)、正立、大小相同,在镜后的距离等于物体在镜前的距离。", facts: s => [['s_i', cm(-M.planeSo(s.c))], ['|M|', '1.00']] },
  plRays: { text: "箭头尖端发出的三条光线。每条都按 θ_r = θ_i 反射,并且散开。反向延长(虚线),三条都相交于像的尖端。", facts: s => [['s_o', cm(M.planeSo(s.c))]] },
  ...imagePlates('cv', 'concave', CV, `凹面镜,半径 ${g(M.R_MIRROR)} cm 的球面的一部分。平行于轴的光线反射后经过前方 ${g(CV.f)} cm 处的 F。`,
    ["平行于轴射来,反射后经过 F(物体在 F 以内时,则反射后远离,好像来自镜后的一点)。", "经过 F(物体在 F 以内时,则来自 F 的方向),反射后平行于轴。", "射到顶点,即镜的中心,那里的法线就是轴,所以在另一侧以相同的角度反射。"]),
  ...imagePlates('cx', 'convex', CX, `凸面镜,半径 ${g(M.R_MIRROR)} cm,焦点在镜后 ${g(-CX.f)} cm 处:f = ${f(CX.f, 0)} cm。`,
    ["平行于轴射来,反射后好像来自镜后的 F。", "朝着镜后的 F 射去,反射后平行于轴。", "射到顶点,在轴的另一侧以相同的角度反射。"]),
  ...imagePlates('cl', 'conv', CL, `薄会聚透镜,f = +${g(CL.f)} cm:两侧各有一个焦点,距离 ${g(CL.f)} cm。`,
    ["平行于轴射来,从远侧焦点射出(物体在 F 以内时,则好像来自它)。", "经过近侧焦点(或来自它的方向),射出时平行于轴。", "经过透镜的中心,那里两个表面平行,光线径直前进。"]),
  ...imagePlates('dl', 'div', DL, `薄发散透镜,f = ${f(DL.f, 0)} cm。`,
    ["平行于轴射来,射出时好像来自近侧焦点。", "朝着远侧焦点射去,射出时平行于轴。", "经过透镜的中心,径直前进。"]),
  glass: { text: `玻璃,n = ${M.N_GLASS.toFixed(2)}:光在其中的速度为 c/n = ${(M.V_GLASS / 1e8).toFixed(2)} × 10⁸ m/s。光珠仍以相同的速率到来,所以在速度较慢的地方挤得更近。`, facts: () => [['n', M.N_GLASS.toFixed(2)], ['v', `${(M.V_GLASS / 1e8).toFixed(2)} × 10⁸ m/s`]] },
  snNormal: { text: "光线穿过处的法线。两个角都是从它量起的。", facts: s => { const a = M.snellTheta(s.c); return [['θ₁', deg(a)], ['θ₂', deg(M.snellOut(S.n1, S.n2, a))]]; } },
  snIn: { text: "空气中的光线,与法线成 θ₁ 角射到玻璃上。", facts: s => { const a = M.snellTheta(s.c); return [['θ₁', deg(a)], ["n₁ sin θ₁", (S.n1 * M.sind(a)).toFixed(3)]]; } },
  snOut: { text: "玻璃中的折射光线。它偏向法线,因为玻璃的折射率较高,并且 n₂ sin θ₂ 等于 n₁ sin θ₁。", facts: s => { const a = M.snellTheta(s.c), b = M.snellOut(S.n1, S.n2, a); return [['θ₂', deg(b)], ["n₂ sin θ₂", (S.n2 * M.sind(b)).toFixed(3)]]; } },
  snBack: { text: "一部分光从表面反射,反射角与入射角相同。", facts: s => [['θ_r', deg(M.snellTheta(s.c))]] },
  block: { text: "半圆柱形的玻璃。对准平直面中心的光,沿半径从弯曲的一侧射入,也就是沿那里的法线,所以进入时不发生弯折。", facts: () => [['n', M.N_GLASS.toFixed(2)]] },
  tirNormal: { text: "平直面的法线,在光线到达的那一点。", facts: s => [['θ₁', deg(M.tirTheta(s.c))]] },
  critical: { text: "临界角:折射光线恰好以 90° 沿表面射出时的入射角。", facts: () => [["sin θc = n₂/n₁", (M.N_AIR / M.N_GLASS).toFixed(3)], ['θc', deg(M.CRIT)]] },
  tirIn: { text: "玻璃内的光线,射向平直面。", facts: s => [['θ₁', deg(M.tirTheta(s.c))], ['θc', deg(M.CRIT)]] },
  tirOut: { text: "射入空气的光线,偏离法线。θ₁ 接近临界角时它变得越来越暗,超过后就消失了。", facts: s => { const b = M.snellOut(M.N_GLASS, M.N_AIR, M.tirTheta(s.c)); return [['θ₂', Number.isFinite(b) ? deg(b) : 'none']]; } },
  tirBack: { text: "反射光线。在临界角以下,它只带有一部分光;超过之后,带有全部的光:全反射。", facts: s => [['θ₁', deg(M.tirTheta(s.c))], ['now', M.tirTheta(s.c) >= M.CRIT ? "全反射" : "部分反射"]] },
};
