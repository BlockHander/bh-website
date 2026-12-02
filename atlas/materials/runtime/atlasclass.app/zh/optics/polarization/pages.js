// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.fresnel(M.TH_B);

export const PAGES = [
  {
    kicker: "第 7 章", title: "偏振", sub: "光振动的方向",
    body: `
      <p class="lede">光是横波:它的电场在与传播方向垂直的方向上摆动。它朝哪个方向摆动,就是它的偏振,眼睛看不见,而技术中到处都有,从太阳镜到每一块液晶屏。</p>
      <p>图中,朝各个方向摆动的非偏振光,遇到两块偏振片。第一块让其中一半通过,此后只朝一个方向摆动。第二块转过 θ,让其中 cos² θ 的份额通过;在 90° 时,什么也通不过。</p>
      <p>本章先给出偏振态的名称,然后讲光怎样变成偏振光:通过偏振片,在布儒斯特角处反射,在使一个方向变慢的晶体中,以及在天空中被散射。</p>
    `,
    cam: { target: [ST.malus, -1.2, 0], az: 28, el: 14, dist: 40 }, lit: 'after', look: {}, scene: 'malus',
    fig: "光穿过两块偏振片",
  },
  {
    kicker: '7.1', title: "偏振态", sub: "线偏振、圆偏振、椭圆偏振",
    body: `
      <p class="lede">光束横截面上的任何电场,都是 <i>y</i> 分量加 <i>z</i> 分量。每个分量都以光的频率摆动;重要的是其中一个落后另一个多少,即相位 φ。</p>
      <div class="eq">${tex(String.raw`E_y = E\cos(kx-\omega t), \quad E_z = E\cos(kx-\omega t-\varphi)`)}</div>
      <ul>
        <li><b>φ = 0 或 π:</b>两个分量同时升降,电场沿一条直线来回摆动:这是<b>线</b>偏振,这里沿 ±45°。</li>
        <li><b>φ = ±π/2</b> 且两个分量相等:一个到达峰值时另一个为零,电场以不变的长度旋转:这是<b>圆</b>偏振,电场的尖端沿光束画出一条螺旋线。</li>
        <li>其他情形:<b>椭圆</b>偏振,是一般情形。</li>
      </ul>
      <p>图中 φ 转过一整圈,右边的迎面视图依次经过这三种状态。来自太阳或灯泡的光是<b>非偏振</b>的:它的方向随机变化,快得根本无法跟踪,所以平均而言没有偏好的方向。</p>
    `,
    cam: { target: [ST.states + 2, 0, 0], az: 22, el: 18, dist: 48 }, lit: 'eField', look: {}, scene: 'states',
    fig: "沿光束的电场",
  },
  {
    kicker: '7.2', title: "偏振片与马吕斯定律", sub: "I = I₀ cos² θ",
    body: `
      <p class="lede">偏振片让电场沿它透光轴的分量通过,吸收其余部分。埃德温·兰德的塑料片偏振片(1929 年起)靠沿同一方向排列的长分子来做到这一点。</p>
      <p>与透光轴成角 θ 的线偏振光,保留分量 <i>E</i> cos θ,而光强正比于电场的平方,所以</p>
      <div class="eq">${tex(String.raw`I = I_0\cos^{2}\theta`)}</div>
      <p>这就是马吕斯定律(艾蒂安-路易·马吕斯,1809 年)。非偏振光对所有方向取平均,在第一块偏振片处恰好损失一半,因为 cos² θ 的平均值是 ½。</p>
      <p>两块成 90° 的偏振片什么也通不过。在它们之间斜着 45° 插入第三块,光又能通过了:½ × cos² 45° × cos² 45° = ${M.THREE_POL.toFixed(3)},是原来的 1/8。每块偏振片不只是阻挡;它还设定了一个新的方向。液晶屏就是这样工作的:正交偏振片之间的液晶,逐个像素地改变光的方向,或者不改变。</p>
    `,
    cam: { target: [ST.malus, -1.2, 0], az: 28, el: 14, dist: 40 }, lit: 'malusPlot', look: {}, scene: 'malus',
    fig: "马吕斯定律",
  },
  {
    kicker: '7.3', title: "反射产生偏振", sub: "布儒斯特角",
    body: `
      <p class="lede">光从玻璃或水面反射时,它的两个分量反射得不同:<b>s</b> 分量,是垂直于入射面的电场,<b>p</b> 分量,是在入射面内的电场。</p>
      <p>在某一个角度,p 分量完全不反射,反射光是纯 s 偏振的。戴维·布儒斯特在 1815 年发现了它:</p>
      <div class="eq">${tex(String.raw`\tan\theta_B = \frac{n_2}{n_1}`)}</div>
      <p>对玻璃(<i>n</i> = ${M.BR.n2.toFixed(2)}),θ<sub>B</sub> = ${M.TH_B.toFixed(1)}°,对水为 ${M.TH_B_WATER.toFixed(1)}°。在这个角度,反射光线与折射光线恰好相差 90°:玻璃中的 p 电场必须沿反射方向正好向外辐射,而振荡的电荷做不到这一点。</p>
      <p>图中角度从 ${M.BR.lo}° 扫到 ${M.BR.hi}°。正入射时两个分量都反射 ${(M.R0 * 100).toFixed(0)}%;在 θ<sub>B</sub> 处 p 降到 0,而 s 是 ${(f.Rs * 100).toFixed(1)}%。因此路面或湖面的反光,主要是水平偏振的,所以偏振太阳镜的透光轴是竖直的。</p>
    `,
    cam: { target: [ST.brewster - 3.5, -3.4, 0], az: 0, el: 6, dist: 40 }, lit: 'reflected', look: {}, scene: 'brewster',
    fig: "布儒斯特角",
  },
  {
    kicker: '7.4', title: "双折射与波片", sub: "一个方向比另一个方向更慢",
    body: `
      <p class="lede">在某些晶体中,沿一个轴偏振的光比沿另一个轴传播得更慢:这种晶体有两个折射率。方解石的折射率是 ${M.CC.no.toFixed(3)} 和 ${M.CC.ne.toFixed(3)},相差很大,透过方解石块看任何东西,都会看到两个像。</p>
      <p>一块两个轴都垂直于光束切出的薄片,使慢分量落后一个相位</p>
      <div class="eq">${tex(String.raw`\Gamma = \frac{2\pi\,\Delta n\, t}{\lambda}`)}</div>
      <p>送入与两个轴成 45° 偏振的光,使两个分量相等。<b>四分之一波片</b>(Γ = π/2)把它变成圆偏振光;<b>二分之一波片</b>(Γ = π)把它重新变成线偏振光,翻到另一条对角线上。图中 Γ 从 0 扫到 π 再回来。</p>
      <p>石英的差值只有 Δ<i>n</i> = ${(M.QZ.ne - M.QZ.no).toFixed(4)},所以对钠光(${M.QZ.lam} nm)的四分之一波片厚 ${M.QUARTER.toFixed(1)} µm;用方解石则要 ${M.QUARTER_CALCITE.toFixed(2)} µm,薄得做不出来。许多 3D 电影眼镜就是用圆偏振,让每只眼睛看到不同的画面。</p>
    `,
    cam: { target: [ST.plate + 3, 0, 0], az: 22, el: 18, dist: 50 }, lit: 'outLight', look: {}, scene: 'plate',
    fig: "波片",
  },
  {
    kicker: '7.5', title: "散射产生偏振", sub: "蓝天,红色的日落",
    body: `
      <p class="lede">阳光驱动每个空气分子中的电子沿着它的电场方向摆动。摆动的电荷向各个方向辐射,只有沿它自己运动的直线方向例外。</p>
      <p>分子远小于一个波长,所以散射正比于 1/λ⁴(瑞利勋爵,1871 年)。450 nm 的蓝光散射得是 700 nm 红光的 ${M.BLUE_RED.toFixed(2)} 倍,所以天空发蓝。(阳光中的紫光较少,而且我们的眼睛对它不那么敏感,所以天空不是紫色的。)日落时,光穿过很厚的空气层,大部分蓝光在途中被散射掉,留下红色。</p>
      <p>看离太阳 90° 的天空:到达你的光只可能来自垂直于你视线方向的摆动,所以它的偏振很强。图中,向正上方散射的光只沿 <i>z</i> 摆动。边看那里边转动偏振太阳镜,天空会变暗;蜜蜂就是读取这种图案来导航的。</p>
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
  eY: { text: "电场的 y 分量,沿光束的一条余弦波。", facts: () => [] },
  eZ: { text: "z 分量,同一列波,按相位 φ 向后移动。", facts: s => fx(s, 'states', c => [['φ', `${(M.phiOf(c) / Math.PI).toFixed(2)}π`]]) },
  eField: { text: "沿光束每一点的总电场:y 分量和 z 分量像箭头一样相加。", facts: s => fx(s, 'states', c => [['state', M.stateName(M.phiOf(c))]]) },
  endOn: { text: "迎面看光束:电场尖端在一个周期内画出的路径。是一条线、一个圆或一个椭圆。", facts: s => fx(s, 'states', c => [['state', M.stateName(M.phiOf(c))]]) },
  unpol: { text: "非偏振光,它的电场朝随机变化的方向摆动。", facts: () => [['intensity', 'I₀']] },
  pol1: { text: "第一块偏振片,透光轴竖直。它让非偏振光的一半通过。", facts: () => [['passes', "½ I₀"]] },
  between: { text: "两块偏振片之间的光:沿第一个轴线偏振。", facts: () => [['intensity', "½ I₀"]] },
  pol2: { text: "第二块偏振片(检偏器),相对第一块转过 θ。", facts: s => fx(s, 'malus', c => [['θ', deg(M.malusAngle(c))]]) },
  after: { text: "穿过两块的光:沿第二个轴偏振,光强为 ½ I₀ cos² θ。", facts: s => fx(s, 'malus', c => [['intensity', `${(0.5 * M.malus(M.malusAngle(c))).toFixed(3)} I₀`]]) },
  malusPlot: { text: "马吕斯定律:穿过两块偏振片的光强,随它们之间夹角的变化。", facts: s => fx(s, 'malus', c => [['θ', deg(M.malusAngle(c))], ["cos² θ", M.malus(M.malusAngle(c)).toFixed(3)]]) },
  glass: { text: `玻璃,n = ${M.BR.n2.toFixed(2)}。`, facts: () => [["布儒斯特角", deg(M.TH_B)]] },
  incident: { text: "非偏振光射来:s(垂直于纸面)和 p(在纸面内)两个分量相等。", facts: s => fx(s, 'brewster', c => [['θ', deg(M.brTheta(c))]]) },
  reflected: { text: "反射光。它的 p 分量在布儒斯特角处消失,只剩下纯 s 偏振。", facts: s => fx(s, 'brewster', c => { const r = M.fresnel(M.brTheta(c)); return [["s 反射", pct(r.Rs)], ["p 反射", pct(r.Rp)]]; }) },
  refracted: { text: "进入玻璃的光,按斯涅尔定律向法线偏折。", facts: s => fx(s, 'brewster', c => [["折射角", deg(M.snellT(M.brTheta(c)))]]) },
  fresnelPlot: { text: "光从空气射向玻璃,在每个角度反射的 s 光和 p 光的份额(菲涅耳公式)。p 曲线在布儒斯特角处触到零。", facts: () => [['head-on', pct(M.R0)], ["p 为零在", deg(M.TH_B)]] },
  plate: { text: "一块波片:一片双折射晶体,它的两个轴垂直于光束。", facts: s => fx(s, 'plate', c => [['Γ', `${(M.gammaOf(c) / (2 * Math.PI)).toFixed(3)} λ`], ["石英厚度", `${M.thickOf(M.gammaOf(c)).toFixed(1)} µm`]]) },
  axes: { text: "快轴(红)和慢轴(蓝)。沿慢轴偏振的光会落后。", facts: () => [["石英,快轴", `n = ${M.QZ.no}`], ["石英,慢轴", `n = ${M.QZ.ne}`]] },
  inLight: { text: "射来的光,与两个轴成 45° 线偏振。", facts: () => [] },
  outLight: { text: "射出的光:它的慢分量被延迟了 Γ。", facts: s => fx(s, 'plate', c => [['Γ', `${(M.gammaOf(c) / (2 * Math.PI)).toFixed(3)} λ`]]) },
  exitEnd: { text: "迎面看射出的光:Γ = 0 时是一条线,四分之一波长时是圆,二分之一波长时是另一条对角线。", facts: () => [["四分之一波长的石英", `${M.QUARTER.toFixed(1)} µm`]] },
  sunlight: { text: "阳光,非偏振:它沿 y 和沿 z 的电场分量相等。", facts: () => [] },
  molecule: { text: "一个空气分子,比波长小约一千倍。它的电子随电场摆动并辐射。", facts: () => [] },
  scatterUp: { text: "向正上方散射的光。y 方向的摆动不能沿它自己的直线辐射,所以只有 z 分量朝这边来:是偏振的。", facts: () => [] },
  forward: { text: "继续前进的光束,有一小部分蓝光被散射掉了。", facts: () => [] },
  scatterPlot: { text: "瑞利散射随波长的变化,与 700 nm 的红光相比。", facts: s => fx(s, 'scatter', c => [['λ', `${M.lamOf(c).toFixed(0)} nm`], ['relative', `${M.rayleighRel(M.lamOf(c)).toFixed(2)}×`]]) },
};
