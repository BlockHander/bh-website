// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const S = M.SS;
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const st = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const g532 = [1, 2, 3, 4].map(m => M.orderAngle(m, 532));

export const PAGES = [
  {
    kicker: "第 6 章", title: "衍射", sub: "狭缝、孔径和光栅",
    body: `
      <p class="lede">光经过边缘或穿过开口时,会扩散到阴影里。这和第 5 章是同一种干涉,只不过现在是同一个开口里每一点发出的波之间的干涉,它还给任何图像的清晰度定下了一个不可逾越的极限。</p>
      <p>图中,一块每毫米有几百条狭缝的光栅把白光分开:正前方各种颜色仍在一起;在两侧,每种颜色按各自的角度射出,蓝光偏折最小,红光偏折最大,一级又一级重复出现。狭缝靠得越近,这些扇形展开得越宽。</p>
      <p>本章从惠更斯的波扩散图景出发,推出单缝和圆形透镜的图样,最后讲到光栅,以及能揭示原子间距的 X 射线衍射。</p>
    `,
    cam: { target: [ST.grating + 4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'orders', look: {}, scene: 'grating',
    fig: "光栅把光分散成不同级次",
  },
  {
    kicker: '6.1', title: "惠更斯原理", sub: "每一点都是新的波源",
    body: `
      <p class="lede">克里斯蒂安·惠更斯(1678 年):波前上的每一点都像一个发出小球面子波的波源,稍后的波前就是与所有子波相切的那个面。</p>
      <p>对于不受阻挡的波,这只是重新构成同样的平面波峰。在障碍物的缝隙处,边缘发出的子波旁边没有别的子波来把它们拉直,所以缝隙之后的波峰向阴影里弯曲:这就是<b>衍射</b>。后来菲涅耳补充说,子波之间会发生干涉,这就给出了下一页的明暗方向。</p>
      <p>波扩散多远,取决于缝宽 <i>a</i> 与波长的比较。第一个暗纹的方向是</p>
      <div class="eq">${tex(String.raw`\sin\theta = \frac{\lambda}{a}`)}</div>
      <p>图中缝隙从 ${M.HUY.hi}λ 变窄到 ${M.HUY.lo}λ,虚线从 ±${M.spreadOf(M.HUY.hi).toFixed(0)}° 摆动到 ±${M.spreadOf(M.HUY.lo).toFixed(0)}°。一道门(约一米宽)有 2 百万个光波长那么宽,所以光几乎不扩散地穿过它,投下清晰的影子;声音的波长接近一米,就会绕过门扩散。这个差别正是几何光学在日常尺度下对光适用的原因。</p>
    `,
    cam: { target: [ST.huygens + 2.2, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'spread', look: {}, scene: 'huygens',
    fig: "波穿过缝隙而扩散",
  },
  {
    kicker: '6.2', title: "单缝", sub: "狭缝两半的波相互抵消的地方是暗纹",
    body: `
      <p class="lede">把宽为 <i>a</i> 的狭缝分成两半。在某个角度上,从上边缘出发的光线比从下边缘出发的光线多走 λ,这时上半部分的每个子波,在下半部分都有一个落后它半个波长的搭档,它们成对相互抵消:出现暗纹。</p>
      <div class="eq">${tex(String.raw`a\sin\theta = m\lambda, \qquad m = \pm 1, \pm 2, \ldots \quad \text{(dark)}`)}</div>
      <p>把所有子波叠加起来,得到光强:</p>
      <div class="eq">${tex(String.raw`I = I_0\left(\frac{\sin\beta}{\beta}\right)^{2}, \qquad \beta = \frac{\pi a \sin\theta}{\lambda}`)}</div>
      <p>中央亮带两侧伸到第一暗纹,所以在距离 <i>L</i> 的屏幕上它宽 <b>2λ<i>L</i>/<i>a</i></b>,是旁侧亮带的两倍宽;第一旁侧亮带的亮度只有中央的 ${(M.SIDE1 * 100).toFixed(1)}%。用氦氖激光(${S.lam} nm)、${S.ex.toFixed(2)} mm 的狭缝和 ${S.L.toFixed(2)} m 外的屏幕,中央亮带宽 ${M.SS_W.toFixed(1)} mm。</p>
      <p>图中狭缝从 ${S.hi} mm 变窄到 ${S.lo} mm,图样随之展开:开口越窄,光扩散得越宽。开口大小与光扩散角度之间的这种反比关系,正是衍射的核心。双缝的条纹(第 5 章)是这个图样里的细密刻线:缝宽决定包络,缝距决定包络里的条纹。</p>
    `,
    cam: { target: [ST.single, 3.8, 0], az: 0, el: 6, dist: 34 }, lit: 'central', look: {}, scene: 'single',
    fig: "单缝图样",
  },
  {
    kicker: '6.3', title: "圆孔与分辨率", sub: "瑞利判据",
    body: `
      <p class="lede">透镜或反射镜是一个圆形开口。透过它看远处的点光源,得到的不是一个点,而是一个<b>艾里斑</b>:一个明亮的圆盘,外围有微弱的圆环,它的第一暗环在</p>
      <div class="eq">${tex(String.raw`\sin\theta = 1.22\,\frac{\lambda}{D}`)}</div>
      <p>其中的 1.22 来自圆形的形状:它是贝塞尔函数 <i>J</i><sub>1</sub> 的第一个零点 ${M.FIRST_ZERO} 除以 π。</p>
      <p>两个点光源,比如两颗恒星或纸上的两个点,只有在它们的艾里斑不合并时才能分辨开。瑞利勋爵的判据:当一个的中心落在另一个的第一暗环上时,它们<b>刚好能分辨</b>。这时叠加后的光强在两个峰之间下降到约 ${(73.5).toFixed(1)}%。图中,间距从这个极限的 ${M.AI.lo} 倍扫到 ${M.AI.hi} 倍。</p>
      <p>人眼瞳孔宽 ${M.EYE.D * 1000} mm,在绿光(${M.EYE.lam * 1e9} nm)下:</p>
      <div class="eq">${tex(String.raw`\theta = 1.22\,\frac{${M.EYE.lam * 1e9} \times 10^{-9}\ \text{m}}{${M.EYE.D} \ \text{m}} = ${st(M.EYE_TH)}\ \text{rad}`)}</div>
      <p>约为 ${(M.EYE_TH * 180 / Math.PI * 60).toFixed(2)} 角分,接近眼睛实际的视力极限。哈勃空间望远镜的 ${M.HUBBLE.D} m 镜面达到 ${sci(M.HUBBLE_TH)} rad,即 ${(M.HUBBLE_TH * M.RAD2ARCSEC).toFixed(3)} 角秒:更大的望远镜不仅能看到更暗的光,也能看到更精细的细节。同样的极限使显微镜的分辨能力大约停在半个波长,也决定了读取蓝光光盘的激光光斑的大小。</p>
    `,
    cam: { target: [ST.airy, 1.6, 0], az: 0, el: 6, dist: 34 }, lit: 'sumAiry', look: {}, scene: 'airy',
    fig: "瑞利判据",
  },
  {
    kicker: '6.4', title: "衍射光栅", sub: "狭缝很多,方向很锐",
    body: `
      <p class="lede"><b>光栅</b>是大量等间距的狭缝(或刻槽),相邻间距为 <i>d</i>。只有在相邻狭缝的光程差是波长的整数倍的方向上,所有狭缝发出的波才同相:</p>
      <div class="eq">${tex(String.raw`d\sin\theta = m\lambda`)}</div>
      <p>条件和双缝相同,但有成千上万个光源时,亮线变得非常细,它们之间的光几乎完全抵消。每毫米 ${M.GR.lpmm} 条刻线的光栅,<i>d</i> = ${M.dOf(M.GR.lpmm).toFixed(0)} nm。绿色激光(532 nm)在一级时以 ${g532[0].toFixed(1)}° 射出,二级 ${g532[1].toFixed(1)}°,三级 ${g532[2].toFixed(1)}°;四级需要 sin θ > 1,所以不存在。</p>
      <p>每种波长有自己的角度,所以光栅就是一台分光计,比棱镜更线性、色散更大。图中刻线从每毫米 ${M.GR.lo} 条加密到 ${M.GR.hi} 条,各色的级次向外摆开。</p>
      <p>两个波长靠得多近仍能分开,由<b>分辨本领</b>决定,它等于被照亮的刻线数 <i>N</i> 乘以级次:</p>
      <div class="eq">${tex(String.raw`R = \frac{\lambda}{\Delta\lambda} = mN`)}</div>
      <p>要分开钠的两条黄线(${M.NA_D[0]} 和 ${M.NA_D[1]} nm),需要 <i>R</i> ≈ ${M.NA_R.toFixed(0)}:一级时至少要 ${M.linesNeeded(1)} 条刻线。CD 或 DVD 表面的彩虹光泽,是它的轨道间距在起反射光栅的作用。</p>
    `,
    cam: { target: [ST.grating + 4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'gAngle', look: {}, scene: 'grating',
    fig: "衍射光栅",
  },
  {
    kicker: '6.5', title: "X 射线衍射", sub: "把晶体当作光栅",
    body: `
      <p class="lede">X 射线的波长接近 0.1 nm,与固体中原子的间距相当。晶体中每一层原子面都会反射一点 X 射线束,只有在反射同相的角度上,这些反射才会叠加增强。</p>
      <p>从下一层面反射的光线要多走 2<i>d</i> sin θ,其中 θ 是从晶面量起的掠射角。要有强反射,这段光程必须是波长的整数倍,这就是<b>布拉格条件</b>(W. H. 布拉格和 W. L. 布拉格,1913 年):</p>
      <div class="eq">${tex(String.raw`2d\sin\theta = m\lambda`)}</div>
      <p>岩盐的立方晶胞边长为 ${M.NACL.a.toFixed(3)} nm,有一组晶面,间距为 ${M.NACL.d.toFixed(3)} nm。铜 Kα X 射线(λ = ${M.CU_KA} nm)在这组晶面上的反射角为</p>
      <div class="eq">${tex(String.raw`\theta_1 = \sin^{-1}\frac{${M.CU_KA}}{2(${M.NACL.d.toFixed(3)})} = ${M.braggAngle(1).toFixed(2)}^\circ, \qquad \theta_2 = ${M.braggAngle(2).toFixed(2)}^\circ`)}</div>
      <p>图中,射线的角度从 ${M.BR.lo}° 扫到 ${M.BR.hi}°,多走的路程(红色)在 ${M.braggAngle(1).toFixed(1)}° 时恰好增长一个整波长。反过来,测出的角度给出间距,间距给出结构:盐和金属中原子的排列,以及 1953 年 DNA 的双螺旋,都是这样弄清楚的。</p>
    `,
    cam: { target: [ST.bragg, -0.4, 0], az: 0, el: 6, dist: 42 }, lit: 'extra', look: {}, scene: 'bragg',
    fig: "布拉格反射",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const deg = x => `${x.toFixed(1)}°`;
export const PLATES = {
  gap: { text: "障碍物上的一条缝隙,宽度只有几个波长。在循环中它变窄又变宽。", facts: s => fx(s, 'huygens', c => [['a', `${M.gapOf(c).toFixed(1)} λ`]]) },
  plane: { text: "一列平面波到来:笔直的波峰,相隔一个波长。", facts: () => [] },
  spread: { text: "缝隙之后的波峰:中间保持笔直,在每个边缘处向阴影里弯曲。", facts: s => fx(s, 'huygens', c => [["第一暗纹在", `±${deg(M.spreadOf(M.gapOf(c)))}`]]) },
  wavelets: { text: "缝隙各点发出的惠更斯子波。每个子波扩展成半圆;新的波峰与它们全部相切。", facts: () => [] },
  slitPattern: { text: "1 m 外屏幕上的光强,氦氖激光通过单缝。", facts: s => fx(s, 'single', c => [['a', `${M.slitA(c).toFixed(3)} mm`], ['λ', `${S.lam} nm`]]) },
  darks: { text: "第一暗纹,即 a sin θ = ±λ 处:狭缝的两半相互抵消。", facts: s => fx(s, 'single', c => [['at', `±${M.darkY(1, M.slitA(c)).toFixed(2)} mm`]]) },
  central: { text: "中央亮带,宽 2λL/a:是每条旁侧亮带的两倍宽。", facts: s => fx(s, 'single', c => [['width', `${M.centralWidth(M.slitA(c)).toFixed(1)} mm`]]) },
  starA: { text: "第一个点光源的像:一个艾里斑和它微弱的圆环。", facts: () => [["第一暗环", "sin θ = 1.22 λ/D"]] },
  starB: { text: "第二个光源的像,形状相同,按两者的角间距平移。", facts: s => fx(s, 'airy', c => [['separation', `${M.sepOf(c).toFixed(2)} × 1.22λ/D`]]) },
  sumAiry: { text: "两个光强相加:探测器或视网膜接收到的结果。低于瑞利极限时,两峰之间的凹陷消失。", facts: s => fx(s, 'airy', c => { const sep = M.sepOf(c), dx = sep * M.FIRST_ZERO, mid = 2 * M.airy(dx / 2), peak = 1 + M.airy(dx); return [["两峰之间的凹陷", `峰值的 ${(mid / peak * 100).toFixed(0)}%`]]; }) },
  grating: { text: "一块衍射光栅:许多平行、等间距的狭缝。", facts: s => fx(s, 'grating', c => { const lp = M.gratingLines(c); return [["每毫米刻线数", lp.toFixed(0)], ['d', `${M.dOf(lp).toFixed(0)} nm`]]; }) },
  beamIn: { text: "白光,这里取三种颜色:蓝 450 nm,绿 532 nm,红 650 nm。", facts: () => [] },
  orders: { text: "各级次。在 0 级,所有颜色都直接穿过;在每个更高的级次,每种颜色按自己的角度射出。", facts: s => fx(s, 'grating', c => { const lp = M.gratingLines(c); return M.GR.lam.map(l => [`${l} nm,m = 1`, deg(M.orderAngle(1, l, lp))]); }) },
  gAngle: { text: "绿光的一级角,其中 sin θ = λ/d。", facts: s => fx(s, 'grating', c => [['θ₁', deg(M.orderAngle(1, 532, M.gratingLines(c)))]]) },
  crystal: { text: `岩盐,原子面间距 ${M.NACL.d.toFixed(3)} nm(钠和氯交替排列)。`, facts: () => [['d', `${M.NACL.d.toFixed(3)} nm`]] },
  xIn: { text: `铜 Kα X 射线,λ = ${M.CU_KA} nm。`, facts: s => fx(s, 'bragg', c => [['θ', deg(M.braggTheta(c))]]) },
  xOut: { text: "相继各晶面的反射。只有同相时才强烈叠加。", facts: s => fx(s, 'bragg', c => { const p = M.braggPath(M.braggTheta(c)); return [["2d sin θ", `${p.toFixed(2)} λ`], ["同相", Math.abs(p - Math.round(p)) < 0.05 && Math.round(p) > 0 ? 'yes' : 'no']]; }) },
  extra: { text: "下方光线多走的路程:入射时 d sin θ,出射时 d sin θ。", facts: s => fx(s, 'bragg', c => [["2d sin θ", `${(2 * M.NACL.d * Math.sin(M.braggTheta(c) * Math.PI / 180)).toFixed(4)} nm`]]) },
  glance: { text: "掠射角 θ,从晶面量起(不是像光学其他地方那样从法线量起)。", facts: s => fx(s, 'bragg', c => [['θ', deg(M.braggTheta(c))], ["m = 1 在", deg(M.braggAngle(1))]]) },
};
