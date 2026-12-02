// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => Math.round(x).toLocaleString('en-US'), f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0) => ({ target: [X + dx, 0, 1.4], az: 0, el: 52, dist: 88 });
const nm = M.nm, C = M.COMP, val = M.val, at = M.at;
const dbl = c => M.RNI[c] > 0 ? `${Math.round(M.double70(M.RNI[c]))} years` : "不会翻一番";
const D = Object.fromEntries(M.DENSITY.map(d => [d.key, d.v]));
const TOWN_OVER = M.TOWN.services.map(s => [s.name, M.overAt(s.cap)]);
const UAE = C['United Arab Emirates'];

export const PAGES = [
  {
    kicker: "第 2 章", title: "人口与迁移", sub: "人们住在哪里、人口如何增长、为什么迁移",
    body: `
      <p class="lede">${M.WORLD.year}年，地球上约有${M.WORLD.pop}十亿人（联合国）。他们的分布极不均匀：三分之一的人口只生活在两个国家，印度和中国，而大片沙漠、冰原和森林几乎无人居住。其中约${M.WORLD.migrants}百万人，即人类的${M.WORLD.migShare}%，生活在自己出生国以外的国家（联合国经济和社会事务部，${M.WORLD.migYear}）。</p>
      <p>本单元提出三个问题。<b>人们住在哪里，为什么？</b>自然因素和人文因素解释了这一格局，不同的密度指标揭示了不同的压力。<b>人口如何变化？</b>出生、死亡和迁移改变了人口的规模以及年龄和性别结构；人口转变等模型描述了长期规律，而政府则试图加以引导。<b>人们为什么迁移，又有什么影响？</b>推力和拉力因素、被迫迁移和自愿迁移，以及迁移带来的侨汇、劳动力和思想的往返流动。</p>
      <p>图中是以地形起伏呈现的世界：每个国家的方块按人口密度（对数刻度）升高，${blue('blue')}；印度和中国是${red('red')}。移民沿着${red('red')}的弧线从墨西哥走向美国，这是世界上最大的移民通道：近${M.CORRIDOR.n}百万出生于墨西哥的人生活在美国（国际移民组织）。</p>
      <table class="data">
        <tr><th>主题</th><th></th></tr>
        <tr><td>2.1</td><td>人口分布</td></tr>
        <tr><td>2.2</td><td>人口分布的后果</td></tr>
        <tr><td>2.3</td><td>人口构成</td></tr>
        <tr><td>2.4</td><td>人口动态</td></tr>
        <tr><td>2.5</td><td>人口转变模型</td></tr>
        <tr><td>2.6</td><td>马尔萨斯理论</td></tr>
        <tr><td>2.7</td><td>人口政策</td></tr>
        <tr><td>2.8</td><td>女性与人口变化</td></tr>
        <tr><td>2.9</td><td>人口老龄化</td></tr>
        <tr><td>2.10</td><td>迁移的原因</td></tr>
        <tr><td>2.11</td><td>被迫迁移与自愿迁移</td></tr>
        <tr><td>2.12</td><td>迁移的影响</td></tr>
      </table>
      <p>第2单元约占AP考试的12–17%。</p>`,
    cam: { target: [ST.cover + 0.5, 0, 1.4], az: 0, el: 50, dist: 88 }, lit: 'giants', look: {}, scene: 'cover',
    fig: "以地形起伏呈现的世界人口",
  },
  {
    kicker: '2.1', title: "人口分布", sub: "人们住在哪里，以及衡量拥挤程度的三种方法",
    body: `
      <p class="lede">人们聚集在土地、水和气候能够养活他们的地方，也聚集在历史、就业机会和政府吸引他们的地方。同一个国家，取决于你衡量哪种密度，可能看上去空旷，也可能看上去拥挤。</p>
      <p><b>自然因素。</b>气候（太冷、太干或太湿）、地形（高山、陡坡）和水源决定了几千年来哪里可以耕种。大多数人生活在中纬度和沿海的低平、肥沃的平原和河谷地带：中国东部、恒河平原、爪哇岛、欧洲、尼罗河。沙漠、极地、高山和茂密的热带森林则人烟稀少。</p>
      <p><b>人文因素。</b>经济（就业、港口、工业）、政治（首都、边界、政府安置移民）和历史（古老的农业核心区、殖民时期的港口城市）等力量使人口进一步集中。如今世界上超过一半的人生活在城市。</p>
      <p><b>三种密度。</b><b>算术密度</b>是每单位土地总面积上的人数：孟加拉国每平方公里有${n(M.DENS.Bangladesh)}人，加拿大${n(M.DENS.Canada)}人（${M.YEAR}，联合国）。它容易计算，但掩盖了人们实际所在的位置。<b>生理密度</b>是每单位<i>耕地</i>上的人数：数值高意味着能够生产粮食的土地承受着巨大压力。<b>农业密度</b>是每单位耕地上的<i>农民</i>数：数值高通常意味着农场小、机械少，因此表明经济欠发达；富国则是少数农民耕种大片土地。</p>
      <table class="data">
        <tr><th>埃及，${M.YEAR}</th><th>每平方公里</th><th>的</th></tr>
        ${M.DENSITY.map(d => `<tr><td>${d.name.toLowerCase()}</td><td>${n(d.v)}</td><td>${d.of}</td></tr>`).join('')}
      </table>
      <p>（联合国世界人口展望；联合国粮农组织；国际劳工组织。埃及的国土面积约为${n(Math.round(M.EGYPT.land / 1000) * 1000)}平方公里，其中${M.EGYPT.arable.toFixed(1)}%为耕地；约有${f1(M.EGYPT.farmers / 1e6)}百万人从事农业。）</p>
      <p>埃及的算术密度看起来不高。但其${f1(M.EGYPT.pop / 1e6)}百万人口几乎都生活在尼罗河谷和三角洲这一条带状地区，按通常的估计约占${M.NILE_SHARE}%，所以它的生理密度是算术密度的${Math.round(D.phys / D.arith)}倍。生理密度高的地方，国家可能要进口粮食，或者对同样的农田进行更集约的耕作。</p>
      <p>图中：埃及的方块，河谷和三角洲${red('red')}，人们站在其上；三种密度以同一刻度的柱状图表示：算术密度（纸色）、农业密度（${blue('blue')}）和生理密度（${red('red')}）。</p>`,
    cam: { target: [ST.dist - 0.4, 1.4, 0.6], az: 0, el: 30, dist: 48 }, lit: 'phys', look: {}, scene: 'dist',
    fig: "埃及的三种密度",
  },
  {
    kicker: '2.2', title: "人口分布的后果", sub: "承载力与服务设施的压力",
    body: `
      <p class="lede">人们在哪里、有多少，塑造着政治、经济和社会生活。在一定的技术和财富水平下，一个地方只能容纳有限的人口，超过这个限度，土地、水和各项服务就会不堪重负。</p>
      <p><b>承载力</b>是一个地区在不被破坏的前提下所能供养的人口数量。它不是固定的：灌溉、化肥、贸易和新的基础设施会提高它，土壤侵蚀、干旱和含水层下降则会降低它。当人口超过承载力时，结果是相对于资源而言的<b>人口过剩</b>，而不仅仅是人数多：萨赫勒地区的牧民在每平方公里只有几个人时就可能超出承载力，而荷兰每平方公里有数百人却没有，因为它通过贸易获得所需的东西。</p>
      <p><b>政治方面。</b>在按人口选举的立法机构中，人口稠密的地区赢得更多席位；人烟稀少的边境地带难以治理和防卫，一些国家会向那里迁移人口（印度尼西亚的移民计划把数百万人从拥挤的爪哇岛迁往外岛）。<b>经济方面。</b>人口稠密的地方提供劳动力和市场；人口稀少的地方则难以吸引投资。<b>社会方面。</b>拉各斯和达卡等快速增长的城市难以足够快地建设住房、学校、诊所、交通和供水，非正规住区填补了空缺。在人口流失的地方则相反：孩子很少的日本村庄关闭了学校，诊所和商店随之关门。</p>
      <p>图中是一座模型城市（假设），从${M.TOWN.p0}千人起每年增长${100 * M.TOWN.r}%。它的各项服务都有固定的容量（${blue('blue')}）；需求逐一超过它们：</p>
      <table class="data">
        <tr><th>服务</th><th>可容纳</th><th>多久后满员</th></tr>
        ${M.TOWN.services.map((s, i) => `<tr><td>${s.name.toLowerCase()}</td><td>${s.cap}千</td><td>${f1(TOWN_OVER[i][1])}年</td></tr>`).join('')}
      </table>
      <p>年增长${100 * M.TOWN.r}%的城市大约每${Math.round(M.double70(100 * M.TOWN.r))}年翻一番，所以按今天的需求建成的服务设施，除非同步扩建，否则一代人之内就会满员。每个量表中的${red('red')}是该容量无法满足的需求：拥挤的教室、等候名单、限水供应。</p>`,
    cam: { target: [ST.cap - 1.0, 2.0, 1.0], az: 0, el: 16, dist: 54 }, lit: 'townpop', look: {}, scene: 'cap',
    fig: "城市的增长超过了它的服务设施",
  },
  {
    kicker: '2.3', title: "人口构成", sub: "金字塔、性别比和抚养比",
    body: `
      <p class="lede">人口金字塔显示一个人口的年龄和性别结构：每五岁一个年龄段，男性在左，女性在右。它的形状记录了过去的出生、死亡和迁移，并预示未来。</p>
      <p><b>扩张型</b>金字塔底部宽，属于出生率高、增长迅速的人口：在尼日尔，${Math.round(C.Niger.youngShare)}%的人不满15岁。<b>静止型</b>（或接近静止型）金字塔各年龄段的人数大致相当，直到老年：美国。<b>收缩型</b>金字塔底部比中部窄，这是出生很少、没有移民就会萎缩的人口的标志：日本。</p>
      <p>不同的出生队列表现为凸起。美国的<b>婴儿潮</b>（出生于1946–1964年）是${M.YEAR}年约60–77岁的那一宽段，他们的子女在30多岁形成第二个凸起。日本的两个凸起，一个是它自己的战后婴儿潮（70多岁），一个是婴儿潮一代的子女（50岁左右）。战争、饥荒和政策会留下缺口。</p>
      <p><b>性别比</b>是每100名女性对应的男性人数。每出生100个女孩约出生105个男孩，但女性寿命更长，所以较高年龄段偏向女性（日本85岁及以上的女性有${n(M.PYR.Japan.female[17])}千人，男性有${n(M.PYR.Japan.male[17])}千人）。选择性别的堕胎使出生时的性别比失衡（中国、印度），男性劳务移民则使迁入地的性别比失衡（见2.12）。</p>
      <p><b>抚养比</b>把通常太年轻或太年长而无法工作的人（0–14岁和65岁及以上）与劳动年龄人口（15–64岁）相比，以每100人计：（少年儿童 + 老年人）÷ 劳动年龄人口 × 100。</p>
      <table class="data">
        <tr><th>${M.YEAR}</th><th>15岁以下</th><th>少儿抚养比</th><th>老年抚养比</th><th>总抚养比</th><th>性别比</th></tr>
        ${M.PYRS.map(p => `<tr><td>${p.name}</td><td>${Math.round(C[p.c].youngShare)}%</td><td>${Math.round(C[p.c].ydr)}</td><td>${Math.round(C[p.c].odr)}</td><td>${Math.round(C[p.c].dr)}</td><td>${Math.round(C[p.c].sexRatio)}</td></tr>`).join('')}
      </table>
      <p>（联合国世界人口展望2024。）尼日尔的被抚养人口几乎全是儿童；日本的则大多是老年人；两者的抚养比都很高。年轻的人口具有<b>人口惯性</b>：即使生育率明天就降到更替水平，庞大的年轻队列在步入生育年龄后，仍会使出生人数在几十年内保持在高位。</p>
      <p>图中：每个国家的柱子是占其本国人口的比例，${red('red')}为15岁以下，${blue('blue')}为65岁及以上；光标每次爬升一个年龄段。</p>`,
    cam: { target: [ST.comp + 0.4, 2.3, 0], az: 0, el: 6, dist: 58 }, lit: 'niger', look: {}, scene: 'comp',
    fig: "三个人口金字塔",
  },
  {
    kicker: '2.4', title: "人口动态", sub: "出生率、死亡率、增长与翻番",
    body: `
      <p class="lede">人口因出生、死亡和迁移而变化。人口学家把每一项都用比率来衡量，这样规模不同的国家就可以相互比较。</p>
      <p><b>粗出生率</b>（CBR）是每年每1,000人中的出生人数；<b>粗死亡率</b>（CDR）是每年每1,000人中的死亡人数。两者之差除以10，就是<b>自然增长率</b>（RNI），以百分数表示：之所以称“自然”，是因为它不包括迁移。RNI = (CBR − CDR) ÷ 10。在自然增长率不变时，人口大约每70 ÷ RNI年翻一番（<b>70法则</b>）。</p>
      <p><b>总和生育率</b>（TFR）是按当前生育水平，一名女性一生平均生育的孩子数；在很少有孩子夭折的地方，约2.1为<b>更替水平</b>。<b>婴儿死亡率</b>（IMR）是每1,000名活产婴儿中一岁以下婴儿的死亡人数，是衡量医疗、营养和卫生状况的敏感指标。年轻人口中，较低的CDR可能掩盖较高的婴儿死亡率；年长而健康的人口中，则可能出现较高的CDR（日本的就高于尼日尔）。</p>
      <table class="data">
        <tr><th>${M.YEAR}</th><th>CBR</th><th>CDR</th><th>RNI</th><th>翻番需要</th><th>TFR</th><th>IMR</th></tr>
        ${M.FEATURE.map(c => `<tr><td>${nm(c)}</td><td>${f1(M.CBR[c])}</td><td>${f1(M.CDR[c])}</td><td>${f2(M.RNI[c])}%</td><td>${dbl(c)}</td><td>${f2(M.TFR[c])}</td><td>${f1(M.IMR[c])}</td></tr>`).join('')}
        <tr><td>世界</td><td>${M.WORLD_RATES.cbr}</td><td>${M.WORLD_RATES.cdr}</td><td>${f2(M.rni(M.WORLD_RATES.cbr, M.WORLD_RATES.cdr))}%</td><td>${Math.round(M.double70(M.rni(M.WORLD_RATES.cbr, M.WORLD_RATES.cdr)))}年</td><td>${M.WORLD_RATES.tfr}</td><td>${M.WORLD_RATES.imr}</td></tr>
      </table>
      <p>（联合国世界人口展望2024；婴儿死亡率来自联合国儿童死亡率估算机构间小组。RNI按未取整的比率计算。）出生时的<b>预期寿命</b>，即按当前死亡率新生儿平均能活的年数，使这幅图景更完整。</p>
      <p>地图显示了这一格局：自然增长在撒哈拉以南非洲以及南亚和西亚部分地区最高；欧洲大部分地区、日本、韩国以及现在的中国都是<b>自然减少</b>，即死亡多于出生。如果有移民迁入，一个国家即使自然减少也仍可能增长；美国和加拿大的增长主要靠移民。</p>
      <p>图中：${red('red')}为自然增长，${blue('blue')}为自然减少，每个国家的方块按其比率升高；五个国家依次升起。</p>`,
    cam: MAP(ST.dyn), lit: 'increase', look: {}, scene: 'dyn',
    fig: "各国的自然增长",
  },
  {
    kicker: '2.5', title: "人口转变模型", sub: "先是死亡率下降，随后是出生率下降",
    body: `
      <p class="lede">人口转变模型（DTM）描述一个国家的出生率和死亡率，以及随之而来的人口增长，如何随着工业化和城市化而变化。它是根据欧洲和北美的历史归纳出来的。</p>
      <table class="data">
        <tr><th>阶段</th><th>出生率</th><th>死亡率</th><th>增长</th><th>原因</th></tr>
        <tr><td>1 · ${M.STAGES[0].name.toLowerCase()}</td><td>高</td><td>高，波动</td><td>缓慢</td><td>饥荒、疾病；如今没有国家处于此阶段</td></tr>
        <tr><td>2 · ${M.STAGES[1].name.toLowerCase()}</td><td>高</td><td>迅速下降</td><td>迅速</td><td>粮食供应、清洁水、卫生设施、疫苗</td></tr>
        <tr><td>3 · ${M.STAGES[2].name.toLowerCase()}</td><td>下降</td><td>低</td><td>放缓</td><td>城市、学校教育、女性就业、避孕；养孩子的花费超过孩子带来的收入</td></tr>
        <tr><td>4 · ${M.STAGES[3].name.toLowerCase()}</td><td>低</td><td>低</td><td>接近零</td><td>自愿选择的小家庭</td></tr>
        <tr><td>5 · ${M.STAGES[4].name.toLowerCase()}</td><td>很低</td><td>上升</td><td>负增长</td><td>人口老龄化：死亡多于出生</td></tr>
      </table>
      <p>真实的国家，按其${M.YEAR}比率：${M.DTM_REAL.map(q => `${nm(q.c)}（CBR ${f1(M.CBR[q.c])}，CDR ${f1(M.CDR[q.c])}）`).join('; ')}。尼日尔处于第2阶段后期或第3阶段早期，印度处于第3阶段，美国处于第4阶段，日本处于第5阶段。</p>
      <p><b>模型的局限。</b>它假定每个国家都将沿着欧洲的道路前进，由工业化推动，但许多国家的死亡率是靠引进的医药在几十年内下降的，而不是靠经济增长，有些国家还停滞在第2或第3阶段。它忽略了迁移。政府政策可以加速这一过程（中国），文化和宗教可以使其放缓。第5阶段是后来加上的，至今仍有争议。它没有预测终点，也没有说明每个阶段会持续多久。</p>
      <p><b>流行病学转变</b>（阿卜杜勒·奥姆兰，1971）是它的搭档：死亡原因随各个阶段而变化。第1阶段，瘟疫与饥荒（黑死病）；第2阶段，瘟疫大流行减退（随着清洁水的普及，霍乱减少）；第3阶段，退行性疾病和人为造成的疾病（心脏病、癌症）；第4阶段，退行性疾病推迟（医学把它们推迟到更高的年龄）；以及可能出现的第5阶段，传染病和寄生虫病再度出现（抗生素耐药性、艾滋病、COVID-19）。</p>
      <p>图中是一个模型国家（假设的曲线）：墨色的出生率和深色的死亡率，两者之间${red('red')}为自然增长，${blue('blue')}为人口在第2和第3阶段增长，在第4阶段趋平，在第5阶段下降。四个真实国家站在各自所处的阶段上，出生率在死亡率之上。</p>`,
    cam: { target: [ST.dtm, -0.2, 0], az: 0, el: 4, dist: 44 }, lit: 'gap', look: {}, scene: 'dtm',
    fig: "人口转变",
  },
  {
    kicker: '2.6', title: "马尔萨斯理论", sub: "人口会超过粮食供应吗？",
    body: `
      <p class="lede">${M.MALTHUS.essay}年，英国经济学家托马斯·马尔萨斯在<i>《人口原理》</i>中提出，人口如果不受抑制，就会按几何级数增长，而粮食只按算术级数增长，因此人口总是会逼近粮食供应的极限。</p>
      <p>人口可以每${M.MALTHUS.period}年翻一番：1、2、4、8、16。粮食最多每个时期增加同样的数量：1、2、3、4、5。经过${M.MALTHUS.n}个时期后，${M.mPop(M.MALTHUS.n)}倍的人口要分享${M.mFood(M.MALTHUS.n)}倍的粮食。人口会被<b>积极抑制</b>（提高死亡率：饥荒、疾病、战争）或<b>预防性抑制</b>（降低出生率：马尔萨斯所说的“道德约束”，即晚婚和节欲）所压低。</p>
      <p><b>新马尔萨斯主义者</b>在20世纪重新提出了这一论点，并加入了资源和环境的枯竭：保罗·埃利希的<i>《人口炸弹》</i>（1968）预言1970年代会发生大饥荒，罗马俱乐部的<i>《增长的极限》</i>（1972）则模拟了资源消耗导致的崩溃。</p>
      <p><b>批评。</b>丹麦经济学家埃斯特·博塞拉普（1965）提出了相反的观点：人口压力促使农民集约化耕作，使用新工具、灌溉和一年多熟，因此人口增长可以提高粮食产量。朱利安·西蒙称人的创造力为“终极资源”。马克思主义批评者认为，饥饿是由贫困和分配不均造成的，而不是由人口数量造成的。而且马尔萨斯无法预见农业革命、贸易和避孕如何打破了他所设想的比例。</p>
      <table class="data">
        <tr><th>世界</th><th>${M.REAL.from}</th><th>${M.REAL.to}</th><th>指数（${M.REAL.from} = 100）</th></tr>
        <tr><td>人口（十亿）</td><td>${f2(M.POP_W[0][1])}</td><td>${f2(val(M.POP_W, M.REAL.to))}</td><td>${Math.round(M.popIdx(M.REAL.to))}</td></tr>
        <tr><td>谷物产量（百万吨）</td><td>${n(M.CEREAL[0][1])}</td><td>${n(val(M.CEREAL, M.REAL.to))}</td><td>${Math.round(M.cerIdx(M.REAL.to))}</td></tr>
        <tr><td>人均谷物（公斤）</td><td>${Math.round(1000 * M.perHead(M.REAL.from))}</td><td>${Math.round(1000 * M.perHead(M.REAL.to))}</td><td>${Math.round(100 * M.perHead(M.REAL.to) / M.perHead(M.REAL.from))}</td></tr>
      </table>
      <p>（联合国世界人口展望；联合国粮农组织。）自1961年以来，粮食的增长超过了人口的增长，这首先要归功于绿色革命的种子、化肥和灌溉。饥饿依然存在，但主要出现在贫困、冲突和分配不当使粮食到不了人们手中的地方，这支持了批评者的观点。新马尔萨斯主义者则回应说，这些成就依赖化石燃料、不断下降的含水层和可能难以持续的土壤。</p>
      <p>图中：左边是马尔萨斯的模型，${red('red')}为人口，${blue('blue')}为粮食，阴影部分的差额是他所说的抑制手段会消除的人口；右边是实际发生的情况。</p>`,
    cam: { target: [ST.malthus - 0.3, 2.5, 0], az: 0, el: 6, dist: 54 }, lit: 'model', look: {}, scene: 'malthus',
    fig: "马尔萨斯与实际发生的情况",
  },
  {
    kicker: '2.7', title: "人口政策", sub: "政府试图引导出生和迁入",
    body: `
      <p class="lede">政府试图改变公民生育孩子的数量，以及谁可以入境。结果往往比计划的更小、更慢，或者与计划不同。</p>
      <p><b>限制生育</b>的政策试图降低出生率：计划生育项目、提供避孕措施、宣传教育活动，极端情况下还有强制。<b>鼓励生育</b>的政策试图提高出生率：每个孩子发放现金、带薪育儿假、托儿服务、税收减免、住房，有时还限制避孕和堕胎。<b>移民</b>政策决定谁可以入境和居留：按来源国设定配额、按技能计分、家庭团聚、客籍工人计划和难民安置。</p>
      <table class="data">
        <tr><th></th><th>年份</th><th>政策</th></tr>
        ${M.POLICIES.map(p => `<tr><td>${nm(p.c)}</td><td>${p.y}</td><td>${p.kind === 'anti' ? 'antinatalist' : p.kind === 'pro' ? 'pronatalist' : 'immigration'}: ${p.what}</td></tr>`).join('')}
      </table>
      <p><b>中国的独生子女政策</b>（${M.CHINA.one}–2015）把大多数城市夫妇限制在一个孩子，并通过罚款、施压以及强制堕胎和绝育来执行；农村家庭如果第一胎是女孩，常被允许生第二胎。但中国的生育率在更早的“晚、稀、少”运动下已经从1970年每名女性${f2(val(M.CHINA_TFR, 1970))}个孩子降到了1980年的${f2(val(M.CHINA_TFR, 1980))}个。其后果包括：性别比偏向男孩（由选择性别的堕胎造成）、人口迅速老龄化，以及“4-2-1”家庭（四位祖辈、两位父母、一个孩子）。生育上限在${M.CHINA.two}年放宽到两个孩子，${M.CHINA.three}年放宽到三个孩子；生育率仍不断下降，${M.YEAR}年降到${f2(val(M.CHINA_TFR, M.YEAR))}（联合国世界人口展望）。</p>
      <p><b>鼓励生育的政策</b>大多只让生育率略有上升：韩国自2006年起投入巨资，但其TFR在${M.YEAR}年为${M.TFR['South Korea']}，是世界最低。罗马尼亚在1966年禁止堕胎，使出生人数翻了一番，但只维持了一年，随后许多女性转向非法堕胎，孕产妇死亡人数上升。法国长期的家庭政策被认为使其生育率保持在欧洲最高之列。</p>
      <p>图中：地图上的图钉在各自的年份升起，${red('red')}为限制生育，${blue('blue')}为鼓励生育，深色为移民法；中国在独生子女政策实行的年份升高；它后面是中国1950–${M.YEAR}年的总和生育率。</p>`,
    cam: { target: [ST.policy, 1.4, -3.2], az: 0, el: 46, dist: 98 }, lit: 'chinatfr', look: {}, scene: 'policy',
    fig: "人口政策",
  },
  {
    kicker: '2.8', title: "女性与人口变化", sub: "受教育、就业与更小的家庭",
    body: `
      <p class="lede">随着女性获得教育、有酬工作和医疗服务的机会，随着她们的法律和社会地位提高，她们往往结婚更晚、生育更少。女性角色的转变是生育率下降背后最强大的力量之一。</p>
      <p><b>教育。</b>继续上学的女孩结婚和生育都更晚，对避孕和儿童健康了解更多，收入也可能更高，这就提高了离开工作岗位的时间成本。<b>就业。</b>在家庭之外的有酬工作给女性带来收入，也让她们有理由推迟和限制生育。<b>健康与避孕。</b>婴儿死亡率下降意味着父母不需要生那么多就能养大自己想要的孩子；有了计划生育服务，女性便能自主选择。<b>权利。</b>关于结婚年龄、财产和继承的法律也会改变女性的选择。</p>
      <p>在${M.SCATTER.length}个国家中，25岁及以上女性受教育的年数越多，女性生育的孩子就越少：相关系数 r = ${f2(M.CORR)}（联合国开发计划署；联合国世界人口展望，${M.YEAR}）。</p>
      <table class="data">
        <tr><th></th><th>${M.PATHS.Bangladesh[0][0]}</th><th>${M.YEAR}</th></tr>
        ${Object.entries(M.PATHS).map(([c, P]) => `<tr><td>${c}：女性受教育年数</td><td>${P[0][1]}</td><td>${P[P.length - 1][1]}</td></tr><tr><td>${c}：每名女性生育的孩子数</td><td>${P[0][2]}</td><td>${P[P.length - 1][2]}</td></tr>`).join('')}
      </table>
      <p><b>孟加拉国</b>在1990年仍以农村为主、相当贫困，但通过女孩的学校教育（包括给中学女生的助学金）、把避孕措施带到村庄的社区卫生工作者，以及服装业中的女性就业，使生育率下降了一半。<b>伊朗</b>推动女性教育和全国计划生育项目，其生育率的下降速度几乎超过任何国家。在印度，<b>喀拉拉邦</b>的女性识字率长期远高于全国其他地区，比整个印度早几十年就达到了更替水平的生育率。</p>
      <p>相关并不等于因果：更富裕、城市化程度更高的国家既有更多的学校教育，也有更少的出生，儿童死亡率下降对两者都有帮助。但让女性接受教育，是少数几项在各地都与生育率降低相关、而且无需强制的政策之一。</p>
      <p>图中：每个国家是一个深色圆点；${red('red')}为孟加拉国的轨迹，${blue('blue')}为伊朗的轨迹，${M.WOMEN.from}–${M.YEAR}，向右下方移动。</p>`,
    cam: { target: [ST.women - 0.4, 0.1, 0], az: 0, el: 4, dist: 36 }, lit: 'bangladesh', look: {}, scene: 'women',
    fig: "女性受教育程度与生育率",
  },
  {
    kicker: '2.9', title: "人口老龄化", sub: "每位老年人对应的劳动者越来越少",
    body: `
      <p class="lede">当出生率持续偏低、人们寿命更长时，人口就会老龄化：老年人的比例上升，劳动者的比例下降。老龄化改变了一个国家的开支方向、谁来干活，以及如何支付养老金。</p>
      <table class="data">
        <tr><th>65岁及以上</th><th>1950</th><th>${M.YEAR}</th></tr>
        ${M.AGING.map(c => `<tr><td>${nm(c)}</td><td>${f1(val(M.OLD[c], 1950))}%</td><td>${f1(val(M.OLD[c], M.YEAR))}%</td></tr>`).join('')}
      </table>
      <p>（联合国世界人口展望2024。）在日本，1950年每位65岁及以上的老人对应${f1(val(M.WORKERS.Japan, 1950))}名15–64岁的人；${M.YEAR}年对应${f1(val(M.WORKERS.Japan, M.YEAR))}名。年轻而快速增长的尼日利亚则几乎没有变化。</p>
      <p><b>后果。</b><b>老年抚养比</b>上升意味着每位领养老金的人对应的纳税人减少，所以政府要提高税收或退休年龄，或削减福利。医疗和长期护理增加；学校关闭，劳动力短缺出现。老年人口的投票可能偏向不同的优先事项。年轻人离开的农村地区老龄化最快：日本有数百万套空置住宅（<i>akiya</i>），意大利一些村庄为了吸引居民，以象征性的1欧元出售房屋。</p>
      <p><b>应对措施。</b>引进劳动年龄人口的<b>移民</b>（加拿大和德国接收很多；日本已逐步开放外国劳工项目）；<b>鼓励生育</b>的政策（2.7）；让老年人工作更长时间；以及<b>自动化</b>，例如日本工厂和养老护理中的机器人。由于女性比男性寿命长，最高龄人群大多是女性，照料她们的责任也主要落在女性身上。</p>
      <p>图中：65岁及以上人口的比例，${red('red')}为日本，${blue('blue')}为意大利，深色为美国，墨色为中国，浅色为尼日利亚；以及逐年变化的日本劳动年龄人口，每${red('red')}位老人对应的人数。</p>`,
    cam: { target: [ST.aging - 1.4, 0.9, 0], az: 0, el: 8, dist: 54 }, lit: 'old0', look: {}, scene: 'aging',
    fig: "人口老龄化",
  },
  {
    kicker: '2.10', title: "迁移的原因", sub: "推力、拉力、距离以及中间的阻碍",
    body: `
      <p class="lede">迁移是永久性或长期搬到新的地方。人们迁移，是因为有些条件把他们从一个地方推出去，又把他们拉向另一个地方，并且要与两地之间的障碍相权衡。</p>
      <p><b>推力和拉力因素</b>包括经济（就业、工资、土地）、社会（教育、家庭、歧视）、政治（战争、迫害、自由）、环境（干旱、洪水、气候，宜人的气候）和文化（宗教、语言）方面的因素。同一个因素可以对一个地方是推力、对另一个地方是拉力：低工资是推力，高工资是拉力。经济因素推动了大部分自愿迁移。</p>
      <p><b>中间障碍</b>是起点和目的地之间的阻隔：距离及其费用、山脉和海洋、边界和移民法、语言。<b>中间机会</b>是途中遇到的机会，比如在到达目的地之前的某座城市里找到工作，使迁移在那里停下来（埃弗雷特·李，1966；塞缪尔·斯托弗，1940）。<b>距离衰减</b>：地方越远，到达那里的移民越少。</p>
      <p><b>拉文斯坦的迁移法则</b>（E. G. 拉文斯坦，1885和1889），根据英国人口普查数据得出，至今仍能描述大部分迁移现象：</p>
      <table class="data">${M.RAVENSTEIN.map((r, i) => `<tr><td>${i + 1}</td><td>${r}</td></tr>`).join('')}</table>
      <p>（女性主要在国内迁移、男性迁往国外，这是拉文斯坦时代的英国情形；如今女性约占国际移民的一半。）</p>
      <p><b>泽林斯基的流动转变</b>（威尔伯·泽林斯基，1971）把迁移的类型与人口转变的阶段联系起来：</p>
      <table class="data">${M.ZELINSKY.map((z, i) => `<tr><td>第${i + 1}阶段</td><td>${z}</td></tr>`).join('')}</table>
      <p>图中是一个模型区域（假设）：${red('red')}推力因素把${M.MOVERS.length}移民从村庄推出去；${blue('blue')}拉力因素把他们吸引到城市。${M.MOVE_COUNT[0]}停在附近的集镇，${M.MOVE_COUNT[1]}停在地区性城市（中间机会），只有${M.MOVE_COUNT[2]}翻过山脊（中间障碍）到达大城市：这就是距离衰减，也是分阶段迁移。</p>`,
    cam: { target: [ST.causes, 0.4, 0.6], az: 0, el: 42, dist: 56 }, lit: 'migrants', look: {}, scene: 'causes',
    fig: "推力、拉力与中间的山脊",
  },
  {
    kicker: '2.11', title: "被迫迁移与自愿迁移", sub: "难民、国内流离失所者，以及各种出于自愿的迁移",
    body: `
      <p class="lede">当人们因暴力、迫害或灾难而被迫搬迁时，迁移是<b>被迫的</b>；当他们自己选择搬迁，通常是为了经济机会时，迁移是<b>自愿的</b>。大多数实际的迁移介于两者之间：在压力下做出的选择。</p>
      <p><b>被迫迁移。</b><b>难民</b>是因为有充分理由害怕遭受迫害、战争或暴力而越过国际边界的人（1951年《难民公约》）。<b>寻求庇护者</b>是已经申请这种保护、正在等待决定的人。<b>国内流离失所者</b>（IDP）是已离开家园、但仍在本国境内的人，因此没有国际法律地位。大西洋奴隶贸易把约12.5百万非洲人运到美洲，是历史上规模最大的被迫迁移。到${M.DISPLACED.year}年，超过${M.DISPLACED.total}百万人被迫流离失所（联合国难民署）。</p>
      <table class="data">
        <tr><th>${M.DISPLACED.year}年底</th><th>百万</th></tr>
        <tr><td>来自……的难民</td><td>${M.REF_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
        <tr><td>在……的难民</td><td>${M.HOST_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
        <tr><td>在……的国内流离失所者</td><td>${M.IDP_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
      </table>
      <p>（联合国难民署。属于难民署职责范围的难民；在国外的委内瑞拉人大多另行统计，归为其他需要国际保护的人。）大多数难民留在<b>邻国</b>，往往是贫穷的国家：阿富汗人在伊朗和巴基斯坦，叙利亚人在土耳其，南苏丹人在乌干达，苏丹人在乍得。</p>
      <p><b>自愿迁移</b>有多种形式。<b>国内</b>迁移留在一国之内，最主要的是<b>农村到城市</b>的迁移（中国数以亿计的农村移民前往沿海城市）和地区间的迁移（约六百万非裔美国人从乡村的南方迁往北方和西部城市的“大迁移”，1910–1970）。<b>国际</b>迁移则跨越国界。<b>链式迁移</b>跟随先前离开的亲戚和邻居。<b>阶梯式迁移</b>分阶段进行，从村庄到小镇再到城市。<b>客籍工人</b>被邀请来工作一段固定的时间（美国与墨西哥的短工计划，1942–1964；西德与土耳其的协议，1961）。<b>跨国移民</b>同时生活在两个国家，汇款回国并保持联系。<b>季节性迁移放牧</b>是牧民带着牲畜在不同牧场之间的季节性移动。</p>
      <p>图中：${red('red')}为难民来源国，${blue('blue')}为接收他们的国家，每个国家按其人数升高（至少有${M.REF_MIN * 1000}千人的国家）；其间是主要路线；深色柱子表示国内流离失所者。</p>`,
    cam: MAP(ST.forced), lit: 'flows', look: {}, scene: 'forced',
    fig: "难民与流离失所者，2024",
  },
  {
    kicker: '2.12', title: "移民的影响", sub: "侨汇、人才外流与外籍劳工",
    body: `
      <p class="lede">迁移既改变人们离开的地方，也改变他们前往的地方：它们的经济、人口、政治和文化。</p>
      <p><b>侨汇</b>是移民寄回家乡的钱。它是流向发展中国家的最大资金流之一，超过外国援助，用于支付食品、学费、住房和小生意。有些国家严重依赖侨汇：</p>
      <table class="data">
        <tr><th>收到的侨汇，占GDP的%，2024</th><th></th></tr>
        ${M.REMIT_TOP.slice(0, 6).map(([c, v]) => `<tr><td>${nm(c)}</td><td>${v}%</td></tr>`).join('')}
      </table>
      <p>（世界银行。）塔吉克斯坦的移民大多在俄罗斯工作；尼泊尔的在海湾国家、马来西亚和印度；中美洲人的在美国。印度是以美元计收到侨汇最多的国家。</p>
      <p><b>人才外流</b>是受过教育、有技能的人（如医生、护士和工程师）因移居国外而流失，使出资培养他们的国家蒙受损失。接收国则获益（<b>人才流入</b>），有些移民带着技能和资本返回。</p>
      <p><b>对外籍劳工的依赖。</b>海湾国家靠外国工人运转：移民占卡塔尔人口的${M.MIGSHARE.Qatar}%，占阿拉伯联合酋长国人口的${M.MIGSHARE['United Arab Emirates']}%（联合国经济和社会事务部，2024），其中大多数是来自南亚、东南亚和非洲的男性，在<i>kafala</i>担保制度下从事建筑和服务业工作，该制度把工人与雇主绑在一起。阿联酋每100名女性对应${Math.round(UAE.sexRatio)}名男性（联合国世界人口展望，${M.YEAR}）：它的金字塔在20–49岁的男性处鼓起。富裕国家的农活、护理工作和医疗服务也依赖移民。</p>
      <p><b>其他影响。</b>迁出地可能失去年轻的成年人，留下更多的儿童、老人和女性；迁入地获得劳动者和纳税人，往往人口也更年轻。移民形成<b>族裔聚居区</b>和社区，改变饮食、语言、宗教和景观，并在两地之间传播思想。迁移也可能带来紧张：<b>本土主义</b>和反移民政治、对某些工作和住房的竞争，以及关于边界和公民身份的争论。</p>
      <p>图中：${red('red')}每个国家按侨汇占其GDP的比例升高（侨汇占${M.REMIT_MIN}%或以上的国家），资金沿五条通道流回家乡；${blue('blue')}海湾国家按移民占人口的比例升高；以及阿联酋的金字塔，男性为${blue('blue')}。</p>`,
    cam: MAP(ST.effects), lit: 'remit', look: {}, scene: 'effects',
    fig: "侨汇与外籍劳工",
  },
];

