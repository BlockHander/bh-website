// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = (x, n = 0) => `${(x * 100).toFixed(n)}%`;
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第11章", title: "抵御疾病", sub: "屏障、白细胞和抗体",
    body: `
      <p class="lede">你被微生物包围着，其中少数能够以你为代价生活在你体内。身体把它们挡在外面，杀死那些进来的，并且记住它们。</p>
      <p>在图中,<b>抗体</b>(蓝色)通过细菌(红色)表面的分子找到它们，与之结合并把它们粘在一起，这样<b>吞噬细胞</b>就能把它们一并吞入。</p>
      <p>本章由外向内展开:<b>病原体</b>;皮肤和黏液构成的屏障；血液凝固；然后是免疫系统的两层,<b>先天免疫</b>(快速，每次都一样)和<b>适应性免疫</b>(特异，并有记忆)。接着是出了什么问题以及我们怎么办:HIV、抗生素与耐药性、疫苗与群体免疫，以及如何解读一次疫情的数据。</p>`,
    cam: { target: [ST.open + 0.4, 0.3, 0], az: 10, el: 10, dist: 30 }, lit: 'antibodies', look: {}, scene: 'open',
    fig: "细菌上的抗体",
  },
  {
    kicker: "C3.2 · IB Biology", title: "病原体", sub: "是什么引起传染病",
    body: `
      <p class="lede"><b>传染病</b>由<b>病原体</b>引起，病原体是入侵宿主并伤害它的生物或病毒，并且能从一个宿主传给另一个宿主。</p>
      <table class="data">
        <tr><th>病原体</th><th>典型大小</th><th>例子</th></tr>
        ${M.PATHOGENS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <ul>${M.PATHOGENS.map(([, , , d], k) => `<li><b>${["病毒", "细菌", "真菌", "原生生物"][k]}</b>: ${d}.</li>`).join('')}</ul>
      <p>大多数细菌、真菌和原生生物根本不是病原体。病毒不是细胞，通常也不被算作生物；但它们仍然是许多疾病的病因。</p>
      <p><b>有多快?</b>在理想条件下，有些细菌每 ${M.FISSION.minutes} 分钟二分裂一次。在 ${M.FISSION.hours} 小时内就是 ${M.FISSION_N} 次分裂:</p>
      <div class="eq">${tex(String.raw`2^{${M.FISSION_N}} = ${big(M.FISSION_CELLS).replace(/,/g, '{,}')}\ \text{cells from one}`)}</div>
      <p>这就是为什么感染可以在适应性免疫系统来得及反应之前就站稳脚跟。</p>`,
    cam: { target: [ST.path, 0, 0], az: 0, el: 8, dist: 31 }, lit: 'bacterium', look: {}, scene: 'path',
    fig: "四类病原体",
  },
  {
    kicker: "C3.2 · IB Biology", title: "皮肤和黏膜", sub: "第一道防线：把它们挡在外面",
    body: `
      <p class="lede">第一道防御是屏障：大多数病原体根本越不过皮肤和黏膜。</p>
      <p><b>皮肤。</b>它的外层有好几个细胞厚，由充满坚韧蛋白质<b>角蛋白</b>的死细胞构成。除非被割破，微生物无法穿过它，而最外层的细胞不断脱落，把微生物一起带走。皮脂腺分泌<b>皮脂</b>,使皮肤保持湿润并略呈酸性，减缓细菌的生长。</p>
      <p><b>黏膜</b>衬在气道、消化道以及泌尿和生殖道内：是更薄更软、保持湿润的表面。杯状细胞分泌黏稠的<b>黏液</b>,困住微生物和灰尘。在气道中,<b>纤毛</b>呈波浪状摆动，把黏液向上扫到喉咙，在那里被咽下。黏液、眼泪和唾液含有<b>溶菌酶</b>,这种酶能分解细菌的细胞壁。</p>
      <p>被咽下的病原体会遇到 pH 约为 ${M.STOMACH_PH} 的胃酸，它能杀死大多数病原体。</p>
      <p>这些防御属于先天免疫系统：对每一种病原体都一样。</p>`,
    cam: { target: [ST.barrier, 0.9, 0], az: 6, el: 12, dist: 32 }, lit: 'cilia', look: {}, scene: 'barrier',
    fig: "皮肤和带纤毛的气道内膜",
  },
  {
    kicker: "C3.2 · IB Biology", title: "血液凝固", sub: "封住伤口",
    body: `
      <p class="lede">伤口破坏了屏障。凝血会迅速把它封住，阻止失血和病原体进入。</p>
      <table class="data">
        <tr><th>步骤</th><th></th></tr>
        ${M.CLOT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p><b>血小板</b>是血液中的细胞碎片，每微升有 ${big(M.PLATELETS[0])}–${big(M.PLATELETS[1])} 个。在伤口处，它们粘附在暴露的胶原上并彼此粘在一起，堵住缺口，并释放<b>凝血因子</b>。</p>
      <p>凝血因子引发一个<b>级联</b>反应，每一步激活下一步，使一个小信号得到放大。它的最后几步是：无活性的蛋白质<b>凝血酶原</b>被转化为酶<b>凝血酶</b>,凝血酶再把可溶的血浆蛋白<b>纤维蛋白原</b>转化为不溶的<b>纤维蛋白</b>。</p>
      <p>纤维蛋白在伤口上形成一张丝网(图中为蓝色),困住血小板和红细胞：这就是血凝块。暴露在空气中，它会干燥成痂。</p>
      <p>因为是级联反应，凝血只发生在被触发的地方。未破裂血管内的血凝块(血栓形成)可以阻断血流，例如发生在冠状动脉中。</p>`,
    cam: { target: [ST.clot, 0.7, 0], az: 8, el: 10, dist: 32 }, lit: 'fibrin', look: {}, scene: 'clot',
    fig: "血小板和纤维蛋白堵住伤口",
  },
  {
    kicker: "C3.2 · IB Biology", title: "先天免疫与适应性免疫", sub: "每次都一样，或是特异且有记忆",
    body: `
      <p class="lede">越过屏障的病原体会遇到白细胞。两个系统协同工作。</p>
      <table class="data">
        <tr><th></th><th>先天免疫</th><th>适应性免疫</th></tr>
        <tr><td>出现时间</td><td>出生即有，所有动物都有</td><td>接触后发育；脊椎动物</td></tr>
        <tr><td>特异性</td><td>广泛：识别病原体的一般特征</td><td>只针对一种抗原</td></tr>
        <tr><td>速度</td><td>数小时之内</td><td>第一次需要数天</td></tr>
        <tr><td>记忆</td><td>没有：每次反应都一样</td><td>有：下次更快更强</td></tr>
        <tr><td>细胞</td><td>吞噬细胞(中性粒细胞、巨噬细胞)</td><td>淋巴细胞(B 细胞和 T 细胞)</td></tr>
      </table>
      <table class="data">
        <tr><th>白细胞</th><th>类型</th><th>系统</th><th></th></tr>
        ${M.WBC_TYPES.map(([a, b, c, d]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td><td>${d}</td></tr>`).join('')}
      </table>
      <p>两个系统是相互联系的：吞入病原体的巨噬细胞展示它的抗原，从而启动适应性免疫应答；适应性免疫应答产生的抗体则给病原体做上标记，供吞噬细胞识别。</p>`,
    cam: { target: [ST.wbc, 0.2, 0], az: 0, el: 8, dist: 30 }, lit: 'macro', look: {}, scene: 'wbc',
    fig: "吞噬细胞与淋巴细胞",
  },
  {
    kicker: "C3.2 · IB Biology", title: "吞噬细胞", sub: "吞入并消化",
    body: `
      <p class="lede"><b>吞噬细胞</b>是通过<b>吞噬作用</b>(一种胞吞作用)摄取病原体并将其消化的白细胞。</p>
      <table class="data">
        <tr><th>步骤</th><th></th></tr>
        ${M.PHAGO_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>吞噬细胞通过病原体表面身体自身细胞所没有的分子，把它们识别为<b>非己</b>。它们以变形虫式运动移动，并能从毛细血管壁的细胞之间挤出去，受那里释放的化学物质吸引而到达感染部位。</p>
      <p>吞噬细胞向病原体周围伸出<b>伪足</b>;膜融合后，病原体就在一个囊泡里面了。<b>溶酶体</b>与囊泡融合，它们的水解酶把病原体消化掉。</p>
      <p>吞噬作用是先天的、非特异的：一个吞噬细胞可以吞入许多种病原体。当抗体已经与病原体结合时，效率要高得多。</p>
      <p>许多死亡的吞噬细胞，连同死亡的组织和细菌，构成感染部位的<b>脓</b>。</p>`,
    cam: { target: [ST.phago + 0.6, 0, 0], az: 8, el: 10, dist: 30 }, lit: 'pseudo', look: {}, scene: 'phago',
    fig: "吞噬作用",
  },
  {
    kicker: "C3.2 · IB Biology", title: "抗原与抗体", sub: "靠形状识别",
    body: `
      <p class="lede">适应性免疫系统通过病原体的<b>抗原</b>识别它们，并用<b>B 淋巴细胞</b>产生的<b>抗体</b>消灭它们。</p>
      <p><b>抗原</b>是触发抗体产生的分子。抗原通常是病原体表面的蛋白质或糖蛋白(有时是多糖),或是它释放的毒素。我们自己的细胞也带有抗原，免疫系统通常把它们当作<b>自己</b>;红细胞上的 A 和 B 抗原，就是输血用的血液必须配型的原因。</p>
      <p><b>抗体</b>是一种由 ${M.AB.chains} 条多肽链(其中 ${M.AB.heavy} 条重链、${M.AB.light} 条轻链)构成的蛋白质，由二硫键连成 Y 形。两臂的末端是<b>可变区</b>,每种抗体各不相同：每个可变区形成一个结合位点，其形状和电荷与一种抗原吻合。杆部是<b>恒定区</b>,免疫系统的其他部分能识别它。</p>
      <p>有 ${M.AB.sites} 个结合位点，一个抗体可以把两个病原体连起来。抗体的作用方式有:</p>
      <ul>
        <li><b>凝集</b>:把病原体粘在一起，使吞噬细胞一次吞入许多个;</li>
        <li><b>中和</b>:覆盖病毒用来进入细胞的位点，或阻断毒素;</li>
        <li><b>标记</b>:使病原体更容易被吞噬细胞识别;</li>
        <li><b>激活补体</b>:补体是能在细菌膜上打孔的蛋白质。</li>
      </ul>
      <p>每个 B 淋巴细胞只产生一种抗体，并把它作为受体带在表面。身体有数百万种不同的 B 细胞，所以几乎总有一些能与任何抗原吻合。</p>`,
    cam: { target: [ST.ab - 0.4, 0, 0], az: 0, el: 6, dist: 29 }, lit: 'antibody', look: {}, scene: 'ab',
    fig: "一个抗体和它的抗原",
  },
  {
    kicker: "C3.2 · IB Biology", title: "克隆选择", sub: "形状吻合的那一个被扩增",
    body: `
      <p class="lede">在数百万个 B 细胞中，只需要抗体与新抗原吻合的少数几个。身体选出它们，并制造许多拷贝。</p>
      <ol>
        <li>一个巨噬细胞吞入病原体，并把它的抗原<b>呈递</b>在自己的表面。</li>
        <li>一个受体与该抗原吻合的<b>辅助性 T 细胞</b>与它结合并被激活。</li>
        <li>抗体受体与该抗原吻合的 B 细胞与它结合。被激活的辅助性 T 细胞与这个 B 细胞结合并激活它，既通过直接接触，也通过释放信号化学物质(细胞因子)。</li>
        <li>被激活的 B 细胞通过有丝分裂一次又一次地分裂:<b>克隆扩增</b>。克隆中的所有细胞产生同一种抗体。</li>
        <li>大多数变成<b>浆细胞</b>,含有大量粗面内质网，在几天或几周内大量分泌抗体。有些变成长寿的<b>记忆细胞</b>。</li>
      </ol>
      <p>这就是<b>克隆选择</b>:抗原选出克隆。激活既需要抗原，也需要辅助性 T 细胞，这可以防止对自身的攻击。</p>
      <p><b>例子。</b>如果一个被激活的 B 细胞每 ${M.CLONE.hours} 小时分裂一次(假设的速率),持续 ${M.CLONE_DAYS} 天，那就是 ${M.CLONE_N} 次分裂：一个细胞变成 ${tex.inline(String.raw`2^{${M.CLONE_N}} = ${M.CLONE_CELLS}`)} 个。图中显示 ${M.CLONE.gens} 次分裂,${M.cellsAfter(M.CLONE.gens)} 个细胞。</p>
      <p>这需要几天时间，所以对新病原体的第一次应答很慢。</p>`,
    cam: { target: [ST.clone - 0.4, 0.2, 0], az: 0, el: 6, dist: 34 }, lit: 'clone', look: {}, scene: 'clone',
    fig: "选择与克隆扩增",
  },
  {
    kicker: "C3.2 · IB Biology", title: "免疫记忆", sub: "第二次更快、更强",
    body: `
      <p class="lede"><b>免疫</b>是对一种传染病的抵抗力，来自拥有针对其病原体的抗体或记忆细胞。</p>
      <p>感染被清除后，浆细胞死去，抗体水平下降。<b>记忆细胞</b>仍然存在，可以持续数年或一生。</p>
      <p>当第二次接触同一种抗原时，记忆细胞立即分裂成浆细胞。<b>二次应答</b>更快、大得多、持续更久，所以病原体通常在引起症状之前就被消灭了。</p>
      <table class="data">
        <tr><th>图中</th><th>初次</th><th>二次</th></tr>
        <tr><td>接触</td><td>第 ${M.MEM.p1[0]} 天</td><td>第 ${M.MEM.p2[0]} 天</td></tr>
        <tr><td>到达峰值的天数</td><td>${M.LAG1}</td><td>${M.LAG2}</td></tr>
        <tr><td>抗体上升的峰值</td><td>1×</td><td>约 ${Math.round(M.PEAK_RATIO)}×</td></tr>
      </table>
      <p>(示意数值；注意坐标是对数刻度。)这是获得性的主动免疫。婴儿通过胎盘传来的抗体和母乳获得被动免疫：它立即起作用，但不产生记忆细胞，所以会逐渐消退。</p>`,
    cam: { target: [ST.mem + 0.2, 0.3, 0], az: 0, el: 4, dist: 32 }, lit: 'response', look: {}, scene: 'mem',
    fig: "初次应答与二次应答",
  },
  {
    kicker: "C3.2 · IB Biology", title: "HIV 与艾滋病", sub: "一种攻击免疫系统的病毒",
    body: `
      <p class="lede">HIV 感染并破坏的正是协调适应性免疫应答的细胞，即<b>辅助性 T 细胞</b>。</p>
      <p><b>传播。</b>HIV 通过体液传播：血液、精液、阴道分泌物和母乳。它通过无保护的性行为、吸毒者共用针头、母亲在分娩或哺乳期间传给婴儿，以及(曾经)通过未经筛查的血液输血而传播。</p>
      <p><b>感染。</b>HIV 与辅助性 T 细胞上的 <b>CD4</b> 受体结合并进入细胞。它是一种逆转录病毒：它的逆转录酶把它的 RNA 复制成 DNA,并整合进细胞自己的染色体。细胞制造新的病毒，病毒从中出芽(见图),被感染的细胞最终被破坏。</p>
      <p>不经治疗，辅助性 T 细胞计数在数年里缓慢下降。健康的计数是每 mm<sup>3</sup> 血液 ${M.HIV.normal[0]}–${M.HIV.normal[1]} 个；低于 ${M.HIV.aids} 时，这个人就患有<b>艾滋病</b>(获得性免疫缺陷综合征)。在图中的示意曲线里，计数每年下降 ${M.CD4_RATE} 个/mm<sup>3</sup>,约 ${Math.round(M.AIDS_YEAR)} 年后越过 ${M.HIV.aids}。</p>
      <p>没有辅助性 T 细胞,B 细胞得不到激活，抗体也就不能产生，于是健康的免疫系统本可控制的<b>机会性感染</b>,如肺炎、结核病和某些癌症，就会危及生命。</p>
      <p>抗逆转录病毒药物能抑制病毒，所以接受治疗的 HIV 感染者可以长寿，并且不会传染给他人。</p>`,
    cam: { target: [ST.hiv + 0.4, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'virions', look: {}, scene: 'hiv',
    fig: "HIV 出芽;T 细胞计数",
  },
  {
    kicker: "C3.2 · IB Biology", title: "抗生素与耐药性", sub: "培养皿里的自然选择",
    body: `
      <p class="lede"><b>抗生素</b>是通过阻断细菌需要而人体细胞没有的过程，来杀死细菌或阻止其生长的化学物质。</p>
      <table class="data">
        <tr><th>抗生素阻断</th><th>例子</th><th>为什么我们的细胞不受伤害</th></tr>
        <tr><td>细胞壁的合成</td><td>青霉素</td><td>动物细胞没有细胞壁</td></tr>
        <tr><td>70S 核糖体上的蛋白质合成</td><td>链霉素、四环素</td><td>我们的细胞质中是 80S 核糖体</td></tr>
      </table>
      <p>抗生素对<b>病毒</b>无效：病毒没有自己的新陈代谢，它们利用宿主细胞的核糖体和酶。病毒感染需要抗病毒药物，或用疫苗来预防。</p>
      <p><b>耐药性。</b>在大量细菌中，少数细菌可能通过突变，或通过从另一个细菌获得一个基因(在质粒上)而抵抗某种抗生素。使用抗生素时，敏感的细菌死去，有抗性的存活下来并繁殖：这就是<b>自然选择</b>。图中从 ${M.RES.n} 个细胞里有 ${M.RES.resistant} 个有抗性的细胞开始。</p>
      <p><b>例子。</b>如果 ${M.SURV.start} 个有抗性的幸存者每 ${M.SURV.minutes} 分钟分裂一次，那么在 ${M.SURV.hours} 小时(${M.SURV_N} 次分裂)内就有 ${M.SURV.start} × 2<sup>${M.SURV_N}</sup> = ${big(M.SURV_CELLS)} 个。</p>
      <p>滥用会扩散耐药性：给病毒感染使用抗生素、不吃完整个疗程，以及在农场动物中常规使用。MRSA(耐甲氧西林金黄色葡萄球菌,<i>Staphylococcus aureus</i>)和耐多药结核病对许多抗生素都有抗性。</p>`,
    cam: { target: [ST.resist, -0.4, 0], az: 0, el: 42, dist: 25 }, lit: 'resistantb', look: {}, scene: 'resist',
    fig: "对抗药性的选择",
  },
  {
    kicker: "C3.2 · IB Biology", title: "疫苗与群体免疫", sub: "有记忆而不得病",
    body: `
      <p class="lede"><b>疫苗</b>让免疫系统接触病原体的抗原而不引起疾病，从而预先产生记忆细胞。</p>
      <p>疫苗可以含有减毒的或被杀死的病原体、灭活的毒素、纯化的抗原蛋白，或让身体自己的细胞在短时间内产生抗原的 mRNA 或 DNA。随之发生初次应答，包括克隆选择和记忆细胞；加强针则产生二次应答和更长久的保护。</p>
      <p><b>群体免疫。</b>当足够多的人有免疫力时，感染者很少遇到易感者，传播链就会断开，连未接种疫苗的人(婴儿、不能接种疫苗的人)也受到保护。</p>
      <p>如果在完全易感的人群中每个病例会感染 <i>R</i><sub>0</sub> 个其他人，那么必须有免疫力的比例 <i>p</i> 为</p>
      <div class="eq">${tex(String.raw`p = 1 - \frac{1}{R_0}`)}</div>
      <table class="data">
        <tr><th>疾病</th><th><i>R</i><sub>0</sub>(大约)</th><th>群体免疫阈值</th></tr>
        ${M.R0S.map(([d, r]) => `<tr><td>${d}</td><td>${r}</td><td>${pct(M.herd(r))}</td></tr>`).join('')}
      </table>
      <p>在图中，每个镇都从一个病例开始。接种率为 ${pct(M.TOWNS[0].vaccinated / M.TOWNS[0].n)} 时，它扩散到 ${M.TOWNS[0].infected} 人；接种率为 ${pct(M.TOWNS[1].vaccinated / M.TOWNS[1].n)} 时，它不会再感染任何人。</p>`,
    cam: { target: [ST.herd, 0.1, 0], az: 0, el: 6, dist: 34 }, lit: 'vaccinated', look: {}, scene: 'herd',
    fig: "两个镇，各有一例病例",
  },
  {
    kicker: "C3.2 · IB Biology", title: "人畜共患病与流行病", sub: "解读疫情数据",
    body: `
      <p class="lede"><b>人畜共患病</b>是由其他动物传给人类的传染病。大多数新出现的传染病都是人畜共患病。</p>
      <table class="data">
        <tr><th>人畜共患病</th><th>来源</th></tr>
        ${M.ZOONOSES.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>人和动物之间的密切接触会增加风险：农业养殖、野生动物贸易，以及砍伐森林。</p>
      <p><b>一条流行曲线。</b>图中是一个简单的模型(假设的):${big(M.SIR.N)} 人,${M.SIR.I0} 个首发病例,<i>R</i><sub>0</sub> = ${M.SIR.R0},每个病例有传染性的时间为 ${M.SIR.days} 天，没有控制措施。病例起初呈指数增长，大约每 ${f(M.DOUBLING, 1)} 天翻一番；曲线在第 ${M.PEAK_DAY} 天达到峰值，约每天 ${big(Math.round(M.PEAK_CASES / 100) * 100)} 个新病例，此时已有很多人具有免疫力，每个病例感染的其他人少于一个；到最后共有 ${pct(M.ATTACK)} 人被感染。封锁、保持距离和疫苗会降低有效的 <i>R</i>,使曲线变平。</p>
      <p><b>评估数据</b>,来自像 COVID-19 这样的真实疫情:</p>
      <ul>
        <li><b>病死率</b>是死亡人数 ÷ 确诊病例数:${big(M.CFR.deaths)} ÷ ${big(M.CFR.cases)} = ${f(M.CFR_PCT, 1)}%(假设的数字)。如果许多轻症病例从未被检测，它就会高估每次感染的风险。</li>
        <li>死亡比感染滞后数周，所以死亡人数上升可能出现在病例数下降之后。</li>
        <li>病例数取决于做了多少检测；超额死亡率(超出该季节通常水平的死亡)可以避免这种偏差。</li>
        <li>按人均比较，并且在增长呈指数时用对数坐标。</li>
      </ul>`,
    cam: { target: [ST.epi, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'epicurve', look: {}, scene: 'epi',
    fig: "流行曲线",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const town = k => s => { const T = M.TOWNS[k]; return [['vaccinated', `${T.vaccinated} of ${T.n}`], ["至今感染人数", `${M.infectedBy(T, M.townStep(s.c))}`]]; };
export const PLATES = {
  bacteria: { text: "细菌：一种病原体。红色凸起是抗原，即它们表面上被免疫系统识别为非己的分子。", facts: () => [['size', "1–5 µm"]] },
  antibodies: { text: "抗体：由浆细胞产生的 Y 形蛋白质。每个只结合一种抗原；因为有两个结合位点，它们能把病原体聚集在一起。", facts: () => [["结合位点", `${M.AB.sites}`]] },
  phagocyte: { text: "一个吞噬细胞：它吞入病原体，在抗体标记过它们时更容易。", facts: () => [] },
  virus: { text: "一种病毒：蛋白质外壳中的遗传物质，表面蛋白起抗原的作用。它只能在宿主细胞内复制。", facts: () => [['size', M.PATHOGENS[0][1]], ['examples', "流感病毒、麻疹病毒、HIV"]] },
  bacterium: { text: "一个以二分裂方式分裂的细菌。致病的细菌会损害细胞或释放毒素。", facts: () => [['size', M.PATHOGENS[1][1]], ["分裂最快", `大约每 ${M.FISSION.minutes} min`]] },
  fungus: { text: "一个酵母，即单细胞真菌，正在出芽；其他真菌以细丝(菌丝)的形式生长。念珠菌会引起鹅口疮。", facts: () => [['walls', 'chitin']] },
  protist: { text: "红细胞内的疟原虫，即引起疟疾的原生生物。它由蚊子传播。", facts: () => [["宿主细胞", "红细胞"]] },
  skin: { text: "皮肤的外层：充满角蛋白的死细胞，一道坚韧、防水并不断脱落的屏障。", facts: () => [['secretion', 'sebum']] },
  skinbact: { text: "细菌落在皮肤上，但无法穿过完整的皮肤；它们随死细胞一起脱落。", facts: () => [] },
  mucosa: { text: "黏膜：一层活的上皮，靠杯状细胞的黏液保持湿润。", facts: () => [['lines', "气道、消化道、泌尿道和生殖道"]] },
  cilia: { text: "上皮细胞上的纤毛协调地呈波浪状摆动，把黏液向上带出气道。", facts: () => [["每个循环的次数(图中)", `${M.BAR.beat}`]] },
  mucus: { text: "黏液：黏稠，能困住微生物和灰尘；它还含有溶菌酶，能攻击细菌的细胞壁。", facts: () => [] },
  wall: { text: "一条被割破的血管壁。它下面暴露出来的胶原是血小板粘附的地方。", facts: () => [] },
  platelets: { text: "血小板：细胞的碎片。在伤口处，它们粘附、形成栓子并释放凝血因子。", facts: s => [['now', M.clotStep(s.c)], ["在血液中", `每 µL ${big(M.PLATELETS[0])}–${big(M.PLATELETS[1])} 个`]] },
  fibrin: { text: "纤维蛋白：由凝血酶把可溶的纤维蛋白原变成的不溶蛋白质丝。它们构成血凝块的网。", facts: s => [['now', M.clotStep(s.c)]] },
  rbcs: { text: "红细胞从旁流过；有些被纤维蛋白网困住，成为血凝块的一部分。", facts: () => [] },
  bleed: { text: "血液从伤口流出，直到血凝块把它封住。", facts: () => [] },
  neut: { text: "中性粒细胞：最常见的白细胞，一种细胞核分成几叶的吞噬细胞。属于先天免疫系统。", facts: () => [["占白细胞的比例", "约 50–70%"]] },
  macro: { text: "巨噬细胞：一种体积大、寿命长的吞噬细胞。吞入病原体后，它把病原体的抗原呈递给辅助性 T 细胞。", facts: () => [['system', "先天免疫(并启动适应性免疫)"]] },
  bcell: { text: "B 淋巴细胞：它把自己那一种抗体的拷贝作为受体带在表面。", facts: () => [['system', 'adaptive']] },
  tcell: { text: "辅助性 T 淋巴细胞：它的受体识别巨噬细胞呈递的抗原；然后它激活与之匹配的 B 细胞。", facts: () => [['system', 'adaptive']] },
  phagocyte2: { text: "一个吞噬细胞：它通过胞吞作用吞入细菌并把它消化掉。", facts: s => [['now', M.phagoStep(s.c)]] },
  pbact: { text: "细菌：凭借表面的分子被识别为非己。", facts: s => [['now', M.phagoStep(s.c)]] },
  phagosome: { text: "吞噬体：细菌最终所在的囊泡，由吞噬细胞自己的膜形成。", facts: () => [] },
  plyso: { text: "溶酶体：它们与吞噬体融合，释放出消化细菌的水解酶。", facts: () => [] },
  pseudo: { text: "伪足：吞噬细胞的延伸部分，把细菌包住。", facts: () => [] },
  antibody: { text: "一个抗体:2 条重链和 2 条轻链，由二硫键连接。末端的可变区形成结合位点。", facts: () => [['chains', `${M.AB.chains}`], ["结合位点", `${M.AB.sites}`]] },
  antigen: { text: "匹配的抗原：它的形状和电荷与结合位点吻合，所以能结合。", facts: () => [] },
  wrong: { text: "另一种抗原：它与这个抗体的结合位点不吻合，所以不能结合。另一种抗体则可以。", facts: () => [] },
  bcells: { text: "B 细胞，每个有不同的抗体受体(由末端的形状表示)。只有一个与抗原吻合。", facts: () => [] },
  cantigen: { text: "抗原只与吻合的受体结合。", facts: () => [] },
  helper: { text: "一个辅助性 T 细胞，已被巨噬细胞呈递的抗原激活，现在激活被选中的 B 细胞。", facts: () => [] },
  clone: { text: "克隆扩增：被激活的 B 细胞通过有丝分裂一次又一次地分裂；它所有的后代产生同一种抗体。", facts: s => [["至今分裂次数", `${M.cloneGen(s.c)}`], ['cells', `${M.cellsAfter(M.cloneGen(s.c))}`]] },
  plasma: { text: "浆细胞：充满粗面内质网，大量分泌抗体，几天或几周后死亡。", facts: () => [] },
  memoryc: { text: "记忆细胞：寿命长；第二次接触时立即分裂，产生快速而强烈的应答。", facts: () => [] },
  response: { text: "抗体水平随时间的变化(对数刻度，示意)。二次应答更快，而且大得多。", facts: s => { const d = M.memDay(s.c); return [['day', f(d, 0)], ['antibody', f(M.level(d), 0)]]; } },
  exposures: { text: "对同一种抗原的两次接触：一次感染，或一剂疫苗加一针加强针。", facts: () => [['first', `day ${M.MEM.p1[0]}`], ['second', `day ${M.MEM.p2[0]}`]] },
  tcell2: { text: "一个被 HIV 感染的辅助性 T 细胞，病毒通过它的 CD4 受体进入。它的 DNA 现在带有病毒的基因。", facts: () => [] },
  virions: { text: "新的 HIV 颗粒从被感染的细胞出芽，每个都裹着一块它的膜。", facts: () => [] },
  cd4curve: { text: "未经治疗的 HIV 感染中，每 mm³ 血液里的辅助性 T 细胞数(示意):先快速下降，部分恢复，然后缓慢下降。", facts: s => { const y = M.hivYear(s.c); return [['year', f(y, 1)], ['count', `${Math.round(M.cd4(y))} 个/mm³`]]; } },
  aidsline: { text: `辅助性 T 细胞低于 ${M.HIV.aids} 个/mm³ 时，这个人就患有艾滋病：机会性感染站稳脚跟。`, facts: () => [["经过多久达到(图中)", `约 ${Math.round(M.AIDS_YEAR)} 年`]] },
  dish: { text: "一培养皿同一种细菌，大多数对抗生素敏感。", facts: s => [['now', M.resStep(s.c)]] },
  sensitive: { text: "敏感细菌：抗生素杀死它们。", facts: () => [["起初", `${M.RES.n - M.RES.resistant}`]] },
  resistantb: { text: "耐药细菌：它们存活下来，没有竞争者，于是繁殖。下一代群体是耐药的。", facts: () => [["起初", `${M.RES.resistant}`]] },
  antibiotic: { text: "抗生素从纸片向外扩散到琼脂中。", facts: () => [] },
  vaccinated: { text: "接种过疫苗的人：有免疫力，所以既不会得病，也不会传染给别人。", facts: s => [["A 镇", town(0)(s)[1][1] + ' infected'], ["B 镇", town(1)(s)[1][1] + ' infected']] },
  susceptible: { text: "易感者：没有免疫力。他们是否会被传染，取决于他们和一个病例之间站着谁。", facts: () => [] },
  infected: { text: "感染者把疾病传给易感的邻居。", facts: town(0) },
  recovered: { text: "康复者：此后(在这个模型中)有免疫力。", facts: () => [] },
  epicurve: { text: "一个简单流行模型(假设，无控制措施)中的每日新增病例。阴影部分是至今的病例数。", facts: s => { const d = M.epiDay(s.c); return [['day', f(d, 0)], ["新增病例", big(M.epiAt(d))]]; } },
  peak: { text: "峰值：从这里开始，每个病例感染的其他人少于一个，因为已经有这么多人有免疫力。", facts: () => [['day', `${M.PEAK_DAY}`], ["新增病例", big(M.PEAK_CASES)]] },
};
