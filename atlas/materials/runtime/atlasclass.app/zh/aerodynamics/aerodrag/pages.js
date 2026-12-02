// Chapter 3, page by page: drag. Pressure drag and skin friction; the boundary layer; laminar and turbulent friction;
// separation; streamlining; the drag crisis. Every number from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const e = (x, n = 2) => { const p = Math.floor(Math.log10(x)); return `${(x / 10 ** p).toFixed(n)} × 10<sup>${p}</sup>`; };
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const P = M.PLATE;

export const PAGES = [
  {
    kicker: "第 3 章", title: "阻力", sub: "压差阻力和表面摩擦",
    body: `
      <p class="lede">不考虑黏性的理想流动,对物体完全没有阻力。真实的空气有一点黏性,这种黏性通过两种方式产生阻力。</p>
      <p><b>表面摩擦</b>:空气在表面上擦过。<b>压差阻力</b>(也叫形状阻力):气流在物体后面分离,留下压强一直很低的尾迹,所以前面受的推力和后面受的推力不能平衡。</p>
      <p>同一块 1 m 见方的平板,在海平面 ${P.V} m/s 的风中(<i>q</i> = ${f(P.q, 1)} Pa):</p>
      <table class="data">
        <tr><th></th><th>主要来源</th><th>阻力</th></tr>
        <tr><td>正对来流</td><td>压差,<i>C<sub>D</sub></i> ≈ ${P.CD_NORMAL}</td><td>${f(P.Dn, 1)} N</td></tr>
        <tr><td>平行于来流</td><td>摩擦,两个面</td><td>${f(P.Df, 3)} N</td></tr>
      </table>
      <p>平行放置时约小 ${Math.round(P.ratio / 10) * 10} 倍。阻力的写法和升力一样,是一个系数乘以动压再乘以面积:</p>
      <div class="eq">${tex(String.raw`D = q_\infty S\, C_D`)}</div>
      <p class="hintline">阻力箭头:正对来流时每牛顿 8 cm;平行放置时要再长十倍才看得见。</p>`,
    cam: { target: at('kinds', 0.4, 1.5), az: -18, el: 12, dist: 16 }, lit: 'kinds', scene: 'kinds', look: {},
    fig: "同一块平板,正对来流和平行于来流",
  },
  {
    kicker: '3.1', title: "边界层", sub: "黏性起作用的地方",
    body: `
      <p class="lede">贴着表面的空气会粘在表面上:那里的速度为零(<b>无滑移条件</b>)。往外一点,速度就达到完整的来流速度。中间这层薄薄的、速度从零逐渐增大的空气就是<b>边界层</b>,几乎所有摩擦都发生在这里。</p>
      <p>在平板上,它从前缘处的零厚度开始,向下游逐渐变厚。层流时,它的厚度(到来流速度的 99% 处)按布拉休斯的结果是</p>
      <div class="eq">${tex(String.raw`\delta \approx \frac{5.0\,x}{\sqrt{Re_x}}, \qquad Re_x = \frac{\rho V x}{\mu}`)}</div>
      <p>所以它按 √<i>x</i> 增长。沿着 1 m 长的平板,在 ${P.V} m/s 的来流中,到后缘也只有 ${f(M.deltaLam(1) * 1000, 1)} mm(<i>Re</i> = ${e(P.Re)})。图中把它画得厚了 40 倍。</p>
      <p>边界层之外,流动几乎是理想的,所以上一章的无黏理论能把升力算对。在边界层之内,壁面上的壁面切应力 τ<sub><i>w</i></sub> = μ(∂<i>u</i>/∂<i>y</i>) 就是表面摩擦。</p>
      <p class="hintline">蓝色箭头:每个高度上的速度。红色探针沿板滑动,测量 δ。</p>`,
    cam: { target: at('layer', 0, 1.0), az: -10, el: 8, dist: 13.5 }, lit: 'layer', scene: 'layer', look: {},
    fig: "沿平板的边界层",
  },
  {
    kicker: '3.2', title: "层流和湍流", sub: "先是平滑的层,然后是涡",
    body: `
      <p class="lede">在前缘附近,边界层是<b>层流</b>:一层层平滑的空气相互滑过。再往后,小扰动不断增大,边界层变成<b>湍流</b>,里面充满涡。在光滑的平板上,这种变化叫<b>转捩</b>,大约发生在 <i>Re<sub>x</sub></i> = ${e(M.RE_CRIT, 0)} 处;表面粗糙或来流有扰动,转捩会来得更早。</p>
      <p>湍流边界层更厚,它的涡把高速空气带向壁面,所以那里的速度剖面更“饱满”,摩擦也更大。长度为 <i>L</i> 的整块平板的摩擦系数:</p>
      <div class="eq">${tex(String.raw`C_f = \frac{1.328}{\sqrt{Re_L}}\ \ \text{laminar}, \qquad C_f \approx \frac{0.074}{Re_L^{1/5}}\ \ \text{turbulent}`)}</div>
      <p>在 <i>Re<sub>L</sub></i> = 10⁶ 时:层流是 ${f(M.cfLam(1e6) * 1000, 2)} × 10⁻³,湍流是 ${f(M.cfTurb(1e6) * 1000, 2)} × 10⁻³,是层流的 ${f(M.cfTurb(1e6) / M.cfLam(1e6), 1)} 倍。真实的光滑平板在转捩点之前是层流,之后是湍流(红点)。</p>`,
    cam: { target: at('cf', 0.8, 2.0), az: -6, el: 5, dist: 21 }, lit: 'cf', scene: 'cf', look: {},
    fig: "摩擦系数随雷诺数的变化",
  },
  {
    kicker: '3.3', title: "分离", sub: "气流脱离表面时",
    body: `
      <p class="lede">绕到物体后部,压强又会升高,这是<b>逆压梯度</b>。自由流有足够的动量爬上这个坡,边界层深处的慢速空气却没有。它停住、倒流,气流就从表面<b>分离</b>,留下一片宽阔翻腾的尾迹。</p>
      <p>在理想流动中(左),圆柱周围的压强是 <i>C<sub>p</sub></i> = 1 − 4 sin²θ,前后一样,所以推力相互抵消:<i>c<sub>d</sub></i> = 0。</p>
      <p>在普通雷诺数下的真实流动中(右),边界层在 θ = ${f(M.CYL.sep / Math.PI * 180, 0)}° 附近分离,整个后半部都处在尾迹里,<i>C<sub>p</sub></i> ≈ ${f(M.CYL.cpBase, 1)}。前面仍在推,后面现在在拉。对这个简化的压强积分,得到 <i>c<sub>d</sub></i> = ${f(M.CD_REAL, 2)},接近长圆柱测得的 ≈ ${M.CD_CYL_MEASURED}:</p>
      <div class="eq">${tex(String.raw`c_d = \tfrac12 \oint C_p \cos\theta\, d\theta`)}</div>
      <p>分离也是机翼失速的原因:超过失速角后,边界层离开上表面。</p>`,
    cam: { target: at('separation', 0.6, 1.8), az: -4, el: 8, dist: 21 }, lit: 'separation', scene: 'separation', look: {},
    fig: "圆柱周围的理想流动和分离流动",
  },
  {
    kicker: '3.4', title: "流线型", sub: "让压强恢复",
    body: `
      <p class="lede">消除压差阻力的办法,是做一条长而缓缓收细的尾部。这样压强升高得足够慢,边界层几乎可以一直附着到末端,后部受到的向前推力几乎和前部受到的向后推力一样大。</p>
      <p>代价是表面积变大,摩擦也变大;但摩擦要小得多。一根流线型良好的支柱,阻力大约和直径约为它厚度十分之一的圆钢丝相当,这就是早期飞机上的支柱和拉线要加整流罩的原因,也是翼型长成现在这个样子的原因。</p>
      <p>对于机翼截面,两种阻力合在一起叫<b>型阻</b>,<i>c<sub>d</sub></i>:摩擦阻力加上分离造成的压差阻力。对真实的有限翼展机翼,升力还会带来另一种阻力(第 4 章)。</p>`,
    cam: { target: at('streamline', 0.4, 1.6), az: -6, el: 8, dist: 16 }, lit: 'streamline', scene: 'streamline', look: {},
    fig: "支柱和钢丝,阻力大致相同",
  },
  {
    kicker: '3.5', title: "阻力危机", sub: "高尔夫球为什么有凹坑",
    body: `
      <p class="lede">光滑球的阻力系数在很宽的雷诺数范围内都接近 ${f(M.cdSmooth(1e5), 2)},然后在 <i>Re</i> = 3 × 10⁵ 附近,降到大约四分之一。这就是<b>阻力危机</b>。</p>
      <p>在这之前,层流边界层很早就分离,在球最宽处之前,留下宽宽的尾迹。在这之后,边界层先变成湍流。湍流边界层的涡不断给壁面补充动量,所以它能贴着表面一直越过最宽处;尾迹变窄,压差阻力下降,尽管摩擦增大了。</p>
      <p>凹坑会让边界层提前变成湍流。一个高尔夫球(${f(M.GOLF.d * 1000, 1)} mm)以 ${M.GOLF.V} m/s 的速度击出,<i>Re</i> = ${e(M.GOLF.Re)},低于光滑球的危机点,但高于有凹坑球的危机点,所以凹坑大约使它的阻力减半,它飞得远得多。</p>
      <p class="hintline">曲线是根据测量趋势画的示意图,不是实际数据。灰色的尾迹在危机点之后变窄。</p>`,
    cam: { target: at('crisis', -0.4, 2.0), az: -6, el: 5, dist: 20 }, lit: 'crisis', scene: 'crisis', look: {},
    fig: "球的阻力系数随雷诺数的变化",
  },
];

