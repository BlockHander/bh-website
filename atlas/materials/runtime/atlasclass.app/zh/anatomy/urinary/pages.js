// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const og = k => M.ORGANS.find(o => o.key === k);
const pt = k => M.PARTS.find(p => p.key === k);
const rs = k => M.RAAS.find(r => r.key === k);
const ogNow = s => M.ORGANS[M.cycle(s, 'organs', M.ORGANS.length).k];
const ptNow = s => M.PARTS[M.cycle(s, 'nephron', M.PARTS.length).k];
const rsNow = s => M.RAAS[M.cycle(s, 'raas', M.RAAS.length).k];

export const PAGES = [
  {
    kicker: "第 9 章", title: "肾与体液平衡", sub: "过滤、重吸收、尿液,以及维持血容量和 pH 稳定的激素",
    body: `
      <p class="lede">肾清洁血液。它们每天从血液中滤出约 ${M.FILT_L} 升液体,把几乎全部都收回去,只放出一两升尿液,带走身体不需要的东西。</p>
      ${tbl(['organ', 'does'], M.ORGANS.map(o => [o.name, o.does]))}
      <p>生成尿液只是肾功能的一部分,肾做的远不止排除废物。它们还:</p>
      <ul>${M.JOBS.map(j => `<li>${j};</li>`).join('')}</ul>
      <p>图中依次点亮泌尿系统的每个器官。肾位于腹部后方的高处,在腹膜后面,部分受下位肋骨的保护。</p>`,
    cam: { target: [ST.organs, 5.6, 0], az: -10, el: 6, dist: 20 }, lit: 'kidneys', look: {}, scene: 'organs',
    fig: "泌尿系统",
  },
  {
    kicker: '9.1', title: "肾单位", sub: "肾的工作单位",
    body: `
      <p class="lede">每个肾约有一百万个<b>肾单位</b>。每个肾单位过滤一点血液,并把滤液变成尿液。</p>
      ${tbl(['part', 'does'], M.PARTS.map(p => [p.name, p.does]))}
      <p>肾有外层的<b>皮质</b>,肾小球和曲小管位于这里,还有内层的<b>髓质</b>,髓袢和集合管深入其中。许多肾单位汇入同一条集合管;集合管通入肾盂,再通入输尿管。</p>
      <p>小管的每一段都被自己的毛细血管包绕,这些毛细血管叫<b>管周毛细血管</b>,所以小管收回的任何东西都直接进入血液。滤液流过时,图中依次点亮每个部分。</p>`,
    cam: { target: [ST.nephron - 1, 4.6, 0], az: -6, el: 6, dist: 34 }, lit: 'glom', look: {}, scene: 'nephron',
    fig: "一个肾单位",
  },
  {
    kicker: '9.2', title: "滤过", sub: "肾小球和肾小球滤过率",
    body: `
      <p class="lede">尿的形成从一个粗糙的过滤器开始。肾小球中的血压把水和小分子溶质从毛细血管压入肾小囊。</p>
      ${tbl(["在血液中", "进入滤液?"], M.FILTERED)}
      <p>肾小球内的压力高,是因为送血进来的小动脉(<b>入球</b>小动脉)比送血出去的小动脉(<b>出球</b>小动脉)粗。图中显示小分子进入肾小囊,而细胞和蛋白质留在毛细血管中;尿中出现蛋白质,是肾小球受损的信号。</p>
      <p><b>肾小球滤过率</b>(GFR)是两个肾每分钟形成的滤液量:男性约 ${M.GFR.men} mL/min,女性约 ${M.GFR.women}。折算成一天:</p>
      <p class="eq">${M.GFR.men} mL/min × ${M.MIN_DAY} min/day = ${M.GFR.men * M.MIN_DAY} mL ≈ ${M.FILT_L} L/day</p>
      <p>这是人体全部血浆量的许多倍,每天被反复过滤。GFR 下降是衡量肾衰竭的主要指标。</p>`,
    cam: { target: [ST.filter - 0.6, 5.4, 0], az: -8, el: 8, dist: 34 }, lit: 'glomF', look: {}, scene: 'filter',
    fig: "滤过器",
  },
  {
    kicker: '9.3', title: "重吸收与分泌", sub: "收回身体所需的东西",
    body: `
      <p class="lede">滤过把有用的和没用的一起滤出。小管随后把身体需要的收回来(<b>重吸收</b>),并把一些要排掉的东西加进去(<b>分泌</b>)。</p>
      <ul>
        <li>约 ${M.REABS}% 的滤液被重吸收,所以每天 ${M.FILT_L} L 的滤液变成约 ${M.URINE[0]}–${M.URINE[1]} L 的尿液。</li>
        <li><b>近曲小管</b>完成其中的大部分:大部分的水和 Na⁺,以及几乎全部的葡萄糖和氨基酸,往往靠与 Na⁺ 一起转运的转运蛋白。</li>
        <li>转运蛋白有最大转运速率。血糖非常高时,如未经治疗的糖尿病,滤出的葡萄糖超过能被收回的量,葡萄糖就漏进尿里。</li>
        <li><b>分泌</b>把 H⁺、K⁺ 以及一些药物和毒素从血液转运进小管。</li>
      </ul>
      <p>图中追踪每个阶段仍留在小管中的滤液所占的比例(示意的分数),这时水和溶质回到管周毛细血管。</p>`,
    cam: { target: [ST.reabs + 1.4, 4.4, 0], az: -6, el: 6, dist: 40 }, lit: 'reabsorbed', look: {}, scene: 'reabs',
    fig: "收回去",
  },
  {
    kicker: '9.4', title: "ADH 与浓缩的尿液", sub: "肾如何节约水分",
    body: `
      <p class="lede">缺水时,肾能使尿液比血液浓缩得多;水多时,又能使尿液变得很稀。最后的决定在集合管。</p>
      <p>肾单位的髓袢使集合管周围的髓质变得非常咸,越深越咸。水是否离开集合管进入这片咸的组织,取决于<b>抗利尿激素(ADH)</b>,它在下丘脑制造,由垂体后叶释放:</p>
      <ul>
        <li><b>脱水时:</b>血液变浓;下丘脑感知到这一点,释放 ADH。ADH 使集合管细胞插入<b>水通道蛋白</b>,即水通道;水通过渗透作用流出到髓质,再回到血液中。尿量少而浓缩。</li>
        <li><b>水分充足时:</b>ADH 少,水通道蛋白少;水留在管内。尿量多而稀。</li>
      </ul>
      <p>图中让两种情况交替出现。酒精会阻止 ADH 的释放,所以喝酒会使你排更多的尿,还可能导致脱水。身体每天至少要排出约 500 mL 尿液,才能清除废物。</p>`,
    cam: { target: [ST.adh, 5.0, 0], az: -6, el: 6, dist: 32 }, lit: 'aquaporins', look: {}, scene: 'adh',
    fig: "水通道",
  },
  {
    kicker: '9.5', title: "血压激素", sub: "肾素、血管紧张素、醛固酮和 ANP",
    body: `
      <p class="lede">肾通过控制身体保留多少盐和水,使血压在数小时到数天内保持稳定。主要的手段是一连串的激素,即<b>肾素–血管紧张素–醛固酮系统</b>。</p>
      <ol>${M.RAAS.map(r => `<li><b>${r.name}:</b> ${r.say}.</li>`).join('')}</ol>
      <p>图中走了一遍这个回路。与它作用相反的是<b>心房钠尿肽(ANP)</b>,当心房被过多的血容量过度拉伸时,它由心房释放:它提高 GFR,并阻断醛固酮和 ADH,于是更多的 Na⁺ 和水随尿排出,血压下降。</p>
      <p>许多降压药作用于这条链:<b>ACE 抑制剂</b>阻止血管紧张素 II 的生成,<b>利尿剂</b>使肾排出更多的盐和水。</p>`,
    cam: { target: [ST.raas, 5.6, 0], az: -6, el: 6, dist: 44 }, lit: 'ang2', look: {}, scene: 'raas',
    fig: "RAAS 回路",
  },
  {
    kicker: '9.6', title: "酸碱平衡", sub: "缓冲系统、肺和肾",
    body: `
      <p class="lede">新陈代谢时时刻刻都在产生酸,但血液的 pH 始终保持在 ${M.PH_RANGE[0]} 和 ${M.PH_RANGE[1]} 之间。三道防线,以三种速度,把它维持在这里。</p>
      <ol>
        <li><b>缓冲系统</b>(数秒)。血液中的主要缓冲系统是<b>碳酸氢盐缓冲系统</b>:CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻。碳酸氢盐吸收加入的 H⁺;血液变碱时,碳酸再放出 H⁺。</li>
        <li><b>肺</b>(数分钟):呼吸加快,呼出 CO₂,从而去除酸;呼吸减慢,则保留 CO₂。</li>
        <li><b>肾</b>(数小时到数天):它们把 H⁺ 分泌到尿中,并重吸收和生成碳酸氢盐。只有肾才能真正把不挥发的酸排出体外。</li>
      </ol>
      <p>在正常 pH 下,血液中每 1 个碳酸约对应 ${M.RATIO} 个碳酸氢盐。pH 取决于这个比值(碳酸的 pKa 为 ${M.PKA}):</p>
      <p class="eq">pH = ${M.PKA} + log(HCO₃⁻ / H₂CO₃) = ${M.PKA} + log ${M.RATIO} ≈ ${M.phOf(M.RATIO).toFixed(2)}</p>
      <p>图中加入酸,酸消耗碳酸氢盐,使比值和 pH 下降,然后让肺和肾把它恢复。低于 ${M.PH_RANGE[0]} 是<b>酸中毒</b>;高于 ${M.PH_RANGE[1]} 是<b>碱中毒</b>。相比之下,尿的 pH 可在 4.5 到 8.0 之间变化,因为肾要排出酸或碱。</p>`,
    cam: { target: [ST.ph, 4.4, 0], az: -6, el: 6, dist: 34 }, lit: 'bicarb', look: {}, scene: 'ph',
    fig: "20 : 1 的缓冲比",
  },
];

