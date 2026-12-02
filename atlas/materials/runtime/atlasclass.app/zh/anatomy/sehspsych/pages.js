// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const f = M.f;
const TS_EX = M.tend(M.NACH, M.PS_EX), DRIVE_P = M.DRIVE_EX.h * M.DRIVE_EX.d;
const lastW = M.CET.weeks;

export const PAGES = [
  {
    kicker: "第 14 章", title: "运动心理学", sub: "人格：特质与情境",
    body: `
      <p class="lede">个性是一组使人独一无二、并塑造其思考、感受和行为倾向的特征。运动心理学家想知道它能否预测谁会参加运动、谁能在运动中成功。</p>
      <ul>
        <li><b>特质理论</b>认为行为来自个人内在稳定而持久的特质。艾森克描述了两个维度：<b>内向—外向</b>和<b>稳定—神经质</b>。它们的四个角落对应着古老的气质类型：</li>
      </ul>
      ${tbl(['type', 'meaning'], M.QUADS.map(q => [q.name, q.is]))}
      <p>特质理论对行为的预测能力很差：特质描述的是一个人通常做什么，而不是他在某一天会做什么。训练中冷静的球员，在决赛中可能变得有攻击性。</p>
      <p><b>交互作用观</b>把两者结合起来：行为是人和环境的函数，<b>B = f(P, E)</b>。图中蓝点是一位假设的橄榄球运动员的特质位置；红点是他在 ${M.SITUATIONS.length} 种情境中各自产生的行为。教练在预测运动员在压力下的反应时用的就是这种观点，而不只是依赖一份人格测验。</p>`,
    cam: { target: [ST.traits + 1, 5.2, 0], az: -6, el: 8, dist: 54 }, lit: 'behavior', look: {}, scene: 'traits',
    fig: "特质与情境",
  },
  {
    kicker: "C.1.1 · IB SEHS HL", title: "习得一种人格", sub: "社会学习与人格改变",
    body: `
      <p class="lede">社会学习理论（班杜拉）认为，行为，包括我们所说的大部分个性，是通过观察他人并模仿被强化的行为而习得的。</p>
      ${tbl(['process', "发生了什么"], M.BANDURA.map(b => [b.name, b.is]))}
      <p>图中蓝色的弧线是一位熟练的示范者的投篮。观察者注意它、记住它、试着再现它，并有动力不断尝试：每次尝试保留上一次误差的 ${f(100 * M.MISS_R)}%，所以到第四次时误差是第一次的 ${f(100 * M.miss(3) / M.MISS0)}%（示意）。</p>
      <p>当示范者<b>地位高</b>（职业运动员、队长）、与观察者<b>相似</b>（年龄、性别、运动项目），并且因所做的事而得到<b>奖励</b>时，最容易被模仿。攻击性、体育道德或投篮前的固定程序就是这样在球队里传开的。</p>
      <p><b>个性的改变</b>：特质相当稳定，但不是一成不变。个性可以通过成熟、通过新的角色和经历（当上队长、受伤）以及通过社会学习而改变。长期参加运动可能培养尽责性和情绪稳定性等特质，不过很难把这一点与本来就具有这些特质的人选择运动区分开来。</p>`,
    cam: { target: [ST.social - 1.5, 5, 0], az: -6, el: 8, dist: 60 }, lit: 'observer', look: {}, scene: 'social',
    fig: "社会学习",
  },
  {
    kicker: "C.1.2 · IB SEHS", title: "心理韧性", sub: "4C",
    body: `
      <p class="lede">心理坚韧是一组态度和价值观，使运动员能在压力下继续表现良好，在挫折中坚持，并应对挑战。一个广泛使用的模型用四个成分来描述它，即 4C：</p>
      ${tbl(['component', 'meaning'], M.FOURC.map(c => [c.name, c.is]))}
      <p>图中比较了两位假设的运动员在压力升高时的情况。两人起点都是最佳水平的 ${f(100 * M.TOUGH.top)}%；在最大压力下，较坚强的运动员仍能达到 ${f(100 * M.toughPerf(M.TOUGH.hi, 1))}%，不那么坚强的则为 ${f(100 * M.toughPerf(M.TOUGH.lo, 1))}%（示意）。</p>
      <p>心理坚韧一部分是性格倾向，一部分是后天养成的：通过承受压力的经历、给予支持的教练，以及目标设定、表象和自我对话等心理技能。它用问卷来测量，这依赖于如实的自我报告。</p>`,
    cam: { target: [ST.tough, 5, 0], az: -6, el: 8, dist: 54 }, lit: 'toughcurve', look: {}, scene: 'tough',
    fig: "压力下的表现",
  },
  {
    kicker: "C.1.2 · IB SEHS HL", title: "自我实现的预言", sub: "会成真的期望",
    body: `
      <p class="lede">自我实现预言是一种使自己成真的预期。教练对运动员的看法会改变运动员受到的对待，而这种对待又会改变运动员。</p>
      ${tbl(['stage', "发生了什么"], M.PROPHECY.map(p => [p.name, p.is]))}
      <p>图中两位假设的运动员起点相同，得分都是 ${M.PROPH.start}。一位被期望表现出色，每循环一圈增加 ${M.PROPH.up} 分；另一位被认为会吃力，则减少 ${M.PROPH.down} 分。经过 ${M.PROPH.laps} 圈之后，他们分别是 ${M.prophHi(M.PROPH.laps)} 和 ${M.prophLo(M.PROPH.laps)}：相差 ${M.prophHi(M.PROPH.laps) - M.prophLo(M.PROPH.laps)} 分，而这起初只是一种看法（示意）。</p>
      <p>运动员也会对自己这样做：预期自己会失败的运动员，可能练得更少，也更早放弃。教练可以避免这种负面的循环：让预期基于事实，给每名运动员反馈并表扬其努力，并重新审视第一印象。</p>
      <p><b>对健康的影响</b>：心理坚韧与更好地应对压力、更低的焦虑和抑郁，以及更好地坚持康复有关；但如果“坚强”的文化不鼓励承认疼痛或痛苦，运动员就可能隐瞒伤病和心理健康问题。</p>`,
    cam: { target: [ST.prophecy - 0.5, 5.4, 0], az: -6, el: 8, dist: 58 }, lit: 'loop', look: {}, scene: 'prophecy',
    fig: "自我实现的预言",
  },
  {
    kicker: "C.1.2 · IB SEHS HL", title: "归因理论", sub: "解释胜利与失败",
    body: `
      <p class="lede">归因是人们对自己的结果给出的理由。韦纳按<b>原因所在</b>（内部或外部）、<b>稳定性</b>（稳定或不稳定）和<b>可控性</b>对它们进行分类。</p>
      ${tbl(['cause', 'locus', 'stability', 'control'], M.CAUSES.map(c => [c.name, c.locus, c.stab, c.ctrl]))}
      <p>图中把每种解释送到它所属的格子里。运动员往往表现出<b>自我服务偏差</b>：把胜利归于内部原因（能力、努力），把失败归于外部原因（运气、对手），这样可以保护自尊。</p>
      <p>归因会影响接下来发生的事。把失败归于<b>稳定</b>的原因，预示下次还是同样的结果；一次又一次地把它归于<b>内部、稳定、不可控</b>的原因（“我就是不够好”），可能导致<b>习得性无助</b>：相信失败不可避免。<b>归因再训练</b>教运动员用可控的、不稳定的原因，主要是努力和策略，来解释失败，这样才能保持动机。</p>`,
    cam: { target: [ST.attrib - 1, 6, 0], az: -6, el: 8, dist: 56 }, lit: 'event', look: {}, scene: 'attrib',
    fig: "韦纳的归因",
  },
  {
    kicker: "C.3.1 · IB SEHS", title: "成就动机", sub: "追求成功还是回避失败",
    body: `
      <p class="lede">动机是努力的方向和强度。阿特金森的成就动机理论认为，每位运动员同时有两种动机：<b>追求成功的需要</b>（NAch，Ms）和<b>避免失败的需要</b>（NAF，Maf）。</p>
      <p>接近一项任务的倾向取决于这两种动机、成功的概率 Ps 和成功的诱因价值 1 − Ps（战胜困难的任务感觉更好）：</p>
      <p class="eq">T = (Ms − Maf) × Ps × (1 − Ps)</p>
      <p>例题：一位运动员的 Ms = ${M.NACH.ms}，Maf = ${M.NACH.maf}，面对 Ps = ${M.PS_EX} 的任务。T = ${f(M.NACH.ms - M.NACH.maf, 1)} × ${M.PS_EX} × ${f(1 - M.PS_EX, 1)} = ${f(TS_EX, 3)}。在 Ps = 0.5 时是 ${f(M.tend(M.NACH, 0.5), 3)}，这是这位运动员能感受到的最大值。</p>
      <ul>
        <li><b>高 NAch</b>（红色）：寻求挑战，喜欢 50:50 的任务，失败后仍坚持，敢于冒险，欢迎反馈。</li>
        <li><b>高 NAF</b>（蓝色）：T 为负；在 50:50 时最不情愿，所以会挑选非常容易的任务（一定成功）或不可能完成的任务（失败也不丢脸），并且很快放弃。</li>
      </ul>
      <p>教练通过设定难度适中、可以达到的任务，奖励努力，减少对失败的惩罚，来提高 NAch。</p>`,
    cam: { target: [ST.achieve - 0.5, 5, 0], az: -6, el: 8, dist: 54 }, lit: 'nach', look: {}, scene: 'achieve',
    fig: "成就动机",
  },
  {
    kicker: "C.3.1 · IB SEHS HL", title: "任务取向与自我取向", sub: "什么才算成功",
    body: `
      <p class="lede">成就目标理论认为，运动员评判成功的方式各不相同。<b>任务取向</b>的运动员拿自己做标准：学习、进步、个人最好成绩。<b>自我取向</b>的运动员拿别人做标准：获胜、击败对手、显得更有能力。两者是相互独立的：一位运动员可以两者都高。</p>
      <p>图中显示的是一位假设的 5000 m 跑步者的赛季，共 ${M.RACES.length} 场比赛。她的用时从 ${M.mmss(M.RACES[0].t)} 降到 ${M.mmss(M.RACES[M.RACES.length - 1].t)}，进步了 ${M.GAIN} s；但对手越来越强，她的名次从 ${M.RACES[0].place} 滑到了 ${M.RACES[M.RACES.length - 1].place}。</p>
      <ul>
        <li>用任务取向来看（红色），这个赛季是稳步的成功。</li>
        <li>用自我取向来看（蓝色），它像是失败，而在自觉能力较低时，这会招致焦虑、回避挑战和退出。</li>
      </ul>
      <p>任务取向与坚持、努力、乐趣和体育道德有关；高自我取向，尤其是在信心较低时，与焦虑和更高的作弊风险有关。任务取向和自我取向都高，往往是高水平运动员的特征。</p>`,
    cam: { target: [ST.orient - 1, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'times', look: {}, scene: 'orient',
    fig: "一个赛季，两种解读",
  },
  {
    kicker: "C.3.2 · IB SEHS", title: "自我决定", sub: "内在动机与外在动机",
    body: `
      <p class="lede"><b>内在动机</b>来自内部：为了活动本身的乐趣、兴趣或挑战而参与。<b>外在动机</b>来自外部：奖励、奖杯、表扬、金钱，或避免惩罚。</p>
      <p>自我决定理论（德西和瑞安）把动机看作一个<b>连续谱</b>，按自我决定的程度排列：</p>
      ${tbl(['regulation', "运动员参与运动是为了……"], M.SDT.map(r => [r.name, r.is]))}
      <p>向内在一端的移动取决于三种<b>基本心理需要</b>：<b>自主</b>（选择）、<b>胜任</b>（觉得自己有能力）和<b>归属</b>（有所归属）。图中，三种需要在一个赛季中逐渐被满足，运动员的动机也随之沿着连续谱滑动。</p>
      <p>自我决定程度更高的动机预示着更多的努力、坚持、乐趣和幸福感，以及更少的退出。教练通过提供选择、说明理由、给予有信息价值的反馈和增进团队联系来支持它。</p>`,
    cam: { target: [ST.sdt - 0.5, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'regmark', look: {}, scene: 'sdt',
    fig: "自我决定连续体",
  },
  {
    kicker: "C.3.2 · IB SEHS HL", title: "六个小理论", sub: "自我决定理论的各个部分",
    body: `
      <p class="lede">自我决定理论由六个小理论构成，每个解释动机的一个方面。</p>
      ${tbl(['mini-theory', 'explains'], M.MINI.map(m => [m.name, m.is]))}
      <p>图中展示的是<b>认知评价理论</b>在起作用。两个假设的小组起点的兴趣得分都是 ${M.CET.start}。第 ${M.CET.reward} 周，两组得到同样的奖励。当奖励被感受为<b>信息性</b>的（它告诉运动员自己有能力）时，兴趣向 ${M.CET.info} 上升；当它被感受为<b>控制性</b>的（“你是为这个才打球”）时，兴趣向 ${M.CET.ctrl} 下降。到第 ${lastW} 周，它们分别是 ${f(M.cet(M.CET.info, lastW))} 和 ${f(M.cet(M.CET.ctrl, lastW))}（示意）。</p>
      <p>所以，同样的奖杯、奖学金或表扬，既可能提高内在动机，也可能降低它，取决于给予的方式和被感受的方式。<b>有机整合理论</b>解释了外在的理由如何被内化，比如一位为了得到家长认可而训练的青少年，后来自己重视起了体能。</p>`,
    cam: { target: [ST.mini - 1, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'info', look: {}, scene: 'mini',
    fig: "认知评价理论",
  },
  {
    kicker: "C.3.3 · IB SEHS", title: "动机氛围", sub: "掌握或表现",
    body: `
      <p class="lede">动机氛围是教练（以及家长和队友）营造的、关于什么才算成功的气氛。</p>
      <ul>
        <li><b>掌握</b>（任务卷入）氛围奖励努力、进步和合作；错误是学习的一部分；每名球员都有角色。</li>
        <li><b>表现</b>（自我卷入）氛围奖励获胜和成为最好的；错误会受到惩罚；注意力放在能力最强的人身上；球员之间互相比较。</li>
      </ul>
      <p>图中，教练的氛围在两者之间滑动，随之出现四种结果（示意的得分，满分 100）：</p>
      ${tbl(['outcome', "表现氛围", "掌握氛围"], M.OUTCOMES.map(o => [o.name, o.lo, o.hi]))}
      <p>掌握氛围始终与更多的乐趣、努力和坚持以及更少的焦虑和退出相联系，在年轻运动员中尤其如此。营造它的一个框架是 TARGET：<b>T</b>asks（任务）、<b>A</b>uthority（权力）、<b>R</b>ecognition（认可）、<b>G</b>rouping（分组）、<b>E</b>valuation（评价）和 <b>T</b>ime（时间）是怎样安排的。</p>`,
    cam: { target: [ST.climate - 0.5, 5.5, 0], az: -6, el: 8, dist: 60 }, lit: 'slider', look: {}, scene: 'climate',
    fig: "动机氛围",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "唤醒与焦虑", sub: "认知焦虑与躯体焦虑",
    body: `
      <p class="lede"><b>唤醒</b>是一种从沉睡到极度兴奋的、整体的身心激活状态。它是中性的。<b>焦虑</b>是伴随高唤醒出现的一种担忧、紧张的消极情绪状态。</p>
      <ul>
        <li><b>特质焦虑</b>：把情境看作威胁的稳定倾向。<b>状态焦虑</b>：此刻有多焦虑，随时都在变化。</li>
        <li><b>认知焦虑</b>：心理方面，对表现的担忧和消极想法。</li>
        <li><b>躯体焦虑</b>：身体方面，感知到的身体反应：心率加快、心里发慌、手心出汗、肌肉紧张。</li>
      </ul>
      <p>多维焦虑理论认为这两者的表现不同。图中（示意）经过比赛前一周：认知焦虑提前几天就很高，并缓慢上升；躯体焦虑在临近开始前一直很低，到达峰值，比赛一开始就回落。自信心保持稳定。</p>
      <p>该理论预测，随着认知焦虑上升，表现持续下降；与躯体焦虑呈倒 U 形关系；并随自信心上升而提高。焦虑用问卷（自我报告）、生理指标（心率、皮质醇）或观察来测量。</p>`,
    cam: { target: [ST.anxiety - 0.5, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'cog', look: {}, scene: 'anxiety',
    fig: "比赛前的一周",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "驱力理论与倒 U 形", sub: "唤醒与表现",
    body: `
      <p class="lede">有两个较早的理论把唤醒与表现联系起来。</p>
      <p><b>驱力理论</b>：表现 = 习惯 × 驱力，<b>P = H × D</b>。唤醒上升会使<b>优势反应</b>（学得最牢的那个）更可能出现。对高水平运动员来说，这个反应是正确的，所以表现持续提高；对新手来说，它往往是错的，所以唤醒使情况更糟（左图，示意）。例如：H = ${M.DRIVE_EX.h}、D = ${M.DRIVE_EX.d} 时，P = ${f(DRIVE_P, 2)}。这个理论无法解释高水平运动员在唤醒很高时会“掉链子”。</p>
      <p><b>倒 U 假说</b>：随着唤醒升高到中等的<b>最佳</b>水平，表现提高，然后下降。最佳水平取决于任务和运动员（右图）：</p>
      ${tbl(['task', 'optimum', 'why'], M.TASKS.map(t => [t.name, t.opt < 0.4 ? 'low' : t.opt < 0.6 ? 'moderate' : 'high', t.is]))}
      <p>高水平运动员和外向者往往比初学者和内向者能应对更高的唤醒。批评意见：峰值之后的下降被画成渐进、对称的，并且把唤醒当作一回事，忽略了认知焦虑与躯体焦虑的区别。</p>`,
    cam: { target: [ST.arousal - 0.5, 5.2, 0], az: -6, el: 8, dist: 74 }, lit: 'performer', look: {}, scene: 'arousal',
    fig: "驱力理论与倒 U 形",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "突变理论", sub: "表现何时崩溃",
    body: `
      <p class="lede">突变理论（哈迪和费齐）在倒 U 假说上加入了认知焦虑。表现同时取决于生理唤醒<i>和</i>认知焦虑。</p>
      <ul>
        <li><b>认知焦虑低</b>（灰色）时，唤醒与表现呈平缓的倒 U 形。</li>
        <li><b>认知焦虑高</b>（红色）时，唤醒上升起初会提高表现，甚至超过平静时的曲线；但超过某一点，就会突然大幅下降，这就是<b>突变</b>，而不是渐渐下降。</li>
      </ul>
      <p>跟随图中的运动员：沿着上面的曲线上升，在唤醒为 ${M.CAT.peak} 时崩溃，然后落到下面的分支。略微降低唤醒并不能使表现恢复：唤醒必须降到远低于崩溃点的位置（这里降到 ${M.CAT.back}），运动员才能回到上面的曲线。这种滞后叫作<b>滞后现象</b>。</p>
      <p>实际的启示：发生突变时，运动员需要先在身体上放松（呼吸、肌肉放松），并重构自己的想法（减少担忧），才能恢复；它解释了“怯场”，即技术熟练的运动员在压力下突然崩溃。</p>`,
    cam: { target: [ST.catastrophe, 5, 0], az: -6, el: 8, dist: 52 }, lit: 'catperf', look: {}, scene: 'catastrophe',
    fig: "突变理论",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "最佳功能区", sub: "个人区间(IZOF)",
    body: `
      <p class="lede">哈宁的个人最佳功能区（IZOF）模型认为，每位运动员都有自己赛前焦虑的<b>区间</b>，在这个区间内表现最佳。它是一个带，而不是一个点，可以在从低到高的任何位置。</p>
      ${tbl(['athlete', "区间(20–80 量表)"], M.ATHLETES.map(a => [a.name, `${a.zone[0]}–${a.zone[1]}`]))}
      <p>图中，一个焦虑读数沿着刻度扫过三位假设的运动员；每个点只有在该运动员的区间内才亮成红色。读数 ${M.IZ_EX} 对${M.ATHLETES.filter(a => M.inZone(a, M.IZ_EX)).map(a => a.name.toLowerCase()).join(', ')}是理想的，但对${M.ATHLETES[0].name.toLowerCase()}来说高得过头，对${M.ATHLETES[2].name.toLowerCase()}来说又太低。</p>
      <p>与倒 U 假说不同，IZOF 并不假设每个人的最佳水平都在中等。教练根据运动员最好和最差表现之前的焦虑得分，找出每个人的区间，然后帮助他们把焦虑升高或降低到这个区间内。后来的版本还纳入了积极和消极的情绪，而不只是焦虑。</p>`,
    cam: { target: [ST.izof + 0.5, 5, 0], az: -6, el: 8, dist: 58 }, lit: 'reading', look: {}, scene: 'izof',
    fig: "个人区间",
  },
  {
    kicker: "C.4.2 · IB SEHS", title: "应对", sub: "以问题为中心与以情绪为中心",
    body: `
      <p class="lede">当运动员觉得自己面临的要求超过了应对这些要求的资源时，就产生了压力。它取决于评估：同一场决赛，对一名球员是威胁，对另一名则是挑战。</p>
      <p>图中，要求堆在横梁的一侧（${M.DEMANDS.join(', ').toLowerCase()}），使它倾斜，形成压力；然后资源和应对（${M.RESOURCES.join(', ').toLowerCase()}）使它重新平衡。</p>
      <p><b>应对</b>是为处理这些要求而有意识地付出的努力：</p>
      ${tbl(['strategy', 'acts', 'examples'], M.COPE.map(c => [c.name, c.acts, c.ex]))}
      <p>大多数运动员混合使用这些方式。应对技能可以像身体技能一样学习和练习，例如在训练中先演练一套呼吸程序，再在比赛中依赖它。</p>`,
    cam: { target: [ST.coping, 5, 0], az: -6, el: 8, dist: 58 }, lit: 'beam', look: {}, scene: 'coping',
    fig: "要求与资源",
  },
  {
    kicker: "C.4.2 · IB SEHS HL", title: "匹配的应对", sub: "可控和不可控的压力源",
    body: `
      <p class="lede">没有哪种应对策略在所有情境下都是最好的。它是否有效，取决于压力源能否改变：这就是<b>拟合优度</b>的想法。</p>
      <ul>
        <li><b>可控</b>的压力源（薄弱的技能、不了解对手的战术）：<b>问题聚焦</b>的应对最有效，因为针对原因采取行动就能消除它。</li>
        <li><b>不可控</b>的压力源（天气、裁判的判罚、已经造成的伤病）：<b>情绪聚焦</b>的应对最有效，因为原因无法改变，但对它的反应可以改变。</li>
      </ul>
      <p>图中依次把 ${M.STRESSORS.length} 个压力源分类：</p>
      ${tbl(['stressor', 'controllable?', "最佳匹配"], M.STRESSORS.map(z => [z.name, z.ctrl ? 'yes' : 'no', z.ctrl ? 'problem-focused' : 'emotion-focused']))}
      <p>不匹配往往会失败：试图说服裁判改判，只是浪费精力，增加沮丧；对薄弱的发球只是放松，它仍然很弱。应对是否有效，还要看它能否减轻压力、保护表现，并有益于长期健康；回避短期内可能有帮助，但长期往往有害。</p>`,
    cam: { target: [ST.match - 1, 6, 0], az: -6, el: 8, dist: 60 }, lit: 'stressor', look: {}, scene: 'match',
    fig: "让应对方式与压力源相匹配",
  },
  {
    kicker: "C.5.1 · IB SEHS", title: "目标设定", sub: "三个层次的 SMART 目标",
    body: `
      <p class="lede">目标设定能引导注意、调动努力、增强坚持，并鼓励尝试新策略。目标在符合 <b>SMART</b> 原则时最有用：${M.SMART.map(s => s[1].toLowerCase()).join(', ')}。</p>
      ${tbl(['level', "评判依据", "一名 5000 m 跑者的"], M.LEVELS.map(l => [l.name, l.is, l.ex]))}
      <p>结果目标有激励作用，但取决于别人，所以单靠它们可能提高焦虑。表现目标和过程目标在运动员的掌控之中，并且可以在比赛中检查。</p>
      <p>例题：${M.RUN5K.d} m 的目标用时 ${M.mmss(M.RUN5K.goal)}，即 ${M.LAPS} 圈、每圈 ${M.RUN5K.lap} m，共 ${M.RUN5K.goal} s，所以过程目标是 ${M.RUN5K.goal} ÷ ${M.LAPS} = ${f(M.LAP_T, 1)} s 每圈，或每公里 ${f(M.KM_T)} s（${M.mmss(M.KM_T)}）。图中，她最初 ${M.SPLITS.length} 圈假设的分段用时，都在目标配速的 ${f(Math.max(...M.SPLITS.map(t => Math.abs(t - M.LAP_T))), 1)} s 以内。</p>
      <p>长期目标是通过一级一级的短期目标达成的，目标在写下来、与人分享、得到支持并定期回顾时效果最好。</p>`,
    cam: { target: [ST.goals - 1.5, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'splits', look: {}, scene: 'goals',
    fig: "目标配速，一圈一圈",
  },
  {
    kicker: "C.5.1 · IB SEHS HL", title: "目标设定的悖论", sub: "目标何时适得其反，以及如何调整",
    body: `
      <p class="lede">具体而困难的目标，通常比容易的目标或“尽力而为”带来更好的表现。然而同样的目标也可能造成伤害：这种矛盾就是目标设定悖论。</p>
      <ul>
        <li>太容易的目标产生的努力很少。</li>
        <li>变得不现实的目标会降低投入：当目标看起来遥不可及，努力和信心就会下降，一次又一次地没达成，会损害动机。</li>
        <li>结果目标可能提高焦虑，使注意力收窄到结果上，而不是技能；在仍在学习的复杂任务中，困难的表现目标甚至会减慢学习。</li>
      </ul>
      <p>图中（示意）扫过目标难度：表现随难度上升，投入保持在高位，难度超过 ${M.GOAL.knee} 之后下降，此时投入崩溃。</p>
      <p><b>目标调整</b>解决了这个悖论的大部分问题：定期回顾目标，在生病、受伤或平台期后调低，进步很快后调高，焦虑很高时则转向过程目标。灵活、有监测的目标，使运动员保持在困难但现实的区间内。</p>`,
    cam: { target: [ST.paradox, 5, 0], az: -6, el: 8, dist: 52 }, lit: 'perf', look: {}, scene: 'paradox',
    fig: "目标难度与投入",
  },
  {
    kicker: "C.5.2 · IB SEHS HL", title: "表象训练", sub: "PETTLEP、内部与外部",
    body: `
      <p class="lede">表象是在头脑中利用所有感官创造或重现一次经历：看、听、感受动作（动觉），甚至嗅觉。运动员用它来学习和演练技能、规划策略、为比赛做准备、控制唤醒和建立信心。</p>
      <p>它有效，一部分是因为想象一个动作会激活与做这个动作相同的许多脑区，从而强化运动程序，另一部分是通过它对信心和焦虑的影响。</p>
      <p><b>PETTLEP</b> 模型给出七条准则，使表象尽可能接近真实：</p>
      ${tbl(['', 'guideline'], M.PETTLEP.map(([n, is]) => [n, is]))}
      <p><b>视角（Perspective）</b>：<b>内部</b>表象是${M.VIEWS[0].is}；<b>外部</b>表象是${M.VIEWS[1].is}。图中，视点从运动员的眼睛移到观看者的位置。内部适合感受时机和动觉线索；外部适合检查姿势和形态（体操运动员的线条）。如果真实的套路用时 ${M.SHOT.real} s，想象中的也应如此（时机）。</p>`,
    cam: { target: [ST.imagery - 0.5, 5.5, 0], az: -6, el: 8, dist: 62 }, lit: 'eye', look: {}, scene: 'imagery',
    fig: "表象训练",
  },
];

const fact = (t, ...facts) => ({ text: t, facts: () => facts });
export const PLATES = {
  eysenck: fact("艾森克的两个人格维度。", ['across', "从内向到外向"], ['up', "从稳定到神经质"]),
  trait: fact("特质：球员通常所处的位置。", ['position', `${M.TRAIT[0]}, ${M.TRAIT[1]}`]),
  behavior: { text: "行为：特质被情境改变，B = f(P, E)。", facts: s => [['situation', M.SITUATIONS[M.cycle(s, 'traits', 3).k].name]] },
  ...Object.fromEntries(M.SITUATIONS.map((st, i) => [`sit${i}`, fact(`${st.name}：球员遇到的一种环境。`, ['shift', `${st.d[0]}, ${st.d[1]}`])])),
  hoop: fact("篮筐：投篮的目标。", ['aim', "示范者和观察者相同"]),
  model: fact("示范者的投篮：要模仿的行为。", ['model', "技术好、地位高、相似"]),
  observer: { text: "观察者的尝试。", facts: s => { const k = M.cycle(s, 'social', 4).k; return [['attempt', k + 1], ['error', `第一次的 ${f(100 * M.miss(k) / M.MISS0)}%`]]; } },
  ...Object.fromEntries(M.BANDURA.map(b => [b.key, fact(`${b.name}: ${b.is}.`, ['process', b.name])])),
  toughcurve: fact("一位心理坚韧的运动员：表现在压力下保持稳定。", ["在最大压力下", `${f(100 * M.toughPerf(M.TOUGH.hi, 1))}%`]),
  lesscurve: fact("一位不那么坚强的运动员：表现逐渐下滑。", ["在最大压力下", `${f(100 * M.toughPerf(M.TOUGH.lo, 1))}%`]),
  ...Object.fromEntries(M.FOURC.map((c, i) => [`c${i}`, fact(`${c.name}: ${c.is}.`, ["其中之一", "4C"])])),
  ...Object.fromEntries(M.PROPHECY.map(p => [p.key, fact(`${p.name}: ${p.is}.`, ['stage', p.name])])),
  loop: fact("循环：每一圈都在强化预期。", ["已显示的圈数", M.PROPH.laps]),
  scores: fact("两名运动员从同一起点出发。", ['start', M.PROPH.start], ["经过髓袢后", `${M.prophHi(M.PROPH.laps)} and ${M.prophLo(M.PROPH.laps)}`]),
  ...Object.fromEntries(M.CAUSES.map(c => [c.key, fact(`${c.name}：一种归因。`, ['locus', c.locus], ['stability', c.stab], ['control', c.ctrl])])),
  event: { text: "一名运动员对结果的解释。", facts: s => { const e = M.EVENTS[M.cycle(s, 'attrib', M.EVENTS.length).k]; return [['result', e.win ? 'win' : 'loss'], ['cause', M.CAUSES[e.cause].name]]; } },
  nach: fact("成就需求高。", ["Ms, Maf", `${M.NACH.ms}, ${M.NACH.maf}`], ["最强于", "Ps = 0.5"]),
  naf: fact("避免失败的需求高。", ["Ms, Maf", `${M.NAF.ms}, ${M.NAF.maf}`], ["最不抗拒", "非常容易或非常困难的任务"]),
  times: fact("任务取向：她的用时。", ["通过……提高", `${M.GAIN} s`]),
  places: fact("自我取向：她的名次。", ["第一场比赛", M.RACES[0].place], ["最后一场比赛", M.RACES[M.RACES.length - 1].place]),
  ...Object.fromEntries(M.SDT.map((r, i) => [`reg${i}`, fact(`${r.name}调节：${r.is}。`, ['type', r.type])])),
  regmark: { text: "运动员的动机在连续谱上的位置。", facts: s => [['now', M.SDT[M.regIdx(M.regAt(M.U(s, 'sdt')))].name]] },
  needs: { text: "三种基本需要。", facts: s => M.NEEDS.map((n, i) => [n.toLowerCase(), `满足 ${f(100 * M.needs(M.U(s, 'sdt'))[i])}%`]) },
  info: fact("被感受为信息性的奖励。", [`week ${lastW}`, f(M.cet(M.CET.info, lastW))]),
  ctrl: fact("被感受为控制性的奖励。", [`week ${lastW}`, f(M.cet(M.CET.ctrl, lastW))]),
  reward: fact("奖励被引入。", ['week', M.CET.reward]),
  slider: { text: "教练营造的氛围。", facts: s => [['mastery', `${f(100 * M.climateAt(M.U(s, 'climate')))}%`]] },
  outcomes: { text: "运动员报告的内容（示意）。", facts: s => { const m = M.climateAt(M.U(s, 'climate')); return M.OUTCOMES.map(o => [o.name.toLowerCase(), f(M.outcome(o, m))]); } },
  cog: fact("认知焦虑：担忧。", ['pattern', "前几天水平高，缓慢上升"]),
  som: fact("躯体焦虑：身体的反应。", ['pattern', "在开赛前达到峰值，然后下降"]),
  conf: fact('Self-confidence.', ['here', 'steady']),
  today: { text: "今天。", facts: s => [["距比赛的天数", f(-M.dayAt(M.U(s, 'anxiety')), 1)]] },
  drive: fact("驱力理论:P = H × D。", ['example', `${M.DRIVE_EX.h} × ${M.DRIVE_EX.d} = ${f(DRIVE_P, 2)}`]),
  invu: { text: "所指任务的倒 U 形曲线。", facts: s => { const t = M.TASKS[M.cycle(s, 'arousal', M.TASKS.length).k]; return [['task', t.name], ['optimum', t.is.split(': ')[1]]]; } },
  performer: fact("运动员的唤醒水平，时升时降。", ['best', "在最佳点"]),
  calm: fact("认知焦虑低：平缓的倒 U 形。", ['peak', "中等唤醒"]),
  upper: fact("认知焦虑高。", ["在……崩溃", `arousal ${M.CAT.peak}`]),
  fall: fact("突变与回升之路。", ["在……下降", M.CAT.peak], ["在……恢复", M.CAT.back]),
  catperf: { text: "处于高认知焦虑下的运动员。", facts: s => [['arousal', f(M.catPath(M.U(s, 'catastrophe')).a, 2)]] },
  ...Object.fromEntries(M.ATHLETES.map((a, i) => [`ath${i}`, fact(`${a.name}：最佳功能区。`, ['zone', `${a.zone[0]}–${a.zone[1]}`])])),
  reading: { text: "赛前焦虑读数。", facts: s => [['score', f(M.anxAt(M.U(s, 'izof')))]] },
  pivot: fact("运动员的评估。", ["压力出现于", "要求超过资源时"]),
  beam: fact("要求与资源的平衡。", ['coping', "使其持平"]),
  demands: fact("感知到的要求。", ['here', M.DEMANDS.length]),
  resources: fact("感知到的资源与应对。", ['here', M.RESOURCES.length]),
  cellcp: fact("可控的压力源，问题聚焦的应对。", ['fit', 'good']),
  cellce: fact("可控的压力源，情绪聚焦的应对。", ['fit', 'poor']),
  cellup: fact("不可控的压力源，问题聚焦的应对。", ['fit', 'poor']),
  cellue: fact("不可控的压力源，情绪聚焦的应对。", ['fit', 'good']),
  stressor: { text: "一个压力源。", facts: s => { const z = M.STRESSORS[M.cycle(s, 'match', M.STRESSORS.length).k]; return [['stressor', z.name], ['controllable', z.ctrl ? 'yes' : 'no']]; } },
  pace: fact("目标配速。", ["每圈", `${f(M.LAP_T, 1)} s`], ["每公里", M.mmss(M.KM_T)]),
  splits: fact("她的分圈用时(假设)。", ['laps', M.SPLITS.length]),
  ...Object.fromEntries(M.LEVELS.map((l, i) => [`lvl${i}`, fact(`${l.name}: ${l.is}.`, ['example', l.ex])])),
  unreal: fact("不现实的目标。", ['beyond', `difficulty ${M.GOAL.knee}`]),
  perf: fact("表现与目标难度的关系（示意）。", ["最佳于", `difficulty ${M.GOAL.knee}`]),
  commit: fact("对目标的投入。", ["在……之后下降", `difficulty ${M.GOAL.knee}`]),
  athlete: fact("想象罚球的运动员。", ['routine', `${M.SHOT.real} s`]),
  hoop2: fact("篮筐。", ['imaged', "如同在真实场馆里"]),
  ball: fact("想象中的投篮。", ['speed', "实际时间"]),
  eye: { text: "表象的视角。", facts: s => [['now', M.VIEWS[M.U(s, 'imagery') < 0.5 ? 0 : 1].name]] },
  ...Object.fromEntries(M.PETTLEP.map(([n, is], i) => [`pl${i}`, fact(`${n}: ${is}.`, ['letter', n[0]])])),
};
