// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, O = M.OBS, K = M.KET, C = M.CAN, F = M.FLOW, D = M.DIS, Fz = M.FAST, L = M.LCA, E = M.ECO;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第 4 章", title: "可持续设计", sub: "责任、循环经济和生命周期",
    body: `
      <p class="lede">每件产品都有一生：它的材料被开采或种植出来，它被制造、运输、使用，最后被丢弃、再利用或回收。每个阶段发生的大部分事情，在绘图板上就已经确定了。</p>
      <p>本章从<b>设计师的责任</b>开始：对用户、对制造产品的人，以及对地球的责任，包括产品应该用多久、能不能修。然后是<b>可持续设计</b>和<b>循环经济</b>的策略，它们的目的是让产品和材料继续使用，而不是进入垃圾填埋场。</p>
      <p>最后是评判设计的工具：对照标准、结合真实用户的<b>产品分析</b>,以及(在 HL 中)把产品从摇篮到坟墓的影响累加起来的<b>生命周期评估</b>。一件产品贯穿这几页：一只饮料瓶。</p>`,
    cam: { target: [ST.life, 0.5, 0], az: 0, el: 34, dist: 62 }, lit: 'bottle', look: {}, scene: 'life',
    fig: "一只瓶子的生命周期",
  },
  {
    kicker: "C1.1 · IB Design Technology", title: "设计师的责任", sub: "伦理与计划性报废",
    body: `
      <p class="lede">设计师的决定影响远远超出产品本身：涉及使用它的人、制造它的人，以及制造它所用的、最终也要回到的环境。</p>
      <p><b>合乎伦理的设计</b>指的是：产品安全，对自己的功能如实相告；包容不同能力、年龄和文化的人；制造时不剥削工人；并且尊重用户的隐私和数据。设计师还要选择是否要去设计：有些任务书应该受到质疑。</p>
      <p><b>计划性报废</b>是把产品设计成使用寿命有限，以便更早地被替换。它有几种形式:</p>
      ${tbl(['kind', "它如何结束产品的寿命"], [["<b>功能性</b>", "过早磨损的零件、无法更换的电池"], ["<b>技术性</b>", "停止的软件更新、旧产品无法满足的新标准"], ["<b>感知性</b>(款式)", "时尚和营销让一件还能用的产品显得过时"]])}
      <p>它卖出更多产品，但每件产品都带着制造它的影响。图中，在 ${O.years} 年里，设计寿命为 ${O.short} 年的手机要买 ${O.nShort} 次，设计寿命为 ${O.long} 年的手机要买 ${O.nLong} 次。每部的制造约产生 ${O.co2} kg CO₂e(假想),也就是 ${O.cShort} kg 对 ${O.cLong} kg:同样的使用，制造手机的排放减半。</p>`,
    cam: { target: [ST.obsolete + 1.8, 1.0, 0], az: 0, el: 6, dist: 48 }, lit: 'short', look: {}, scene: 'obsolete',
    fig: "十年里的两部手机",
  },
  {
    kicker: "C1.1 · IB Design Technology", title: "维修权", sub: "设计成可修理的产品",
    body: `
      <p class="lede"><b>维修权</b>的理念是：所有者以及独立的维修者，应该能够修理他们购买的产品，并且能获得零件、工具和信息。</p>
      <p>欧盟和美国的几个州现在已有法律，要求一些制造商在若干年内提供备件和维修手册。法国自 2021 年起要求许多电子产品标明满分 10 分的<b>可维修性指数</b>,它由下列这类标准构成，每项满分 10 分:</p>
      ${tbl(['criterion', "手机 A", "手机 B"], M.RCRIT.map((c, i) => [c, M.RSCORE.A[i], M.RSCORE.B[i]]).concat([["<b>指数</b>(平均值)", `<b>${f(M.RIX.A, 1)}</b>`, `<b>${f(M.RIX.B, 1)}</b>`]]))}
      <div class="eq">${tex(String.raw`\text{A: } \frac{${M.RSCORE.A.join('+')}}{${M.RCRIT.length}} = ${f(M.RIX.A, 1)} \qquad \text{B: } \frac{${M.RSCORE.B.join('+')}}{${M.RCRIT.length}} = ${f(M.RIX.B, 1)}`)}</div>
      <p>(手机和分数都是假想的；真正的指数对各项标准和子标准有加权。)图中，手机 A 用四颗标准螺钉拆开：电池和屏幕几分钟就能换。手机 B 的屏幕和电池是用胶粘的；撬开它有弄坏屏幕的风险。为维修而设计，就是用标准紧固件而不是胶、用模块化的零件、出售备件，以及公布手册。</p>`,
    cam: { target: [ST.repair, 1.4, 0], az: 0, el: 30, dist: 44 }, lit: 'phoneA', look: {}, scene: 'repair',
    fig: "一部用螺丝固定的手机和一部用胶粘住的手机",
  },
  {
    kicker: "C2.1 · IB Design Technology", title: "可持续性设计", sub: "三大支柱",
    body: `
      <p class="lede"><b>可持续发展</b>是在满足当代人需要的同时，不损害后代人满足他们需要的能力。可持续的产品要同时在三个方面做到这一点。</p>
      ${tbl(['pillar', "设计师会问"], [["<b>环境</b>", "它用了多少材料和能量？它排放什么？最后它会怎样？"], ["<b>社会</b>", "对制造、使用和处理它的人来说，它是否安全、公平？它是否满足了他们的需要？"], ["<b>经济</b>", "它能不能以一个让企业及其工人维持下去的价格来制造和销售？"]])}
      <p>只满足一两个支柱的产品并不可持续：由被剥削的工人制造的、便宜且可回收的产品，通不过社会这一关；没人买得起的、合乎伦理且影响很小的产品，通不过经济这一关。图中把三者滑到一起；可持续性就在它们重叠的地方。同时报告这三方面的企业，谈的是<b>三重底线</b>:人、地球、利润。</p>
      <p><b>生态设计</b>把环境这根支柱变成在生命周期每个阶段实施的策略：选择影响小的材料、少用材料、让生产高效、减少包装和运输、减少使用中的能耗和耗材、让产品经久耐用，并规划它的报废阶段。</p>`,
    cam: { target: [ST.pillars, 2.2, 0], az: 0, el: 0, dist: 46 }, lit: 'core', look: {}, scene: 'pillars',
    fig: "环境、社会、经济",
  },
  {
    kicker: "C2.1 · IB Design Technology", title: "更少的材料、更长的寿命、更少的能量", sub: "非物质化、耐用性、使用中的能耗",
    body: `
      <p class="lede"><b>非物质化</b>是用更少的材料提供同样的功能。1970 年代初的铝制饮料罐重约 ${f(C.m0, 1)} g(约每磅 ${C.then} 个),今天约重 ${f(C.m1, 1)} g(约每磅 ${C.now} 个):装同样的饮料，金属少了 ${r0(C.cut)}%。再进一步，产品就变成了服务：音乐改为流媒体而不是光盘，汽车改为共享而不是拥有。</p>
      <p><b>耐用性</b>把制造一件产品的影响分摊到更多年的使用中。一件产品用的时间长一倍，制造它的影响每年就减半。</p>
      <p>对耗能的产品来说,<b>使用</b>阶段往往最重要。一把 ${K.P / 1000} kW 的水壶把水从 ${K.t0} °C 加热到 ${K.t1} °C:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}Q_\text{full} &= mc\Delta T = ${K.full}\times${K.c}\times${K.dT} = ${r0(K.Qfull / 1000)}\ \text{kJ}\\ Q_\text{mug} &= ${K.cup}\times${K.c}\times${K.dT} = ${r0(K.Qcup / 1000)}\ \text{kJ}\end{aligned}`)}</div>
      <p>只烧需要的量，每次节省 ${f(K.save, 3)} kWh;每天烧 ${K.boils} 次，一把水壶一年就能节省约 ${r0(K.year)} kWh。图中，一杯水 ${r0(K.tCup)} s 就烧开了，满壶要 ${r0(K.tFull)} s。设计可以引导习惯：清晰的水位计、一杯水的最低刻度线、只加热出水量的水壶。</p>`,
    cam: { target: [ST.energy - 1.5, 2.6, 0], az: 0, el: 10, dist: 52 }, lit: 'ebars', look: {}, scene: 'energy',
    fig: "一壶满水和一杯的量",
  },
  {
    kicker: "C2.2 · IB Design Technology", title: "循环经济", sub: "线性与循环",
    body: `
      <p class="lede">大多数产品遵循<b>线性经济</b>:取材料、做产品、使用、丢弃。每件新产品都需要新材料，旧的变成废物。</p>
      <p><b>循环经济</b>则把废物从设计中去除。按艾伦·麦克阿瑟基金会的阐述，它的三项原则是：消除废物和污染，使产品和材料以最高价值循环，以及再生自然系统。</p>
      <p>图中,${F.n} 件产品一件接一件地制造。在直线模式中，每件都取一份新材料，最后进入垃圾填埋场：一共 ${F.n} 份。在循环模式中，每件产品回收 ${r0(F.r * 100)}%,做成下一件:</p>
      <div class="eq">${tex(String.raw`\text{new material} = 1 + (${F.n} - 1)(1 - ${F.r}) = ${f(F.virgin, 2)}\ \text{loads}`)}</div>
      <p>是直线模式数字的三分之一，有 ${f(F.n - F.virgin, 2)} 份材料没有进入垃圾填埋场。真实的回收从来不是完全的：材料会损失、降级或被污染，所以循环经济还需要一开始就用得更少、也更耐用的产品。</p>`,
    cam: { target: [ST.flow + 0.5, 1.4, 0], az: 0, el: 6, dist: 54 }, lit: 'circular', look: {}, scene: 'flow',
    fig: "线性与循环",
  },
  {
    kicker: "C2.2 · IB Design Technology", title: "蝴蝶图", sub: "技术循环与生物循环",
    body: `
      <p class="lede">艾伦·麦克阿瑟基金会的<b>蝴蝶图</b>描绘了材料在循环经济中如何流动。中间是价值链，从材料到零件、产品、服务和用户。两侧的循环是它的翅膀。</p>
      <p><b>技术循环</b>针对不会被用尽的材料：金属、塑料、电子产品。它的各个循环，由内向外:</p>
      ${tbl(['loop', "发生了什么"], [["<b>维护、修理</b>", "用户让产品保持正常使用"], ["<b>再使用、再分配</b>", "它按原样转交给另一位用户"], ["<b>翻新、再制造</b>", "它被修复，或用旧零件重建到如同新品"], ["<b>回收</b>", "它被分解成原材料"]])}
      <p>最内层的循环保留的价值最多：修理一件产品，保住了它零件中全部的能量和人工，而回收只保住材料，代价是再加工。所以设计师力求选择最紧的循环。</p>
      <p><b>生物循环</b>针对被消耗的材料，如食物、棉花和木材。它们在价值递减的用途中<b>逐级利用</b>(木材到刨花板再到燃料),提取生物化学品，然后通过堆肥或厌氧消化回到土壤，后者还能产生沼气。混合了两者的产品，如棉涤混纺，不属于任何一个循环。</p>`,
    cam: { target: [ST.butterfly, 1.5, 0], az: 0, el: 4, dist: 52 }, lit: 'inner', look: {}, scene: 'butterfly',
    fig: "技术循环与生物循环",
  },
  {
    kicker: "C2.2 · IB Design Technology", title: "可拆卸设计", sub: "与再制造",
    body: `
      <p class="lede"><b>面向拆卸的设计</b>使产品能很快拆开，这样它就可以被修理、升级、再制造，或分拣成纯净的材料以便回收。</p>
      <ul>
        <li>更少的零件，更少种类的材料;</li>
        <li>用螺钉和卡扣，而不是胶、焊接或铆钉；用标准的紧固件头;</li>
        <li>可拔插的模块：电池用连接器，而不是焊死;</li>
        <li>材料标明其类型(如塑料上的树脂代码)。</li>
      </ul>
      <p>图中，设计 A 用 ${D.A.screw} 颗螺钉、${D.A.snap} 个卡扣和一个插接连接器拆开。每个紧固件的用时分别是 ${Fz.screw} s、${Fz.snap} s 和 ${Fz.plug} s(假想),每个必须加热并撬开的胶接点用 ${Fz.glue} s:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t_A &= ${D.A.screw}(${Fz.screw}) + ${D.A.snap}(${Fz.snap}) + ${D.A.plug}(${Fz.plug}) = ${D.tA}\ \text{s}\\ t_B &= ${D.B.screw}(${Fz.screw}) + ${D.B.glue}(${Fz.glue}) + ${D.B.plug}(${Fz.plug}) = ${D.tB}\ \text{s}\end{aligned}`)}</div>
      <p><b>再制造</b>使用过的产品恢复到如同新品的状态，并带保修：它被拆开、清洁、检查，磨损的零件被更换，然后重新组装。汽车发动机和变速箱、打印机墨盒和办公家具通常都被再制造，用掉的材料和能量只是新品的一小部分。只有产品容易拆开，这才划算。</p>`,
    cam: { target: [ST.disasm + 1.5, 1.8, 0], az: 16, el: 18, dist: 46 }, lit: 'battery', look: {}, scene: 'disasm',
    fig: "一个与时间赛跑的产品拆解",
  },
  {
    kicker: "C3.1 · IB Design Technology", title: "产品分析与评价", sub: "标准与用户试用",
    body: `
      <p class="lede"><b>产品分析</b>对照一组标准评判一件现有的产品：从中学习、与对手比较，或是对照规格说明评价一个原型。</p>
      <p>典型的标准有功能、人机工程、美学、耐用性、成本、材料和制造、安全以及可持续性。证据来自几种方法:<b>用户试用</b>,即人们在真实环境中使用产品并报告;<b>性能测试</b>(跌落测试、限时任务、测量);<b>专家评估</b>;以及与竞争产品的<b>对标</b>。</p>
      <p>这里由五位用户组成的小组，对两只瓶子的六项标准按 1 到 5 打分(假想)。图中画出的是平均分:</p>
      ${tbl(['criterion', "瓶子 X", "瓶子 Y"], M.ACRIT.map((c, i) => [c, f(M.MEANS.X[i], 1), f(M.MEANS.Y[i], 1)]).concat([["<b>总体</b>", `<b>${f(M.OVERALL.X, 2)}</b>`, `<b>${f(M.OVERALL.Y, 2)}</b>`]]))}
      <p>X 在功能和外观上胜出;Y 在人机工程、耐用性和可持续性上，以及总体上胜出。雷达图一眼就能显示这种形状。评价应该说明证据有多可靠：五位用户是个小样本，也许缺乏代表性；分数是主观的；这些标准可能应该有不同的权重。</p>`,
    cam: { target: [ST.analysis, 1.8, 0], az: 0, el: 0, dist: 46 }, lit: 'prodX', look: {}, scene: 'analysis',
    fig: "两个瓶子在六项标准上的比较",
  },
  {
    kicker: "C3.2 · IB Design Technology HL", title: "生命周期评价", sub: "从摇篮到坟墓",
    body: `
      <p class="lede"><b>生命周期评估</b>(LCA)度量产品整个一生对环境的影响，这样就可以比较设计，并找出其中最糟的阶段。</p>
      <p>它由 ISO 14040 标准化，分四个阶段:<b>目标与范围</b>(比较什么，以及<b>功能单位</b>,如携带一杯饮料);<b>清单分析</b>(每个阶段输入的每一种材料和能量，以及输出的每一种排放和废物);<b>影响评价</b>(这些流量造成什么：全球变暖、酸化、资源耗竭);以及<b>结果解释</b>。</p>
      <p>各个阶段是原材料、制造、分销、使用和报废。只做到工厂大门的研究是<b>摇篮到大门</b>;做到处置的是<b>摇篮到坟墓</b>;材料变成新产品的是<b>摇篮到摇篮</b>。</p>
      <p>图中逐阶段建立一只 ${M.PET.m * 1000} g 一次性 PET 瓶的能量清单(粗略的典型值):</p>
      ${tbl(['stage', "能量(MJ)"], M.STAGES.map((s, i) => [s, f(L.pet[i], 2)]).concat([["<b>合计</b>", `<b>${f(L.petEach, 2)}</b>`]]))}
      <p>原材料,${M.PET.m * 1000} g,约 ${M.PET.ee} MJ/kg,占总量的 ${r0(L.pet[0] / L.petEach * 100)}%。所以更轻的瓶子或再生 PET,攻的是最大的那个阶段。</p>`,
    cam: { target: [ST.stages, 2.6, 0], az: 0, el: 12, dist: 54 }, lit: 'stagebars', look: {}, scene: 'stages',
    fig: "一只 PET 瓶逐阶段的能量",
  },
  {
    kicker: "C3.2 · IB Design Technology HL", title: "比较两只瓶子", sub: "一次 LCA 比较",
    body: `
      <p class="lede">LCA 在比较时最有用。这里的功能单位是装满一次 500 mL 的瓶子，两个选项是每次用一只新的一次性 PET 瓶，或者用一只每次用后清洗的可重复使用不锈钢瓶。</p>
      ${tbl(['stage', "PET(MJ)", "钢(MJ)"], M.STAGES.map((s, i) => [s, f(L.pet[i], 2), i === 3 ? `每次使用 ${f(L.steel[i], 2)}` : f(L.steel[i], 2)]))}
      <p>钢瓶(${M.STEEL.m * 1000} g,约 ${M.STEEL.ee} MJ/kg)一开始就落后 ${f(L.steelFixed, 1)} MJ,之后每次使用只增加清洗的 ${L.steelUse} MJ;PET 每次使用增加 ${f(L.petEach, 2)} MJ。它们在下列情况下盈亏平衡:</p>
      <div class="eq">${tex(String.raw`${f(L.steelFixed, 1)} + ${L.steelUse}n = ${f(L.petEach, 2)}n \;\Rightarrow\; n = \frac{${f(L.steelFixed, 1)}}{${f(L.petEach, 2)} - ${L.steelUse}} = ${f(L.even, 1)}`)}</div>
      <p>所以从第 ${Math.ceil(L.even)} 次使用起，钢瓶用掉的能量就更少。答案取决于假设(这里是粗略的典型值):用冷水手洗，它会更早盈亏平衡；用了十次就丢掉，它就永远不会。好的 LCA 会说明它的假设，并检验结果对假设有多敏感。</p>`,
    cam: { target: [ST.compare + 0.5, 2.0, 0], az: 0, el: 4, dist: 52 }, lit: 'even', look: {}, scene: 'compare',
    fig: "能量与使用次数的关系",
  },
  {
    kicker: "C3.2 · IB Design Technology HL", title: "生态指标", sub: "用一个数字代表多种影响",
    body: `
      <p class="lede">完整的 LCA 会给出许多单独的影响。<b>生态指标</b>方法把它们加权成一个单一的分数，设计师就能快速比较各个选项。</p>
      <p>例如,<b>生态指标 99</b> 对人类健康、生态系统和资源的损害建模，给这三项加权，并以每千克材料、每千瓦时、每吨公里运输的<b>毫点</b>(mPt)给出分数。设计师把每个量乘以它的指标再相加。</p>
      <p>用示意性的指标,PET 为 ${M.EI.pet} mPt/kg,不锈钢为 ${M.EI.steel} mPt/kg:</p>
      ${tbl(['stage', "PET(mPt)", "钢(mPt)"], M.STAGES.map((s, i) => [s, f(E.pet[i], 1), i === 3 ? `每次使用 ${f(E.steel[i], 1)}` : f(E.steel[i], 1)]).concat([["<b>制造并交付</b>", `每只瓶子 <b>${f(E.petEach, 1)}</b>`, `<b>${f(E.steelFixed, 1)}</b>`]]))}
      <div class="eq">${tex(String.raw`n = \frac{${f(E.steelFixed, 1)}}{${f(E.petEach, 1)} - ${E.steelUse}} = ${f(E.even, 1)}\ \text{uses}`)}</div>
      <p>单一分数把盈亏平衡点放在约 ${r0(E.even)} 次使用，而不是 ${r0(L.even)} 次：单一分数把钢的材料影响看得比单看能量所显示的更重。生态指标比较起来又快又容易，但加权是一种价值判断，而且一个数字掩盖了是哪些影响在起主导作用；它们更适合早期的设计决策，而不是最终的结论。</p>`,
    cam: { target: [ST.eco + 1, 2.0, 0], az: 0, el: 6, dist: 46 }, lit: 'ecobars', look: {}, scene: 'eco',
    fig: "随使用次数增加的生态点数",
  },
];

