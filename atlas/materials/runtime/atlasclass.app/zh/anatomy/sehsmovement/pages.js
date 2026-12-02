// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const range = r => `${r[0]}° 至 ${r[1]}°`;
const FX = [2, 4, 6, 8, 10];

export const PAGES = [
  {
    kicker: "第 10 章", title: "运动与杠杆", sub: "平面、关节与身体的杠杆",
    body: `
      <p class="lede">要精确地描述一个动作，每个人都得从同一个姿势出发，使用同样的词。这个姿势就是<b>解剖学姿势</b>：直立，面朝前方，双脚并拢，双臂放在身体两侧，<b>掌心向前</b>。</p>
      <p>每个方位术语都描述一个部位相对于另一个部位的位置，就好像身体处在这个姿势，不管它实际上在做什么。它们是成对的反义词：</p>
      ${tbl(['term', 'means', 'example'], M.DIRS.map(d => [d.pair.join(' / '), d.is, d.ex]))}
      <p>近端和远端用于四肢；上和下用于头部和躯干。再列出几对：</p>
      ${tbl(['term', 'means'], M.MORE_DIRS)}
      <p>本章先说明身体运动所在的面和各关节处的运动，然后把骨骼和肌肉当作<b>杠杆</b>：肌肉拉动骨骼，骨骼绕着关节转动。</p>`,
    cam: { target: [ST.position, 4.8, 0], az: 28, el: 10, dist: 34 }, lit: 'dirs', look: {}, scene: 'position',
    fig: "解剖学姿势",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "平面与轴", sub: "穿过身体的三个切面，以及运动所绕的轴线",
    body: `
      <p class="lede">三个相互垂直的假想<b>面</b>穿过身体。大多数运动发生在其中某一个面内，绕着与该面垂直的<b>轴</b>转动。</p>
      ${tbl(['plane', "把身体分为", 'axis', 'movements'], M.PLANES.map(p => [p.name, p.divides, p.axis, p.moves]))}
      <p>图中依次讲解每个面：手臂向前抬起发生在<b>矢状</b>面，绕着穿过两肩的左右向轴转动；手臂向侧面抬起发生在<b>额状</b>面，绕着前后向轴转动；整个身体绕着竖直轴在<b>横断</b>面内旋转。</p>
      ${tbl(['plane', "运动中的例子"], M.PLANES.map(p => [p.name, p.ex]))}
      <p>实际的运动动作往往结合多个面：网球发球三个面都用到。一次分析一个关节，问题就容易处理。</p>`,
    cam: { target: [ST.planes, 4.8, 0], az: 36, el: 16, dist: 40 }, lit: 'axis', look: {}, scene: 'planes',
    fig: "平面与轴",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "屈与伸", sub: "弯曲和伸直，在矢状面内",
    body: `
      <p class="lede"><b>屈</b>减小关节处的角度；<b>伸</b>增大它，回到解剖学姿势的方向。两者都发生在矢状面内。</p>
      ${tbl(['term', 'means'], M.MOVES.filter(m => ["屈", "扩展", "背屈", "跖屈"].includes(m.name)).map(m => [m.name, m.is]))}
      <p>图中从侧面观察，依次经过四个关节。这些角度是从解剖学姿势算起的典型范围，不是每个人都能达到的极限：</p>
      ${tbl(['movement', 'joint', "典型范围"], M.SAGITTAL.map(j => [j.name, j.joint, j.key === 'ankle' ? `${-j.range[0]}° 跖屈至 ${j.range[1]}° 背屈` : `屈 0° 至 ${j.range[1]}°`]))}
      <p>在肩部，屈使手臂向前抬起；在膝部，屈使脚跟靠近臀部。在踝部，术语有所不同：把脚背向小腿方向抬起是<b>背屈</b>，把脚趾指出去，如踮起脚尖，是<b>跖屈</b>。</p>
      <p>踢球动作按顺序展示了这一对：腿向后摆时膝关节屈，向前摆过时则伸。</p>`,
    cam: { target: [ST.flex, 4.8, 0], az: 0, el: 6, dist: 32 }, lit: 'flexbody', look: {}, scene: 'flex',
    fig: "屈与伸",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "外展、旋转与环转", sub: "远离正中线、绕长轴、画圆锥",
    body: `
      <p class="lede">额状面内的运动使肢体离开或回到身体的正中线；旋转则使身体某一部分绕自身的长轴转动。</p>
      ${tbl(['term', 'means'], M.MOVES.filter(m => ["外展", "内收", "转动", "环转"].includes(m.name)).map(m => [m.name, m.is]))}
      <p>图中从正面观察：</p>
      ${tbl(['movement', "典型范围"], M.FRONTAL.map(j => [j.name, j.key === 'neckrot' ? `各向约 ${j.range[1]}°` : j.key === 'circum' ? "转满一圈" : range(j.range)]))}
      <p>肩部<b>外展</b>使手臂向侧面抬起，如开合跳；<b>内收</b>使它回到原位。头部的旋转是在横断面内绕竖直轴转动。<b>环转</b>并不是新的方向：它把屈、外展、伸和内收串联起来，使手画出一个圆，手臂扫出一个圆锥。它需要球窝关节，如肩关节或髋关节，或者能在两个面内运动的关节。</p>`,
    cam: { target: [ST.abduct, 5.2, 0], az: 18, el: 10, dist: 34 }, lit: 'abbody', look: {}, scene: 'abduct',
    fig: "外展与环转",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "更多动作术语", sub: "前臂、足和肩带",
    body: `
      <p class="lede">有些关节有自己独特的运动，也有自己的名称。</p>
      ${tbl(['movement', 'means'], M.OTHER.map(o => [o.name, o.is]))}
      <p>图中肘部弯曲到 90°，这样就能看清前臂的转动。手掌向上时前臂<b>旋后</b>（像手托着汤）；手掌向下时则是<b>旋前</b>。桡骨越过尺骨滚动来完成这个动作，所以这是肘部和腕部的旋转，不是肩部的。</p>
      <p>脚底向内转时，足<b>内翻</b>，这是大多数踝关节扭伤背后的动作；向外转时则是<b>外翻</b>。肩带在耸肩时<b>上提</b>，放下时<b>下沉</b>。</p>
      ${tbl(['term', 'means'], M.MORE_MOVES)}`,
    cam: { target: [ST.other, 4.8, 0], az: 24, el: 14, dist: 32 }, lit: 'otbody', look: {}, scene: 'other',
    fig: "旋前、内翻、上提",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "分析一个动作：深蹲", sub: "逐个关节，逐个阶段",
    body: `
      <p class="lede">运动分析要为每个关节、每个阶段指出动作、动作所在的面，以及驱动它的肌肉。</p>
      ${tbl(['joint', "下蹲", "起身", 'plane', "主要肌肉"], M.SQUAT.map(j => [j.joint, j.down, j.up, j.plane, j.agonist]))}
      <p>在这个示意的深蹲中，最低位置时髋屈 ${M.SQ.hip}°，膝屈 ${M.SQ.knee}°，踝背屈 ${M.SQ.ankle}°。三个关节都在矢状面内运动，所以像图中那样从侧面观察，就能看到整个动作。</p>
      <p>下蹲时，将要伸直关节的肌肉在负荷下被拉长：这是控制下降的<b>离心</b>收缩。起身时，同样的肌肉缩短：这是<b>向心</b>收缩。屈是重力完成的；伸肌在两个阶段都在工作。</p>
      <p>手臂向前伸（肩屈），使质心在髋部后移时仍保持在双脚上方。</p>`,
    cam: { target: [ST.squat, 4.6, 0], az: 0, el: 6, dist: 32 }, lit: 'joints', look: {}, scene: 'squat',
    fig: "一次深蹲",
  },
  {
    kicker: "B.1.1 · IB SEHS HL", title: "人体测量学与人机工程设计", sub: "测量人体，使器材与人相适应",
    body: `
      <p class="lede"><b>人体测量学</b>是测量身体的大小和比例：身高、肢体长度、伸展范围、围度。<b>人类工效学</b>用这些测量数据来设计适合使用者的器材、服装和空间。</p>
      <p>人群中的身体尺寸通常服从正态分布，所以用<b>百分位数</b>表示：第 5 百分位数就是有 5% 的人低于的那个值。对于平均身高 ${M.STAT.mean} cm、标准差 ${M.STAT.sd} cm 的一个假设人群：</p>
      ${tbl(['percentile', ...M.PCTS.map(p => `${p}th`)], [['z', ...M.PCTS.map(p => f(M.Z[p], 3))], ["身高(cm)", ...M.PCTS.map(p => f(M.statureAt(p), 1))]])}
      <div class="eq">${tex(String.raw`x = \mu + z\sigma = ${M.STAT.mean} + (${f(M.Z[95], 3)})(${M.STAT.sd}) = ${f(M.statureAt(95), 1)}\ \text{cm}`)}</div>
      <p>设计者通常以适合<b>第 5 到第 95 百分位数</b>为目标，即 90% 的使用者：门洞按高个子使用者来定尺寸（净空），操作件或搁板按矮个子来定（够得到）。一种尺寸无法适合所有人时，设计就做成<b>可调节</b>的，比如汽车座椅或划船机的脚踏板。</p>
      <p>在体育中，自行车座是根据骑行者的裆长来调的。一条常用的经验法则是，把车座顶部放在五通中心上方 ${M.SEAT.k} × 裆长处：裆长 ${M.SEAT.inseam} cm 时，${M.SEAT.k} × ${M.SEAT.inseam} = ${f(M.SEAT_CM, 1)} cm。球拍握把尺寸、鞋楦和少年器材（更短的球棒、更小的球、更低的球网）则是另外一些人体测量学的选择。</p>`,
    cam: { target: [ST.anthro - 1, 5.2, 0], az: 0, el: 6, dist: 64 }, lit: 'range', look: {}, scene: 'anthro',
    fig: "五种身高",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "杠杆的三个类别", sub: "支点、阻力和动力，三种排列顺序",
    body: `
      <p class="lede"><b>杠杆</b>是绕一个固定点，即<b>支点</b>转动的刚性杆。在一处施加的<b>动力</b>使另一处的<b>阻力</b>（负荷）移动。在身体中，骨骼是杆，关节是支点，肌肉提供动力；阻力是身体该部分的重力加上它拿着的任何东西。</p>
      <p>三者中哪一个居中，决定了杠杆的类别：</p>
      ${tbl(['class', 'arrangement', "在身体之内", "在身体之外"], M.CLASSES.map(c => [c.name, c.order, c.body, c.other]))}
      <p>一种记忆方法：<b>${M.MNEMONIC}</b>。</p>
      <p>图中每根杠杆依次绕着自己的支点摆动：红色箭头是动力，蓝色箭头和方块是阻力。身体中的大多数杠杆是第三类杠杆，肌肉附着在靠近关节的位置。</p>`,
    cam: { target: [ST.classes, 6.4, 0], az: 0, el: 4, dist: 52 }, lit: 'first', look: {}, scene: 'classes',
    fig: "三个类别",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "机械利益", sub: "动力臂除以阻力臂",
    body: `
      <p class="lede">每个力都以一个<b>力矩</b>使杠杆转动：力 × 它到支点的垂直距离。这个距离就是力的<b>力臂</b>：动力的是<b>动力臂</b>，阻力的是<b>阻力臂</b>。两个力矩相等时，杠杆平衡：</p>
      <div class="eq">${tex(String.raw`\text{effort} \times \text{effort arm} = \text{load} \times \text{load arm}`)}</div>
      <p><b>机械利益</b>比较的是两个力臂：</p>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{\text{effort arm}}{\text{load arm}} = \frac{\text{load}}{\text{effort}}`)}</div>
      <p>图中，一个支点沿着 ${M.BEAM.len * M.BEAM.cm} cm 长的杆滑动，杆的一端有 ${M.BEAM.load} N 的阻力：</p>
      ${tbl(["阻力臂(cm)", "动力臂(cm)", 'MA', "动力(N)"], FX.map(x => [f(x * M.BEAM.cm), f((M.BEAM.len - x) * M.BEAM.cm), f(M.maAt(x), 2), f(M.effortAt(x), 1)]))}
      <p>MA 大于 1 时，小的动力就能移动大的阻力，但动力移动的距离要比阻力更远。MA 小于 1 时，动力必须比阻力大，但阻力移动得比动力作用点更远、更快：这换来了<b>速度和活动幅度</b>。第二类杠杆的 MA 总是大于 1，第三类杠杆的 MA 总是小于 1，第一类杠杆的 MA 则可大可小。</p>`,
    cam: { target: [ST.ma, 4.2, 0], az: 0, el: 8, dist: 46 }, lit: 'fulcrum', look: {}, scene: 'ma',
    fig: "一个滑动的支点",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "第一类：点头", sub: "头骨在寰椎上保持平衡",
    body: `
      <p class="lede">颅骨在第一颈椎，即寰椎上摆动，位置在<b>寰枕关节</b>：这就是支点。头部的质心在它的前方，所以头部的重力（阻力）使脸有向下倾的趋势。颈部的伸肌向下拉颅骨后部（动力），把头托住。支点居中：第一类杠杆。</p>
      <p>取假设但符合实际的尺寸：一个 ${M.NECK.kg} kg 的头，重力作用在关节前方 ${M.NECK.load} cm 处，伸肌作用在关节后方 ${M.NECK.effort} cm 处。</p>
      <div class="eq">${tex(String.raw`W = mg = ${M.NECK.kg} \times ${M.G} = ${f(M.NECK_W, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.NECK.effort} = ${f(M.NECK_W, 1)} \times ${M.NECK.load} \;\Rightarrow\; E = ${f(M.NECK_E, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.NECK.effort}}{${M.NECK.load}} = ${f(M.NECK_MA)}`)}</div>
      <p>肱三头肌伸直肘部是另一个第一类杠杆：肘关节位于肱三头肌止于鹰嘴的位置与手中的阻力之间。它的动力臂很短，所以 MA 小于 1。</p>`,
    cam: { target: [ST.neck, 2.6, 0], az: 0, el: 6, dist: 44 }, lit: 'extensors', look: {}, scene: 'neck',
    fig: "颈部上的头",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "第二类：踮起脚尖", sub: "脚绕着前脚掌转动",
    body: `
      <p class="lede">在提踵时，脚以<b>前脚掌</b>为支点转动（支点）。体重通过踝关节向下作用（阻力），腓肠肌和比目鱼肌通过跟腱向上拉脚跟（动力）。阻力居中：第二类杠杆。</p>
      <p>对一位假设的 ${M.CALF.kg} kg 运动员单脚站立，踝关节在前脚掌后方 ${M.CALF.load} cm，跟腱止点在前脚掌后方 ${M.CALF.effort} cm：</p>
      <div class="eq">${tex(String.raw`W = ${M.CALF.kg} \times ${M.G} = ${f(M.CALF_W)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.CALF.effort} = ${f(M.CALF_W)} \times ${M.CALF.load} \;\Rightarrow\; E = ${f(M.CALF_E, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.CALF.effort}}{${M.CALF.load}} = ${f(M.CALF_MA, 2)}`)}</div>
      <p>动力臂总是比阻力臂长，所以 MA 大于 1：小腿肌肉能抬起比自身拉力更大的阻力。代价是距离：脚跟必须比踝关节升得更高。</p>
      <p>这是简化的教科书模型；生物力学专家也会把踝关节当作支点来分析同一个动作，但通常教的版本把它当作第二类杠杆。</p>`,
    cam: { target: [ST.calf, 3.2, 0], az: 0, el: 8, dist: 40 }, lit: 'calfmuscle', look: {}, scene: 'calf',
    fig: "提踵",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "第三类：肱二头肌弯举", sub: "大的力用来换取速度和范围",
    body: `
      <p class="lede">肘是支点，肱二头肌拉着它下方不远处的桡骨（动力），手中的重物是阻力。动力居中：第三类杠杆，这是身体中最常见的一种。</p>
      <p>取假设的尺寸：一个 ${M.CURL.kg} kg 的哑铃握在离肘 ${M.CURL.load} cm 处，肱二头肌止点离肘 ${M.CURL.effort} cm，前臂保持水平：</p>
      <div class="eq">${tex(String.raw`W = ${M.CURL.kg} \times ${M.G} = ${f(M.CURL_W, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.CURL.effort} = ${f(M.CURL_W, 1)} \times ${M.CURL.load} \;\Rightarrow\; E = ${f(M.CURL_E)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.CURL.effort}}{${M.CURL.load}} = ${f(M.CURL_MA, 3)}`)}</div>
      <p>肱二头肌的拉力是哑铃重力的 ${f(M.CURL_E / M.CURL_W, 2)} 倍（不计前臂自身的重力）。好处体现在图中的两条弧线上：肘从 ${M.CURL_ANG[0]}° 屈到 ${M.CURL_ANG[1]}° 时，手移动的距离是止点的 ${f(M.CURL_SPEED, 2)} 倍，用时相同，所以速度是止点的 ${f(M.CURL_SPEED, 2)} 倍。肌肉短短的一次收缩，变成手长而快的一次挥扫：这正是投掷或挥拍所需要的。</p>
      <p>力臂是垂直距离，所以会随关节角度变化；这些数值在前臂水平、肱二头肌竖直向上拉时成立。</p>`,
    cam: { target: [ST.curl, 7, 0], az: 0, el: 6, dist: 58 }, lit: 'biceps', look: {}, scene: 'curl',
    fig: "一次肱二头肌弯举",
  },
];

const pct = p => ({ text: `一个假设的身高分布的第 ${p} 百分位数。`, facts: () => [['stature', `${f(M.statureAt(p), 1)} cm`], ['z', f(M.Z[p], 3)]] });
export const PLATES = {
  posbody: { text: "解剖学姿势：所有方位术语和运动术语的参考姿势。", facts: () => [['palms', 'forward'], ['feet', "并拢，面朝前"]] },
  dirs: { text: "成对的方位术语，从解剖学姿势来读。", facts: () => M.DIRS.map(d => [d.pair.join(' / '), d.is]) },
  plbody: { text: "身体，每次在一个面内运动。", facts: () => M.PLANES.map(p => [p.name, p.ex]) },
  sagittal: { text: "矢状面把身体分成左和右。", facts: () => [['axis', M.PLANES[0].axis], ['movements', M.PLANES[0].moves]] },
  frontal: { text: "额状面把身体分成前和后。", facts: () => [['axis', M.PLANES[1].axis], ['movements', M.PLANES[1].moves]] },
  transverse: { text: "横断面把身体分成上和下。", facts: () => [['axis', M.PLANES[2].axis], ['movements', M.PLANES[2].moves]] },
  axis: { text: "运动所绕的轴，与运动所在的面垂直。", facts: () => M.PLANES.map(p => [p.name, p.axis]) },
  flexbody: { text: "屈和伸，从侧面观察。", facts: s => { const t = M.flexAt(s); return [['joint', t.j.joint], ['movement', t.verb], ['angle', `${Math.round(Math.abs(t.ang))}°`]]; } },
  abbody: { text: "外展、内收、旋转和环转，从正面观察。", facts: s => { const t = M.abductAt(s); return [['movement', t.j.name], ['now', t.verb]]; } },
  cone: { text: "环转时，手画出一个圆；手臂扫出一个圆锥。", facts: () => [['combines', "屈、外展、伸、内收"]] },
  otbody: { text: "有各自名称的动作。", facts: s => { const t = M.otherAt(s); return [['movement', t.j.name], ['now', t.verb]]; } },
  sqbody: { text: "从侧面看到的深蹲（示意的角度）。", facts: s => { const t = M.squatAt(s); return [['phase', t.down ? "向下(离心)" : "向上(向心)"]]; } },
  joints: { text: "髋、膝和踝：三个关节都在矢状面内运动。", facts: s => { const t = M.squatAt(s); return [["髋屈", `${Math.round(t.hip)}°`], ["膝屈", `${Math.round(t.knee)}°`], ['dorsiflexion', `${Math.round(t.ankle)}°`]]; } },
  p5: pct(5), p25: pct(25), p50: pct(50), p75: pct(75), p95: pct(95),
  range: { text: "通常的设计范围：第 5 到第 95 百分位数。", facts: () => [['from', `${f(M.statureAt(5), 1)} cm`], ['to', `${f(M.statureAt(95), 1)} cm`], ['fits', "90% 的使用者"]] },
  ruler: { text: "身高，单位 cm。", facts: () => [['mean', `${M.STAT.mean} cm`], ["标准差", `${M.STAT.sd} cm`]] },
  first: { text: `第一类：${M.CLASSES[0].order}。`, facts: () => [["在身体之内", M.CLASSES[0].body], ['MA', "大于 1 或小于 1"]] },
  second: { text: `第二类：${M.CLASSES[1].order}。`, facts: () => [["在身体之内", M.CLASSES[1].body], ['MA', "总是大于 1"]] },
  third: { text: `第三类：${M.CLASSES[2].order}。`, facts: () => [["在身体之内", M.CLASSES[2].body], ['MA', "总是小于 1"]] },
  beam: { text: `一根 ${M.BEAM.len * M.BEAM.cm} cm 的杠杆，一端有 ${M.BEAM.load} N 的阻力。`, facts: () => [['load', `${M.BEAM.load} N`]] },
  fulcrum: { text: "支点，沿杆滑动。", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [["阻力臂", `${f(x * M.BEAM.cm)} cm`], ['MA', f(M.maAt(x), 2)]]; } },
  forces: { text: "平衡载荷所需的动力。", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [['load', `${M.BEAM.load} N`], ['effort', `${f(M.effortAt(x), 1)} N`]]; } },
  arms: { text: "动力臂（红色）和阻力臂（蓝色），都从支点量起。", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [["用力臂", `${f((M.BEAM.len - x) * M.BEAM.cm)} cm`], ["阻力臂", `${f(x * M.BEAM.cm)} cm`]]; } },
  skull: { text: "头部：它的重力是阻力（假设）。", facts: () => [['mass', `${M.NECK.kg} kg`], ['weight', `${f(M.NECK_W, 1)} N`]] },
  cervical: { text: "寰枕关节，位于颅骨和寰椎之间：支点。", facts: () => [['class', 'first']] },
  extensors: { text: "颈部伸肌提供动力。", facts: () => [['effort', `${f(M.NECK_E, 1)} N`], ["用力臂", `${M.NECK.effort} cm`]] },
  neckforces: { text: "头上的动力与阻力。", facts: () => [['effort', `${f(M.NECK_E, 1)} N`], ['load', `${f(M.NECK_W, 1)} N`]] },
  neckarms: { text: "头部的杠杆臂。", facts: () => [["用力臂", `${M.NECK.effort} cm`], ["阻力臂", `${M.NECK.load} cm`], ['MA', f(M.NECK_MA)]] },
  calffoot: { text: "作为杠杆的脚，绕前脚掌转动。", facts: () => [["阻力臂", `${M.CALF.load} cm`], ['class', 'second']] },
  calfmuscle: { text: "腓肠肌和比目鱼肌，通过跟腱用力。", facts: () => [['effort', `${f(M.CALF_E, 1)} N`], ["用力臂", `${M.CALF.effort} cm`]] },
  calfforces: { text: "单脚提踵时的动力和阻力（假设）。", facts: () => [['effort', `${f(M.CALF_E, 1)} N`], ['load', `${f(M.CALF_W)} N`]] },
  calfarms: { text: "脚的杠杆臂。", facts: () => [["用力臂", `${M.CALF.effort} cm`], ["阻力臂", `${M.CALF.load} cm`], ['MA', f(M.CALF_MA, 2)]] },
  upperarm: { text: "上臂，以及肘：支点。", facts: s => [["肘角", `${Math.round(M.curlAt(M.U(s, 'curl')))}°`]] },
  forearm: { text: "前臂：杠杆。", facts: () => [["阻力臂", `${M.CURL.load} cm`]] },
  dumbbell: { text: "哑铃：阻力(假设)。", facts: () => [['mass', `${M.CURL.kg} kg`], ['weight', `${f(M.CURL_W, 1)} N`]] },
  biceps: { text: "肱二头肌：动力，止点靠近肘部。", facts: () => [["用力臂", `${M.CURL.effort} cm`], ['effort', `${f(M.CURL_E)} N`]] },
  curlforces: { text: "前臂水平时的动力与阻力。", facts: () => [['effort', `${f(M.CURL_E)} N`], ['load', `${f(M.CURL_W, 1)} N`], ['MA', f(M.CURL_MA, 3)]] },
  paths: { text: "手和肱二头肌止点画出的弧线。", facts: () => [["手 ÷ 止点", `${f(M.CURL_SPEED, 2)} ×`]] },
};
