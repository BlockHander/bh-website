// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const nm = m => f(m * 1e9, 0);

export const PAGES = [
  {
    kicker: "第1章", title: "观察细胞", sub: "显微镜、分辨率与细胞分级分离",
    body: `
      <p class="lede">细胞所做的几乎一切都发生在小到看不见的尺度上。细胞生物学首先就是一部让人们得以看见的仪器的历史。</p>
      <p>1665 年,罗伯特·胡克给软木的“小室”起了名字:细胞。几年后,安东尼·范·列文虎克用一块透镜看到了活的细菌。到 1839 年,马蒂亚斯·施莱登和特奥多尔·施旺得出结论:所有的植物和动物都由细胞构成;1855 年,鲁道夫·菲尔肖补充说,每个细胞都来自另一个细胞。</p>
      <p>本章讲的是怎样观察细胞、怎样把细胞拆开:细胞里的东西有多大,为什么光学显微镜看不清比五分之一微米小得多的东西,荧光标签如何点亮某一种蛋白质,电子如何突破这个极限,以及离心机如何按大小把破碎细胞的各个部分分开。</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: -8, el: 8, dist: 31 }, lit: 'things', look: {}, scene: 'scale',
    fig: "从一层膜到一个卵细胞",
  },
  {
    kicker: '1.1', title: "细胞的尺度", sub: "从纳米到微米",
    body: `
      <p class="lede">细胞及其内部的结构跨越了五个数量级。用一把让每个数量级宽度相同的标尺,即<b>对数标尺</b>,是把它们并排放在一起的唯一办法。</p>
      <table class="data">
        <tr><th>物体</th><th>典型大小</th><th></th></tr>
        ${M.THINGS.map(t => `<tr><td>${t.name}</td><td>${M.fmtSize(t.size)}</td><td>${t.note}</td></tr>`).join('')}
      </table>
      <p>单位:1 毫米(mm)= 1,000 微米(µm),1 µm = 1,000 纳米(nm)。大约 ${big(M.RBC_PER_MM)} 个红细胞首尾相接,长度为 1 毫米。</p>
      <p>每种仪器都有它能分辨的最小细节,即它的<b>分辨率</b>。标尺下方的条形显示了它们:肉眼约 ${M.fmtSize(M.LIMITS[0][1])},光学显微镜约 ${M.fmtSize(M.LIMITS[1][1])},电子显微镜在生物切片上约 ${M.fmtSize(M.LIMITS[2][1])}。所以光学显微镜能看到细胞、细胞核和较大的细胞器,而核糖体、膜和病毒则需要用电子来看。</p>
      <p>大多数细胞都很小,这是有原因的:细胞吸收或排出的一切都要穿过它的表面,而它的体积比表面积增长得更快。细菌只有几微米长;大多数动物细胞的直径为 10 到 30 µm。</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: 0, el: 3, dist: 29 }, lit: 'things', look: {}, scene: 'scale',
    fig: "细胞的对数标尺",
  },
  {
    kicker: '1.2', title: "光学显微镜的极限", sub: "衍射与分辨率",
    body: `
      <p class="lede">透镜不能把光聚焦成一个点。光穿过透镜的圆形开口时会因衍射而扩散,所以标本上的每个点都成像为一个小亮盘,周围有淡淡的环,这就是<b>艾里斑</b>。</p>
      <p>只有当两个点的亮盘重叠得不太多时,才能把它们区分开。通常的规则是<b>瑞利判据</b>,取一个亮盘的中心落在另一个亮盘第一个暗环上时为极限:</p>
      <div class="eq">${tex(String.raw`d = \frac{0.61\,\lambda}{\mathrm{NA}}, \qquad \mathrm{NA} = n \sin\theta`)}</div>
      <p>其中 λ 是波长,NA 是透镜的<b>数值孔径</b>:透镜与标本之间介质的折射率 <i>n</i> 乘以透镜所收集光锥半角 θ 的正弦。一个好的油浸物镜(油,<i>n</i> = ${M.RES.oil})可以达到 NA = ${M.RES.NA}。对于 ${nm(M.RES.lambda)} nm 的绿光:</p>
      <div class="eq">${tex(String.raw`d = \frac{0.61 \times ${nm(M.RES.lambda)}\ \text{nm}}{${M.RES.NA}} \approx ${nm(M.D_LIMIT)}\ \text{nm}`)}</div>
      <p>干燥的透镜(空气,NA ${0.95})给出 ${nm(M.D_DRY)} nm。图中两个点滑到一起:在瑞利距离处,叠加后的图像(红色)在两个峰之间仍有 ${f(M.DIP_RAYLEIGH * 100, 0)}% 的凹陷;再近一些,凹陷消失,两个点就被看成一个。</p>
      <p>放大倍数解决不了这个问题。模糊的图像放大了,只是更大的模糊:这叫“无效放大”。只有更短的波长或更大的孔径才能缩小 <i>d</i>。超分辨率方法(STED、PALM、STORM,获得 2014 年诺贝尔化学奖)通过让荧光分子开开关关,使相邻的分子永远不会同时发光,从而绕过了这个极限。</p>`,
    cam: { target: [ST.res, 0, 0], az: 0, el: 3, dist: 27 }, lit: 'airySum', look: {}, scene: 'res',
    fig: "两个点,分辨与未分辨",
  },
  {
    kicker: '1.3', title: "荧光", sub: "点亮某一种分子",
    body: `
      <p class="lede">荧光分子吸收一种颜色的光,几纳秒之后,发出波长更长的光。只看发出的颜色,就能在暗背景上显示出这种分子在哪里。</p>
      <p>来自水母<i>维多利亚多管发光水母</i>的绿色荧光蛋白(GFP)使这件事变成了常规做法。它的基因可以与任何蛋白质的基因融合,因此活细胞会自己制造带标签的拷贝。常用的形式 EGFP 在 ${M.FLUOR.ex} nm(蓝光)处吸收最强,在 ${M.FLUOR.em} nm(绿光)处发射最强。下村脩、马丁·查尔菲和钱永健因此共同获得 2008 年诺贝尔化学奖。</p>
      <p>发射出的光子能量比吸收的低,因为分子在这期间弛豫时损失了一部分。由 <i>E</i> = <i>hc</i>/λ 和 <i>hc</i> = ${M.HC} eV·nm:</p>
      <div class="eq">${tex(String.raw`E_{${M.FLUOR.ex}} = \frac{${M.HC}}{${M.FLUOR.ex}} = ${f(M.eV(M.FLUOR.ex))}\ \text{eV}, \qquad E_{${M.FLUOR.em}} = ${f(M.eV(M.FLUOR.em))}\ \text{eV}`)}</div>
      <p>两个峰之间 ${M.STOKES} nm 的差距就是<b>斯托克斯位移</b>。显微镜正是靠它把两者分开:滤光片组把 ${M.FILTER.ex.join('–')} nm 的光送到标本上,只让 ${M.FILTER.em.join('–')} nm 的光回到眼睛或相机,中间隔着一面反射低于 ${M.FILTER.mirror} nm、透过高于它的光的反射镜。</p>
      <p><b>共聚焦</b>显微镜加了一个针孔,挡住焦平面上方和下方的光,因此可以对厚的细胞做光学切片,并把它们叠成3D 图像。带荧光染料的抗体(免疫荧光)以同样的方式标记固定细胞中的蛋白质。</p>`,
    cam: { target: [ST.fluor, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'emit', look: {}, scene: 'fluor',
    fig: "GFP 的光谱与滤光片组",
  },
  {
    kicker: '1.4', title: "电子显微镜", sub: "更短的波长",
    body: `
      <p class="lede">电子具有波的性质,德布罗意波长 λ = <i>h</i>/<i>p</i>。经过很大的电压加速后,它们的波长比光的短几千倍。</p>
      <p>经电压 <i>V</i> 加速的电子,其动量由动能 <i>eV</i> 得出;在 100 kV 时它的速度约为光速的一半,所以要加入一个很小的相对论修正项:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{\sqrt{2 m_e e V\left(1 + \frac{eV}{2 m_e c^2}\right)}} = ${f(M.L100 * 1e12)}\ \text{pm at } ${M.EM.kV}\ \text{kV}`)}</div>
      <p>(不做修正时为 ${f(M.L100C * 1e12)} pm。)这比 ${nm(M.RES.lambda)} nm 的光短了约 ${big(M.RATIO / 1000)},000 倍。电子透镜是用线圈的磁场使电子束偏折的,它们远不如玻璃完美,所以孔径很小。真实的透射电子显微镜在生物切片上能分辨约 ${f(M.EM_RES * 1e9, 1)} nm:比光学显微镜好一千倍,而不是十万倍。</p>
      <table class="data">
        <tr><th>方法</th><th>显示什么</th></tr>
        <tr><td>透射电镜(TEM)</td><td>电子穿过 50–100 nm 厚的薄切片,切片用重金属(锇、铀、铅)染色</td></tr>
        <tr><td>扫描电镜(SEM)</td><td>电子从镀了金属的表面散射:看上去是 3D 的表面</td></tr>
        <tr><td>冷冻电镜</td><td>冻在薄冰中的未染色分子;数千张图像平均成一张3D 图(2017 年诺贝尔奖)</td></tr>
      </table>
      <p>镜筒保持真空,因为空气会散射电子束,所以标本必须经过固定或冷冻:电子显微镜看不到活细胞。目前最好的冷冻电镜图能达到约 ${f(M.CRYO_RES * 1e10, 1)} Å,足以定位单个原子。</p>`,
    cam: { target: [ST.em, 0, 0], az: -14, el: 6, dist: 24 }, lit: 'beam', look: {}, scene: 'em',
    fig: "一台透射电子显微镜",
  },
  {
    kicker: '1.5', title: "把细胞拆开", sub: "差速离心",
    body: `
      <p class="lede">要弄清一个细胞器的功能,就要把它纯化出来。先把细胞在缓冲的糖溶液中破碎(匀浆),再用离心机按下沉的快慢把碎片分开。</p>
      <p>旋转的转子把试管里的内容物向外推,仿佛重力强了几千倍。<b>相对离心力</b>为 ω²<i>r</i>/<i>g</i>。当 <i>r</i> 以厘米为单位、转速以每分钟转数为单位时:</p>
      <div class="eq">${tex(String.raw`\text{RCF} = 1.118 \times 10^{-5}\; r\,(\text{rpm})^2 = 1.118\times10^{-5} \times ${M.SPIN.r} \times ${big(M.SPIN.rpm)}^2 = ${big(M.RCF)} \times g`)}</div>
      <p>又大又密的颗粒最先沉到底部。<b>差速离心</b>先离心匀浆,倒出沉淀(团块)上方的液体(上清液),再用更大的力、更长的时间离心它:</p>
      <table class="data">
        <tr><th>离心</th><th>时间</th><th>沉淀</th></tr>
        ${M.STEPS.map(s => `<tr><td>${big(s.g)} × <i>g</i></td><td>${s.time}</td><td>${s.pellet}</td></tr>`).join('')}
      </table>
      <p>每一份沉淀只是得到了富集,并不纯。进一步的步骤是<b>密度梯度离心</b>:把样品铺在蔗糖梯度上离心,直到每种颗粒沉降到与溶液密度相同的位置。阿尔伯特·克劳德、克里斯蒂安·德迪夫和乔治·帕拉德因用这种方法并结合电子显微镜分级分离细胞,共同获得 1974 年诺贝尔奖;德迪夫发现了溶酶体和过氧化物酶体,帕拉德发现了分泌蛋白的运行路径。</p>
      <p>颗粒下沉的速率除以加速度,就是它的<b>沉降系数</b>,单位为斯维德贝里(S,10<sup>−13</sup> s):真核生物的核糖体是 80S,它的亚基是 60S 和 40S。S 值不能相加,因为下沉不仅取决于质量,也取决于形状。</p>`,
    cam: { target: [ST.spin, 0, 0], az: 0, el: 3, dist: 29 }, lit: 'tubes', look: {}, scene: 'spin',
    fig: "四次离心,四份沉淀",
  },
];

export const PLATES = {
  ruler: { text: "对数标尺:每个标出的刻度都是前一个的十倍,所以纳米和毫米可以放在同一把尺上。", facts: () => [["左端", "1 nm"], ["右端", "1 mm"], ['span', "一百万倍"]] },
  things: { text: "每样东西都在它的典型大小处;箭头按从小到大的顺序依次指向它们。", facts: s => { const t = M.THINGS[M.thingAt(s.c)]; return [["可见", t.name.replace(/<[^>]+>/g, '')], ['size', M.fmtSize(t.size)], ['note', t.note]]; } },
  limits: { text: "每个条形从仪器能分辨的最小细节一直延伸到 1 毫米:即它能显示的范围。", facts: () => M.LIMITS.map(([n, m]) => [n, M.fmtSize(m)]) },
  airyA: { text: "每个点都成像为艾里斑:一个中央亮盘和淡淡的环。它的第一个暗环在 1 个瑞利距离之外。", facts: s => [['separation', `${f(M.sepAt(s.c))} 个瑞利距离`], ["瑞利距离", `${nm(M.D_LIMIT)} nm(λ ${nm(M.RES.lambda)} nm,NA ${M.RES.NA})`]] },
  airySum: { text: "两幅图像相加。两个峰之间有凹陷时,两个点是分开的;比瑞利距离更近时,凹陷被填平。", facts: s => [['dip', `${f(M.dip(M.sepAt(s.c)) * 100, 0)}%`], ["极限处的凹陷", `${f(M.DIP_RAYLEIGH * 100, 0)}%`]] },
  excite: { text: "EGFP 对每个波长的吸收强度,在蓝光处达到峰值。", facts: () => [['peak', `${M.FLUOR.ex} nm`], ["光子能量", `${f(M.eV(M.FLUOR.ex))} eV`]] },
  emit: { text: "EGFP 发回的光,波长更长,能量更低。", facts: () => [['peak', `${M.FLUOR.em} nm`], ["光子能量", `${f(M.eV(M.FLUOR.em))} eV`], ["斯托克斯位移", `${M.STOKES} nm`]] },
  filters: { text: "激发滤光片让蓝光波段到达细胞;发射滤光片只让绿光波段到达相机。", facts: () => [['in', `${M.FILTER.ex.join('–')} nm`], ['out', `${M.FILTER.em.join('–')} nm`]] },
  gfp: { text: "GFP:一个由 11 条 β 链围成的圆筒,里面是发光的发色团,由它自己的三个氨基酸形成。", facts: () => [['from', "维多利亚多管发光水母"], ['size', "238 个氨基酸"]] },
  gun: { text: "加热的或场发射的阴极释放电子;阳极把它们加速到 100 kV。", facts: () => [['wavelength', `${f(M.L100 * 1e12)} pm`], ["与绿光相比", `短 ${big(M.RATIO)} 倍`]] },
  lenses: { text: "线圈的磁场使电子束聚焦:聚光镜把电子束聚到标本上,物镜和投影镜形成放大的图像。", facts: () => [['resolution', `在切片上 ≈ ${f(M.EM_RES * 1e9, 1)} nm`]] },
  specimen: { text: "一块经过固定和包埋的切片,薄到电子能够穿过,并用重金属染色,重金属会散射电子。", facts: () => [['thickness', "50–100 nm"], ['stains', "锇、铀、铅"]] },
  screen: { text: "散射的电子缺失的地方,图像是暗的:是染色的底片。", facts: () => [['detector', "荧光屏或相机"]] },
  beam: { text: "飞行中的电子,被每个透镜聚焦;镜筒是真空的,所以空气不会散射它们。", facts: () => [['voltage', `${M.EM.kV} kV`], ['speed', "约为光速的一半"]] },
  rotor: { text: "转子把试管甩出去;它们的内容物受到的力是重力的 ω²r/g 倍,沉淀堆积在外端。", facts: () => [['radius', `${M.SPIN.r} cm`], ['speed', `${big(M.SPIN.rpm)} rpm`], ['RCF', `${big(M.RCF)} × g`]] },
  tubes: { text: "每次离心的上清液进入更强、更久的离心;每份沉淀中的颗粒都比前一份小。", facts: s => { const st = M.STEPS[M.stepAt(s.c)]; return [['spin', `${big(st.g)} × g,${st.time}`], ['pellet', st.pellet]]; } },
};
