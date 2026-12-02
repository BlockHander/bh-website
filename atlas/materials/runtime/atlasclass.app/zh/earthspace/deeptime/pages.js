// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const A = Object.fromEntries(M.AGES.map(a => [a.key, a]));
const EV = Object.fromEntries(M.EVENTS);

export const PAGES = [
  {
    kicker: "第 4 章", title: "地球的历史", sub: "读取岩石的年龄,以及 4.5 十亿年的变化",
    body: `
      <p class="lede">地球约有 ${M.EARTH_AGE} 十亿年的历史。它形成时没有人在场,那我们怎么知道呢?岩石会计时:被锁在其中的一些原子以稳定而已知的速率衰变,就像沙子从沙漏中流下。</p>
      <p>图中展示的就是这种时钟。一个托盘里放着 100 个具有放射性的“母体”原子(红色)。每个原子在某个随机的时刻衰变成一个“子体”原子(蓝色),但平均来说,经过一个<b>半衰期</b>,有一半已经消失,再经过下一个半衰期,剩下的又消失一半,依此类推。数一数岩石中母体和子体的数量,就能读出它是多久以前形成的。</p>
      <p>本章用这种时钟来测定地球和太阳系的年龄,说明海底很年轻而大陆的一些部分却很古老,列出地质年代表,并追踪生命与地球如何相互改变。</p>`,
    cam: { target: [ST.decay - 0.6, -0.6, 0], az: 0, el: 22, dist: 36 }, lit: 'parent', look: {}, scene: 'decay',
    fig: "原子在衰变",
  },
  {
    kicker: '4.1', title: "放射性测年", sub: "把放射性衰变当作时钟",
    body: `
      <p class="lede">放射性的<b>母体</b>同位素会衰变成稳定的<b>子体</b>同位素。没有人能说出单个原子何时衰变,但大量原子会以稳定、可预测的速率衰变,这个速率由<b>半衰期</b>决定:即一半的母体原子发生衰变所需的时间。热、压力和化学作用都不会改变它。</p>
      <table class="data">
        <tr><th>母体</th><th>子体</th><th>半衰期</th></tr>
        ${M.ISOTOPES.map(([p, d, t, u]) => `<tr><td>${p}</td><td>${d}</td><td>${t.toLocaleString('en-US')} ${u}</td></tr>`).join('')}
      </table>
      <p>经过 <i>n</i> 个半衰期后,剩下的母体所占的比例是 ${tex.inline(String.raw`(1/2)^n`)}:二分之一、四分之一、八分之一。<b>图中</b>对 ${M.DECAY.n} 个原子进行了 ${M.DECAY.halves} 个半衰期的模拟;计数在平滑曲线附近上下波动,因为每个原子的衰变是随机的。</p>
      <p><b>读取时钟。</b>矿物结晶时会困住母体原子,但(对合适的矿物而言)不含子体。从那以后,其中的每一个子体原子都曾是母体。如果一块岩石中每有 1 个母体原子就有 3 个子体原子,那么原来的母体还剩四分之一:${tex.inline(String.raw`(1/2)^2`)},所以已经过了 ${EX1n()} 个半衰期。一般地,</p>
      <div class="eq">${tex(String.raw`t = T_{1/2} \times \log_2\!\left(1 + \frac{D}{P}\right)`)}</div>
      <p><b>例子</b>(假想的)。一粒锆石中每有 7 个铀-238 原子就有 1 个铅-206 原子:${tex.inline(String.raw`t = ${M.EX2.T} \times \log_2(8/7) \approx ${F(M.EX2_AGE, 2)}`)} 十亿年。</p>
      <p>每种同位素适用于一定范围的年龄:铀用于最古老的岩石,钾–氩用于火山岩层,而碳-14 用于曾经有生命的物质,最多可测约 50,000 年。地质学家会用一种方法去核对另一种方法,也与岩层的顺序对照。</p>`,
    cam: { target: [ST.decay - 0.6, -0.6, 0], az: 0, el: 22, dist: 36 }, lit: 'halving', look: {}, scene: 'decay',
    fig: "半衰期",
  },
  {
    kicker: '4.2', title: "地球的年龄", sub: "根据陨石、月球和古老晶体测定",
    body: `
      <p class="lede">地球表面不断被重塑,所以没有一块岩石能从它诞生时保存下来。它的年龄来自同时形成的太阳系其余部分,以及地球上仍然留存的最古老的碎片。</p>
      <p><b>图中</b>显示了每个地方已测年的最古老的东西(单位为十亿年):</p>
      <table class="data">
        ${M.AGES.map(a => `<tr><td>${a.what}</td><td>${a.age}</td></tr>`).join('')}
      </table>
      <p><b>陨石</b>是太阳系诞生时遗留的碎石,从未熔化或被循环利用。它们最古老的颗粒有 ${A.cai.age} 十亿年,而陨石和地球岩石中的铅同位素给出了地球的年龄:${M.EARTH_AGE} ± ${M.EARTH_ERR} 十亿年。克莱尔·帕特森在 1956 年首先得到这个数字。</p>
      <p><b>月球和火星</b>没有板块构造,月球也没有天气,所以它们的表面保留着古老的岩石和早期太阳系的撞击坑,那时撞击要常见得多。阿波罗样品可追溯到 ${A.moon.age} 十亿年。</p>
      <p><b>在地球上</b>,最古老的岩石阿卡斯塔片麻岩有 ${A.acasta.age} 十亿年,而澳大利亚较年轻岩石中的微小锆石晶体有 ${A.zircon.age} 十亿年。它们的化学成分暗示,当时已经有液态水。</p>
      <p><b>为什么地球上这么少的东西有那么古老:</b>板块构造把海底带入地幔,风化和侵蚀又把岩石磨碎并重新堆积,所以地球表面的大部分远比这颗行星年轻。海底的年龄从不超过约 ${M.OLDEST_FLOOR} 百万年(第 4.3 页)。</p>`,
    cam: { target: [ST.age, 0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'earth', look: {}, scene: 'age',
    fig: "最古老的东西,已测年",
  },
  {
    kicker: '4.3', title: "年轻的海底,古老的大陆", sub: "岩石年龄作为板块构造的证据",
    body: `
      <p class="lede">在全球范围内给岩石测年,会显示出一种规律。海底在洋中脊处最年轻,朝大陆方向两侧都同样地逐渐变老。没有任何地方的海底超过约 ${M.OLDEST_FLOOR} 百万年。而大陆上却有年龄达 4 十亿年的岩石。</p>
      <p><b>图中。</b>新的洋壳在洋脊(红色)处形成,并向两侧被带走,就像两条传送带。钻取岩芯的年龄随它到洋脊的距离而增大。如果每侧的扩张速率为每年 ${M.FLOOR.halfRate} cm(假想的),</p>
      <div class="eq">${tex(String.raw`t = \frac{d}{v} = \frac{${k(M.EDGE_KM)}\ \text{km} \times 10^5\ \text{cm/km}}{${M.FLOOR.halfRate}\ \text{cm/yr}} \approx ${F(M.EDGE_AGE)}\ \text{million years}`)}</div>
      <p>适用于距洋脊 ${k(M.EDGE_KM)} km 的洋壳。年龄随距离均匀增大,说明海底以稳定的速率在扩张。</p>
      <p><b>为什么有这种差别?</b>洋壳是致密的玄武岩。在它与另一块板块相遇的地方,它在俯冲带沉回地幔,所以古老的海底总是在被毁灭。大陆地壳更厚、更轻,浮力太大而无法下沉,因此得以保存,而非常古老的地壳碎块(克拉通)就位于大陆的核心。</p>
      <p>再加上洋脊两侧互为镜像的磁条带,以及离洋脊越远越厚的沉积物,这些年龄在 1960 年代成为板块构造的关键证据(第 5 章)。</p>`,
    cam: { target: [ST.seafloor + 0.8, 0, 0], az: 14, el: 16, dist: 33 }, lit: 'drill', look: {}, scene: 'seafloor',
    fig: "海底随远离洋脊而变老",
  },
  {
    kicker: '4.4', title: "深时", sub: "24 小时钟面上的地质年代表",
    body: `
      <p class="lede">地质学家把地球的历史划分为<b>宙</b>,再分为代、纪和世,主要依据岩石及其中化石的变化来划分,并用放射性方法测定年代。</p>
      <table class="data">
        <tr><th>宙</th><th>十亿年前</th></tr>
        ${M.EONS.map(e => `<tr><td>${e.name}</td><td>${e.from}–${e.to}</td></tr>`).join('')}
      </table>
      <p><b>图中</b>把全部 ${M.EARTH_AGE} 十亿年压缩进一天,所以每小时约为 ${k(M.MYR_PER_HOUR)} 百万年:</p>
      <table class="data">
        <tr><th>事件</th><th>钟面上的时间</th></tr>
        ${M.EVENTS.slice(1).map(([n, ga]) => `<tr><td>${n}</td><td>${M.hm(M.clockH(ga))}</td></tr>`).join('')}
      </table>
      <p>这一天的大部分时间里,生命都是单细胞的。动物大约在晚上 9 点才出现,恐龙在午夜前约 ${Math.round(60 * (24 - M.clockH(EV['dinosaurs die out'])))} 分钟灭绝,而我们的物种在最后 ${F(M.HUMAN_S)} 秒才到来。</p>
      <p>显生宙(“可见的生命”)被一些大灭绝事件所分隔,例如 ${EV['end-Permian extinction'] * 1000} 百万年前的二叠纪末期,当时海里的大多数物种灭绝了,以及 ${EV['dinosaurs die out'] * 1000} 百万年前终结恐龙的小行星撞击。</p>`,
    cam: { target: [ST.clock, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'hand', look: {}, scene: 'clock',
    fig: "一天中的地球历史",
  },
  {
    kicker: '4.5', title: "生命与地球共同变化", sub: "生物如何重塑了空气、海洋和陆地",
    body: `
      <p class="lede">生命不只是适应了地球,它还改变了地球,而这些改变又塑造了后来发生的一切。地质学家把地球各圈层与生命的这种相互作用称为<b>协同演化</b>。</p>
      <p><b>氧气。</b>早期地球的空气中几乎没有游离氧。蓝细菌是进行光合作用的单细胞生物,至少在 ${M.GOE[0]} 十亿年前就已在释放氧气,它们层层叠叠的菌席留下了称为<b>叠层石</b>的化石,有些约有 ${M.STROMATOLITE} 十亿年。起初,氧气被用来使溶解的铁生锈,这些铁沉积下来,形成<b>条带状铁建造</b>。大约在 ${M.GOE[0]} 到 ${M.GOE[1]} 十亿年前,氧气开始在空气中积累:这就是<b>大氧化事件</b>。<b>图中</b>描出了这一上升过程(示意:具体水平仍有争议);今天空气中氧占 ${M.O2_NOW}%。</p>
      <p><b>随后发生的事。</b>氧气使臭氧得以在大气高层形成,保护地表免受紫外线伤害;它还使动物那种耗能很大的细胞成为可能,动物在约 ${EV['Cambrian explosion'] * 1000} 百万年前的寒武纪大爆发中迅速多样化。</p>
      <p><b>陆地植物</b>从约 ${EV['plants on land'] * 1000} 百万年前起改变了陆地本身:根把岩石破碎成<b>土壤</b>,减缓侵蚀,改变河流的流动方式,森林的扩展又把二氧化碳从空气中抽走,使气候变冷。它们被埋藏的遗体变成了煤。</p>
      <p>这种反馈今天依然是双向的:珊瑚建造的石灰岩礁、储存在土壤中的碳和我们呼吸的氧气,都是生命造成的,而气候和海洋化学的变化又反过来决定哪些生物能够繁荣。</p>`,
    cam: { target: [ST.oxygen, -0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'o2', look: {}, scene: 'oxygen',
    fig: "空气中的氧随时间的变化",
  },
];
function EX1n() { return Math.round(Math.log2(1 + M.EX1.dp)); }

export const PLATES = {
  // 4.1
  tray: { text: "一百个放射性同位素原子。图中演示四个半衰期,然后重新开始。", facts: s => { const n = M.halvesAt(s.c); return [['half-lives', F(n, 2)], ["剩下的母体", `${M.parentsAt(n)}`]]; } },
  parent: { text: "母体原子:将要衰变的不稳定原子核。每个原子在任何一刻衰变的机会都相同。", facts: s => [['left', `${M.parentsAt(M.halvesAt(s.c))} of ${M.DECAY.n}`]] },
  daughter: { text: "子体原子:稳定的产物。在封闭的岩石中,它们随着母体的消失而堆积。", facts: s => [['made', `${M.DECAY.n - M.parentsAt(M.halvesAt(s.c))}`]] },
  halving: { text: "剩下的母体所占的比例每个半衰期减半:(1/2)ⁿ。", facts: () => [['1', '50%'], ['2', '25%'], ['3', '12.5%'], ['4', '6.25%']].map(([n, p]) => [`after ${n}`, p]) },
  // 4.2
  ...Object.fromEntries(M.AGES.map(a => [a.key, { text: `${a.what[0].toUpperCase() + a.what.slice(1)}.`, facts: () => [['age', `${a.age} 十亿年`], ['from', a.where]] }])),
  // 4.3
  crust: { text: "洋壳,从洋脊向两侧被带走。条纹是年龄相等的间隔。", facts: () => [['spreading', `每侧 ${M.FLOOR.halfRate} cm/yr`]] },
  ridge: { text: "洋中脊,新的洋壳在这里形成:最年轻的海底。", facts: () => [['age', '0']] },
  sea: { text: "上方的海洋。较老的洋壳已冷却并收缩,所以它上方的海更深。", facts: () => [] },
  cont: { text: "大陆地壳:厚而轻的花岗岩,浮得很高,不易俯冲。", facts: () => [["最古老的岩石", `${A.acasta.age} 十亿年`]] },
  drill: { text: "来自海底的钻探岩芯。它底部的玄武岩给出这块洋壳的年龄。", facts: s => { const km = M.probeKm(s.c); return [["离洋脊", `${k(km)} km`], ['age', `${F(M.ageAt(km))} 百万年`]]; } },
  // 4.4
  ...Object.fromEntries(M.EONS.map(e => [e.key, { text: `${e.name} 宙。`, facts: () => [['from', `${e.from} 十亿年前`], ['to', `${e.to || 'today'}${e.to ? " 十亿年前" : ''}`], ["在钟面上", `${M.hm(M.clockH(e.from))} to ${M.hm(M.clockH(e.to))}`]] }])),
  events: { text: "地球历史上的里程碑,按其年龄排列。", facts: () => M.EVENTS.slice(1).map(([n, ga]) => [n, M.hm(M.clockH(ga))]) },
  hand: { text: "指针从午夜地球形成时扫起,到下一个午夜的今天。", facts: s => { const h = M.clockNow(s.c); return [['time', M.hm(h)], ["十亿年前", F(M.EARTH_AGE * (1 - h / 24), 2)]]; } },
  // 4.5
  o2: { text: "大气中的氧,以今天 20.95% 为基准的份额表示。示意图:已发表的重建结果并不一致,尤其是在 2 到 0.6 十亿年前之间。", facts: s => { const g = M.oxyGa(s.c); return [["十亿年前", F(g, 2)], ['oxygen', `今天的 ${Math.round(100 * M.o2At(g))}%`]]; } },
  goe: { text: "大氧化事件:蓝细菌产生的氧气终于超过了岩石和溶解的铁所能吸收的量。", facts: () => [['when', `${M.GOE[0]}–${M.GOE[1]} 十亿年前`]] },
  life: { text: "改变了地球的生命史里程碑。", facts: () => [['stromatolites', `${M.STROMATOLITE} 十亿年前`], ['plants on land', `${EV['plants on land'] * 1000} 百万年前`]] },
};
