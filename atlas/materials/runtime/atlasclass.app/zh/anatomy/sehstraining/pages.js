// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const kv = p => Math.round(M.karvonen(p));
const zt = s => M.ZRUN * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'zones'));
const pw = s => M.WEEKS * 0.999 * M.U(s, 'period');
const comp = k => M.COMPONENTS.find(c => c.key === k);

export const PAGES = [
  {
    kicker: "第 6 章", title: "训练", sub: "体适能的组成要素，以及训练如何提高它们",
    body: `
      <p class="lede">体适能不是单一的东西。马拉松运动员、体操运动员和守门员都很健康，只是方式各不相同。训练从指明哪些要素对这项运动和这个人重要开始。</p>
      ${tbl(['component', "它是什么", "一项常见的测试"], M.COMPONENTS.map(c => [`${c.name}${c.kind === 'skill' ? ' (skill)' : ''}`, c.is, c.test]))}
      <p><b>健康相关</b>的要素（前五项，图中蓝色）影响身体运转得多好以及患病的风险。<b>技能相关</b>的要素（标有“技能”）影响一个人在运动中完成动作的好坏；它们更依赖神经系统，并且部分来自遗传。</p>
      <p><b>体适能档案</b>为运动员的每个要素打分；把它与这项运动的要求相比较，就能看出该练什么。图中给出一位假设的足球中场球员：心肺耐力很高（${comp('cardio').score}/10），因为一场比赛要跑 10 km 或更多；柔韧性较低（${comp('flex').score}/10）。</p>
      <p>接下来几页讲怎样制订训练计划：使训练有效的<b>原则</b>、<b>FITT</b> 变量、<b>方法</b>，以及一个赛季的<b>周期化</b>。</p>`,
    cam: { target: [ST.components, 4.2, 0], az: -8, el: 12, dist: 58 }, lit: 'cardio', look: {}, scene: 'components',
    fig: "一份体能概况",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "训练的原则", sub: "超负荷、渐进、专项性、恢复、多样性、可逆性",
    body: `
      <p class="lede">身体会适应对它提出的要求，但只适应对它提出的要求，而且只有在有时间恢复的情况下才会适应。</p>
      ${tbl(['principle', 'meaning'], M.PRINCIPLES.map(p => [p.name, p.is]))}
      <p>图中显示的是一个示意的反应。每次训练（蓝色）立刻造成<b>疲劳</b>，所以表现下降。在<b>恢复</b>期间，身体修复并过度重建：表现反弹到高于起点的水平（<b>超量恢复</b>）。下一次训练稍微更难一点（<b>渐进超负荷</b>），落在这个更高的水平上，体适能一次训练接一次训练地提高。</p>
      <ul>
        <li>超负荷太小，就没有什么可适应的。太大，或恢复太少，疲劳就会累积：这是通向过度训练的路。</li>
        <li><b>专项性</b>：短跑运动员的训练练的是 ATP–CP 系统和快肌纤维；长跑运动员的练的是有氧系统。游泳运动员的 VO₂max 在游泳中测试时提高得最多。</li>
        <li><b>可逆性</b>：第 ${M.STOP} 天停止训练时，收获就会消退。有氧适应在几周内就会丧失；力量消退得较慢。</li>
        <li><b>多样性</b>使训练保持趣味，并把压力分散到不同的组织，减少过度使用损伤。</li>
      </ul>`,
    cam: { target: [ST.overload, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'perf', look: {}, scene: 'overload',
    fig: "超负荷、恢复与可逆性",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "FITT", sub: "频率、强度、时间和类型",
    body: `
      <p class="lede">超负荷通过四个变量来实施，记为 FITT。</p>
      <ul>
        <li><b>频率（Frequency）</b>：多频繁，以每周训练的次数计。</li>
        <li><b>强度（Intensity）</b>：多费力，以最大心率或心率储备的百分比、1RM 的百分比、速度或主观用力程度评分来表示。</li>
        <li><b>时间（Time）</b>：每次训练多长（或总训练量）。</li>
        <li><b>类型（Type）</b>：什么种类的活动，根据专项性来选择。</li>
      </ul>
      <p>图中显示一位假设的初学者的计划，以及同一个人八周之后的计划：</p>
      ${tbl(['', M.PLAN_A.name, M.PLAN_B.name], [['frequency', `每周 ${M.sessions(M.PLAN_A)}`, `每周 ${M.sessions(M.PLAN_B)}`], ['intensity', `${M.PLAN_A.hr[0]}–${M.PLAN_A.hr[1]}% HRmax`, `${M.PLAN_B.hr[0]}–${M.PLAN_B.hr[1]}% HRmax`], ['time', `${M.PLAN_A.min} min`, `${M.PLAN_B.min} min`], ['type', M.PLAN_A.type, M.PLAN_B.type], ["每周分钟数", M.weekMin(M.PLAN_A), M.weekMin(M.PLAN_B)]])}
      <p>四个变量都提高了，但是是逐渐提高的：每周的训练量在八周内从 ${M.weekMin(M.PLAN_A)} 分钟增加到 ${M.weekMin(M.PLAN_B)} 分钟。每次只提高一个变量，每周的增幅保持适度，既施加了超负荷，又留出了恢复的时间。</p>
      <p>训练课也分散在一周之中，使高强度的日子之后是较轻松的日子。</p>`,
    cam: { target: [ST.fitt, 3.6, 0], az: -10, el: 14, dist: 52 }, lit: 'plan', look: {}, scene: 'fitt',
    fig: "一份逐步递增的每周计划",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "心率区间", sub: "用卡沃宁法设定强度",
    body: `
      <p class="lede">心率与摄氧量同步上升，所以用它来设定和监测有氧强度很方便。</p>
      <p>最大心率通常估算为 220 − 年龄（个体与它的差异可达 10 bpm 或更多）。<b>卡沃宁法</b>还用到静息心率，并以<b>心率储备</b>（HRR）为基础，即静息与最大心率之间的范围：</p>
      <div class="eq">${tex(String.raw`\text{target HR} = \text{HR}_\text{rest} + p \times (\text{HR}_\text{max} - \text{HR}_\text{rest})`)}</div>
      <p>对一位假设的 ${M.AGE} 岁、静息心率 ${M.HR_REST} bpm 的人，以 HRR 的 ${100 * M.TARGET[0]}–${100 * M.TARGET[1]}% 训练：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{HR}_\text{max} &= 220 - ${M.AGE} = ${M.HR_MAX}\ \text{bpm} \qquad \text{HRR} = ${M.HR_MAX} - ${M.HR_REST} = ${M.HRR}\ \text{bpm}\\ ${100 * M.TARGET[0]}\% &: ${M.HR_REST} + ${M.TARGET[0]} \times ${M.HRR} = ${f(M.karvonen(M.TARGET[0]), 1)} \approx ${kv(M.TARGET[0])}\ \text{bpm}\\ ${100 * M.TARGET[1]}\% &: ${M.HR_REST} + ${M.TARGET[1]} \times ${M.HRR} = ${f(M.karvonen(M.TARGET[1]), 1)} \approx ${kv(M.TARGET[1])}\ \text{bpm}\end{aligned}`)}</div>
      <p>较简单的<b>最大心率百分比法</b>，对同样的百分比会给出 ${Math.round(M.pctMax(M.TARGET[0]))}–${Math.round(M.pctMax(M.TARGET[1]))} bpm：更低，因为它忽略了静息心率。静息心率较低的更健康的人，用卡沃宁法得到的区间不同，这正是它的优点。</p>
      ${tbl(["区间(% HRR)", "这里的 bpm", "训练效果"], M.ZONES.map(z => [`${100 * z.p[0]}–${100 * z.p[1]}%`, `${kv(z.p[0])}–${kv(z.p[1])}`, z.name]))}
      <p>这种五区方案是一种常见的约定；教练划分区间的方式有好几种。心率受炎热、脱水、咖啡因、压力和某些药物的影响，所以常常用主观用力程度评分（RPE）来核对。</p>`,
    cam: { target: [ST.zones, 3.6, 0], az: -6, el: 6, dist: 50 }, lit: 'target', look: {}, scene: 'zones',
    fig: "心率区间",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "训练方法：持续训练、间歇训练、法特莱克训练", sub: "强度在一次训练中如何安排",
    body: `
      <p class="lede">同样的总工作量，可以有很不一样的安排方式，而这种安排决定了什么得到提高。</p>
      ${tbl(['method', "它是什么"], M.METHODS.map(m => [m.name, m.is]))}
      <ul>
        <li><b>持续</b>训练（稳定的 30 分钟跑、长距离骑行）主要发展有氧系统和肌肉耐力。它简单，适合初学者，但可能单调，也不贴合走走停停的运动项目。</li>
        <li><b>间歇</b>训练交替安排练习和计划好的休息。因为休息让身体得以恢复，处于高强度的总时间，比连续练习所能维持的更长。练习与休息之比以及每一段的长度，针对的是不同的能量系统：短时间、最大强度的练习段加长时间休息（约 1:5 或更多）针对 ATP–CP 系统；30 s 到 2 min 的练习段，休息约 1:2，针对无氧糖酵解；较长的练习段加短休息（1:1 或更少）针对有氧系统。</li>
        <li><b>法特莱克</b>（瑞典语，意为“速度游戏”）自由地混合各种速度，常在变化的地形上进行。它同时训练有氧和无氧系统，适合球类运动员，但强度难以控制和记录。</li>
      </ul>
      <p>图中，蓝点针对每种方法走完一次 ${M.MRUN} 分钟的训练；亮起的那个，对应上面的说明。</p>`,
    cam: { target: [ST.methods, 4.2, 0], az: -6, el: 6, dist: 42 }, lit: 'interval', look: {}, scene: 'methods',
    fig: "安排一次训练课的三种方式",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "循环训练、抗阻训练和增强式训练", sub: "站点、组数和次数，以及拉长—缩短",
    body: `
      <p class="lede">有些方法是由练习如何组织来定义的，而不是由强度随时间的变化来定义。</p>
      <p><b>循环训练</b>是一系列站点，每个站点是不同的练习，一个接一个地做，休息很少。图中假设的循环有 ${M.STATIONS.length} 个站点，每站练习 ${M.WORK_S} s，换站 ${M.REST_S} s，重复 ${M.LAPS} 圈：${M.STATIONS.length} × ${M.LAPS} × (${M.WORK_S} + ${M.REST_S}) s = ${M.CIRCUIT_MIN} 分钟。交替锻炼不同的身体部位，让一组肌肉恢复的同时另一组在工作；它发展肌肉耐力和有氧体能，适合集体练习。</p>
      <p><b>抗阻训练</b>使用重物、弹力带或自身体重。负荷按<b>一次最大重复量（1RM）</b>的百分比来设定，目标决定次数和休息：</p>
      ${tbl(['goal', 'reps', 'load', 'sets', 'rest'], M.RESIST.map(r => [r.goal, r.reps, r.load, r.sets, r.rest]))}
      <p>对一个假设的深蹲 1RM 为 ${M.ONE_RM} kg 的人，力量训练取 ${M.LOAD_PCT}%，用的重量是 ${M.ONE_RM} × ${M.LOAD_PCT / 100} = ${M.LOAD_KG} kg。</p>
      <p><b>增强式训练</b>（跨步跳、单脚跳、跳深）利用<b>拉长—缩短周期</b>：肌肉在负荷下被快速拉长（离心阶段），然后立刻缩短（向心），由于肌腱中储存的弹性能和牵张反射，收缩得更有力。关键是让触地时间保持很短。它发展跳跃和冲刺的爆发力，但冲击很大，所以需要有力量的基础和谨慎的递进。</p>`,
    cam: { target: [ST.circuit, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'athlete', look: {}, scene: 'circuit',
    fig: "循环训练",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "周期化", sub: "大周期、中周期和小周期",
    body: `
      <p class="lede">运动员不可能全年都高强度训练，并在每场比赛中都达到巅峰。<b>周期化</b>把训练年划分成若干阶段，每个阶段有自己的目标，使体适能在关键时刻达到顶峰。</p>
      <ul>
        <li><b>大周期</b>是整个计划，通常是一个赛季或一年（奥运周期是四年）。</li>
        <li><b>中周期</b>是由几周组成、只有一个重点的阶段，如有氧基础或速度。</li>
        <li><b>小周期</b>通常是一周的训练。</li>
      </ul>
      ${tbl(['phase', "周数(图中)", 'aim'], M.PHASES.map(p => [p.name, `${p.from}–${p.to}`, p.does]))}
      <p>图中显示的是经典的示意模式：<b>训练量</b>（蓝色）早期高，然后下降；<b>强度</b>（红色）早期低，然后上升。在主要比赛（第 ${M.PEAK_WEEK} 周）之前，运动员要<b>减量</b>：训练量在一到三周内急剧下降，强度保持不变，使疲劳消除，训练的成果得以显现。</p>
      <p>赛季很长的团体项目不可能只达到一次巅峰；它们会制订更短的周期，并在比赛阶段进行维持性训练。周期化还安排了恢复周，以防止过度训练。</p>`,
    cam: { target: [ST.period, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'intensity', look: {}, scene: 'period',
    fig: "一个周期化的赛季",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "热身与整理活动", sub: "为训练课做准备，以及训练后的恢复",
    body: `
      <p class="lede">一次训练从使身体逐渐进入即将进行的工作开始，到使它逐渐回落结束。</p>
      <p><b>热身</b>通常从提高心率的活动（轻松慢跑）开始，经过灵活性练习和动态拉伸，再到强度逐渐上升的专项练习。它的效果：</p>
      <ul>
        <li>肌肉温度升高：酶的活性和神经传导加快，肌肉和肌腱更有弹性，血红蛋白更容易释放氧；</li>
        <li>心率升高，流向工作肌肉的血流增加，所以有氧系统已经在运转，氧亏更小；</li>
        <li>预演技能，做好心理准备（唤醒、专注）。</li>
      </ul>
      <p>在大多数研究中，热身能提高表现；它预防损伤的证据属于中等，对结构化方案（如团体项目中的神经肌肉热身）最有力。在爆发性项目之前不久做长时间的静态拉伸，可能会略微降低爆发力，所以通常更推荐动态拉伸。</p>
      <p><b>整理活动</b>（轻松的活动，再加拉伸）使心率逐渐降低，并让肌肉泵继续把血液送回心脏，防止血液淤积在腿部和出现头晕。积极性恢复比静止休息更能快速清除血乳酸。但没有证据表明它能预防延迟性肌肉酸痛。</p>`,
    cam: { target: [ST.warm, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'wu', look: {}, scene: 'warm',
    fig: "一次训练课，从头到尾",
  },
  {
    kicker: "A.3.2 · IB SEHS", title: "保持活跃：多少才够", sub: "世界卫生组织指南",
    body: `
      <p class="lede">身体活动是任何消耗能量的运动，从步行上学到一场比赛。世界卫生组织（2020）对成年人的建议是：</p>
      <ul>
        <li>每周 <b>${M.WHO.adults.moderate[0]}–${M.WHO.adults.moderate[1]} 分钟</b>的中等强度有氧活动，或 <b>${M.WHO.adults.vigorous[0]}–${M.WHO.adults.vigorous[1]} 分钟</b>的高强度活动，或两者混合；</li>
        <li>每周至少 <b>${M.WHO.adults.strength} 天</b>进行增强肌肉的活动；</li>
        <li>减少久坐时间：任何活动都比不动好，越多越有益。</li>
      </ul>
      <p>对儿童和青少年（5–17 岁），平均每天 <b>${M.WHO.youth.daily} 分钟</b>的中等到高强度活动，每周至少 ${M.WHO.youth.vigorousDays} 天进行高强度活动以及增强肌肉和骨骼的活动。</p>
      <p>图中累加了假设的一周：${M.ACTIVE.filter(m => m).length} 天，每天 ${M.ACTIVE.find(m => m)} 分钟的快走或骑车，共 ${M.ACTIVE_TOT} 分钟，是成年人范围的下限。一分钟高强度活动大致相当于两分钟中等强度活动，所以 ${M.WHO.adults.vigorous[0]} 分钟的高强度活动效果相同。</p>
      <p><b>中等强度</b>的活动使呼吸和心率明显加快（能说话但不能唱歌；能量消耗约为静息时的 3 到 6 倍）。<b>高强度</b>的活动使人很难成句地说话（约为静息时的 6 倍或更多）。</p>
      <p>全世界大多数青少年和超过四分之一的成年人没有达到这些指南的要求，所以缺乏身体活动被视为重大的公共卫生问题。</p>`,
    cam: { target: [ST.benefits, 3.6, 0], az: -6, el: 8, dist: 44 }, lit: 'total', look: {}, scene: 'benefits',
    fig: "朝着指南目标努力的一周",
  },
  {
    kicker: "A.3.2 · IB SEHS", title: "保持活跃的益处", sub: "心血管、代谢和心理健康",
    body: `
      <p class="lede">规律的活动几乎改变身体的每个系统，并降低主要慢性病的风险。</p>
      <p><b>心血管。</b>耐力训练使左心室增大，血容量增加，所以每次心跳射出更多血液。静息时身体需要的心输出量大致相同，所以心跳变慢（<b>静息心动过缓</b>）。以假设的数值为例：</p>
      <div class="eq">${tex(String.raw`Q = \text{HR} \times \text{SV}: \quad ${M.HEARTS[0].hr} \times ${M.HEARTS[0].sv}\ \text{mL} = ${f(M.Q(M.HEARTS[0]), 2)}\ \text{L/min} \qquad ${M.HEARTS[1].hr} \times ${M.HEARTS[1].sv}\ \text{mL} = ${f(M.Q(M.HEARTS[1]), 2)}\ \text{L/min}`)}</div>
      <p>活动还能降低静息血压，提高 HDL 胆固醇，改善血管壁的功能，从而降低冠心病和中风的风险。</p>
      <p><b>代谢。</b>工作的肌肉会摄取葡萄糖，训练提高胰岛素敏感性，降低 2 型糖尿病的风险。活动有助于控制体脂（能量平衡）并增强骨骼，降低骨质疏松的风险；它还能降低某些癌症（结肠癌、乳腺癌）的风险。</p>
      <p><b>心理。</b>规律的活动能减轻抑郁和焦虑的症状，改善情绪、睡眠和自尊，并支持认知功能，包括在老年时。团体运动还增加了社交接触。</p>
      <p>这些益处呈剂量—反应关系：最大的收益来自从不活动变为稍微活动一点。</p>`,
    cam: { target: [ST.heart, 3.4, 0], az: -6, el: 8, dist: 48 }, lit: 'trained', look: {}, scene: 'heart',
    fig: "更少、更有力的心跳",
  },
  {
    kicker: "A.3.2 · IB SEHS HL", title: "为特定人群开运动处方", sub: "儿童、老年人和患有慢性病的人",
    body: `
      <p class="lede">运动处方是把 FITT 应用于一个具体的人。原则不变；起点、风险和目标不同。</p>
      ${tbl(['group', 'emphasis'], M.GROUPS.map(g => [g.name, g.rx]))}
      <ul>
        <li><b>筛查</b>是第一步：像 PAR-Q+ 这样的问卷，可以找出开始之前需要医疗建议的人。</li>
        <li><b>儿童和青少年</b>：游戏和多样化的运动；在良好的监督和正确的技术下，抗阻训练是安全的。他们调节体温的能力不如成年人，所以在炎热天气里需要休息和补水。</li>
        <li><b>老年人</b>：力量和平衡练习，以减缓肌肉（肌少症）和骨骼的流失并预防跌倒；负重活动；更长的热身。</li>
        <li><b>怀孕</b>：对没有并发症的女性，建议每周至少 ${M.WHO.adults.moderate[0]} 分钟的中等强度活动；避免接触性运动，孕晚期避免长时间平躺仰卧。</li>
        <li><b>慢性病</b>（2 型糖尿病、高血压、心脏病、肥胖）：从低强度开始，缓慢递进；对糖尿病，在训练前后检查血糖；对高血压，举重时避免憋气。</li>
      </ul>
      <p>当心率不可靠时（服用 β 受体阻滞剂类药物、怀孕、年龄较大），强度由 <b>Borg RPE 量表</b>（${M.BORG[0]}–${M.BORG[1]}）或<b>谈话测试</b>来设定。处方会随着此人的适应而回顾和递进。</p>`,
    cam: { target: [ST.groups, 4.4, 0], az: -8, el: 8, dist: 54 }, lit: 'older', look: {}, scene: 'groups',
    fig: "三种运动处方",
  },
];

const cp = k => { const c = comp(k); return { text: `${c.name}（与${c.kind}相关）：${c.is}。`, facts: () => [['test', c.test], ["概况得分", `${c.score}/10 (hypothetical)`]] }; };
const meth = k => { const m = M.METHODS.find(x => x.key === k); return { text: `${m.name}训练：${m.is}。`, facts: s => { const t = M.MRUN * M.frac(M.clk(s, 'methods') / M.RUN.methods); return [['minute', f(t, 1)], ['intensity', `最大值的 ${Math.round(m.f(t))}%`]]; } }; };
const phase = k => { const p = M.SESSION.find(x => x.key === k); return { text: `${p.name}：训练的第 ${p.from}–${p.to} 分钟（示意）。`, facts: () => [["结束时的心率", `${Math.round(M.sessHr(p.to - 0.01))} bpm`]] }; };
const heart = k => { const h = M.HEARTS.find(x => x.key === k); return { text: `静息时${h.name}的心脏（假设的数值）。`, facts: () => [["心率", `${h.hr} bpm`], ["每搏输出量", `${h.sv} mL`], ["心输出量", `${f(M.Q(h), 2)} L/min`]] }; };
const grp = k => { const g = M.GROUPS.find(x => x.key === k); return { text: `${g.name}: ${g.rx}.`, facts: () => [['first', "筛查(PAR-Q+)"]] }; };
export const PLATES = {
  ...Object.fromEntries(M.COMPONENTS.map(c => [c.key, cp(c.key)])),
  sessions: { text: "训练课，每次都比上一次稍难：渐进超负荷。", facts: () => [['sessions', `${M.SESSIONS.length}，每 2 天一次`], ["最后的负荷", `第一次的 ${f(M.SESSIONS[M.SESSIONS.length - 1].w, 2)} 倍`]] },
  baseline: { text: "训练开始前的表现。", facts: () => [['level', '1.00']] },
  perf: { text: "表现：获得的体适能减去疲劳（示意模型）。每次训练后下降，然后超量恢复。", facts: s => { const t = M.DAYS * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'overload')); return [['day', f(t, 1)], ['performance', f(M.perfAt(t), 2)]]; } },
  week: { text: "一个小周期：一周的训练课。", facts: () => [['days', '7']] },
  plan: { text: "各次训练，高度表示时间。强度升到 70–80% HRmax 时，它们变成红色。", facts: () => [['before', `${M.sessions(M.PLAN_A)} × ${M.PLAN_A.min} min`], ['after', `${M.sessions(M.PLAN_B)} × ${M.PLAN_B.min} min`]] },
  zonesband: { text: "五个区间，每个宽度为心率储备的 10%。", facts: () => [['HRmax', `${M.HR_MAX} bpm`], ['HRR', `${M.HRR} bpm`]] },
  target: { text: `目标区间，心率储备的 ${100 * M.TARGET[0]}–${100 * M.TARGET[1]}%。`, facts: () => [['lower', `${kv(M.TARGET[0])} bpm`], ['upper', `${kv(M.TARGET[1])} bpm`]] },
  hr: { text: "稳定跑步时的心率（示意）：最初几分钟上升，然后保持在区间内。", facts: s => [['minute', f(zt(s), 1)], ["心率", `${Math.round(M.hrAt(zt(s)))} bpm`]] },
  continuous: meth('continuous'), interval: meth('interval'), fartlek: meth('fartlek'),
  floor: { text: "由站点组成的循环，每站是不同的练习，交替锻炼不同的身体部位。", facts: () => [["总时间", `${M.CIRCUIT_MIN} min`]] },
  ...Object.fromEntries(M.STATIONS.map((n, i) => [`st${i}`, { text: `第 ${i + 1} 站：${n.toLowerCase()}。`, facts: () => [['work', `${M.WORK_S} s`], ['then', `${M.REST_S} s 换站`]] }])),
  athlete: { text: "运动员在每个站点练习，然后直接去下一站。", facts: s => [["当前站点", M.STATIONS[M.cycle(s, 'circuit', M.STATIONS.length).k]]] },
  phases: { text: "一个大周期的各个阶段（示意的赛季）。", facts: s => [['week', `${Math.floor(pw(s)) + 1}`], ['phase', M.phaseAt(pw(s)).name]] },
  volume: { text: "训练量：训练的多少。准备期高，减量期降低。", facts: s => [['now', f(M.volAt(pw(s)), 2)]] },
  intensity: { text: "强度：多费力。向比赛阶段逐渐上升。", facts: s => [['now', f(M.intAt(pw(s)), 2)]] },
  thisweek: { text: "一周：一个小周期。", facts: s => [['week', `${Math.floor(pw(s)) + 1}`], ['aim', M.phaseAt(pw(s)).does]] },
  wu: phase('wu'), main: phase('main'), cd: phase('cd'),
  sesshr: { text: "一次训练中的心率（示意）。", facts: () => [['peak', `${Math.round(Math.max(...Array.from({ length: 600 }, (_, i) => M.sessHr(i / 10))))} bpm`]] },
  daily: { text: "每天中等强度活动的分钟数（假设）。", facts: () => M.WEEK.map((d, i) => [`day ${i + 1}`, `${M.ACTIVE[i]} min`]) },
  total: { text: "本周的累计总数。", facts: () => [['week', `${M.ACTIVE_TOT} min`]] },
  guide: { text: `世界卫生组织（2020）：成年人每周 ${M.WHO.adults.moderate[0]}–${M.WHO.adults.moderate[1]} min 的中等强度，或 ${M.WHO.adults.vigorous[0]}–${M.WHO.adults.vigorous[1]} min 的高强度活动。`, facts: () => [['plus', `每周 ${M.WHO.adults.strength} 天以上的力量练习`]] },
  untrained: heart('untrained'), trained: heart('trained'),
  youth: grp('youth'), older: grp('older'), chronic: grp('chronic'),
};
