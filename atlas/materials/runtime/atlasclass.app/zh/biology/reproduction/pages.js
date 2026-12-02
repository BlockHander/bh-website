// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const day = s => M.cycDay(s.c);

export const PAGES = [
  {
    kicker: "第 12 章", title: "再现", sub: "有性和无性地产生新的生物",
    body: `
      <p class="lede">每个活着的生物都来自一条不间断的祖先链，其中每个祖先都成功地繁殖了。本章讲的就是如何繁殖。</p>
      <p>在图中，精子(蓝色)游向一个卵子(红色)。只有一个会使它受精，由此产生的细胞带有来自双亲各一套的染色体。</p>
      <p>本章从为什么有性生殖需要<b>减数分裂</b>开始，然后是人类生殖系统、卵子和精子，以及调控<b>月经周期</b>的激素。接着是受精和试管婴儿，以及开花植物中的同一个故事：传粉、受精、种子和萌发。两页 HL 内容结束本章：妊娠期的激素，以及驱动分娩的正反馈。</p>`,
    cam: { target: [ST.open + 0.3, 0.2, 0], az: 8, el: 10, dist: 30 }, lit: 'sperm', look: {}, scene: 'open',
    fig: "精子游向卵子",
  },
  {
    kicker: "D3.1 · IB Biology", title: "有性生殖与无性生殖", sub: "一个亲本还是两个",
    body: `
      <p class="lede">在<b>无性</b>生殖中，一个亲本通过有丝分裂产生后代，所以后代在遗传上与它以及彼此都完全相同:<b>克隆</b>。在<b>有性</b>生殖中，两个配子融合，后代与双亲以及彼此都不同。</p>
      <table class="data">
        <tr><th></th><th>无性</th><th>有性</th></tr>
        <tr><td>亲本</td><td>一个</td><td>通常两个</td></tr>
        <tr><td>细胞分裂</td><td>有丝分裂</td><td>用减数分裂产生配子</td></tr>
        <tr><td>后代</td><td>相同</td><td>遗传上有变异</td></tr>
        <tr><td>速度</td><td>快：每个个体都能繁殖</td><td>较慢：需要配偶，而且只有一半个体直接产生后代</td></tr>
      </table>
      <p>无性生殖快速，也不需要配偶，并且一个很适应稳定环境的生物会把这种适应性原封不动地传下去。例子：细菌分裂、酵母出芽、草莓的匍匐茎、夏天的蚜虫。</p>
      <p>有性生殖较慢、代价较高，但它产生的<b>变异</b>意味着有些后代也许能经受环境的变化，比如一种新的疾病，而这种变化会杀死整个克隆群体。这是对它为何如此普遍的常见解释。</p>`,
    cam: { target: [ST.modes + 0.25, 0.4, 0], az: 0, el: 8, dist: 35 }, lit: 'sexual', look: {}, scene: 'modes',
    fig: "克隆与新的组合",
  },
  {
    kicker: "D3.1 · IB Biology", title: "有性生殖中的减数分裂", sub: "染色体数目减半",
    body: `
      <p class="lede">如果两个二倍体细胞简单地融合，染色体数目每一代都会加倍。<b>减数分裂</b>防止了这一点：它使数目减半，所以配子是<b>单倍体</b>,受精则恢复二倍体的数目。</p>
      <div class="eq">${tex(String.raw`\underbrace{n}_{\text{egg}} + \underbrace{n}_{\text{sperm}} = \underbrace{2n}_{\text{zygote}}\qquad n = ${M.HUMAN.n}\ \text{in humans}`)}</div>
      <p>在图中，一个有 ${M.MEI.pairs} 对<b>同源染色体</b>(红色来自母亲，蓝色来自父亲)的细胞分裂两次:</p>
      <ul>
        <li><b>减数分裂 I</b>:同源染色体配对并交换片段(<b>交叉互换</b>),然后各对分开。每一对的排列独立于其他对，所以哪条同源染色体去哪个细胞是随机的:<b>自由组合</b>。</li>
        <li><b>减数分裂 II</b>:每条染色体的姐妹染色单体分开，产生四个单倍体细胞。</li>
      </ul>
      <p>仅自由组合就能产生 2<sup>n</sup> 种配子。对人类来说:</p>
      <div class="eq">${tex(String.raw`2^{${M.HUMAN.n}} = ${big(M.COMBOS).replace(/,/g, '{,}')}`)}</div>
      <p>两个亲本在交叉互换增加更多之前，就能产生约 ${f(M.ZYGOTES / 1e13, 1)} × 10<sup>13</sup> 种不同的合子。随机受精，即哪个精子遇到哪个卵子，又使多样性成倍增加。</p>`,
    cam: { target: [ST.meiosis, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'homologs', look: {}, scene: 'meiosis',
    fig: "减数分裂：两对同源染色体",
  },
  {
    kicker: "D3.1 · IB Biology", title: "男性生殖系统", sub: "产生精子并把它们送出",
    body: `
      <p class="lede">男性系统大量产生精子，储存它们，给它们加入液体，并把它们送入女性系统。</p>
      <table class="data">
        <tr><th>部分</th><th>功能</th></tr>
        <tr><td>睾丸</td><td>在曲细精管中通过减数分裂产生精子，并分泌睾酮</td></tr>
        <tr><td>阴囊</td><td>把睾丸固定在体外，约低 ${f(M.SCROTUM.body - M.SCROTUM.testes, 1)} °C,这是精子生成所需要的</td></tr>
        <tr><td>附睾</td><td>一条盘曲的管，精子在这里成熟并被储存</td></tr>
        <tr><td>输精管</td><td>射精时把精子运到尿道</td></tr>
        <tr><td>精囊和前列腺</td><td>加入液体：提供能量的果糖、黏液，以及中和阴道酸性的碱；精子加上液体就是<b>精液</b></td></tr>
        <tr><td>尿道和阴茎</td><td>把精液(以及在其他时候的尿液)排出体外</td></tr>
      </table>
      <p>在图中，精子离开睾丸，穿过附睾和输精管，在输精管与尿道相接处汇集液体，然后通过阴茎排出。</p>
      <p><b>睾酮</b>由睾丸分泌，在出生前启动男性系统的发育，引起青春期的变化，并维持精子的产生。</p>`,
    cam: { target: [ST.male + 0.1, -0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'testis', look: {}, scene: 'male',
    fig: "男性生殖系统",
  },
  {
    kicker: "D3.1 · IB Biology", title: "女性生殖系统", sub: "卵子，以及胚胎生长的场所",
    body: `
      <p class="lede">女性系统排出卵子，接收精子，如果卵子受精，它会庇护并滋养胚胎九个月。</p>
      <table class="data">
        <tr><th>部分</th><th>功能</th></tr>
        <tr><td>卵巢</td><td>卵泡在这里成熟；每个周期有一个排出一个卵子；分泌雌二醇和孕酮</td></tr>
        <tr><td>输卵管</td><td>接住卵子，并靠纤毛和肌肉把它送到子宫；受精在这里发生</td></tr>
        <tr><td>子宫</td><td>厚实的肌肉壁围着一层内膜，即<b>子宫内膜</b>,胚胎在这里着床</td></tr>
        <tr><td>子宫颈</td><td>子宫的颈部；在分娩前把胎儿留在里面</td></tr>
        <tr><td>阴道</td><td>接收阴茎和精子；产道</td></tr>
      </table>
      <p>在图中，右卵巢中的一个卵泡膨大并破裂(<b>排卵</b>),卵子被扫入输卵管，卵泡剩下的部分变成<b>黄体</b>。</p>
      <p>女孩出生时就带有她一生所有的卵子，约一百万个，这些细胞处于减数分裂进行到一半的状态。从大约 ${M.OVULATIONS.from} 岁到 ${M.OVULATIONS.to} 岁，每隔 ${M.CYCLE_DAYS} 天左右排卵一次，最多释放:</p>
      <div class="eq">${tex(String.raw`\frac{(${M.OVULATIONS.to} - ${M.OVULATIONS.from}) \times 365.25}{${M.CYCLE_DAYS}} \approx ${M.LIFETIME_EGGS}\ \text{eggs}`)}</div>`,
    cam: { target: [ST.female, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'ovary', look: {}, scene: 'female',
    fig: "女性生殖系统",
  },
  {
    kicker: "D3.1 · IB Biology", title: "卵子与精子", sub: "两种截然不同的配子",
    body: `
      <p class="lede">两种配子都是单倍体，但它们为相反的任务而生：卵子携带养料并留在原地，精子几乎什么也不带，靠游动。</p>
      <table class="data">
        <tr><th></th><th>卵子</th><th>精子</th></tr>
        <tr><td>大小</td><td>直径约 ${M.EGG.d} µm</td><td>长约 ${M.SPERM.length} µm,头部 ${M.SPERM.head[0]} µm</td></tr>
        <tr><td>数量</td><td>通常每个周期一个</td><td>每次射精数千万个</td></tr>
        <tr><td>运动</td><td>由输卵管运送</td><td>用鞭毛游动</td></tr>
        <tr><td>特殊结构</td><td>含养料储备的细胞质、皮质颗粒、透明带、卵泡细胞</td><td>含酶的顶体、含线粒体的中段、很少的细胞质</td></tr>
      </table>
      <p>把卵子看作球体，把精子头部看作 ${M.SPERM.head[0]} × ${M.SPERM.head[1]} × ${M.SPERM.head[1]} µm 的椭球体:</p>
      <div class="eq">${tex(String.raw`\frac{V_{\text{egg}}}{V_{\text{head}}} = \frac{\tfrac43\pi(${M.EGG.d / 2})^3}{\tfrac43\pi(${M.SPERM.head[0] / 2})(${M.SPERM.head[1] / 2})^2} \approx ${big(M.VOL_RATIO).replace(/,/g, '{,}')}`)}</div>
      <p>所以合子几乎所有的细胞质和细胞器，包括它的线粒体，都来自卵子。精子贡献它的细胞核和组织第一次分裂的中心粒。</p>`,
    cam: { target: [ST.gametes, 0.2, 0], az: 0, el: 6, dist: 35 }, lit: 'acrosome', look: {}, scene: 'gametes',
    fig: "一个卵子，以及按比例并放大的一个精子",
  },
  {
    kicker: "D3.1 · IB Biology", title: "月经周期", sub: "四种激素，一个周期",
    body: `
      <p class="lede">大约每 ${M.CYCLE_DAYS} 天，卵巢使一个卵子成熟并排出，子宫准备好它的内膜来接收胚胎。四种激素协调这两者。</p>
      <table class="data">
        <tr><th>激素</th><th>来源</th><th>作用</th></tr>
        ${M.HORMONES.map(([h, from, eff]) => `<tr><td>${h}</td><td>${from}</td><td>${eff}</td></tr>`).join('')}
      </table>
      <ul>
        <li><b>月经</b>(第 0–5 天):子宫内膜脱落。FSH 正在上升。</li>
        <li><b>卵泡期</b>:FSH 使一个卵泡生长；卵泡分泌雌二醇，重建子宫内膜。</li>
        <li><b>排卵</b>(约第 ${M.OVULATION_DAY} 天):高水平的雌二醇触发 LH(和 FSH)的激增，卵泡释放它的卵子。</li>
        <li><b>黄体期</b>:黄体分泌孕酮，使子宫内膜保持增厚。如果没有胚胎着床，黄体就会退化，孕酮下降，月经再次开始。</li>
      </ul>
      <p>图中的曲线是相对水平，为示意而画；实际水平因人而异，也因周期而异。</p>`,
    cam: { target: [ST.cycle, -0.4, 0], az: 0, el: 3, dist: 35 }, lit: 'lhc', look: {}, scene: 'cycle',
    fig: "一个周期内的激素与子宫内膜",
  },
  {
    kicker: "D3.1 · IB Biology", title: "月经周期中的反馈", sub: "负反馈，然后正反馈，再负反馈",
    body: `
      <p class="lede">周期能自行运转，是因为卵巢的激素会反馈作用于控制卵巢的垂体。</p>
      <p>下丘脑分泌 GnRH,使垂体前叶释放 FSH 和 LH。它们通过血液到达卵巢。</p>
      <table class="data">
        <tr><th>天数</th><th>激素</th><th>反馈</th><th>结果</th></tr>
        <tr><td>0–11</td><td>雌二醇(低)</td><td>负</td><td>FSH 被压低，所以通常只有一个卵泡成熟</td></tr>
        <tr><td>11–14</td><td>雌二醇(高)</td><td>正</td><td>LH 激增，然后排卵</td></tr>
        <tr><td>14–28</td><td>孕酮</td><td>负</td><td>FSH 和 LH 保持低水平：内膜等待胚胎时没有新的卵泡</td></tr>
      </table>
      <p><b>负反馈</b>使水平保持稳定：升高引起使它降下来的反应。<b>正反馈</b>放大变化，所以它产生突然的事件，比如 LH 激增，并且必须由别的东西来终止；在这里就是排卵本身。</p>
      <p>当黄体死亡时，孕酮下降，抑制解除,FSH 上升，下一个周期开始。</p>`,
    cam: { target: [ST.feedback + 0.4, 0.0, 0], az: 0, el: 6, dist: 31 }, lit: 'feedbackarrow', look: {}, scene: 'feedback',
    fig: "整个周期中的激素反馈",
  },
  {
    kicker: "D3.1 · IB Biology", title: "受精", sub: "一个精子，一个卵子",
    body: `
      <p class="lede">受精是精子和卵子的融合。在人类中，它发生在输卵管中，通常在排卵后一天以内。</p>
      <table class="data">
        <tr><th>步骤</th><th></th></tr>
        ${M.FERT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>精子聚集在卵子周围。当一个精子与透明带结合时，它的<b>顶体</b>释放酶，消化出一条通道。然后精子的膜与卵子的膜融合，它的细胞核进入。</p>
      <p><b>多精入卵</b>,即第二个精子进入，会产生带有三套染色体的合子，它不能正常发育。<b>皮质反应</b>防止了这一点：皮质颗粒通过胞吐作用释放其内容物，其中的酶改变透明带，使其他精子既不能结合也不能通过。</p>
      <p>然后卵子完成减数分裂 II。在人类中，两个细胞核并不直接融合：它们的膜破裂，两套染色体一起排列在第一次有丝分裂的纺锤体上，形成一个二倍体合子。</p>`,
    cam: { target: [ST.fert + 0.2, 0.2, 0], az: 0, el: 6, dist: 32 }, lit: 'fzona', look: {}, scene: 'fert',
    fig: "受精与皮质反应",
  },
  {
    kicker: "D3.1 · IB Biology", title: "体外受精", sub: "体外受精",
    body: `
      <p class="lede"><b>试管婴儿(IVF)</b>通过在培养皿(“in vitro”,即在玻璃中)里让卵子和精子相遇，并把胚胎放入子宫，来治疗不孕。</p>
      <ol>
        <li><b>降调节</b>:一种药物停止女性自身的周期，这样时间可以被控制。</li>
        <li><b>超排卵</b>:注射 FSH 使许多卵泡同时成熟；注射 hCG(作用类似 LH)完成它们的成熟。</li>
        <li>用细针从卵泡中取出卵子。</li>
        <li>把卵子与精子混合，或把一个精子注入每个卵子(ICSI)。</li>
        <li>胚胎在培养基中生长几天；把一个(有时两个)放入子宫，同时用孕酮支持内膜。</li>
      </ol>
      <p>并不是每个卵子都能成功。在一个示意的周期中:</p>
      <table class="data">
        <tr><th>阶段</th><th>数量</th></tr>
        ${M.IVF_STAGES.map(([s, n]) => `<tr><td>${s}</td><td>${n}</td></tr>`).join('')}
      </table>
      <p>所以 ${M.IVF.mature} 个成熟卵子中有 ${M.IVF.fertilized} 个受精，占 ${Math.round(M.IVF.fertilized / M.IVF.mature * 100)}%,其中一半发育到第 5 天。多余的胚胎可以冷冻起来，供以后尝试。</p>`,
    cam: { target: [ST.ivf - 0.2, -0.5, 0], az: 0, el: 16, dist: 33 }, lit: 'ivfbars', look: {}, scene: 'ivf',
    fig: "一个试管婴儿周期中从卵子到胚胎",
  },
  {
    kicker: "D3.1 · IB Biology", title: "花与传粉", sub: "开花植物的有性生殖",
    body: `
      <p class="lede">花是植物的生殖器官。大多数花两部分都有:<b>雄蕊</b>(雄性),每个由花丝上的一个花药构成；以及<b>心皮</b>(雌性):柱头、花柱和带有胚珠的子房。</p>
      <p><b>传粉</b>是花粉从花药转移到柱头，通常通过昆虫或风。虫媒花有鲜艳的花瓣、香味和花蜜；风媒花小而不起眼，柱头呈羽毛状，花粉轻而数量极多。</p>
      <p>在图中，来自另一株植物的一粒花粉(蓝色)落在柱头(红色)上，并沿花柱向下长出<b>花粉管</b>。花粉管把雄配子核送到一个胚珠，在那里它使雌配子受精。胚珠随后变成种子，子房变成果实。</p>
      <p><b>自花传粉</b>(花粉落到同一植株的柱头上)可靠，但产生的近交后代几乎没有变异。<b>异花传粉</b>(花粉来自不同的植株)使基因混合。许多植物会阻止自花传粉：花药和柱头在不同时间成熟，雄花和雌花长在不同的植株上，或者<b>自交不亲和</b>的基因使花粉管不能在同一植株的柱头上生长。</p>`,
    cam: { target: [ST.flower - 0.3, 0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'stigma', look: {}, scene: 'flower',
    fig: "传粉与花粉管",
  },
  {
    kicker: "D3.1 · IB Biology", title: "种子：传播与萌发", sub: "从胚珠到幼苗",
    body: `
      <p class="lede">种子是一株带有养料储备的胚植物，包在坚韧的外壳，即<b>种皮</b>里。它可以休眠等待，直到条件适合生长。</p>
      <p><b>传播</b>把种子散布到远离母株的地方，这样幼苗既不与母株竞争，也不彼此竞争，物种也能到达新的地方。果实为此而适应：借风的翅或降落伞(如图所示)、钩住毛皮的钩、被动物吃下并随粪便排出种子的肉质果实、会爆裂的荚。</p>
      <p><b>萌发</b>需要水、氧气和合适的温度(有些种子还需要光，或先经历一段寒冷)。首先吸收水分；它激活胚，胚产生激素赤霉素，赤霉素触发淀粉酶的合成。淀粉酶把子叶中的淀粉消化成麦芽糖，为有氧呼吸和生长提供能量。<b>胚根</b>先向下生长；然后<b>胚芽</b>向上长入光中，第一片叶展开。</p>
      <p>例题：在一次班级试验中,${M.GERM.sown} 粒种子中有 ${M.GERM.germinated} 粒萌发。</p>
      <div class="eq">${tex(String.raw`\frac{${M.GERM.germinated}}{${M.GERM.sown}} \times 100 = ${f(M.GERM_PCT, 1)}\%`)}</div>`,
    cam: { target: [ST.seed + 0.3, 0.3, 0], az: 0, el: 6, dist: 33 }, lit: 'radicle', look: {}, scene: 'seed',
    fig: "一粒正在萌发的种子；一个带翅的果实",
  },
  {
    kicker: "D3.1 · IB Biology HL", title: "妊娠期的激素", sub: "先是 hCG,然后是胎盘",
    body: `
      <p class="lede">如果胚胎着床，黄体就不能死去，否则孕酮会下降，子宫内膜连同胚胎就会脱落。</p>
      <p>胚胎防止了这一点：它的外层细胞从受精后大约一周起分泌 <b>hCG</b>(人绒毛膜促性腺激素)。hCG 的作用类似 LH,使黄体继续分泌孕酮和雌激素。hCG 进入尿液，妊娠试验检测的就是它。</p>
      <p>hCG 在第 ${M.PREG.hcgPeak} 周(从末次月经算起)前后达到峰值，然后下降。到第 ${M.PREG.shift[0]}–${M.PREG.shift[1]} 周时,<b>胎盘</b>已接手制造孕酮和雌激素，不再需要黄体。</p>
      <ul>
        <li><b>孕酮</b>使子宫内膜保持原位，阻止子宫肌肉收缩，并与雌激素一起抑制 FSH 和 LH,所以不再排出卵子。</li>
        <li><b>雌激素</b>刺激子宫肌肉和乳房中的乳腺生长，并在接近末期时使子宫对催产素更敏感。</li>
      </ul>
      <p>图中的水平是相对的、示意的。</p>`,
    cam: { target: [ST.preg, -0.2, 0], az: 0, el: 3, dist: 32 }, lit: 'hcgc', look: {}, scene: 'preg',
    fig: "40 周内的激素水平",
  },
  {
    kicker: "D3.1 · IB Biology HL", title: "分娩与正反馈", sub: "催产素",
    body: `
      <p class="lede">分娩由<b>正反馈</b>驱动：子宫的每一次收缩都引起更强的一次，直到婴儿出生。</p>
      <ol>
        <li>临近足月时，孕酮对子宫的抑制减弱，雌激素使子宫对催产素变得敏感。</li>
        <li>胎儿的头压在子宫颈上，把它拉伸。那里的牵张感受器向下丘脑发出神经冲动。</li>
        <li><b>垂体后叶</b>把<b>催产素</b>释放到血液中。</li>
        <li>催产素使子宫壁的平滑肌收缩，把头更用力地推向子宫颈。</li>
        <li>拉伸越多，催产素越多，收缩越强、越频繁。</li>
      </ol>
      <p>在图中，每一轮使收缩增强到 ${M.BIRTH.gain} 倍(示意数字),所以 k 轮之后，收缩是第一次的 ${M.BIRTH.gain}<sup>k</sup> 倍:</p>
      <div class="eq">${tex(String.raw`${M.BIRTH.gain}^{${M.BIRTH.rounds - 1}} = ${f(M.strength(M.BIRTH.rounds - 1), 2)}`)}</div>
      <p>正反馈不能使任何东西保持稳定；它会一直运行，直到有东西终止它。在这里，终止它的就是分娩本身：一旦婴儿出来，子宫颈就不再被拉伸，神经冲动停止，催产素下降。</p>`,
    cam: { target: [ST.birth + 0.6, 0.2, 0], az: 0, el: 6, dist: 35 }, lit: 'oxyt', look: {}, scene: 'birth',
    fig: "催产素反馈环路",
  },
];

const cyc = s => [['day', f(day(s), 0)], ['phase', M.phaseOf(day(s))]];
export const PLATES = {
  egg: { text: "卵子：一个大的单倍体细胞，带有养料储备，位于透明带之内。", facts: () => [['diameter', `约 ${M.EGG.d} µm`]] },
  sperm: { text: "精子：小的单倍体细胞，靠摆动的鞭毛游动。许多到达卵子；只有一个使它受精。", facts: () => [['length', `约 ${M.SPERM.length} µm`]] },
  asexual: { text: "无性生殖：一个亲本通过有丝分裂分裂。后代带有与它完全相同的染色体：克隆。", facts: s => [['now', M.modeStep(s.c)]] },
  sexual: { text: "有性生殖：两个亲本，各通过一个配子给出一套染色体。", facts: s => [['now', M.modeStep(s.c)]] },
  gametes: { text: "配子：由减数分裂产生的单倍体细胞，各带一套染色体。", facts: () => [] },
  offspring: { text: "后代：每个亲本各给一套，所以它与双亲都不同。", facts: () => [] },
  meicell: { text: "正在分裂的细胞：一个二倍体细胞，减数分裂 I 后是两个细胞，减数分裂 II 后是四个单倍体细胞。", facts: s => [['now', M.meiStep(s.c)]] },
  homologs: { text: "染色体：两对同源染色体，一长一短，每对中各有一条来自每个亲本。每条由两条姐妹染色单体构成。", facts: s => [['now', M.meiStep(s.c)], ["配子的种类(n = 2)", `${M.combos(M.MEI.pairs)}`]] },
  bladder: { text: "膀胱储存尿液。从它出来的尿道与生殖系统共用。", facts: () => [] },
  scrotum: { text: "阴囊把睾丸固定在体腔之外，比身体略凉一些。", facts: () => [['testes', `约${M.SCROTUM.testes} °C`], ['body', `${M.SCROTUM.body} °C`]] },
  testis: { text: "睾丸：精子在它的曲细精管中通过减数分裂产生；曲细精管之间的细胞分泌睾酮。", facts: () => [] },
  epididymis: { text: "附睾：一条长长的盘曲的管，精子在这里成熟、获得游动的能力并被储存。", facts: () => [] },
  spermduct: { text: "输精管：一条肌肉管，射精时把精子送到尿道。", facts: () => [] },
  vesicle: { text: "精囊：分泌富含果糖的液体，精子用它进行呼吸。", facts: () => [] },
  prostate: { text: "前列腺：加入一种碱性液体，有助于中和阴道的酸性。", facts: () => [] },
  urethra: { text: "尿道穿过阴茎，把精液排出体外。", facts: () => [] },
  msperm: { text: "精子的路线：睾丸、附睾、输精管、尿道。", facts: () => [] },
  uterus: { text: "子宫：平滑肌构成的厚壁，围着一层内膜，即子宫内膜。", facts: () => [] },
  endometrium: { text: "子宫内膜：富含血管的内膜。它每个周期增厚一次，如果没有胚胎着床，就在月经时脱落。", facts: () => [['thickness', `约 ${M.ENDO.low}–${M.ENDO.high} mm(示意)`]] },
  cervix: { text: "子宫颈：子宫颈部的一圈肌肉。", facts: () => [] },
  vagina: { text: "阴道：从子宫颈通到体外的肌肉管。", facts: () => [] },
  oviduct: { text: "输卵管：它的伞端接住卵子；纤毛和肌肉把卵子送向子宫。受精在这里发生。", facts: () => [] },
  ovary: { text: "卵巢：一个卵泡成熟并释放它的卵子；然后卵泡变成黄体。", facts: () => [["一生中排出的卵子数", `最多约 ${M.LIFETIME_EGGS}`]] },
  fegg: { text: "卵子，在排卵时释放，沿输卵管向下移动。", facts: () => [] },
  egg2: { text: "卵子：它的细胞质含有养料储备，以及胚胎起初使用的大多数细胞器。", facts: () => [['diameter', `约 ${M.EGG.d} µm`], ["与精子头部相比的体积", `约 ${big(M.VOL_RATIO)}×`]] },
  eggnuc: { text: "卵子的单倍体细胞核:23 条染色体，其中一条是 X。", facts: () => [] },
  cortical: { text: "皮质颗粒：紧贴膜下的囊泡。受精时它们释放使透明带变硬的酶。", facts: () => [] },
  zona: { text: "透明带：一层糖蛋白，精子必须与之结合并消化穿过。", facts: () => [] },
  corona: { text: "放射冠：排卵后留在卵子周围的卵泡细胞。", facts: () => [] },
  scalesperm: { text: "一个与卵子按相同比例画出的精子。", facts: () => [['length', `约 ${M.SPERM.length} µm`]] },
  spermhead: { text: "精子头部：一个单倍体细胞核，细胞质极少。23 条染色体，带有 X 或 Y。", facts: () => [['head', `约 ${M.SPERM.head[0]} × ${M.SPERM.head[1]} µm`]] },
  acrosome: { text: "顶体：位于细胞核上方的一个大囊泡，装着水解酶，释放出来消化透明带。", facts: () => [] },
  midpiece: { text: "中段：线粒体的螺旋，通过有氧呼吸为鞭毛制造 ATP。", facts: () => [] },
  flagellum: { text: "尾部(鞭毛):微管相互滑动，使它摆动，精子因而游动。", facts: () => [] },
  fshc: { text: "FSH:使卵泡生长。低水平的雌二醇压低它；周期末孕酮下降时它再次上升。", facts: s => [...cyc(s), ['FSH', f(M.fsh(day(s)))]] },
  lhc: { text: "LH:周期的大部分时间很低；由高水平雌二醇引起的激增触发排卵和黄体的形成。", facts: s => [...cyc(s), ['LH', f(M.lh(day(s)))]] },
  e2c: { text: "雌二醇：由正在生长的卵泡分泌。它重建子宫内膜，并在峰值时引起 LH 激增。", facts: s => [...cyc(s), ['estradiol', f(M.estradiol(day(s)))]] },
  progc: { text: "孕酮：由黄体分泌。它使子宫内膜保持增厚，并把 FSH 和 LH 压低。", facts: s => [...cyc(s), ['progesterone', f(M.progesterone(day(s)))]] },
  endo: { text: "子宫内膜：月经时脱落，在雌二醇作用下重建，由孕酮维持增厚。", facts: s => [...cyc(s), ['thickness', `${f(M.endometrium(day(s)), 1)} mm`]] },
  today: { text: "所示的周期第几天，从月经的第一天算起。", facts: cyc },
  hypothalamus: { text: "下丘脑：分泌 GnRH,刺激垂体释放 FSH 和 LH。", facts: () => [] },
  pituitary: { text: "垂体前叶：分泌 FSH 和 LH。它们的量由来自卵巢的反馈决定。", facts: s => [...cyc(s), ['FSH', f(M.fsh(day(s)))], ['LH', f(M.lh(day(s)))]] },
  ovary2: { text: "卵巢：周期前半是一个卵泡，后半是黄体。", facts: cyc },
  uterus2: { text: "子宫：它的内膜随雌二醇和孕酮而变化。", facts: s => [['endometrium', `${f(M.endometrium(day(s)), 1)} mm`]] },
  fsharrows: { text: "下丘脑分泌 GnRH;垂体把 FSH 和 LH 送到卵巢。箭头的粗细随水平而变。", facts: s => [['FSH', f(M.fsh(day(s)))], ['LH', f(M.lh(day(s)))]] },
  feedbackarrow: { text: "反馈：卵巢的激素反过来作用于垂体，周期的大部分时间是负反馈，排卵前不久是正反馈。", facts: s => { const [h, k] = M.feedbackOf(day(s)); return [...cyc(s), ['hormone', h], ['feedback', k]]; } },
  fegg2: { text: "卵子：一个次级卵母细胞，停留在减数分裂 II,直到精子进入。", facts: s => [['now', M.fertStep(s.c)]] },
  fzona: { text: "透明带：被顶体酶消化，让一个精子通过，然后被皮质反应变硬。", facts: s => [['now', M.fertStep(s.c)]] },
  fsperm: { text: "卵子旁的精子。第一个融合的进入；其他的被挡在外面。", facts: s => [['now', M.fertStep(s.c)]] },
  acro: { text: "顶体反应：顶体把它的酶释放到透明带上。", facts: () => [] },
  cgran: { text: "皮质反应：皮质颗粒通过胞吐作用释放酶，改变透明带，防止多精入卵。", facts: () => [] },
  pronuclei: { text: "两套单倍体染色体，每个配子一套，合到一起：合子是二倍体。", facts: () => [['chromosomes', `${M.HUMAN.n} + ${M.HUMAN.n} = ${2 * M.HUMAN.n}`]] },
  dish2: { text: "一个培养皿：卵子和精子在体外被放到一起。", facts: () => [] },
  ivfeggs: { text: "卵子，然后是胚胎。每个阶段都有一些被淘汰。", facts: s => { const [n, k] = M.IVF_STAGES[M.ivfStage(s.c)]; return [['stage', n], ['number', `${k}`]]; } },
  ivfbars: { text: "在一个示意的试管婴儿周期中，有多少到达每个阶段。", facts: s => M.IVF_STAGES.map(([n, k]) => [n, `${k}`]) },
  petals: { text: "花瓣：在虫媒花中，大而有颜色，用来吸引昆虫。", facts: () => [] },
  sepals: { text: "萼片：花还是花蕾时保护它。", facts: () => [] },
  fovary: { text: "子房：里面有胚珠。受精后它发育成果实。", facts: () => [] },
  ovules: { text: "胚珠：每个含有一个雌配子。受精的胚珠变成种子。", facts: s => [['now', M.flowerStep(s.c)]] },
  style: { text: "花柱：把柱头托起；花粉管从其中向下生长。", facts: () => [] },
  stigma: { text: "柱头：一个黏性表面，花粉在这里落下并萌发。", facts: s => [['now', M.flowerStep(s.c)]] },
  stamen: { text: "雄蕊：每个由花丝上的一个花药构成，花药产生花粉。", facts: () => [] },
  other: { text: "另一株植物的雄蕊：来自它的花粉产生异花传粉。", facts: () => [] },
  pollen: { text: "花粉粒：它含有雄配子核。", facts: s => [['now', M.flowerStep(s.c)]] },
  ptube: { text: "花粉管：从花粉粒沿花柱向下长入胚珠，携带雄配子。", facts: s => [['now', M.flowerStep(s.c)]] },
  soil: { text: "土壤：为萌发提供水和空气(氧气)。", facts: () => [] },
  testa: { text: "种皮：种子外壳。它保护胚，并在种子吸水时裂开。", facts: s => [['now', M.seedStep(s.c)]] },
  cotyledons: { text: "子叶：储存淀粉的种子叶，淀粉被淀粉酶消化，为幼苗提供养料，直到它能进行光合作用。", facts: s => [['now', M.seedStep(s.c)]] },
  radicle: { text: "胚根：胚的根。它最先长出并向下生长，固定幼苗并吸收水分。", facts: s => [['now', M.seedStep(s.c)]] },
  plumule: { text: "胚芽：胚的茎。它向上长向光，第一片叶在那里展开。", facts: s => [['now', M.seedStep(s.c)]] },
  water: { text: "首先吸收水分：它使细胞重新水合，并激活胚的酶。", facts: () => [] },
  winged: { text: "一个带翅的果实，被风吹着旋转而离开母株：风力传播。", facts: () => [] },
  shift: { text: "胎盘从黄体手中接过，成为孕酮和雌激素的来源。", facts: () => [['weeks', `${M.PREG.shift[0]}–${M.PREG.shift[1]}`]] },
  hcgc: { text: "hCG:由胚胎分泌，后来由胎盘分泌。它在妊娠早期使黄体存活。妊娠试验检测它。", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["hCG(相对值)", f(M.hcg(w))]]; } },
  progpc: { text: "孕酮：整个妊娠期都很高。它维持子宫内膜，并阻止子宫收缩。", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["孕酮(相对值)", f(M.progP(w))]]; } },
  estpc: { text: "雌激素：在妊娠期不断上升。它使子宫肌肉和乳房生长，并使子宫为催产素做好准备。", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["雌激素(相对值)", f(M.estrogenP(w))]]; } },
  brain: { text: "下丘脑：接收来自子宫颈的神经冲动，并向垂体后叶发出信号。", facts: () => [] },
  pituitary2: { text: "垂体后叶：把在下丘脑中合成的催产素释放到血液中。", facts: () => [] },
  uterus3: { text: "子宫壁：对催产素作出反应而收缩的平滑肌。", facts: s => [['round', `${M.birthRound(s.c) + 1}`], ['strength', f(M.strength(M.birthRound(s.c)))]] },
  fetus: { text: "胎儿，头朝下。每次收缩都把它的头推向子宫颈。", facts: () => [] },
  cervix2: { text: "子宫颈：这里的牵张感受器检测头部的压力。", facts: () => [] },
  nerve: { text: "从牵张感受器到下丘脑的神经冲动：拉伸越多，冲动越多。", facts: () => [] },
  oxyt: { text: "催产素：通过血液被运到子宫，使肌肉收缩。更强的收缩引起更多释放：正反馈。", facts: s => [['round', `${M.birthRound(s.c) + 1}`], ["收缩强度", f(M.strength(M.birthRound(s.c)))]] },
  strength: { text: `各轮的收缩强度，每次 ×${M.BIRTH.gain}(示意)。`, facts: () => Array.from({ length: M.BIRTH.rounds }, (_, k) => [`round ${k + 1}`, f(M.strength(k))]) },
};
export const PRACTICE = {};   // the paid questions are in problems/reproduction.mjs
