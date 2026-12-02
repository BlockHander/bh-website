// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const num = x => +x.toFixed(4);
const pct = x => `${Math.round(x * 100)}%`;
const { R, TK } = M;

export const PAGES = [
  {
    kicker: "第 2 章", title: "细胞的结构与功能", sub: "区室与膜",
    body: `
      <p class="lede">每一种生物都由细胞构成,每个细胞都是一个装着水和化学物质的袋子,由膜与外界隔开。</p>
      <p>图中是一个被剖开的动物细胞。<b>质膜</b>之内是<b>细胞质</b>,在这样的真核细胞中还有<b>细胞器</b>:它们是各有自己的膜的小区室,各司其职。</p>
      <p>蓝色的囊泡把新合成的蛋白质从内质网运到高尔基体,再运到质膜,蛋白质在那里离开细胞。</p>
      <p>本章先介绍各种细胞器及其功能,解释细胞为什么保持很小,再讲质膜:它由什么构成,什么物质以何种方式穿过它,水如何移动,以及细胞器本身从何而来。</p>`,
    cam: { target: [ST.cell + 0.2, 0, 0], az: 20, el: 14, dist: 36 }, lit: 'vesicles', look: {}, scene: 'cell',
    fig: "剖开的动物细胞",
  },
  {
    kicker: '2.1', title: "细胞的各个部分", sub: "核糖体与内膜系统",
    body: `
      <p class="lede">细胞器分担真核细胞的工作。原核生物,即细菌和古菌,没有细胞核,也没有膜包被的细胞器,但每个细胞都有质膜、细胞质、DNA 和核糖体。</p>
      <p><b>核糖体</b>合成蛋白质。每个核糖体由 rRNA 和蛋白质组成,没有膜。所有生命形式中都有核糖体,这是共同祖先的证据。<b>游离核糖体</b>合成供细胞质基质使用的蛋白质;附着在内质网上的核糖体合成膜蛋白、细胞器蛋白和分泌蛋白。</p>
      <p><b>内膜系统</b>是由囊泡联系起来的一组膜:核膜、内质网、高尔基体、溶酶体、液泡和质膜。</p>
      <table class="data">
        <tr><th>细胞器</th><th>功能</th></tr>
        <tr><td>细胞核</td><td>储存 DNA;双层膜,即核膜</td></tr>
        <tr><td>粗面内质网</td><td>附有核糖体的膜:蛋白质合成、折叠、运输</td></tr>
        <tr><td>滑面内质网</td><td>没有核糖体:脂质合成、解毒</td></tr>
        <tr><td>高尔基体</td><td>对蛋白质进行化学修饰(例如加上糖类),并对其分选和包装</td></tr>
      </table>
      <p>所以,一个要输出的蛋白质依次经过 ${M.ROUTE.join(' → ')},在它们之间由囊泡运送。</p>
      <table class="data">
        <tr><th></th><th>典型大小</th><th></th></tr>
        ${M.SIZES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.cell + 0.5, 0.2, 0], az: 24, el: 12, dist: 27 }, lit: 'golgi', look: {}, scene: 'cell',
    fig: "内膜系统的运输路线",
  },
  {
    kicker: '2.1', title: "线粒体、叶绿体、溶酶体和液泡", sub: "能量、储存与回收",
    body: `
      <p class="lede">植物细胞具有动物细胞的所有细胞器,但(大多)没有溶酶体,另外还有叶绿体、一个大的中央液泡和细胞壁。</p>
      <p><b>线粒体</b>有双层膜:光滑的外膜和折叠的内膜,内膜的折叠称为<b>嵴</b>。它们通过细胞呼吸产生细胞所需的大部分 ATP(第3章)。</p>
      <p><b>叶绿体</b>存在于植物和藻类中,也有双层膜。内部有一叠叠膜囊,即<b>类囊体</b>,浸在称为<b>基质</b>的液体中。它们在光合作用中捕获光能。</p>
      <p><b>溶酶体</b>是含水解酶的膜囊。它们消化细胞摄入的物质,回收衰老的部件,并参与<b>细胞凋亡</b>,即程序性细胞死亡。</p>
      <p><b>液泡</b>储存和释放水、离子、大分子和废物。</p>
      <table class="data">
        <tr><th></th><th>植物细胞</th><th>动物细胞</th></tr>
        <tr><td>数量</td><td>通常一个,位于中央</td><td>若干个,较小</td></tr>
        <tr><td>大小</td><td>大:常占细胞的大部分</td><td>小</td></tr>
        <tr><td>主要功能</td><td>储水:其压力使细胞保持坚挺(膨压)</td><td>储存、运输、消化</td></tr>
      </table>
      <p>图中液泡占细胞的 ${pct(M.VAC_SHARE)},叶绿体和线粒体随着流动的细胞质绕液泡运动:这就是<b>细胞质流动</b>。</p>`,
    cam: { target: [ST.plant, 0, 0], az: 14, el: 12, dist: 31 }, lit: 'vacuole', look: {}, scene: 'plant',
    fig: "植物细胞",
  },
  {
    kicker: '2.2', title: "细胞为什么很小", sub: "表面积与体积之比",
    body: `
      <p class="lede">细胞通过表面交换食物、氧气、废物和热量,但它对这些的需求随体积增大。细胞长大时,体积的增长快于表面积。</p>
      <p>对于边长为 <i>s</i> 的立方体:</p>
      <div class="eq">${tex(String.raw`\frac{SA}{V} = \frac{6s^2}{s^3} = \frac{6}{s}`)}</div>
      <table class="data">
        <tr><th>边长 (µm)</th>${M.SIZE.sides.map(s => `<td>${s}</td>`).join('')}</tr>
        <tr><th>表面积 (µm²)</th>${M.SIZE.sides.map(s => `<td>${M.sa(s)}</td>`).join('')}</tr>
        <tr><th>体积 (µm³)</th>${M.SIZE.sides.map(s => `<td>${M.vol(s)}</td>`).join('')}</tr>
        <tr><th>SA:V (µm⁻¹)</th>${M.SIZE.sides.map(s => `<td>${num(M.ratio(s))}</td>`).join('')}</tr>
      </table>
      <p>边长加倍,表面积变为 4 倍,体积却变为 8 倍,所以比值减半。</p>
      <p><b>球体。</b>${tex.inline(String.raw`SA/V = 4\pi r^2 / \tfrac43\pi r^3 = 3/r`)}。半径为 ${M.SPH.r1} µm 的细胞,SA:V = ${num(M.sphRatio(M.SPH.r1))} µm⁻¹;半径为 ${M.SPH.r2} µm 时,为 ${num(M.sphRatio(M.SPH.r2))} µm⁻¹,每单位体积的表面积只有一半。</p>
      <p>把边长为 ${M.SPLIT.big} 的立方体切成 ${M.SPLIT_N} 个边长为 ${M.SPLIT.small} 的立方体:体积不变,表面积变为 ${M.SPLIT_GAIN} 倍。细胞通过分裂、变扁或折叠细胞膜(微绒毛、根毛)来保持较高的比值;大型生物则形成肺泡、小肠绒毛等交换表面。</p>
      <p>这个比值还决定热量散失。小型动物每克体重的表面积更大,散热更快,因此每克体重的代谢率比大型动物更高。</p>`,
    cam: { target: [ST.size - 0.8, 0.4, 0], az: -6, el: 8, dist: 31 }, lit: 'ratio', look: {}, scene: 'size',
    fig: "表面积与体积的对比",
  },
  {
    kicker: '2.3', title: "流动镶嵌模型", sub: "脂质薄层上漂浮着蛋白质",
    body: `      <p class="lede">质膜是一层<b>磷脂双分子层</b>,其中镶嵌着蛋白质,外表面连有糖类。</p>
      <p>磷脂具有<b>两亲性</b>:一个亲水的磷酸头部和两条疏水的脂肪酸尾部。在水中,磷脂形成两层,头部朝外面向两侧的水,尾部藏在中间。</p>
      <p>膜蛋白也遵循同样的规则。<b>整合蛋白</b>贯穿双分子层:其非极性(疏水)氨基酸朝向脂质尾部,极性和带电(亲水)氨基酸朝向水。<b>外周蛋白</b>则松散地附着在膜的表面。</p>
      <p>膜是<b>流动的</b>:脂质和大多数蛋白质会沿侧向漂移,如图所示。脂质从一层翻转到另一层很少发生。散布在脂质中的蛋白质构成了<b>镶嵌</b>。</p>
      <p><b>胆固醇</b>存在于脊椎动物细胞的脂质中,能调节膜的流动性:温度高时使膜稳定,温度低时防止膜堆积凝固。</p>
      <p><b>糖蛋白</b>和<b>糖脂</b>在外表面带有短的糖链,用于细胞识别。</p>`,
    cam: { target: [ST.fluid, 0, 0], az: 18, el: 30, dist: 30 }, lit: 'proteins', look: {}, scene: 'fluid',
    fig: "流动镶嵌模型",
  },
  {
    kicker: '2.4', title: "选择透过性", sub: "疏水核心起决定作用",
    body: `      <p class="lede">膜允许某些物质通过,而不允许另一些物质通过。屏障就是双分子层疏水的中间部分。</p>
      <table class="data">
        <tr><th>分子</th><th>类型</th><th>能否穿过双分子层</th></tr>
        ${M.PERM.map(p => `<tr><td>${p.name}</td><td>${p.kind}</td><td>${p.crosses}</td></tr>`).join('')}
      </table>
      <p>小的非极性分子(O<sub>2</sub>、CO<sub>2</sub>、N<sub>2</sub>)溶于脂质尾部,直接穿过。水分子足够小,可以少量渗过,但大部分通过蛋白质通道。大的极性分子和离子被水合层包围,不能进入非极性的内部:它们需要<b>转运蛋白</b>。</p>
      <p>因此,细胞通过膜中放入哪些蛋白质来控制什么能通过,从而使内部不同于外部。</p>
      <p><b>细胞壁。</b>植物、真菌和大多数原核生物在质膜外有细胞壁:植物是纤维素,真菌是几丁质,细菌是肽聚糖。细胞壁提供形状和支持,对某些物质是又一道屏障,并能抵抗水进入产生的压力,使细胞不会胀破(渗透裂解)。</p>`,
    cam: { target: [ST.perm, 0.3, 0], az: 0, el: 6, dist: 31 }, lit: 'nonpolar', look: {}, scene: 'perm',
    fig: "什么能穿过纯磷脂双分子层",
  },
  {
    kicker: '2.5', title: "跨膜运输", sub: "被动运输、主动运输和胞吞胞吐",
    body: `      <p class="lede">物质跨膜,要么顺浓度梯度,不需代价;要么逆浓度梯度,需要付出能量。</p>
      <p><b>被动运输</b>是分子从高浓度向低浓度的净移动,不需要输入代谢能量。分子双向都能穿过(红色,左),但从拥挤一侧穿过的更多,所以净流动顺梯度进行,直到浓度相等。穿过双分子层的扩散,以及通过蛋白质的协助扩散(2.6),都属于被动运输。</p>
      <p><b>主动运输</b>使分子从低浓度移向高浓度。它需要直接输入能量,通常来自 ATP,还需要一种转运蛋白:泵(蓝色,中间)。钠钾泵(2.8)是必须掌握的例子。</p>
      <p>选择透过性加上主动运输,就是细胞在膜两侧建立并维持<b>浓度梯度</b>的方式。</p>
      <p>大分子和颗粒通过囊泡成批运输,同样需要能量。在<b>胞吐</b>中,囊泡与质膜融合,把内容物释放到细胞外:细胞就是这样分泌激素等蛋白质的。在<b>胞吞</b>中,膜向内凹陷包住物质,再脱落成囊泡:<b>吞噬作用</b>(颗粒、整个细胞)、<b>胞饮作用</b>(液体)、<b>受体介导的胞吞</b>(与受体结合的特定分子)。</p>`,
    cam: { target: [ST.trans + 0.3, 0, 0], az: 0, el: 6, dist: 41 }, lit: 'diffuse', look: {}, scene: 'trans',
    fig: "顺浓度、逆浓度与大分子运输",
  },
  {
    kicker: '2.6', title: "协助扩散", sub: "顺浓度梯度,通过蛋白质",
    body: `      <p class="lede">离子和大的极性分子需要膜蛋白才能通过。当它们顺梯度通过膜蛋白时,称为<b>协助扩散</b>:被动的,不消耗 ATP。</p>
      <p><b>通道蛋白</b>形成孔道。带电离子,包括 Na<sup>+</sup> 和 K<sup>+</sup>,需要通道才能通过。许多通道只允许一种离子通过:图中 K<sup>+</sup> 通道让 K<sup>+</sup>(蓝色)顺梯度流出,而不让 Na<sup>+</sup>(红色)通过。许多通道是<b>门控的</b>,只在响应信号时才打开。</p>
      <p><b>水通道蛋白</b>是水的通道。大量的水通过它们,以单行排列,借渗透作用穿过膜。</p>
      <p><b>载体蛋白</b>在一侧结合葡萄糖等分子,改变形状,再在另一侧释放。顺梯度以这种方式运输仍然是被动的。</p>
      <p>由于离子带电,它们通过通道的移动可使膜的一侧比另一侧更偏正:膜变得<b>极化</b>。</p>`,
    cam: { target: [ST.facil, 0.1, 0], az: 0, el: 7, dist: 30 }, lit: 'channel', look: {}, scene: 'facil',
    fig: "K⁺ 通道和水通道蛋白",
  },
  {
    kicker: '2.7', title: "渗透压与水势", sub: "水往哪个方向移动",
    body: `      <p class="lede"><b>渗透</b>是水穿过选择透过性膜的扩散。水向溶质更多的一侧移动。</p>
      <p>与细胞相比,溶液可以是<b>低渗的</b>(溶质较少:水进入细胞)、<b>等渗的</b>(相等:无净移动)或<b>高渗的</b>(溶质较多:水流出细胞)。图中,外液的浓度在 ${M.TON.lo} M 到 ${M.TON.hi} M 之间变化,细胞内为 ${M.TON.C0} M。</p>
      <p><b>水势</b> Ψ 用数值表示这一点。水从较高的 Ψ 移向较低的 Ψ。</p>
      <div class="eq">${tex(String.raw`\Psi = \Psi_s + \Psi_p, \qquad \Psi_s = -iCRT`)}</div>
      <p><i>i</i> 是电离常数(蔗糖为 1,NaCl 为 2),<i>C</i> 是摩尔浓度,<i>R</i> = ${R} L·bar/(mol·K),<i>T</i> 以开尔文为单位。敞口烧杯中的纯水 Ψ = 0;溶质使 Ψ<sub>s</sub> 为负;压力 Ψ<sub>p</sub> 使 Ψ 升高。</p>
      <p><b>例题。</b>一份 ${M.BATH.C} M 的蔗糖溶液,暴露在空气中,温度为 ${TK - 273} °C:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Psi_s &= -(${M.BATH.i})(${M.BATH.C})(${R})(${TK}) \\ &= ${t(M.BATH_PSI)}\ \text{bar} = \Psi\end{aligned}`)}</div>
      <p>一个植物细胞的 Ψ<sub>s</sub> = ${f(M.PCELL.psiS, 1)} bar,Ψ<sub>p</sub> = +${f(M.PCELL.psiP, 1)} bar,则 Ψ = ${f(M.PCELL_PSI, 1)} bar。把它放入这种溶液中,它会失水:${f(M.PCELL_PSI, 1)} 高于 ${f(M.BATH_PSI)}。</p>
      <p>动物细胞没有细胞壁:在低渗溶液中会膨胀甚至胀破;在高渗溶液中会皱缩。植物细胞在低渗溶液中,质膜紧压细胞壁,变得<b>膨胀</b>(膨压足),这是它的健康状态;在高渗溶液中,细胞质与细胞壁分离:<b>质壁分离</b>。</p>
      <p><b>渗透调节</b>使水和溶质保持平衡:淡水原生生物用伸缩泡把水排出;动物调节血液中的溶质。</p>`,
    cam: { target: [ST.tonic, 0.2, 0], az: 8, el: 12, dist: 33 }, lit: 'acell', look: {}, scene: 'tonic',
    fig: "溶液变化中的细胞",
  },
  {
    kicker: '2.8', title: "钠钾泵", sub: "主动运输,每次消耗一个 ATP",
    body: `      <p class="lede">每消耗一个 ATP,Na<sup>+</sup>/K<sup>+</sup> ATP 酶把 ${M.PUMP.na} 个 Na<sup>+</sup> 泵出细胞,把 ${M.PUMP.k} 个 K<sup>+</sup> 泵入细胞,二者都是逆梯度进行。</p>
      <table class="data">
        <tr><th>步骤</th><th></th></tr>
        ${M.PUMP_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>能量用于改变泵的形状:ATP 把最后一个磷酸基团转移给泵,泵改变形状并向外侧打开;磷酸基团离开后,泵恢复原状。</p>
      <table class="data">
        <tr><th>典型值</th><th>细胞外</th><th>细胞内</th></tr>
        <tr><td>Na<sup>+</sup>(mM)</td><td>${M.PUMP.naOut}</td><td>${M.PUMP.naIn}</td></tr>
        <tr><td>K<sup>+</sup>(mM)</td><td>${M.PUMP.kOut}</td><td>${M.PUMP.kIn}</td></tr>
      </table>
      <p>每个循环泵出的正电荷比泵入的多 ${M.NET_CHARGE}。由于 K<sup>+</sup> 通过通道外漏,这使细胞内部保持负电性:即<b>膜电位</b>,静息神经元中约为 ${M.PUMP.rest} mV。</p>
      <p>没有 ATP,泵就会停止工作,梯度会因扩散而逐渐消失。</p>`,
    cam: { target: [ST.pump, 0, 0], az: 0, el: 6, dist: 26 }, lit: 'pump', look: {}, scene: 'pump',
    fig: "Na⁺/K⁺ 泵",
  },
  {
    kicker: '2.9', title: "区室化", sub: "膜把各种反应隔开",
    body: `      <p class="lede">内膜把真核细胞分隔成多个区室,每个区室有各自的条件和酶。</p>
      <p><b>减少竞争性反应。</b>溶酶体把会消化细胞自身的水解酶隔在膜内,其 pH 为 ${M.LYSO.pH},而细胞质基质为 ${M.LYSO.cyto}。这相当于 H<sup>+</sup> 浓度的 ${tex.inline(String.raw`10^{${M.LYSO.cyto} - ${M.LYSO.pH}} \approx ${Math.round(M.H_RATIO)}`)} 倍。这些酶在酸性 pH 下作用最佳,所以泄漏到细胞质基质中的酶几乎不造成危害。</p>
      <p><b>更大的表面积。</b>许多反应在膜上进行,所以膜的面积限制了反应。线粒体内膜折叠成嵴;图中这些折叠使其面积达到光滑外膜的 ${f(M.FOLD_GAIN, 1)} 倍。叶绿体也以同样方式堆叠类囊体。</p>
      <p>两层膜还形成两个空间:线粒体有<b>膜间隙</b>和内部的<b>基质</b>,第 3 章会用到它们之间的差异。</p>`,
    cam: { target: [ST.comp, 0.1, 0], az: 10, el: 10, dist: 26 }, lit: 'cristae', look: {}, scene: 'comp',
    fig: "折叠与区室",
  },
  {
    kicker: '2.10', title: "细胞器从何而来", sub: "内共生",
    body: `      <p class="lede">线粒体和叶绿体原本是自由生活的原核生物,被祖先宿主细胞摄入并保留下来:这就是<b>内共生</b>。</p>
      <p>图中,宿主细胞吞入一个需氧细菌。它没有被消化,而是在宿主提供的膜内继续生活并分裂。它的后代就是线粒体。后来,在通向植物和藻类的谱系中,一个已经有线粒体的细胞又摄入了一个光合细菌(蓝细菌):这就是叶绿体的祖先。</p>
      <table class="data">
        <tr><th>证据</th><th>线粒体和叶绿体</th></tr>
        <tr><td>膜</td><td>两层:内膜来自细菌,外膜来自宿主</td></tr>
        <tr><td>DNA</td><td>自身的环状 DNA,与细菌相似</td></tr>
        <tr><td>核糖体</td><td>自身的核糖体,与细菌的核糖体相似</td></tr>
        <tr><td>增殖</td><td>像细菌一样以二分裂方式增殖,与细胞分裂无关</td></tr>
        <tr><td>大小</td><td>与细菌大小相近</td></tr>
      </table>
      <p>原核生物没有内部的膜结合细胞器,但内部有具有特殊结构和功能的区域,例如存放 DNA 的拟核。真核细胞把 DNA 保存在细胞核中,把反应安排在膜结合细胞器中。</p>`,
    cam: { target: [ST.endo + 0.6, 0.1, 0], az: 30, el: 16, dist: 30 }, lit: 'bact', look: {}, scene: 'endo',
    fig: "内共生学说",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const stageName = u => M.ROUTE[M.vesStage(u)];
export const PLATES = {
  membrane: { text: "质膜:含蛋白质的磷脂双分子层,包围着细胞质。它决定哪些物质可以进出。", facts: () => [["组成成分", "磷脂、蛋白质、胆固醇、糖类"], ['in', "所有细胞"]] },
  nucleus: { text: "细胞核含有细胞的 DNA。核被膜是带核孔的双层膜;颜色较深的核仁是核糖体装配的地方。", facts: () => [['membranes', '2'], ["原核生物中", "无:DNA 位于拟核"]] },
  rer: { text: "粗面内质网:与核被膜相连的膜片层,表面附着核糖体。在这里合成的蛋白质进入内质网,经折叠后由囊泡运往下一站。", facts: () => [['ribosomes', 'bound'], ['makes', "分泌蛋白和膜蛋白"]] },
  ser: { text: "滑面内质网:没有核糖体的管状结构。它合成脂质,并对药物和毒物解毒。", facts: () => [['ribosomes', 'none']] },
  golgi: { text: "高尔基体:由扁平膜囊堆叠而成。来自内质网的囊泡到达顺面;蛋白质在通过时被修饰,再从反面以新的囊泡离开。", facts: s => [["囊泡 1", stageName(M.vesU(s.c, 0))], ["囊泡 2", stageName(M.vesU(s.c, 1))], ["囊泡 3", stageName(M.vesU(s.c, 2))]] },
  vesicles: { text: "运输囊泡从一层膜出芽,再与下一层膜融合,沿内膜系统运送蛋白质。到达质膜时,囊泡把内容物排到细胞外:这就是胞吐。", facts: s => [0, 1, 2].map(k => [`vesicle ${k + 1}`, stageName(M.vesU(s.c, k))]) },
  mito: { text: "线粒体:外膜光滑,内膜折叠。细胞所需的大部分 ATP 由它们产生。", facts: () => [['membranes', '2'], ["自身 DNA", "有,环状"]] },
  lyso: { text: "溶酶体:含水解酶的膜囊,能消化食物、回收衰老的细胞器,并参与细胞凋亡。", facts: () => [['inside', `pH ${M.LYSO.pH}`]] },
  ribo: { text: "游离核糖体位于细胞质基质中:由 rRNA 和蛋白质构成,没有膜。它们合成留在细胞质基质中的蛋白质。", facts: () => [['size', "25 nm"], ['in', "所有细胞"]] },
  wall: { text: "细胞壁位于质膜外侧:植物的细胞壁由纤维素构成。它使细胞保持形状,并抵抗内部水分产生的压力。", facts: () => [['plants', 'cellulose'], ['fungi', 'chitin'], ['bacteria', 'peptidoglycan']] },
  vacuole: { text: "中央液泡,外有称为液泡膜的膜包围。它储存水、离子和废物;其中的水向外挤压,使细胞保持膨压。", facts: () => [["占细胞的比例(图中)", pct(M.VAC_SHARE)], ["动物细胞中", "小,数量多"]] },
  pnucleus: { text: "植物细胞的细胞核,被液泡挤向细胞边缘。", facts: () => [] },
  chloro: { text: "叶绿体:双层膜,内部有堆叠的类囊体。光合作用在这里进行。它们随流动的细胞质绕着液泡运动。", facts: s => [["一圈", `${M.PLANT.stream} s`], ['membranes', "2(另有类囊体)"]] },
  pmito: { text: "植物细胞既有叶绿体,也有线粒体:它们同样要进行呼吸。", facts: () => [] },
  cube: { text: "边长为 s 的立方体细胞。它的表面积按 s² 增长,体积按 s³ 增长。", facts: s => { const x = M.sizeS(s.c); return [['side', `${f(x)} µm`], ["表面积 6s²", `${f(M.sa(x), 1)} µm²`], ["体积 s³", `${f(M.vol(x), 1)} µm³`]]; } },
  ratio: { text: "立方体的 SA:V = 6/s:边长每增加一倍,比值就减半。", facts: s => { const x = M.sizeS(s.c); return [['side', `${f(x)} µm`], ['SA:V', `${f(M.ratio(x))} µm⁻¹`]]; } },
  lipids: { text: "磷脂:亲水的头部在两侧朝向水;疏水的尾部在中间相对。它们在自己所在的那一层内横向漂移。", facts: () => [['heads', "亲水(磷酸基团)"], ['tails', "疏水(脂肪酸)"]] },
  proteins: { text: "整合蛋白贯穿双分子层:与尾部接触的部分是疏水氨基酸,与水接触的部分是亲水氨基酸。它们在脂质中漂移。", facts: () => [['jobs', "运输、受体、酶、附着"]] },
  glyco: { text: "糖蛋白:带有糖链的蛋白质,总是位于外侧。细胞靠它们相互识别。", facts: () => [] },
  peripheral: { text: "外周蛋白位于膜的表面,与脂质头部或整合蛋白结合,不在疏水的内部。", facts: () => [] },
  pbilayer: { text: "双分子层的非极性内部是屏障:它让小的非极性分子通过,把离子和大的极性分子挡在外面。", facts: () => M.PERM.map(p => [p.name.replace(/<[^>]+>/g, ''), p.crosses]) },
  nonpolar: { text: "O₂ 和 CO₂:分子小且非极性,能溶于脂质尾部,直接扩散通过。", facts: () => [['crosses', 'freely']] },
  water: { text: "水分子小但有极性。少量水能直接穿过双分子层(这里三者之一);大部分通过水通道蛋白。", facts: () => [['crosses', 'slowly']] },
  polar: { text: "葡萄糖分子大且有极性:疏水内部把它挡在外面。它通过载体蛋白跨膜。", facts: () => [['crosses', "只有借助蛋白质"]] },
  ions: { text: "离子带电,并带有一层水分子外壳,不能进入非极性内部。它们通过通道和泵跨膜。", facts: () => [['crosses', "只有借助蛋白质"]] },
  diffuse: { text: "扩散:分子随机运动,双向都有穿越,但从较拥挤的一侧穿越的更多,因此净移动方向是顺浓度梯度。", facts: () => [["膜外(图中)", `${M.TRANS.top}`], ["膜内(图中)", `${M.TRANS.bottom}`], ['energy', 'none']] },
  active: { text: "泵把分子从低浓度一侧运到高浓度一侧,即逆浓度梯度。这需要 ATP。", facts: () => [['outside', `${M.TRANS.pumpedTop}`], ['inside', `${M.TRANS.pumpedBottom}`], ['energy', 'ATP']] },
  exocyt: { text: "胞吐:囊泡与质膜融合,把内容物释放到细胞外。细胞以这种方式分泌蛋白质。", facts: () => [["需要能量", 'yes']] },
  endocyt: { text: "胞吞:膜围住物质向内凹陷,再以囊泡形式脱落。吞噬作用、胞饮作用和受体介导的胞吞都属于胞吞。", facts: () => [["需要能量", 'yes']] },
  channel: { text: "K⁺ 通道:由蛋白质围成的孔道。细胞内 K⁺ 浓度高,它们排成单列从中流出。通道有选择性:Na⁺ 不能通过。", facts: s => [["通过的 K⁺(自开始)", `${M.kThrough(s.c)}`], ['energy', "无:被动运输"]] },
  aqua: { text: "水通道蛋白:供水通过的通道。这里细胞处于低渗溶液中,所以水进入细胞。", facts: () => [["每一循环(图中)", `${M.FACIL.wPer} H₂O`]] },
  kions: { text: "K⁺ 离子:内多外少。通过开放的通道,它们顺梯度向外移动。", facts: () => [] },
  naions: { text: "Na⁺ 离子:外多内少。这个通道不允许它们通过。", facts: () => [] },
  wfile: { text: "水分子排成单列通过水通道蛋白,从水势较高的一侧(外部)到水势较低的一侧(内部)。", facts: () => [] },
  bath: { text: "浴液:其溶质浓度在细胞自身浓度上下波动。", facts: s => { const C = M.cOut(s.c); return [['concentration', `${f(C)} M`], ["Ψ = −CRT", `${f(M.psiOut(s.c))} bar`], ["现在对动物细胞而言", M.tonicity(C, M.cIn(s.c))]]; } },
  acell: { text: "动物细胞没有细胞壁。浴液低渗时水进入(细胞膨胀),高渗时水流出(细胞皱缩)。溶质量不变,因此浓度随体积变化。", facts: s => [["细胞浓度", `${f(M.cIn(s.c))} M`], ["Ψ 细胞", `${f(M.psiCell(s.c))} bar`], ["Ψ 外液", `${f(M.psiOut(s.c))} bar`], ['volume', `${f(M.volFactor(s.c))} × 正常体积`]] },
  pcell: { text: "植物细胞。在低渗浴液中,它充满细胞壁并产生压力(膨胀);在高渗浴液中,原生质体与细胞壁分离(质壁分离)。", facts: s => [["Ψp(压力势)", `${f(M.plantPsiP(s.c))} bar`], ["原生质体体积", `${f(M.plantVol(s.c))} × 满胀体积`]] },
  pump: { text: "Na⁺/K⁺ 泵:一种蛋白质,交替向细胞质和细胞外开口,由 ATP 的磷酸化供能。", facts: s => [['now', M.pumpStep(s.c)], ['cycles', `${M.pumpCycles(s.c)}`]] },
  na: { text: "Na⁺:每个循环泵出 3 个,逆梯度(外侧更多)。", facts: s => [["泵出", `${M.PUMP.na * M.pumpCycles(s.c)}`], ["外 / 内", `${M.PUMP.naOut} / ${M.PUMP.naIn} mM`]] },
  k: { text: "K⁺:每个循环泵入 2 个,逆梯度(内侧更多)。", facts: s => [["泵入", `${M.PUMP.k * M.pumpCycles(s.c)}`], ["内 / 外", `${M.PUMP.kIn} / ${M.PUMP.kOut} mM`]] },
  atp: { text: "ATP 把末端磷酸基团交给泵;ADP 离开。每个循环消耗一个 ATP。", facts: s => [["消耗的 ATP", `${M.pumpCycles(s.c)}`]] },
  mitoc: { text: "剖开的线粒体:外膜、折叠的内膜,以及基质中自身的环状 DNA。", facts: () => [["外表面积(图中)", `${f(M.OUTER_AREA, 1)}`], ["内表面积(图中)", `${f(M.INNER_AREA, 1)}`]] },
  cristae: { text: "嵴:内膜的折叠。合成 ATP 的酶位于嵴上,所以折叠越多,酶就越多。", facts: () => [["折叠数(图中)", `${M.MITO.n}`], ["内表面积 ÷ 外表面积", `${f(M.FOLD_GAIN, 2)}`]] },
  lysoc: { text: "溶酶体:水解酶(红色)位于酸性的隔室中,与细胞其余部分隔开。", facts: () => [["内部 pH", `${M.LYSO.pH}`], ["细胞质基质的 pH", `${M.LYSO.cyto}`], ["H⁺ 比值", `≈ ${Math.round(M.H_RATIO)}×`]] },
  cargo: { text: "食物泡与溶酶体融合;其中的多聚体被水解为细胞可利用的单体。", facts: () => [] },
  host: { text: "宿主:一个比细菌更大的祖先细胞,通过吞入把细菌摄入体内。", facts: () => [] },
  bact: { text: "需氧细菌:被保留而没有被消化。它最终位于两层膜之内,一层是自身的膜,一层来自宿主,并保留自己的 DNA 和分裂方式。", facts: s => [['now', M.endoStep(s.c)]] },
  mitos: { text: "线粒体:被吞入细菌的后代。有两层膜、自身的环状 DNA 和核糖体;以二分裂方式增殖。", facts: () => [] },
};
