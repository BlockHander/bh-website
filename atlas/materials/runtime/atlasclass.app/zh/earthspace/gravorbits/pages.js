// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
// by position, not by name: the translated build renames the planets
const [MERCURY, VENUS, EARTH, MARS] = M.PLANETS;

export const PAGES = [
  {
    kicker: "第 3 章", title: "轨道与引力", sub: "行星、卫星和人造卫星如何运动,以及为什么",
    body: `
      <p class="lede">行星并不是以恒定的速度做圆周运动。1600 年代初,约翰内斯·开普勒根据第谷·布拉赫对火星的仔细观测,发现了每颗行星都遵循的三条规律。几十年后,艾萨克·牛顿证明这三条都来自同一个原因:引力。</p>
      <p>图中显示了一颗在被拉长的轨道上运行的行星。它飞速掠过太阳附近,在远端则缓慢爬行,然而从太阳到行星的连线在每一段相等的时间里扫过的面积都相同:靠近太阳的红色扇形和远处的蓝色扇形,各是在轨道的十分之一周期内扫过的。</p>
      <p>支配太阳系的同样的定律使月球保持在它的轨道上,使卫星留在头顶,而且借助它们,我们能称出太阳的质量。</p>`,
    cam: { target: [ST.areas + 1, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'near', look: {}, scene: 'areas',
    fig: "相等时间扫过相等面积",
  },
  {
    kicker: '3.1', title: "开普勒第一定律", sub: "每条轨道都是椭圆,太阳位于一个焦点上",
    body: `
      <p class="lede"><b>椭圆</b>是用一圈绳子套在两个钉子上画出的形状:到两个钉子(即<b>焦点</b>)的距离之和保持不变,为 ${tex.inline(String.raw`r_1 + r_2 = 2a`)},其中 <i>a</i> 是<b>半长轴</b>,即最长宽度的一半。</p>
      <p><b>开普勒第一定律:</b>每颗行星都沿椭圆运动,太阳位于一个焦点上。另一个焦点是空的。最近的点是<b>近日点</b>,距离为 ${tex.inline(String.raw`a(1-e)`)};最远的点是<b>远日点</b>,距离为 ${tex.inline(String.raw`a(1+e)`)}。</p>
      <p><b>偏心率</b> <i>e</i> 衡量椭圆被拉长的程度,从 0(圆)趋向 1。图中轨道的 <i>e</i> = ${M.ELL.e}。真实行星的轨道几乎都接近圆:</p>
      <table class="data">
        <tr><th>轨道</th><th>偏心率</th></tr>
        ${[VENUS, EARTH, MARS, MERCURY].map(p => `<tr><td>${p[0]}</td><td>${p[3]}</td></tr>`).join('')}
        <tr><td>哈雷彗星</td><td>${M.HALLEY.e}</td></tr>
      </table>
      <p><b>例子。</b>地球轨道的 <i>a</i> = 1 AU(${sci(M.AU, 3)} m),<i>e</i> = ${EARTH[3]}。1 月初在近日点时,它距太阳 ${F(M.EARTH_PERI, 3)} AU,约 ${F(M.PERI_KM)} 百万 km;7 月初在远日点时为 ${F(M.EARTH_APH, 3)} AU,约 ${F(M.APH_KM)} 百万 km。这约 3% 的差别并不是造成季节的原因:地球在北半球的冬天离太阳最近。季节来自地轴的倾斜。</p>`,
    cam: { target: [ST.ellipse - 0.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'string', look: {}, scene: 'ellipse',
    fig: "椭圆及其焦点",
  },
  {
    kicker: '3.2', title: "开普勒第二定律", sub: "相等时间内扫过相等面积",
    body: `
      <p class="lede"><b>开普勒第二定律:</b>从太阳到行星的连线在相等的时间间隔内扫过相等的面积。</p>
      <p><b>图中。</b>两个扇形都是连线在轨道十分之一周期内扫过的面积。在太阳附近,连线很短,所以行星必须走过很长一段轨道才能扫过这么大的面积;在远处,连线很长,走一小段就够了。因此行星在近日点运动最快,在远日点最慢(箭头表示它的速度)。</p>
      <p>它最快速度与最慢速度之比是</p>
      <div class="eq">${tex(String.raw`\frac{v_{\text{perihelion}}}{v_{\text{aphelion}}} = \frac{r_{\text{aphelion}}}{r_{\text{perihelion}}} = \frac{1 + e}{1 - e}`)}</div>
      <p>对图中的轨道(<i>e</i> = ${M.AREA.e})来说,这是 ${F(M.SPEED_RATIO(M.AREA.e))}:在太阳附近快四倍。对地球来说它只有 ${F(M.EARTH_V_RATIO, 3)},相差约 ${Math.round(100 * (M.EARTH_V_RATIO - 1))}%。沿着很长的椭圆运行的彗星几周内就飞快地绕过太阳,却要在远处度过数十年。</p>
      <p><b>为什么。</b>太阳的拉力始终直指太阳,所以它能使行星加速或减速,却不能使它绕太阳扭转。因此行星的角动量保持不变,这就等价于相等时间内扫过相等面积。行星向近日点下落时会加速,就像球滚下山坡一样。</p>`,
    cam: { target: [ST.areas + 1, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'planet2', look: {}, scene: 'areas',
    fig: "相等时间扫过相等面积",
  },
  {
    kicker: '3.3', title: "开普勒第三定律", sub: "轨道越大,周期越长,遵循一条规律",
    body: `
      <p class="lede"><b>开普勒第三定律:</b>行星公转周期的平方与其半长轴的立方成正比。<i>T</i> 以年为单位,<i>a</i> 以 AU 为单位,对于任何绕太阳运行的物体,</p>
      <div class="eq">${tex(String.raw`T^2 = a^3`)}</div>
      <table class="data">
        <tr><th>行星</th><th><i>a</i>(AU)</th><th><i>T</i>(年)</th><th><i>T</i>² ÷ <i>a</i>³</th></tr>
        ${M.PLANETS.map(([n, a, T]) => `<tr><td>${n}</td><td>${a}</td><td>${T}</td><td>${F(T * T / a ** 3, 3)}</td></tr>`).join('')}
      </table>
      <p><b>图中</b>把这些数据画在双对数坐标纸上,定律在这里变成一条斜率为 3/2 的直线(因为 log <i>T</i> = 1.5 log <i>a</i>)。每颗行星都落在这条线上。</p>
      <p><b>例子。</b>火星轨道的宽度(即半长轴)是 ${MARS[1]} AU,所以它的一年是 ${tex.inline(String.raw`${MARS[1]}^{3/2} \approx ${F(M.third(MARS[1]), 2)}`)} 个地球年,与测得的 ${MARS[2]} 非常接近。一颗在 ${M.EX3.a} AU 处运行的小行星需要 ${tex.inline(String.raw`${M.EX3.a}^{3/2} = ${M.third(M.EX3.a)}`)} 年。</p>
      <p>对任何绕同一个中心天体运行的物体,这条规律都成立:木星的卫星遵循它们自己的 <i>T</i>² ∝ <i>a</i>³,只是常数不同,因为这个常数取决于中心天体的质量(第 3.4 页)。</p>`,
    cam: { target: [ST.third, 0.3, 0], az: 0, el: 4, dist: 29 }, lit: 'law', look: {}, scene: 'third',
    fig: "开普勒第三定律",
  },
  {
    kicker: '3.4', title: "牛顿万有引力定律", sub: "三条定律背后的同一种力",
    body: `
      <p class="lede">牛顿提出,每个质量都吸引其他每个质量,力的大小与两个质量成正比,与它们中心之间距离的平方成反比:</p>
      <div class="eq">${tex(String.raw`F = \frac{G M m}{r^2}, \qquad G = ${sciT(M.G, 3)}\ \text{N}\,\text{m}^2/\text{kg}^2`)}</div>
      <p><b>图中。</b>两个质量以大小相等、方向相反的力相互吸引(牛顿第三定律)。当它们彼此远离时,力迅速减小:距离为两倍时,力是原来的四分之一,三倍时是九分之一,如下面的曲线所示。</p>
      <p><b>例子。</b>太阳(${sci(M.M_SUN, 3)} kg)和地球(${sci(M.M_EARTH, 3)} kg)相距 ${sci(M.AU, 3)} m,相互吸引的力约为 ${sci(M.F_SUN_EARTH)} N。一名质量为 ${M.W_EX.kg} kg 的学生在地球表面,距地心 ${k(M.R_E)} km,受到的引力是 ${k(M.WEIGHT)} N:这就是他的重量。</p>
      <p><b>从牛顿到开普勒。</b>对圆形轨道,引力提供向心力 ${tex.inline(String.raw`GMm/r^2 = m v^2/r`)},速度等于周长除以周期 ${tex.inline(String.raw`v = 2\pi r/T`)}。把两者合起来得到</p>
      <div class="eq">${tex(String.raw`T^2 = \frac{4\pi^2}{GM}\, r^3`)}</div>
      <p>这就是开普勒第三定律,其中的常数由中心质量 <i>M</i> 决定。反过来看,任何一条轨道都能称出它所绕天体的质量。地球的轨道(<i>r</i> = 1 AU,<i>T</i> = 1 年 = ${sci(M.YEAR, 3)} s)给出太阳的质量:</p>
      <div class="eq">${tex(String.raw`M = \frac{4\pi^2 r^3}{G T^2} \approx ${sciT(M.M_SUN_CALC)}\ \text{kg}`)}</div>`,
    cam: { target: [ST.newton, -0.6, 0], az: 0, el: 4, dist: 26 }, lit: 'forces', look: {}, scene: 'newton',
    fig: "两个质量之间的引力",
  },
  {
    kicker: '3.5', title: "卫星与月球", sub: "绕着地球下落",
    body: `
      <p class="lede">人造卫星总是在向地球下落,但它向侧面运动得非常快,以致地球表面在它下方弯曲着离开的速度和它下落的速度一样快。对半径为 <i>r</i>(从地心量起)的圆轨道,引力决定了速度和周期:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{GM}{r}}, \qquad T = \frac{2\pi r}{v}`)}</div>
      <p>对地球,<i>GM</i> = ${sci(M.GM_E, 3)} m³/s²。</p>
      <p><b>低轨道。</b>国际空间站飞行在约 ${M.ISS.alt} km 的高度,所以 <i>r</i> = ${k(M.R_E)} + ${M.ISS.alt} = ${k(M.ISS_R)} km。它以 ${F(M.ISS_V / 1000, 2)} km/s 的速度运动,绕一圈需要 ${F(M.ISS_T / 60)} 分钟,每天约绕 ${F(M.SIDEREAL_DAY / M.ISS_T)} 圈。</p>
      <p><b>地球同步轨道。</b>在赤道上空、沿地球自转方向、每个恒星日(${k(M.SIDEREAL_DAY)} s)绕一圈的卫星,会停留在同一个地点的上空。开普勒第三定律决定了它的半径:</p>
      <div class="eq">${tex(String.raw`r = \left(\frac{GM\,T^2}{4\pi^2}\right)^{1/3} \approx ${k(M.GEO_R)}\ \text{km}`)}</div>
      <p>高出地面约 ${k(M.GEO_ALT)} km。气象卫星和电视卫星就位于那里,速度只有 ${F(M.GEO_V / 1000, 2)} km/s。<b>图中</b>是按比例画的:空间站紧贴着地球上方掠过,而地球同步卫星随着赤道上的蓝点一起转动。</p>
      <p>月球遵循同样的定律,距离 ${k(M.MOON.a)} km,每 ${M.MOON.T} 天绕一圈。轨道越高,速度总是越慢,周期也越长。</p>`,
    cam: { target: [ST.sats, 0, 0], az: 0, el: 8, dist: 46 }, lit: 'geo', look: {}, scene: 'sats',
    fig: "绕地球的两条轨道,按比例画出",
  },
];

export const PLATES = {
  // 3.1
  orbit: { text: "一个椭圆,画得比行星的轨道扁得多,以便显示出它的形状。", facts: () => [['eccentricity', `${M.ELL.e}`]] },
  sun: { text: "太阳位于椭圆的一个焦点上。另一个焦点只是空间中的一个点。", facts: () => [] },
  planet: { text: "行星。它到两个焦点的距离之和始终是同样的长度,2a。", facts: s => { const p = M.kepler(M.frac(s.c / M.ELL.run), M.ELL.e), r1 = Math.hypot(p.x, p.y), r2 = Math.hypot(p.x + 2 * M.ELL.e, p.y); return [['r₁', `${F(r1, 2)} a`], ['r₂', `${F(r2, 2)} a`], ["r₁ + r₂", `${F(r1 + r2, 2)} a`]]; } },
  string: { text: "一圈绳子套在两个钉子上,画出的正是这个形状:绳子的长度从不改变。", facts: () => [] },
  // 3.2
  orbit2: { text: "偏心率为 0.6 的轨道,大约是一些彗星轨道的形状。", facts: () => [] },
  near: { text: "在近日点附近,轨道十分之一周期内扫过的面积:半径短,弧线长。", facts: () => [['time', "周期的 1/10"]] },
  far: { text: "在远日点附近,轨道十分之一周期内扫过的面积:半径长,弧线短。面积相同。", facts: () => [['time', "周期的 1/10"]] },
  planet2: { text: "行星向太阳下落时加速,远离太阳攀升时减速。", facts: s => { const r = M.rAt(M.frac(s.c / M.AREA.run), M.AREA.e); return [['distance', `${F(r, 2)} a`], ['speed', `平均值的 ${F(M.speed(r), 2)} ×`]]; } },
  // 3.3
  law: { text: "T² = a³(年,AU)。在双对数坐标纸上,它是一条斜率为 3/2 的直线。", facts: () => [] },
  planets: { text: "八大行星,每颗都恰好落在这条线上。", facts: () => M.PLANETS.map(([n, a, T]) => [n, `${a} AU,${T} yr`]) },
  probe3: { text: "任何绕太阳运行的天体,从近地小行星到遥远的彗星。", facts: s => { const a = M.probeA(s.c); return [['a', `${F(a, 2)} AU`], ['T', `${F(M.third(a), 2)} yr`]]; } },
  // 3.4
  masses: { text: "任意两个质量。每个都受到同样大小的、指向对方的拉力。", facts: s => [['separation', `${F(M.rNow(s.c), 2)} × 初始值`]] },
  forces: { text: "引力:大小相等,方向相反,按 1/r² 减小。", facts: s => [['force', `${F(1 / M.rNow(s.c) ** 2, 2)} × 初始值`]] },
  curve: { text: "F 对 r 的关系:一条平方反比曲线。", facts: () => [["在 2r 处", '1/4'], ["在 3r 处", '1/9']] },
  // 3.5
  earth: { text: "地球,与两条轨道按同一比例画出。", facts: () => [['radius', `${k(M.R_E)} km`], ['GM', `${sci(M.GM_E, 3)} m³/s²`]] },
  iss: { text: "国际空间站,在近地轨道上。", facts: () => [['altitude', `约${M.ISS.alt}公里`], ['speed', `${F(M.ISS_V / 1000, 2)} km/s`], ['period', `${F(M.ISS_T / 60)} min`]] },
  geo: { text: "地球同步卫星:每个恒星日绕一圈,所以它悬在赤道上的一点上方。(图中空间站每天绕" + M.ISS_LAPS + " 圈;实际约为" + F(M.SIDEREAL_DAY / M.ISS_T) + '.)', facts: () => [['radius', `${k(M.GEO_R)} km`], ['altitude', `${k(M.GEO_ALT)} km`], ['speed', `${F(M.GEO_V / 1000, 2)} km/s`]] },
};
