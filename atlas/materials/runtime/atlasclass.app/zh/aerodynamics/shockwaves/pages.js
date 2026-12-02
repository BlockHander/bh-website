// Chapter 5, page by page: faster than sound. The Mach cone, the isentropic relations, the normal shock, the
// converging–diverging nozzle and the oblique shock. Every number from model.js (γ = 1.4; checked against NACA 1135).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const N = M.NORMAL, Z = M.NOZ, NS = M.NOSE;
const ob = m => M.oblique(m, M.WEDGE.theta);

export const PAGES = [
  {
    kicker: "第 5 章", title: "比声音更快", sub: "马赫锥",
    body: `
      <p class="lede">飞机扰动的每一点空气,都会以声速 <i>a</i> 发出一个压强波。在 1 马赫以下,波跑在前面,提醒前面的空气,空气在机翼到来之前就开始让开。</p>
      <p>在 1 马赫以上,飞机跑过了自己的波。波堆积在从机头向后拖出的一个锥面上,这就是<b>马赫锥</b>,前面的空气得不到任何预告。飞机飞行 <i>V t</i> 的时间里,波扩展 <i>a t</i>,所以锥的半顶角就是<b>马赫角</b>:</p>
      <div class="eq">${tex(String.raw`\sin\mu = \frac{a}{V} = \frac{1}{M}`)}</div>
      <p>在 2 马赫时,μ = ${f(M.machAngle(2) / M.DEG, 0)}°。第 1 章按 <i>M</i> 给流动分了类;本章讲的是大约 0.3 以上的部分,在这里空气的密度会随流动而变化。</p>
      <p class="hintline">蓝色圆环:声波,每个比上一个晚半秒发出。飞机从 ${f(M.CONE.lo, 1)} 马赫加速到 ${f(M.CONE.hi, 1)} 马赫,再回来。</p>`,
    cam: { target: at('cone', -1.6, 1.6, 0), az: 0, el: 12, dist: 27 }, lit: 'cone', scene: 'cone', look: {},
    fig: "运动声源发出的波",
  },
  {
    kicker: '5.1', title: "滞止和等熵关系", sub: "空气被压缩多少",
    body: `
      <p class="lede">让运动的空气平缓地停下来,它的动能变成热。它达到的温度是<b>滞止温度</b> <i>T</i><sub>0</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{T_0}{T} = 1 + \frac{\gamma - 1}{2}M^2`)}</div>
      <p>如果没有热量损失,也没有摩擦(<b>等熵</b>过程),压强和密度就按这个比值的幂次变化,空气的 γ = 1.4:</p>
      <div class="eq">${tex(String.raw`\frac{p_0}{p} = \left(\frac{T_0}{T}\right)^{\gamma/(\gamma-1)}, \qquad \frac{\rho_0}{\rho} = \left(\frac{T_0}{T}\right)^{1/(\gamma-1)}`)}</div>
      <p>在 <i>M</i> = 0.3 时,密度与滞止值相差不到 ${f((1 - 1 / M.r0r(0.3)) * 100, 0)}%,所以更慢的流动被当作不可压缩流动处理。在 <i>M</i> = 1 时,<i>p</i>/<i>p</i><sub>0</sub> = ${f(1 / M.p0p(1), 3)}。</p>
      <p>在 11 km 高度,2 马赫时,空气是 ${f(NS.T, 0)} K,在机头处被止住的空气是 ${f(NS.T0, 0)} K(${f(NS.T0 - 273.15, 0)} °C)。这种加热就是协和式客机的机头在巡航时会发热的原因。</p>`,
    cam: { target: at('isentropic', -0.2, 2.2), az: 0, el: 4, dist: 20 }, lit: 'isentropic', scene: 'isentropic', look: {},
    fig: "静值与滞止值之比,随马赫数变化",
  },
  {
    kicker: '5.2', title: "正激波", sub: "一步就从超声速变成亚声速",
    body: `
      <p class="lede">超声速的空气必须减速,又没有任何预告时,它会一下子完成,通过一道<b>激波</b>,厚度只有几个分子平均自由程(海平面处小于一微米)。</p>
      <p>质量、动量和能量都直接穿过<b>正激波</b>(垂直于流动)。解出这三个平衡,只需要 <i>M</i><sub>1</sub>,就能得到波后的一切:</p>
      <div class="eq">${tex(String.raw`M_2^2 = \frac{1 + \frac{\gamma-1}{2}M_1^2}{\gamma M_1^2 - \frac{\gamma-1}{2}}, \qquad \frac{p_2}{p_1} = 1 + \frac{2\gamma}{\gamma+1}\left(M_1^2 - 1\right)`)}</div>
      <table class="data">
        <tr><th><i>M</i><sub>1</sub></th><th><i>M</i><sub>2</sub></th><th><i>p</i><sub>2</sub>/<i>p</i><sub>1</sub></th><th><i>T</i><sub>2</sub>/<i>T</i><sub>1</sub></th><th><i>p</i><sub>02</sub>/<i>p</i><sub>01</sub></th></tr>
        ${M.SHOCK_TABLE.map(m => { const s = M.shock(m); return `<tr><td>${m}</td><td>${f(s.M2, 3)}</td><td>${f(s.p, 2)}</td><td>${f(s.T, 3)}</td><td>${f(s.p0, 3)}</td></tr>`; }).join('')}
      </table>
      <p>波后的流动总是亚声速。最后一列是代价:总压损失了,激波是<b>波阻</b>的来源。弱激波损失很小;在 3 马赫时,损失了三分之二以上。</p>
      <p class="hintline">点比空气慢 ${f(1 / N.k, 0)} 倍:在 2 马赫时,空气以 ${f(N.u1, 0)} m/s 到达,以 ${f(N.u2, 0)} m/s 离开,挤得近了 ${f(N.s.r, 2)} 倍。</p>`,
    cam: { target: at('normal', 0, 1.7), az: -12, el: 14, dist: 19 }, lit: 'normal', scene: 'normal', look: {},
    fig: "2 马赫时的正激波",
  },
  {
    kicker: '5.3', title: "收缩–扩张喷管", sub: "火箭如何达到超声速",
    body: `
      <p class="lede">在亚声速流动中,变窄的管道使空气加速,就像<a href="/atlas/atlas/zh/physics/fluids/">流体</a>一章中那样。在超声速流动中则相反:空气膨胀得太快,于是变宽的管道反而使它加速。</p>
      <div class="eq">${tex(String.raw`\frac{dA}{A} = \left(M^2 - 1\right)\frac{du}{u}`)}</div>
      <p>所以要达到超声速,空气必须挤过一个最窄的地方,即<b>喉部</b> <i>A</i>*,恰好在 1 马赫,然后变宽。每个位置的马赫数只取决于那里的面积:</p>
      <div class="eq">${tex(String.raw`\frac{A}{A^*} = \frac{1}{M}\left[\frac{2}{\gamma+1}\left(1 + \frac{\gamma-1}{2}M^2\right)\right]^{\frac{\gamma+1}{2(\gamma-1)}}`)}</div>
      <p>每个面积比有两个解,一个亚声速,一个超声速。这个喷管在出口处张开到 ${f(Z.exit, 1)} <i>A</i>*:来自 ${Z.T0} K 储气室的空气,以 ${f(Z.Me, 2)} 马赫和 ${f(Z.ue, 0)} m/s 离开,冷却到 ${f(Z.Te, 0)} K,压强是储气室压强的 ${f(Z.pe * 100, 1)}%。火箭发动机和超声速风洞就是这样工作的。</p>
      <p class="hintline">点被放慢了 400 倍。蓝:亚声速;红:超声速。</p>`,
    cam: { target: at('nozzle', 1.3, 2.0), az: 0, el: 8, dist: 25 }, lit: 'nozzle', scene: 'nozzle', look: {},
    fig: "亚声速进入,喉部声速,超声速流出",
  },
  {
    kicker: '5.4', title: "斜激波", sub: "使超声速流动转向",
    body: `
      <p class="lede">遇到楔形体的超声速气流,通过一道向后倾斜的激波,转过楔角 θ,激波的倾斜角叫<b>激波角</b> β。只有垂直于激波的那部分速度 <i>M</i><sub>1</sub> sin β,经过的是正激波;沿着激波的那部分原样通过。</p>
      <div class="eq">${tex(String.raw`\tan\theta = 2\cot\beta\,\frac{M_1^2\sin^2\beta - 1}{M_1^2\left(\gamma + \cos 2\beta\right) + 2}`)}</div>
      <table class="data">
        <tr><th><i>M</i><sub>1</sub>,θ = 10°</th><th>β</th><th><i>M</i><sub>2</sub></th><th><i>p</i><sub>2</sub>/<i>p</i><sub>1</sub></th></tr>
        ${[1.6, 2, 3].map(m => { const o = ob(m); return `<tr><td>${m}</td><td>${f(o.beta / M.DEG, 1)}°</td><td>${f(o.M2, 2)}</td><td>${f(o.p, 2)}</td></tr>`; }).join('')}
      </table>
      <p>波后的流动仍然是超声速,损失比通过正激波小得多。流动越快,激波越接近马赫角。如果流动转得太大(在 1.6 马赫时超过 ${f(14.65, 1)}°),就没有附体激波能成立:它会脱离机头,成为弯曲的<b>脱体激波</b>。这就是超声速飞机有尖尖的机头和薄薄的机翼的原因。</p>`,
    cam: { target: at('oblique', 0.3, 1.6), az: 0, el: 10, dist: 21 }, lit: 'oblique', scene: 'oblique', look: {},
    fig: "10° 楔形体上的斜激波",
  },
];

export const PLATES = {
  cone: { text: `每个圆环是一个压强波,以声速向外扩展,又被流过的空气带向后方。在 1 马赫以下,圆环一个套着一个;在 1 马赫以上,它们沿两条线重叠,这就是锥面,锥外的空气还什么都没有听到。`,
    facts: s => { const Mn = M.coneM(s.c); return [["马赫数", f(Mn, 2)], ["马赫角 μ = asin(1/M)", Mn > 1 ? `${f(M.machAngle(Mn) / M.DEG, 1)}°` : "无(亚声速)"], ["2 马赫时", '30°']]; } },
  isentropic: { text: `每条曲线是静值与滞止值之比:运动的空气所具有的量,占平缓停下来时所具有的量的几分之几。温度下降最少,密度下降更多,压强下降最多。`,
    facts: s => { const Mn = M.isenM(s.c); return [['M', f(Mn, 2)], ['T/T₀', f(1 / M.T0T(Mn), 3)], ['p/p₀', f(1 / M.p0p(Mn), 3)], ['ρ/ρ₀', f(1 / M.r0r(Mn), 3)]]; } },
  normal: { text: `激波是一个跳变:空气在比图中画的薄得多的一层里被压缩、加热、减速。质量守恒,所以两边的 ρu 相同,点按密度比聚拢。`,
    facts: () => [["M₁ → M₂", `${N.M1} → ${f(N.s.M2, 3)}`], ['p₂/p₁', f(N.s.p, 2)], ["ρ₂/ρ₁ = u₁/u₂", f(N.s.r, 3)], ['T₂/T₁', f(N.s.T, 4)], ["保持的总压", `${f(N.s.p0 * 100, 1)}%`]] },
  nozzle: { text: `一旦喉部达到声速,每个位置的马赫数就只由面积决定。图版画出面积–马赫数关系的两个分支;喷管进口沿亚声速分支,出口沿超声速分支。`,
    facts: () => [['inlet', `3 A*,M ${f(Z.Mi, 3)}`], ['throat', "A*,M 1"], ['exit', `${f(Z.exit, 1)} A*,M ${f(Z.Me, 3)}`], ["出口速度", `${f(Z.ue, 0)} m/s`], ["出口温度", `${f(Z.Te, 1)} K`]] },
  oblique: { text: `在激波上游,空气对楔形体一无所知;到了激波处,它一下子转过 θ,然后平行于表面流动。`,
    facts: s => { const Mn = M.wedgeM(s.c), o = ob(Mn); return [['M₁', f(Mn, 2)], ['β', `${f(o.beta / M.DEG, 1)}°`], ["马赫角", `${f(M.machAngle(Mn) / M.DEG, 1)}°`], ['M₂', f(o.M2, 2)], ['p₂/p₁', f(o.p, 2)]]; } },
};
