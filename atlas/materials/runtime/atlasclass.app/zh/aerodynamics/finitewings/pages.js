// Chapter 4, page by page: finite wings. Tip vortices, downwash and induced drag, the spanwise lift, aspect ratio and
// the finite-wing lift slope. Every number from model.js (Prandtl's lifting-line theory, solved there).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const F = M.FLIGHT;

export const PAGES = [
  {
    kicker: "第 4 章", title: "有限翼展机翼", sub: "翼尖处发生了什么",
    body: `
      <p class="lede">第 2 章的翼型是一个没有尽头的机翼的切片。真实的机翼是有尽头的,在翼尖处,机翼下面较高的压强会绕到压强较低的上面去。</p>
      <p>这种绕流被带向下游,卷成一对<b>翼尖涡</b>:空气在每个翼尖外侧向上旋转,内侧向下旋转。它们拖在每架飞机后面几千米,强到空中交通管制要让飞机和前面更重的飞机保持间隔,等它们衰减。</p>
      <p>给机翼截面带来升力的环量不能就在翼尖处简单地结束:涡线不能在空气中中断(亥姆霍兹定理)。升力线理论把机翼想成沿翼展的一条<b>附着涡</b>,在每个翼尖处向后弯成拖出的涡,形成一个马蹄形。</p>
      <p class="hintline">蓝点随着两个涡流向下游。点击机翼,查看它的数值。</p>`,
    cam: { target: at('vortex', 2.4, 1.0, 0), az: -38, el: 22, dist: 23 }, lit: 'vortex', scene: 'vortex', look: {},
    fig: "拖着翼尖涡的机翼",
  },
  {
    kicker: '4.1', title: "下洗和诱导阻力", sub: "有限翼展机翼产生升力的代价",
    body: `
      <p class="lede">拖出的涡把机翼处的空气向下推:这就是<b>下洗</b> <i>w</i>。于是每个截面遇到的是向下倾斜了<b>诱导迎角</b> α<sub><i>i</i></sub> ≈ <i>w</i>/<i>V</i><sub>∞</sub> 的<b>局部相对来流</b>,它感受到的有效迎角变小了:</p>
      <div class="eq">${tex(String.raw`\alpha_\text{eff} = \alpha - \alpha_i`)}</div>
      <p>它的升力垂直于这个局部来流,所以向后倾斜了 α<sub><i>i</i></sub>。相对于自由来流来说,它有一个向后的分量:<b>诱导阻力</b>,这种阻力的存在,仅仅是因为翼展有限的机翼要产生升力。</p>
      <div class="eq">${tex(String.raw`D_i \approx L\,\alpha_i, \qquad C_{D,i} = \frac{C_L^2}{\pi e\, AR}`)}</div>
      <p>一架重 ${f(F.W / 1000, 0)} kN 的飞机,机翼 ${M.RECT.b} m × ${M.RECT.c} m,以 ${F.V} m/s(海平面)飞行,<i>C<sub>L</sub></i> = ${f(F.CL, 3)}。诱导迎角约为 ${f(F.ai / M.DEG, 2)}°,下洗速度接近 ${f(F.w, 1)} m/s,诱导阻力为 ${f(F.Di, 0)} N。</p>
      <p class="hintline">一个截面的侧视图。图中的角度画得比实际大五倍。</p>`,
    cam: { target: at('downwash', -1.0, 1.9), az: 0, el: 4, dist: 14 }, lit: 'downwash', scene: 'downwash', look: {},
    fig: "被下洗向后倾斜的升力",
  },
  {
    kicker: '4.2', title: "沿翼展的升力", sub: "椭圆分布的理想情形",
    body: `
      <p class="lede">升力在每个翼尖处降到零,在中间最大。它沿翼展如何分布,决定了下洗,而下洗决定了诱导阻力。</p>
      <p>普朗特证明,对于给定的翼展和升力,当升力按<b>椭圆</b>分布时,诱导阻力最小。这时下洗沿整个翼展都是相同的,并且</p>
      <div class="eq">${tex(String.raw`\alpha_i = \frac{C_L}{\pi AR}, \qquad C_{D,i} = \frac{C_L^2}{\pi AR}\quad (e = 1)`)}</div>
      <p>没有扭转的椭圆平面形状机翼就做到了这一点。其他任何形状的<b>翼展效率因子</b> <i>e</i> &lt; 1。对翼展和面积都相同的这两个机翼,用升力线理论求解,得到:</p>
      <table class="data">
        <tr><th>平面形状</th><th><i>e</i></th><th>α − α<sub>L0</sub> = ${f(M.ALPHA / M.DEG, 0)}° 时的 <i>C<sub>L</sub></i></th></tr>
        <tr><td>椭圆形</td><td>${f(M.ell.e, 3)}</td><td>${f(M.ell.CL, 3)}</td></tr>
        <tr><td>矩形,<i>AR</i> ${f(M.rect.AR, 2)}</td><td>${f(M.rect.e, 3)}</td><td>${f(M.rect.CL, 3)}</td></tr>
      </table>
      <p>矩形损失不大。把机翼做成梯形,几乎可以得到椭圆形的全部好处,而且容易制造得多。</p>
      <p class="hintline">红条:单位翼展的升力。蓝箭头:下洗,椭圆形下面是均匀的,矩形翼尖处最强。</p>`,
    cam: { target: at('distribution', 0, 1.9), az: -10, el: 24, dist: 18 }, lit: 'distribution', scene: 'distribution', look: {},
    fig: "椭圆形和矩形机翼",
  },
  {
    kicker: '4.3', title: "展弦比", sub: "又长又窄的机翼",
    body: `
      <p class="lede"><b>展弦比</b>衡量机翼有多长多窄:翼展的平方除以面积。</p>
      <div class="eq">${tex(String.raw`AR = \frac{b^2}{S}`)}</div>
      <p>诱导阻力与 1/<i>AR</i> 成正比:把同样的升力分摊到更长的翼展上,是把更多的空气更轻柔地向下推。两个面积都是 ${f(M.rect.S, 0)} m² 的矩形机翼:</p>
      <table class="data">
        <tr><th></th><th><i>AR</i></th><th><i>e</i></th><th><i>D<sub>i</sub></i>,${F.V} m/s,${f(F.W / 1000, 0)} kN</th></tr>
        <tr><td>${M.RECT.b} m × ${M.RECT.c} m</td><td>${f(M.rect.AR, 2)}</td><td>${f(M.rect.e, 3)}</td><td>${f(F.Di, 0)} N</td></tr>
        <tr><td>${M.GLIDER.b} m × ${M.GLIDER.c} m</td><td>${f(M.glider.AR, 0)}</td><td>${f(M.glider.e, 3)}</td><td>${f(F.DiG, 0)} N</td></tr>
      </table>
      <p>所以高性能滑翔机的展弦比达到 20 甚至更大;也所以诱导阻力在低速时最重要,因为那时 <i>C<sub>L</sub></i> 很大。翼尖小翼可以在不增加翼展的情况下,恢复一部分同样的好处。</p>`,
    cam: { target: at('aspect', 0.5, 2.3), az: -4, el: 5, dist: 22 }, lit: 'aspect', scene: 'aspect', look: {},
    fig: "面积相同,展弦比不同",
  },
  {
    kicker: '4.4', title: "有限翼展机翼的升力线斜率", sub: "机翼的升力比它的翼型小",
    body: `
      <p class="lede">因为下洗吃掉了一部分迎角,有限翼展机翼要产生同样的升力,需要比它的翼型更大的迎角。它的升力线斜率 <i>a</i> 比翼型的 <i>a</i><sub>0</sub> 小:</p>
      <div class="eq">${tex(String.raw`a = \frac{a_0}{1 + \dfrac{a_0}{\pi e\, AR}}`)}</div>
      <p>对于 <i>AR</i> = ${f(M.RECT.b / M.RECT.c, 2)} 的椭圆形机翼,每弧度是 ${f(M.slopeFormula(6.25), 2)},而翼型是 2π = ${f(M.A0, 2)}。矩形机翼的升力线理论给出:</p>
      <table class="data">
        <tr><th><i>AR</i></th><th><i>a</i>(每弧度)</th><th>每度</th></tr>
        ${M.SLOPES.map(s => `<tr><td>${s.AR}</td><td>${f(s.ll, 2)}</td><td>${f(s.ll * M.DEG, 4)}</td></tr>`).join('')}
        <tr><td>∞(翼型)</td><td>${f(M.A0, 2)}</td><td>${f(M.A0 * M.DEG, 4)}</td></tr>
      </table>
      <p>小展弦比机翼(战斗机、飞翼)需要大迎角才能产生升力;客机和滑翔机的斜率接近它们翼型的斜率。</p>`,
    cam: { target: at('slope', 0.35, 2.3), az: -4, el: 4, dist: 14.5 }, lit: 'slope', scene: 'slope', look: {},
    fig: "有限翼展机翼的升力线斜率",
  },
];

