// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const O = M.MIC, T = M.TEL;

export const PAGES = [
  {
    kicker: "第 4 章", title: "光学仪器", sub: "眼睛、放大镜、显微镜和望远镜",
    body: `
      <p class="lede">光学仪器是几块摆放得当的透镜,使最后的像落在眼睛能用上的地方:更大,或更亮,或两者兼有。</p>
      <p>图中,望远镜让恒星的平行光穿过长焦距的物镜,会聚到一点,再经短焦距的目镜射出,又成平行光,但倾斜角度是原来的 ${Math.abs(M.TEL_M)} 倍。恒星在天空中移动时,它的像摆动的幅度是原来的 8 倍。</p>
      <p>本章从其他一切仪器所服务的对象,即眼睛,讲起,然后用第 3 章的透镜搭出放大镜、复式显微镜和望远镜,最后讲限制它们所有的因素:能进入多少光,以及真实透镜能把光聚得多锐。</p>
    `,
    cam: { target: [ST.telescope + 6.8, 0, 0], az: 0, el: 6, dist: 54 }, lit: 'telOut', look: {}, scene: 'telescope',
    fig: "折射望远镜",
  },
  {
    kicker: '4.1', title: "眼睛", sub: "能改变光焦度的透镜",
    body: `
      <p class="lede">眼睛靠两个部分聚焦:弯曲的角膜,承担大约三分之二的折射,以及它后面的晶状体。把它当作一块薄透镜,视网膜在其后 ${M.RETINA} cm(即<b>简化眼</b>),放松并对焦于无穷远的眼睛,光焦度为</p>
      <div class="eq">${tex(String.raw`P = \frac{1}{${(M.RETINA / 100).toFixed(4)}\ \text{m}} = ${M.P_RELAXED.toFixed(1)}\ \text{D}`)}</div>
      <p>像距是固定的,所以要看清更近的物体,眼睛必须让晶状体变强。肌肉使晶状体变圆:这就是<b>调节</b>。要对准标准的${M.NEAR} cm <b>近点</b>,光焦度必须增加 1/${(M.NEAR / 100).toFixed(2)} m = ${M.ACCOMMODATION.toFixed(1)} D,达到 ${M.P_NEAR.toFixed(1)} D。图中物体从远处移到 ${M.NEAR} cm,晶状体变厚,使像保持在视网膜上。</p>
      <p>调节范围随年龄缩小,到 60 岁约为 1 D,这就是人到中年要戴老花镜的原因(<b>老花眼</b>)。</p>
      <p><b>近视</b>眼相对于它的长度来说太强:无法对准<b>远点</b>以外的物体。远点在 ${M.MYOPE.far} cm 时,需要一块发散透镜,使远处的物体看起来在 ${M.MYOPE.far} cm 处,所以 <i>f</i> = ${f(M.MYOPE_F, 0)} cm,<i>P</i> = ${f(M.MYOPE_P, 1)} D。近点在 ${M.HYPER.near} cm 的<b>远视</b>眼,需要一块会聚透镜,把 ${M.NEAR} cm 远的书页成像在 ${M.HYPER.near} cm 处:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = \frac{1}{${M.NEAR}} - \frac{1}{${M.HYPER.near}} \;\Rightarrow\; f = ${M.HYPER_F.toFixed(1)}\ \text{cm},\ P = +${M.HYPER_P.toFixed(1)}\ \text{D}`)}</div>
    `,
    cam: { target: [ST.eye - 1.7, 0, 0], az: 0, el: 6, dist: 42 }, lit: 'eyeLens', look: {}, scene: 'eye',
    fig: "眼睛的调节",
  },
  {
    kicker: '4.2', title: "放大镜", sub: "增大的是角度,不是尺寸",
    body: `
      <p class="lede">一个物体看起来有多大,取决于它在眼睛处所张的角度。把它移近,角度变大,但眼睛无法对准比 ${M.NEAR} cm 更近的地方。会聚透镜能让它照样凑得更近。</p>
      <p>把物体放在透镜的焦点上,光线平行射出:放松的眼睛看到无穷远处的虚像,所张的角度是 <i>h</i>/<i>f</i>,而不是 <i>h</i>/${M.NEAR} cm。<b>角放大率</b>为</p>
      <div class="eq">${tex(String.raw`m_\theta = \frac{${M.NEAR}\ \text{cm}}{f} = \frac{${M.NEAR}}{${M.MAG.f}} = ${M.MAG_INF}`)}</div>
      <p>把物体稍微移到 <i>F</i> 里面,到 ${M.MAG_SO_NEAR.toFixed(2)} cm,虚像就移近到 ${M.NEAR} cm,这是眼睛能对准的最近处;放大率升到 1 + ${M.NEAR}/<i>f</i> = ${M.MAG_NEAR}。图中物体在 ${M.MAG_SO_NEAR.toFixed(2)} 和 ${M.MAG.far} cm 之间滑动,虚线向回延伸,在距透镜 ${M.NEAR} 到 ${f(-M.imageAt(M.MAG.f, M.MAG.far), 0)} cm 的物体一侧,得到一个放大的正立像。把物体推到 <i>F</i> 处,这个像就退到无穷远。</p>
      <p>焦距越短,放大越多,但强的单透镜畸变严重;实用的放大镜最多到约 10×。再大就要用两块透镜。</p>
    `,
    cam: { target: [ST.magnifier - 6.3, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'magImage', look: {}, scene: 'magnifier',
    fig: "放大镜",
  },
  {
    kicker: '4.3', title: "复式显微镜", sub: "两级放大",
    body: `
      <p class="lede">显微镜的<b>物镜</b>是一块短焦距透镜,把放在焦点外一点点的标本,成一个放大的倒立实像。<b>目镜</b>是一个放大镜,再把这个像放大一次。</p>
      <p>图中物镜的 <i>f</i> = ${O.fo} cm,标本在 ${O.so} cm 处,所以第一个像成在</p>
      <div class="eq">${tex(String.raw`s_i = \frac{1}{1/${O.fo} - 1/${O.so}} = ${M.MIC_SI.toFixed(0)}\ \text{cm}, \qquad m_o = -\frac{${M.MIC_SI.toFixed(0)}}{${O.so}} = ${f(M.MIC_MO, 0)}`)}</div>
      <p>目镜(<i>f</i> = ${O.fe} cm)放置时,让这个像在它的焦点上,离物镜 ${M.MIC_X.toFixed(1)} cm,于是光线平行射出,目镜再放大 ${M.NEAR}/${O.fe} = ${M.MIC_ME}×。总放大率是两者的乘积,${f(M.MIC_M, 0)}。</p>
      <p>实际仪器中,第一个像位于物镜焦点之外一个标准的<b>镜筒长度</b> <i>L</i> 处,于是</p>
      <div class="eq">${tex(String.raw`M = -\frac{L}{f_o}\cdot\frac{${M.NEAR}\ \text{cm}}{f_e} = -\frac{${M.LAB.L}}{${M.LAB.fo}}\cdot\frac{${M.NEAR}}{${M.LAB.fe}} = ${f(M.LAB_M, 0).replace('−', '-')}`)}</div>
      <p>其中镜筒长 ${M.LAB.L * 10} mm,物镜 ${M.LAB.fo * 10} mm(标为 40×),目镜 ${M.LAB.fe * 10} mm(10×)。放大率超过约 1000× 并不能显出更多细节:衍射(第 6 章)会使小于光波长一半左右的任何细节变得模糊。</p>
    `,
    cam: { target: [ST.microscope + 7.2, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'micRays', look: {}, scene: 'microscope',
    fig: "复式显微镜",
  },
  {
    kicker: '4.4', title: "望远镜", sub: "放大角度",
    body: `
      <p class="lede">恒星实际上位于无穷远:它的光以平行光线到达,倾斜角为恒星的角位置 θ。望远镜的物镜把这些光线会聚到焦平面上的一点,离轴距离为 <i>f</i><sub>o</sub> tan θ。</p>
      <p>目镜与物镜共用这个焦平面(镜筒长 <i>f</i><sub>o</sub> + <i>f</i><sub>e</sub>),所以光线从目镜射出时又成平行光,新的角度为 θ′,满足 tan θ′ = (<i>f</i><sub>o</sub>/<i>f</i><sub>e</sub>) tan θ。角放大率为</p>
      <div class="eq">${tex(String.raw`M = -\frac{f_o}{f_e} = -\frac{${T.fo}}{${T.fe}} = ${f(M.TEL_M, 0).replace('−', '-')}`)}</div>
      <p>负号表示:<b>开普勒式</b>望远镜,即由两块会聚透镜组成的望远镜,看到的天空是倒的。图中恒星在 ${f(T.lo)}° 和 ${f(T.hi)}° 之间移动,射出的光在 ${f(M.telOut(T.hi))}° 和 ${f(M.telOut(T.lo))}° 之间摆动。<b>伽利略式</b>望远镜用一块发散目镜,放在焦点之前,看到的是正立的像,歌剧望远镜就是这样。</p>
      <p>一台小型折射望远镜,物镜 ${M.SCOPE.fo} mm,目镜 ${M.SCOPE.fe} mm,放大 ${M.SCOPE_M}×:满月的视角约 ${M.MOON}°,会充满 ${(M.MOON * M.SCOPE_M).toFixed(0)}° 的视野。不过,放大率并不是最主要的。望远镜更大的作用是收集光,这随物镜的面积增大,以及分辨细节,这随它的口径增大(第 6 章)。</p>
    `,
    cam: { target: [ST.telescope + 6.8, 0, 0], az: 0, el: 6, dist: 54 }, lit: 'telImage', look: {}, scene: 'telescope',
    fig: "折射望远镜",
  },
  {
    kicker: '4.5', title: "孔径和像差", sub: "f 数,以及为什么一块透镜不够",
    body: `
      <p class="lede"><b>孔径光阑</b>,即相机镜头的光圈或眼睛的瞳孔,限制透镜所接收的光束。它的直径 <i>D</i> 决定<b>f 数</b>:</p>
      <div class="eq">${tex(String.raw`N = \frac{f}{D}`)}</div>
      <p>到达像上每一点的光,正比于光阑面积与像的面积之比,即 <i>D</i>²/<i>f</i>²,也就是 1/<i>N</i>²。相机光圈每档相差 √2:${M.STOPS.map(n => `<i>f</i>/${n}`).join(', ')}。每一档使进光量减半;从 <i>f</i>/2.8 到 <i>f</i>/4,进光量减少为原来的 (4/2.8)² = ${M.lightRatio(2.8, 4).toFixed(2)} 分之一。光圈越小,景深也越大,因为光锥更窄。</p>
      <p>真实的透镜有<b>像差</b>。它边缘的光线聚焦在中心光线之前(球差,和第 2 章里的反射镜一样),而且它还会色散。第 1 章中的火石玻璃单透镜,在黄光下 <i>f</i> = ${M.AP.f} cm,蓝光聚焦在</p>
      <div class="eq">${tex(String.raw`f_F = f_d\,\frac{n_d - 1}{n_F - 1} = ${M.F_BLUE.toFixed(2)}\ \text{cm}`)}</div>
      <p>红光聚焦在 ${M.F_RED.toFixed(2)} cm,两者相距 ${(M.LCA * 10).toFixed(1)} mm:这就是<b>色差</b>,每个边缘周围都有彩色的边。图中光阑时开时合;各色的焦点位置不变,但它们之间的模糊随 <i>D</i> 增大。解决办法是<b>消色差双合透镜</b>:一块会聚的冕牌玻璃透镜,胶合一块较弱的发散火石透镜,它们的色散在两个波长上相互抵消。切斯特·穆尔·霍尔在 1730 年代制成了第一块;约翰·多朗德在 1758 年为它申请了专利。</p>
    `,
    cam: { target: [ST.aperture + 6, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'stop', look: {}, scene: 'aperture',
    fig: "孔径光阑和色差",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`, deg = x => `${f(x, 2)}°`;