const organ = k => ({ text: `${og(k).name}: ${og(k).does}.`, facts: s => [["当前点亮", ogNow(s).name]] });
const part = k => ({ text: `${pt(k).name}: ${pt(k).does}.`, facts: s => [["当前点亮", ptNow(s).name]] });
const step = k => ({ text: `${rs(k).name}: ${rs(k).say}.`, facts: s => [["当前点亮", rsNow(s).name]] });
export const PLATES = {
  bodyU: { text: "身体,透明显示。", facts: () => [["每天的尿量", `约 ${M.URINE[0]}–${M.URINE[1]} L`]] },
  kidneys: organ('kidneys'), ureters: organ('ureters'), bladder: organ('bladder'), urethra: organ('urethra'),
  regions: { text: "肾的皮质和髓质。", facts: () => [["每个肾的肾单位数", "约一百万"]] },
  glom: part('glom'), capsule: part('capsule'), pct: part('pct'), loop: part('loop'), dct: part('dct'), duct: part('duct'),
  filtrateN: { text: "滤液流过肾单位。", facts: () => [["每天生成", `约 ${M.FILT_L} L`]] },
  capsuleF: { text: "肾小囊。", facts: () => [['GFR', `约 ${M.GFR.men} mL/min(男),${M.GFR.women}(女)`]] },
  glomF: { text: "肾小球:处于高压下的毛细血管。", facts: () => [["入球小动脉", "比出球小动脉粗"]] },
  passes: { text: "什么被滤出,什么留下。", facts: () => M.FILTERED },
  tubuleR: { text: "小管,滤液在这里变成尿液。", facts: () => [['reabsorbed', `约 ${M.REABS}%`]] },
  peritub: { text: "管周毛细血管。", facts: () => [['receive', "全部被重吸收"]] },
  reabsorbed: { text: "水和溶质回到血液中。", facts: () => [['glucose', "几乎全部,在近端小管"]] },
  volumeR: { text: "仍留在小管中的滤液所占的比例(示意)。", facts: () => M.SEGS.map(([n, f]) => [n, `${Math.round(f * 100)}%`]) },
  medullaU: { text: "髓质,越深越咸。", facts: () => [["被……弄咸", "肾单位的髓袢"]] },
  ductA: { text: "一条集合管。", facts: s => [["此时的 ADH", M.adhAt(M.U(s, 'adh')) > 0.5 ? 'high' : 'low']] },
  aquaporins: { text: "水通道蛋白,在 ADH 作用下插入。", facts: () => [['let', "水通过渗透作用离开集合管"]] },
  waterA: { text: "水离开集合管。", facts: () => [["回到", "血液"]] },
  urineA: { text: "尿液离开集合管。", facts: s => [['now', M.adhAt(M.U(s, 'adh')) > 0.5 ? "量少,浓缩" : "量多,稀"]] },
  lowbp: step('lowbp'), renin: step('renin'), ace: step('ace'), ang2: step('ang2'), aldo: step('aldo'), upbp: step('upbp'),
  raasArrows: { text: "肾素–血管紧张素–醛固酮回路。", facts: () => [["被……对抗", "来自心脏的 ANP"]] },
  bicarb: { text: "碳酸氢盐,缓冲系统中的碱。", facts: () => [["正常比值", `${M.RATIO} : 1`]] },
  carbonic: { text: "碳酸,缓冲系统中的酸。", facts: () => [["由什么做成", "CO₂ 和水(碳酸酐酶)"]] },
  phScale: { text: "血液 pH。", facts: s => [['now', M.phOf(M.ratioAt(M.U(s, 'ph'))).toFixed(2)], ['normal', `${M.PH_RANGE[0]}–${M.PH_RANGE[1]}`]] },
};