export const PLATES = {
  vortex: { text: `机翼下面的压强比上面高。在每个翼尖处,空气从下面绕到上面;机翼后面,这股绕流卷成两个反向旋转的涡,它们一边向后拖去,一边缓缓下沉。`,
    facts: () => [["从后面看的旋转", "翼尖外侧向上,内侧向下"], ["它们带着什么", "机翼的环量,进入尾迹"], ["它们的代价", "诱导阻力"]] },
  downwash: { text: `自由来流加上下洗,就是每个截面实际遇到的风。升力垂直于它,所以向后倾斜;它向后的分量就是诱导阻力。`,
    facts: () => [['C_L', f(F.CL, 3)], ["α_i ≈ C_L/(π AR)", `${f(F.ai / M.DEG, 2)}°`], ["下洗 w", `${f(F.w, 2)} m/s`], ['C_D,i', f(F.CDi, 5)], ['D_i', `${f(F.Di, 0)} N`]] },
  distribution: { text: `升力线理论用一条涡代替机翼,涡的强度 Γ 沿翼展变化;Γ 的每一处变化都会脱落一个拖出的涡,它们合起来形成下洗。椭圆分布的 Γ 使各处的下洗相同。`,
    facts: () => [["椭圆形:e", f(M.ell.e, 4)], ["矩形:e", f(M.rect.e, 4)], ["矩形:翼尖处/中心处的下洗", f(M.rect.w(M.RECT.b / 2 * 0.98) / M.rect.w(0), 2)], ["翼展相同,面积相同", `${M.RECT.b} m,${f(M.rect.S, 0)} m²`]] },
  aspect: { text: `两条曲线都是抛物线,C_L²/(π e AR);长机翼那条的斜率只有大约四分之一。这架轻型飞机在 C_L ≈ ${f(F.CL, 2)} 下飞行;减速或转弯时,C_L 以及诱导阻力会迅速增大。`,
    facts: s => { const CL = M.arCL(s.c); return [['C_L', f(CL, 3)], [`C_D,i,AR ${f(M.rect.AR, 2)}`, f(M.cdi(CL, M.rect.e, M.rect.AR), 5)], [`C_D,i,AR ${f(M.glider.AR, 0)}`, f(M.cdi(CL, M.glider.e, M.glider.AR), 5)]]; } },
  slope: { text: `每条线是一个矩形机翼的 C_L 随迎角的变化,来自升力线理论。红点沿 AR 6.25 那条线运动;灰线是翼型本身。`,
    facts: s => { const a = M.slopeA(s.c), ll = M.SLOPES.find(x => x.AR === 6.25).ll; return [["α − α_L0", `${f(a / M.DEG, 1)}°`], ["机翼 C_L (AR 6.25)", f(ll * a, 3)], ["翼型 c_l", f(M.A0 * a, 3)]]; } },
};
