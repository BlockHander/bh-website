// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const L = M.LADDER;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第 10 章", title: "羧酸及其衍生物", sub: "先加成,再离去",
    body: `
      <p class="lede">酰氯、酸酐、酯和酰胺都有一个 C=O,上面连着一个可以离去的基团。这就改变了亲核试剂的作用方式:它先加成,然后 C=O 恢复,把这个基团挤出去。</p>
      <p>图中展示了这一过程:甲氧负离子加到乙酰氯上,形成四面体中间体,氯离子离去。产物是一种酯,乙酸甲酯。</p>
      <p>本章讲羧酸本身、反应活性的顺序、加成–消除机理、酯的制备,以及位于阶梯底部的酰胺和腈。</p>`,
    cam: { target: [ST.tetra, -0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'arrows', look: {}, scene: 'tetra',
    fig: "甲氧负离子取代氯离子",
  },
  {
    kicker: '10.1', title: "羧酸", sub: "C=O 上连着一个 OH",
    body: `
      <p class="lede">羧酸 RCO<sub>2</sub>H 的酸性远强于醇:乙酸的 pKa 是 ${M.ACID.pKa},乙醇约为 ${M.ACID.ethanolPKa}。</p>
      <p>原因在于阴离子。在羧酸根 RCO<sub>2</sub><sup>−</sup> 中,负电荷通过共振由两个氧原子平均分担;在烷氧负离子中,负电荷只在一个氧上。</p>
      <p>在 pH 7 时,超过 99% 的乙酸已经电离(${(100 * M.ionized(7)).toFixed(1)}%),所以细胞中的酸都以阴离子的名称称呼:乙酸根、丙酮酸根、乳酸根。</p>
      <p>羧酸通过<b>两个氢键</b>两两结合,每个 O–H 连向另一个分子的 C=O。这就是乙酸的沸点高达 ${M.ACID.bp} °C 的原因,远高于仅由摩尔质量推测的数值。</p>`,
    cam: { target: [ST.dimer, -0.4, 0], az: 0, el: 6, dist: 24 }, lit: 'hbonds', look: {}, scene: 'dimer',
    fig: "乙酸二聚体",
  },
  {
    kicker: '10.2', title: "衍生物及其顺序", sub: "离去基团越好,反应越快",
    body: `
      <p class="lede">每种衍生物都是 RC(=O)–Y。Y<sup>−</sup> 的碱性越弱,就越容易离去,其共轭酸的 pKa 也越低。</p>
      <ul>
        ${L.map(l => `<li><b>${cap(l.cls)}</b>(${l.name}):以 ${l.lg} 离去;${l.acid} 的 pKa 为 ${l.pKa}。</li>`).join('\n        ')}
      </ul>
      <p>所以酰氯反应最快,酰胺最慢。活性较高的衍生物可以直接转变成活性较低的衍生物,反过来则不行:酰氯与醇得到酯,与氨得到酰胺。</p>`,
    cam: { target: [ST.ladder, -0.6, 0], az: 0, el: 6, dist: 40 }, lit: 'thisone', look: {}, scene: 'ladder',
    fig: "反应活性阶梯",
  },
  {
    kicker: '10.3', title: "先加成,再消除", sub: "亲核酰基取代",
    body: `
      <p class="lede">亲核试剂加到羰基碳上,和酮的情形一样:π 电子对移到 O 上,碳变成<b>四面体中间体</b>。</p>
      <p>酮到这里就停止了。这里的碳上连着可以离去的基团,于是 O<sup>−</sup> 把电子对推回去,C=O 重新形成,Y<sup>−</sup> 离去:Nu 取代了 Y。</p>
      <div class="eq">${tex(String.raw`\text{RCOY} + \text{Nu}^- \to \text{RCONu} + \text{Y}^-`)}</div>
      <p>两步,两座能垒,中间是中间体。常见的形式有:</p>
      <ul>
        <li><b>水解:</b>水生成酸;酯需要酸或碱,酰胺需要长时间加热。</li>
        <li><b>皂化:</b>NaOH 把酯变成羧酸盐和醇,不可逆,因为生成的酸立即被去质子化。</li>
        <li><b>还原:</b>LiAlH<sub>4</sub> 把酯还原成伯醇,把酰胺还原成胺。</li>
      </ul>`,
    cam: { target: [ST.tetra, -0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'profile', look: {}, scene: 'tetra',
    fig: "两步,一个中间体",
  },
  {
    kicker: '10.4', title: "费歇尔酯化", sub: "酸、醇与平衡",
    body: `
      <p class="lede">羧酸和醇在酸催化剂存在下加热,得到酯和水。催化剂使 C=O 质子化,弱亲核试剂才能加上去。</p>
      <p>每一步都是可逆的,平衡常数接近 ${M.FISCHER.K}。两者各取一当量时,只有约 ${(100 * M.esterYield(1)).toFixed(0)}% 的酸变成酯:</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{ester}][\text{H}_2\text{O}]}{[\text{acid}][\text{alcohol}]}`)}</div>
      <p>要得到更多的酯,就用勒夏特列原理:让醇大大过量,或者在水生成时把它移走。用 10 当量的醇时,约有 ${(100 * M.esterYield(10)).toFixed(0)}% 成为酯。图中假定 K 恰好等于 ${M.FISCHER.K}。</p>
      <p>酯赋予水果香味。逆反应,即酸催化水解,是同一机理反向进行,需要大量的水。</p>`,
    cam: { target: [ST.fischer, -0.6, 0], az: 0, el: 6, dist: 32 }, lit: 'yield', look: {}, scene: 'fischer',
    fig: "醇越多,酯越多",
  },
  {
    kicker: '10.5', title: "酰胺和腈", sub: "活性最低",
    body: `
      <p class="lede">在酰胺中,N 的孤对电子与 C=O 共享。一种共振式在 C 和 N 之间画成双键,并让 O 带负电荷。</p>
      <p>由此有三个结果。C–N 键具有部分双键的性质,所以这个基团是平面的,不能自由旋转。N 没有碱性,因为它的电子对已被占用。羰基碳是所有衍生物中亲电性最弱的。</p>
      <p>正是这种稳定性,使蛋白质由酰胺键(肽键)连接在一起:没有酶时,它们在水中可以保持多年。</p>
      <p><b>腈</b> R–C≡N 的氧化态与酸相同。用酸或碱水解得到羧酸(经过酰胺),LiAlH<sub>4</sub> 则把它们还原成伯胺。</p>`,
    cam: { target: [ST.amide, -0.4, 0], az: 0, el: 6, dist: 22 }, lit: 'share', look: {}, scene: 'amide',
    fig: "乙酰胺的共享电子对",
  },
];

export const PLATES = {
  acyl: { text: "乙酰氯和甲氧负离子。甲氧负离子的 O(红色)加成;Cl(蓝色)离去。", facts: s => [['now', M.AE.states[Math.round(M.aeAt(M.tOf(s, 'tetra')).u)]]] },
  arrows: { text: "先是亲核试剂的电子对进入 C,π 电子对移到 O 上;然后 O 的电子对回落,C–Cl 电子对离开。", facts: () => [] },
  profile: { text: "沿反应进程的自由能(示意图):两座能垒,中间是四面体中间体。", facts: () => [['steps', '2']] },
  dimer: { text: "两个乙酸分子面对面结合。", facts: () => [["沸点", `${M.ACID.bp} °C`]] },
  hbonds: { text: "两个氢键(红色),每个 O–H 连向另一个分子的 C=O。", facts: () => [["乙酸的 pKa", `${M.ACID.pKa}`]] },
  ...Object.fromEntries(L.map(l => [l.key === 'acetylchloride' ? 'chloride' : l.key, { text: `${cap(l.name)},${/^[aeiou]/.test(l.cls) ? 'an' : 'a'} ${l.cls}。它的离去基团用蓝色表示。`, facts: () => [["以……离去", l.lg], [`${l.acid} pKa`, `${l.pKa}`]] }])),
  pka: { text: "各离去基团共轭酸的 pKa。越低表示碱性越弱,离去基团越好。", facts: () => L.map(l => [l.acid, `${l.pKa}`]) },
  thisone: { text: "左侧点亮的衍生物。", facts: s => { const { i, j, u } = M.ldAt(M.tOf(s, 'ladder')), l = L[u < 0.5 ? i : j]; return [['derivative', l.name], ['pKa', `${l.pKa}`]]; } },
  ester: { text: "乙酸乙酯,乙酸与乙醇生成的酯。", facts: () => [] },
  yield: { text: `平衡时酸转化为酯的比例,K = ${M.FISCHER.K},随醇的当量变化。`, facts: s => { const n = M.nAt(M.tOf(s, 'fischer')); return [['alcohol', `${n.toFixed(1)} equivalents`], ['ester', `${(100 * M.esterYield(n)).toFixed(0)}%`]]; } },
  amide: { text: "乙酰胺:平面形,C–N 部分具有双键性质。", facts: () => [] },
  share: { text: "N 的孤对电子(蓝色)朝 O(红色)移动,与共振同步。", facts: () => [['C–N', "部分双键"]] },
};
