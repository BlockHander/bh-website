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
    kicker: "第 3 章", title: "折射与透镜", sub: "曲面、薄透镜和透镜组",
    body: `
      <p class="lede">透镜是玻璃的两个曲面。每个曲面都按斯涅尔定律折射光,而它们的曲率是这样选定的:使物体上一点发出的所有光线,都折向像上的同一点。</p>
      <p>图中一支红色箭头沿会聚透镜的主轴滑动。从箭头顶端发出的三条光线穿过透镜,在蓝色的像处会合;箭头在焦点之外时,像是倒立的实像,移到焦点之内就成为正立的虚像。</p>
      <p>本章先从一个曲面造出透镜,再由它的形状求出焦距(薄透镜制造者公式),然后讲会聚透镜和发散透镜的薄透镜公式,最后把两块透镜组合在一起,这是每一种光学仪器的开端。</p>
    `,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 56 }, lit: 'clImage', look: {}, scene: 'conv',
    fig: "透镜成像",
  },
  {
    kicker: '3.1', title: "曲面上的折射", sub: "一个表面就已经能成像",
    body: `
      <p class="lede">空气中一点发出的光射到玻璃棒的圆形端面上。每条光线以各自的角度射到表面,这个角度是相对法线而言的,法线指向曲率中心,光线按斯涅尔定律折射。靠近主轴的光线都折向玻璃内的同一点。</p>
      <p>对于近轴光线,sin θ ≈ θ,几何关系给出折射率分别为 <i>n</i><sub>1</sub> 和 <i>n</i><sub>2</sub> 的介质之间一个球面的方程:</p>
      <div class="eq">${tex(String.raw`\frac{n_1}{s_o} + \frac{n_2}{s_i} = \frac{n_2 - n_1}{R}`)}</div>
      <p>这里 <i>R</i> 为正,因为曲率中心在玻璃里,在表面后方。取 <i>R</i> = +${S.R} cm,<i>n</i><sub>2</sub> = ${S.n2.toFixed(2)},光源在 ${S.ex} cm 远处:</p>
      <div class="eq">${tex(String.raw`\frac{${S.n2.toFixed(2)}}{s_i} = \frac{${(S.n2 - S.n1).toFixed(2)}}{${S.R}} - \frac{${S.n1.toFixed(2)}}{${S.ex}} \quad\Rightarrow\quad s_i = ${M.SURF_EX.toFixed(0)}\ \text{cm}`)}</div>
      <p>来自很远处的光(<i>s</i><sub>o</sub> → ∞)聚焦在玻璃内 <i>n</i><sub>2</sub><i>R</i>/(<i>n</i><sub>2</sub> − <i>n</i><sub>1</sub>) = ${M.SURF_F2.toFixed(0)} cm 处。眼睛的角膜就是这样工作的:眼睛的大部分聚焦由这一个曲面完成。</p>
      <p>平面是 <i>R</i> → ∞ 的情形,得到 <i>s</i><sub>i</sub> = −(<i>n</i><sub>2</sub>/<i>n</i><sub>1</sub>)<i>s</i><sub>o</sub>:这就是<b>表观深度</b>。向下看水里,深 ${M.FISH.depth} cm 的鱼看起来只有 ${M.FISH_SEEN.toFixed(0)} cm 深(${M.FISH.depth} × ${M.N_AIR.toFixed(2)}/${M.N_WATER}),这就是游泳池看起来比实际浅的原因。</p>
    `,
    cam: { target: [ST.surface + 1.3, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'surfRays', look: {}, scene: 'surface',
    fig: "一个玻璃曲面",
  },
  {
    kicker: '3.2', title: "薄透镜制造者公式", sub: "由形状求焦距",
    body: `
      <p class="lede">薄透镜是两个靠得很近的表面。第一个表面在玻璃内成一个像;这个像是第二个表面的物。把单个表面的公式用两次,忽略厚度,得到<b>薄透镜制造者公式</b>:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)`)}</div>
      <p>当曲率中心在透镜的另一侧(光射出所朝的一侧)时,每个 <i>R</i> 取正。对称的双凸透镜 <i>R</i><sub>1</sub> = +<i>R</i>,<i>R</i><sub>2</sub> = −<i>R</i>。取 <i>n</i> = ${M.LM.n.toFixed(2)},<i>R</i> = ${M.LM.ex} cm:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = ${(M.LM.n - 1).toFixed(2)}\left(\frac{1}{${M.LM.ex}} + \frac{1}{${M.LM.ex}}\right) \quad\Rightarrow\quad f = ${M.LM_EX.toFixed(0)}\ \text{cm}`)}</div>
      <p>把一面压平(<i>R</i><sub>2</sub> → ∞),<i>f</i> 就加倍,成为 ${M.PCX.toFixed(0)} cm。图中 <i>R</i> 从 ${M.LM.hi} cm 减小到 ${M.LM.lo} cm 再回来;透镜弯曲得越厉害,焦点越近。</p>
      <p>因子 <i>n</i> − 1 实际上是 <i>n</i><sub>透镜</sub>/<i>n</i><sub>周围</sub> − 1。把同一块透镜放到水下,这个因子从 ${(M.LM.n - 1).toFixed(2)} 降到 ${(M.LM.n / M.N_WATER - 1).toFixed(3)}:它的焦距增大到 ${M.LM_WATER.toFixed(0)} cm。这就是为什么你的眼睛依靠角膜从空气到组织的折射,在水下不戴泳镜时看到的是一片模糊。</p>
      <p>验光师说的是<b>光焦度</b>而不是焦距:当 <i>f</i> 以米为单位时,<i>P</i> = 1/<i>f</i>,单位是屈光度(D)。这块 ${M.LM_EX.toFixed(0)} cm 的透镜是 +${M.power(M.LM_EX).toFixed(0)} D。</p>
    `,
    cam: { target: [ST.lensmaker + 3, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'lmFocus', look: {}, scene: 'lensmaker',
    fig: "由曲率求透镜的焦距",
  },
  {
    kicker: '3.3', title: "会聚透镜", sub: "薄透镜公式",
    body: `
      <p class="lede">薄透镜遵守与反射镜相同的公式,只是当像是实像时,它在另一侧:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_o} + \frac{1}{s_i} = \frac{1}{f}, \qquad M = -\frac{s_i}{s_o}`)}</div>
      <p>三条主光线可以确定像的位置:平行于主轴的,从远侧焦点射出;经过近侧焦点的,平行射出;经过中心的,径直通过(那里两个面是平行的,而且透镜很薄)。取 <i>f</i> = +${CL.f} cm,物体在 ${g(CL.ex)} cm 远处:</p>
      <div class="eq">${tex(worked(CL, CL.ex))}</div>
      ${cases(CL)}
      <p>在 2<i>f</i> 之外:实像、倒立、缩小,如照相机或眼睛。在 <i>f</i> 和 2<i>f</i> 之间:实像、倒立、放大,如投影仪。在 <i>f</i> 之内:虚像、正立、放大,就是放大镜。</p>
    `,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 56 }, lit: 'clRay1', look: {}, scene: 'conv',
    fig: "会聚透镜",
  },
  {
    kicker: '3.4', title: "发散透镜", sub: "中间薄、边缘厚,总是成虚像",
    body: `
      <p class="lede"><b>发散</b>透镜中间薄。按薄透镜制造者公式,它的焦距为负:平行光线向外扩散,仿佛从近侧的焦点发出。这里 <i>f</i> = ${f(DL.f, 0)} cm。</p>
      <p>主光线:平行射入的,射出时仿佛来自近侧的 <i>F</i>;对准远侧 <i>F</i> 的,射出时平行;经过中心的,径直通过。射出的光线不会相交;反向延长(虚线),它们在物体一侧相交。物体在 ${g(DL.ex)} cm 远处:</p>
      <div class="eq">${tex(worked(DL, DL.ex))}</div>
      ${cases(DL)}
      <p>对任何实物,像都是<b>虚像、正立、缩小</b>,在透镜和 <i>F</i> 之间。矫正近视的眼镜是发散透镜:这块透镜是 ${f(M.power(DL.f), 0)} D(第 4 章)。</p>
    `,
    cam: { target: [mid(ST.div, DL.x), 0, 0], az: 4, el: 7, dist: 54 }, lit: 'dlImage', look: {}, scene: 'div',
    fig: "发散透镜",
  },
  {
    kicker: '3.5', title: "双透镜系统", sub: "前一块透镜的像,是后一块的物",
    body: `
      <p class="lede">有两块透镜时,先求第一块的像,再把它当作第二块的物。放大率相乘。</p>
      <p>图中,透镜 1(<i>f</i><sub>1</sub> = +${P.f1} cm)前方 ${P.so1} cm 处有一个物体,所以它的像在 ${f(PX.si1, 0)} cm 处,倒立,<i>M</i><sub>1</sub> = ${f(PX.m1, 0)}。透镜 2(<i>f</i><sub>2</sub> = +${P.f2} cm)在透镜 1 后 ${P.ex} cm,所以这个像在它前方 ${f(PX.so2, 0)} cm:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_{i2}} = \frac{1}{${P.f2}} - \frac{1}{${f(PX.so2, 0)}} \;\Rightarrow\; s_{i2} = ${f(PX.si2, 0)}\ \text{cm}, \qquad M = M_1 M_2 = (${t(PX.m1, 0)})(${t(PX.m2, 0)}) = ${t(PX.m, 0)}`)}</div>
      <p>最终的像是实像、正立,高度是物体的 2 倍,离透镜 1 ${f(PX.x2, 0)} cm。透镜 2 在 ${P.lo} 和 ${P.hi} cm 之间移动时,第一个像不动,而最终的像随之滑动并改变大小。</p>
      <p>紧贴在一起的薄透镜,光焦度直接相加,<i>P</i> = <i>P</i><sub>1</sub> + <i>P</i><sub>2</sub>:+${M.power(M.TOUCH.f1).toFixed(0)} D 的透镜与 ${f(M.power(M.TOUCH.f2), 0)} D 的透镜贴在一起,相当于一块 +${M.power(M.TOUCH_F).toFixed(0)} D 的透镜,<i>f</i> = ${M.TOUCH_F.toFixed(1)} cm。两者相隔 <i>d</i> 时,这一对的焦距为</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2} - \frac{d}{f_1 f_2}`)}</div>
    `,
    cam: { target: [ST.pair + 5, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'image2', look: {}, scene: 'pair',
    fig: "依次排列的两块透镜",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
const fx = (s, k, fn) => fn(M.T(s, k));
const imgFacts = (scene, O) => s => fx(s, scene, c => { const so = M.soOf(scene, c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(i)], ['M', M.magOf(O.f, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [["<i>s</i><sub>o</sub>", cm(so)], ['image', M.kindOf(O.f, so)]]; });
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ['P', `${f(M.power(O.f), 0)} D`]] },
    [`${p}Object`]: { text: `物体:主轴上一支高 ${O.h} cm 的红色箭头。它来回滑动,停在 ${O.stops.map(g).join(', ')} cm 处。`, facts: s => fx(s, scene, c => [["<i>s</i><sub>o</sub>", cm(M.soOf(scene, c))], ["<i>h</i><sub>o</sub>", cm(O.h)]]) },
    [`${p}Image`]: { text: "箭头尖端的像,是尖端发出的光线相交的地方(实像,实线),或者反向追溯时它们好像来自的地方(虚像,浅色)。", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
export const PLATES = {
  rod: { text: `一根玻璃棒,折射率 ${S.n2.toFixed(2)},端面是半径 ${S.R} cm 的圆弧,圆心在玻璃内。`, facts: () => [['n₂', S.n2.toFixed(2)], ['R', cm(S.R)], ['F′', cm(M.SURF_F2)]] },
  surfObject: { text: "主轴上的一个点光源,在空气中。它的光线向玻璃扩散。", facts: s => fx(s, 'surface', c => [["<i>s</i><sub>o</sub>", cm(M.surfSo(c))]]) },
  surfImage: { text: "像:折射光线在玻璃中相交的那一点。", facts: s => fx(s, 'surface', c => [["<i>s</i><sub>i</sub>", cm(M.surfImage(M.surfSo(c)))]]) },
  surfRays: { text: "来自光源的光线。每条光线在各自的法线处按斯涅尔定律折射,法线指向曲率中心;靠近主轴的光线都相交于像。", facts: s => fx(s, 'surface', c => { const so = M.surfSo(c); return [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(M.surfImage(so))]]; }) },
  lmLens: { text: `一块对称的双凸透镜,折射率 ${M.LM.n.toFixed(2)}。R 减小时,它的表面弯得更厉害,透镜也变得更厚。`, facts: s => fx(s, 'lensmaker', c => [["R₁ = −R₂", cm(M.lmR(c))]]) },
  lmFocus: { text: "焦点:平行于主轴的光线穿过透镜后相交的地方。", facts: s => fx(s, 'lensmaker', c => { const R = M.lmR(c), fl = M.lensmaker(M.LM.n, R, -R); return [['f', cm(fl)], ['P', `${M.power(fl).toFixed(1)} D`]]; }) },
  lmRays: { text: "平行于主轴的光线,每条在透镜处折向焦点。", facts: s => fx(s, 'lensmaker', c => { const R = M.lmR(c); return [['f', cm(M.lensmaker(M.LM.n, R, -R))]]; }) },
  ...imagePlates('cl', 'conv', CL, `薄会聚透镜,f = +${g(CL.f)} cm:两侧各有一个焦点,距离 ${g(CL.f)} cm。`,
    ["平行于主轴射来,经过远侧焦点射出(物体在 F 之内时,则仿佛来自近侧焦点)。", "经过近侧焦点(或来自它的方向),射出时平行于轴。", "经过透镜中心,那里两个面是平行的,径直通过。"]),
  ...imagePlates('dl', 'div', DL, `薄发散透镜,f = ${f(DL.f, 0)} cm。`,
    ["平行于轴射来,射出时好像来自近侧焦点。", "朝着远侧焦点射去,射出时平行于轴。", "经过透镜中心,径直通过。"]),
  lens1: { text: `透镜 1,会聚透镜,f₁ = +${P.f1} cm。`, facts: () => [['f₁', cm(P.f1)], ["<i>s</i><sub>o1</sub>", cm(P.so1)], ["<i>s</i><sub>i1</sub>", cm(PX.si1)]] },
  lens2: { text: `透镜 2,会聚透镜,f₂ = +${P.f2} cm。它在离透镜 1 ${P.lo} 到 ${P.hi} cm 之间滑动。`, facts: s => fx(s, 'pair', c => { const d = M.pairD(c), r = M.pairImage(d); return [['d', cm(d)], ["<i>s</i><sub>o2</sub>", cm(r.so2)], ["<i>s</i><sub>i2</sub>", cm(r.si2)]]; }) },
  pairObject: { text: `物体,高 ${P.h} cm,在透镜 1 前 ${P.so1} cm。`, facts: () => [['h', cm(P.h)]] },
  image1: { text: "透镜 1 所成的像:实像、倒立、大小相同。透镜 2 把它当作自己的物。", facts: () => [['at', cm(PX.si1)], ['M₁', f(PX.m1, 2)]] },
  image2: { text: "最终的像,由透镜 2 对第一个像成像。倒立了 2 次,所以是正立的。", facts: s => fx(s, 'pair', c => { const r = M.pairImage(M.pairD(c)); return [["离透镜 1", cm(r.x2)], ['M', f(r.m, 2)]]; }) },
  pairRays: { text: "从物体顶端出发的三条光线,依次穿过两块透镜。它们在第一个像处相交,然后在最终的像处再次相交。", facts: () => [] },
};
