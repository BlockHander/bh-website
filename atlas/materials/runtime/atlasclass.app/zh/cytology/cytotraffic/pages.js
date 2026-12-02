// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第 4 章", title: "囊泡运输", sub: "外被、SNARE、高尔基体和内吞作用",
    body: `
      <p class="lede">进入内质网的蛋白质再也不必穿过膜了。它们在小小的膜泡,即囊泡中运输,囊泡从一个区室出芽,与下一个区室融合,同时带着内容物和自己的膜。</p>
      <p>细胞中有两条路线。<b>分泌</b>(生物合成)路线向外:内质网、高尔基体,然后是溶酶体、分泌颗粒或细胞表面。<b>内吞</b>路线向内:从细胞表面到内体和溶酶体。两条路线依赖相同的步骤:出芽、对接、融合。</p>
      <p>詹姆斯·罗斯曼(James Rothman)、兰迪·谢克曼(Randy Schekman)和托马斯·聚德霍夫(Thomas Südhof)因阐明这套机器,共同获得 2013 年诺贝尔生理学或医学奖。</p>`,
    cam: { target: [ST.bud, 0, 0], az: -12, el: 8, dist: 25 }, lit: 'clathrin', look: {}, scene: 'bud',
    fig: "一个正在出芽的包被囊泡",
  },
  {
    kicker: '4.1', title: "包被囊泡", sub: "从膜上出芽",
    body: `
      <p class="lede">平坦的膜不会自己出芽。蛋白质<b>外被</b>组装在膜的细胞质基质一面,聚集合适的货物,并把膜弯成一个芽。</p>
      <table class="data">
        <tr><th>外被</th><th>路线</th><th>由什么招募</th></tr>
        ${M.COATS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p><b>网格蛋白</b>(clathrin)是由三条重链和三条轻链构成的三脚形三联体(triskelion);三联体相互锁合成由六边形和五边形组成的篮状结构。它并不接触货物:<b>衔接蛋白</b>同时结合网格蛋白和货物受体的尾部,所以是外被选择什么可以进入。随着芽加深,GTP 酶<b>发动蛋白</b>(dynamin)缠绕在它的颈部,把它缢断。不久之后,外被脱落,囊泡便可以融合。</p>
      <p>囊泡很小。一个直径 ${M.BUD.d} nm 的囊泡,膜面积为</p>
      <div class="eq">${tex(String.raw`4\pi r^2 = 4\pi \times ${M.BUD.d / 2}^2 \approx ${big(M.AREA80)}\ \text{nm}^2`)}</div>
      <p>在两层脂质单层中,每个脂质约占 ${M.BUD.lipidArea} nm²,所以它大约含有 ${big(M.LIPIDS80 / 1000)},000 个脂质。</p>
      <p>外被的时序由小 GTP 酶控制。Sar1(用于 COPII)和 Arf1(用于 COPI 以及高尔基体上的网格蛋白)只有在 GTP 形式时才结合膜;当它们水解 GTP 后就脱落,外被随之解体。</p>`,
    cam: { target: [ST.bud, 0, 0], az: 0, el: 6, dist: 23 }, lit: 'clathrin', look: {}, scene: 'bud',
    fig: "网格蛋白包被小窝被缢断",
  },
  {
    kicker: '4.2', title: "对接与融合", sub: "Rab、拴系蛋白和 SNARE",
    body: `
      <p class="lede">囊泡必须与正确的膜融合,而不是别的膜。有两个蛋白质家族负责匹配。</p>
      <p><b>Rab 蛋白</b>在人体中有 60 多种,是标记各区室的 GTP 酶:Rab5 标记早期内体,Rab7 标记晚期内体,Rab1 标记内质网到高尔基体的路线。囊泡上的 Rab-GTP 被正确靶膜上一种长的<b>拴系蛋白</b>捕获,拴系蛋白把囊泡拉过去。</p>
      <p><b>SNARE</b> 负责融合。囊泡上的 <b>v-SNARE</b>(突触处是突触小泡蛋白,synaptobrevin)与靶膜上的 <b>t-SNARE</b>(突触融合蛋白,syntaxin,和 SNAP-25)配对。它们的 ${M.SNARE.helices} 条螺旋,${M.SNARE.v} 条来自囊泡,${M.SNARE.t} 条来自靶膜,从顶端向膜的方向像拉链一样合拢,释放出的能量迫使两层脂双层合而为一。货物倾入靶膜内,囊泡的膜成为靶膜的一部分。</p>
      <p>此后,这些 SNARE 作为紧密的一束位于同一层膜中。<b>NSF</b> 是一种 ATP 酶,它把它们拉开,以便再次使用。</p>
      <table class="data">
        <tr><th>毒素</th><th>作用</th></tr>
        ${M.TOXINS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>这两种毒素都是针对神经元 SNARE 的蛋白酶:它们使突触小泡无法融合,递质就永远不会被释放。肉毒毒素在极小的剂量下,可用于医学和美容中使肌肉松弛。</p>`,
    cam: { target: [ST.snare, 0, 0], az: -8, el: 6, dist: 24 }, lit: 'snares', look: {}, scene: 'snare',
    fig: "一个囊泡正在对接和融合",
  },
  {
    kicker: '4.3', title: "高尔基体", sub: "加工与分选",
    body: `
      <p class="lede">高尔基体是一叠扁平的扁囊,通常有四到六个。物质在<b>顺</b>面从内质网进入,并在<b>反</b>面离开,按各自的目的地分选。</p>
      <p>货物通过的方式主要是<b>扁囊成熟</b>:新的顺面扁囊由从内质网到达的囊泡形成,然后每个扁囊沿堆叠向上移动并改变性质,同时 COPI 囊泡把它原来的酶运回后面较年轻的扁囊。货物乘在扁囊里前进;酶因为被运回而留在原处。图中显示的就是这一过程。</p>
      <p>在这一路上,每个蛋白质在内质网中获得的 N-连接寡糖被重新修饰:</p>
      <table class="data">
        <tr><th>位置</th><th>发生什么</th></tr>
        ${M.GLYCAN.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>有两种标签负责分选。可溶的内质网蛋白带有 C 端的 <b>KDEL</b>;如果它们漏到高尔基体,KDEL 受体就会结合它们,由 COPI 囊泡把它们带回。溶酶体酶在顺面高尔基体获得<b>甘露糖 6-磷酸</b>;在反面高尔基体网中,M6P 受体结合它们,并通过网格蛋白包被囊泡把它们送到内体,再从那里送到溶酶体。在 <b>I 细胞病</b>(I-cell disease)中,添加磷酸的酶缺失:溶酶体酶反而被分泌出去,未被消化的物质充满了溶酶体。</p>`,
    cam: { target: [ST.golgi, 0, 0], az: -18, el: 12, dist: 24 }, lit: 'golgiCargo', look: {}, scene: 'golgi',
    fig: "一个正在成熟的高尔基体堆叠",
  },
  {
    kicker: '4.4', title: "分泌", sub: "组成型和调节型胞吐",
    body: `
      <p class="lede">蛋白质沿两条路径从反面高尔基体网到达细胞表面。</p>
      <p>在<b>组成型分泌</b>中,每个细胞都一直在进行,囊泡从反面高尔基体出芽,一到达就与质膜融合。它们运来新的膜脂和膜蛋白,并分泌胶原蛋白等细胞外基质的蛋白质。没有其他分选信号的蛋白质默认走这条路。</p>
      <p>在<b>调节型分泌</b>中,特化的细胞(内分泌细胞、外分泌细胞、神经元)把蛋白质装进<b>分泌颗粒</b>,货物在其中浓缩成致密的核心。颗粒在膜附近等待,直到一个信号使它们融合,这个信号通常是细胞质基质 Ca²⁺ 从约 ${M.SEC.ca[0]} µM 升到约 ${M.SEC.ca[1]} µM。一个胰腺 β 细胞储存约 ${big(M.SEC.granules)} 个胰岛素颗粒;血糖升高会触发 Ca²⁺ 信号,把它们释放出去。</p>
      <p>蛋白质在途中可以被切开。前胰岛素原是一条链,在颗粒中被切成胰岛素的两条链和 C 肽,C 肽随胰岛素一同释放;所以 C 肽检测可以测出患者自己的胰腺制造了多少胰岛素。</p>
      <p>每一次融合都把囊泡的膜加到细胞表面上。大量分泌的细胞会无限膨胀,所以内吞作用以同样的速率把膜取回。</p>`,
    cam: { target: [ST.secrete, 0, 0], az: 0, el: 6, dist: 25 }, lit: 'granules', look: {}, scene: 'secrete',
    fig: "离开细胞的两种方式",
  },
  {
    kicker: '4.5', title: "内吞作用和溶酶体", sub: "LDL 受体",
    body: `
      <p class="lede">细胞通过<b>受体介导的内吞作用</b>摄取特定的大分子:受体聚集在网格蛋白包被小窝中,小窝向内出芽,货物被送到内体,通常还会送到溶酶体。</p>
      <p>典型的例子是胆固醇。它在血液中由<b>低密度脂蛋白</b>(LDL)运输,这种颗粒直径约 ${M.LDL.d} nm,每个颗粒携带约 ${big(M.LDL.esters)} 个胆固醇酯分子。在图中:</p>
      <table class="data">
        <tr><th>步骤</th><th></th></tr>
        <tr><td>1</td><td>LDL 与聚集在包被小窝中的 LDL 受体结合</td></tr>
        <tr><td>2</td><td>小窝向内出芽成为包被囊泡,并失去外被</td></tr>
        <tr><td>3</td><td>囊泡与<b>早期内体</b>融合,pH 约为 ${M.PH.earlyEndo}</td></tr>
        <tr><td>4</td><td>酸使 LDL 脱落;受体出芽并回到细胞表面</td></tr>
        <tr><td>5</td><td>LDL 继续前往溶酶体,其中的胆固醇酯被分解为游离胆固醇</td></tr>
      </table>
      <p>一个受体大约每 ${M.LDL.recycleMin} 分钟往返一次。迈克尔·布朗(Michael Brown)和约瑟夫·戈尔茨坦(Joseph Goldstein)通过研究<b>家族性高胆固醇血症</b>发现了这条途径:受体缺失或无法聚集在包被小窝中的患者,血液中的 LDL 居高不下,年纪轻轻就患上动脉粥样硬化。他们因此获得 1985 年诺贝尔生理学或医学奖。</p>
      <p><b>溶酶体</b>含有约 ${M.HYDROLASES} 种酸性水解酶,它们在 pH ${M.PH.lyso} 附近活性最高。V 型 ATP 酶把 H⁺ 泵入,使 [H⁺] 约为细胞质基质的 10<sup>${f(M.PH.cytosol - M.PH.lyso)}</sup> ≈ ${big(M.H_RATIO)} 倍。如果溶酶体渗漏,它的酶在细胞质基质的中性 pH 下几乎不造成损害。</p>
      <p>内吞作用十分繁忙。一个巨噬细胞每分钟摄入其质膜的约 ${M.MACRO.perMin}%,约 ${f(M.WHOLE_MIN, 0)} 分钟就摄入整个表面,并以同样快的速度把它送回。</p>`,
    cam: { target: [ST.ldl, 0, 0], az: -8, el: 6, dist: 26 }, lit: 'ldl', look: {}, scene: 'ldl',
    fig: "LDL 进入细胞",
  },
];

