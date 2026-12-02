// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date, number and quotation comes from model.js (sources there).
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L = M.THINKERS;

export const PAGES = [
  {
    kicker: "第 13 章", title: "科学革命与启蒙运动", sub: "认识世界的新方法，治理国家的新思想",
    body: `
      <p class="lede">几个世纪以来，欧洲人回答重大问题时，总是求助于古代作家和教会。大约从 ${M.COPERNICUS} 到 ${M.DOCS.at(-1).y}，越来越多的人开始用一种新方式来回答：自己去观察、检验和推理。</p>
      <p>首先出现的是<b>科学革命</b>，它改变了人们看待宇宙的方式。接着是<b>启蒙运动</b>，思想家们用理性来探讨人民应当如何被治理。他们的思想帮助塑造了《独立宣言》和美国宪法。</p>
      <p>图中显示了${red('red')}，随着年份推移，这一时期一些伟大著作写成的城市。</p>`,
    cam: { target: camAt(8, 49), az: 0, el: 62, dist: 46 }, lit: 'places', look: {}, scene: 'eu',
    fig: "新思想从哪里开始",
  },
  {
    kicker: '13.1', title: "太阳在中心", sub: "哥白尼、开普勒和伽利略",
    body: `
      <p class="lede">自古希腊以来，大多数欧洲人相信地球静止不动，位于宇宙中心，太阳、月球、行星和恒星都绕着它转。教会也这样教导。</p>
      <ul class="rules">
        <li>${M.COPERNICUS}，波兰天文学家<b>尼古拉·哥白尼</b>出版了一本书，主张${red("太阳")}在中心，而${blue('Earth')}是绕它运行的一颗行星。</li>
        <li>${M.KEPLER}，<b>约翰内斯·开普勒</b>通过仔细测量表明，行星沿椭圆（拉长的圆）运动，而不是正圆。</li>
        <li>从${M.GALILEO.scope}起，<b>伽利略·伽利莱</b>把望远镜对准天空。他看到了月球上的山，并在${M.GALILEO.moons}看到了绕木星转的卫星：这证明并非一切都绕着地球转。</li>
      </ul>
      <p>伽利略支持哥白尼，因此惹上了麻烦。${M.GALILEO.trial}，教会法庭迫使他收回自己的观点，他后半生一直被软禁在家。</p>`,
    cam: { target: [ST.sky, 0, 0.4], az: 0, el: 48, dist: 25 }, lit: 'center', look: {}, scene: 'sky',
    fig: "从地球在中心到太阳在中心",
  },
  {
    kicker: '13.2', title: "艾萨克·牛顿", sub: "天上和地上遵循同一套定律",
    body: `
      <p class="lede">${M.NEWTON.principia}，英国科学家<b>艾萨克·牛顿</b>出版了<i>《原理》</i>，这是有史以来最重要的科学著作之一。</p>
      ${rows(["牛顿的想法", "内容"], M.LAWS)}
      <p>同一条万有引力定律既能解释苹果落地，也能解释行星运行。牛顿设想在一座非常高的山上有一门大炮，如图所示。慢速的炮弹会落回地面。快一点的会落在更远处。如果发射得足够快，它就会绕着地球一直落下去，却永远不会落地：这就是<b>轨道</b>。</p>`,
    cam: { target: [ST.cannon, 0.8, 0], az: 0, el: 6, dist: 30 }, lit: 'ball', look: {}, scene: 'cannon',
    fig: "牛顿的大炮",
  },
  {
    kicker: '13.3', title: "科学方法", sub: "培根和笛卡尔",
    body: `
      <p class="lede">新的科学家需要一种可靠的方法来弄清什么是真的。有两位思想家帮助塑造了这种方法。</p>
      <ul class="rules">
        <li>英国作家<b>弗朗西斯·培根</b>在${M.BACON}主张，人们应当通过观察和做实验来认识自然，而不是只相信古书。</li>
        <li>法国思想家<b>勒内·笛卡尔</b>在${M.DESCARTES}写道，我们应当怀疑一切，直到理性证明它为止。他唯一无法怀疑的是自己正在思考：“我思故我在。”</li>
      </ul>
      <p>他们的思想合在一起，发展成了<b>科学方法</b>，也就是图中的循环：提出问题，形成假设，检验假设，观察和测量，得出别人也能检验的结论。新仪器也帮了忙，比如显微镜、望远镜和气压计（${M.TORRICELLI}）。</p>
      <p>这些科学家中有许多人信仰宗教。他们相信自己是在发现上帝用来管理世界的定律。</p>`,
    cam: { target: [ST.method, -0.3, 0], az: 0, el: 6, dist: 40 }, lit: 'step', look: {}, scene: 'method',
    fig: "科学方法",
  },
  {
    kicker: '13.4', title: "启蒙运动", sub: "把理性用于政府和社会",
    body: `
      <p class="lede">思想家们问：如果理性能解释自然，它能不能也说明人应当如何生活、如何被治理？这场运动叫作<b>启蒙运动</b>。</p>
      ${rows(['thinker', "核心思想"], L.map(t => [`${t.name}<br><small>${t.book}, ${t.y}</small>`, t.idea]))}
      <p>核心的思想是<b>天赋权利</b>，这是每个人生来就有、任何政府都不能夺走的权利：用洛克的话说，就是“生命、自由和财产”。卢梭在他的书的开头写道：“人是生而自由的，却无往不在枷锁之中。”</p>`,
    cam: { target: camAt(4, 49), az: 0, el: 62, dist: 34 }, lit: 'places', look: {}, scene: 'eu',
    fig: "思想家们在哪里写作",
  },
  {
    kicker: '13.5', title: "三权分立", sub: "孟德斯鸠的三个部门",
    body: `
      <p class="lede">${L[1].y}，法国作家<b>孟德斯鸠</b>主张，只有把政府的权力分开，自由才有保障，这样就没有哪一个人或哪一个团体能独揽全部权力。</p>
      ${rows(['branch', "职责", "在美国"], M.BRANCHES)}
      <p>每个部门都可以限制，也就是<b>制约</b>其他部门，使三者保持<b>平衡</b>。图中逐项展示了这些制衡。</p>
      <p>美国宪法的起草者仔细研究过孟德斯鸠。詹姆斯·麦迪逊在${M.FED47}写道：“在这个问题上，人们总是请教、引用的权威，是著名的孟德斯鸠。”</p>`,
    cam: { target: [ST.branches, 1.4, 0], az: 0, el: 16, dist: 37 }, lit: 'check', look: {}, scene: 'branches',
    fig: "制衡",
  },
  {
    kicker: '13.6', title: "建立政府的思想", sub: "从启蒙运动到宪法",
    body: `
      <p class="lede">启蒙运动的思想没有只停留在书里。它们被写进了新政府的法律。</p>
      <ul class="rules">
        <li><b>《独立宣言》</b>（${M.DOCS[1].y}）呼应了洛克：“人人生而平等，造物主赋予他们若干不可剥夺的权利，其中包括生命权、自由权和追求幸福的权利。”它说，政府的权力来自“被统治者的同意”。</li>
        <li><b>美国宪法</b>（${M.DOCS[2].y}）遵循孟德斯鸠，把权力分给三个部门。<b>《权利法案》</b>（${M.DOCS[4].y}）保护伏尔泰捍卫过的自由，比如言论自由和宗教自由。</li>
        <li>${M.DOCS[3].y}，法国大革命的<b>《人权宣言》</b>宣布，所有人生来自由，权利平等。</li>
      </ul>
      <p>这些承诺起初并没有落实到每个人身上：被奴役的人和妇女被排除在外。但天赋权利和平等的思想，后来给了他们要求这些权利的话语。</p>`,
    cam: { target: [ST.time, 0.8, 0], az: 0, el: 30, dist: 42 }, lit: 'docs', look: {}, scene: 'time',
    fig: "从书本到建国文件",
  },
];

