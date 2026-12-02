// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const jump = s => M.jumpAt(M.U(s, 'third'));
const sprintT = s => M.sprintT(M.U(s, 'sprint'));
const SHOE_LABEL = `${M.SHOE.m} kg 的球员`;
const shotT = s => M.S_T * M.smooth(0.08, 0.74, M.U(s, 'flight'));

export const PAGES = [
  {
    kicker: "第11章", title: "运动中的力", sub: "标量和矢量；路程和位移",
    body: `
      <p class="lede">体育中的每个动作，都是一个身体或物体在被推和被拉。生物力学用几个量来描述这种运动，而对每个量首先要知道的是它有没有方向。</p>
      <ul>
        <li><b>标量</b>只有大小：路程、速率、质量、时间、能量。</li>
        <li><b>矢量</b>有大小和方向：位移、速度、加速度、力、动量。它画成一个箭头。</li>
      </ul>
      <p><b>路程</b>是走过的路径的长度。<b>位移</b>是位置从起点到终点的直线变化，带有它的方向。</p>
      <p>图中，一位边锋(从上方看，假想)在 ${M.RUN_S} s 内向东跑 ${M.LEGS[0][0]} m,向北跑 ${M.LEGS[1][1]} m,向西跑 ${-M.LEGS[2][0]} m。路程是 ${M.LEG_LEN.join(' + ')} = ${M.DIST} m,但向东和向西的两段相互抵消，所以位移是向北 ${M.DISP} m。</p>
      <div class="eq">${tex(String.raw`\text{speed} = \frac{\text{distance}}{\text{time}} = \frac{${M.DIST}}{${M.RUN_S}} = ${f(M.SPEED_AVG, 1)}\ \text{m/s} \qquad \text{velocity} = \frac{\text{displacement}}{\text{time}} = \frac{${M.DISP}}{${M.RUN_S}} = ${f(M.VEL_AVG, 1)}\ \text{m/s north}`)}</div>
      <p>在一条 ${M.LAP} m 的跑道上跑一圈，路程是 ${M.LAP} m,位移为零，所以不管跑得多快，这一圈的平均速度都是零。矢量按首尾相接相加：红色的位移箭头是三段跑动箭头之和。</p>`,
    cam: { target: [ST.vectors - 1.9, 4.2, 0], az: -6, el: 8, dist: 50 }, lit: 'displacement', look: {}, scene: 'vectors',
    fig: "距离与位移",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "位移、速度、加速度:100 m", sub: "分段时间、速度-时间图，以及短跑运动员何时停止加速",
    body: `
      <p class="lede">100 m 比赛是一堂完整的运动学课。短跑运动员从静止开始，用力加速，并在比赛的后半段以几乎恒定的速度跑。</p>
      <p><b>速度</b>是位移的变化率;<b>加速度</b>是速度的变化率(m/s²)。在速度-时间图上，斜率是加速度，线下的面积是位移。</p>
      <p>图中用标准的指数冲刺曲线为一位假想的精英短跑运动员建模，最高速度 ${M.SPRINT.vmax} m/s。由这个模型算出的每 10 m 所用的时间:</p>
      ${tbl(['to', "时间 (s)", "10 m 分段用时(s)", "平均速率(m/s)"], M.SPLITS.map(s => [`${s.x} m`, f(s.t, 2), f(s.split, 2), f(s.vbar, 2)]))}
      <p>第一个 10 m 用 ${f(M.SPLITS[0].split, 2)} s;之后每个 10 m 用的时间更少，直到分段时间稳定在约 ${f(M.SPLITS[9].split, 2)} s。把 ${M.SPRINT.react} s 的反应时间加到 ${f(M.T100, 2)} s 的跑步时间上，从发令枪算起的时间是 ${f(M.TIME100, 2)} s。</p>
      <p>加速度在起点最大(这里是 ${f(M.A0, 1)} m/s²),这就是为什么离开起跑器的加速阶段如此重要；到约 50–60 m 时，它几乎为零。真实的短跑运动员接着在接近终点时会略微<i>减速</i>,而获胜者往往是减速最少的那一位。</p>`,
    cam: { target: [ST.sprint, 4.4, 0], az: -6, el: 8, dist: 62 }, lit: 'velocity', look: {}, scene: 'sprint',
    fig: "一次 100 m 短跑",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "牛顿第一和第二定律", sub: "惯性；冲刺开始时的 F = ma",
    body: `
      <p class="lede">牛顿定律把力和运动联系起来。前两条说明运动员的速度何时改变、改变多少。</p>
      <p><b>第一定律(惯性)。</b>物体保持静止，或沿直线做匀速运动，除非有不平衡的(合)力作用在它上面。点球点上的球会待在那里，直到被踢；全速奔跑的短跑运动员不需要向前的合力就能继续前进，只需要足够抵消阻力的力。</p>
      <p><b>第二定律。</b>物体的加速度与作用在它上面的合力成正比，方向相同:</p>
      <div class="eq">${tex(String.raw`F_{\text{net}} = ma`)}</div>
      <p>图中是离开起跑器的短跑运动员的受力图。重力(${f(M.W_SPRINT)} N)与跑道的法向反作用力在竖直方向上平衡，所以竖直方向没有加速度。在水平方向上，跑道对她钉鞋的摩擦力是不平衡的。质量为 ${M.SPRINT.m} kg,按模型的起始加速度 ${f(M.A0, 2)} m/s²:</p>
      <div class="eq">${tex(String.raw`F = ma = ${M.SPRINT.m} \times ${f(M.A0, 2)} = ${f(M.F_START)}\ \text{N}`)}</div>
      <p>随着她加速，合力减小:${M.T_1S} s 后为 ${f(M.F_1S)} N,${M.T_4S} s 后为 ${f(M.F_4S)} N。她的速度(蓝色)持续上升，但越来越慢。更重的运动员要得到同样的加速度，需要更大的力：这就是惯性，用质量来度量。</p>`,
    cam: { target: [ST.newton - 3.4, 3.4, 0], az: -6, el: 8, dist: 46 }, lit: 'netforce', look: {}, scene: 'newton',
    fig: "起跑的受力分析图",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "牛顿第三定律和地面反作用力", sub: "跳跃中的作用与反作用",
    body: `
      <p class="lede">运动员只有推某个东西，而它反过来推他，才能加速。反过来推的东西通常是地面。</p>
      <p><b>第三定律。</b>当物体 A 对物体 B 施加一个力时,B 对 A 施加一个大小相等、方向相反的力。这两个力作用在<i>不同的</i>物体上，所以它们永远不会相互抵消。</p>
      <p>图中，跳跃者向下推地面(蓝色);地面以同样大小的力向上推她，即<b>地面反作用力(GRF)</b>(红色)。静止站立时,GRF 等于她的重力 ${f(M.J_W)} N,合力为零。</p>
      <p>要跳起来，她推得更用力。假想的平均 GRF 为 ${M.JUMP.F} N,持续 ${M.JUMP.push} s:</p>
      <div class="eq">${tex(String.raw`F_{\text{net}} = ${M.JUMP.F} - ${f(M.J_W)} = ${f(M.J_NET)}\ \text{N} \qquad a = \frac{${f(M.J_NET)}}{${M.JUMP.m}} = ${f(M.J_A, 2)}\ \text{m/s}^2`)}</div>
      <div class="eq">${tex(String.raw`v = at = ${f(M.J_A, 2)} \times ${M.JUMP.push} = ${f(M.J_V, 2)}\ \text{m/s} \qquad h = \frac{v^2}{2g} = ${f(M.J_H, 2)}\ \text{m}`)}</div>
      <p>地球也感受到她的推力，但它的质量太大，加速度小到无法测量。同样的定律推动着游泳者(把水向后推)、赛艇运动员(桨叶划水)和短跑运动员(向后并向下蹬跑道，跑道把她向前并向上推)。</p>`,
    cam: { target: [ST.third - 0.4, 4.0, 0], az: -8, el: 8, dist: 40 }, lit: 'grf', look: {}, scene: 'third',
    fig: "跳跃中的作用与反作用",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "动量与冲量", sub: "柔软着地、僵硬着地和擒抱",
    body: `
      <p class="lede">动量是运动中的质量，改变它需要一个力作用一段时间。这段时间有多长，决定了力必须有多大。</p>
      <div class="eq">${tex(String.raw`p = mv \qquad \text{impulse} = F\,\Delta t = \Delta p`)}</div>
      <p><b>动量</b>(kg m/s)是矢量。<b>冲量</b>(N s)是力-时间图下的面积，等于动量的变化。</p>
      <p><b>着地。</b>一位 ${M.DROP.m} kg 的运动员从 ${M.DROP.h} m 高的箱子上走下，以 ${f(M.L_V, 2)} m/s 着地，需要消除 ${f(M.L_P)} kg m/s 的动量。无论她怎样着地，冲量都相同，但力不同:</p>
      ${tbl(['landing', "停下所需时间", "平均额外力"], [["僵硬，腿伸直", `${M.DROP.stiff} s`, `${f(M.F_STIFF)} N`], ["柔和，膝和髋弯曲", `${M.DROP.soft} s`, `${f(M.F_SOFT)} N`]])}
      <p>图中两条力-时间曲线围成的面积相同；弯曲关节把它分散到长 ${f(M.DROP.soft / M.DROP.stiff, 2)} 倍的时间里，所以力小 ${f(M.DROP.soft / M.DROP.stiff, 2)} 倍。同样的道理解释了护垫、软手套，以及接球时用手“缓冲”。(这些力是在体重之外的。)</p>
      <p><b>擒抱。</b>碰撞中总动量守恒。一位 ${M.TACKLE.m1} kg 的前锋以 ${M.TACKLE.v1} m/s 奔跑，遇到一位 ${M.TACKLE.m2} kg 的后卫以 ${-M.TACKLE.v2} m/s 从相反方向跑来，两人一起移动:</p>
      <div class="eq">${tex(String.raw`v = \frac{${M.TACKLE.m1}\times${M.TACKLE.v1} + ${M.TACKLE.m2}\times(${M.TACKLE.v2})}{${M.TACKLE.m1}+${M.TACKLE.m2}} = \frac{${M.T_P1} - ${-M.T_P2}}{${M.TACKLE.m1 + M.TACKLE.m2}} = ${f(M.T_V, 2)}\ \text{m/s}`)}</div>
      <p>这一对继续沿前锋的方向移动：动量更大的一方赢得这次碰撞。</p>`,
    cam: { target: [ST.landing, 5.6, 0], az: -6, el: 8, dist: 62 }, lit: 'soft', look: {}, scene: 'landing',
    fig: "相同的冲量，两种落地方式",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "抛体运动", sub: "铅球的飞行",
    body: `
      <p class="lede">铅球一旦离开手，运动员就再也不能改变它的路径。只有重力(对重的铅球来说，空气阻力很小)决定它落在哪里。</p>
      <p>把出手速度看作两个独立的部分:</p>
      <ul>
        <li><b>水平方向</b>:没有水平方向的力，所以水平速度保持不变(第一定律)。图中等时间间隔的点，在水平方向上间距相等。</li>
        <li><b>竖直方向</b>:重力始终以 ${M.G} m/s² 使铅球向下加速(第二定律),所以它上升时变慢，在顶点停止上升，下落时变快。</li>
      </ul>
      <p>一次假想的投掷，速度 ${M.SHOT.v} m/s,角度 ${M.SHOT.deg}°,出手高度 ${M.SHOT.h} m:</p>
      <div class="eq">${tex(String.raw`v_x = ${M.SHOT.v}\cos${M.SHOT.deg}^\circ = ${f(M.S_VX, 2)}\ \text{m/s} \qquad v_y = ${M.SHOT.v}\sin${M.SHOT.deg}^\circ = ${f(M.S_VY, 2)}\ \text{m/s}`)}</div>
      <p>它上升 ${f(M.S_VY, 2)} / ${M.G} = ${f(M.S_TUP, 2)} s,到达 ${f(M.S_TOP, 2)} m 的最高点，总共 ${f(M.S_T, 2)} s 后落地(解 ${M.SHOT.h} + ${f(M.S_VY, 2)}<i>t</i> − ½ × ${M.G}<i>t</i>² = 0)。射程是水平速度乘以飞行时间:</p>
      <div class="eq">${tex(String.raw`R = v_x\,t = ${f(M.S_VX, 2)} \times ${f(M.S_T, 2)} = ${f(M.S_R, 2)}\ \text{m}`)}</div>
      <p>路径是一条<b>抛物线</b>。跳远运动员的质心、投出或踢出的球，以及跳水运动员，只要空气阻力很小，都沿着一条抛物线运动。</p>`,
    cam: { target: [ST.flight, 3.0, 0], az: -6, el: 6, dist: 58 }, lit: 'gravity', look: {}, scene: 'flight',
    fig: "铅球的飞行轨迹",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "出手速度、角度和高度", sub: "是什么决定抛射体飞多远",
    body: `
      <p class="lede">出手瞬间的三件事决定了抛射体的射程：它的速度、角度和高度。速度最重要。</p>
      <p>从上一页的投掷(${M.SHOT.v} m/s,${M.SHOT.deg}°,${M.SHOT.h} m)出发，一次只改变一个因素:</p>
      ${tbl(['release', "速率 (m/s)", 'angle', "高度 (m)", "射程(m)"], M.CASES.map(c => [c.name, f(c.v, 1), `${c.deg}°`, f(c.h, 1), f(c.R, 2)]))}
      <ul>
        <li><b>速度</b>:射程大致随速度的平方增长，所以多 1 m/s 就多 ${f(M.CASES[1].R - M.CASES[0].R, 2)} m。这就是投掷者要训练爆发力的原因。</li>
        <li><b>角度</b>:出手点和落点同高时，最佳角度是 45°。出手点高于落点时，最佳角度<i>小于</i> 45°:这次投掷是 ${f(M.S_OPT, 1)}°,射程 ${f(M.S_OPT_R, 2)} m。实际中，铅球运动员的出手角度更接近 37°,因为他们在更平的角度上可以推得更快。</li>
        <li><b>高度</b>:更高的出手点使飞行更久；高个子的投掷者占一点便宜。</li>
      </ul>
      <p>跳远运动员的起跳角约为 18–22°,远低于 45°:在起跳速度下(这里假想为 ${M.LONG.v} m/s),他们在脚短暂接触地面的时间里无法产生很大的竖直速度，所以保持水平速度。起跳角 ${M.LONG.deg}°、落点同高时，质心在空中飞行 ${f(M.LONG_R, 2)} m;测得的成绩要再加上起跳板之前和落地点之后的距离。</p>`,
    cam: { target: [ST.release, 4.0, 0], az: -6, el: 6, dist: 58 }, lit: 'angle', look: {}, scene: 'release',
    fig: "射程与出手角度的关系",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "质心", sub: "平衡点；福斯贝里背越式跳高",
    body: `
      <p class="lede">质心是可以把物体的全部质量看作集中在那里的点。重力通过它起作用，在空中，无论四肢怎么动，它都沿抛物线运动。</p>
      <p>人直立时，质心大约在髋部的高度，约为身高的 55%,位于骶骨的前方。只要身体改变形状，它就会移动，而且它可以位于身体<i>之外</i>,就像在屈体或弓身时那样。各肢段的质量，占体重的比例(近似)是:</p>
      ${tbl(['segment', "占体重的份额"], M.SEG.map(([n, x]) => [n, `${Math.round(100 * x)}%`]))}
      <p><b>福斯贝里跳高。</b>跳高运动员头先过杆，背对横杆，然后弓身。头、臂和腿在杆的两侧垂在杆的下方，所以质心可以从杆<i>下面</i>通过，而身体的每个部分都从上面过去。图中，把弓起的身体建模为一条圆弧，越杆时质心在 ${M.FLOP.bar} m 的横杆下方 ${f(M.COM_BELOW * 100)} cm。运动员越过的横杆，比他们的质心曾经到达的高度还要高。</p>
      <p><b>稳定性。</b>当质心低、且位于宽阔的支撑面之上时，物体更稳定：摔跤运动员蹲下来并加宽站姿；处于预备姿势的短跑运动员把质心放在很靠前的位置，靠近支撑面的边缘，以便向前倒入跑动。</p>`,
    cam: { target: [ST.com - 2, 3.4, 0], az: -14, el: 10, dist: 44 }, lit: 'center', look: {}, scene: 'com',
    fig: "横杆下方的质心",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "碰撞和恢复系数", sub: "球有多弹，以及为什么这很重要",
    body: `
      <p class="lede">当球撞击地面、球拍或球棒时，它的一部分动能以热、声音和形变的形式损失。恢复系数 <i>e</i> 度量还剩多少弹性。</p>
      <div class="eq">${tex(String.raw`e = \frac{\text{relative speed of separation}}{\text{relative speed of approach}} \qquad \text{dropped on a fixed surface: } e = \sqrt{\frac{h_{\text{bounce}}}{h_{\text{drop}}}}`)}</div>
      <p><i>e</i> 从 0(完全非弹性：物体粘在一起，如擒抱)到 1(完全弹性：没有能量损失)。网球规则通过把球从 ${M.ITF.drop} cm 高处落到混凝土上来检验；它们必须反弹到 ${M.ITF.lo} 到 ${M.ITF.hi} cm 之间，也就是 <i>e</i> 在 ${f(M.E_LO, 2)} 到 ${f(M.E_HI, 2)} 之间。图中的球反弹 ${M.BALL.bounce} cm:</p>
      <div class="eq">${tex(String.raw`e = \sqrt{\frac{${M.BALL.bounce}}{${M.BALL.drop}}} = ${f(M.E_BALL, 2)} \qquad v_{\text{in}} = ${f(M.V_IN, 2)}\ \text{m/s} \rightarrow v_{\text{out}} = ${f(M.V_OUT, 2)}\ \text{m/s}`)}</div>
      <p>每次弹跳达到前一次高度的 <i>e</i>² = ${f(M.E_BALL ** 2, 2)}:${M.BALL.drop},然后是 ${[1, 2, 3].map(n => f(M.heightN(n))).join(', ')} cm。</p>
      <p><i>e</i> 取决于两个表面、撞击的速度和温度。壁球在比赛前要加热，因为冷的几乎不弹；红土场地给出比草地更慢、更高的弹跳；球拍的拍线、球棒的“甜区”和高尔夫球的球芯，全都是围绕它们返还多少能量来设计的。</p>`,
    cam: { target: [ST.bounce - 0.5, 2.6, 0], az: -6, el: 6, dist: 58 }, lit: 'tennis', look: {}, scene: 'bounce',
    fig: "一个网球的弹跳",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "摩擦力", sub: "静摩擦与动摩擦；抓地与打滑",
    body: `
      <p class="lede">摩擦力是两个表面之间阻碍它们相互滑动的力。运动员需要它来蹬地，有时则希望它尽可能小。</p>
      <p>静摩擦力与试图使表面滑动的力相等，直到一个极限；一旦滑动，动摩擦力大致恒定，而且略小一些:</p>
      <div class="eq">${tex(String.raw`F_{\text{static}} \le \mu_s R \qquad F_{\text{kinetic}} = \mu_k R`)}</div>
      <p>其中 <i>R</i> 是法向反作用力，μ 是这两个表面的摩擦系数。图中一位运动员推一架 ${M.SLED.m} kg 的训练雪橇(假想的系数 μ<sub>s</sub> = ${M.SLED.us},μ<sub>k</sub> = ${M.SLED.uk})。<i>R</i> = ${M.SLED.m} × ${M.G} = ${f(M.SLED_R)} N,所以:</p>
      <ul>
        <li>在推力达到 μ<sub>s</sub><i>R</i> = ${f(M.F_SMAX)} N 之前，雪橇不会动：静摩擦力随推力而增大。</li>
        <li>一旦滑动，摩擦力降到 μ<sub>k</sub><i>R</i> = ${f(M.F_K)} N。要使它以恒定速度运动，她只需要这么大的推力(第一定律：没有合力，就没有加速度)。</li>
      </ul>
      <p>摩擦力取决于表面以及它们被压在一起的力度，而不取决于接触面积。体育运动两个方向都在调节它：钉鞋、鞋钉、镁粉和橡胶鞋底提高 μ 以增加抓地力(在 μ<sub>s</sub> = ${M.SHOE.us} 的干燥球场上,${SHOE_LABEL} 在打滑之前可以侧向推出最多 ${f(M.SHOE_F)} N 的力),而滑雪板要打蜡、冰壶的冰面要刷、雪车的滑刃要抛光，以降低它。</p>`,
    cam: { target: [ST.friction, 3.6, 0], az: -6, el: 8, dist: 56 }, lit: 'fric', look: {}, scene: 'friction',
    fig: "雪橇上的摩擦",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "功、能量与功率", sub: "跳跃的能量从哪里来",
    body: `
      <p class="lede">当力使物体沿力的方向移动时，就做了功；功率是做功有多快。爆发性的运动靠的是功率。</p>
      <div class="eq">${tex(String.raw`W = Fd \qquad E_k = \tfrac12 mv^2 \qquad E_p = mgh \qquad P = \frac{W}{t} = Fv`)}</div>
      <p>以第三定律那一页的深蹲跳为例:${M.JUMP.m} kg,${M.JUMP.F} N 的地面反作用力，持续 ${M.JUMP.push} s。蹬地过程中髋部上升 ${f(M.J_D, 3)} m,所以:</p>
      <div class="eq">${tex(String.raw`W = ${M.JUMP.F} \times ${f(M.J_D, 3)} = ${f(M.W_PUSH)}\ \text{J} = \underbrace{${f(M.KE_TO)}\ \text{J}}_{E_k\ \text{at take-off}} + \underbrace{${f(M.PE_PUSH)}\ \text{J}}_{E_p\ \text{gained in the push}}`)}</div>
      <p>在空中，动能变成势能，使她再升高 ${f(M.J_H, 2)} m。蹬地的平均功率是 ${f(M.W_PUSH)} J / ${M.JUMP.push} s = ${f(M.P_AVG)} W,在起跳时(<i>Fv</i>)达到 ${f(M.P_PEAK)} W。同样的功在一半的时间内完成，功率就会加倍：这就是为什么增强式训练和奥林匹克举重训练的目标是<i>快速</i>施力。</p>
      <p>能量守恒，但改变形式。撑杆跳运动员以约 ${M.VAULT.v} m/s 助跑；如果所有这些动能都变成高度，它会使质心升高 ${f(M.VAULT_H, 1)} m(v²/2g)。再加上质心起跳时的高度，以及从杆顶推离的一推，这就是撑杆跳运动员能越过约 6 m 的原因。</p>`,
    cam: { target: [ST.work, 3.6, 0], az: -6, el: 8, dist: 46 }, lit: 'workdone', look: {}, scene: 'work',
    fig: "跳跃中的能量",
  },
  {
    kicker: "B.2.2 · IB SEHS", title: "流体力学：阻力", sub: "空气和水阻碍运动，而且速度越大，阻碍越强",
    body: `
      <p class="lede">空气和水都是流体，任何在其中运动的物体都会受到阻碍。这种阻碍就是阻力，它是自行车手、游泳运动员和滑雪者在高速运动时要对抗的主要力。</p>
      <p>阻力的方向与运动方向相反，分为三种：</p>
      <ul>
        <li><b>表面（皮肤）阻力</b>：流体沿物体表面摩擦产生；穿光滑的泳衣、剃去体毛、戴泳帽可以减小。</li>
        <li><b>形状（压差）阻力</b>：物体身后低压的尾流产生；采用<b>流线型</b>的外形并减小迎风面积可以减小。</li>
        <li><b>兴波阻力</b>：游泳时在水面制造波浪所消耗的能量；出发或转身后潜得更深可以减小。</li>
      </ul>
      <div class="eq">${tex(String.raw`F_D = \tfrac12 \rho v^2 C_D A`)}</div>
      <p>ρ 是流体的密度（空气 ${M.RHO} kg/m³；水大约是它的 800 倍），<i>v</i> 是相对于流体的速率，<i>C</i><sub>D</sub> 是阻力系数（取决于形状），<i>A</i> 是迎风面积。阻力与速率的<b>平方</b>成正比。以一位假设的自行车手在 ${M.V_RIDE} m/s 时为例：</p>
      ${tbl(['position', "C<sub>D</sub>A (m²)", "阻力 (N)", "功率与阻力(W)"], [['upright', M.CDA.upright, f(M.D_UP, 1), f(M.P_UP)], ['tucked', M.CDA.tuck, f(M.D_TUCK, 1), f(M.P_TUCK)]])}
      <p>所需功率等于阻力乘以速率，因此与速率的<b>立方</b>成正比。这里压低身体可节省 ${f(M.P_UP - M.P_TUCK)} W，这就是车手要俯身、穿紧身骑行服、结伴骑行的原因：<b>跟骑</b>在另一名车手的尾流中，阻力会大幅减小。</p>`,
    cam: { target: [ST.drag + 0.5, 3.0, 0], az: -6, el: 8, dist: 66 }, lit: 'dragf', look: {}, scene: 'drag',
    fig: "自行车手受到的阻力",
  },
  {
    kicker: "B.2.2 · IB SEHS HL", title: "浮力、升力与马格努斯效应", sub: "漂浮、飞行与让球拐弯",
    body: `
      <p class="lede">流体还能对物体施加侧向和向上的力。游泳者因此能漂浮，铁饼因此能滑翔，旋转的球因此会拐弯。</p>
      <p><b>浮力。</b>流体中的物体会受到向上的力，大小等于它排开的流体的重力（阿基米德原理）。肺里吸满空气会让游泳者浮得更高。浮力通过<b>浮心</b>（在胸部）起作用，重力通过质心（靠近髋部）起作用，所以双腿容易下沉，身体因此发生转动：这是需要有力打腿的原因之一。</p>
      <p><b>升力</b>与气流方向垂直。以一定<b>迎角</b>投出的铁饼或标枪会把空气向下偏转，自己则被向上推（第三定律），飞行距离因此变长；跳台滑雪运动员把身体展开成 V 形，也是同样的原因。升力与阻力的形式相同，为 ½ρ<i>v</i>²<i>C</i><sub>L</sub><i>A</i>。</p>
      <p><b>马格努斯效应。</b>旋转的球会带着空气一起转动，于是离开球的气流向一侧偏转，球则被推向另一侧（第三定律）。球被推向其表面运动方向与迎面气流方向相同的那一侧。上旋球使网球下坠；后旋球使高尔夫球上升；侧旋球使任意球拐弯。</p>
      <p>在图中（从上方俯视，数值为假设）一个 ${M.KICK.m} kg 的球以 ${M.KICK.v} m/s 的速度被踢出并带有侧旋。取 <i>C</i><sub>L</sub> = ${M.KICK.cl}：</p>
      <div class="eq">${tex(String.raw`F = \tfrac12 \rho C_L A v^2 = \tfrac12 \times ${M.RHO} \times ${M.KICK.cl} \times ${f(M.K_A, 4)} \times ${M.KICK.v}^2 = ${f(M.K_F, 2)}\ \text{N} \qquad a = \frac{F}{m} = ${f(M.K_ACC, 1)}\ \text{m/s}^2`)}</div>
      <p>球飞行 ${M.KICK.dist} m 需要 ${f(M.K_T, 1)} s，在这段时间里它被弯出 ½<i>at</i>² = ${f(M.K_BEND, 1)} m：球从人墙外侧踢出，又拐回到目标上；如果不旋转，它就会偏出。</p>`,
    cam: { target: [ST.magnus - 0.5, 4.4, 0], az: -4, el: 8, dist: 56 }, lit: 'magnusf', look: {}, scene: 'magnus',
    fig: "任意球上的马格努斯效应",
  },
  {
    kicker: "B.2.3 · IB SEHS", title: "动作分析", sub: "阶段划分、视频分析与测力台",
    body: `
      <p class="lede">生物力学专家把一项技能分成几个阶段，逐一测量，再把运动员与良好技术的模型相比较。主要有两种测量工具：视频和测力台。</p>
      <p><b>阶段。</b>大多数技能可分为<b>准备</b>（后摆、助跑、起跳前的下蹲）、<b>执行</b>（动作本身）和<b>恢复</b>（随挥、落地）。分别分析它们，就能看出力在哪里产生、在哪里损失。</p>
      <p><b>视频分析</b>拍摄动作，常常在关节上贴标记点，再逐帧测量角度、位移和速度。帧率会限制它的精度：在每秒 ${M.FPS[0]} 帧时，以 ${M.SPRINT.vmax} m/s 奔跑的短跑运动员每帧之间移动 ${f(100 * M.FRAME_MOVE[0])} cm；在每秒 ${M.FPS[1]} 帧时，则是 ${f(100 * M.FRAME_MOVE[1], 1)} cm。一台摄像机只能得到二维数据，即一个平面内的数据；几台摄像机合起来才能得到三维数据。</p>
      <p><b>测力台</b>每秒多次测量地面反作用力。图中是一位假设的 ${M.CMJ.m} kg 运动员的反向跳，力以体重为单位：</p>
      ${tbl(['phase', "从(s)", "到(s)"], M.PHASES.map(p => [p.name, f(p.from, 2), f(p.to, 2)]))}
      <p>在体重线以下，她向下加速；在体重线以上，她向上加速。从起点开始累加 (F − W) × Δt，就得到净冲量，再除以质量就得到起跳速度：${f(M.CMJ_V, 2)} m/s，因此跳跃高度为 ${f(M.CMJ_V, 2)}² / (2 × ${M.G}) = ${f(100 * M.CMJ_H)} cm，腾空时间为 ${f(M.CMJ_FT, 2)} s。峰值力是体重的 ${f(M.PEAK_BW, 1)} 倍。</p>
      <p>教练也用同样的数据来发现双腿之间的不对称、跟踪疲劳程度，并判断运动员是否可以伤愈复出。</p>`,
    cam: { target: [ST.analysis + 1.5, 2.8, 0], az: -6, el: 8, dist: 60 }, lit: 'trace', look: {}, scene: 'analysis',
    fig: "一条测力台曲线",
  },
];