const D21 = d => () => [["每平方公里", n(d.v)], ['measures', d.def]];
const pyrFacts = r => () => [["15 岁以下", `${Math.round(r.youngShare)}%`], ["65岁及以上", `${Math.round(r.oldShare)}%`], ["抚养比", `${Math.round(r.dr)}`], ["性别比", `每100名女性对应${Math.round(r.sexRatio)}名男性`]];
const feat = s => M.FEATURE[M.featureAt(s.c)];
const svc = sv => s => { const t = M.townT(s.c), p = M.townPop(t); return [['year', f1(t)], ['demand', `${n(p)} thousand`], ['capacity', `${sv.cap} thousand`], ['use', `${Math.round(100 * p / sv.cap)}%`]]; };
const old = (c, i) => s => { const y = M.ageYear(s.c); return [['year', `${Math.floor(y)}`], ["65岁及以上", `${f1(M.oldAt(c, y))}%`], ["1950年", `${f1(val(M.OLD[c], 1950))}%`]]; };

export const PLATES = {
  density: { text: "每个国家的方块按人口密度（每平方公里土地上的人数，联合国世界人口展望2024，2023年）升高，采用对数刻度：密度大十倍的方块只高出一级，而不是高出十倍。", facts: () => [['Bangladesh', `每平方公里${n(M.DENS.Bangladesh)}人`], ['India', `每平方公里${n(M.DENS.India)}人`], ['United States', `每平方公里${n(M.DENS.USA)}人`], ['Canada', `每平方公里${n(M.DENS.Canada)}人`]] },
  giants: { text: "印度和中国，人口最多的两个国家。据联合国估计，印度在2023年超过中国。", facts: () => [['India', `${n(M.GIANTS.India)} million`], ['China', `${n(M.GIANTS.China)} million`], ["占世界的比例", `${Math.round(100 * M.giantShare)}%`]] },
  corridor: { text: "从墨西哥到美国，是世界上最大的国与国之间的移民通道（国际移民组织，《2024年世界移民报告》）。", facts: () => [["出生在墨西哥、生活在美国的人", `近${M.CORRIDOR.n}百万`], ["全世界的移民", `${M.WORLD.migrants}百万(${M.WORLD.migYear})`]] },
  egypt: { text: "埃及：约一百万平方公里的土地，几乎全是沙漠；只有尼罗河的水才使耕种成为可能。", facts: () => [['land', `${n(M.EGYPT.land)} km²`], ['arable', `${M.EGYPT.arable.toFixed(1)}%（${n(M.EGYPT.arableKm)}平方公里）`], ['people', `${f1(M.EGYPT.pop / 1e6)} million`]] },
  nile: { text: `尼罗河谷和三角洲，手工绘制在地图的方块上：约${M.NILE_SHARE}%的埃及人居住在这里。站在上面的人只是对这一比例的形象展示，并非实际人数。`, facts: () => [["开罗", "三角洲的顶端"], ["阿斯旺", "高坝，1970"]] },
  arith: { text: "算术密度：全部人口除以全部土地。它掩盖了埃及大部分地区无人居住的事实。", facts: D21(M.DENSITY[0]) },
  agri: { text: "农业密度：农民除以耕地。许多农民耕种很少的土地，意味着农场小、劳动密集。", facts: D21(M.DENSITY[1]) },
  phys: { text: "生理密度：全部人口除以能够生产粮食的土地。埃及的生理密度位居世界最高之列。", facts: () => [...D21(M.DENSITY[2])(), ["倍于算术密度", `${Math.round(D.phys / D.arith)}`]] },
  townpop: { text: `一座模型城市（假设），每年增长${100 * M.TOWN.r}%：约每${Math.round(M.double70(100 * M.TOWN.r))}年翻一番。`, facts: s => { const t = M.townT(s.c); return [['year', f1(t)], ['people', `${n(M.townPop(t))} thousand`]]; } },
  capacity: { text: "每项服务的容量：它在变得拥挤之前能服务多少人，相当于城市的承载力。", facts: () => TOWN_OVER.map(([nmx, y], i) => [nmx, `${M.TOWN.services[i].cap}千人，${f1(y)}年后满员`]) },
  ...Object.fromEntries(M.TOWN.services.map(sv => [sv.key, { text: `${sv.name}（模型）：蓝色是它能满足的需求，红色是超出其容量的需求。`, facts: svc(sv) }])),
  niger: { text: "尼日尔，2023：扩张型金字塔。每一段都比上面一段更宽：出生率高，人口年轻，惯性很大。", facts: pyrFacts(C['Niger']) },
  usa: { text: "美国，2023：接近静止型的金字塔，婴儿潮一代已60多岁和70多岁，他们的子女30多岁。", facts: pyrFacts(C['United States']) },
  japan: { text: "日本，2023：收缩型金字塔，底部很窄，战后婴儿潮一代已70多岁，老年女性比老年男性多得多。", facts: pyrFacts(C['Japan']) },
  cursor: { text: "三个金字塔中的同一个五岁年龄段：它占各自人口的比例。", facts: s => { const k = Math.max(M.pyrLit(s.c), 0); return [['ages', M.BANDS[k]], ...M.PYRS.map(p => [p.name, `${f1(100 * (M.PYR[p.c].male[k] + M.PYR[p.c].female[k]) / C[p.c].tot)}%`])]; } },
  increase: { text: "自然增长，2023：粗出生率减去粗死亡率，再除以10，以百分数表示（联合国世界人口展望）。不计入迁移。", facts: s => { const c = feat(s); return [['country', nm(c)], ['RNI', `${f2(M.RNI[c])}%`], ["倍增时间", dbl(c)]]; } },
  decrease: { text: "自然减少：死亡多于出生。欧洲大部分地区、日本、韩国，以及2022年以来的中国。", facts: () => ['Japan', 'Italy', 'China', 'South Korea'].map(c => [nm(c), `${f2(M.RNI[c])}%`]) },
  featured: { text: "五个国家依次出现，从增长最快的到正在萎缩的。", facts: s => { const c = feat(s); return [['country', nm(c)], ['CBR', f1(M.CBR[c])], ['CDR', f1(M.CDR[c])], ['TFR', f2(M.TFR[c])], ['IMR', f1(M.IMR[c])]]; } },
  cbr: { text: "一个模型国家的粗出生率（假设的曲线）：到第3阶段之前一直很高，然后下降。", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ["每1,000人的出生数", f1(M.dtmCbr(x))]]; } },
  cdr: { text: "粗死亡率（假设的曲线）：它先在第2阶段下降，到第5阶段随着人口老龄化再度上升。", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ["每1,000人的死亡数", f1(M.dtmCdr(x))]]; } },
  gap: { text: "自然增长：两种比率之间的差距。在第2阶段后期最大，此时死亡率已经下降而出生率尚未下降。", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1} · ${M.STAGES[M.stageOf(x)].name.toLowerCase()}`], ['RNI', `${f2(M.rni(M.dtmCbr(x), M.dtmCdr(x)))}%`]]; } },
  dpop: { text: "人口，按其自身的比例尺：在第2阶段增长最快，在第4阶段趋平，在第5阶段萎缩。", facts: s => { const x = M.dtmX(s.c); return [['population', `${f1(M.dtmPop(x))} × 第1阶段`], ["死亡原因", M.STAGES[M.stageOf(x)].et]]; } },
  real: { text: "四个真实的国家，2023年，每个国家都是出生率（墨色）位于死亡率（深色）之上，放在与其比率相符的阶段中（联合国世界人口展望）。", facts: () => M.DTM_REAL.map(q => [nm(q.c), `CBR ${f1(M.CBR[q.c])} · CDR ${f1(M.CDR[q.c])}`]) },
  model: { text: `马尔萨斯的模型（${M.MALTHUS.essay}）：人口每${M.MALTHUS.period}年翻一番，粮食只增加固定的数量。阴影部分的差额是他所说的抑制手段会消除的人口。`, facts: s => { const k = Math.floor(M.malN(s.c) + 1e-9); return [['period', `${k}（${k * M.MALTHUS.period}年）`], ['people', `${M.mPop(k)}×`], ['food', `${M.mFood(k)}×`]]; } },
  realpop: { text: "世界人口，以1961 = 100为基数的指数（联合国世界人口展望）。", facts: s => { const y = M.malYear(s.c); return [['year', `${Math.floor(y)}`], ['index', `${Math.round(M.popIdx(y))}`]]; } },
  realfood: { text: "世界谷物产量，以1961 = 100为基数的指数（联合国粮农组织）：增长快于人口。", facts: s => { const y = M.malYear(s.c); return [['year', `${Math.floor(y)}`], ['index', `${Math.round(M.cerIdx(y))}`], ["人均", `${Math.round(1000 * M.perHead(y))} kg`]]; } },
  anti: { text: "限制生育的政策：目的是降低出生率。", facts: () => M.POLICIES.filter(p => p.kind === 'anti').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  pro: { text: "鼓励生育的政策：目的是提高出生率。", facts: () => M.POLICIES.filter(p => p.kind === 'pro').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  imm: { text: "改变了谁可以入境的移民法。", facts: () => M.POLICIES.filter(p => p.kind === 'imm').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  onechild: { text: `独生子女政策期间的中国，${M.CHINA.one}–2015。`, facts: () => [["1980年TFR", f2(val(M.CHINA_TFR, 1980))], ["2015年TFR", f2(val(M.CHINA_TFR, 2015))], [`TFR ${M.YEAR}`, f2(val(M.CHINA_TFR, M.YEAR))]] },
  chinatfr: { text: "中国的总和生育率，1950–2023（联合国世界人口展望），及相关政策：下降的很大一部分发生在独生子女政策之前。1960年前后的低谷是大跃进的饥荒所致。", facts: s => { const y = M.polYear(s.c); return [['year', `${Math.floor(y)}`], ["每名女性生育的孩子数", y >= 1950 ? f2(M.at(M.CHINA_TFR, y)) : '—']]; } },
  countries: { text: `${M.SCATTER.length}个国家：25岁及以上女性的平均受教育年数（联合国开发计划署）与总和生育率（联合国世界人口展望）的关系，${M.YEAR}。`, facts: () => [['correlation', `r = ${f2(M.CORR)}`], ['Niger', `${M.SCHOOL.Niger}年 · ${f2(M.TFR.Niger)}个孩子`], ['South Korea', `${M.SCHOOL['South Korea']}年 · ${f2(M.TFR['South Korea'])}个孩子`]] },
  bangladesh: { text: "孟加拉国：随着女性受教育程度的提高，生育率下降了一半。", facts: s => { const y = M.womYear(s.c), [a, b] = M.pathAt(M.PATHS['Bangladesh'], y); return [['year', `${Math.floor(y)}`], ['schooling', `${f1(a)} years`], ['TFR', f2(b)]]; } },
  iran: { text: "伊朗：女性受教育年数翻了一倍多，生育率到2000年已降到更替水平以下。", facts: s => { const y = M.womYear(s.c), [a, b] = M.pathAt(M.PATHS['Iran'], y); return [['year', `${Math.floor(y)}`], ['schooling', `${f1(a)} years`], ['TFR', f2(b)]]; } },
  ...Object.fromEntries(M.AGING.map((c, i) => [`old${i}`, { text: `${nm(c)}：65岁及以上人口占总人口的比例（联合国世界人口展望）。`, facts: old(c, i) }])),
  workers: { text: "日本每位65岁及以上老人对应的劳动年龄人口（15–64岁）（联合国世界人口展望）：老年抚养比的倒数。", facts: s => { const y = M.ageYear(s.c); return [['year', `${Math.floor(y)}`], ["每位老人对应", f1(M.at(M.WORKERS['Japan'], y))]]; } },
  origin: { text: "村庄（模型）：推力因素把人们赶出去。", facts: () => [['push', "工作少、干旱、土地少、冲突"]] },
  neartown: { text: "附近的集镇：大多数移民只迁移很短的距离（拉文斯坦）。", facts: () => [['arrive', `${M.MOVE_COUNT[0]} of ${M.MOVERS.length}`]] },
  midcity: { text: "地区性城市：一个中间机会，移民在到达远方的城市之前就找到了工作。", facts: () => [['arrive', `${M.MOVE_COUNT[1]} of ${M.MOVERS.length}`]] },
  ridge: { text: "山脊：一个中间障碍。在现实世界中，它是距离和费用、山脉和海洋、边界、法律和语言。", facts: () => [] },
  city: { text: "大城市：拉力因素吸引移民前来，但只有少数人走得这么远。", facts: () => [['arrive', `${M.MOVE_COUNT[2]} of ${M.MOVERS.length}`], ['pull', "工作、工资、学校、医院"]] },
  push: { text: "推力因素：把人们赶出去的经济、社会、政治、环境和文化条件。", facts: () => [] },
  pull: { text: "拉力因素：吸引人们前往某地的条件。", facts: () => [] },
  migrants: { text: "移民（模型）：距离衰减与阶梯式迁移。", facts: () => ['near', 'between', 'far'].map((t, d) => [t, `${M.MOVE_COUNT[d]}`]) },
  origins: { text: "难民的来源国，按人数升高（联合国难民署，2024年底）。", facts: () => M.REF_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  hosts: { text: "庇护国，按接收的难民数升高（联合国难民署，2024年底）。大多数是难民逃离的国家的邻国。", facts: () => M.HOST_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  flows: { text: "主要的难民路线，从来源地到庇护地。", facts: () => M.FLOWS.map(f => [nm(f.from), nm(f.to)]) },
  idps: { text: "国内流离失所者：离开家园但仍在本国境内（联合国难民署，冲突，2024年底）。", facts: () => M.IDP_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  remit: { text: "收到的个人侨汇，占GDP的%，2024（世界银行），每个国家按其占比升高。", facts: () => M.REMIT_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v}%`]) },
  gulf: { text: "海湾国家，按移民占人口的比例升高（联合国经济和社会事务部，2024）。", facts: () => M.GULF.map(c => [c, `${M.MIGSHARE[c]}%`]) },
  sends: { text: "沿五条通道汇回家乡的资金：美国到墨西哥和洪都拉斯，俄罗斯到塔吉克斯坦，海湾国家到尼泊尔和印度。", facts: () => M.SENDS.map(f => [nm(f.from), nm(f.to)]) },
  uae: { text: "阿拉伯联合酋长国，2023（联合国世界人口展望）：男性为蓝色。20–49岁男性的鼓起部分是外籍劳工。", facts: () => [["性别比", `每100名女性对应${Math.round(UAE.sexRatio)}名男性`], ['immigrants', `占人口的${M.MIGSHARE['United Arab Emirates']}%`]] },
};