export const PLATES = {
  ring: { text: "生命周期：五个阶段，如果瓶子被回收，就回到起点。", facts: () => [] },
  ...Object.fromEntries(M.STAGES.map((s, i) => [`st_${i}`, { text: `${cap(s)}.`, facts: () => [] }])),
  bottle: { text: "一只 PET 饮料瓶走过它的一生。", facts: s => [['stage', M.STAGES[M.cycle(s, 'life', 5).k]]] },
  short: { text: `设计寿命为 ${O.short} 年的手机。`, facts: () => [["10 年里的手机", `${O.nShort}`], ["制造它们产生的 CO₂e", `${O.cShort} kg`]] },
  long: { text: `设计寿命为 ${O.long} 年的手机。`, facts: () => [["10 年里的手机", `${O.nLong}`], ["制造它们产生的 CO₂e", `${O.cLong} kg`]] },
  cursor: { text: "年份流逝。", facts: s => [['year', f(O.years * M.smooth(0.03, 0.85, M.U(s, 'obsolete')), 1)]] },
  phoneA: { text: "手机 A:屏幕、主板、电池和后盖都能拆开。", facts: () => [['repairability', `${f(M.RIX.A, 1)}/10`]] },
  phoneB: { text: "手机 B:用胶粘着；屏幕几乎掀不起来。", facts: () => [['repairability', `${f(M.RIX.B, 1)}/10`]] },
  screws: { text: "四颗标准螺钉把手机 A 固定在一起。", facts: () => [] },
  glue: { text: "手机 B 屏幕周围的粘合剂。", facts: () => [] },
  pboard: { text: "可持续性的三大支柱。", facts: () => [] },
  env: { text: "环境：资源、能量、排放、废物。", facts: () => [] },
  soc: { text: "社会：健康、安全、公平的劳动、社区。", facts: () => [] },
  econ: { text: "经济：成本、利润、就业。", facts: () => [] },
  core: { text: "三者都重叠的地方：可持续设计。", facts: () => [] },
  kfull: { text: `一把装到 ${K.full} L 的水壶。`, facts: () => [["烧开所需的能量", `${r0(K.Qfull / 1000)} kJ`], ['time', `${r0(K.tFull)} s`]] },
  kcup: { text: `一把装 ${K.cup} L 的水壶，一杯水和最低量。`, facts: () => [["烧开所需的能量", `${r0(K.Qcup / 1000)} kJ`], ['time', `${r0(K.tCup)} s`]] },
  ebars: { text: "到目前为止输入水中的能量,Q = mcΔT。", facts: () => [["每次烧水节省的量", `${f(K.save, 3)} kWh`], ["一年", `${r0(K.year)} kWh`]] },
  linear: { text: "获取、制造、使用、丢弃。", facts: () => [["新材料", `${F.n} 件产品用 ${F.n} 份材料`]] },
  landfill: { text: "垃圾填埋场，随每件产品而增长。", facts: () => [] },
  circular: { text: `每件产品回收 ${r0(F.r * 100)}% 的循环。`, facts: () => [["新材料", `${F.n} 件产品用 ${f(F.virgin, 2)} 份材料`]] },
  spine: { text: "价值链：材料、零件、产品、服务、用户。", facts: () => [] },
  inner: { text: "维护与修理：最紧的一个循环。", facts: () => [] },
  tech: { text: "技术循环：再使用、再制造、回收。", facts: () => [] },
  bio: { text: "生物循环：逐级利用、生物化学品、堆肥和沼气。", facts: () => [] },
  housing: { text: "外壳：一个托盘和一个盖子。", facts: () => [] },
  fixings: { text: "紧固件，按顺序拆下。", facts: () => [['screws', `${D.A.screw} × ${Fz.screw} s`], ['snap-fits', `${D.A.snap} × ${Fz.snap} s`], ['connector', `${D.A.plug} × ${Fz.plug} s`]] },
  battery: { text: "电池，最常被更换的零件。", facts: () => [["取出于", `${D.tA} s`]] },
  dbars: { text: "取出电池的时间。", facts: () => [['A', `${D.tA} s`], ["B(胶粘)", `${D.tB} s`]] },
  radar: { text: "六项标准，按 1–5 打分；每个分数处有一圈。", facts: () => [] },
  prodX: { text: "瓶子 X:评审组平均得分。", facts: () => M.ACRIT.map((c, i) => [c, f(M.MEANS.X[i], 1)]) },
  prodY: { text: "瓶子 Y:评审组平均得分。", facts: () => M.ACRIT.map((c, i) => [c, f(M.MEANS.Y[i], 1)]) },
  stations: { text: "生命周期的五个阶段。", facts: () => [] },
  petbottle: { text: `一只 ${M.PET.m * 1000} g 的 PET 瓶。`, facts: () => [['material', `${M.PET.ee} MJ/kg`]] },
  stagebars: { text: "每个阶段的能量，每只瓶子的 MJ(粗略的典型值)。", facts: () => M.STAGES.map((s, i) => [s, f(L.pet[i], 2)]) },
  petline: { text: "一次性 PET:每次使用都要一只新瓶。", facts: () => [["每次使用", `${f(L.petEach, 2)} MJ`]] },
  steelline: { text: "一只可重复使用的钢瓶，每次用后清洗。", facts: () => [["制造和运送", `${f(L.steelFixed, 1)} MJ`], ["每次使用", `${L.steelUse} MJ`]] },
  even: { text: "盈亏平衡的使用次数。", facts: () => [['n', f(L.even, 1)]] },
  ecobars: { text: "随使用次数增多的生态指标分数(示意值)。", facts: () => [['break-even', `${f(E.even, 1)} uses`]] },
};
