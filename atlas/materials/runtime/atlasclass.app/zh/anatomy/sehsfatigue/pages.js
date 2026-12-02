// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const plan = k => M.RS_PLANS.find(p => p.key === k);
const trace = (s, key, a, b) => a + (b - a) * 0.999 * M.smooth(0.03, 0.86, M.U(s, key));

export const PAGES = [
  {
    kicker: "第 7 章 · IB SEHS HL", title: "疲劳与恢复", sub: "肌肉为什么会累，又如何恢复",
    body: `
      <p class="lede"><b>疲劳</b>是产生力或功率的能力下降，由运动引起，休息后可以逆转。它的原因取决于运动是什么：冲刺使肌肉疲劳的方式，与马拉松不同。</p>
      <p>重复冲刺测试可以显示这一点。一位假想的球员做 ${M.SPR.n} 次 ${M.SPR.work} s 的冲刺，中间休息 ${M.SPR.rest} s,每次都测量峰值功率:</p>
      ${tbl(['sprint', ...M.POWER.map((_, i) => i + 1)], [["峰值功率(W)", ...M.POWER]])}
      <p><b>疲劳指数</b>概括了功率下降了多少:</p>
      <div class="eq">${tex(String.raw`\text{fatigue index} = \frac{\text{highest} - \text{lowest}}{\text{highest}} \times 100 = \frac{${M.P_PEAK} - ${M.P_LOW}}{${M.P_PEAK}} \times 100 = ${f(M.FI, 1)}\%`)}</div>
      <p>功率在最初的几次冲刺中下降得最快，因为磷酸肌酸的储备用掉的速度，快于 ${M.SPR.rest} s 的休息所能重建的速度，然后随着有氧系统提供更多的能量而趋于平稳。体能更好、PCr 恢复更快的球员，疲劳指数更低。</p>
      <p>本章先区分疲劳在<b>哪里</b>产生(中枢还是外周),然后是<b>什么</b>引起它(PCr 和糖原耗竭、H⁺、脱水和高温),再讲身体如何<b>恢复</b>,以及恢复不够时会发生什么：过度训练。</p>`,
    cam: { target: [ST.sprints, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'power', look: {}, scene: 'sprints',
    fig: "重复冲刺",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "中枢疲劳与外周疲劳", sub: "在神经系统中，或在肌肉本身",
    body: `
      <p class="lede">产生力需要从大脑到横桥的一条完整的链。疲劳可以出现在这条链的任何位置。</p>
      ${tbl(['link', 'type', 'role'], M.CHAIN.map(c => [c.name, c.side, c.is]))}
      <p><b>中枢疲劳</b>是神经系统发给肌肉的驱动下降：募集的运动单位变少，放电也变少。如果直接刺激，肌肉其实还能更用力地收缩。原因包括:</p>
      <ul>${M.CENTRAL.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>这是一种保护：大脑在肌肉或体温达到危险状态之前就降低驱动，这就是为什么疲劳感出现在真正衰竭之前，也是为什么动机、音乐或观众可以改变表现。</p>
      <p><b>外周疲劳</b>出现在神经肌肉接点处或其后，出现在肌纤维本身。原因包括:</p>
      <ul>${M.PERIPHERAL.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>图中，动作电位(蓝色)沿着这条链传递驱动；被点亮的环节在中枢和外周部位之间切换。在大多数真实的运动中，两者都起作用。</p>`,
    cam: { target: [ST.chain, 4.6, 0], az: -8, el: 8, dist: 56 }, lit: 'fiber', look: {}, scene: 'chain',
    fig: "从大脑到肌肉",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "磷酸肌酸耗竭", sub: "短时间最大强度用力造成的疲劳",
    body: `
      <p class="lede">在几秒钟的全力冲刺中,ATP 主要由磷酸肌酸(PCr)重建。这个储备很小，随着它耗尽，功率就下降。</p>
      <p>在示意图中，一次 ${M.PCR.sprint} s 的冲刺使 PCr 剩下静息时的约 ${f(M.pcrEnd)}%。恢复是有氧的：线粒体利用氧化磷酸化产生的 ATP 重建 PCr,所以需要氧气和时间。半衰期约为 ${M.PCR.half} s 时，恢复回来的已用 PCr 的比例是</p>
      <div class="eq">${tex(String.raw`\text{restored} = 100\% \times \left(1 - 0.5^{\,t/${M.PCR.half}\,\text{s}}\right)`)}</div>
      ${tbl(['rest', ...M.REST_TIMES.map(r => `${r} s`)], [["恢复的百分比", ...M.REST_TIMES.map(r => f(M.restored(r), 1))]])}
      <p>这就是为什么当目标是质量时，冲刺训练的休息间隔很长(2–3 分钟或更长),而当目标是训练对疲劳的耐受时，间隔则很短。随着 PCr 被用掉而释放出来的无机磷酸(Pi)也会积累，并直接降低横桥的力，所以它加重了疲劳。</p>
      <p>训练有氧系统可以加快 PCr 的恢复，这有助于球员重复冲刺。肌酸补充剂提高 PCr 的储备，有助于重复的高强度运动。</p>`,
    cam: { target: [ST.pcr, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'pcrline', look: {}, scene: 'pcr',
    fig: "PCr 的消耗与重建",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "糖原耗竭", sub: "长时间耐力项目造成的疲劳",
    body: `
      <p class="lede">在以较快的配速持续超过约 90 分钟的运动中，限制常常在于燃料：肌糖原和肝糖原都所剩无几。</p>
      <ul>
        <li>随着<b>肌糖原</b>下降，肌纤维再也不能足够快地进行糖酵解，脂肪氧化也不能同样快地提供 ATP。配速必须降下来：在马拉松跑中，这叫“撞墙”。</li>
        <li>随着<b>肝糖原</b>下降，血糖降低(低血糖)。大脑依赖葡萄糖，所以这会造成<b>中枢</b>疲劳：头晕、注意力不集中和丧失驱动力。</li>
      </ul>
      <p>在示意图中，一位只喝水的骑行者在约 ${Math.round(M.wallAt(M.GLY.without))} 分钟后，肌糖原降到“墙”的水平。每小时摄入 ${M.CARB_H} g 碳水化合物，可以维持血糖，并节省一些肌糖原，把它推迟到约 ${Math.round(M.wallAt(M.GLY.with))} 分钟。</p>
      <p>糖原耗竭还因肌纤维类型而异：以中等配速时，慢肌纤维最先耗空；后段的冲刺会募集糖原还在的快肌纤维，直到它们也耗尽。</p>
      <p>预防遵循补给策略：训练有氧系统(在给定配速下多用脂肪)、长时间比赛前进行碳水化合物负荷、赛前和赛中摄入碳水化合物，并匀速配速。</p>`,
    cam: { target: [ST.glycogen, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'without', look: {}, scene: 'glycogen',
    fig: "长途骑行中的糖原",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "H⁺ 与酸中毒", sub: "持续约一分钟的艰苦运动所带来的疲劳",
    body: `
      <p class="lede">当无氧糖酵解很快时，氢离子在肌肉中积累的速度，快于它们被缓冲或被清除的速度,pH 就下降。</p>
      <p>pH 是对数标度:[H⁺] = 10<sup>−pH</sup> mol/L。在假想图中，肌肉的 pH 从 ${f(M.PH.rest, 1)} 降到 ${f(M.PH.end, 1)}:</p>
      <div class="eq">${tex(String.raw`\frac{[\text{H}^+]_{${f(M.PH.end, 1)}}}{[\text{H}^+]_{${f(M.PH.rest, 1)}}} = 10^{\,${f(M.PH.rest, 1)} - ${f(M.PH.end, 1)}} = 10^{${f(M.PH.rest - M.PH.end, 1)}} \approx ${f(M.H_RATIO, 1)}`)}</div>
      <p>“只”下降 ${f(M.PH.rest - M.PH.end, 1)} 个单位，氢离子就多了 ${f(M.H_RATIO, 1)} 倍(${Math.round(M.hplus(M.PH.rest))} 到 ${Math.round(M.hplus(M.PH.end))} nmol/L)。</p>
      <p>酸中毒被认为是这样促成疲劳的:</p>
      <ul>
        <li>它抑制<b>磷酸果糖激酶(PFK)</b>,使糖酵解变慢;</li>
        <li>它干扰<b>钙</b>的释放，以及钙与肌钙蛋白的结合，减少横桥的形成;</li>
        <li>它刺激痛觉感受器，增加用力的感觉(一种中枢效应)。</li>
      </ul>
      <p>乳酸本身已不再被看作原因：它是一种燃料，这类运动的疲劳来自 H⁺ 连同无机磷酸。血液中的碳酸氢盐缓冲 H⁺(碳酸氢钠补充剂在 1–7 分钟的项目中可能有帮助);训练提高肌肉的缓冲能力，以及它清除 H⁺ 和乳酸的能力。</p>`,
    cam: { target: [ST.acid, 4.0, 0], az: -10, el: 10, dist: 48 }, lit: 'hions', look: {}, scene: 'acid',
    fig: "一条逐渐变酸的肌纤维",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "脱水与体温过高", sub: "在炎热环境中运动造成的疲劳",
    body: `
      <p class="lede">运动的肌肉把它的大部分能量以热的形式释放出来。在炎热潮湿的条件下，散去这些热量成了限制，而脱水使它更糟。</p>
      <ul>
        <li><b>争夺血液:</b>肌肉需要血液，皮肤为了散热也需要血液。随着出汗使血浆量下降，每搏输出量下降，心率上升(心血管漂移);两边能匀出的血液都变少。</li>
        <li><b>降温减弱:</b>脱水的运动员出汗更少，送到皮肤的血液也更少，所以核心温度升得更快。</li>
        <li><b>一道保护性的刹车:</b>当核心和大脑的温度接近约 ${M.HEAT.critical} °C 时，大脑降低对肌肉的驱动：这是防止中暑的<b>中枢</b>疲劳。</li>
      </ul>
      <p>在示意图中，一位靠喝水补充汗液的跑步者，一小时后稳定在约 ${f(M.HEAT.fluids, 1)} °C 附近，而同一位跑步者不补液，约 ${Math.round(M.critAt)} 分钟后就超过了 ${M.HEAT.critical} °C。</p>
      <p>在高温下糖原的消耗也更快。预防：适应环境(在高温下训练 10–14 天，可以提高血浆量和出汗率，并降低给定配速下的核心温度)、赛前和赛中补水、预冷(冰沙、降温背心),以及调整配速和时机。</p>`,
    cam: { target: [ST.heat, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'dry', look: {}, scene: 'heat',
    fig: "炎热环境中的核心体温",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "恢复:EPOC", sub: "运动后额外的氧气是用来做什么的",
    body: `
      <p class="lede">运动之后，摄氧量在几分钟到几小时内都高于静息水平。这种运动后过量氧耗(EPOC)用来支付身体恢复的开销。</p>
      ${tbl(['component', 'when', "它恢复了什么"], M.EPOC_PHASES.map(p => [p.name, p.when, p.does]))}
      <p>在假想图中，摄氧量从 ${f(M.vo2At(0), 1)} L/min 降回 ${M.EP.rest} L/min。在图示的 ${M.EP.span} 分钟里，快速成分用掉约 ${f(M.EP_FAST, 1)} L 氧气，慢速成分约 ${f(M.EP_SLOW, 1)} L:慢速成分每分钟更少，但持续得久得多。</p>
      <ul>
        <li><b>快速成分</b>大多在 2–3 分钟内结束。这就是 PCr 在几分钟的休息中大部分得到恢复的原因。</li>
        <li><b>慢速成分</b>包括清除乳酸(大部分被氧化为燃料；一部分在肝脏中被重建成葡萄糖)、仍在大力工作的心脏和呼吸肌的额外工作、升高的体温，以及肾上腺素等激素的影响。在长时间或非常剧烈的运动之后，它可以持续数小时。</li>
      </ul>
      <p>一切使身体更快回到静息的做法，从积极的整理活动到在高温中降温，都会缩短慢速成分。</p>`,
    cam: { target: [ST.epoc, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'fast', look: {}, scene: 'epoc',
    fig: "快速与慢速 EPOC",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "糖原再合成", sub: "补充燃料需要一天，而且时机很重要",
    body: `
      <p class="lede">在力竭的耐力运动之后，糖原重建的时间比 PCr 长得多：碳水化合物充足时约一天，不足时更长。</p>
      ${tbl(["运动后", "速率(示意)", "恢复到充足"], M.RS_PLANS.map(p => [p.name, `${p.rate} mmol/kg/h${p.delay ? `,${p.delay} h 后速率较低` : ''}`, M.rsHours(p) > M.RS.span ? `超过 ${M.RS.span} h` : `约 ${Math.round(M.rsHours(p))} h`]))}
      <p>取示意的速率每小时 ${plan('early').rate} mmol/kg,从 ${M.RS.from} 到 ${M.RS.full} mmol/kg 需要</p>
      <div class="eq">${tex(String.raw`\frac{${M.RS.full} - ${M.RS.from}\ \text{mmol/kg}}{${plan('early').rate}\ \text{mmol/kg/h}} = ${f((M.RS.full - M.RS.from) / plan('early').rate)}\ \text{h}`)}</div>
      <ul>
        <li><b>时机:</b>运动后的最初几小时最快，因为肌肉对胰岛素更敏感，糖原合成酶最活跃。当下一次训练在一天之内时，立刻摄入碳水化合物(前 ${M.RECOVER.h} h 内每小时 ${f(M.RECOVER.g[0], 1)}–${f(M.RECOVER.g[1], 1)} g/kg)最重要。</li>
        <li><b>数量:</b>低碳水化合物的饮食，即使过了 2 天，储备仍然不足。</li>
        <li>在恢复期的加餐中加入蛋白质，有助于肌肉修复，并在碳水化合物摄入量低时有助于糖原合成。</li>
      </ul>
      <p>所以每天训练两次的运动员，或者在锦标赛中的运动员，要立刻补充燃料；如果两场比赛之间隔几天，每天摄入的碳水化合物总量比时机更重要。</p>`,
    cam: { target: [ST.resynth, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'early', look: {}, scene: 'resynth',
    fig: "补充糖原",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "主动恢复与被动恢复；睡眠", sub: "轻轻活动，然后睡够",
    body: `
      <p class="lede">运动员如何度过剧烈运动之后的那几个小时，会改变他们恢复的快慢。</p>
      <p><b>主动恢复</b>(低强度的轻松慢跑、游泳或骑车)使血液持续流过肌肉。工作的肌纤维、心脏和肝脏摄取乳酸并利用它，所以血乳酸比静止休息(<b>被动恢复</b>)时下降得更快。在示意图中，从 ${M.LR.start} mmol/L 开始:</p>
      ${tbl(['', `${M.LR.at} 分钟后`], [["主动恢复", `${f(M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`], ["被动恢复", `${f(M.lacAt(M.LR.at, M.LR.tauPassive), 1)} mmol/L`]])}
      <p>主动恢复在同一天的预赛、轮次或比赛之间最有用。冲刺之间重建 PCr 仍需要被动休息，那里任何额外的活动都会使它变慢。</p>
      <p><b>睡眠</b>是最重要的恢复手段。生长激素主要在深度睡眠中释放，支持组织修复；睡眠恢复神经系统和免疫功能。成年人每晚需要约 ${M.SLEEP.adult[0]}–${M.SLEEP.adult[1]} 小时，青少年 ${M.SLEEP.teen[0]}–${M.SLEEP.teen[1]} 小时。睡眠太少会使反应时间、耐力、情绪和决策能力变差，并与更多的受伤和疾病有关。小睡、固定的就寝时间，以及在一天的晚些时候限制屏幕和咖啡因，都有帮助。</p>
      <p>营养和补水(前面几页)使恢复的图景完整。</p>`,
    cam: { target: [ST.lactate, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'active', look: {}, scene: 'lactate',
    fig: "主动恢复与被动恢复的对比",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "冷水浸泡和其他策略", sub: "证据说明了什么，又没有说明什么",
    body: `
      <p class="lede">比赛之后，冰浴很常见。支持它的证据是真实的，但有限，而且取决于目的。</p>
      <p>常见的方案是在 ${M.CWI.range[0]}–${M.CWI.range[1]} °C 的水中浸到腰部或胸部，持续 ${M.CWI.dur[0]}–${M.CWI.dur[1]} 分钟(图中:${M.CWI.temp} °C,${M.CWI.min} 分钟)。提出的机制有：降温使组织的温度降低，神经传导变慢(疼痛减轻);腿部的血管收缩，这可能限制肿胀；水的压力把液体从腿部推回心脏。</p>
      <ul>
        <li><b>研究往往显示:</b>冷水浸泡可以减轻随后一两天的肌肉酸痛和主观疲劳，并且可能在比赛靠得很近时有助于表现。</li>
        <li><b>研究没有清楚显示:</b>对肌肉功能实际恢复得多快有大的或一致的影响；许多研究规模很小，而且运动员知道自己有没有被浸泡，所以很难排除安慰剂效应。</li>
        <li><b>一个可能的代价:</b>在抗阻训练之后立刻定期进行冷水浸泡，已发现会降低肌肉大小和力量的长期增长，可能是因为抑制了推动适应的炎症和信号传导。</li>
      </ul>
      <p>所以它更适合锦标赛和赛程密集的时候，而不是以适应为目标的训练阶段。<b>压缩服</b>和<b>按摩</b>对酸痛和主观恢复的作用较小。这些都不能取代睡眠、饮食和有计划的休息。</p>`,
    cam: { target: [ST.cold, 4.4, 0], az: -14, el: 14, dist: 40 }, lit: 'water', look: {}, scene: 'cold',
    fig: "冰浴",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "过度训练", sub: "当恢复跟不上的时候",
    body: `
      <p class="lede">艰苦的训练本来就是要造成短期的疲劳。当负荷持续超过恢复的能力时，麻烦就开始了。</p>
      ${tbl(['state', "运动表现在……内恢复"], M.OVER.map(o => [o.name, o.back]))}
      <ul>
        <li><b>功能性过度伸展</b>是有计划的、短时间的超负荷：表现下降，然后在几天较轻松的训练之后出现超量补偿。它是好的周期化训练的一部分。</li>
        <li><b>非功能性过度伸展</b>持续更久：要几周到几个月才能恢复，而且最后没有收益。</li>
        <li><b>过度训练综合征</b>是尽管休息、表现仍长期下降，持续数月或更久。</li>
      </ul>
      <p>征象包括：尽管在训练但表现下降、持续的疲劳和腿部沉重、情绪障碍(易怒、动力低、抑郁)、睡眠差、经常感染、食欲和体重下降，以及静息心率或心率变异性的变化。没有哪一项检查可以确诊；必须排除其他原因(疾病、能量可用性低、贫血)。</p>
      <p>预防：用恢复周对训练做周期化安排、逐步增加负荷、吃够、睡够，并做好<b>监测</b>:训练负荷和 RPE、情绪问卷、睡眠和静息心率。治疗是休息，有时要几个月，所以预防才如此重要。</p>`,
    cam: { target: [ST.over, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'ots', look: {}, scene: 'over',
    fig: "一个高强度训练周期的三种结果",
  },
];

const link = k => { const c = M.CHAIN.find(x => x.key === k); return { text: `${c.name} (${c.side}): ${c.is}.`, facts: () => [["这里的疲劳是", c.side]] }; };
const rs = k => { const p = plan(k); return { text: `${p.name}(示意)。`, facts: s => { const t = trace(s, 'resynth', 0, M.RS.span); return [['hours', f(t, 1)], ['glycogen', `${Math.round(M.rsAt(p, t))} mmol/kg`]]; } }; };
const ov = k => { const o = M.OVER.find(x => x.key === k); return { text: `${o.name}:表现在 ${o.back} 内恢复(示意)。`, facts: () => [['lowest', `${f(Math.min(...Array.from({ length: 121 }, (_, i) => o.f(i / 10))), 2)} × 初始值`]] }; };
export const PLATES = {
  power: { text: "每次冲刺的峰值功率(假想)。", facts: () => [['highest', `${M.P_PEAK} W`], ['lowest', `${M.P_LOW} W`]] },
  index: { text: "疲劳指数：功率下降了多少，以占最高值的百分比表示。", facts: () => [["疲劳指数", `${f(M.FI, 1)}%`]] },
  brain: link('brain'), cord: link('cord'), neuron: link('neuron'), nmj: link('nmj'), fiber: link('fiber'),
  signals: { text: "传递驱动的动作电位。出现中枢疲劳时，它们出现得更少。", facts: () => [["中枢原因", M.CENTRAL.length], ["外周原因", M.PERIPHERAL.length]] },
  sprint: { text: `一次 ${M.PCR.sprint} s 的全力冲刺。`, facts: () => [["剩余的 PCr", `${f(M.pcrEnd)}%`]] },
  pcrline: { text: "肌肉磷酸肌酸：在冲刺中用掉，在恢复中通过有氧过程重建(示意)。", facts: s => { const t = trace(s, 'pcr', 0, M.PCR.span); return [['time', `${Math.round(t)} s`], ['PCr', `${f(M.pcrAt(t))}%`]]; } },
  resttimes: { text: "每次休息之后，已用的 PCr 恢复回来了多少。", facts: () => M.REST_TIMES.map(r => [`${r} s`, `${f(M.restored(r), 1)}%`]) },
  without: { text: "只喝水骑行时的肌糖原(示意)。", facts: () => [["在“撞墙”处，经过", `约 ${Math.round(M.wallAt(M.GLY.without))} 分钟`]] },
  with: { text: `每小时摄入 ${M.CARB_H} g 碳水化合物时的肌糖原(示意)。`, facts: () => [["在“撞墙”处，经过", `约 ${Math.round(M.wallAt(M.GLY.with))} 分钟`]] },
  wall: { text: "配速必须下降的水平。", facts: () => [['level', `${M.GLY.wall} mmol/kg`]] },
  cell: { text: "肌纤维的肌浆，糖酵解在这里进行。", facts: () => [['buffers', "蛋白质、磷酸盐、碳酸氢盐(在血液中)"]] },
  hions: { text: "氢离子：按它们的浓度成比例绘制。", facts: s => { const ph = M.phAt(M.U(s, 'acid')); return [['pH', f(ph, 2)], ['[H⁺]', `${Math.round(M.hplus(ph))} nmol/L`]]; } },
  gauge: { text: "肌肉 pH:对数标度，所以小的下降就是 H⁺ 的大幅上升。", facts: () => [['rest', f(M.PH.rest, 1)], ["一个高强度分钟结束时", f(M.PH.end, 1)], ["H⁺ 比值", `${f(M.H_RATIO, 1)}×`]] },
  dry: { text: "不补液时的核心温度(示意)。", facts: () => [["60 min 后", `${f(M.coreAt(60, M.HEAT.dry), 1)} °C`], [`在 ${M.HEAT.critical} °C 时越过`, `约 ${Math.round(M.critAt)} 分钟`]] },
  fluids: { text: "喝水补充汗液时的核心温度(示意)。", facts: () => [["60 min 后", `${f(M.coreAt(60, M.HEAT.fluids), 1)} °C`]] },
  critical: { text: "接近这个核心温度时，大脑降低对肌肉的驱动。", facts: () => [['about', `${M.HEAT.critical} °C`]] },
  fast: { text: `${M.EPOC_PHASES[0].name}: ${M.EPOC_PHASES[0].does}.`, facts: () => [["氧气(图中)", `${f(M.EP_FAST, 2)} L`], ['lasts', M.EPOC_PHASES[0].when]] },
  slow: { text: `${M.EPOC_PHASES[1].name}: ${M.EPOC_PHASES[1].does}.`, facts: () => [["氧气(图中)", `${f(M.EP_SLOW, 2)} L`], ['lasts', M.EPOC_PHASES[1].when]] },
  recvo2: { text: "恢复期的摄氧量(假想)。", facts: () => [["运动结束时", `${f(M.vo2At(0), 1)} L/min`], ['resting', `${M.EP.rest} L/min`]] },
  early: rs('early'), late: rs('late'), low: rs('low'),
  full: { text: "肌糖原储备充满(示意)。", facts: () => [['level', `${M.RS.full} mmol/kg`]] },
  active: { text: "主动恢复：血乳酸下降更快(示意)。", facts: () => [[`${M.LR.at} 分钟后`, `${f(M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`]] },
  passive: { text: "被动恢复：静止休息(示意)。", facts: () => [[`${M.LR.at} 分钟后`, `${f(M.lacAt(M.LR.at, M.LR.tauPassive), 1)} mmol/L`]] },
  mark20: { text: `恢复开始后 ${M.LR.at} 分钟。`, facts: () => [['difference', `${f(M.lacAt(M.LR.at, M.LR.tauPassive) - M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`]] },
  tub: { text: "一个冰浴。", facts: () => [['water', `${M.CWI.range[0]}–${M.CWI.range[1]} °C`], ['time', `${M.CWI.dur[0]}–${M.CWI.dur[1]} 分钟`]] },
  water: { text: "冷水：可能减轻一两天的酸痛；力量训练后定期使用可能削弱增长。", facts: () => [['here', `${M.CWI.temp} °C`]] },
  athlete: { text: "浸到腰部。", facts: () => [['time', `${M.CWI.min} min`]] },
  ripples: { text: "水面上的涟漪。", facts: () => [['moves', "随着运动员安顿下来"]] },
  thermo: { text: "水温。", facts: () => [['reading', `${M.CWI.temp} °C`]] },
  for: ov('for'), nfor: ov('nfor'), ots: ov('ots'),
};
