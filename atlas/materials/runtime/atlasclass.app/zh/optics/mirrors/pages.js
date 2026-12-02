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
    kicker: "第 2 章", title: "镜与反射", sub: "平面镜、球面镜和角反射镜",
    body: `
      <p class="lede">镜子按反射定律 θ<sub>i</sub> = θ<sub>r</sub> 把每条光线反射回去。把镜面弯曲,物体上一点发出的光线就可以重新会聚在一点:一个像。</p>
      <p>图中一支红色箭头沿凹面镜的主轴滑动。从箭头顶端发出的三条光线反射后,相交于蓝色像的顶端;物体经过焦点时,这个像变大、变小、翻成正立,并移到镜后。</p>
      <p>本章先讲平面镜,然后求弯曲的镜子在哪里聚焦、这条规则在哪里失效,推出适用于每种情形的镜面公式,最后讲把光原路送回的镜子。</p>
    `,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvImage', look: {}, scene: 'concave',
    fig: "凹面镜成像",
  },
  {
    kicker: '2.1', title: "平面镜", sub: "镜子必须多高",
    body: `
      <p class="lede">物体上每一点发出的光线在平面镜上反射后向外散开。反向延长,它们相交于镜后的一点,镜后的距离与物体在镜前的距离相同:这是一个<b>虚像</b>,正立,大小相同。</p>
      <div class="eq">${tex(String.raw`s_i = -s_o, \qquad M = 1`)}</div>
      <p>像是前后颠倒的,而不是左右颠倒:指向镜子的手,它的像是指回来的。这就是字在镜子里看起来是反的原因。</p>
      <p><b>要看到自己的全身,镜子需要多高?</b>图中一个高 ${M.PERSON.h} cm、眼睛在 ${M.PERSON.eye} cm 高处的人,站在墙上的镜子前。从头顶发出的光线,在两个高度正中间的位置反射到眼睛,即 ${M.TOP_HIT} cm 处;从脚发出的光线,在地面和眼睛正中间反射,即 ${M.FOOT_HIT} cm 处。镜子只需要这两点之间的一条:</p>
      <div class="eq">${tex(String.raw`${M.TOP_HIT} - ${M.FOOT_HIT} = ${M.MIRROR_NEED}\ \text{cm} = \tfrac{1}{2}\,(${M.PERSON.h}\ \text{cm})`)}</div>
      <p>是你身高的一半,而且与距离无关:人从 ${M.PL.lo} cm 走到 ${M.PL.hi} cm 远时,两个反射点都不动。</p>
      <p>由 θ<sub>i</sub> = θ<sub>r</sub> 还能得出两个事实。把镜子转过角度 φ,反射光线就转过 2φ,激光扫描仪和老式检流计就是这样放大微小转动的。而夹角为 α 的两面镜子,当 360°/α − 1 是整数时,形成这么多个像:90° 时是 ${M.imagesOf(90)} 个,60° 时是 ${M.imagesOf(60)} 个。</p>
    `,
    cam: { target: [ST.plane, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'need', look: {}, scene: 'plane',
    fig: "一面只有你一半高的镜子",
  },
  {
    kicker: '2.2', title: "球面镜与近轴近似", sub: "平行光线几乎相交的地方",
    body: `
      <p class="lede">半径为 <i>R</i> 的凹球面镜,曲率中心 <i>C</i> 在它前方 <i>R</i> 处。镜面的每条法线都经过 <i>C</i>,所以在镜面任何地方都可以应用反射定律。</p>
      <p>在高度 <i>h</i> 处平行于主轴的光线,射到镜面上时,法线与主轴成角 θ,sin θ = <i>h</i>/<i>R</i>。它在法线的另一侧以 θ 角反射,在离 <i>C</i> 为 <i>R</i>/(2 cos θ) 处穿过主轴,所以从镜面量起,</p>
      <div class="eq">${tex(String.raw`x = R - \frac{R}{2\cos\theta}`)}</div>
      <p>对靠近主轴的光线(<b>近轴</b>光线),cos θ ≈ 1,它们都在<b>焦点</b> <i>F</i> 处相交:</p>
      <div class="eq">${tex(String.raw`f = \frac{R}{2} = \frac{${M.R}\ \text{cm}}{2} = ${M.F}\ \text{cm}`)}</div>
      <p>离主轴更远的光线,在 <i>F</i> 之前相交。在这面 ${M.R} cm 的镜子上,<i>h</i> = ${M.CA.ex} cm 的光线在 ${M.crossAt(M.CA.ex).toFixed(2)} cm 处相交,比焦点更靠近镜面 ${M.LSA(M.CA.ex).toFixed(2)} cm。这种模糊就是<b>球差</b>;相交的光线所画出的明亮包络是<b>焦散线</b>,就是咖啡杯底部的那条光曲线。图中开口从 ${M.CA.lo} 增大到 ${M.CA.hi} cm,边缘光线(红色)离 <i>F</i> 越来越远。</p>
      <p><b>抛物面</b>镜在高度 <i>h</i> 处的深度是 <i>h</i>²/(4<i>f</i>),能使每条平行于主轴的光线都经过同一点。在主轴附近,抛物线与半径 2<i>f</i> 的球面吻合,所以下面的近轴规则对两者都成立。大型望远镜的镜面是抛物面(或更复杂的形状);汽车前灯用同样的形状反过来,灯泡放在 <i>F</i> 处。</p>
    `,
    cam: { target: [ST.caustic - 4.4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'edge', look: {}, scene: 'caustic',
    fig: "球差",
  },
  {
    kicker: '2.3', title: "凹面镜与镜面公式", sub: "每种情形都适用的一个公式",
    body: `
      <p class="lede">从物体顶端发出的三条<b>主光线</b>确定它的像:一条平行于主轴,反射后经过 <i>F</i>;一条经过 <i>F</i>,反射后平行;一条射向顶点,关于主轴对称地反射。</p>
      <p>该图中的相似三角形,对近轴光线给出<b>镜面公式</b>和<b>放大率</b>:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_o} + \frac{1}{s_i} = \frac{1}{f} = \frac{2}{R}, \qquad M = \frac{h_i}{h_o} = -\frac{s_i}{s_o}`)}</div>
      <p>符号:<i>s</i><sub>i</sub> > 0 是镜前的实像,<i>s</i><sub>i</sub> < 0 是镜后的虚像;<i>M</i> < 0 表示倒立。取 <i>f</i> = +${M.F} cm,物体在 ${g(CV.ex)} cm 处:</p>
      <div class="eq">${tex(worked(CV, CV.ex))}</div>
      ${cases(CV)}
      <p>物体在 <i>C</i> 之外时,像是实像、倒立、缩小;在 <i>C</i> 处,像大小相同;在 <i>C</i> 和 <i>F</i> 之间,像是放大的;在 <i>F</i> 处,光线平行射出,没有像;在 <i>F</i> 之内,像是虚像、正立、放大的。最后这种情形就是刮胡子或化妆用的镜子。</p>
    `,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvRay1', look: {}, scene: 'concave',
    fig: "凹面镜",
  },
  {
    kicker: '2.4', title: "凸面镜", sub: "视野更宽,像更小",
    body: `
      <p class="lede"><b>凸</b>面镜向物体一侧鼓出。平行光线反射后,仿佛来自它后面的焦点,所以它的焦距为负:这里 <i>f</i> = −<i>R</i>/2 = ${f(CX.f, 0)} cm。</p>
      <p>同一个镜面公式仍然成立。物体在 ${g(CX.ex)} cm 远处:</p>
      <div class="eq">${tex(worked(CX, CX.ex))}</div>
      ${cases(CX)}
      <p>对任何实物,1/<i>s</i><sub>i</sub> = 1/<i>f</i> − 1/<i>s</i><sub>o</sub> 都是负的,所以凸面镜总是在镜面和 <i>F</i> 之间成<b>虚像、正立、缩小</b>的像。作为交换,它的视野很宽:商店的防盗镜和汽车的副驾驶一侧后视镜就是这样。</p>
      <p>一般的副驾驶一侧后视镜 <i>R</i> ≈ ${g(M.CAR.R / 100)} m,所以 <i>f</i> = ${f(M.CAR_F / 100, 1)} m。后方 ${g(M.CAR.so / 100)} m 处的一辆车,成像在 <i>s</i><sub>i</sub> = ${f(M.CAR_SI / 100, 2)} m,<i>M</i> = ${M.CAR_M.toFixed(4)}:像是车大小的 1/${(1 / M.CAR_M).toFixed(0)},比平面镜里看到的更小。大脑靠大小判断距离,所以会把这辆车放在比实际更远的地方;因此玻璃上蚀刻着警告:镜中物体比看起来更近。</p>
    `,
    cam: { target: [mid(ST.convex, CX.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cxImage', look: {}, scene: 'convex',
    fig: "凸面镜",
  },
  {
    kicker: '2.5', title: "角反射镜和后向反射器", sub: "把光直接送回去",
    body: `
      <p class="lede">每次反射都使光线沿镜面法线的分量反向。连续两次反射,镜面相交成角 α,无论光线从哪个方向来,都使它转过一个固定的角度:</p>
      <div class="eq">${tex(String.raw`\delta = 360^\circ - 2\alpha`)}</div>
      <p>图中,两镜之间的夹角从 ${M.CO.lo}° 扫到 ${M.CO.hi}°,射出的蓝色光线转动的幅度是它的 2 倍。在 α = 90° 时,偏转角是 ${M.deviationOf(90)}°:只要光线射到两面镜子上,不论入射角是多少,射出的光线都恰好与来时的方向反平行。</p>
      <p>三面互相垂直的镜子,即<b>角锥棱镜</b>,在三维中起同样的作用:每次反射使方向的一个分量反向,所以 (<i>x</i>, <i>y</i>, <i>z</i>) 变成 (−<i>x</i>, −<i>y</i>, −<i>z</i>)。自行车反光片和路标使用由许多小角锥棱镜组成的阵列,阿波罗 11 号、14 号和 15 号留在月球上的角锥棱镜阵列,至今仍能把从地球发出的激光脉冲反射回来。测量往返时间,就能把地月距离测到毫米以内,并显示出月球每年远离约 3.8 cm。</p>
    `,
    cam: { target: [ST.corner + 2.2, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'cornerRay', look: {}, scene: 'corner',
    fig: "成一定夹角的两面镜子",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`, deg = x => `${x.toFixed(1)}°`;
const fx = (s, k, fn) => fn(M.T(s, k));
const imgFacts = (scene, O) => s => fx(s, scene, c => { const so = M.soOf(scene, c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(i)], ['M', M.magOf(O.f, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [["<i>s</i><sub>o</sub>", cm(so)], ['image', M.kindOf(O.f, so)]]; });
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ['R', cm(M.R)]] },
    [`${p}Object`]: { text: `物体:主轴上一支高 ${O.h} cm 的红色箭头。它来回滑动,停在 ${O.stops.map(g).join(', ')} cm 处。`, facts: s => fx(s, scene, c => [["<i>s</i><sub>o</sub>", cm(M.soOf(scene, c))], ["<i>h</i><sub>o</sub>", cm(O.h)]]) },
    [`${p}Image`]: { text: "箭头尖端的像,是尖端发出的光线相交的地方(实像,实线),或者反向追溯时它们好像来自的地方(虚像,浅色)。", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
export const PLATES = {
  wall: { text: "挂镜子的墙。只有两个反射点之间的那一段需要是镜子。", facts: () => [] },
  need: { text: `你需要的镜子:从 ${M.FOOT_HIT} cm(到眼睛的一半高度)到 ${M.TOP_HIT} cm(眼睛与头顶的中间)。它是你身高的一半,而且与你站多远无关。`, facts: () => [["下边缘", `${M.FOOT_HIT} cm`], ["上边缘", `${M.TOP_HIT} cm`], ['length', `${M.MIRROR_NEED} cm`]] },
  person: { text: `一个高 ${M.PERSON.h} cm、眼睛在 ${M.PERSON.eye} cm 高处的人,走向镜子又走远。`, facts: s => fx(s, 'plane', c => [['distance', cm(M.planeD(c))]]) },
  mirrorImage: { text: "像:虚像、正立、大小相同,在镜后的距离与人在镜前的距离相同。", facts: s => fx(s, 'plane', c => [["<i>s</i><sub>i</sub>", cm(-M.planeD(c))], ['M', '1']]) },
  sightRays: { text: "从头顶和从脚发出、到达眼睛的光线。每条在眼睛到像上那一点的连线穿过镜面的地方反射。", facts: () => [["头顶光线反射在", `${M.TOP_HIT} cm`], ["脚部光线反射在", `${M.FOOT_HIT} cm`]] },
  sphere: { text: `一面凹球面镜,半径 ${M.R} cm。它所有的法线都经过曲率中心 C。`, facts: () => [['R', cm(M.R)], ["f = R/2", cm(M.F)]] },
  focus: { text: "近轴焦点 F,在镜面和 C 的正中间,还有 C 本身。靠近主轴的光线在 F 处穿过主轴。", facts: () => [['F', `距镜面 ${M.F} cm`], ['C', `${M.R} cm`]] },
  parallel: { text: "平行于主轴射来的光线,高度分布在镜面开口上。每条光线都围绕它自己的法线遵守 θ_i = θ_r。", facts: s => fx(s, 'caustic', c => [['half-opening', cm(M.capOf(c))]]) },
  edge: { text: "边缘光线,离主轴最远。它们在 F 之前穿过主轴:球差。", facts: s => fx(s, 'caustic', c => { const h = M.capOf(c); return [['height', cm(h)], ["在此穿过", `${M.crossAt(h).toFixed(2)} cm`], ["在 F 之前", `${M.LSA(h).toFixed(2)} cm`]]; }) },
  ...imagePlates('cv', 'concave', CV, `一面凹面镜,半径 ${M.R} cm。平行于主轴的近轴光线反射后经过 F,在前方 ${M.F} cm。`,
    ["平行于轴射来,反射后经过 F(物体在 F 以内时,则反射后远离,好像来自镜后的一点)。", "经过 F(物体在 F 以内时,则来自 F 的方向),反射后平行于轴。", "射到顶点,那里法线就是主轴,所以它在另一侧以同样的角度反射。"]),
  ...imagePlates('cx', 'convex', CX, `凸面镜,半径 ${M.R} cm,焦点在镜后 ${M.F} cm 处:f = ${f(CX.f, 0)} cm。`,
    ["平行于轴射来,反射后好像来自镜后的 F。", "朝着镜后的 F 射去,反射后平行于轴。", "射到顶点,在轴的另一侧以相同的角度反射。"]),
  mirrorA: { text: "镜子 A,沿板的底部。光线先射到它。", facts: () => [] },
  mirrorB: { text: "镜子 B,在顶点与 A 铰接。它们之间的夹角来回变化。", facts: s => fx(s, 'corner', c => [['α', deg(M.cornerAngle(c))]]) },
  cornerRay: { text: "光线:入射(红),经 A 反射,经 B 反射,射出(蓝)。两次反射使它转过 360° − 2α,不论它从哪个方向开始。", facts: s => fx(s, 'corner', c => { const a = M.cornerAngle(c); return [['α', deg(a)], ['reflections', `${M.cornerPath(a).hits}`], ["转过", deg(M.turned(a))]]; }) },
  cornerAngle: { text: "两镜之间的夹角 α。在 90° 时,光线笔直地返回。", facts: s => fx(s, 'corner', c => [['α', deg(M.cornerAngle(c))], ["360° − 2α", deg(M.deviationOf(M.cornerAngle(c)))]]) },
};
