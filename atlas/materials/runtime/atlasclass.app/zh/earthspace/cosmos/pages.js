// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = x => `${Math.round(100 * x)}%`;

export const PAGES = [
  {
    kicker: "第 2 章", title: "宇宙大爆炸", sub: "宇宙起初炽热、致密并在膨胀的证据",
    body: `
      <p class="lede">约 ${M.AGE} 十亿年前,宇宙极其炽热、致密,此后一直在膨胀和冷却。这就是<b>大爆炸理论</b>,它建立在三条主要证据之上。</p>
      <p>第一,遥远星系的光向红端拉伸,星系越远,拉伸越多:星系在相互远离,空间在膨胀。第二,整个天空都发出微弱的微波辉光,那是早期宇宙热量冷却后的遗留。第三,最古老的恒星和气体几乎全是氢和氦,比例恰好与炽热的早期宇宙应当产生的一致。</p>
      <p>图中展示的是第一条:一片星系像薄片一样被拉开。选其中任何一个作为本星系(红色),其他所有星系都在远离它,离得越远,速度越快。</p>`,
    cam: { target: [ST.expand, 0, 0], az: 0, el: 52, dist: 30 }, lit: 'home', look: {}, scene: 'expand',
    fig: "膨胀的宇宙",
  },
  {
    kicker: '2.1', title: "来自遥远星系的光", sub: "光谱,以及谱线移动了多远",
    body: `
      <p class="lede">把星光展开成光谱,会看到上面有一些暗线,那是原子吸收了特定波长的地方。每种元素都有自己的图案,就像条形码,所以谱线能告诉我们一颗恒星或一个星系由什么组成。</p>
      <p><b>图中。</b>上面一条是实验室里的氢,谱线在其静止波长处:Hα 在 ${M.LINES[0][1]} nm,Hβ 在 ${M.LINES[1][1]} nm,依此类推。下面一条是一个星系。它的图案相同,所以是同样的氢,但每条谱线都位于更长的波长处。光向红端被拉伸了:这就是<b>红移</b>。</p>
      <p>移动的大小用下式衡量</p>
      <div class="eq">${tex(String.raw`z = \frac{\lambda_{\text{seen}} - \lambda_{\text{rest}}}{\lambda_{\text{rest}}}`)}</div>
      <p>同一个星系的每条谱线有相同的 <i>z</i>。对于不太远的星系,星系远离我们的速度约为 ${tex.inline(String.raw`v \approx cz`)}。</p>
      <p><b>例子</b>(一个假想的星系)。Hα 在实验室里为 ${M.EX.rest} nm,而看到的是 ${M.EX.seen} nm:</p>
      <div class="eq">${tex(String.raw`z = \frac{${M.EX.seen} - ${M.EX.rest}}{${M.EX.rest}} = ${M.EX_Z.toFixed(4)}`)}</div>
      <div class="eq">${tex(String.raw`v \approx ${M.EX_Z.toFixed(4)} \times ${k(M.C_KMS)}\ \text{km/s} \approx ${k(M.EX_V)}\ \text{km/s}`)}</div>
      <p>少数近处的星系,例如仙女星系,是蓝移的:它们正朝我们运动。但本星系群之外的几乎每个星系都是红移的。</p>`,
    cam: { target: [ST.spectra - 1.6, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'shift', look: {}, scene: 'spectra',
    fig: "向红端移动的光谱",
  },
  {
    kicker: '2.2', title: "哈勃定律", sub: "星系越远,退行得越快",
    body: `
      <p class="lede">1929 年,埃德温·哈勃利用维斯托·斯里弗测得的红移,以及根据亨丽埃塔·勒维特的造父变星方法得到的距离,画出了星系速度对距离的图。它们落在一条过原点的直线上。</p>
      <div class="eq">${tex(String.raw`v = H_0\, d`)}</div>
      <p>斜率 <i>H</i><sub>0</sub> 就是<b>哈勃常数</b>。星系的距离用兆秒差距来量度(1 Mpc ≈ ${(M.MPC_LY / 1e6).toFixed(2)} 百万光年),如今的测量给出 <i>H</i><sub>0</sub> 在约 ${M.H0_LO} 到 ${M.H0_HI} km/s 每 Mpc 之间;本章采用 ${M.H0}。(哈勃自己的值接近 ${M.H_1929}:他的距离偏小。)</p>
      <p><b>例子。</b>第 2.1 页的星系以约 ${k(M.EX_V)} km/s 退行,距离约为 ${k(M.EX_V)} ÷ ${M.H0} ≈ ${k(M.EX_D)} Mpc,大约 ${k(M.EX_D * M.MPC_LY / 1e6)} 百万光年。</p>
      <p><b>倒着推。</b>如果每个星系一直都以现在的速度运动,那么它们从聚在一起到现在的时间就是距离除以速度,<i>d</i>/<i>v</i> = 1/<i>H</i><sub>0</sub>,对所有星系都一样:</p>
      <div class="eq">${tex(String.raw`\frac{1}{H_0} = \frac{${(M.MPC_KM / 1e19).toFixed(3)} \times 10^{19}\ \text{km}}{${M.H0}\ \text{km/s}} \approx ${F(M.AGE_H)}\ \text{Gyr}`)}</div>
      <p>膨胀并不是匀速的(引力使它减慢,而暗能量在过去几十亿年里使它加快),但仔细计算的结果很接近:约 ${M.AGE} 十亿年。</p>`,
    cam: { target: [ST.hubble, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'fit', look: {}, scene: 'hubble',
    fig: "哈勃定律",
  },
  {
    kicker: '2.3', title: "膨胀的宇宙", sub: "没有中心,没有边缘:空间本身在拉伸",
    body: `
      <p class="lede">哈勃定律并不意味着我们处在中心。如果空间本身在均匀地膨胀,从<i>任何</i>一个星系看都会得到这样的结果。</p>
      <p><b>图中。</b>一片薄片上的星系网格被拉伸,直到每个距离都变成原来的两倍。原来离本星系一步远的星系,最后离两步远:它移动了一步。原来离两步远的星系,最后离四步远:它在相同的时间里移动了两步,所以速度是前者的两倍。速度与距离成正比,这就是哈勃定律。把任何其他星系当作本星系,箭头看起来都一样。</p>
      <p>想想正在发面的面团里的葡萄干,或者正在吹大的气球上的点:没有哪颗葡萄干是中心,每一颗都看到其他所有的在远离。</p>
      <p>红移就来自这种拉伸。光在膨胀的空间中传播时会随之被拉伸,所以传播得越久,它的波长增长得越多。星系本身,以及其中的恒星和行星,被引力束缚在一起,并不膨胀。</p>
      <p><b>大爆炸</b>并不是空间中某一点上的爆炸。它是整个空间处处同时的炽热、致密状态,发生在约 ${M.AGE} 十亿年前。</p>`,
    cam: { target: [ST.expand, 0, 0], az: 0, el: 52, dist: 30 }, lit: 'gals', look: {}, scene: 'expand',
    fig: "每个星系都在远离其他所有星系",
  },
  {
    kicker: '2.4', title: "宇宙微波背景", sub: "早期炽热宇宙的余晖",
    body: `
      <p class="lede">1965 年,阿诺·彭齐亚斯和罗伯特·威尔逊发现天空中各个方向都传来同样微弱的微波嘶嘶声。那是大爆炸遗留的热量,早在几年前就已被预言:这就是<b>宇宙微波背景</b>(CMB)。</p>
      <p><b>它从哪里来。</b>在最初约 ${k(M.REC_YR)} 年里,宇宙是一团会散射光的带电粒子组成的发光迷雾。当它冷却到约 ${k(M.T_REC)} K 时,电子和原子核结合成原子,迷雾散去,光得以自由传播。从那时起,宇宙膨胀了约 ${k(Math.round(M.STRETCH / 100) * 100)} 倍,那些光也随之被拉伸:</p>
      <div class="eq">${tex(String.raw`T_{\text{today}} = \frac{${k(M.T_REC)}\ \text{K}}{${k(Math.round(M.STRETCH / 100) * 100)}} \approx ${M.T_CMB}\ \text{K}`)}</div>
      <p><b>图中</b>显示了每个温度下发光物体(<b>黑体</b>)的光谱。随着宇宙冷却,曲线滑向更长的波长,按维恩定律 ${tex.inline(String.raw`\lambda_{\text{peak}} = b/T`)},从 ${k(M.T_REC)} K 时的近红外一直滑到今天的微波,峰值在 ${M.peakMM(M.T_CMB).toFixed(2)} mm 附近。1990 年,COBE 卫星测量了 CMB 的光谱,发现它与 ${M.T_CMB} K 的黑体几乎完全吻合。</p>
      <p>CMB 在每个方向上都相同,精确到约 1 份在 ${k(M.RIPPLE)} 份中。这些微小的涟漪是后来由引力造就的星系和星系团的种子。</p>`,
    cam: { target: [ST.cmb, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'today', look: {}, scene: 'cmb',
    fig: "背景辐射在冷却",
  },
  {
    kicker: '2.5', title: "最初的元素", sub: "四分之三是氢,四分之一是氦",
    body: `
      <p class="lede">最初几分钟里,宇宙热得足以让质子和中子聚变,但冷却得太快,聚变在约 ${M.BBN.end} 分钟后就停止了。几乎没有比氦更重的元素来得及形成。</p>
      <p>到约 ${M.BBN.minutes} 分钟时,原子核已经能够存活,此时大约每七个质子对应一个中子。几乎每个中子随后都被锁进了氦-4(2 个质子和 2 个中子)。<b>图中</b>取 ${M.NP.n} 个中子和 ${M.NP.p} 个质子:这 ${M.NP.n} 个中子与 ${M.NP.n} 个质子结合成一个氦核,剩下 ${M.NP.p - M.NP.n} 个质子成为氢。按质量计,</p>
      <div class="eq">${tex(String.raw`\text{helium} = \frac{4}{${M.NP.n + M.NP.p}} = ${pct(M.HE_MASS).replace('%', '\\%')}, \qquad \text{hydrogen} = ${pct(1 - M.HE_MASS).replace('%', '\\%')}`)}</div>
      <p>如果按原子数而不是质量来数,大约每 ${Math.round(1 / M.HE_NUM)} 个氢对应 1 个氦,因为一个氦核的质量是氢核的四倍。</p>
      <p><b>证据。</b>气体云和最古老的恒星是在许多恒星把它们自己的元素加进来之前形成的,按质量计约含 ${pct(1 - M.OBS_HE)} 的氢和 ${pct(M.OBS_HE)} 的氦,还有微量的锂,正如大爆炸理论所预言。比这更重的一切都是后来在恒星中产生的(第 1 章)。</p>
      <p>星系的红移、宇宙微波背景和最轻元素的含量,合在一起指向同一段历史:宇宙约在 ${M.AGE} 十亿年前从炽热、致密的状态开始,此后一直在膨胀和冷却。</p>`,
    cam: { target: [ST.abund + 0.2, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'helium', look: {}, scene: 'abund',
    fig: "最初的几分钟",
  },
];

export const PLATES = {
  // 2.1
  lab: { text: "在实验室里测得的氢的可见谱线,气体并未运动:这是它们的静止波长。", facts: () => M.LINES.map(([n, l]) => [n, `${l} nm`]) },
  galaxy: { text: "远处星系光中的同样谱线,全都向更长、更红的波长移动。", facts: s => [["看到的 Hα 在", `${F(M.shifted(M.LINES[0][1], M.zAt(s.c)))} nm`]] },
  shift: { text: "红移 z:每条谱线的波长变化量除以它的静止波长。同一个星系的每条谱线给出相同的 z。", facts: s => { const z = M.zAt(s.c); return [['z', z.toFixed(3)], ["退行速度 ≈ cz", `${k(z * M.C_KMS)} km/s`]]; } },
  far: { text: "一个正在远离我们的星系:它的光到达我们时被拉伸到更长的波长。", facts: () => [] },
  // 2.2
  data: { text: "每个点是一个星系:它的距离(根据亮度已知的恒星或超新星的亮度得到)和它的速度(根据红移得到)。假想的数据。", facts: () => [['galaxies', `${M.SURVEY.length}`]] },
  fit: { text: "过原点的最佳直线。它的斜率就是哈勃常数。", facts: () => [['H₀', `${M.H0} km/s 每 Mpc`], ['1/H₀', `${F(M.AGE_H)} 十亿年`]] },
  probe: { text: "直线上的一个星系:它的速度是 H₀ 乘以它的距离。", facts: s => { const d = M.hubD(s.c); return [['distance', `${k(d)} Mpc`], ['speed', `${k(M.H0 * d)} km/s`]]; } },
  // 2.3
  space: { text: "空间的一个二维切片,处处均匀地拉伸。", facts: s => [["距离 ×", F(M.scale(s.c), 2)]] },
  gals: { text: "随着空间的拉伸而被带开的星系。每个箭头与该星系到本星系的距离成正比。", facts: () => [] },
  home: { text: "本星系:可以是任何一个星系。从每一个星系看,其他所有星系都在远离,离得越远,退行越快。", facts: () => [] },
  // 2.4
  spectrum: { text: "宇宙当时那个温度下的黑体谱。温度越高,峰值的波长越短。", facts: s => { const T = M.tempAt(s.c); return [['temperature', `${T >= 10 ? k(T) : T.toFixed(2)} K`], ['peak', `${M.peakMM(T) < 0.01 ? `${F(M.peakMM(T) * 1000, 2)} μm` : `${F(M.peakMM(T), 2)} mm`}`]]; } },
  today: { text: "今天测得的宇宙微波背景:近乎完美的黑体。", facts: () => [['temperature', `${M.T_CMB} K`], ['peak', `${M.peakMM(M.T_CMB).toFixed(2)} mm`]] },
  // 2.5
  particles: { text: "最初几分钟里的自由质子和中子。自由中子约 15 分钟衰变一次,所以剩下的很快就被锁进了氦。", facts: () => [["中子 : 质子", `${M.NP.n} : ${M.NP.p}`]] },
  helium: { text: "一个氦-4 核:两个质子和两个中子,结合得足够紧密,因而能够存活。", facts: () => [["按质量计的占比", pct(M.HE_MASS)]] },
  share: { text: "按质量计得到的混合比,与在最古老的气体和恒星中观测到的相符。", facts: () => [['hydrogen', pct(1 - M.HE_MASS)], ['helium', pct(M.HE_MASS)]] },
};
