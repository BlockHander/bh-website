// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 1,000
const pct = x => `${Math.round(x * 100)}%`;
const G = M.GROW, O = M.OVER, N = M.NIGER;
const R = c => M.rni(c.cbr, c.cdr);
const country = name => M.COUNTRIES.find(c => c.name === name);
const US = country("美国"), JP = country("日本");
const GROW_N = M.GROW_EX.N;

export const PAGES = [
  {
    kicker: "第 3 章", title: "种群", sub: "种群如何增长、趋于平稳、崩溃和变化",
    body: `
      <p class="lede">种群是生活在同一区域内某一物种的所有个体。它的大小因出生、死亡以及迁入迁出而变化,而环境决定了它能增长到什么程度。</p>
      <p>本章从生存策略讲起:生态位窄或宽的物种、产生许多后代或很少后代的物种,以及由此产生的存活曲线。然后转向限制:环境容纳量、超载和种群锐减,以及资源充足或稀缺时 J 形和 S 形的增长曲线。</p>
      <p>后半部分把同样的概念应用到人类。图中显示三个模型年龄结构图,每个年龄组一条一条地依次上升:底部宽表示人口在增长,底部窄表示人口在缩减。最后几页衡量生育率、出生率和死亡率、自然增长率和倍增时间,并追踪一个国家经历人口转变的过程。</p>`,
    cam: { target: [ST.ages, -0.2, 0], az: 8, el: 10, dist: 44 }, lit: 'rapid', look: {}, scene: 'ages',
    fig: "三个种群,三种未来",
  },
  {
    kicker: '3.1', title: "广适种与特化种", sub: "宽生态位、窄生态位和变化的世界",
    body: `
      <p class="lede">一个物种的<b>生态位</b>是它的角色和所需的条件:它吃什么、住在哪里、能耐受的温度。有些生态位宽,有些窄。</p>
      <p><b>特化种</b>的生态位窄。它们需要特定的食物或栖息地,并能很好地利用它。大熊猫几乎只吃竹子;树袋熊吃桉树叶。在稳定的环境中,特化种生活得很好,因为在它最擅长的方面几乎没有竞争对手。</p>
      <p><b>广适种</b>的生态位宽。浣熊、老鼠、郊狼和蟑螂吃多种食物,生活在多种栖息地,包括城市。失去某一种东西不会使它们挨饿。</p>
      <p><b>图中的情形。</b>两个模型物种共享十种食物。特化种(红色)的食谱中有 ${pct(Math.max(...M.DIET.spec))} 来自一种食物;广适种把食谱分散在全部十种食物上。然后一场死亡骤增消灭了特化种所依赖的大部分食物(蓝色方块下降)。在最糟糕的时候,特化种只能找到其惯常食物的 ${pct(M.FOOD_LOW.spec)},它的数量也随之下降;广适种仍能找到 ${pct(M.FOOD_LOW.gen)}。</p>
      <p><b>谁更有优势?</b>条件保持不变时,特化种占优势;环境变化时,广适种占优势,无论是由于干旱、新的疾病,还是人类砍伐森林。这就是特化种更有可能成为濒危物种,而广适种更有可能成为成功的入侵物种的原因。</p>`,
    cam: { target: [ST.niche - 0.2, -0.6, 0], az: -6, el: 8, dist: 42 }, lit: 'spec', look: {}, scene: 'niche',
    fig: "一个特化种和一个广适种",
  },
  {
    kicker: '3.2', title: "K 选择物种与 r 选择物种", sub: "把许多后代交给运气,或精心抚养少数后代",
    body: `
      <p class="lede">一个物种的繁殖策略是一种权衡:用于繁殖的能量可以产生许多小型后代,也可以产生少数大型后代。</p>
      <p><b>r 选择物种</b>(r 代表增长率)产生许多小型后代,成熟早,几乎不提供或完全不提供亲代抚育,所以大多数后代幼年就死亡。许多物种只繁殖一次。它们的种群在受到干扰后增长很快,常常超过容纳量后崩溃。昆虫、小鼠、杂草、牡蛎和许多鱼类是 r 选择的。</p>
      <p><b>K 选择物种</b>(K 代表环境容纳量)产生少数大型后代,成熟晚,一生中繁殖多次,并在亲代抚育上投入很大。它们的种群保持在环境容纳量附近,在资源有限时是强劲的竞争者。大象、鲸、大猿和人类是 K 选择的。</p>
      <p><b>图中的情形。</b>在一个模型季节里,r 选择的亲代产下 ${M.RK.r.young} 个后代并离开它们;大多数被吃掉或饿死,${M.RK.r.live} 个存活。K 选择的亲代在身边抚养 ${M.RK.K.young} 个后代,两个都存活。</p>
      <p><b>干扰。</b>K 选择物种的种群从损失中恢复得很慢,所以 K 选择物种更容易受到栖息地变化、过度捕猎和入侵物种的威胁。r 选择物种恢复得很快,许多入侵物种是 r 选择的。大多数物种介于这两个极端之间。</p>
      <table class="data">
        <tr><th></th><th>r 选择</th><th>K 选择</th></tr>
        <tr><td>后代</td><td>多,小</td><td>少,大</td></tr>
        <tr><td>亲代抚育</td><td>很少或没有</td><td>很多</td></tr>
        <tr><td>成熟</td><td>早</td><td>晚</td></tr>
        <tr><td>种群</td><td>暴涨暴跌</td><td>保持在 K 附近</td></tr>
      </table>`,
    cam: { target: [ST.rk, 0.2, 0], az: 0, el: 34, dist: 40 }, lit: 'ryoung', look: {}, scene: 'rk',
    fig: "一个繁殖季节,两种策略",
  },
  {
    kicker: '3.3', title: "存活曲线", sub: "同一世代的个体在各个年龄仍有多少存活",
    body: `
      <p class="lede"><b>存活曲线</b>追踪一个同生群(同时出生的一群个体),并绘出每个年龄仍存活的个体数。存活数画在对数坐标上,所以每下降相同的幅度就表示损失相同的比例。</p>
      <p>每条模型曲线都从出生 ${k(M.SURV.born)} 个开始,到最大寿命时剩下 1 个。</p>
      <p><b>I 型</b>(蓝色):大多数存活到老年,然后在很短的时间内死亡。死亡来得晚,如人类和大象,它们是后代少、亲代抚育多的物种。</p>
      <p><b>II 型</b>(黑色):每个年龄都有恒定的比例死亡,所以在对数坐标上这条线是直的。许多鸣禽和一些蜥蜴接近这种类型。</p>
      <p><b>III 型</b>(红色):大多数在很小的时候就死亡,极少数到达成年的则活得很久。牡蛎、海龟和大多数鱼类释放大量的卵或幼体,不提供抚育。</p>
      <p>在寿命的 10% 时,I 型同生群中有 ${M.HALF[0]} 存活,II 型中有 ${M.HALF[1]},而 III 型中只有 ${M.HALF[2]}。</p>
      <p><b>联系起来。</b>K 选择物种往往有 I 型曲线,r 选择物种往往有 III 型曲线。真实的曲线会随条件而改变:随着医疗保健、卫生和营养的改善,人类的存活曲线向 I 型靠拢。</p>`,
    cam: { target: [ST.surv + 0.2, -0.4, 0], az: -4, el: 6, dist: 34 }, lit: 'three', look: {}, scene: 'surv',
    fig: "存活曲线",
  },
  {
    kicker: '3.4', title: "环境容纳量", sub: "超载、资源耗竭与种群锐减",
    body: `
      <p class="lede">一个环境的<b>环境容纳量</b> (<i>K</i>) 是它所能维持的某一物种的最大种群数量,由食物、水、空间和其他资源决定。</p>
      <p>当种群增长超过 <i>K</i> 时,就处于<b>超载</b>状态。它使用资源的速度快于资源更新的速度,从而使环境退化:草被过度啃食,水被污染,土壤被侵蚀。</p>
      <p>超载的一个主要后果是<b>种群锐减</b>:由于缺乏资源引发饥荒、疾病或冲突,种群数量急剧下降,往往非常严重。</p>
      <p><b>图中的情形。</b>一个模型种群从 ${O.N0} 开始,<i>K</i> = ${k(O.K)}。它的出生对拥挤的反应要晚几年,所以它继续增长超过 <i>K</i>,在第 ${Math.round(M.PEAK.t)} 年达到约 ${k(Math.round(M.PEAK.N / 10) * 10)}。它的食物存量(蓝色)被啃食到未受干扰时的 ${pct(M.FOOD_MIN)}。然后它回落到第 ${Math.round(M.TROUGH.t)} 年的约 ${Math.round(M.TROUGH.N / 10) * 10},并在 <i>K</i> 附近以越来越小的周期波动,同时食物重新长出。</p>
      <p><b>一个真实的例子。</b>${M.MATTHEW[0][0]} 年,${M.MATTHEW[0][1]} 头驯鹿被放到阿拉斯加没有狼的圣马修岛上。${M.MATTHEW[1][0]} 年它们的数量约为 ${k(M.MATTHEW[1][1])},${M.MATTHEW[2][0]} 年约为 ${k(M.MATTHEW[2][1])},此时它们已经过度啃食了它们冬季赖以生存的地衣。在 1963–64 年的严冬之后,${M.MATTHEW[3][0]} 年只剩下 ${M.MATTHEW[3][1]} 头。地衣没有了,岛上能够养活的驯鹿比以前少得多。</p>`,
    cam: { target: [ST.over + 0.2, -0.3, 0], az: -4, el: 6, dist: 34 }, lit: 'overN', look: {}, scene: 'over',
    fig: "超载与种群锐减",
  },
  {
    kicker: '3.5', title: "种群增长与资源可得性", sub: "J 形曲线、S 形曲线与密度制约",
    body: `
      <p class="lede">种群增长受环境因素限制,首先是可用的资源和空间。资源在任何尺度上都是有限的。</p>
      <p><b>指数增长。</b>当资源充足时,每个个体以相同的速率增加后代,所以个体越多,种群增长得越快。以时间为横轴作图,种群形成一条 <b>J 形曲线</b>。没有哪个真实的种群能长期维持这种增长。</p>
      <p><b>逻辑斯谛增长。</b>随着种群增长,每个个体分到的食物、水和空间越来越少。出生减少、死亡增加,增长放缓,直到种群稳定在环境容纳量。以时间为横轴作图,它形成一条 <b>S 形曲线</b>:</p>
      <div class="eq">${tex(String.raw`\frac{\Delta N}{\Delta t} = rN\left(1 - \frac{N}{K}\right)`)}</div>
      <p>其中 <i>r</i> 是没有拥挤时的人均增长率。图中 <i>r</i> = 每年 ${G.r},<i>K</i> = ${G.K}。在 <i>N</i> = ${GROW_N} 时,种群每年增加 ${G.r} × ${GROW_N} × (1 − ${GROW_N}/${G.K}) = ${M.GROW_EX.rate.toFixed(0)} 个个体。右侧的图显示每个个体的增长沿一条直线从 ${G.r} 下降到 <i>K</i> 处的零。</p>
      <p><b>密度制约因素</b>在种群变得拥挤时作用更强:对食物、水和领地的竞争、疾病的传播、捕食者。<b>非密度制约因素</b>的打击与密度无关:风暴、火灾、热浪、干旱、洪水。</p>
      <p><b>不断缩小的资源基础。</b>当资源减少时,它们往往被更不平等地分配,结果是更多的死亡、更少的出生,或两者兼有。</p>`,
    cam: { target: [ST.grow - 0.4, -0.4, 0], az: -4, el: 6, dist: 44 }, lit: 'scurve', look: {}, scene: 'grow',
    fig: "J 形曲线与 S 形曲线",
  },
  {
    kicker: '3.6', title: "年龄结构图", sub: "一个种群过去的出生数,以及它的未来",
    body: `
      <p class="lede"><b>年龄结构图</b>(人口金字塔)显示每个年龄组有多少人,男性在左,女性在右。它的形状告诉你一个种群是在增长、稳定还是在缩减。</p>
      <p><b>快速增长</b>(底部宽的金字塔):每一批新出生的儿童都比上一批多。撒哈拉以南非洲和南亚的许多国家都是这种形状。</p>
      <p><b>缓慢增长或稳定</b>(两侧笔直):每一批儿童的数量与上一批差不多;只有到老年时两侧才变窄。</p>
      <p><b>下降</b>(底部比中部窄):出生的儿童比过去少。日本和意大利是这种形状。</p>
      <p><b>图中的情形。</b>三个存活情况相同但出生数不同的模型种群。条形每循环一次上升一个 5 岁的年龄段:红色带是最新出生的儿童,蓝色带是 15–44 岁的人,即将生育下一代的人。在快速增长的模型中,${pct(M.YOUNG[0])} 的人在 15 岁以下,${pct(M.OLD[0])} 在 65 岁或以上;在下降的模型中,分别是 ${pct(M.YOUNG[2])} 和 ${pct(M.OLD[2])}。</p>
      <p><b>惯性。</b>底部宽意味着有一大批人即将达到生育年龄,所以即使每位女性生的孩子更少,快速增长的种群也会继续增长几十年。底部窄意味着劳动力在缩减,却要供养越来越多的老年人。</p>`,
    cam: { target: [ST.ages, -0.2, 0], az: 0, el: 6, dist: 44 }, lit: 'rapid', look: {}, scene: 'ages',
    fig: "三个年龄结构图",
  },
  {
    kicker: '3.7', title: "总和生育率", sub: "每位女性平均生育的孩子数",
    body: `
      <p class="lede"><b>总和生育率</b> (TFR) 是按目前的出生率计算,一个种群中的女性一生平均生育的孩子数。</p>
      <p><b>更替水平生育率</b>是使每一代恰好替代自身的 TFR。在儿童死亡率低的地方,它约为 ${M.REPLACE}:两个孩子替代父母,再加一点,因为一些孩子在有自己的孩子之前就死了,而且男孩的出生数略多于女孩。在儿童死亡率高的地方,它更高。</p>
      <p><b>图中的情形。</b>每个点是一位女性,每一行是一代,从 ${M.TFR.start} 位女性开始。TFR 为 ${M.REPLACE} 时,每一代的规模相同。TFR 为 ${M.TFR.cases[0].tfr} 时,两代之内缩小到 ${Math.round(M.women(M.TFR.cases[0].tfr, 2))};TFR 为 ${M.TFR.cases[2].tfr} 时,增长到 ${Math.round(M.women(M.TFR.cases[2].tfr, 2))}。</p>
      <table class="data">
        <tr><th>国家</th><th>TFR</th><th>来源</th></tr>
        ${M.TFR_REAL.map(([c, t, s]) => `<tr><td>${c}</td><td>${t}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p><b>什么会降低 TFR:</b>女性获得教育的机会、计划生育和避孕、首次怀孕年龄推迟、女性在家庭之外工作,以及政府政策(中国的独生子女政策,1980–2015 年)。<b>什么会提高它:</b>孩子在农场干活或在父母年老时照顾他们、文化或宗教规范,以及高婴儿死亡率。</p>
      <p><b>婴儿死亡率</b>是每 1,000 名活产婴儿中在一岁生日前死亡的婴儿数。在婴儿死亡率高的地方,家庭往往生更多的孩子;随着它下降,TFR 通常也会下降。</p>`,
    cam: { target: [ST.tfr - 0.9, -0.8, 0], az: 0, el: 8, dist: 42 }, lit: 'tfr_high', look: {}, scene: 'tfr',
    fig: "三种生育率下的各代",
  },
  {
    kicker: '3.8', title: "人口动态", sub: "出生率和死亡率、自然增长率与倍增时间",
    body: `
      <p class="lede">人口的增长和下降由四个比率决定:出生、死亡、迁入和迁出。出生率和死亡率取决于获得教育、计划生育、医疗保健和营养的机会。</p>
      <p><b>粗出生率</b> (CBR) 和<b>粗死亡率</b> (CDR) 是每年每 1,000 人中的出生数和死亡数。<b>自然增长率</b> (RNI) 是两者之差,以百分数表示:</p>
      <div class="eq">${tex(String.raw`\text{RNI}\ (\%) = \frac{\text{CBR} - \text{CDR}}{10}`)}</div>
      <p>总体增长率还要计入迁移:(出生 + 迁入) − (死亡 + 迁出),再除以人口。</p>
      <p><b>倍增时间。</b>以稳定的百分比增长的种群,大约在 70 除以该百分数的时间内翻一番,这就是 <b>70 法则</b>:</p>
      <div class="eq">${tex(String.raw`t_{\text{double}} \approx \frac{70}{\text{annual growth rate (\%)}}`)}</div>
      <table class="data">
        <tr><th>2023</th><th>CBR</th><th>CDR</th><th>RNI</th><th>倍增时间</th></tr>
        ${M.COUNTRIES.map(c => `<tr><td>${c.name}</td><td>${c.cbr.toFixed(1)}</td><td>${c.cdr.toFixed(1)}</td><td>${F(R(c), 2)}%</td><td>${R(c) > 0 ? `${k(Math.round(M.double70(R(c))))} yr` : 'shrinking'}</td></tr>`).join('')}
      </table>
      <p><b>例子。</b>尼日尔:(${N.cbr} − ${N.cdr}) / 10 = ${M.NIGER_RNI}%,70 / ${M.NIGER_RNI} ≈ ${Math.round(M.NIGER_DBL)} 年。图中以该速率填充一个种群:出生(红色)远多于死亡,在 ${Math.round(3 * M.NIGER_DBL)} 年内翻了三番。美国的 RNI 只有 ${F(R(US), 2)}%;它的人口增长比这更快,是因为有移民。日本的为 ${F(R(JP), 2)}%:死亡多于出生,所以没有移民的话它会缩减。</p>
      <p><b>限制。</b>人口增长受<b>非密度制约因素</b>(大风暴、火灾、热浪、干旱)和<b>密度制约因素</b>(获得清洁水和空气、食物、疾病传播、领地)影响。托马斯·马尔萨斯在 1798 年提出,人口会超过其粮食供应。世界人口在 2022 年超过了 8 十亿,而地球能养活多少人,取决于每个人消耗多少。</p>`,
    cam: { target: [ST.rni - 0.2, -0.2, 0], az: 4, el: 8, dist: 40 }, lit: 'dcurve', look: {}, scene: 'rni',
    fig: "出生、死亡与倍增时间",
  },
  {
    kicker: '3.9', title: "人口转变", sub: "死亡率先下降,出生率随后下降",
    body: `
      <p class="lede"><b>人口转变模型</b>描述一个国家随着经济发展,出生率和死亡率如何变化,共分四个阶段。</p>
      <p><b>第 1 阶段,前工业阶段。</b>出生率和死亡率都高(模型中分别约为每 1,000 人 ${Math.round(M.cbr(0))} 和 ${Math.round(M.cdr(0))})。疾病、饥荒和糟糕的卫生条件使死亡率居高不下;人口增长缓慢。</p>
      <p><b>第 2 阶段,过渡阶段。</b>更好的食物供应、清洁水、卫生设施和医药降低了死亡率,但出生率仍然很高。两者之间的差距(红色)在这里最大,约为每 1,000 人 ${Math.round(M.GAP_MAX.gap)},即每年增长 ${F(M.GAP_MAX.gap / 10, 1)}%,人口增长最快。</p>
      <p><b>第 3 阶段,工业阶段。</b>出生率下降:人们迁入城市,孩子上学而不是干活,女性获得教育和工作,避孕得到普及。增长放缓。</p>
      <p><b>第 4 阶段,后工业阶段。</b>出生率和死亡率都低(分别约为每 1,000 人 ${Math.round(M.cbr(4))} 和 ${Math.round(M.cdr(4))})。人口稳定或缓慢下降,许多人年事已高。一些国家,如日本,出生率低于死亡率。</p>
      <p>人口(蓝色)在第 2 和第 3 阶段急剧上升;模型国家最后比起初大约增加到 ${Math.round(M.dtmPop(4))} 倍。主要处于第 2 和第 3 阶段的发展中国家,往往比处于第 4 阶段的发达国家增长得更快。</p>`,
    cam: { target: [ST.dtm + 0.2, -0.1, 0], az: -4, el: 6, dist: 34 }, lit: 'gap', look: {}, scene: 'dtm',
    fig: "人口转变",
  },
];

const tfrCase = key => M.TFR.cases.find(c => c.key === key);
const gens = tfr => Array.from({ length: M.TFR.gens }, (_, n) => Math.round(M.women(tfr, n))).join(' → ');
const pyr = key => M.AGES.pops.findIndex(p => p.key === key);
export const PLATES = {
  spec: { text: "特化种的食谱:大部分来自一种食物。它利用这种食物很有效率,没有它就束手无策。", facts: s => [["主要食物的占比", pct(Math.max(...M.DIET.spec))], ["现在能找到的惯常食物", pct(M.food('spec', M.dieOff(s.c)))]] },
  gen: { text: "广适种的食谱:分散在许多种食物上,所以失去一种损失不大。", facts: s => [["主要食物的占比", pct(Math.max(...M.DIET.gen))], ["现在能找到的惯常食物", pct(M.food('gen', M.dieOff(s.c)))]] },
  food: { text: "十种食物。一场死亡骤增打击了特化种所依赖的食物,然后它们又长回来。", facts: s => [['die-off', pct(M.dieOff(s.c))]] },
  specpop: { text: "特化种,数量与其食物所能支持的一样多。", facts: s => [['animals', `${Math.round(M.NICHE.full * M.food('spec', M.dieOff(s.c)))}`]] },
  genpop: { text: "广适种,数量与其食物所能支持的一样多。", facts: s => [['animals', `${Math.round(M.NICHE.full * M.food('gen', M.dieOff(s.c)))}`]] },
  rpar: { text: "一个 r 选择的亲代:成熟早,产生许多小型后代并离开它们。", facts: () => [["每季的后代数", `${M.RK.r.young}`]] },
  kpar: { text: "一个 K 选择的亲代:成熟晚,产生少数大型后代并抚养它们。", facts: () => [["每季的后代数", `${M.RK.K.young}`]] },
  ryoung: { text: "许多没有抚育的小型后代:大多数被吃掉或饿死。", facts: s => [["现存", `${M.rAlive(s.c)} of ${M.RK.r.young}`], ["挺过这一季", `${M.RK.r.live}`]] },
  kyoung: { text: "少数大型后代,受到喂养和守护:大多数存活。", facts: () => [["挺过这一季", `${M.RK.K.live} of ${M.RK.K.young}`]] },
  ...Object.fromEntries(M.SURV.types.map((T, i) => [T.key, { text: `${T.name}:${["大多数活到老年,死亡较晚", "每个年龄都有恒定的比例死亡", "大多数幼年死亡;少数幸存者寿命很长"][i]}。例子:${T.eg}。`, facts: s => { const a = M.survAge(s.c); return [['age', `占寿命的 ${Math.round(a)}%`], ['alive', `${k(Math.round(M.survivors(T.k, a)))} of ${k(M.SURV.born)}`]]; } }])),
  overK: { text: "环境容纳量:栖息地能维持的最大种群数量。", facts: () => [['K', k(O.K)]] },
  overN: { text: "种群超过 K,是因为它的出生对拥挤的反应较晚,随后随着食物耗尽而回落。", facts: s => { const t = M.overT(s.c); return [['year', F(t, 1)], ['N', k(Math.round(M.overN(t)))], ['peak', `第 ${F(M.PEAK.t, 1)} 年的 ${k(Math.round(M.PEAK.N))}`]]; } },
  overF: { text: "食物存量,占未受干扰时的份额。超过 K 的种群吃掉食物的速度快于它的再生速度:环境退化。", facts: s => [["食物存量", pct(M.overF(M.overT(s.c)))], ['lowest', pct(M.FOOD_MIN)]] },
  jcurve: { text: `从 ${G.N0} 开始、r = 每年 ${G.r} 的指数增长:资源无限的种群的 J 形曲线。`, facts: () => [] },
  growK: { text: `环境容纳量,K = ${G.K}。`, facts: () => [['K', `${G.K}`]] },
  scurve: { text: "逻辑斯谛增长:资源充足时近似指数增长,资源短缺时放缓,最后稳定在 K。", facts: s => { const t = M.growT(s.c); return [['year', F(t, 1)], ['N', `${Math.round(M.sN(t))}`]]; } },
  srate: { text: "种群变得拥挤时,每个个体的增长下降:密度制约。", facts: s => { const n = M.sN(M.growT(s.c)); return [['N', `${Math.round(n)}`], ["人均速率", `每年 ${F(M.perCap(n), 3)}`]]; } },
  ...Object.fromEntries(M.AGES.pops.map((p, i) => [p.key, { text: `${p.name}：${["每一批新出生的孩子都比上一批多", "每一批新出生的孩子数量大致相同", "每一批新出生的孩子都比上一批少"][i]}。红色：最新出生的孩子；蓝色：15–44 岁。`, facts: () => [["15 岁以下", pct(M.YOUNG[pyr(p.key)])], ["65岁及以上", pct(M.OLD[pyr(p.key)])]] }])),
  ...Object.fromEntries(['low', 'rep', 'high'].map(key => [`tfr_${key}`, { text: `总和生育率 ${tfrCase(key).tfr}。每个点是一位女性；每一行是一代人。`, facts: () => [["每一代的女性", gens(tfrCase(key).tfr)]] }])),
  tank: { text: "人口是一个存量：出生流入，死亡流出。水平按自然增长率上升。", facts: s => [['population', `${F(M.dblN(M.dblT(s.c)), 2)} × 初始值`]] },
  births: { text: `按尼日尔 2023 年粗出生率计算的出生数，每年每 1,000 人 ${N.cbr} 人。`, facts: () => [['CBR', `每 1,000 人 ${N.cbr} 人`]] },
  deaths: { text: `按尼日尔 2023 年粗死亡率计算的死亡数，每年每 1,000 人 ${N.cdr} 人。`, facts: () => [['CDR', `每 1,000 人 ${N.cdr} 人`]] },
  dcurve: { text: `每年 ${M.NIGER_RNI}% 的增长使人口大约每 ${Math.round(M.NIGER_DBL)} 年翻一番：×2、×4、×8。`, facts: s => { const t = M.dblT(s.c); return [['year', F(t, 1)], ['population', `${F(M.dblN(t), 2)} × 初始值`]]; } },
  cbr: { text: "粗出生率：居高不下，直到人们迁入城市、教育子女并采用计划生育。", facts: s => [['now', `每 1,000 人 ${F(M.cbr(M.dtmX(s.c)), 1)} 人`]] },
  cdr: { text: "粗死亡率：最先下降，原因是食物更好、水干净、卫生条件改善和医药进步。", facts: s => [['now', `每 1,000 人 ${F(M.cdr(M.dtmX(s.c)), 1)} 人`]] },
  gap: { text: "出生率减去死亡率：自然增长率。在阶段 2 最大。", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ['RNI', `${F(M.rni(M.cbr(x), M.cdr(x)), 2)}%`]]; } },
  dpop: { text: "人口，按自身的标度：差距大时增长最快。", facts: s => [['population', `${F(M.dtmPop(M.dtmX(s.c)), 1)} × 初始值`]] },
};
