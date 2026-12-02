// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const grade = s => M.GRADES[M.cycle(s, 'soft', 3).k];
const SESSION_TEXT = `${M.SESSION.min} 分钟的训练，评分为 ${M.SESSION.rpe}，得到 ${M.SESSION.rpe} × ${M.SESSION.min} = ${M.SESSION_AU} 任意单位（AU）`;
const week = s => M.weekAt(M.U(s, 'acwr'));

export const PAGES = [
  {
    kicker: "第 12 章", title: "损伤", sub: "内在与外在风险因素",
    body: `
      <p class="lede">大多数运动损伤并不是运气不好。当组织承受的负荷超过它所能承受的极限时，损伤就发生了，而运动员体内和周围的许多因素，会同时改变这个平衡的两边。</p>
      <p><b>内在</b>风险因素属于运动员本人；<b>外在</b>风险因素来自外部。图中依次点亮各个因素：</p>
      ${tbl(['factor', 'type', "为什么重要"], M.RISKS.map(r => [r.name, r.kind, r.why]))}
      <p>这些因素会叠加。一名疲劳的球员（内在），在潮湿的球场上（外在），处在赛程密集的一周后期（外在），风险远高于任何单个因素所显示的。既往损伤是最强的单一预测因素，所以完整的康复才如此重要。</p>
      <p>有些因素可以改变（体能、技术、负荷、装备、场地），有些不能（年龄、性别、既往损伤）。预防工作集中在前一类，并对后一类进行筛查，让有风险的运动员得到额外关注。</p>`,
    cam: { target: [ST.risk, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'previous', look: {}, scene: 'risk',
    fig: "损伤的风险因素",
  },
  {
    kicker: "B.3.1 · IB SEHS HL", title: "急性损伤与过度使用损伤", sub: "一次大负荷，或许多次小负荷",
    body: `
      <p class="lede">每种组织都有承载能力：它在失效之前所能承受的负荷。损伤是急性还是慢性，取决于这个承载能力是如何被超过的。</p>
      <ul>
        <li><b>急性</b>损伤突然发生，由一次可以确认的事件引起：单次负荷远超承载能力（一次铲球、一次摔倒、一次时机不对的落地）。疼痛和肿胀立刻出现。扭伤、拉伤、骨折、脱位和脑震荡通常都是急性的。</li>
        <li><b>慢性（过度使用）</b>损伤逐渐形成，由反复的负荷造成，每次负荷都远在承载能力以内。如果组织在两次训练之间没有充分修复，它的承载能力就会一点点下降，直到一次普通的负荷也承受不了。没有哪一个确定的受伤瞬间；疼痛起初很轻，出现在运动中或运动后，然后逐渐加重。</li>
      </ul>
      <p>在右侧的示意图中，每天的训练使组织承受其全新承载能力的 ${M.REP.load}。每次消耗承载能力 ${M.REP.damage}，而一天的恢复只能补回 ${M.REP.repair}，每天净损失 ${f(M.REP.damage - M.REP.repair, 3)}。承载能力从 ${M.CAP0} 降到 ${M.REP.load}，需要 (${M.CAP0} − ${M.REP.load}) ÷ ${f(M.REP.damage - M.REP.repair, 3)} = ${M.N_FAIL} 次训练：到第 ${M.N_FAIL} 天，平常的训练就会造成损伤。</p>
      ${tbl(["过度使用损伤", "典型案例"], M.OVERUSE.map(o => [o.name, o.ex]))}
      <p>过度使用损伤主要源于训练失误：太多、太快、太频繁、休息太少。它们常见于耐力项目和重复性动作的项目，也常见于年轻运动员，因为他们正在生长的骨骼和肌腱附着处很脆弱。</p>`,
    cam: { target: [ST.overuse - 0.4, 3.0, 0], az: -6, el: 8, dist: 60 }, lit: 'overuse', look: {}, scene: 'overuse',
    fig: "急性损伤与过度使用损伤的对比",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "软组织损伤", sub: "扭伤、拉伤与挫伤",
    body: `
      <p class="lede">软组织（韧带、肌肉、肌腱）是最常受伤的部位。它们按失效的组织来命名。</p>
      ${tbl(['injury', 'tissue', 'example'], M.SOFT.map(x => [x.name, x.tissue, x.ex]))}
      <p>扭伤和拉伤按组织撕裂的程度分<b>级</b>。图中，随着级别升高，韧带以及肌肉—肌腱单元的胶原纤维逐渐撕裂：</p>
      ${tbl(['grade', 'damage'], M.GRADES.map(g => [g.g, g.is]))}
      <p><b>挫伤</b>就是瘀伤：直接的撞击把肌肉压向骨头，出血（血肿）在组织中扩散。大腿深部的挫伤如果过早按摩或加热，可能导致肌肉中长出骨头（骨化性肌炎），这就是早期处理要轻柔的原因之一。</p>
      <p>肌肉拉伤最常见于跨两个关节的肌肉在高速下做离心收缩时：短跑中的腘绳肌，蹬地时的小腿肌（腓肠肌）。韧带扭伤最常见于踝关节，即脚向内翻转（内翻）时。</p>`,
    cam: { target: [ST.soft - 1, 2.0, 0], az: -6, el: 10, dist: 56 }, lit: 'sprain', look: {}, scene: 'soft',
    fig: "扭伤、拉伤与挫伤",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "骨损伤：骨折", sub: "骨头如何断裂，以及为什么断裂的形态能说明受力情况",
    body: `
      <p class="lede">骨折就是骨头断了。力的方向和类型，会在断裂的形态上留下印记。</p>
      ${tbl(['fracture', "它的表现与成因"], M.FRACTURES.map(x => [x.name, x.is]))}
      <p>骨折还分为<b>闭合性</b>（单纯性），即${M.OPEN_CLOSED.closed}，和<b>开放性</b>（复杂性），即${M.OPEN_CLOSED.open}。</p>
      <p>体征：骨头上某一点疼痛、肿胀、畸形、功能丧失，有时还有摩擦感（骨擦音）。X 光可以确诊；应力性骨折可能要两三周后才显影，MRI 或骨扫描能更早发现。</p>
      <p><b>应力性骨折</b>是过度使用损伤：反复的负荷造成微小损伤的速度快于骨的重塑。它们常见于跑量突然增加的跑步者（胫骨、跖骨），而在能量供应不足时更容易发生，女性运动员还会伴有月经紊乱（骨密度低）。</p>`,
    cam: { target: [ST.bone, 3.6, 0], az: -6, el: 8, dist: 64 }, lit: 'transverse', look: {}, scene: 'bone',
    fig: "骨折的类型",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "关节损伤", sub: "前交叉韧带、半月板与脱位",
    body: `
      <p class="lede">关节由韧带、软骨和周围的肌肉共同维系。关节损伤可能让整个赛季泡汤，因为相关组织愈合缓慢，甚至无法愈合。</p>
      <p><b>前交叉韧带（ACL）。</b>在膝关节内部，ACL 从股骨后部走向胫骨前部，阻止胫骨在股骨下向前滑动（后交叉韧带 PCL 阻止它向后滑动）。图中胫骨被向前拉出，就像临床的（Lachman）试验：ACL 完好时，它移动约 ${M.KNEE.normal} mm；撕裂后则远得多（示意数值）。用关节测量仪测得两侧相差 ${M.SIDE_DIFF} mm 或更多，提示可能撕裂。</p>
      <p>大多数 ACL 撕裂是<b>非接触性</b>的，发生在：</p>
      <ul>${M.ACL_RISK.map(r => `<li>${r}</li>`).join('')}</ul>
      <p>撕裂的 ACL 不会自己愈合；想回到需要变向的运动中的运动员，通常要用肌腱移植来重建它，然后进行 9 个月或更长时间的康复。<b>半月板</b>是把负荷分散到整个膝关节的软骨垫，常在扭转时同时撕裂。</p>
      <p><b>脱位</b>：关节的骨头被迫完全脱离接触（部分脱离：半脱位）。最常见的是肩关节，在手臂伸直并外旋着摔倒时，肱骨头被向前推出浅浅的关节窝。韧带和关节囊被拉伸或撕裂，所以可能再次发生。</p>`,
    cam: { target: [ST.knee + 0.4, 4.2, 0], az: -10, el: 8, dist: 40 }, lit: 'acl', look: {}, scene: 'knee',
    fig: "膝关节中的前交叉韧带",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "脑震荡", sub: "由撞击造成的脑损伤；渐进式重返运动",
    body: `
      <p class="lede">脑震荡是头部受到撞击，或身体受到撞击而使头部猛然晃动所造成的脑损伤。大多数并不伴有意识丧失，所以很多脑震荡被漏掉。</p>
      <p>大脑漂浮在颅骨内的脑脊液中。头部受到撞击或突然停止时，颅骨先改变速度；大脑滞后，撞上颅骨靠近撞击的一侧（<b>冲击伤</b>），然后反弹撞向对侧（<b>对冲伤</b>）。头部的旋转还会剪切神经纤维。受损的是脑细胞的工作方式，通常不是普通扫描能看到的东西。</p>
      <p>体征和症状可能立刻出现，也可能在几小时内出现：</p>
      <ul>${M.SIGNS.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>规则是<b>“有疑问，就先停下”</b>：疑似脑震荡的运动员要离场，当天不得重返赛场。恢复之前再受一次撞击，后果可能严重得多。重返运动遵循渐进式的策略，每一步至少需要 ${M.STEP_H} 小时，如果症状复发就退回上一步：</p>
      ${tbl(['step', 'stage', 'activity'], M.RTS.map(r => [r.step, r.name, r.is]))}
      <p>所以，即使每一步第一次就通过，从第 1 步开始算起，最早也要 ${M.MIN_DAYS} 天后才能重返运动；儿童和青少年通常处理得更谨慎。</p>`,
    cam: { target: [ST.concussion + 1.2, 5.6, 0], az: -6, el: 8, dist: 36 }, lit: 'brain', look: {}, scene: 'concussion',
    fig: "冲击伤与对冲伤",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "预防损伤：热身及其他", sub: "为什么温热的肌肉不容易撕裂",
    body: `
      <p class="lede">预防针对的是可以改变的风险因素。热身是最常见的一种，它的部分作用是改变组织本身。</p>
      ${tbl(["热身部分", "作用"], M.WARMUP.map(w => [w.name, w.is]))}
      <p>变热的肌肉—肌腱单元更有顺应性：它能拉伸得更长，在失效前吸收更多能量。图中用示意曲线展示了实验室测试中发现的规律：每条应力—应变曲线下方的面积就是失效前吸收的能量，这里热的肌肉多吸收 ${f(100 * M.E_GAIN)}%。热身还能加快神经传导和反应速度。</p>
      <p>其他预防策略：</p>
      <ul>
        <li><b>结构化方案</b>，如 FIFA 11+（跑步、力量、增强式训练和平衡练习），坚持做可以减少团队运动中的损伤。</li>
        <li><b>力量和神经肌肉训练</b>：针对拉伤的腘绳肌离心练习（北欧挺身）；针对 ACL 损伤的落地和变向技术。</li>
        <li><b>防护装备</b>：头盔、护齿、护腿板、护具和贴扎，必须佩戴合适。</li>
        <li><b>规则和裁判</b>：禁止危险的铲球，设立脑震荡替补。</li>
        <li><b>负荷管理</b>，见下一页。</li>
      </ul>`,
    cam: { target: [ST.warm - 0.5, 4.0, 0], az: -6, el: 8, dist: 52 }, lit: 'warm', look: {}, scene: 'warm',
    fig: "冷肌肉和热肌肉被拉伸到断裂",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "负荷管理：急慢性负荷比", sub: "训练负荷突然增加如何提高损伤风险",
    body: `
      <p class="lede">训练努力而稳定的运动员受伤更少，而不是更多。麻烦来自训练负荷上升得比身体适应的速度更快。</p>
      <p>教练用<b>课次 RPE</b> 来量化内部负荷：运动员的主观用力程度评分（0–10）乘以该次训练的分钟数。例如：${SESSION_TEXT}。</p>
      <p><b>急慢性负荷比（ACWR）</b>把本周负荷（急性）与过去四周的每周平均负荷（慢性，即运动员已经准备好承受的水平）相比较：</p>
      <div class="eq">${tex(String.raw`\text{ACWR} = \frac{\text{acute load (this week)}}{\text{chronic load (4-week average)}}`)}</div>
      <p>比值约在 ${M.ZONE.lo}–${M.ZONE.hi} 之间时，风险最低（“最佳区间”）；高于约 ${M.ZONE.danger} 时，风险急剧上升。在图中假设的训练日志里，第 ${M.SPIKE_WEEK + 1} 周跳升到 ${f(M.WEEKS[M.SPIKE_WEEK])} AU：</p>
      <div class="eq">${tex(String.raw`\text{chronic} = \frac{${M.WEEKS.slice(M.SPIKE_WEEK - 3, M.SPIKE_WEEK + 1).join(' + ')}}{4} = ${f(M.SPIKE_CHRONIC)} \qquad \text{ACWR} = \frac{${M.WEEKS[M.SPIKE_WEEK]}}{${f(M.SPIKE_CHRONIC)}} = ${f(M.SPIKE_ACWR, 2)}`)}</div>
      ${tbl(['week', ...M.WEEKS.map((_, i) => i + 1)], [["负荷(AU)", ...M.WEEKS], ['ACWR', ...M.WEEKS.map((_, i) => f(M.acwrAt(i), 2))]])}
      <p>比值为 ${f(M.SPIKE_ACWR, 2)} 就让运动员进入了危险区。解决办法是逐步增加负荷（常用的经验法则是每周不超过约 10%），并保持较高的慢性负荷，这样才有保护作用。ACWR 是监测工具，不是精确的预测指标：研究者对如何计算它仍有争论。</p>`,
    cam: { target: [ST.acwr, 5.0, 0], az: -6, el: 8, dist: 50 }, lit: 'ratio', look: {}, scene: 'acwr',
    fig: "急慢性工作负荷比",
  },
  {
    kicker: "B.3.2 · IB SEHS", title: "急救：从 PRICE 到 POLICE", sub: "最初几天，以及愈合的各个阶段",
    body: `
      <p class="lede">软组织损伤后最初几分钟和几天里的处理，会限制损伤的程度，并为修复打好基础。</p>
      <p>传统方案是 <b>PRICE</b>：${M.PRICE.map(([k, n]) => `<b>${k}</b>${n.slice(1)}`).join(', ')}。它已在很大程度上被 <b>POLICE</b> 取代：${M.POLICE.map(([k, n]) => `<b>${k}</b> ${n.toLowerCase()}`).join(', ')}。</p>
      <ul>
        <li><b>保护（Protection）</b>：停止比赛，在最初一天左右保护受伤部位（拐杖、护具）。</li>
        <li><b>适度负荷（Optimal loading）</b>取代休息：早期、轻柔、无痛的活动和负荷能引导新的胶原蛋白，避免僵硬和肌肉流失。完全休息会减慢愈合。</li>
        <li><b>冰敷（Ice）</b>：隔着布，每隔约 ${M.ICE.every} 小时敷 ${M.ICE.min[0]}–${M.ICE.min[1]} 分钟，可以缓解疼痛。</li>
        <li><b>加压（Compression）</b>和<b>抬高（Elevation）</b>可以限制肿胀。</li>
      </ul>
      <p>软组织分三个相互重叠的阶段愈合，图中用对数时间轴表示：</p>
      ${tbl(['phase', 'roughly', "发生了什么"], M.PHASES.map(p => [p.name, `第 ${p.from || '0'} 天至第 ${p.to >= 365 ? "一年或更久" : `day ${p.to}`} 天`, p.is]))}
      <p>治疗跟随这些阶段：炎症期保护，修复期逐步加大负荷，重塑期加入力量、速度和专项运动的应力，使瘢痕沿应力方向排列。</p>`,
    cam: { target: [ST.healing - 1, 4.2, 0], az: -6, el: 8, dist: 56 }, lit: 'inflam', look: {}, scene: 'healing',
    fig: "愈合的各个阶段",
  },
  {
    kicker: "B.3.2 · IB SEHS", title: "康复与重返赛场", sub: "是否进入下一阶段看标准，而不是看日历",
    body: `
      <p class="lede">康复让受伤的运动员恢复全部功能，并降低损伤复发的可能。它由一系列阶段组成，只有上一阶段完成，才开始下一阶段。</p>
      ${tbl(['stage', 'aim'], M.STAGES.map((s, i) => [`${i + 1}. ${s.name}`, s.is]))}
      <p>现代康复以<b>标准为导向</b>：运动员通过达到目标（关节活动度完全、无肿胀、力量达到对侧的 10% 以内、完成专项练习）进入下一阶段，而不是过了几周就算。心理上是否准备好也很重要：害怕再次受伤会降低表现，增加风险。</p>
      <p>膝关节损伤后，常用的重返赛场测试是单腿跳测试中的<b>肢体对称指数</b>。一位假设的运动员，伤腿跳了 ${M.HOP.injured} m，健康腿跳了 ${M.HOP.healthy} m：</p>
      <div class="eq">${tex(String.raw`\text{LSI} = \frac{\text{injured}}{\text{healthy}} \times 100 = \frac{${M.HOP.injured}}{${M.HOP.healthy}} \times 100 = ${f(M.LSI, 1)}\%`)}</div>
      <p>至少 ${M.LSI_MIN}% 是通常的门槛，所以这位运动员通过了这一标准。是否重返赛场的最终决定由医疗人员、教练和运动员共同做出，同时权衡该运动的风险和赛季所处的阶段。</p>`,
    cam: { target: [ST.rehab, 4.6, 0], az: -10, el: 10, dist: 48 }, lit: 'stage0', look: {}, scene: 'rehab',
    fig: "康复的各个阶段",
  },
];

const risk = r => ({ text: `${r.name} (${r.kind}): ${r.why}.`, facts: () => [['type', r.kind], ["可以改变", ['previous', 'age'].includes(r.key) ? 'no' : "是，至少部分可以"]] });
const frac = x => ({ text: `${x.name}骨折：${x.is}。`, facts: () => [['type', x.name.toLowerCase()]] });
const phase = p => ({ text: `${p.name}: ${p.is}.`, facts: s => { const d = M.dayAt(M.U(s, 'healing')); return [['roughly', `第 ${p.from} 天至第 ${p.to} 天`], ["当前活动", `${Math.round(100 * M.activity(p, d))}%`]]; } });
const stage = (st, i) => ({ text: `第 ${i + 1} 阶段，${st.name.toLowerCase()}：${st.is}。`, facts: () => [["已通过", i === M.STAGES.length - 1 ? `单腿跳 LSI ≥ ${M.LSI_MIN}%` : "达到其标准"]] });
export const PLATES = {
  athlete: { text: "运动员：内在因素是其中的一部分。", facts: () => [['intrinsic', `${M.RISKS.filter(r => r.kind === 'intrinsic').length} shown`], ['extrinsic', `${M.RISKS.filter(r => r.kind === 'extrinsic').length} shown`]] },
  ...Object.fromEntries(M.RISKS.map(r => [r.key, risk(r)])),
  acute: { text: "急性损伤：一次负荷超过承受能力。", facts: () => [['load', `${M.SPIKE} × 承载能力`]] },
  overuse: { text: "过度使用：每次负荷都低于承载能力，但恢复不足时，承载能力会被磨低。", facts: () => [["每日负荷", `${M.REP.load} × 全新承载能力`], ["每天净损失", f(M.REP.damage - M.REP.repair, 3)], ["受伤于第几天", M.N_FAIL]] },
  sprain: { text: "扭伤：韧带纤维被拉伸或撕裂。", facts: s => [["当前等级", grade(s).g], ['means', grade(s).is]] },
  strain: { text: "拉伤：肌肉或肌腱纤维被拉伸或撕裂。", facts: s => [["当前等级", grade(s).g]] },
  contusion: { text: "挫伤：撞击压伤肌肉；出血扩散。", facts: () => [["又称", "一块瘀青；一次“死腿”"]] },
  ...Object.fromEntries(M.FRACTURES.map(x => [x.key, frac(x)])),
  femur: { text: "股骨及其髁；前方是髌骨。", facts: () => [['joint', "膝关节，一种变形的铰链"]] },
  tibia: { text: "胫骨，像 Lachman 试验那样被向前拉出。", facts: s => [['forward', `${f(M.transAt(M.U(s, 'knee')).mm, 1)} mm（示意）`]] },
  acl: { text: "ACL：从股骨后部到胫骨前部。它阻止胫骨向前滑动。", facts: s => [['now', M.transAt(M.U(s, 'knee')).torn ? 'torn' : 'intact'], ["撕裂提示", `两侧相差 ≥ ${M.SIDE_DIFF} mm`]] },
  pcl: { text: "PCL：阻止胫骨向后滑动。", facts: () => [['crosses', "前交叉韧带，交叉成一个 X"]] },
  pull: { text: "对胫骨向前的拉力。", facts: () => [['test', "拉赫曼试验"]] },
  body: { text: "颈部和肩部：对身体的撞击也可能让头部猛然晃动。", facts: () => [['rule', "有疑问，就让他们下场"]] },
  skull: { text: "颅骨先改变速度。", facts: () => [['inside', "脑脊液"]] },
  brain: { text: "大脑滞后，然后撞上颅骨：先是冲击伤，再是对冲伤。", facts: () => [['return', `${M.RTS.length} 个渐进步骤，每步 ≥ ${M.STEP_H} h`]] },
  ball: { text: "撞击。", facts: () => [["可以是", "一个球、一只手肘、地面"]] },
  cold: { text: "冷的肌肉—肌腱单元：更硬，在较短的拉伸量下就失效。", facts: () => [["在……时失效", `拉伸 ${f(100 * M.CURVES.cold.fail)}%`], ["吸收的能量", `${f(M.E_COLD, 2)} (illustrative)`]] },
  warm: { text: "热的肌肉—肌腱单元：能拉伸得更长，在失效前吸收更多能量。", facts: () => [["在……时失效", `拉伸 ${f(100 * M.CURVES.warm.fail)}%`], ["吸收的能量", `${f(M.E_WARM, 2)} (illustrative)`]] },
  weekly: { text: "每周负荷：各次训练的 RPE × 分钟数之和（假设的日志）。", facts: s => [['week', week(s) + 1], ['load', `${M.WEEKS[week(s)]} AU`]] },
  chronic: { text: "慢性负荷：四周滚动平均值。", facts: s => [['now', `${f(M.chronicAt(week(s)))} AU`]] },
  zone: { text: "最佳点与危险线。", facts: () => [["最佳点", `${M.ZONE.lo}–${M.ZONE.hi}`], ["高于此为危险", M.ZONE.danger]] },
  ratio: { text: "急慢性工作负荷比。", facts: s => [['week', week(s) + 1], ['ACWR', f(M.acwrAt(week(s)), 2)], ['zone', M.zoneOf(M.acwrAt(week(s)))]] },
  ...Object.fromEntries(M.PHASES.map(p => [p.key, phase(p)])),
  today: { text: "受伤后的时间，对数坐标。", facts: s => [['day', f(M.dayAt(M.U(s, 'healing')), 1)]] },
  police: { text: "POLICE：保护、适度负荷、冰敷、加压、抬高。", facts: () => [['replaced', "PRICE(Rest 变为 Optimal loading)"]] },
  ...Object.fromEntries(M.STAGES.map((st, i) => [`stage${i}`, stage(st, i)])),
  criteria: { text: "标准：运动员能做到下一阶段所需的事，就进入下一阶段。", facts: () => [['example', `单腿跳 LSI ≥ ${M.LSI_MIN}%`]] },
  rehabber: { text: "运动员，逐阶段攀升。", facts: s => [['stage', `${M.stageAt(M.U(s, 'rehab')) + 1} of ${M.STAGES.length}`]] },
};