export const PLATES = {
  pm: { text: "质膜,网格蛋白包被小窝在这里形成。", facts: () => [['coat', 'clathrin']] },
  budVesicle: { text: "芽在渐窄的颈部上加深,并作为囊泡被缢断,带着货物受体(红色)。", facts: s => [['step', M.budStep(s.c)], ['diameter', `≈ ${M.BUD.d} nm`]] },
  clathrin: { text: "网格蛋白三联体(蓝色)在细胞质基质一面组装成笼状,囊泡脱离后再脱落。", facts: () => [['triskelion', "3 条重链 + 3 条轻链"], ['cage', "六边形和五边形"]] },
  dynamin: { text: "发动蛋白环绕颈部并利用 GTP 使它收缩,直到膜断开。", facts: () => [['energy', 'GTP']] },
  target: { text: "靶膜,带有只与正确囊泡匹配的 t-SNARE。", facts: () => [['t-SNAREs', "突触融合蛋白、SNAP-25"]] },
  dockVesicle: { text: "运输囊泡载着货物(红色),先对接,然后融合。", facts: s => [['step', M.fuseStep(s.c)]] },
  snares: { text: "一条 v-SNARE 螺旋(红色)和三条 t-SNARE 螺旋(蓝色)像拉链般合成一束,把两层膜拉到一起。", facts: () => [['helices', `${M.SNARE.v} + ${M.SNARE.t}`], ["被谁拆开", "NSF,利用 ATP"]] },
  rab: { text: "囊泡上的 Rab-GTP 被靶膜上的拴系蛋白捕获。", facts: () => [["人体中的 Rab", "60 多种"]] },
  stack: { text: "每个扁囊在顺面形成,向上移动,成熟,并以囊泡和颗粒的形式在反面离开。", facts: () => [['cisternae', "通常 4–6 个"]] },
  golgiCargo: { text: "分泌蛋白(红色)在各自的扁囊中向上穿过堆叠。", facts: () => M.GLYCAN.slice(1).map(([a, b]) => [a, b]) },
  retrieval: { text: "COPI 囊泡把高尔基体的酶运回较年轻的扁囊,并把逃逸的内质网蛋白(KDEL)运回内质网。", facts: () => [['coat', 'COPI'], ["内质网回收信号", 'KDEL']] },
  erExit: { text: "COPII 囊泡离开内质网出口位点,并融合成每个新的顺面扁囊。", facts: () => [['coat', 'COPII'], ['GTPase', 'Sar1']] },
  cellEdge: { text: "质膜,每次融合使它增大,每次内吞使它缩小。", facts: () => [['balance', "胞吐 = 内吞"]] },
  constitutive: { text: "囊泡一到达就融合,不需要信号。", facts: () => [['in', "所有细胞"]] },
  granules: { text: "致密核心的颗粒在膜下等待,当 Ca²⁺ 升高时一起融合。", facts: s => [['Ca²⁺', `${M.caAt(s.c)} µM`], ["β 细胞颗粒", `≈ ${big(M.SEC.granules)}`]] },
  calcium: { text: "触发因素:Ca²⁺ 通过通道进入,使细胞质基质中的水平暂时升高约十倍。", facts: s => [["当前的 Ca²⁺", `${M.caAt(s.c)} µM`]] },
  ldlMembrane: { text: "质膜,LDL 受体在这里聚集在包被小窝中。", facts: () => [["小窝外被", "网格蛋白 + AP2 衔接蛋白"]] },
  ldl: { text: "LDL 颗粒(红色):由磷脂、胆固醇和一个 apoB 蛋白构成的外壳,包着胆固醇酯的核心。", facts: s => [['step', M.ldlStep(s.c)], ['size', `≈ ${M.LDL.d} nm`], ["胆固醇酯", `≈ ${big(M.LDL.esters)}`]] },
  ldlR: { text: "LDL 受体(蓝色)被带入,在内体的酸性环境中放开 LDL,然后回到细胞表面。", facts: () => [["往返一次", `≈ ${M.LDL.recycleMin} 分钟`]] },
  endosome: { text: "早期内体,一个分选站:放开受体的物质继续前往溶酶体;受体返回。", facts: () => [['pH', `${M.PH.earlyEndo}`]] },
  lysosome: { text: "溶酶体,由质子泵维持酸性,大分子在这里被消化。", facts: () => [['pH', `${M.PH.lyso}`], ['hydrolases', `≈ ${M.HYDROLASES} 种`], ["[H⁺] 与细胞质基质之比", `${big(M.H_RATIO)} ×`]] },
};