export const PLATES = {
  kinds: { text: `正对来流时,空气在前面堆积(高压),在后面的尾迹中翻滚(低压)。平行于来流时,它只是擦过两个面。同一块平板,同样的风,阻力相差几百倍。`,
    facts: () => [["5 m/s 时的 q", `${f(P.q, 2)} Pa`], ["正对来流:C_D q S", `${P.CD_NORMAL} × ${f(P.q, 2)} × 1 = ${f(P.Dn, 1)} N`], ["平行于来流:2 C_f q S", `2 × ${f(M.cfLam(P.Re), 5)} × ${f(P.q, 2)} = ${f(P.Df, 3)} N`], ['Re_L', e(P.Re)]] },
  layer: { text: `每组箭头是某个位置上的速度剖面:壁面处为零,红色边缘处达到完整的 5 m/s。边界层越往后越厚,因为壁面的阻力要传到越来越多的空气里去。`,
    facts: s => { const x = M.probeX(s.c); return [["探针位置 x", `${f(x, 2)} m`], ['Re_x', e(M.reOf(M.PLATE.V, x))], ["δ = 5.0x/√Re_x", `${f(M.deltaLam(x) * 1000, 2)} mm`], ["壁面切应力 τ_w", `${f(M.tauW(x), 4)} Pa`]]; } },
  cf: { text: `蓝色曲线是层流平板,黑色曲线是从前缘起就是湍流的平板。真实的光滑平板一开始是层流;转捩之后,它比湍流曲线低一个 1700/Re。`,
    facts: s => { const Re = M.cfRe(s.c); return [['Re_L', e(Re)], ["层流 C_f", `${f(M.cfLam(Re) * 1000, 3)} × 10⁻³`], ["湍流 C_f", `${f(M.cfTurb(Re) * 1000, 3)} × 10⁻³`], ["光滑平板", `${f(M.cfPlate(Re) * 1000, 3)} × 10⁻³`]]; } },
  separation: { text: `箭头表示每个圆柱周围的 C_p,吸力处为红色。左边的分布前后镜像对称:没有阻力。右边的后半部处在尾迹中,吸力几乎均匀,圆柱被拉向下游。`,
    facts: () => [["理想 c_d", f(Math.abs(M.CD_IDEAL), 3)], ["分离角", `${f(M.CYL.sep / Math.PI * 180, 0)}°`], ["底部压强 C_p", f(M.CYL.cpBase, 1)], ["简化 c_d", f(M.CD_REAL, 2)], ["实测,长圆柱", `≈ ${M.CD_CYL_MEASURED}`]] },
  streamline: { text: `支柱的空气平滑地离开尾部,几乎不受扰动;钢丝虽然细,留下的尾迹却和它自己一样宽。两根红箭头等长:阻力大致相同。`,
    facts: () => [['strut', "几乎一直附着到尾部;主要是摩擦"], ['wire', "分离;主要是压差阻力"], ["阻力相等时的厚度比", `约 ${M.STRUT.ratio} : 1`]] },
  crisis: { text: `阻力箭头和尾迹沿着光滑球的曲线变化。越过危机点后,湍流边界层一直贴到球的后面,尾迹缩小,阻力下降约四分之三。`,
    facts: s => { const Re = M.crisisRe(s.c); return [["Re", e(Re)], ["光滑 C_D(示意)", f(M.cdSmooth(Re), 2)], ["有凹坑 C_D(示意)", f(M.cdDimpled(Re), 2)], ["高尔夫击球 Re", e(M.GOLF.Re)]]; } },
};