const fx = (s, k, fn) => fn(M.T(s, k));
export const PLATES = {
  globe: { text: `眼睛画成简化眼:一块透镜,视网膜在它后面 ${M.RETINA} cm。`, facts: () => [["透镜到视网膜", cm(M.RETINA)]] },
  retina: { text: "视网膜,眼睛后部的感光层。像必须落在它上面才清晰。", facts: () => [["像距", cm(M.RETINA)]] },
  eyeLens: { text: "眼睛的聚焦能力,角膜和晶状体合起来。它的肌肉使晶状体变圆,为近处的物体增加光焦度。", facts: s => fx(s, 'eye', c => { const V = M.eyeV(c); return [['object', Number.isFinite(M.eyeS(V)) ? cm(M.eyeS(V)) : "很远"], ['power', `${(M.P_RELAXED + V).toFixed(1)} D`]]; }) },
  eyeRays: { text: "来自正前方一点的光线。这一点越近,光线到达时扩散得越开,透镜就必须把它们折得越多。", facts: s => fx(s, 'eye', c => [["发散度(聚散度)", `${M.eyeV(c).toFixed(2)} D`]]) },
  magLens: { text: `一个放大镜,f = +${M.MAG.f} cm。`, facts: () => [['f', cm(M.MAG.f)], ["像在 ∞", `${M.MAG_INF}×`], ["像在 25 cm", `${M.MAG_NEAR}×`]] },
  magObject: { text: `物体高 ${M.MAG.h} cm,在 F 和 ${M.MAG_SO_NEAR.toFixed(2)} cm 之间滑动。`, facts: s => fx(s, 'magnifier', c => [["<i>s</i><sub>o</sub>", cm(M.magSo(c))]]) },
  magImage: { text: "虚像:正立、放大,而且离得足够远,眼睛能对准。", facts: s => fx(s, 'magnifier', c => { const so = M.magSo(c), si = M.imageAt(M.MAG.f, so); return [["<i>s</i><sub>i</sub>", Math.abs(si) > 1e4 ? '∞' : cm(si)], ["角放大率", `${(M.NEAR / M.MAG.f + (Math.abs(si) > 1e4 ? 0 : M.NEAR / Math.abs(si))).toFixed(2)}×`]]; }) },
  magRays: { text: "从物体顶端出发的两条光线:一条平行于主轴,从远侧的 F 射出;一条经过中心,径直通过。反向延长,它们相交于虚像。", facts: () => [] },
  objective: { text: `物镜,f = ${O.fo} cm。它给标本成一个放大的倒立实像。`, facts: () => [["<i>f</i><sub>o</sub>", cm(O.fo)], ["<i>m</i><sub>o</sub>", f(M.MIC_MO, 0)]] },
  eyepiece: { text: `目镜,f = ${O.fe} cm,离物镜 ${M.MIC_X.toFixed(1)} cm:是第一个像的放大镜。`, facts: () => [["<i>f</i><sub>e</sub>", cm(O.fe)], ["<i>m</i><sub>e</sub>", `${M.MIC_ME}×`]] },
  specimen: { text: `标本,在物镜前 ${O.so} cm,刚好在它的焦点之外。`, facts: () => [["<i>s</i><sub>o</sub>", cm(O.so)]] },
  micImage: { text: "第一个实像,在目镜的焦点上。", facts: () => [['at', cm(M.MIC_SI)], ['size', `是标本的 ${Math.abs(M.MIC_MO)} 倍,倒立`]] },
  micRays: { text: "从标本顶端出发的三条光线。它们在第一个像处相交,从目镜射出时是平行光,供放松的眼睛观看。", facts: () => [['total', `${f(M.MIC_M, 0)}×`]] },
  telObjective: { text: `物镜,f = ${T.fo} cm。`, facts: () => [["<i>f</i><sub>o</sub>", cm(T.fo)]] },
  telEyepiece: { text: `目镜,f = ${T.fe} cm,在物镜后 ${T.fo + T.fe} cm。`, facts: () => [["<i>f</i><sub>e</sub>", cm(T.fe)], ['M', f(M.TEL_M, 0)]] },
  telImage: { text: "恒星的像,是两块透镜共用的焦平面上的一点。", facts: s => fx(s, 'telescope', c => [['height', cm(T.fo * Math.tan(M.telA(c) * Math.PI / 180))]]) },
  telIn: { text: "来自远处恒星的平行光,以一个小角度到达。", facts: s => fx(s, 'telescope', c => [['θ', deg(M.telA(c))]]) },
  telOut: { text: "离开目镜的光,又成平行光,在主轴另一侧、角度更大:视野是倒的。", facts: s => fx(s, 'telescope', c => [['θ′', deg(-M.telOut(M.telA(c)))], ["tan θ′ / tan θ", f(M.TEL_M, 0)]]) },
  apLens: { text: `一块高折射率火石玻璃的单透镜,黄光下 f = ${M.AP.f} cm。`, facts: () => [["f(蓝)", cm(M.F_BLUE)], ["f(红)", cm(M.F_RED)]] },
  stop: { text: "孔径光阑。把它开到直径 D,进光量正比于 D²,也就是正比于 1/N²。", facts: s => fx(s, 'aperture', c => { const D = M.apD(c); return [['D', cm(D)], ['N', `f/${M.fNumber(D).toFixed(1)}`]]; }) },
  apRed: { text: "红光。玻璃对它折射最少,所以聚焦在最远处。", facts: () => [['focus', cm(M.F_RED)]] },
  apBlue: { text: "蓝光。玻璃对它折射最多,所以聚焦在最近处。", facts: () => [['focus', cm(M.F_BLUE)], ["红 − 蓝", cm(M.LCA)]] },
};