const jf = s => [['phase', jump(s).name], ['force', `${f(jump(s).F)} N`]];
export const PLATES = {
  legs: { text: "这次跑步的每一段都是一个矢量：有大小，也有方向。首尾相接地相加，就得到位移。", facts: () => M.LEGS.map(([x, y], i) => [`leg ${i + 1}`, `${Math.abs(x || y)} m ${x > 0 ? 'east' : x < 0 ? 'west' : 'north'}`]) },
  distance: { text: "路程：路径的长度，是标量。", facts: () => [["全程", `${M.DIST} m`], ["平均速度", `${f(M.SPEED_AVG, 1)} m/s`]] },
  displacement: { text: "位移：从起点到终点的直线，是矢量。", facts: () => [["全程", `${M.DISP} m 向北`], ["平均速度", `向北 ${f(M.VEL_AVG, 1)} m/s`]] },
  runner: { text: "从上方看到的边锋球员（假设）。", facts: () => [['time', `${M.RUN_S} s`]] },
  lane: { text: "100 m 的跑道，每 10 m 做一个标记；经过每个标记时显示分段用时。", facts: () => [["最初 10 m", `${f(M.SPLITS[0].split, 2)} s`], ["最后 10 m", `${f(M.SPLITS[9].split, 2)} s`]] },
  sprinter: { text: "一位假设的精英短跑运动员：v = vmax(1 − e^(−t/τ))。", facts: s => [['time', `${f(Math.min(sprintT(s), M.T100), 2)} s`], ['position', `${f(Math.min(M.xAt(sprintT(s)), 100), 1)} m`]] },
  velocity: { text: "速度随时间变化：斜率是加速度，面积是跑过的路程。", facts: s => [['velocity', `${f(M.vAt(sprintT(s)), 2)} m/s`], ['acceleration', `${f(M.aAt(sprintT(s)), 2)} m/s²`]] },
  ground: { text: "跑道向上推（支持力），也向前推（对钉鞋的摩擦力）。", facts: () => [["法向反作用力", `${f(M.W_SPRINT)} N`]] },
  athlete: { text: `这位短跑运动员，${M.SPRINT.m} kg。`, facts: () => [['weight', `${f(M.W_SPRINT)} N`], ['inertia', "由她的质量决定"]] },
  netforce: { text: "向前的非平衡力。F = ma：她接近最大速度时，这个力会变小。", facts: () => [["起初", `${f(M.F_START)} N`], [`${M.T_1S} 秒后`, `${f(M.F_1S)} N`], [`${M.T_4S} 秒后`, `${f(M.F_4S)} N`]] },
  weightreaction: { text: "重力和支持力：二者平衡，所以竖直方向没有加速度。", facts: () => [['each', `${f(M.W_SPRINT)} N`]] },
  vel: { text: "她的速度，在有净力作用时不断增大。", facts: () => [["最高速度", `${M.SPRINT.vmax} m/s`]] },
  floor: { text: "地面：它对运动员的推力与运动员对它的推力大小完全相等，方向相反。", facts: jf },
  jumper: { text: `一位 ${M.JUMP.m} kg 的运动员在做深蹲跳（假设的数值）。`, facts: () => [['weight', `${f(M.J_W)} N`], ["跳跃高度", `${f(M.J_H, 2)} m`]] },
  grf: { text: "地面反作用力：地面对运动员的力。大于体重时，她向上加速。", facts: s => [['now', `${f(jump(s).F)} N`], ['net', `${f(jump(s).F - (jump(s).F > 0 ? M.J_W : 0))} N`]] },
  onground: { text: "运动员对地面的推力：与地面反作用力大小相等、方向相反，作用在地面上。", facts: s => [['now', `${f(jump(s).F)} N，向下`]] },
  jweight: { text: "重力：地球对运动员的拉力，保持不变。", facts: () => [['weight', `${f(M.J_W)} N`]] },
  stiff: { text: "僵硬的落地使身体在很短时间内停下来，所以力很大。", facts: () => [['time', `${M.DROP.stiff} s`], ["平均额外力", `${f(M.F_STIFF)} N`], ['impulse', `${f(M.L_P)} N s`]] },
  soft: { text: "柔和的落地会弯曲关节，把同样的冲量分散到更长的时间里。", facts: () => [['time', `${M.DROP.soft} s`], ["平均额外力", `${f(M.F_SOFT)} N`], ['impulse', `${f(M.L_P)} N s`]] },
  thrower: { text: "投掷者：铅球的整个飞行轨迹在出手时就已决定。", facts: () => [['speed', `${M.SHOT.v} m/s`], ['angle', `${M.SHOT.deg}°`], ['height', `${M.SHOT.h} m`]] },
  path: { text: "飞行路径，一条抛物线。相等时间间隔的点在水平方向上间距相等。", facts: () => [['range', `${f(M.S_R, 2)} m`], ["飞行时间", `${f(M.S_T, 2)} s`], ['peak', `${f(M.S_TOP, 2)} m`]] },
  shot: { text: `${M.SHOT.m} kg 的铅球。`, facts: s => { const p = M.shotAt(shotT(s)); return [['time', `${f(shotT(s), 2)} s`], ['position', `水平 ${f(p.x, 1)} m，向上 ${f(Math.max(p.y, 0), 1)} m`]]; } },
  svel: { text: "速度及其水平和竖直分量。", facts: s => { const p = M.shotAt(shotT(s)); return [['horizontal', `${f(p.vx, 2)} m/s（不变）`], ['vertical', `${f(p.vy, 2)} m/s`]]; } },
  gravity: { text: "重力，是飞行中唯一的力：它使竖直速度每秒改变 9.81 m/s。", facts: () => [['weight', `${f(M.SHOT.m * M.G, 1)} N`], ['acceleration', `${M.G} m/s² 向下`]] },
  ghosts: { text: "同样的投掷，分别以 30° 和 45° 出手。", facts: () => [['30°', `${f(M.rangeOf(M.SHOT.v, 30, M.SHOT.h), 2)} m`], ['45°', `${f(M.rangeOf(M.SHOT.v, 45, M.SHOT.h), 2)} m`]] },
  optimum: { text: "从高于地面处出手时，最佳角度小于 45°。", facts: () => [['optimum', `${f(M.S_OPT, 1)}°`], ['range', `${f(M.S_OPT_R, 2)} m`]] },
  angle: { text: "出手角度在变化；速度和高度保持不变。", facts: s => { const d = M.sweepDeg(M.U(s, 'release')); return [['angle', `${f(d)}°`], ['range', `${f(M.rangeOf(M.SHOT.v, d, M.SHOT.h), 2)} m`]]; } },
  bar: { text: "横杆，从端面看。", facts: () => [['height', `${M.FLOP.bar} m`]] },
  arch: { text: "拱起的身体：头和双腿在横杆两侧下垂于杆下。", facts: () => [["被建模为", "一段圆弧"]] },
  center: { text: "质心：它在空中沿抛物线运动，在这里从横杆下方经过。", facts: () => [["在越过时", `向上 ${f(M.COM_Y, 2)} m`], ["在横杆下方", `${f(M.COM_BELOW * 100)} cm`]] },
  stander: { text: "直立时，质心靠近髋部。", facts: () => [['about', "身高的 55%"]] },
  ruler: { text: "网球的回弹测试：从混凝土地面上方落下，测量到球的底部。", facts: () => [['drop', `${M.ITF.drop} cm`], ["允许的回弹", `${M.ITF.lo}–${M.ITF.hi} cm`]] },
  tennis: { text: "球：每次弹跳只能回复一部分速率。", facts: () => [['e', f(M.E_BALL, 2)], ["入射速度，出射速度", `${f(M.V_IN, 2)}, ${f(M.V_OUT, 2)} m/s`]] },
  heights: { text: "高度随时间变化：每次弹跳的高度是上一次的 e² 倍。", facts: () => [1, 2, 3].map(n => [`bounce ${n}`, `${f(M.heightN(n))} cm`]) },
  turf: { text: "表面；它与雪橇底部共同决定 μ。", facts: () => [['μs', `${M.SLED.us}`], ['μk', `${M.SLED.uk}`]] },
  sled: { text: `一个 ${M.SLED.m} kg 的雪橇。`, facts: () => [["法向反作用力", `${f(M.SLED_R)} N`]] },
  push: { text: "运动员的推力。", facts: s => [['now', `${f(M.pushAt(M.U(s, 'friction')))} N`]] },
  fric: { text: "摩擦力：静止时等于推力，滑动时则取动摩擦力的值。", facts: s => [['now', `${f(M.frictionAt(M.U(s, 'friction')))} N`], ['state', M.slipAt(M.U(s, 'friction')) ? 'kinetic' : 'static']] },
  limits: { text: "最大静摩擦力和动摩擦力。", facts: () => [["μs R", `${f(M.F_SMAX)} N`], ["μk R", `${f(M.F_K)} N`]] },
  wjumper: { text: "第三定律那一页的深蹲跳。", facts: () => [["起跳速度", `${f(M.J_V, 2)} m/s`], ["推蹬距离", `${f(M.J_D, 3)} m`]] },
  workdone: { text: "地面反作用力做的功：力 × 距离。", facts: () => [['work', `${f(M.W_PUSH)} J`], ["平均功率", `${f(M.P_AVG)} W`]] },
  ke: { text: "动能：½mv²。", facts: () => [["在起跳时", `${f(M.KE_TO)} J`]] },
  pe: { text: "从下蹲最低点起获得的势能：mgh。", facts: () => [["在起跳时", `${f(M.PE_PUSH)} J`], ["最高点", `${f(M.PE_PUSH + M.PE_TOP)} J`]] },
  cyclist: { text: "车手压低身体：迎风面积更小，C<sub>D</sub>A 更小。", facts: () => [["C<sub>D</sub>A", `${M.CDA.tuck} m²`]] },
  bike: { text: "自行车；车轮和曲柄随速度转动。", facts: s => [['speed', `${f(M.rideV(M.U(s, 'drag')), 1)} m/s`]] },
  dragf: { text: "压低身体时的阻力：½ρv²C<sub>D</sub>A。速率加倍，阻力变为四倍。", facts: s => { const v = M.rideV(M.U(s, 'drag')); return [['speed', `${f(v, 1)} m/s`], ['drag', `${f(M.dragOf(M.CDA.tuck, v), 1)} N`], ['power', `${f(M.dragOf(M.CDA.tuck, v) * v)} W`]]; } },
  upright: { text: "同一名骑手坐直身体。", facts: s => { const v = M.rideV(M.U(s, 'drag')); return [['drag', `${f(M.dragOf(M.CDA.upright, v), 1)} N`]]; } },
  speed: { text: "速度：穿过静止空气的速率。", facts: s => [['speed', `${f(M.rideV(M.U(s, 'drag')), 1)} m/s`]] },
  wall: { text: "防守人墙。", facts: () => [['distance', `${M.WALL} m`], ["球越过它", `向侧面 ${f(-M.K_WALL_Y, 1)} m`]] },
  goal: { text: "球门。", facts: () => [['width', `${2 * M.GOAL_HALF} m`]] },
  straight: { text: "没有旋转时，球会沿发射方向笔直飞出。", facts: () => [["偏离目标", `距中心 ${f(M.K_BEND, 1)} m`]] },
  kick: { text: "旋转的球及其弯曲的路径。", facts: () => [['speed', `${M.KICK.v} m/s`], ['bend', `${f(M.K_BEND, 1)} m`]] },
  magnusf: { text: "马格努斯力，与路径垂直，指向表面运动方向与迎面气流相同的那一侧。", facts: () => [['force', `${f(M.K_F, 2)} N`], ["侧向加速度", `${f(M.K_ACC, 1)} m/s²`]] },
  kvel: { text: "球的速度。", facts: () => [['speed', `${M.KICK.v} m/s`]] },
  plate: { text: "测力台：硬质平板下装有应变片或压电传感器。", facts: () => [['measures', "地面反作用力"]] },
  cmjumper: { text: `一位 ${M.CMJ.m} kg 的运动员做反向跳（假设的曲线）。`, facts: () => [["跳跃高度", `${f(100 * M.CMJ_H)} cm`]] },
  trace: { text: "力随时间变化。体重线以上的面积减去体重线以下的面积，就是净冲量。", facts: () => [["起跳速度", `${f(M.CMJ_V, 2)} m/s`], ["飞行时间", `${f(M.CMJ_FT, 2)} s`], ['peak', `${f(M.PEAK_BW, 1)} × 体重`]] },
  bodyweight: { text: "体重线。", facts: () => [["体重", `${f(M.CMJ_W)} N`]] },
};
