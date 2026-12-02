// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const L = Object.fromEntries(M.LAYERS.map(l => [l.key, l]));

export const PAGES = [
  {
    kicker: "第 5 章", title: "地球内部与板块构造", sub: "一颗炽热、分层、表面不断运动的行星",
    body: `
      <p class="lede">你脚下的地面看起来一动不动,但地球是一台热机。内部的热量使地幔缓慢翻腾,这种运动带着它外壳的各块板块在地表移动,开辟海洋、抬起山脉,并引发地震和火山。</p>
      <p>图中把地球剖开。薄薄的岩石<b>地壳</b>坐落在厚厚的<b>地幔</b>上;中心是由铁和镍组成的<b>地核</b>,外层是液态(红色),内层是固态。没有人钻得比约 12 km 更深;我们对深部内部所知的几乎一切,都来自穿过它的地震波。</p>
      <p>本章从这种结构讲起,再讲推动板块的对流、板块相遇的地方会发生什么,以及地球内部和表面的各种过程如何在差别极大的时间和距离尺度上共同塑造陆地。</p>`,
    cam: { target: [ST.layers, 0, 0], az: 18, el: 14, dist: 45 }, lit: 'outer', look: {}, scene: 'layers',
    fig: "地球内部",
  },
  {
    kicker: '5.1', title: "地球内部", sub: "地壳、地幔、外核和内核",
    body: `
      <p class="lede">地球按密度分层:最重的物质在行星年轻而炽热时沉到了中心,最轻的则升到了顶部。</p>
      <table class="data">
        <tr><th>圈层</th><th>深度(km)</th><th>状态</th><th>密度(g/cm³)</th></tr>
        ${M.LAYERS.map(l => `<tr><td>${l.name}</td><td>${k(l.top)}–${k(l.bot)}</td><td>${l.state}</td><td>${l.rho}</td></tr>`).join('')}
      </table>
      <p>地壳很薄:在大陆下平均约 ${L.crust.bot} km(高山下可达约 70 km),在海洋下约 ${M.OCEAN_CRUST} km。图中把它画成实际厚度的四倍,否则就看不出来了。地壳和地幔坚硬的顶部一起组成<b>岩石圈</b>,厚约 ${M.LITHO} km,它被分裂成若干板块。</p>
      <p><b>致密的内部。</b>地球的质量 ${(M.M_E / 1e24).toFixed(3)} × 10<sup>24</sup> kg 除以它的体积(半径 <i>R</i> = ${k(M.R_E)} km),得到它的平均密度:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{M}{\tfrac{4}{3}\pi R^3} \approx ${F(M.RHO_AVG, 2)}\ \text{g/cm}^3`)}</div>
      <p>这大约是地壳岩石密度(${M.RHO_CRUST} g/cm³)的两倍,所以深部内部一定密度大得多:是一个铁核,就像太阳系诞生时遗留下来的铁陨石一样。</p>
      <p><b>热量。</b>温度随深度升高,中心约为 ${L.inner.T.replace('about ', '')},接近太阳表面的温度。外核是液态的,其中熔融铁的流动产生了地球的<b>磁场</b>(移动的红色小点),磁场保护地表免受太阳风的侵袭。内核保持固态,因为那里的压力极高。</p>`,
    cam: { target: [ST.layers, 0, 0], az: 18, el: 14, dist: 45 }, lit: 'outer', look: {}, scene: 'layers',
    fig: "地球的圈层",
  },
  {
    kicker: '5.2', title: "地震波揭示内部", sub: "地震如何让我们看到行星内部",
    body: `
      <p class="lede">地震把波送过整个地球。<b>P 波</b>(初波)沿传播方向推拉岩石,就像声音一样;它们最快,能穿过固体、液体和气体。<b>S 波</b>(次波)使岩石左右摇晃;它们较慢,只能在固体中传播。</p>
      <p><b>图中。</b>波从顶部的地震处出发。离地震最远 ${M.SHADOW.s}° 以内的地震仪能记录到 P 波和 S 波。超过 ${M.SHADOW.s}° 就完全收不到 S 波:它们的路径上有某种东西是液态的。这就是 <b>S 波阴影区</b>,它的大小给出了液态外核的半径,约 ${k(M.CMB_R)} km。P 波确实能穿过地核,但进入时会减速并弯折,留下一个从 ${M.SHADOW.p0}° 到 ${M.SHADOW.p1}° 的环带,几乎收不到直达的 P 波:这就是 <b>P 波阴影区</b>。该区域内微弱的 P 波是被某种固态的东西反射回来的,1936 年揭示了内核的存在(英厄·莱曼)。</p>
      <p>随着岩石在深处变得更致密,波也会加速并弯折,这就是它们的路径弯曲的原因。对数千个台站上的数千次地震计时,使地震学家能绘制出 3D 的内部图像。</p>
      <p><b>确定地震的位置。</b>S 波在 P 波之后到达,两者的时间差随距离增大。在上地壳中,P 波约 ${M.WAVE.vp} km/s,S 波约 ${M.WAVE.vs} km/s,</p>
      <div class="eq">${tex(String.raw`d = \frac{\Delta t}{1/v_S - 1/v_P}`)}</div>
      <p>S−P 时间差为 ${M.EX_LAG} s,说明地震在 ${M.EX_LAG} ÷ (1/${M.WAVE.vs} − 1/${M.WAVE.vp}) ≈ ${k(M.EX_KM)} km 之外。把三个台站的距离在地图上画成圆,它们相交于震中。</p>`,
    cam: { target: [ST.seismic, -0.3, 0], az: 0, el: 4, dist: 45 }, lit: 'shadow', look: {}, scene: 'seismic',
    fig: "地震射线与阴影区",
  },
  {
    kicker: '5.3', title: "地幔对流", sub: "板块下方的热机",
    body: `
      <p class="lede">热量以约 ${M.HEAT_TW} 万亿瓦(太瓦)的功率从地球内部流出。大约一半来自岩石中放射性的铀、钍和钾的衰变;其余是地球形成时遗留的热量以及来自地核的热量。</p>
      <p>这些热量主要通过<b>对流</b>在地幔中传递。地幔是固态岩石,但在数百万年的时间里,它像非常黏稠的油灰一样流动。在底部被加热的岩石膨胀,密度变小,缓慢上升;靠近顶部时它向两边散开、冷却,密度变大,又重新下沉。<b>图中</b>显示了两个这样的对流卷:热的岩石在洋脊下方上升(红色),冷的岩石在两侧下沉(蓝色)。</p>
      <p><b>是什么推动了板块。</b>板块是这个系统冷的顶部。在板块古老、冷而致密的地方,它在俯冲带沉入地幔,并拖着板块的其余部分一起下去(<b>板片拉力</b>,最大的力)。在洋脊处,上升的热岩石把海底抬高,板块顺着斜坡向下滑开(<b>洋脊推力</b>)。板块每年移动约 ${M.CONV_RATE[0]} 到 ${M.CONV_RATE[1]} cm,大约和指甲生长的速度一样快。</p>
      <p>对流也是外核运转的方式:随着热量逸出,它的液态铁不断翻腾,使磁场得以维持。如果没有内部的热量,地球在地质上就会像月球一样死寂。</p>`,
    cam: { target: [ST.convect, -0.4, 0], az: 0, el: 6, dist: 42 }, lit: 'flow', look: {}, scene: 'convect',
    fig: "地幔中的对流",
  },
  {
    kicker: '5.4', title: "板块边界", sub: "板块分离、碰撞和相互滑过的地方",
    body: `
      <p class="lede">大多数地震、火山和山脉都出现在板块的边缘。那里形成什么,取决于两块板块如何运动。</p>
      <table class="data">
        <tr><th>边界</th><th>运动</th><th>形成什么</th><th>例子</th></tr>
        <tr><td>离散型</td><td>分离</td><td>洋中脊和新的海底;陆地上的裂谷</td><td>${M.EXAMPLES.divergent.join('; ')}</td></tr>
        <tr><td>汇聚型</td><td>靠拢</td><td>板块俯冲处的海沟和火山;大陆碰撞处的山脉</td><td>${M.EXAMPLES.convergent.join('; ')}</td></tr>
        <tr><td>转换型</td><td>相互滑过</td><td>断层和地震;地壳既不生成也不消亡</td><td>${M.EXAMPLES.transform.join('; ')}</td></tr>
      </table>
      <p><b>图中。</b>左:两块板块分开,岩浆填满缝隙。中:一块致密的大洋板块在海沟处潜入大陆之下;随它被带下去的水使上方的地幔熔融,为火山提供物质。右:从上方看,两块板块沿一条断层相互摩擦滑过,横跨断层修建的道路被撕裂,就像横跨圣安德烈亚斯断层的道路那样。</p>
      <p>板块并不是平滑地滑动的。摩擦把它们锁住,直到积累的应变超过摩擦,岩石突然断裂:这就是<b>地震</b>。最大的地震发生在俯冲带,例如 1960 年的智利和 2011 年的日本。</p>`,
    cam: { target: [ST.bounds, 0.3, 0], az: 0, el: 24, dist: 45 }, lit: 'convergent', look: {}, scene: 'bounds',
    fig: "三种板块边界",
  },
  {
    kicker: '5.5', title: "塑造并磨低陆地", sub: "内力把它抬起,表面的力把它拆毁",
    body: `
      <p class="lede">陆地的形态是一场较量。由地球内部热量驱动的过程(火山、抬升、板块碰撞)把它堆高;由太阳和重力驱动的过程(风化、水、冰和风的侵蚀、滑坡)把它磨低。它们作用的尺度差别极大,从几秒钟的一次滑坡,到历时数千万年的一条山脉。</p>
      <p><b>图中</b>是一个<b>热点</b>:一股热的地幔柱,在板块从它上方移过时保持不动。每座火山在地幔柱上方生长,随后被带走,熄灭,被雨水和海浪磨蚀,并随着其下板块的冷却而下沉。夏威夷就是这样形成的;夏威夷–帝皇海山链上的拐弯记录了约 ${M.HAWAII_BEND} 百万年前太平洋板块方向的改变。</p>
      <p><b>例子</b>(假想的链)。每个岛上最古老的熔岩:</p>
      <table class="data">
        <tr><th>离热点的距离(km)</th>${M.CHAIN.map(([d]) => `<td>${d}</td>`).join('')}</tr>
        <tr><th>年龄(百万年)</th>${M.CHAIN.map(([, a]) => `<td>${a}</td>`).join('')}</tr>
      </table>
      <p>板块在 ${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} 百万年里移动了 ${M.CHAIN.at(-1)[0]} km:${M.CHAIN.at(-1)[0]} × 10<sup>5</sup> cm ÷ ${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} × 10<sup>6</sup> yr ≈ 每年 ${F(M.RATE)} cm。</p>
      <p><b>山脉</b>的道理相同。一条山脉每年抬升 ${M.UPLIFT.up} mm,而侵蚀每年剥去 ${M.UPLIFT.down} mm(假想的速率),净增每年 ${M.UPLIFT.up - M.UPLIFT.down} mm,一百万年增 ${M.NET_KM_PER_MYR} km。当抬升停止时,侵蚀获胜:阿巴拉契亚山脉曾经也许和喜马拉雅山一样高,如今只是被磨低的残余。</p>`,
    cam: { target: [ST.hotspot, 0, 0], az: 10, el: 14, dist: 45 }, lit: 'islands', look: {}, scene: 'hotspot',
    fig: "移动的板块下的热点",
  },
];

export const PLATES = {
  // 5.1
  ...Object.fromEntries(M.LAYERS.map(l => [l.key, { text: `${l.name}: ${l.state}.`, facts: () => [['depth', `${k(l.top)}–${k(l.bot)} km`], ['density', `${l.rho} g/cm³`], ['temperature', l.T]] }])),
  dynamo: { text: "外核中的液态铁,因热量逸出和地球自转而不断流动。运动的金属起着发电机的作用,产生地球的磁场。", facts: () => [] },
  // 5.2
  globe: { text: "地球的横截面:岩石地幔和地壳环绕着液态外核。", facts: () => [["地核半径", `${k(M.CMB_R)} km`]] },
  quake: { text: "地震的震源,即岩石最先破裂的地方。它正上方的地表点是震中。", facts: () => [] },
  swave: { text: "S 波:只有固体才能传递的左右摇晃。它们在外核处停止。", facts: () => [["速度(上地壳)", `约 ${M.WAVE.vs} km/s`]] },
  pwave: { text: "P 波:推拉波,最先到达。它们穿过地核,但在进出时会弯折。", facts: () => [["速度(上地壳)", `约 ${M.WAVE.vp} km/s`]] },
  shadow: { text: "波到不了的地方。超过 104° 没有 S 波(地核是液态);从 104° 到 140° 没有直达的 P 波(地核使它们弯折)。", facts: () => [["S 波阴影", `超过 ${M.SHADOW.s}°`], ["P 波阴影", `${M.SHADOW.p0}°–${M.SHADOW.p1}°`]] },
  // 5.3
  mantle2: { text: "地幔的一个切片,深近 2,900 km,画得比实际扁得多。", facts: () => [] },
  cells: { text: "对流卷:同样的岩石循环流动,热时上升,冷时下沉,历时数千万年。", facts: () => [["流出地球的热量", `约 ${M.HEAT_TW} TW`]] },
  flow: { text: "热的岩石密度较小,所以上升;冷的岩石密度较大,所以下沉。", facts: () => [] },
  plates2: { text: "板块:在岩石上升处被带开,在冷的板块下沉处被拉下去。", facts: () => [['speed', `${M.CONV_RATE[0]}–${M.CONV_RATE[1]} cm/yr`]] },
  // 5.4
  divergent: { text: "离散型边界:板块分离,上升的岩浆形成新的地壳。", facts: () => [['examples', M.EXAMPLES.divergent.join(', ')]] },
  convergent: { text: "汇聚型边界:这里一块大洋板块俯冲到大陆之下,形成海沟和一排火山。", facts: () => [['examples', M.EXAMPLES.convergent.join(', ')]] },
  transform: { text: "从上方看的转换型边界:板块相互滑过,横跨断层修建的任何东西都被错开。", facts: () => [['example', M.EXAMPLES.transform[0]]] },
  // 5.5
  plate5: { text: "一块大洋板块在固定的热点上移动。", facts: () => [['speed', `约 ${F(M.RATE)} cm/yr`]] },
  sea5: { text: "海平面。古老的岛屿被侵蚀并沉到它之下,变成海山。", facts: () => [] },
  plume: { text: "地幔柱:从地幔深处上升的热岩石,接近地表时熔融。", facts: () => [] },
  islands: { text: "每座岛都在地幔柱上方形成,随后被带走,被侵蚀磨低,并随着板块冷却而下沉。", facts: () => M.CHAIN.map(([d, a]) => [`${d} km`, `${a} 百万年`]) },
  motion5: { text: "板块的运动:岛屿沿着它移动的方向越来越老。", facts: () => [] },
};