export const PLATES = {
  land: { text: "欧洲，科学革命和启蒙运动开始的地方。", facts: () => [] },
  places: { text: "这一时期一些伟大著作写成的城市。", facts: () => M.PLACES.map(p => [`${p.name}, ${p.y}`, p.who]) },
  orbits: { text: "围绕中心的轨道。大小、距离和速度没有按比例画出。", facts: () => [["开普勒", `${M.KEPLER}：是椭圆，不是圆`]] },
  center: { text: "位于中心的是什么：旧的看法是地球，哥白尼的看法是太阳。", facts: s => [['now', M.helio(s.c) > 0.5 ? "太阳在中心" : "地球在中心"], ["哥白尼", `${M.COPERNICUS}`]] },
  earth: { text: "地球：一颗行星，每天自转一圈，每年绕太阳公转一圈。", facts: () => [] },
  planets: { text: "离太阳最近的几颗行星。", facts: () => M.ORBITS.map(([n]) => [n, '']) },
  globe: { text: "地球，把一切都拉向它的中心。", facts: () => [] },
  mountain: { text: "牛顿设想的山，高得山顶在大气层之上。", facts: () => [] },
  paths: { text: "先前几次发射的路径：每一次更快的发射，都会落得离地球上的出发点更远。", facts: () => [] },
  ball: { text: "飞行中的炮弹：它一直在朝地球下落，但横向运动得太快，以致脚下的地面向下弯曲离开了它。", facts: s => [['shot', `${M.shotOf(s.c) + 1} of ${M.CANNON.shots.length}`], ['speed', `轨道速度的 ${Math.round(100 * M.CANNON.shots[M.shotOf(s.c)])}%`]] },
  cycle: { text: "科学方法：提问和检验的循环。", facts: () => M.METHOD.map((t, i) => [`${i + 1}`, t]) },
  step: { text: "循环当前所在的步骤。", facts: s => [['step', M.METHOD[M.cycStep(s.c)]]] },
  reason: { text: "理性和证据：培根强调实验，笛卡尔强调推理。", facts: () => [["培根", `${M.BACON}`], ["笛卡尔", `${M.DESCARTES}`]] },
  branches: { text: "政府的三个部门，各有各的职责。", facts: () => M.BRANCHES.map(([n, w, who]) => [n, `${w} (${who})`]) },
  check: { text: "一项制衡：一个部门限制另一个部门。", facts: s => [['now', M.CHECKS[M.chkI(s.c)][2]]] },
  timeline: { text: "从哥白尼到《权利法案》的年份。", facts: s => [['year', `${Math.round(M.tlYear(s.c))}`]] },
  ideas: { text: "科学和思想的伟大著作。", facts: () => M.EVENTS.filter(([y]) => !M.DOCS.some(d => d.y === y)).map(([y, t]) => [`${y}`, t]) },
  docs: { text: "把启蒙思想写入法律的建国文件。", facts: () => M.DOCS.map(d => [`${d.y}`, `${d.name}: ${d.what}`]) },
  cursor: { text: "时间线走到的年份。", facts: s => [['year', `${Math.round(M.tlYear(s.c))}`]] },
};
