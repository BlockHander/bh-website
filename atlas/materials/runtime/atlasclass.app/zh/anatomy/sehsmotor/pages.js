// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const hickN = s => Math.round(M.hickN(M.U(s, 'hick')));
const sessions = s => M.SESSIONS * 0.999 * M.smooth(0.04, 0.88, M.U(s, 'stages'));

export const PAGES = [
  {
    kicker: "第 13 章", title: "运动学习", sub: "技能与能力",
    body: `
      <p class="lede">运动学习是指由练习和经验带来的、执行某项技能的能力的相对持久的变化。首先要把技能与它所依托的能力区分开来。</p>
      <ul>
        <li><b>能力</b>是天生的、相当稳定的特质，是表现的基础：协调性、平衡、反应时间、爆发力、柔韧性、手部灵巧性。能力在青春期前后基本定型。</li>
        <li><b>技能</b>是学来的：带着目标做出的动作，力求效率最高、用时和耗能最少。熟练的表现稳定、流畅、受控并且能适应变化。</li>
      </ul>
      <p>每项技能都依赖若干种能力。图中每项技能依次点亮它所需要的能力：</p>
      ${tbl(['skill', "它所依靠的能力"], M.SKILLS.map(s => [s.name, s.uses.map(k => M.ABILITIES[k].toLowerCase()).join(', ')]))}
      <p>两个人做同样的练习，可能达到不同的水平，因为他们的能力不同；而能力很强的人也仍然需要学习技能。天赋选材项目通过测试年轻运动员的能力，来推测哪些运动项目适合他们。</p>
      <p>技能可以是<b>运动</b>技能（动作）、<b>知觉</b>技能（判断场上形势）、<b>认知</b>技能（决定战术），或者在体育中最常见的<b>知觉—运动</b>技能：三者同时具备。</p>`,
    cam: { target: [ST.ability - 1, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'skill0', look: {}, scene: 'ability',
    fig: "能力是技能的基础",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "技能的分类", sub: "四个连续体",
    body: `
      <p class="lede">技能是按连续谱来分类的，即两个极端之间的一条线，而不是装进一个个盒子，因为大多数技能介于两者之间。技能处在哪个位置，会告诉教练该怎样教它。</p>
      ${tbl(['continuum', "从……到……", "它测量什么"], M.CONTINUA.map(c => [c.name, `${c.ends[0]}${c.mid ? ` – ${c.mid}` : ''} – ${c.ends[1]}`, c.is]))}
      <ul>
        <li><b>开放—封闭</b>：开放技能在变化的环境中完成，必须随机应变（比赛中的传球）；封闭技能在稳定的环境中完成，每次都一样（罚球）。</li>
        <li><b>离散—连续系列—连续</b>：离散技能有明确的开始和结束（一脚射门）；连续系列技能是由几个离散动作串成的一串（三级跳远、一套体操动作）；连续技能没有明确的开始和结束（跑步、游泳）。</li>
        <li><b>粗大—精细</b>：大肌群动作（冲刺）或小而精确的动作（投飞镖）。</li>
        <li><b>外部节奏—自定节奏</b>：由环境决定时机（接发球）或由运动员自己决定（发球）。</li>
      </ul>
      <p>图中依次把六项技能放在这四条连续谱上。开放的、外部节奏的技能适合变式练习和决策练习；封闭的、自定节奏的技能适合反复练习固定的技术。</p>`,
    cam: { target: [ST.classify, 5.0, 0], az: -6, el: 8, dist: 56 }, lit: 'marker', look: {}, scene: 'classify',
    fig: "四个连续体上的技能",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "信息加工模型", sub: "输入、决策、输出、反馈",
    body: `
      <p class="lede">信息加工模型把运动员看成一台计算机：信息输入，经过加工，再输出一个动作。这个模型解释了决策为什么需要时间，以及错误是怎样产生的。</p>
      ${tbl(['stage', "发生了什么"], M.IPM.map(x => [x.name, x.is]))}
      <p><b>显示</b>是运动员可能感知到的一切。<b>知觉</b>包括三个步骤：检测、与记忆中的过往经验比较、识别（DCR）。<b>选择性注意</b>过滤掉无关的信息，使短时记忆有限的容量不至于超载。</p>
      <p>在<b>决策</b>中，运动员选定一个反应，并从长时记忆中调出它的<b>运动程序</b>，即一套储存起来的动作指令。<b>输出</b>把程序发送给肌肉。<b>反馈</b>再把动作的信息送回，用来修正下一次尝试。</p>
      <p>这个模型是一种简化：它把加工看成一系列分开的阶段，而高水平的运动员会预判、让各阶段重叠，并在刺激出现之前就做出一些决定。</p>`,
    cam: { target: [ST.ipm, 5.6, 0], az: -6, el: 8, dist: 62 }, lit: 'decision', look: {}, scene: 'ipm',
    fig: "信息加工",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "反应时与希克定律", sub: "简单反应时与选择反应时",
    body: `
      <p class="lede">反应时间是从刺激开始到反应开始的时间。它是可以测量的决策阶段。</p>
      <ul>
        <li><b>简单反应时</b>：一个刺激，一个反应（短跑运动员听到发令枪）。</li>
        <li><b>选择反应时</b>：有几种可能的刺激，每种对应各自的反应（守门员面对点球）。</li>
        <li><b>响应时间</b> = 反应时间 + 动作时间。反应时间为 ${f(M.rt(1), 2)} s、动作时间为 ${M.MOVE} s 时，响应时间为 ${f(M.rt(1) + M.MOVE, 2)} s。</li>
      </ul>
      <p><b>希克定律</b>：选择反应时随选择数 <i>N</i> 的对数增加，因为每增加一倍，就多出一“比特”要加工的信息：</p>
      <div class="eq">${tex(String.raw`\text{RT} = a + b \log_2 N \qquad (a = ${M.HICK.a}\ \text{s},\ b = ${M.HICK.b}\ \text{s per bit, hypothetical})`)}</div>
      ${tbl(["选项数 N", "log₂N(比特)", "反应时(s)"], M.NS.map(n => [n, Math.log2(n), f(M.rt(n), 2)]))}
      <p>相对于 <i>N</i> 作图，曲线趋于平缓；相对于 log₂<i>N</i> 作图，则是一条直线。选项很多的球员会掩饰接下来要用哪一个，所以对手的反应更慢。一个简单的场地测试是<b>尺子下落测试</b>：尺子在被接住前下落了 ${f(100 * M.RULER.d)} cm，用时为 √(2 × ${M.RULER.d} / ${M.RULER.g}) = ${f(M.RULER_T, 3)} s。</p>
      <p>第二个刺激紧跟在第一个之后出现（一次变向、一个假动作），要等第一个加工完才会被加工：这就是<b>心理不应期</b>，是假动作能奏效的基础。</p>`,
    cam: { target: [ST.hick, 4.0, 0], az: -6, el: 8, dist: 58 }, lit: 'hick', look: {}, scene: 'hick',
    fig: "希克定律",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "内存", sub: "感觉记忆、短时记忆和长时记忆",
    body: `
      <p class="lede">记忆是对显示信息进行解释的地方，也是储存运动程序的地方。多重存储模型把它分成三个存储区，由注意和复述相连。</p>
      ${tbl(['store', 'capacity', 'duration'], M.STORES.map(x => [x.name, x.holds, x.lasts]))}
      <ul>
        <li><b>感觉记忆</b>短暂地保存感官接收到的一切；其中大部分几乎立刻就消退了。</li>
        <li><b>选择性注意</b>把少数相关的信息传给<b>短时记忆</b>，即做决策的“工作记忆”。它大约能保持 ${M.STM_ITEMS} ± 2 项信息，持续约 20–30 秒；<b>组块化</b>（把几项合成一项，像一套战术配合）可以扩大这个容量。</li>
        <li><b>复述</b>（练习）把信息转入<b>长时记忆</b>，那里保存着学会的运动程序和过往经验。学得好的技能很难忘记：多年以后你仍然会骑自行车。</li>
      </ul>
      <p>图中，大多数信息在感觉记忆中消退；少数通过注意过滤器，有些被复述后又丢失，还有少数进入长时记忆，需要时再从中提取（蓝色）。教练可以通过这些做法帮助存储：指令简短、把新技能与已知技能联系起来、让练习有意义、奖励成功。</p>`,
    cam: { target: [ST.memory, 5.0, 0], az: -6, el: 8, dist: 58 }, lit: 'stm', look: {}, scene: 'memory',
    fig: "三种记忆储存",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "学习的阶段", sub: "认知阶段、联系阶段、自动化阶段",
    body: `
      <p class="lede">菲茨和波斯纳描述了学习者要经历的三个阶段。它们是连续谱上的各个时期，而不是界线分明的步骤。</p>
      ${tbl(['stage', "它是什么样子"], M.STAGES.map(x => [x.name, x.is]))}
      <p>图中跟踪的是一位假设的飞镖选手：随着练习的进行，她飞镖的散布范围缩小（示意值为 ${M.STAGES.map(x => `${f(x.sd, 1)} cm`).join(', then ')}），她的表现沿着一条学习曲线上升，这条曲线起初很陡，然后趋于平缓。</p>
      <ul>
        <li><b>认知阶段</b>：学习者努力理解任务。教练使用示范、简单的指令和大量积极的外在反馈。</li>
        <li><b>联系阶段</b>：运动程序正在形成。学习者练习，开始感觉到错误（内在反馈）并加以纠正。许多人一直停留在这个阶段。</li>
        <li><b>自动化阶段</b>：技能已经自动化。注意力被腾出来用于战术和环境；在压力下表现依然稳定。反馈变成了表现反馈，关注细节。</li>
      </ul>
      <p>已经自动化的运动员如果改变技术，可能会退回到较早的阶段，直到学会新的模式。</p>`,
    cam: { target: [ST.stages - 1, 4.4, 0], az: -6, el: 8, dist: 54 }, lit: 'darts', look: {}, scene: 'stages',
    fig: "学习的阶段",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "练习的类型", sub: "集中练习与分散练习、固定练习与变式练习、整体练习与分解练习",
    body: `
      <p class="lede">练习的组织方式会改变技能学得好不好。哪种类型合适，取决于技能、学习者以及学习所处的阶段。</p>
      ${tbl(['practice', "它是什么", "最适合"], M.PRACTICE.map(p => [p.name, p.is, p.when]))}
      <p>图中为同一次训练列出三种计划。集中：连续练习 ${M.MASSED.work} 分钟。分散：${M.DIST.blocks} 段，每段 ${M.DIST.work} 分钟，中间休息 ${M.DIST.rest} 分钟（练习：休息 = ${f(M.WORK_REST)}:1），同样的 ${M.DIST.blocks * M.DIST.work} 分钟练习分散在 ${M.total(M.DIST)} 分钟里。休息可以恢复体力并进行心理演练，疲劳也更轻，所以分散练习通常适合初学者和消耗体力的技能。</p>
      <p><b>整体—分解—整体</b>：学习者先尝试完整的技能，再单独练习薄弱的部分（这里是网球发球的抛球），然后把它放回整体中。<b>渐进分解</b>练习（链式）一次加入一个部分。</p>
      <p><b>变式练习</b>可以建立<b>图式</b>：让运动员把动作适应新情境的一般规则，这对开放技能至关重要。心理练习（表象）能补充身体练习，对有经验的运动员尤其如此。</p>`,
    cam: { target: [ST.practice, 5.0, 0], az: -6, el: 8, dist: 54 }, lit: 'distributed', look: {}, scene: 'practice',
    fig: "三种练习计划",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "转账", sub: "学习一种技能如何影响另一种",
    body: `
      <p class="lede">迁移是指学习或执行一项技能对另一项技能产生的影响。教练利用它来加快学习，并避免形成妨碍学习的习惯。</p>
      ${tbl(['transfer', 'example'], M.TRANSFER.map(t => [t.name, t.is]))}
      <p>示意曲线表示学习一项新技能 B：正迁移时，学习者起点更高，进步更快；负迁移时，旧习惯起初会拖低表现，但通过练习可以克服。</p>
      <p>其他类型：</p>
      <ul>
        <li><b>双侧迁移</b>：从一侧肢体到另一侧（先练强侧手，再学弱侧手运球会更快）。</li>
        <li><b>顺向迁移</b>（先前的技能影响后来的技能）和<b>逆向迁移</b>（新技能影响之前学过的技能）。</li>
        <li><b>阶段间迁移</b>：从练习中的专项练习到完整的比赛；练习应尽可能接近比赛。</li>
      </ul>
      <p>当技能共有某些成分（相似的动作、线索和决策），并且教练指出这种相似性时，最容易出现正迁移。刺激相似而反应不同时，最容易出现负迁移。</p>`,
    cam: { target: [ST.transfer, 4.4, 0], az: -6, el: 8, dist: 50 }, lit: 'tpos', look: {}, scene: 'transfer',
    fig: "向新技能的迁移",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "反馈", sub: "内在反馈与外在反馈；结果反馈与表现反馈",
    body: `
      <p class="lede">反馈是关于一个动作的信息，运动员用它来调整下一个动作。正是反馈把练习变成学习。</p>
      ${tbl(['type', "它是什么"], M.FEEDBACK.map(x => [x.name, x.is]))}
      <p>图中，一位高尔夫球手从 ${M.PUTT.dist} m 处推杆，球停在洞前 ${f(100 * M.PUTT.short)} cm 处。“差 ${f(100 * M.PUTT.short)} cm”是<b>结果反馈</b>（KR）：它说明发生了什么，但没说明为什么。“击球时杆面开了 ${M.PUTT.face}°”是<b>表现反馈</b>（KP）：它说明动作该改什么。</p>
      <ul>
        <li>初学者（认知阶段）需要简单、积极的外在反馈和结果反馈；一次给太多信息会让他们不堪重负。</li>
        <li>高水平运动员利用内在反馈（动觉：他们能<i>感觉</i>到错误）和详细的表现反馈，通常来自视频。</li>
        <li>每次尝试之后都给反馈，可能造成依赖；逐步减少反馈（渐减反馈）有助于学习者依靠自己的感觉。</li>
      </ul>
      <p>好的反馈准确、具体，在动作之后及时给出，并且只限于一两点。</p>`,
    cam: { target: [ST.feedback, 3.0, 0], az: -8, el: 12, dist: 48 }, lit: 'kp', look: {}, scene: 'feedback',
    fig: "对一次推杆的反馈",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "学习曲线", sub: "进步的形状，以及平台期",
    body: `
      <p class="lede">学习曲线把表现与练习量对应起来画出来。它的形状能说明这项技能、这位学习者和这种练习的一些情况。</p>
      ${tbl(['curve', "显示什么"], M.CURVES.map(c => [c.name, c.is]))}
      <p>图中依次点亮各种形状（示意）。真实学习者的曲线是起伏不平的；这里的曲线经过了平滑处理。</p>
      <p><b>平台期</b>是没有进步的一段时期。原因包括疲劳、厌倦、缺乏动力、达到能力的极限、教练指导不当，或者技术改变正在巩固。教练打破平台期的办法是变换练习、设定新目标、休息并给予新的反馈。</p>
      <p>表现不等于学习。曲线显示的是当天的表现，它可能因疲劳或焦虑而下降，而学习仍在继续；学习的好坏要看<b>保持</b>（间隔一段时间后）以及向新情境的<b>迁移</b>。</p>`,
    cam: { target: [ST.curves, 4.2, 0], az: -6, el: 8, dist: 48 }, lit: 'neg', look: {}, scene: 'curves',
    fig: "学习曲线",
  },
  {
    kicker: "C.2.2 · IB SEHS", title: "选择性注意", sub: "过滤显示的信息",
    body: `
      <p class="lede">显示中包含的信息远多于运动员能加工的。选择性注意挑出相关线索，忽略其余，使短时记忆有限的容量用在重要的事情上。</p>
      <p>图中，一位接发球的网球选手放行了 ${M.CUES.filter(c => c.on).map(c => c.name).join(', ')}（红色），并过滤掉 ${M.CUES.filter(c => !c.on).map(c => c.name).join(', ')}。</p>
      <ul>
        <li>良好的选择性注意能加快反应时间，因为争夺加工资源的刺激更少，也降低了分心的可能。</li>
        <li>高水平运动员知道<i>哪些</i>线索能预测将要发生的事（发球者的抛球、罚点球者的髋部），所以他们关注的线索更少、更早，因而能预判。</li>
        <li>注意可以通过练习来提高，也可以让线索更醒目（明亮的球）、让教练说出要观察的线索，以及保持适当的唤醒水平：太高时，注意会收窄得太厉害，以致错过相关线索。</li>
      </ul>`,
    cam: { target: [ST.selective, 5.6, 0], az: -6, el: 8, dist: 56 }, lit: 'filter', look: {}, scene: 'selective',
    fig: "选择性注意",
  },
  {
    kicker: "C.2.2 · IB SEHS", title: "注意风格：尼德弗(Nideffer)", sub: "宽广或狭窄，内部或外部",
    body: `
      <p class="lede">尼德弗从两个维度描述注意：<b>宽度</b>（宽，兼顾许多线索；窄，只注意一两个）和<b>方向</b>（外部，指向环境；内部，指向自己的想法和感受）。两者结合，得到四种风格。</p>
      ${tbl(['style', 'example'], M.NIDEFFER.map(n => [n.name, n.ex]))}
      <p>没有哪种风格是最好的：运动员必须根据情境需要在它们之间<b>转换</b>。高尔夫球手用宽的外部注意来判断风向和果岭，用宽的内部注意来规划击球，用窄的内部注意来预演并稳定心神，再用窄的外部注意来击球。图中的聚光灯就按这样的顺序在四种风格之间移动。</p>
      <p>错误来自处在错误的风格中，或者卡在某一种风格里。唤醒水平很高时，注意往往会收窄并转向内部，所以承受压力的球员可能看不到空位的队友。训练包括注意转换练习、提示每种风格的赛前程序，以及心理学一章中的放松和表象技能。</p>`,
    cam: { target: [ST.nideffer, 5.4, 0], az: -6, el: 8, dist: 50 }, lit: 'spot', look: {}, scene: 'nideffer',
    fig: "尼德弗的注意风格",
  },
];

const store = x => ({ text: `${x.name}：容量 ${x.holds}；持续 ${x.lasts}。`, facts: () => [['capacity', x.holds], ['duration', x.lasts]] });
export const PLATES = {
  abilities: { text: "能力：天生的、稳定的特质，是技能的基础。", facts: () => [['examples', `${M.ABILITIES.length} shown`]] },
  ...Object.fromEntries(M.SKILLS.map((sk, i) => [`skill${i}`, { text: `${sk.name}：一项习得的技能。`, facts: () => [["依托", sk.uses.map(k => M.ABILITIES[k].toLowerCase()).join(', ')]] }])),
  rails: { text: "四条连续谱：环境、连续性、肌肉、节奏。", facts: () => M.CONTINUA.map(c => [c.name.toLowerCase(), `${c.ends[0]} to ${c.ends[1]}`]) },
  marker: { text: "技能在每个连续体上所处的位置。", facts: s => { const sk = M.CSKILLS[M.cycle(s, 'classify', M.CSKILLS.length).k]; return M.CONTINUA.map((c, i) => [c.name.toLowerCase(), sk.at[i] < 0.5 ? c.ends[0] : c.ends[1]]); } },
  ...Object.fromEntries(M.IPM.slice(0, 5).map(x => [x.key, { text: `${x.name}: ${x.is}.`, facts: () => [['stage', x.name]] }])),
  memorybox: { text: "记忆：在知觉和决策过程中会检索长时记忆。", facts: () => [['holds', "运动程序、过往经验"]] },
  flow: { text: "信息在各阶段之间流动。", facts: () => [['order', "输入 → 知觉 → 决策 → 输出 → 反馈"]] },
  lamps: { text: "选择反应测试：N 个灯中有一个亮起。", facts: s => [["当前选项数", hickN(s)]] },
  hick: { text: "希克定律:RT = a + b log₂N。", facts: s => [['N', hickN(s)], ["反应时间", `${f(M.rt(hickN(s)), 2)} s`]] },
  bits: { text: "反应时间与信息比特数的关系：一条直线。", facts: () => [['slope', `每比特 ${M.HICK.b} s`], ['intercept', `${M.HICK.a} s`]] },
  sensory: store(M.STORES[0]), stm: store(M.STORES[1]), ltm: store(M.STORES[2]),
  attention: { text: "选择性注意：感觉记忆与短时记忆之间的一道过滤器。", facts: () => [['passes', "相关的少数几项"]] },
  rehearsal: { text: "复述（练习）把信息存入长时记忆；提取再把它带回来。", facts: () => [["得益于", "重复、意义、组块"]] },
  dartboard: { text: "飞镖靶。", facts: () => [["显示的飞镖数", M.DARTS]] },
  darts: { text: "最后的十二支飞镖：随着练习，它们的散布范围缩小（示意）。", facts: s => [['stage', M.STAGES[M.stageOf(sessions(s))].name]] },
  stage: { text: "学习曲线，三个阶段用阴影标出。", facts: s => [['sessions', f(sessions(s))], ['performance', `最大值的 ${f(100 * M.perfAt(sessions(s)))}%`]] },
  massed: { text: "集中练习：不休息。", facts: () => [['plan', `${M.MASSED.work} min`]] },
  distributed: { text: "分散练习：练习被休息分隔开。", facts: () => [['plan', `${M.DIST.blocks} × ${M.DIST.work} min，休息 ${M.DIST.rest} min`], ['work:rest', `${f(M.WORK_REST)}:1`]] },
  wholepart: { text: "整体—分解—整体：单独练习薄弱部分，再放回整体。", facts: () => [['example', "网球发球的抛球"]] },
  now: { text: "练习进行的时间。", facts: () => [['session', `${M.total(M.DIST)} min`]] },
  ...Object.fromEntries(M.TRANSFER.map(t => [`t${t.key}`, { text: `${t.name}迁移：${t.is}。`, facts: () => [["开始时的效果", t.shift > 0 ? 'higher' : t.shift < 0 ? 'lower' : 'none']] }])),
  green: { text: "果岭。", facts: () => [['putt', `${M.PUTT.dist} m`]] },
  putter: { text: "推杆：击球时的杆面角度决定了方向。", facts: () => [['face', `${M.PUTT.face}° 张开`]] },
  golfball: { text: "球停在洞前。", facts: () => [["短了", `${f(100 * M.PUTT.short)} cm`]] },
  kr: { text: "结果反馈：关于结果。", facts: () => [['here', `短了 ${f(100 * M.PUTT.short)} cm`]] },
  kp: { text: "表现反馈：造成这个结果的动作。", facts: () => [['here', `杆面张开 ${M.PUTT.face}°`]] },
  ...Object.fromEntries(M.CURVES.map(c => [c.key, { text: `${c.name}学习曲线：${c.is}。`, facts: () => [["练习进行到一半", `最终水平的 ${f(100 * c.fn(0.5))}%`]] }])),
  learner: { text: "一位学习者沿曲线前进", facts: s => [['curve', M.CURVES[M.cycle(s, 'curves', M.CURVES.length).k].name]] },
  filter: { text: "选择性注意：相关线索通过，其余被过滤掉。", facts: () => [['relevant', `${M.CUES.filter(c => c.on).length} cues`], ['ignored', `${M.CUES.filter(c => !c.on).length} cues`]] },
  cues: { text: "显示：接球者可能注意到的每一条线索。", facts: () => [['cues', M.CUES.length]] },
  ...Object.fromEntries(M.NIDEFFER.map(n => [n.key, { text: `${n.name}: ${n.ex}.`, facts: () => [['width', n.width], ['direction', n.dir]] }])),
  spot: { text: "注意的焦点，在各种风格之间转换。", facts: s => [['now', M.NIDEFFER[M.cycle(s, 'nideffer', 4).k].name]] },
};
